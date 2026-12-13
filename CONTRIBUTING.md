# Contribuer à Blindage

Merci ! Blindage n'est utile que s'il est **juste**. Une vérification fausse ou inventée fait plus de mal que de bien.

## Les 4 règles d'une bonne vérification

1. **Concrète** : elle dit quoi chercher (fichiers, motifs) et comment corriger.
2. **Vérifiable** : on peut prouver que c'est corrigé (une commande, un test, un résultat attendu).
3. **Sourcée** : pour une règle légale ou un réglage de fournisseur, mets le lien vers la source officielle dans la description de ta pull request (CNIL, Légifrance, documentation Stripe, Cloudflare, OWASP…).
4. **Sans risque** : jamais de commande destructive sans demande de confirmation dans le texte.

## Où modifier

| Tu veux… | Fichier |
|---|---|
| ajouter ou corriger une vérification | `skills/blindage/modules/0X-….md` **et** `skills/blindage/CHECKLIST.md` |
| changer le déroulé de l'audit | `skills/blindage/SKILL.md` |
| améliorer le rapport | `skills/blindage/templates/rapport-audit.md` |
| ajouter un exemple de code | `skills/blindage/examples/` (sans dépendance si possible, avec un README) |
| ajouter une intégration (autre IA) | `skills/blindage/integrations/` |
| la version anglaise | dépôt [blindage-en](https://github.com/max656128-star/blindage-en) : chaque changement doit être fait dans les deux dépôts |

Si tu changes le nombre de vérifications, mets à jour les compteurs du README (badge et tableau).

## Style

- Phrases courtes, tutoiement, vocabulaire simple.
- Un module se lit en moins de 10 minutes.
- Aucun secret, aucune donnée personnelle, aucun identifiant réel (clé, `price_…`, email) dans les exemples : utilise des valeurs factices évidentes (`price_REMPLACE_MOI`, `exemple.fr`).

## Pull request

1. Une pull request = un sujet.
2. Explique le problème réel que ta modification évite.
3. Teste ton changement : lance Blindage sur un petit projet et vérifie que l'IA comprend la consigne.
