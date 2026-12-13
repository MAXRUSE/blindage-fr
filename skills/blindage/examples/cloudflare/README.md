# Exemple Cloudflare Workers

Les réglages « dans le code » du [module 03](../../modules/03-cloudflare.md).

| Fichier | Où le mettre | Rôle |
|---|---|---|
| `wrangler.jsonc` | racine du projet | `run_worker_first`, limites de débit, observabilité, `vars` non secrètes |
| `worker.js` | là où pointe `main` | HTTPS, limite de débit, en-têtes, routes Stripe |
| `_headers` | racine du dossier des assets | en-têtes des fichiers statiques |
| `.assetsignore` | racine du dossier des assets | fichiers à ne jamais publier |

Les réglages du **tableau de bord** (Always Use HTTPS, TLS 1.2, WAF, Bot Fight Mode) sont décrits dans le module 03.
