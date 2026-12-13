<!-- Blindage : copie ce bloc dans le AGENTS.md à la racine de ton projet (crée-le s'il n'existe pas).
     AGENTS.md est lu par de nombreux agents de code (Codex, Cursor, Copilot, Jules, Gemini CLI…). -->

## Audit de sécurité et de conformité (Blindage)

Quand on te demande de sécuriser, auditer, « blinder » ou mettre en conformité ce projet :

1. Lis `.blindage/SKILL.md` et applique son déroulé en entier.
2. Lis chaque module de `.blindage/modules/` au moment de le traiter.
3. Écris le rapport dans `BLINDAGE-RAPPORT.md` à partir de `.blindage/templates/rapport-audit.md`.

Règles permanentes pour ce projet :
- Aucun secret dans le code ni dans les logs ; les secrets passent par les variables d'environnement serveur.
- Toute entrée est validée côté serveur ; toute route privée vérifie l'utilisateur côté serveur.
- Aucun accès payant sans vérification du paiement côté serveur.
- Aucun traceur non essentiel avant le consentement de l'utilisateur.
- Demander avant toute action irréversible (historique git, suppression de données, déploiement).
