# Rapport Blindage — [nom du projet]

> Généré par [Blindage](https://github.com/max656128-star/blindage-fr) le [AAAA-MM-JJ].
> Ce rapport ne contient aucun secret. Ce n'est pas un avis juridique.

## En bref

| Gravité | Trouvés | Corrigés | À faire par toi |
|---|---|---|---|
| Critique | 0 | 0 | 0 |
| Haute | 0 | 0 | 0 |
| Moyenne | 0 | 0 | 0 |
| Basse | 0 | 0 | 0 |

**État général** : [une phrase simple, ex. « Le site est sécurisé pour les paiements ; il reste 3 réglages à faire dans Cloudflare. »]

## Projet analysé

- Pile : [langage, framework, hébergement, base de données]
- Branche : `blindage/audit-AAAA-MM-JJ`
- Modules : Sécurité [fait] · Stripe [fait / non applicable] · Cloudflare [fait / non applicable] · RGPD [fait] · UX [fait] · Design [fait] · Animations [fait] · Textes [fait]

## Actions pour toi (dans l'ordre)

Ce que je ne peux pas faire à ta place. Une action par ligne.

1. [ ] [ex. Révoquer l'ancienne clé Stripe : Stripe → Développeurs → Clés API → …]
2. [ ] [ex. Poser le nouveau secret : `npx wrangler secret put STRIPE_SECRET_KEY`]
3. [ ] [ex. Compléter `[À COMPLÉTER : SIRET]` dans la page mentions légales]

## Problèmes trouvés

### Critique

| # | Problème | Où | Ce qui a été fait |
|---|---|---|---|
| C1 | [ex. Clé secrète dans le code client] | `src/config.js:12` | Corrigé : déplacée en variable serveur. **Clé à révoquer** (action 1). |

### Haute

| # | Problème | Où | Ce qui a été fait |
|---|---|---|---|

### Moyenne

| # | Problème | Où | Ce qui a été fait |
|---|---|---|---|

### Basse

| # | Problème | Où | Ce qui a été fait |
|---|---|---|---|

## Attaque simulée

| # | Test | Résultat |
|---|---|---|
| 1 | [ex. Ouvrir /admin sans être admin] | [bloqué / faille corrigée] |

## Recommandations

- [ex. Paiements : passer à Stripe Checkout, la carte ne passerait plus par ton site.]
- [ex. Hébergement : Cloudflare, offre gratuite, HTTPS automatique et protection DDoS.]

## Ce qui était déjà bien

- [ex. Requêtes SQL déjà paramétrées]

## Vérifications

| Vérification | Résultat |
|---|---|
| Build | [OK / erreur / pas de script] |
| Tests | [N réussis / N échoués / pas de tests] |
| Linter | [OK / N avertissements / pas de linter] |
| Recherche de secrets dans le code | [aucun trouvé] |
| Scan de l'historique git | [outil utilisé, résultat] |
| Audit des dépendances | [N vulnérabilités restantes, et pourquoi] |
| En-têtes HTTP (si en ligne) | [OK / non vérifié] |

## Non vérifié

- [Tout ce qui n'a pas pu être testé, et pourquoi]

## Fichiers modifiés

- `chemin/du/fichier` — [ce qui a changé en une ligne]
