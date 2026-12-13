// Blindage — Worker Cloudflare d'exemple : les réglages « dans le code » du module 03.
//   - redirection HTTP -> HTTPS
//   - limite de débit sur connexion et paiement (bindings AUTH_LIMITER / PAYMENT_LIMITER)
//   - en-têtes de sécurité sur toutes les réponses du Worker (les fichiers statiques ont _headers)
//   - journalisation des activités suspectes (visible avec observability + `wrangler tail`)

import { handleCreateCheckout, handleSessionStatus, handleStripeWebhook } from '../stripe/stripe.js';

// Chemin -> binding de limite de débit.
const RATE_LIMITED = new Map([
  ['/api/auth/login', 'AUTH_LIMITER'],
  ['/api/auth/register', 'AUTH_LIMITER'],
  ['/api/auth/forgot-password', 'AUTH_LIMITER'],
  ['/api/stripe/checkout', 'PAYMENT_LIMITER'],
  ['/api/stripe/session-status', 'PAYMENT_LIMITER'],
]);

const SECURITY_HEADERS = {
  'Strict-Transport-Security': 'max-age=31536000',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
};

function withSecurityHeaders(response) {
  const headers = new Headers(response.headers);
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) headers.set(name, value);
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

function json(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}

function isLocalHost(hostname) {
  return hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '[::1]';
}

async function checkRateLimit(request, env, pathname) {
  const bindingName = RATE_LIMITED.get(pathname);
  const limiter = bindingName && env[bindingName];
  if (!limiter) return null;
  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  try {
    const { success } = await limiter.limit({ key: `${pathname}:${ip}` });
    if (success) return null;
  } catch (err) {
    console.error('[ratelimit] erreur du limiteur:', err.message);
    return null; // en cas de panne du limiteur, on laisse passer plutôt que de bloquer tout le site
  }
  console.warn(`[ratelimit] bloqué ${pathname}`); // activité suspecte : visible dans les logs
  return json({ error: 'rate_limited', message: 'Trop de tentatives. Réessaie dans une minute.' }, 429);
}

// À REMPLACER par ta vraie authentification : lit le cookie de session, le vérifie côté serveur
// et renvoie { id, email } ou null. Ne jamais faire confiance à un email envoyé dans le corps de la requête.
async function getSessionUser(request, env) {
  return null;
}

async function handleApi(request, env, url) {
  const { pathname } = url;
  const method = request.method;

  if (method !== 'OPTIONS') {
    const limited = await checkRateLimit(request, env, pathname);
    if (limited) return limited;
  }

  if (pathname === '/api/stripe/webhook' && method === 'POST') return handleStripeWebhook(request, env);
  if (pathname === '/api/stripe/checkout' && method === 'POST') {
    return handleCreateCheckout(request, env, await getSessionUser(request, env));
  }
  if (pathname === '/api/stripe/session-status' && method === 'GET') {
    return handleSessionStatus(request, env, await getSessionUser(request, env));
  }

  return json({ error: 'not_found' }, 404);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Always Use HTTPS, aussi sur *.workers.dev (sauf en local avec `wrangler dev`).
    if (url.protocol === 'http:' && !isLocalHost(url.hostname)) {
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }

    // Grâce à run_worker_first: ["/api/*"], ces routes passent toujours par le Worker.
    if (url.pathname.startsWith('/api/')) {
      try {
        return withSecurityHeaders(await handleApi(request, env, url));
      } catch (err) {
        console.error('[api] erreur:', err.message); // détail dans les logs, message générique au client
        return withSecurityHeaders(json({ error: 'server_error' }, 500));
      }
    }

    // Fichiers statiques : leurs en-têtes viennent de _headers.
    return env.ASSETS.fetch(request);
  },
};
