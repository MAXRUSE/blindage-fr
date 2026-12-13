# Module 04 — RGPD et conformité France / UE

Objectif : que le site respecte la vie privée des visiteurs et les obligations légales françaises et européennes.

> **Avertissement à répéter dans le rapport** : ce module aide à repérer et corriger les manques les plus courants. Ce n'est **pas** un avis juridique. Pour une activité à risque (santé, enfants, gros volumes de données), l'utilisateur doit consulter un professionnel.

**Règle absolue** : ne jamais inventer une information légale (nom, adresse, SIRET, hébergeur, médiateur, durée). Utilise `[À COMPLÉTER : …]` et liste ces trous dans « Actions pour toi ». Les modèles sont dans `templates/legal/`.

Risque : sanctions de la CNIL et des autres autorités européennes, jusqu'à 20 millions d'euros ou 4 % du chiffre d'affaires mondial annuel (le plus élevé des deux).

---

## 1. Bandeau cookies avec un vrai consentement

**Chercher** : scripts de mesure ou de publicité chargés directement (Google Analytics / `gtag`, Google Tag Manager, Meta Pixel, Hotjar, Clarity, TikTok, LinkedIn Insight, vidéos YouTube intégrées, polices Google chargées depuis Google), cookies posés au chargement, bandeau sans bouton « Refuser ».

**Règles (lignes directrices de la CNIL)**
- **Aucun** cookie ou traceur non essentiel avant le consentement.
- **Refuser doit être aussi simple qu'accepter** : bouton « Tout refuser » au même niveau et aussi visible que « Tout accepter ».
- Choix par finalité (mesure d'audience, publicité, contenus tiers…).
- Fermer le bandeau (croix) = refus.
- Le choix est conservé ; la CNIL recommande de redemander au bout de **6 mois** environ. Garder la preuve du consentement (date, choix, version du bandeau).
- Un lien permanent « Gérer les cookies » (souvent dans le pied de page) pour changer d'avis aussi facilement.
- Exemptés de consentement : cookies strictement nécessaires (session, panier, sécurité, mémorisation du choix cookies) et certains outils de mesure d'audience configurés selon les conditions d'exemption de la CNIL.

**Corriger**
- Si le projet a déjà une solution (Tarteaucitron, Axeptio, Didomi, Cookiebot, Klaro…), vérifier sa configuration selon les règles ci-dessus.
- Sinon : `examples/cookie-consent/` (sans dépendance) bloque les scripts tant que le consentement n'est pas donné (`type="text/plain" data-consent="analytics"`).
- Remplacer les intégrations YouTube par `youtube-nocookie.com` ou un aperçu cliquable ; héberger les polices localement.

## 2. Collecte minimale

Pour chaque formulaire : chaque champ est-il **nécessaire** ? Retirer les champs « au cas où » (date de naissance, téléphone, adresse… si inutiles). Champs obligatoires marqués. Pas de case pré-cochée pour la newsletter ou le partage de données.

## 3. Durée de conservation

**Chercher** : données sans date d'expiration (comptes inactifs, logs, messages de contact, paniers abandonnés, événements Stripe).

**Corriger**
- Définir une durée par catégorie et l'écrire dans la politique de confidentialité. Repères courants : prospects sans réponse — 3 ans après le dernier contact (recommandation CNIL) ; logs de sécurité — 6 à 12 mois ; comptes inactifs — suppression ou anonymisation après une période annoncée, avec email de prévenance ; pièces comptables — 10 ans (obligation légale, en archive restreinte).
- Mettre en place la suppression automatique quand c'est simple (tâche planifiée, `Cron Trigger` Cloudflare, TTL de base de données). Sinon, le noter dans « Actions pour toi ».

## 4. Droit à l'effacement et autres droits

**Corriger**
- Une manière simple de **supprimer son compte** (bouton dans le profil, avec confirmation), qui efface ou anonymise réellement les données (base, stockage de fichiers, outils tiers comme l'emailing). Garder seulement ce qu'une loi oblige à garder (factures).
- Un moyen de **contact** pour les autres droits : accès, rectification, portabilité (export des données en JSON/CSV), opposition, limitation. Réponse sous **un mois**.
- Abonnement Stripe : la suppression du compte doit aussi résilier l'abonnement.

## 5. Politique de confidentialité

Page accessible depuis chaque page (pied de page) et depuis chaque formulaire. Contenu minimum (articles 13-14 du RGPD) : identité et contact du responsable de traitement ; contact du DPO s'il y en a un ; finalités et base légale de chaque traitement ; destinataires et sous-traitants (hébergeur, Stripe, emailing, analytics…) ; transferts hors UE et garanties ; durées de conservation ; droits des personnes et comment les exercer ; droit de réclamation auprès de la CNIL ; caractère obligatoire ou non des champs. Modèle : `templates/legal/politique-confidentialite.md`.

## 6. Politique de cookies

Liste des cookies et traceurs (nom, fournisseur, finalité, durée), comment changer son choix. Modèle : `templates/legal/politique-cookies.md`.

## 7. Mentions légales (obligatoires en France — LCEN, art. 6)

Éditeur : nom ou dénomination sociale, adresse, contact (email, téléphone), numéro d'immatriculation (RCS / RNE / SIREN) et capital pour une société, numéro de TVA si assujetti ; directeur ou directrice de la publication ; **hébergeur** : nom, adresse, téléphone. Un particulier non professionnel peut garder l'anonymat en donnant les coordonnées de l'hébergeur, mais doit lui avoir communiqué son identité. Modèle : `templates/legal/mentions-legales.md`.

## 8. CGU / CGV

- **CGU** (conditions d'utilisation) : règles d'usage du service, compte, contenu des utilisateurs, responsabilités, résiliation.
- **CGV** (conditions de vente), si vente aux consommateurs : prix TTC, caractéristiques, paiement, livraison ou accès, droit de rétractation, garanties légales, **médiateur de la consommation** (obligatoire en France pour le B2C), loi applicable.
- Acceptation explicite au moment de l'inscription ou de l'achat (case non pré-cochée ou mention claire près du bouton).
- Modèle : `templates/legal/cgu.md`.

## 9. Page de remboursement / rétractation

- Vente à distance à un consommateur : **droit de rétractation de 14 jours** (Code de la consommation).
- Contenu numérique fourni immédiatement (accès à une app, téléchargement) : le droit peut être perdu **seulement** si le client a donné son accord exprès à l'exécution immédiate **et** reconnu perdre son droit — il faut une case ou une mention explicite **avant** le paiement, plus une confirmation écrite (email).
- Abonnements : résiliation en ligne simple (« résiliation en trois clics », obligatoire en France depuis le 1er juin 2023 pour les contrats conclus en ligne avec des consommateurs).
- Indiquer comment demander un remboursement, le délai et le moyen de remboursement. Modèle : `templates/legal/remboursement.md`.

## 10. Accessibilité

- Images : attribut `alt` descriptif ; `alt=""` pour les images décoratives.
- Contrastes WCAG AA : **4,5:1** pour le texte normal, **3:1** pour le grand texte et les éléments d'interface. Vérifie les couleurs principales (texte, boutons, liens, placeholders).
- Formulaires : chaque champ a un `<label>` ; erreurs annoncées (`aria-describedby`, `aria-live`).
- Navigation au clavier complète, focus visible, lien d'évitement (module 05), `lang` sur `<html>`, titres hiérarchisés (`h1` unique).
- Respecter `prefers-reduced-motion`.
- Contexte légal : l'**European Accessibility Act** s'applique depuis le 28 juin 2025 à de nombreux services en ligne vendus aux consommateurs (dont le commerce en ligne), avec exemption pour les micro-entreprises de services. En France, le référentiel est le **RGAA**. Signale-le dans le rapport sans conclure à la place de l'utilisateur.

---

## Checklist RGPD

- [ ] Aucun traceur non essentiel avant consentement
- [ ] « Tout refuser » aussi simple que « Tout accepter », lien « Gérer les cookies »
- [ ] Formulaires réduits au nécessaire, pas de case pré-cochée
- [ ] Durées de conservation définies (et appliquées si possible)
- [ ] Suppression de compte fonctionnelle (et résiliation de l'abonnement)
- [ ] Politique de confidentialité complète
- [ ] Politique de cookies
- [ ] Mentions légales
- [ ] CGU / CGV avec acceptation explicite
- [ ] Page remboursement / rétractation, résiliation en ligne
- [ ] Textes alternatifs, contrastes AA, clavier, labels
- [ ] Toutes les informations manquantes listées dans « Actions pour toi »
