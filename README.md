<div align="center">

# 🛡️ Blindage (French version)

**Sécurise et fiabilise ton site en une seule commande.**
Ton IA audite tout le projet, corrige ce qui peut l'être, puis te rend un rapport clair.

[![Licence MIT](https://img.shields.io/badge/licence-MIT-blue.svg)](LICENSE)
[![Plugin Claude Code](https://img.shields.io/badge/Claude%20Code-plugin-d97757)](#claude-code)
[![Cursor · Copilot · Codex](https://img.shields.io/badge/Cursor%20%C2%B7%20Copilot%20%C2%B7%20Codex-compatible-555)](#nimporte-quelle-ia)
[![100 vérifications](https://img.shields.io/badge/v%C3%A9rifications-100-2ea44f)](skills/blindage/CHECKLIST.md)
[![PRs bienvenues](https://img.shields.io/badge/PRs-bienvenues-brightgreen.svg)](CONTRIBUTING.md)

**Français** · [English version](https://github.com/max656128-star/blindage-en)

</div>

---

Tu as construit ton site avec une IA. Il marche. Mais :

- ta clé Stripe est peut-être dans le code envoyé au navigateur ;
- n'importe qui peut peut-être s'offrir l'accès payant en ouvrant `/merci?success=true` ;
- ton Google Analytics se lance peut-être avant le bandeau cookies ;
- et tes mots de passe sont peut-être hachés avec un simple SHA-256.

**Blindage** donne à ton IA (Claude Code, Cursor, Copilot, Codex…) une méthode complète : **100 vérifications** en 8 modules, des corrections concrètes, du code d'exemple éprouvé et un modèle de rapport. Sécurité, paiements, RGPD, mais aussi **design, animations et textes** : ton site devient solide **et** beau. Une commande, elle fait le reste.

## ⚡ Démarrage

### Claude Code

Dans Claude Code, tape ces deux commandes :

```
/plugin marketplace add max656128-star/blindage-fr
/plugin install blindage@blindage-fr
```

Puis dis simplement : **« Blinde mon site »** (ou tape `/blindage:blindage`).

<details>
<summary>Sans plugin : installation manuelle du skill</summary>

```bash
git clone --depth 1 https://github.com/max656128-star/blindage-fr.git
cp -r blindage-fr/skills/blindage ~/.claude/skills/
```

Sous Windows (PowerShell) : `Copy-Item -Recurse blindage-fr\skills\blindage $HOME\.claude\skills\`

Ensuite, dans Claude Code : `/blindage`.
</details>

### N'importe quelle IA

Pour Cursor, GitHub Copilot, Codex, Windsurf, Gemini CLI… : ouvre ton projet, passe ton IA en **mode agent**, et colle **ce seul prompt** :

```text
Exécute `npx --yes degit max656128-star/blindage-fr/skills/blindage .blindage` à la racine du projet,
puis lis `.blindage/SKILL.md` et applique-le en entier à ce projet.
À la fin, donne-moi le rapport BLINDAGE-RAPPORT.md.
```

Pas de Node.js ? Remplace la première ligne par :
`git clone --depth 1 https://github.com/max656128-star/blindage-fr.git .blindage-src` puis copie `.blindage-src/skills/blindage` vers `.blindage`.

Pour que ton outil le retienne (règle Cursor, prompt Copilot `/blindage`, `AGENTS.md`) : voir [`skills/blindage/integrations/`](skills/blindage/integrations/).

## 🔍 Ce que Blindage vérifie

| Module | Points | Exemples |
|---|---|---|
| [**1. Sécurité applicative**](skills/blindage/modules/01-securite.md) | 30 | secrets dans le code et dans **l'historique git** (puis révocation), vraie authentification, mots de passe hachés, **essais de mot de passe limités**, **expiration des comptes et sessions**, XSS, CSRF, injection SQL, routes admin, limite de requêtes, CORS, en-têtes, cookies de session, liens de réinitialisation, envois de fichiers, mode debug, dépendances vulnérables, fichiers exposés, journal des activités suspectes, **valeurs absurdes**, **codes promo**, **injection de prompt (IA)**, **base de données exposée**, **attaque simulée en 14 tests** |
| [**2. Paiements Stripe**](skills/blindage/modules/02-stripe.md) | 6 | paiement vérifié côté serveur, webhooks signés et dédoublonnés, idempotence, abonnements synchronisés, Radar, anti card testing |
| [**3. Cloudflare**](skills/blindage/modules/03-cloudflare.md) | 10 | `_headers`, en-têtes dans le Worker, HTTPS, rate limiting, `wrangler secret`, `.assetsignore`, `run_worker_first`, TLS, WAF / Bot Fight Mode, observabilité |
| [**4. RGPD / France-UE**](skills/blindage/modules/04-rgpd.md) | 10 | vrai consentement cookies, durées de conservation, droit à l'effacement, confidentialité, CGU/CGV, cookies, remboursement, mentions légales, accessibilité |
| [**5. Qualité / UX**](skills/blindage/modules/05-ux.md) | 20 | mode sombre, recherche, menu mobile, lien d'évitement, afficher le mot de passe, FAQ dépliable, messages d'erreur, confirmations… |
| [**6. Créer un site**](skills/blindage/modules/06-creer-un-site.md) | guide | démarrer un projet propre, étape par étape |
| [**7. Design**](skills/blindage/modules/07-design.md) | 10 | une vraie personnalité visuelle, fin du look « fait par une IA », espacements, couleurs, polices |
| [**8. Animations**](skills/blindage/modules/08-animations.md) | 8 | mouvements fluides et utiles, rien qui saute au chargement, finitions mobile |
| [**9. Textes**](skills/blindage/modules/09-textes.md) | 6 | textes naturels, sans tics d’écriture IA, page d’accueil claire |

La liste complète, en cases à cocher : [**CHECKLIST.md**](skills/blindage/CHECKLIST.md).

## 💡 Nos conseils pour ton site

### 💳 Pour les paiements, on te conseille Stripe

**Pourquoi Stripe ?**
- Pas d'abonnement : tu paies seulement une commission sur chaque vente.
- La page de paiement est hébergée par Stripe : les numéros de carte ne passent **jamais** par ton site.
- Carte bancaire, Apple Pay, Google Pay et beaucoup d'autres moyens de paiement.
- Anti-fraude inclus (Radar).
- Abonnements, factures et espace client prêts à l'emploi.

**Ce que Blindage met en place avec Stripe :**
- ✅ **Personne n'a l'accès payant sans avoir vraiment payé** : le serveur vérifie chaque paiement directement chez Stripe.
- ✅ **Pas de double paiement** : un double clic ou un message reçu deux fois ne compte qu'une fois.
- ✅ **Messages de Stripe vérifiés** : signature contrôlée, impossible d'envoyer un faux « paiement réussi ».
- ✅ **Abonnements toujours à jour** : résiliation, impayé, remboursement ou litige retirent l'accès automatiquement.
- ✅ **Anti-fraude Radar** activé.
- ✅ **Protection contre les cartes volées** : paiement réservé aux comptes connectés, nombre d'essais limité, prix calculé par le serveur (jamais par le navigateur).

Détails : [module Stripe](skills/blindage/modules/02-stripe.md) · Code prêt à l'emploi : [exemple Stripe](skills/blindage/examples/stripe/)

### ☁️ Pour l'hébergement, on te conseille Cloudflare

**Pourquoi Cloudflare ?**
- **Gratuit** : l'offre gratuite suffit pour la plupart des sites (pages et fichiers servis sans limite, 100 000 requêtes par jour pour la partie serveur).
- **HTTPS automatique** : le cadenas, sans rien configurer.
- **Rapide partout** : ton site est copié dans des centaines de villes dans le monde.
- **Protégé contre les attaques** : protection DDoS incluse, sans limite.
- **Mise en ligne en une commande** : `npx wrangler deploy`.
- Ton propre nom de domaine, des secrets bien rangés et des logs pour voir ce qui se passe.

**Les 10 réglages que Blindage met en place :**
1. En-têtes de sécurité sur toutes les pages (fichier `_headers`)
2. Les mêmes en-têtes sur les réponses du serveur (Worker)
3. Redirection automatique de `http://` vers `https://`
4. Limite de requêtes sur la connexion et le paiement
5. Secrets rangés avec `wrangler secret`, jamais dans le code
6. Fichiers privés jamais publiés (`.assetsignore`)
7. Les routes `/api/` passent toujours par le serveur (`run_worker_first`)
8. HTTPS obligatoire et version TLS minimum (dans le tableau de bord)
9. Pare-feu (WAF) et blocage des robots (Bot Fight Mode)
10. Logs activés pour surveiller le site

Détails : [module Cloudflare](skills/blindage/modules/03-cloudflare.md) · Fichiers prêts à l'emploi : [exemple Cloudflare](skills/blindage/examples/cloudflare/)

## ⚙️ Comment ça marche

```
 1. Préparer     → branche git dédiée, rien n'est perdu
 2. Inventaire   → langage, hébergeur, paiements, formulaires, cookies…
 3. Modules      → pour chaque point : chercher · corriger · vérifier · noter
 4. Vérification → build, tests, nouvelle recherche de secrets
 5. Rapport      → BLINDAGE-RAPPORT.md + la liste « Actions pour toi »
```

Les règles que l'IA doit suivre :

- 🔒 **Elle n'affiche jamais un secret**, et ne tape jamais de mot de passe à ta place.
- ✋ **Elle demande avant toute action irréversible** : réécrire l'historique git, supprimer, déployer, mettre à jour en version majeure.
- 🧾 **Elle n'invente rien** : une information légale manquante devient `[À COMPLÉTER]`, pas un faux SIRET.
- 🧪 **Elle ne casse pas ton site** : petites modifications, build et tests relancés après chaque module.

## 📄 Le rapport

À la fin, tu obtiens `BLINDAGE-RAPPORT.md` ([modèle](skills/blindage/templates/rapport-audit.md)) :

```markdown
## En bref
| Gravité  | Trouvés | Corrigés | À faire par toi |
| Critique |    2    |    2     |        1        |
| Haute    |    5    |    4     |        1        |

## Actions pour toi (dans l'ordre)
1. [ ] Révoquer l'ancienne clé Stripe (elle était dans l'historique git)
2. [ ] Poser la nouvelle : npx wrangler secret put STRIPE_SECRET_KEY
3. [ ] Cloudflare → SSL/TLS → Edge Certificates → Always Use HTTPS
```

## 🧰 Ce que contient le kit

```
skills/blindage/
├── SKILL.md                 ← le prompt tout-en-un (point d'entrée)
├── CHECKLIST.md             ← 100 vérifications à cocher
├── modules/                 ← un fichier par thème (01 à 09)
├── templates/
│   ├── rapport-audit.md     ← modèle du rapport final
│   └── legal/               ← mentions légales, confidentialité, cookies, CGU, remboursement
├── examples/
│   ├── cloudflare/          ← wrangler.jsonc, worker.js, _headers, .assetsignore
│   ├── stripe/              ← paiement + webhook signé et dédoublonné (Workers + D1, sans dépendance)
│   └── cookie-consent/      ← bandeau cookies conforme, sans dépendance
└── integrations/            ← Cursor, GitHub Copilot, AGENTS.md
```

Tu peux aussi utiliser un module seul : « Applique seulement le module Stripe de Blindage ».

## ⚠️ Ce que Blindage n'est pas

- **Pas un avis juridique.** Les modules RGPD et les modèles légaux couvrent les obligations courantes en France et dans l'UE ; pour une activité sensible, consulte un professionnel.
- **Pas un test d'intrusion.** C'est un audit guidé du code et de la configuration, fait par ton IA. Il élimine les erreurs les plus fréquentes, il ne remplace pas un audit humain pour un projet critique.
- **Pas magique.** Certaines actions ne peuvent être faites que par toi (révoquer une clé, activer une option dans un tableau de bord) : le rapport te les donne dans l'ordre, une par ligne.

## 🏷️ Ton badge

Ton site est passé par Blindage ? Ajoute ce badge à ton README :

[![Blindé avec Blindage](https://img.shields.io/badge/blind%C3%A9%20avec-Blindage-2ea44f)](https://github.com/max656128-star/blindage-fr)

```markdown
[![Blindé avec Blindage](https://img.shields.io/badge/blind%C3%A9%20avec-Blindage-2ea44f)](https://github.com/max656128-star/blindage-fr)
```

## ❓ Questions fréquentes

<details>
<summary><b>Est-ce que ça marche avec mon framework ?</b></summary>

Oui : les modules décrivent **quoi** chercher et **comment** corriger, et l'IA adapte au langage du projet (Next.js, Astro, SvelteKit, Express, Django, Laravel, Rails, HTML statique…). Les exemples de code visent Cloudflare Workers, mais les principes sont les mêmes partout.
</details>

<details>
<summary><b>Mon code est-il envoyé quelque part ?</b></summary>

Blindage, ce sont des fichiers texte : aucun serveur, aucune télémétrie. Ton code n'est lu que par l'IA que tu utilises déjà.
</details>

<details>
<summary><b>Ça va modifier mon code sans me demander ?</b></summary>

L'IA travaille sur une branche git dédiée, corrige par petites étapes et **demande avant toute action irréversible**. Tu veux juste le diagnostic ? Dis « audit seulement, ne touche à rien ».
</details>

<details>
<summary><b>Combien de temps ça prend ?</b></summary>

De quelques minutes pour un petit site statique à une heure ou plus pour une application avec paiements. Tu peux lancer un seul module à la fois.
</details>

## 🤝 Contribuer

Un point manque ? Une règle a changé ? Lis [CONTRIBUTING.md](CONTRIBUTING.md) : chaque vérification doit être **concrète**, **vérifiable** et **sourcée**.

## 📜 Licence

[MIT](LICENSE) — utilise, modifie, partage librement.
