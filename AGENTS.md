# AGENTS.md — pour les agents qui travaillent sur ce dépôt

Ce dépôt est **Blindage** : un kit de consignes (Markdown) et d'exemples de code qu'une IA applique à un autre projet pour l'auditer et le corriger.

> Tu veux **appliquer** Blindage à un projet ? Lis `skills/blindage/SKILL.md`. Ce fichier-ci sert seulement à modifier le kit lui-même.

## Structure

- `skills/blindage/` — le kit complet (c'est ce dossier qui est copié chez les utilisateurs) : `SKILL.md`, `CHECKLIST.md`, `modules/`, `templates/`, `examples/`, `integrations/`.
- `.claude-plugin/` — manifestes du plugin et du marketplace Claude Code.
- `README.md` — documentation.
- Version anglaise : dépôt `blindage-en` (https://github.com/max656128-star/blindage-en). Les deux dépôts doivent rester identiques, point par point : toute modification ici doit être reportée là-bas, traduite.

## Règles

- Tout ce qui est nécessaire au kit doit rester **dans** `skills/blindage/` (le plugin et `degit` ne copient que ce dossier).
- Chemins relatifs entre fichiers du kit : relatifs à `skills/blindage/`.
- Aucun secret, aucune donnée personnelle, aucun identifiant réel dans les exemples.
- Toute nouvelle vérification va dans le module **et** dans `CHECKLIST.md`, et met à jour les compteurs du README.
- Vérifie les JSON (`.claude-plugin/*.json`) et la syntaxe des exemples JavaScript (`node --check`) avant de proposer un changement.
