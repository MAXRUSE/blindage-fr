# Module 08 — Animations et finitions

Objectif : des mouvements qui **aident** (montrer d'où vient un élément, confirmer une action) et qui se sentent fluides. Une animation inutile est une animation à retirer.

---

## 1. Faut-il animer ?

Anime seulement si ça sert à :
- **expliquer** un changement (un menu qui s'ouvre depuis son bouton) ;
- **confirmer** une action (un bouton qui réagit au clic) ;
- **faire patienter** (chargement).

Ne pas animer : les actions faites au clavier très souvent, les éléments qu'on voit 100 fois par jour, les chiffres et données qu'on doit lire vite.

## 2. Durées

| Cas | Durée |
|---|---|
| Réaction d'un bouton, survol | 100 à 150 ms |
| Petits éléments (menu, infobulle) | 150 à 250 ms |
| Grands éléments (fenêtre, panneau) | 250 à 400 ms |
| Jamais | plus de 500 ms pour une interface |

La fermeture est un peu **plus rapide** que l'ouverture.

## 3. Courbes

- Entrée d'un élément : ralentit à la fin (`cubic-bezier(0.2, 0.8, 0.2, 1)` ou `ease-out`).
- Sortie : accélère (`ease-in`).
- Déplacement à l'écran : `ease-in-out`.
- Jamais `linear` pour un mouvement (seulement pour une rotation continue de chargement).

## 4. Propriétés à animer

- **Uniquement** `transform` (déplacer, agrandir, tourner) et `opacity`. Elles sont fluides même sur un téléphone modeste.
- Ne pas animer `width`, `height`, `top`, `left`, `margin` : ça saccade.
- Les menus et fenêtres partent de leur déclencheur (`transform-origin` du côté du bouton) et commencent légèrement réduits (`scale(0.96)`), jamais à `scale(0)`.

## 5. Interruption

Une animation doit pouvoir être **coupée en cours** : si on referme un menu pendant qu'il s'ouvre, il repart depuis sa position actuelle. Les `transition` CSS le font naturellement ; préfère-les aux `@keyframes` pour les changements d'état.

## 6. Accessibilité

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

Rien ne clignote plus de 3 fois par seconde.

## 7. Contenu qui saute (layout shift)

- Images et vidéos : `width` et `height` (ou `aspect-ratio`) toujours renseignés.
- Polices : `font-display: swap` et une police de secours de taille proche.
- Zones chargées plus tard (pubs, intégrations, résultats) : place réservée à l'avance.
- Chiffres qui changent : `font-variant-numeric: tabular-nums`.

## 8. Mobile

- Pas d'effet réservé au survol : au doigt, il n'existe pas (`@media (hover: hover)` pour les effets de survol).
- `-webkit-tap-highlight-color: transparent` et un vrai état `:active`.
- Hauteur plein écran : `100dvh` plutôt que `100vh`.
- Champs de formulaire en 16 px minimum, sinon iPhone zoome la page.
- Zones tactiles d'au moins 44 × 44 px.

---

## Checklist animations

- [ ] Chaque animation a un rôle (expliquer, confirmer, faire patienter)
- [ ] Durées sous 400 ms, fermeture plus rapide
- [ ] Bonnes courbes, jamais `linear` pour un mouvement
- [ ] Seulement `transform` et `opacity`
- [ ] Animations interruptibles
- [ ] `prefers-reduced-motion` respecté
- [ ] Aucun contenu qui saute au chargement
- [ ] Finitions mobile (survol, tap, `dvh`, 16 px, 44 px)
