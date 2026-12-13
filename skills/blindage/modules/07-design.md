# Module 07 — Design : un site qui a sa propre personnalité

Objectif : que le site ait l'air **pensé par quelqu'un**, pas sorti d'un générateur. Un visiteur doit pouvoir reconnaître la marque sans voir le logo.

**Méthode**
1. Trouve une direction **à partir du projet lui-même** (son métier, son public, son ton), pas d'une mode.
2. Corrige dans cet ordre : espacement → couleurs → typographie → mise en page → icônes et images → détails.
3. Garde ce qui marche déjà. Pas de refonte totale sans l'accord de l'utilisateur : propose d'abord la direction en 3 lignes.

---

## 1. Trouver la direction

Réponds à ces 3 questions avant de toucher au code :
- **Pour qui ?** (ex. artisans pressés, étudiants, clients haut de gamme)
- **Quelle impression en 1 mot ?** (ex. solide, chaleureux, précis, joueur)
- **Une référence du monde réel ?** (ex. une revue papier, un carnet d'atelier, un tableau de bord d'avion)

La réponse guide tout le reste. Un site pour un plombier et un site pour un studio de musique ne doivent pas se ressembler.

## 2. Les signes d'un site « fait par une IA » (à retirer)

| Signe | À la place |
|---|---|
| Dégradés violet-bleu partout | 1 couleur principale tirée de la marque, utilisée avec retenue |
| Texte en dégradé | Texte plein, contraste net |
| Lueurs, ombres colorées, halos | Ombres neutres et discrètes, ou aucune |
| Formes floues (« blobs ») en fond | Fond uni, ou une texture liée au métier |
| Emojis comme icônes de titres | Une seule famille d'icônes au trait régulier, ou pas d'icône |
| Badges « Nouveau ✨ », éléments qui clignotent | Rien, ou une vraie info datée |
| Petits titres en MAJUSCULES très espacées au-dessus de chaque section | Titres normaux, hiérarchie par la taille et la graisse |
| Trois cartes identiques « Rapide / Sécurisé / Simple » | Des preuves concrètes : chiffres, captures, témoignages réels |
| Coins très arrondis sur tout | Un rayon cohérent (ex. 6 px partout) |
| Espacements au hasard | Une échelle fixe (ex. 4, 8, 12, 16, 24, 32, 48, 64) |

## 3. Espacement

- Une seule échelle d'espacement, en variables CSS (`--space-1` à `--space-8`).
- Plus d'espace **entre** les groupes qu'**à l'intérieur** des groupes : c'est ce qui rend une page lisible.
- Largeur de texte confortable : 60 à 75 caractères par ligne (`max-width: 65ch`).

## 4. Couleurs

- 1 couleur de marque, 1 couleur d'accent au maximum, et une gamme de gris **légèrement teintés** de la couleur principale (plus naturel qu'un gris pur).
- Couleurs en variables CSS, avec une version claire et une version sombre.
- Contraste AA minimum (module 04 §10).
- Les couleurs d'état (succès, erreur, alerte) sont réservées à leur rôle.

## 5. Typographie

- 2 polices au maximum (souvent 1 suffit), **hébergées localement**.
- Une police qui va avec la direction : une sérif pour l'éditorial ou le luxe, une sans-sérif nette pour un outil, une monospace pour du technique.
- Échelle de tailles fixe (ex. 14, 16, 18, 22, 28, 36, 48).
- Interligne : 1,5 à 1,7 pour le texte, 1,1 à 1,25 pour les grands titres. Grands titres : léger resserrement des lettres (`letter-spacing: -0.01em` à `-0.02em`).
- Chiffres alignés dans les tableaux et prix (`font-variant-numeric: tabular-nums`).

## 6. Mise en page

- Une grille simple et constante. Pas tout centré : l'alignement à gauche se lit mieux.
- Une seule action principale par écran ; les autres boutons sont secondaires.
- Varier les sections : alterner texte et visuel, pleine largeur et colonne, pour éviter l'effet « liste de cartes ».

## 7. Icônes et images

- Une seule famille d'icônes, même épaisseur de trait, même taille.
- Images réelles du métier plutôt que des illustrations génériques. À défaut, des formes simples dans les couleurs de la marque.
- Images optimisées (`width`/`height` renseignés, formats WebP/AVIF, `loading="lazy"` sous la ligne de flottaison).

## 8. Textes de l'interface

- Boutons avec un verbe précis : « Réserver un créneau », pas « Commencer ».
- Pas de jargon marketing vide (voir module 09).

## 9. Détails qui font « pro »

- États de tous les éléments : survol, focus visible, actif, désactivé, chargement, vide, erreur.
- Favicon, image de partage (`og:image`), titre de page propre.
- Aucun texte de remplissage (« Lorem ipsum »), aucun lien mort, aucune page « bientôt disponible » oubliée.
- Le site reste beau quand le contenu est long, court ou absent (nom très long, liste vide).

## 10. Système de design minimal

À la fin, toutes les valeurs (couleurs, espacements, tailles, rayons, ombres) sont dans des **variables CSS** à un seul endroit. Plus aucune valeur « en dur » dispersée.

---

## Checklist design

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
