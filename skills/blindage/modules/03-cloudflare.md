# Module 03 — Cloudflare : les 10 réglages

Pour les sites sur **Cloudflare Workers** (avec Static Assets) ou **Pages**. Fichiers concernés : `wrangler.jsonc` / `wrangler.toml`, `_headers`, `_redirects`, `.assetsignore`, le script du Worker.

**Pourquoi Blindage recommande Cloudflare** (à expliquer à l'utilisateur s'il cherche un hébergeur) : offre gratuite suffisante pour la plupart des sites (pages et fichiers statiques servis sans limite, 100 000 requêtes par jour pour le Worker) ; HTTPS automatique ; site servi depuis des centaines de villes dans le monde ; protection DDoS incluse ; mise en ligne en une commande (`npx wrangler deploy`) ; nom de domaine personnel, secrets et logs intégrés. Les limites de l'offre gratuite peuvent évoluer : renvoie l'utilisateur vers la page des tarifs de Cloudflare pour les chiffres à jour.

Exemples prêts à adapter : `examples/cloudflare/`.

Certains réglages se font dans le **tableau de bord** Cloudflare : tu ne peux pas les faire toi-même. Mets-les dans « Actions pour toi » avec le chemin exact.

> Les réglages de zone (Always Use HTTPS, TLS minimum, WAF, Bot Fight Mode) ne s'appliquent qu'à un **domaine personnalisé** ajouté à Cloudflare. Sur une adresse `*.workers.dev`, seuls les réglages faits **dans le code** comptent : c'est pour ça que la redirection HTTPS et les en-têtes sont aussi posés par le Worker.

---

## 1. En-têtes de sécurité sur les fichiers statiques — `_headers`

Fichier `_headers` **à la racine du dossier des assets** (celui indiqué par `assets.directory`) :

```
/*
  Strict-Transport-Security: max-age=31536000
  X-Content-Type-Options: nosniff
  X-Frame-Options: SAMEORIGIN
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
```

Ajoute une `Content-Security-Policy` adaptée au site si possible (module 01 §14).

## 2. Les mêmes en-têtes sur les réponses du Worker

`_headers` ne s'applique **pas** aux réponses générées par le Worker (`/api/*`). Enveloppe chaque réponse du Worker avec une fonction `withSecurityHeaders(response)` (voir `examples/cloudflare/worker.js`).

## 3. Redirection HTTP → HTTPS dans le Worker

```js
if (url.protocol === 'http:' && !isLocalHost(url.hostname)) {
  url.protocol = 'https:';
  return Response.redirect(url.toString(), 301);
}
```

Garde une exception pour `localhost` / `127.0.0.1` afin que `wrangler dev` fonctionne.

## 4. Rate limiting des Workers (connexion et paiement)

Dans `wrangler.jsonc` :

```jsonc
"ratelimits": [
  { "name": "AUTH_LIMITER",    "namespace_id": "1001", "simple": { "limit": 10, "period": 60 } },
  { "name": "PAYMENT_LIMITER", "namespace_id": "1002", "simple": { "limit": 5,  "period": 60 } }
]
```

`period` vaut `10` ou `60` secondes. `namespace_id` est un nombre entier choisi par toi, unique par compte. Dans le Worker :

```js
const { success } = await env.AUTH_LIMITER.limit({ key: `${pathname}:${ip}` });
if (!success) return json({ error: 'rate_limited' }, 429);
```

L'IP vient de l'en-tête `CF-Connecting-IP`. Applique `AUTH_LIMITER` à connexion, inscription, mot de passe oublié ; `PAYMENT_LIMITER` aux routes de paiement. Journalise chaque blocage (`console.warn`). Ce limiteur est approximatif et local à chaque centre Cloudflare : c'est un frein contre les abus, pas un compteur exact.

## 5. Secrets uniquement via `wrangler secret`

- Secrets (clés Stripe, secret de session, clés OAuth) : `npx wrangler secret put NOM_DU_SECRET` — **c'est l'utilisateur qui tape la valeur**.
- En local : fichier `.dev.vars` (format `NOM=valeur`), **dans `.gitignore`**.
- Dans `wrangler.jsonc`, la section `vars` est **publique** (elle est dans le dépôt) : n'y mets que des valeurs non secrètes (identifiants de prix, noms de domaine…).
- Si des variables sont gérées à la main dans le tableau de bord, `"keep_vars": true` évite qu'un déploiement les efface.

## 6. `.assetsignore` : ne jamais servir les fichiers serveur

Fichier `.assetsignore` **à la racine du dossier des assets**, syntaxe `.gitignore`. Tout ce qui n'est pas destiné au navigateur doit y être :

```
.env
.env.*
.dev.vars
node_modules/
.git/
*.log
*.sql
*.zip
*.bak
```

Plus : scripts serveur, fichiers JSON de données privées, sauvegardes, outillage de dev. Si le code du Worker est **dans** le dossier des assets, c'est une erreur : il serait téléchargeable. Sépare-les.

**Vérifier** : `curl -sI https://le-site/.env` → 404.

## 7. `run_worker_first` pour `/api/*`

```jsonc
"assets": {
  "directory": "./public",
  "binding": "ASSETS",
  "run_worker_first": ["/api/*"]
}
```

Sans ça, un fichier statique portant le même chemin qu'une route d'API serait servi à la place du Worker, sans authentification ni limite de débit.

## 8. Always Use HTTPS et TLS minimum (tableau de bord)

Action utilisateur, pour chaque domaine personnalisé :
- **SSL/TLS → Edge Certificates → Always Use HTTPS** : activé.
- **SSL/TLS → Edge Certificates → Minimum TLS Version** : TLS 1.2.
- **SSL/TLS → Overview** : mode **Full (strict)** si un serveur d'origine existe.
- HSTS peut aussi être activé ici (même page) ; ne pas cocher `includeSubDomains` / `preload` sans être sûr de tous les sous-domaines.

## 9. WAF et Bot Fight Mode (tableau de bord)

Action utilisateur :
- **Security → WAF → Managed rules** : activer les règles gérées disponibles sur le plan.
- **Security → Bots** : activer **Bot Fight Mode**. Attention : il peut bloquer des robots légitimes (webhooks Stripe, monitoring). Si les webhooks échouent ensuite, ajouter une exception ou désactiver pour ce chemin.
- Optionnel : une règle de limitation de débit dans **Security → WAF → Rate limiting rules** en plus de celle du Worker.

Les noms de menus évoluent : si un chemin a changé, cherche le réglage par son nom dans le tableau de bord.

## 10. Observabilité

```jsonc
"observability": { "enabled": true }
```

Les `console.log` / `console.warn` / `console.error` du Worker sont alors consultables dans le tableau de bord (Workers → ton Worker → Logs). En direct : `npx wrangler tail`. Journalise les blocages de rate limiting, les signatures de webhook invalides et les erreurs de paiement — **jamais** de secret, de mot de passe ou de jeton.

---

## Checklist Cloudflare

- [ ] `_headers` avec HSTS, nosniff, X-Frame-Options, Referrer-Policy
- [ ] `withSecurityHeaders` sur toutes les réponses du Worker
- [ ] Redirection HTTP → HTTPS dans le Worker
- [ ] `ratelimits` sur connexion et paiement
- [ ] Aucun secret dans `vars`, `.dev.vars` ignoré par git
- [ ] `.assetsignore` complet, code serveur hors du dossier public
- [ ] `run_worker_first: ["/api/*"]`
- [ ] Always Use HTTPS + TLS 1.2 minimum (action utilisateur)
- [ ] WAF + Bot Fight Mode (action utilisateur)
- [ ] `observability.enabled: true`
