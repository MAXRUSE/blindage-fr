# Checklist Blindage

Chaque ligne applicable doit finir en **OK**, **Corrigé**, **À faire par toi** ou **Non applicable**. Le détail de chaque point est dans le module indiqué.

## 1. Sécurité applicative — `modules/01-securite.md`

- [ ] Aucun secret dans le code ni dans le code client (y compris variables `NEXT_PUBLIC_` / `VITE_`)
- [ ] `.env` ignoré par git, `.env.example` présent
- [ ] Variables d'environnement validées au démarrage
- [ ] Historique git scanné ; secrets fuités révoqués puis remplacés
- [ ] Authentification vérifiée côté serveur sur chaque route privée (pas d'IDOR)
- [ ] Règles Firebase / RLS Supabase actives (si utilisés)
- [ ] Mots de passe hachés (Argon2id, scrypt, bcrypt ou PBKDF2)
- [ ] Cookies de session `HttpOnly`, `Secure`, `SameSite`
- [ ] Liens de réinitialisation : aléatoires, hachés, expirants, usage unique
- [ ] Validation de toutes les entrées côté serveur
- [ ] Requêtes SQL paramétrées, pas d'exécution de commande avec des entrées utilisateur
- [ ] Pas d'injection HTML (XSS), CSP en place
- [ ] Protection CSRF sur les actions qui modifient des données
- [ ] Routes admin vérifiées côté serveur
- [ ] Limite de requêtes sur connexion, inscription, réinitialisation, formulaires, paiement
- [ ] Nombre d'essais de mot de passe limité par compte (blocage temporaire progressif)
- [ ] Expiration des sessions (inactivité + durée maximale) et des comptes inactifs ou temporaires
- [ ] En-têtes de sécurité sur pages, fichiers et API
- [ ] CORS restreint
- [ ] HTTPS imposé, pas de contenu mixte
- [ ] Envois de fichiers : type, taille, nom et stockage contrôlés
- [ ] Mode debug coupé en production, erreurs génériques côté client
- [ ] Activités suspectes journalisées, sans données sensibles
- [ ] Aucun fichier sensible servi publiquement
- [ ] Dépendances vulnérables corrigées, paquets inutiles retirés
- [ ] Valeurs absurdes refusées (quantité négative, prix, montants), total recalculé par le serveur
- [ ] Codes promo vérifiés côté serveur, limités et non cumulables
- [ ] Injection de prompt bloquée (si le site utilise une IA)
- [ ] Base de données et stockage inaccessibles sans connexion
- [ ] Attaque simulée (14 tests) : tout est bloqué

## 2. Paiements Stripe — `modules/02-stripe.md`

- [ ] Accès donné uniquement côté serveur, après vérification chez Stripe
- [ ] Signature des webhooks vérifiée, événements dédoublonnés de façon atomique
- [ ] Clés d'idempotence sur les créations
- [ ] Abonnements, remboursements et litiges synchronisés avec l'accès
- [ ] Radar configuré
- [ ] Anti card testing : limite de débit, connexion obligatoire, prix côté serveur

## 3. Cloudflare — `modules/03-cloudflare.md`

- [ ] `_headers` (HSTS, nosniff, X-Frame-Options, Referrer-Policy)
- [ ] En-têtes aussi sur les réponses du Worker
- [ ] Redirection HTTP → HTTPS
- [ ] Rate limiting connexion et paiement
- [ ] Secrets via `wrangler secret` uniquement
- [ ] `.assetsignore`
- [ ] `run_worker_first` pour `/api/*`
- [ ] Always Use HTTPS + TLS 1.2 minimum
- [ ] WAF + Bot Fight Mode
- [ ] Observabilité activée

## 4. RGPD / France-UE — `modules/04-rgpd.md`

- [ ] Bandeau cookies avec vrai consentement
- [ ] Collecte minimale
- [ ] Durées de conservation
- [ ] Droit à l'effacement (suppression de compte)
- [ ] Politique de confidentialité
- [ ] Politique de cookies
- [ ] Mentions légales
- [ ] CGU / CGV
- [ ] Page de remboursement / rétractation
- [ ] Accessibilité : alt, contrastes, clavier, labels

## 5. Qualité / UX — `modules/05-ux.md`

- [ ] Mode sombre
- [ ] Bandeau cookies
- [ ] Recherche
- [ ] Bouton retour en haut
- [ ] Menu mobile
- [ ] Animations de chargement
- [ ] Effets au survol (et au focus)
- [ ] Barre de progression
- [ ] Boutons copier
- [ ] Version imprimable
- [ ] Header fixe
- [ ] Lien d'évitement vers le contenu
- [ ] Afficher le mot de passe
- [ ] Suivi UTM (avec consentement)
- [ ] Confirmation d'envoi de formulaire
- [ ] Messages d'erreur utiles
- [ ] Fenêtres de confirmation
- [ ] Date de mise à jour
- [ ] FAQ dépliable
- [ ] Bouton de contact flottant

## 6. Design — `modules/07-design.md`

- [ ] Direction définie (public, impression, référence)
- [ ] Signes « fait par une IA » retirés
- [ ] Échelle d'espacement unique
- [ ] Palette courte en variables, clair et sombre
- [ ] 2 polices maximum, hébergées localement, échelle de tailles fixe
- [ ] Mise en page variée, une action principale par écran
- [ ] Icônes cohérentes, images réelles et optimisées
- [ ] Boutons avec des verbes précis
- [ ] Tous les états des éléments présents
- [ ] Toutes les valeurs de design en variables CSS

## 7. Animations — `modules/08-animations.md`

- [ ] Chaque animation a un rôle (expliquer, confirmer, faire patienter)
- [ ] Durées sous 400 ms, fermeture plus rapide
- [ ] Bonnes courbes, jamais `linear` pour un mouvement
- [ ] Seulement `transform` et `opacity`
- [ ] Animations interruptibles
- [ ] `prefers-reduced-motion` respecté
- [ ] Aucun contenu qui saute au chargement
- [ ] Finitions mobile (survol, tap, `dvh`, 16 px, 44 px)

## 8. Textes — `modules/09-textes.md`

- [ ] Tics d'écriture IA retirés
- [ ] Faits précis à la place des superlatifs, rien d'inventé
- [ ] Phrases courtes, vocabulaire du métier, tutoiement ou vouvoiement constant
- [ ] Page d'accueil : titre clair, preuve, action principale
- [ ] Micro-textes utiles (boutons, erreurs, états vides, confirmations)
- [ ] Ton constant sur tout le site

## 9. Rapport

- [ ] `BLINDAGE-RAPPORT.md` rempli, sans secret
- [ ] « Actions pour toi » listées dans l'ordre
- [ ] Build et tests relancés, résultats notés
