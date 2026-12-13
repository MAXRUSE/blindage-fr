// Blindage — exemple Stripe pour Cloudflare Workers + D1, sans dépendance.
// Les 5 protections du module 02 :
//   1. paiement vérifié chez Stripe avant de donner l'accès   -> verifyCheckoutSession()
//   2. webhook signé + dédoublonné + clés d'idempotence       -> handleStripeWebhook(), claimEvent(), stripeApi()
//   3. abonnements synchronisés avec l'accès                  -> syncSubscription()
//   4. Radar                                                  -> réglage du tableau de bord Stripe (voir module 02)
//   5. anti card testing                                      -> handleCreateCheckout() : connexion obligatoire,
//                                                                prix choisi côté serveur ; limite de débit dans worker.js
//
// Variables (secrets posés avec `npx wrangler secret put …`, jamais dans le code) :
//   STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET          (secrets)
//   STRIPE_PRICE_MONTHLY, STRIPE_PRICE_LIFETIME       (vars, non secrets)
//   PUBLIC_ORIGIN, ex. "https://exemple.fr"           (vars)
// Base D1 liée sous le nom DB, schéma dans schema.sql.

const STRIPE_API = 'https://api.stripe.com/v1';
const ACCESS_STATUSES = new Set(['active', 'trialing']);

// Le client n'envoie qu'un nom de plan ; le prix est choisi ici (protection 5).
const PLANS = {
  monthly: { priceVar: 'STRIPE_PRICE_MONTHLY', mode: 'subscription' },
  lifetime: { priceVar: 'STRIPE_PRICE_LIFETIME', mode: 'payment' },
};

function json(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}

// --- Appels à l'API Stripe ---------------------------------------------------

async function stripeApi(env, method, path, params = null, idempotencyKey = '') {
  const headers = { Authorization: `Bearer ${env.STRIPE_SECRET_KEY}` };
  let body;
  if (params && method !== 'GET') {
    headers['Content-Type'] = 'application/x-www-form-urlencoded';
    body = new URLSearchParams(params).toString();
  }
  // Protection 2 : un double clic ou une nouvelle tentative renvoie le même objet au lieu d'en créer un second.
  if (idempotencyKey && method === 'POST') headers['Idempotency-Key'] = idempotencyKey.slice(0, 255);

  const res = await fetch(`${STRIPE_API}${path}`, { method, headers, body, signal: AbortSignal.timeout(15000) });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((data.error && data.error.message) || `Stripe HTTP ${res.status}`);
  return data;
}

const idOf = (v) => (typeof v === 'string' ? v : v && v.id) || '';

// --- Protection 5 : création du paiement --------------------------------------

/** @param {{id: string, email: string}} user  utilisateur connecté, lu dans la session côté serveur */
export async function handleCreateCheckout(request, env, user) {
  if (!user) return json({ error: 'login_required' }, 401);

  const body = await request.json().catch(() => ({}));
  const planKey = Object.hasOwn(PLANS, body.plan) ? body.plan : null;
  if (!planKey) return json({ error: 'invalid_plan' }, 400);
  const plan = PLANS[planKey];
  const priceId = env[plan.priceVar];
  if (!priceId) return json({ error: 'not_configured' }, 503);

  const row = await env.DB.prepare('SELECT has_access, stripe_customer_id FROM users WHERE id = ?').bind(user.id).first();
  if (row && row.has_access) return json({ error: 'already_paid' }, 409);

  // Fenêtre de 10 minutes : mêmes paramètres + même clé d'idempotence = même session Stripe.
  const windowMs = 10 * 60 * 1000;
  const bucket = Math.floor(Date.now() / windowMs);
  const expiresAt = Math.floor(((bucket + 1) * windowMs) / 1000) + 30 * 60; // Stripe impose 30 min minimum

  const params = {
    mode: plan.mode,
    'line_items[0][price]': priceId,
    'line_items[0][quantity]': '1',
    client_reference_id: user.id,
    'metadata[user_id]': user.id,
    'metadata[plan]': planKey,
    success_url: `${env.PUBLIC_ORIGIN}/merci?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${env.PUBLIC_ORIGIN}/tarifs`,
    expires_at: String(expiresAt),
  };
  if (row && row.stripe_customer_id) params.customer = row.stripe_customer_id;
  else {
    params.customer_email = user.email;
    if (plan.mode === 'payment') params.customer_creation = 'always';
  }
  if (plan.mode === 'subscription') params['subscription_data[metadata][user_id]'] = user.id;
  else params['payment_intent_data[metadata][user_id]'] = user.id;

  try {
    const session = await stripeApi(env, 'POST', '/checkout/sessions', params, `checkout:${user.id}:${planKey}:${priceId}:${bucket}`);
    return json({ url: session.url });
  } catch (err) {
    console.error('[stripe] création de session échouée:', err.message);
    return json({ error: 'stripe_error' }, 502);
  }
}

// --- Protection 1 : vérifier chez Stripe avant de donner l'accès ---------------

export async function verifyCheckoutSession(env, sessionId) {
  const s = await stripeApi(env, 'GET', `/checkout/sessions/${encodeURIComponent(sessionId)}?expand[]=line_items&expand[]=subscription`);
  const planKey = s.metadata && s.metadata.plan;
  const plan = PLANS[planKey];
  if (!plan) return { ok: false, reason: 'unknown_plan' };

  const sub = s.subscription && typeof s.subscription === 'object' ? s.subscription : null;
  let paid = false;
  if (s.status === 'complete') {
    if (s.mode === 'payment') paid = s.payment_status === 'paid';
    if (s.mode === 'subscription') paid = Boolean(sub && ACCESS_STATUSES.has(sub.status));
  }
  if (!paid) return { ok: false, reason: 'not_paid' };

  const items = (s.line_items && s.line_items.data) || [];
  const orderOk = s.mode === plan.mode
    && items.length === 1
    && items[0].price && items[0].price.id === env[plan.priceVar]
    && Number(items[0].quantity) === 1;
  if (!orderOk) return { ok: false, reason: 'order_mismatch' };

  const userId = s.client_reference_id || (s.metadata && s.metadata.user_id);
  if (!userId) return { ok: false, reason: 'no_user' };

  return { ok: true, userId, planKey, customerId: idOf(s.customer), subscription: sub };
}

async function grantAccess(env, v) {
  await env.DB.prepare(
    `UPDATE users SET has_access = 1, plan = ?, stripe_customer_id = ?, stripe_subscription_id = ?,
       subscription_status = ?, current_period_end = ? WHERE id = ?`
  ).bind(
    v.planKey,
    v.customerId || null,
    v.subscription ? v.subscription.id : null,
    v.subscription ? v.subscription.status : 'paid',
    v.subscription ? periodEnd(v.subscription) : null,
    v.userId
  ).run();
}

// Route appelée par la page de succès : elle ne fait qu'afficher l'état vérifié côté serveur.
export async function handleSessionStatus(request, env, user) {
  if (!user) return json({ error: 'login_required' }, 401);
  const sessionId = new URL(request.url).searchParams.get('session_id') || '';
  if (!/^cs_[A-Za-z0-9_]+$/.test(sessionId)) return json({ error: 'invalid_session' }, 400);
  const v = await verifyCheckoutSession(env, sessionId);
  if (!v.ok || v.userId !== user.id) return json({ paid: false });
  await grantAccess(env, v);
  return json({ paid: true, plan: v.planKey });
}

// --- Protection 3 : abonnements synchronisés -----------------------------------

function periodEnd(sub) {
  // Selon la version de l'API, la fin de période est sur l'abonnement ou sur ses lignes.
  const item = sub.items && sub.items.data && sub.items.data[0];
  return sub.current_period_end || (item && item.current_period_end) || null;
}

async function syncSubscription(env, subscriptionId) {
  const sub = await stripeApi(env, 'GET', `/subscriptions/${encodeURIComponent(subscriptionId)}`);
  const userId = sub.metadata && sub.metadata.user_id;
  await env.DB.prepare(
    `UPDATE users SET has_access = ?, subscription_status = ?, stripe_subscription_id = ?, current_period_end = ?
       WHERE plan = 'monthly' AND (id = ? OR stripe_customer_id = ?)`
  ).bind(
    ACCESS_STATUSES.has(sub.status) ? 1 : 0,
    sub.status,
    sub.id,
    periodEnd(sub),
    userId || '',
    idOf(sub.customer)
  ).run();
}

async function revokeLifetime(env, customerId, reason) {
  if (!customerId) return;
  await env.DB.prepare(`UPDATE users SET has_access = 0, subscription_status = ? WHERE plan = 'lifetime' AND stripe_customer_id = ?`)
    .bind(reason, customerId).run();
  console.warn(`[stripe] accès retiré (${reason})`);
}

async function processEvent(env, event) {
  const obj = event.data.object;
  switch (event.type) {
    case 'checkout.session.completed':
    case 'checkout.session.async_payment_succeeded': {
      // On ne fait jamais confiance au contenu du webhook seul : la session est relue chez Stripe.
      const v = await verifyCheckoutSession(env, obj.id);
      if (v.ok) await grantAccess(env, v);
      else if (v.reason !== 'not_paid') console.warn('[stripe] accès refusé:', v.reason);
      return;
    }
    case 'customer.subscription.created':
    case 'customer.subscription.updated':
    case 'customer.subscription.deleted':
    case 'customer.subscription.paused':
    case 'customer.subscription.resumed':
      return syncSubscription(env, obj.id);
    case 'invoice.paid':
    case 'invoice.payment_failed': {
      const subId = idOf(obj.subscription)
        || idOf(obj.parent && obj.parent.subscription_details && obj.parent.subscription_details.subscription);
      if (subId) await syncSubscription(env, subId);
      return;
    }
    case 'charge.refunded':
      if (obj.refunded) await revokeLifetime(env, idOf(obj.customer), 'refunded');
      return;
    case 'charge.dispute.created': {
      const charge = await stripeApi(env, 'GET', `/charges/${encodeURIComponent(idOf(obj.charge))}`);
      await revokeLifetime(env, idOf(charge.customer), 'disputed');
      return;
    }
    default:
      return;
  }
}

// --- Protection 2 : webhook signé et dédoublonné --------------------------------

function timingSafeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function verifyStripeSignature(rawBody, header, secret, toleranceSec = 300) {
  if (!header || !secret) return false;
  let timestamp = '';
  const signatures = [];
  for (const part of header.split(',')) {
    const [k, v] = part.trim().split('=');
    if (k === 't') timestamp = v;
    if (k === 'v1' && v) signatures.push(v);
  }
  const age = Math.abs(Date.now() / 1000 - Number(timestamp));
  if (!timestamp || !signatures.length || !(age <= toleranceSec)) return false;

  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const mac = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(`${timestamp}.${rawBody}`));
  const expected = [...new Uint8Array(mac)].map((b) => b.toString(16).padStart(2, '0')).join('');
  return signatures.some((sig) => timingSafeEqual(sig, expected));
}

// Réservation ATOMIQUE de l'événement : la clé primaire garantit qu'une seule livraison gagne.
async function claimEvent(db, eventId) {
  const now = Date.now();
  const inserted = await db.prepare(
    `INSERT INTO stripe_events (id, status, updated_at) VALUES (?, 'processing', ?) ON CONFLICT(id) DO NOTHING`
  ).bind(eventId, now).run();
  if (inserted.meta.changes === 1) return 'claimed';

  // Reprise d'une réservation restée bloquée plus de 2 minutes (Worker interrompu).
  const takeover = await db.prepare(
    `UPDATE stripe_events SET updated_at = ? WHERE id = ? AND status = 'processing' AND updated_at < ?`
  ).bind(now, eventId, now - 2 * 60 * 1000).run();
  if (takeover.meta.changes === 1) return 'claimed';

  const row = await db.prepare('SELECT status FROM stripe_events WHERE id = ?').bind(eventId).first();
  return row && row.status === 'done' ? 'done' : 'busy';
}

export async function handleStripeWebhook(request, env) {
  const rawBody = await request.text(); // corps BRUT : la signature est calculée dessus
  const valid = await verifyStripeSignature(rawBody, request.headers.get('Stripe-Signature'), env.STRIPE_WEBHOOK_SECRET);
  if (!valid) {
    console.warn('[stripe] webhook refusé : signature invalide');
    return json({ error: 'invalid_signature' }, 400);
  }

  let event;
  try { event = JSON.parse(rawBody); } catch { return json({ error: 'invalid_json' }, 400); }
  if (!event || !event.id || !event.data) return json({ error: 'invalid_event' }, 400);

  const claim = await claimEvent(env.DB, event.id);
  if (claim === 'done') return json({ received: true, duplicate: true });
  if (claim === 'busy') return json({ retry: true }, 409); // Stripe réessaiera

  try {
    await processEvent(env, event);
  } catch (err) {
    console.error('[stripe] traitement échoué', event.type, event.id, err.message);
    await env.DB.prepare(`DELETE FROM stripe_events WHERE id = ? AND status = 'processing'`).bind(event.id).run();
    return json({ error: 'processing_failed' }, 500); // Stripe réessaiera
  }

  await env.DB.prepare(`UPDATE stripe_events SET status = 'done', updated_at = ? WHERE id = ?`).bind(Date.now(), event.id).run();
  return json({ received: true });
}
