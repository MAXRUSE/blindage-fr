# Module 06 — Créer un site proprement, dès le départ

Pour un projet vide, ou quand l'utilisateur demande « aide-moi à créer mon site ». Avance **une étape à la fois** et attends la validation de l'utilisateur entre chaque étape.

---

## Étape 1 — Définir le besoin (3 questions)

Pose ces questions, une par une :
1. À quoi sert le site ? (vitrine, blog, boutique, application avec comptes)
2. Faut-il des comptes utilisateurs ? Des paiements ?
3. As-tu déjà un nom de domaine ?

## Étape 2 — Choisir la pile la plus simple qui suffit

| Besoin | Choix simple |
|---|---|
| Vitrine, portfolio, landing page | HTML/CSS/JS statique, ou Astro |
| Blog, documentation | Astro, ou un générateur statique (Hugo, Eleventy) |
| Application avec comptes et données | Un framework complet (Next.js, SvelteKit, Nuxt, Django, Laravel) + une auth éprouvée |
| Paiements | Stripe Checkout (page hébergée par Stripe : moins de risques que de gérer la carte soi-même) |

Hébergement : Blindage recommande **Cloudflare** (offre gratuite suffisante pour la plupart des sites, HTTPS automatique, réseau mondial, protection DDoS incluse ; voir `modules/03-cloudflare.md`). Netlify ou Vercel sont aussi possibles.

Paiements : Blindage recommande **Stripe** (voir `modules/02-stripe.md`).

Explique ton choix en une phrase et attends l'accord.

## Étape 3 — Préparer le dépôt

1. `git init`.
2. `.gitignore` **avant le premier commit** : `node_modules/`, `.env`, `.env.*`, `!.env.example`, `.dev.vars`, `dist/`, `.DS_Store`, `*.log`.
3. `.env.example` avec les noms des variables, sans valeurs.
4. `README.md` : comment lancer le projet en local, comment déployer.
5. Premier commit.

## Étape 4 — Structure de base

- `<html lang="fr">`, `<meta charset>`, `<meta name="viewport">`, `<title>` et `<meta name="description">` par page, favicon.
- Pages : accueil, contact, **mentions légales**, **politique de confidentialité** ; plus **CGU/CGV**, **remboursement** et **politique de cookies** selon le cas (modèles dans `templates/legal/`, à compléter par l'utilisateur).
- Pied de page avec les liens légaux et « Gérer les cookies » si le site utilise des traceurs.
- Pages 404 et 500 propres.
- Design : suis `modules/07-design.md` (direction, palette, polices), `modules/08-animations.md` et `modules/09-textes.md` pour les textes.

## Étape 5 — Sécurité dès le jour 1

- Secrets uniquement en variables d'environnement serveur.
- En-têtes de sécurité (module 03 §1 pour Cloudflare, ou configuration de l'hébergeur).
- Formulaire de contact : validation serveur, limite de débit, protection anti-spam (champ piège ou Turnstile).
- Pas de traceur sans consentement (module 04).

## Étape 6 — Mise en ligne

1. Déployer sur l'adresse gratuite de l'hébergeur et tester.
2. Brancher le nom de domaine ; vérifier HTTPS.
3. Tester sur mobile, au clavier, et avec Lighthouse.

## Étape 7 — Lancer Blindage

Une fois le site en place, reprends `SKILL.md` depuis l'étape 0 pour un audit complet.
