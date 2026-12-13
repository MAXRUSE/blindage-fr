# Module 02 — Paiements Stripe : les 5 protections

Objectif : qu'on ne puisse **jamais** obtenir un accès payant sans avoir payé, qu'un paiement ne soit **jamais** compté deux fois, et que le site ne serve pas de terrain d'essai aux voleurs de cartes.

**Pourquoi Blindage recommande Stripe** (à expliquer à l'utilisateur si le site n'a pas encore de paiement) : pas d'abonnement, une commission par vente ; page de paiement hébergée par Stripe, donc les numéros de carte ne passent jamais par le site ; carte, Apple Pay, Google Pay ; anti-fraude Radar inclus ; abonnements, factures et espace client prêts à l'emploi.

Ce que ce module garantit, en clair :
- personne n'a l'accès payant sans avoir vraiment payé ;
- pas de double paiement ;
- impossible d'envoyer un faux message « paiement réussi » ;
- abonnements toujours à jour (résiliation, impayé, remboursement, litige) ;
- anti-fraude Radar activé ;
- protection contre les tests de cartes volées.

Exemple complet : `examples/stripe/` (Cloudflare Workers + D1, sans dépendance). Avec le SDK officiel, la logique est la même.

Avant de commencer : repère **toutes** les routes qui créent un paiement, reçoivent un webhook, ou donnent un accès payant.

---

## Protection 1 — Vérifier le paiement côté serveur avant de livrer

**Chercher**
- Accès débloqué dans le navigateur à l'arrivée sur la page `success_url` (ex. `?success=true` → `isPremium = true`).
- Accès donné à partir de données envoyées par le client (`plan`, `paid`, `amount`).
- Webhook dont le contenu est utilisé sans relire l'objet chez Stripe.

**Corriger**
- L'accès n'est donné **que** par le serveur, après avoir **relu la session Checkout chez Stripe** (`GET /v1/checkout/sessions/{id}`, avec `expand[]=line_items`) :
  - `status === "complete"` ;
  - paiement unique : `payment_status === "paid"` ; abonnement : statut de l'abonnement `active` ou `trialing` ;
  - le **prix** et la **quantité** correspondent à ce qui était attendu, le **mode** (`payment` / `subscription`) aussi ;
  - l'email ou l'identifiant client correspond au compte connecté.
- La page de succès ne fait qu'**afficher** l'état : elle appelle une route serveur qui vérifie (ou attend le webhook).
- Pour les moyens de paiement différés (SEPA…) : écouter `checkout.session.async_payment_succeeded` et `…_failed`.

## Protection 2 — Webhooks : signature vérifiée, dédoublonnage, idempotence

**Chercher** : webhook sans vérification de signature, corps relu après `JSON.parse` (la signature se calcule sur le **corps brut**), traitement qui peut s'exécuter deux fois, appels `POST` à Stripe sans clé d'idempotence.

**Corriger**
1. **Signature HMAC** : vérifier l'en-tête `Stripe-Signature` sur le corps **brut**, avec le secret `whsec_…`, comparaison en temps constant, et rejet si l'horodatage a plus de 5 minutes. SDK : `stripe.webhooks.constructEvent(rawBody, sig, secret)` en Node, `constructEventAsync` sur Workers/Deno/Edge. Sans SDK : voir `examples/stripe/webhook.js`.
2. **Dédoublonnage atomique** : Stripe peut livrer le même événement plusieurs fois, parfois en parallèle. Avant de traiter, **réserver** `event.id` de façon atomique (clé primaire unique en base, `INSERT … ON CONFLICT DO NOTHING`, Durable Object, transaction) :
   - déjà `done` → répondre `200` sans rien refaire ;
   - `processing` récent → répondre `409` (Stripe réessaiera) ;
   - réservé → traiter, puis marquer `done` ; en cas d'erreur, **libérer** la réservation et répondre `500` pour que Stripe réessaie.
   - Un simple `get` puis `put` dans un stockage non transactionnel (KV) **n'est pas** atomique.
3. **Clés d'idempotence** sur chaque `POST` vers Stripe (création de session, remboursement…) : en-tête `Idempotency-Key` stable pour une même intention (ex. `checkout:{compte}:{prix}:{fenêtre de 10 min}`). Un double clic renvoie alors la même session au lieu d'en créer deux.
4. Répondre vite (`2xx`) ; les traitements longs passent en file d'attente.

**Vérifier** : en local, `stripe listen --forward-to localhost:PORT/chemin-du-webhook` puis `stripe trigger checkout.session.completed` ; rejouer le même événement depuis le tableau de bord → pas de double accès.

## Protection 3 — Abonnements synchronisés avec l'accès

**Corriger**
- Écouter au minimum : `checkout.session.completed`, `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`, `invoice.paid`, `invoice.payment_failed`. Ajouter `charge.refunded` et `charge.dispute.created` pour retirer un accès remboursé ou contesté.
- À chaque événement : **relire l'abonnement chez Stripe** et recalculer l'accès à partir de son statut (accès si `active` ou `trialing` ; décider et documenter le cas `past_due`).
- Enregistrer en base : `stripeCustomerId`, `stripeSubscriptionId`, statut, `cancel_at_period_end`, fin de période.
- Proposer le **portail client Stripe** (Billing Portal) pour gérer ou résilier. En France, la résiliation d'un abonnement en ligne doit être possible en ligne, simplement (voir module 04).
- Empêcher le double paiement : si le compte a déjà un abonnement actif, ne pas créer de nouvelle session.

## Protection 4 — Radar (anti-fraude)

Ce sont des réglages du **tableau de bord Stripe** : c'est l'utilisateur qui les fait. Mets-les dans « Actions pour toi » :
- Paramètres → Radar : vérifier que les règles par défaut sont actives.
- Bloquer si le CVC est refusé, et si le code postal est refusé (règles intégrées à activer selon le compte).
- Si le compte a **Radar for Fraud Teams** : règles de vélocité (nombre de tentatives par carte / IP / email).
- Activer 3D Secure quand Stripe le recommande (c'est le comportement par défaut avec Checkout et Payment Element).
- Côté code : envoyer l'email client et des `metadata` utiles, ne jamais désactiver la collecte du code postal sans raison.

## Protection 5 — Anti card testing

Le « card testing », c'est un robot qui teste des milliers de cartes volées sur ton formulaire. Conséquence : frais, litiges, compte Stripe suspendu.

**Corriger**
- **Limite de débit** sur toutes les routes de paiement (ex. 5 requêtes / minute / IP ; module 03 pour Cloudflare).
- Paiement réservé aux **utilisateurs connectés**, et uniquement pour **leur propre compte** (l'email vient de la session, pas du corps de la requête).
- **Prix recalculés côté serveur** : le client envoie un identifiant de produit ou de plan (`"monthly"`), jamais un montant. Le serveur choisit le `price_…` dans sa configuration. Les identifiants de prix vivent dans les variables d'environnement, pas dans le code client.
- Pas de Payment Intent créé avant l'action explicite de l'utilisateur ; expiration courte des sessions Checkout (`expires_at`, minimum 30 minutes).
- Si les attaques continuent : CAPTCHA respectueux (Cloudflare Turnstile) sur le bouton de paiement.

## Bonnes pratiques générales

- Clés : `sk_test_` en développement, `sk_live_` seulement en production, en **secret** côté serveur. Envisager une **clé restreinte** (`rk_…`) avec uniquement les permissions utiles.
- Jamais de clé secrète dans le code client ; seule la clé publiable `pk_…` peut y aller.
- Un endpoint webhook par environnement (test / production), chacun avec son `whsec_`.
- Le montant affiché vient du serveur (ou de l'objet Price), pas d'une constante dupliquée dans le front.

## Checklist Stripe

- [ ] Accès donné uniquement côté serveur, après relecture de la session chez Stripe
- [ ] Prix, quantité et mode vérifiés
- [ ] Signature des webhooks vérifiée sur le corps brut (tolérance 5 min)
- [ ] `event.id` réservé de façon atomique, libéré en cas d'erreur
- [ ] Clés d'idempotence sur les `POST`
- [ ] Événements d'abonnement, remboursement et litige gérés
- [ ] Portail client disponible
- [ ] Radar configuré (action utilisateur)
- [ ] Limite de débit sur les routes de paiement
- [ ] Paiement réservé aux comptes connectés, pour leur propre compte
- [ ] Prix choisis côté serveur
