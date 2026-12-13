# Exemple Stripe — Cloudflare Workers + D1

Code sans dépendance qui applique les 5 protections du [module 02](../../modules/02-stripe.md).

| Fichier | Rôle |
|---|---|
| `stripe.js` | Création du paiement, vérification de la session, webhook signé et dédoublonné, synchronisation des abonnements |
| `schema.sql` | Tables `users` et `stripe_events` |

Branchement : voir [`../cloudflare/worker.js`](../cloudflare/worker.js), qui ajoute la limite de débit, la redirection HTTPS et les en-têtes de sécurité.

## Mise en place

1. Crée la base : `npx wrangler d1 create ma-base`, ajoute le binding `DB` dans `wrangler.jsonc`, puis applique `schema.sql`.
2. Pose les secrets (c'est toi qui tapes la valeur) :
   ```
   npx wrangler secret put STRIPE_SECRET_KEY
   npx wrangler secret put STRIPE_WEBHOOK_SECRET
   ```
3. Dans Stripe → Développeurs → Webhooks : ajoute l'URL `https://ton-domaine/api/stripe/webhook` et les événements listés dans `processEvent()`.
4. Test local : `stripe listen --forward-to localhost:8787/api/stripe/webhook`, puis `stripe trigger checkout.session.completed`.

Avec le SDK officiel (`npm i stripe`), remplace `verifyStripeSignature` par `await stripe.webhooks.constructEventAsync(rawBody, signature, secret)` : le reste de la logique ne change pas.
