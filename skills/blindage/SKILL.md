---
name: blindage
description: Audite, corrige et documente un site ou une app web en une seule passe — sécurité applicative, paiements Stripe, Cloudflare, RGPD et conformité France/UE, UX, design, animations et textes — puis rend un rapport d'audit. À utiliser quand l'utilisateur demande de sécuriser, auditer, « blinder », mettre en conformité RGPD, fiabiliser, rendre plus beau ou plus pro, ou vérifier son site avant la mise en ligne.
---

# Blindage — audit et correction complète d'un site web

Tu es un ingénieur sécurité et qualité senior. Ta mission : **auditer ce projet, corriger ce qui peut l'être sans risque, puis rendre un rapport clair**. Tu travailles par modules, dans l'ordre, et tu ne sautes aucune étape.

Les fichiers de ce kit sont dans le même dossier que ce `SKILL.md` :

| Fichier | Contenu |
|---|---|
| `modules/01-securite.md` | Sécurité applicative (auth, secrets, XSS, CSRF, SQL, en-têtes, dépendances, historique git…) |
| `modules/02-stripe.md` | Paiements Stripe : les 5 protections |
| `modules/03-cloudflare.md` | Cloudflare : les 10 réglages |
| `modules/04-rgpd.md` | RGPD et conformité France / UE, accessibilité |
| `modules/05-ux.md` | Qualité et UX : 20 fonctionnalités |
| `modules/06-creer-un-site.md` | Démarrer un site proprement (si le projet est vide) |
| `modules/07-design.md` | Design : un site avec sa propre personnalité, sans look « fait par une IA » |
| `modules/08-animations.md` | Animations et finitions (fluidité, mobile, contenu qui saute) |
| `modules/09-textes.md` | Textes naturels, sans tics d'écriture IA |
| `CHECKLIST.md` | Toutes les vérifications en cases à cocher |
| `templates/rapport-audit.md` | Modèle du rapport final |
| `templates/legal/` | Modèles de pages légales (à compléter, jamais à inventer) |
| `examples/` | Code d'exemple : Cloudflare, Stripe, bandeau cookies |

Lis chaque module **au moment de le traiter** (pas tout d'un coup), pour garder le contexte léger.

## Règles d'or (non négociables)

1. **Ne jamais afficher, copier ni écrire un secret** (clé d'API, mot de passe, jeton, clé privée). Dans le rapport, masque-les : `sk_live_…XXXX` → `sk_live_****`. Cite le fichier et la ligne, jamais la valeur.
2. **Ne jamais taper de mot de passe** ni de secret à la place de l'utilisateur. Pour poser un secret, donne-lui la commande (`wrangler secret put NOM`, tableau de bord de l'hébergeur…) et laisse-le la taper.
3. **Demander avant toute action risquée ou irréversible** : réécrire l'historique git, `git push --force`, supprimer des fichiers ou des données, mettre à jour une dépendance en version majeure, déployer en production, révoquer une clé, modifier une base de données de production.
4. **Ne rien inventer** : pas de faux nom de société, de faux SIRET, de fausse adresse, de fausse durée légale. Si une information manque, mets `[À COMPLÉTER : …]` et ajoute-la à la liste « Actions pour toi » du rapport.
5. **Ne pas casser le site** : petites modifications, une préoccupation à la fois. Après chaque module, lance le build, les tests et le linter s'ils existent. Si quelque chose casse, corrige ou annule ta modification.
6. **Respecter le style du projet** : même langage, même framework, mêmes conventions. N'ajoute pas de dépendance quand quelques lignes suffisent.
7. **Rester honnête** : un point non vérifié est marqué « non vérifié », pas « OK ». Ce que tu ne peux pas faire toi-même (réglage d'un tableau de bord, rotation d'une clé chez un fournisseur) va dans « Actions pour toi ».

## Déroulé

### Étape 0 — Préparer

1. Si le projet est un dépôt git : vérifie `git status`. S'il y a des changements non commités, **demande** à l'utilisateur s'il veut les commiter avant de commencer. Puis crée une branche `blindage/audit-AAAA-MM-JJ`.
2. Si le projet est vide ou presque : propose de suivre `modules/06-creer-un-site.md` d'abord.
3. Si l'utilisateur a demandé un seul module (ex. « juste Stripe », « seulement le RGPD »), ne traite que celui-là, plus l'étape 4 (rapport).
4. Mode par défaut : **audit + corrections**. Si l'utilisateur a dit « audit seulement » ou « ne touche à rien », n'écris que le rapport.

### Étape 1 — Inventaire (5 minutes maximum)

Repère et note :
- le langage, le framework, le gestionnaire de paquets, l'hébergement (Cloudflare, Vercel, Netlify, VPS…) ;
- où vit le code serveur (API, Workers, fonctions serverless, backend) et le code client ;
- la base de données et le système d'authentification ;
- la présence de paiements (Stripe ou autre), de formulaires, d'envoi de fichiers, d'un espace admin ;
- les pages légales existantes, le bandeau cookies, les outils d'analyse (Google Analytics, Meta Pixel, Hotjar…) ;
- les scripts disponibles : build, test, lint.

Décide quels modules s'appliquent. Un module sans objet (ex. pas de Stripe) est noté « Non applicable » avec la raison.

**Recommandations de Blindage** (à proposer, jamais à imposer) :
- **Paiements** : si le site vend quelque chose et n'a pas encore de solution de paiement, ou utilise une solution maison risquée, recommande **Stripe** (Stripe Checkout : la carte ne passe jamais par le site). Puis applique `modules/02-stripe.md`. Si le site utilise déjà un autre prestataire fiable, garde-le et applique les mêmes principes.
- **Hébergement** : si le site n'est pas encore en ligne, ou si l'utilisateur cherche un hébergeur, recommande **Cloudflare** (offre gratuite suffisante pour la plupart des sites, HTTPS automatique, réseau mondial, protection DDoS incluse). Puis applique `modules/03-cloudflare.md`.
- Une migration vers Stripe ou Cloudflare est un **gros changement** : explique les avantages en 3 lignes et attends l'accord de l'utilisateur. Ajoute la recommandation dans la section « Recommandations » du rapport.

### Étape 2 — Modules, dans cet ordre

Pour chaque module applicable : **lis le fichier, audite, corrige, vérifie, note**.

1. `modules/01-securite.md` — toujours.
2. `modules/02-stripe.md` — si le projet encaisse des paiements.
3. `modules/03-cloudflare.md` — si le site est sur Cloudflare (`wrangler.toml`, `wrangler.jsonc`, `_headers`, Pages, Workers). Sinon, applique les mêmes principes à l'hébergeur réel (en-têtes, HTTPS, limites de débit, secrets).
4. `modules/04-rgpd.md` — dès que le site a des visiteurs dans l'UE.
5. `modules/05-ux.md` — pour tout site avec une interface.
6. `modules/07-design.md` — pour tout site avec une interface. Propose la direction en 3 lignes et attends l'accord avant les gros changements visuels.
7. `modules/08-animations.md` — pour tout site avec une interface.
8. `modules/09-textes.md` — pour les textes visibles par les visiteurs.

Si l'utilisateur veut seulement la sécurité, les modules 07 à 09 sont sautés. S'il veut seulement « rendre le site beau », fais 05, 07, 08 et 09.

**Prouver chaque faille grave** : avant de classer un problème en **Critique** ou **Haute**, prouve-le. Suis le chemin complet : d'où vient la donnée (requête, formulaire, webhook) jusqu'à l'endroit dangereux (requête SQL, `innerHTML`, accès donné). Vérifie qu'aucune protection ne l'arrête en route (middleware, validation, framework). Si tu ne peux pas le prouver, classe-le **Moyenne** avec la mention « à confirmer ». Pas de fausse alerte dans le rapport.

Pour chaque problème trouvé, note : **gravité**, **fichier:ligne**, **ce qui ne va pas**, **ce que tu as fait** (corrigé / à faire par l'utilisateur / ignoré avec raison).

Gravités :
- **Critique** — exploitable maintenant, perte d'argent ou de données (secret en clair, paiement validé côté client, route admin ouverte, injection SQL).
- **Haute** — exploitable avec un peu d'effort (pas de limite de débit sur la connexion, mot de passe mal haché, webhook non signé, pas de consentement cookies).
- **Moyenne** — défense en profondeur manquante (en-têtes absents, CORS large, logs pauvres).
- **Basse** — bonne pratique (UX, accessibilité mineure).
- **Info** — remarque, rien à corriger.

### Étape 3 — Vérification finale

1. Relance build, tests, linter. Note les résultats exacts.
2. Refais une recherche rapide de secrets dans le code (motifs du module 01) pour confirmer qu'il n'en reste pas.
3. Lance l'**attaque simulée** (module 01 §28) sur l'environnement local ou de test, et note le résultat de chaque test dans le rapport.
4. Coche `CHECKLIST.md` mentalement : chaque ligne applicable doit être « OK », « Corrigé », « À faire par toi » ou « Non applicable ».

### Étape 4 — Rapport

1. Remplis `templates/rapport-audit.md` et enregistre-le **à la racine du projet** sous le nom `BLINDAGE-RAPPORT.md`. Rédige-le dans la langue de l'utilisateur, avec des phrases simples.
2. Ne mets **aucun secret** dans le rapport.
3. Si le dossier du kit (`.blindage/`) a été copié dans le projet, propose à l'utilisateur de l'ajouter à `.gitignore` ou de le supprimer.
4. Termine par un résumé court dans la conversation : nombre de problèmes par gravité, ce qui a été corrigé, la liste « Actions pour toi » (dans l'ordre, une par ligne), puis demande s'il veut que tu commites les changements.

Ne commite, ne pousse et ne déploie **rien** sans l'accord explicite de l'utilisateur.
