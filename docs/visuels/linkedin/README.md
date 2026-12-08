# Visuels LinkedIn

Propositions de bannière, de logo et d'images de partage pour la page LinkedIn de L'Homme &
l'Environnement, dans la charte du site : Rubik seule, couleurs de `src/styles/tokens.css`,
photos de `src/assets/photos/`.

- **`index.html`** : page de comparaison. Chaque bannière est dans une maquette de page entreprise
  (desktop et mobile), avec un logo au choix par-dessus. À ouvrir dans le navigateur, depuis le dépôt.
- **`comparaison-autonome.html`** : la même page avec images et police intégrées (3 Mo), à
  envoyer ou ouvrir seule. Régénérée par `render.mjs`.
- **`visuels.html`** : la source de tous les visuels, en HTML/CSS. `?v=banniere-voile` n'en montre
  qu'un ; `?zones` ajoute les repères LinkedIn sur les bannières.
- **`render.mjs`** : rend les PNG dans `png/` avec Chrome sans interface, sans rien à installer.
- **`topo.svg`** : courbes de niveau des images Open Graph du site (`src/lib/og.ts`).

```bash
node docs/visuels/linkedin/render.mjs
```

```bash
node docs/visuels/linkedin/render.mjs --zones
```

## Formats

| Visuel | Taille | Fichiers |
| --- | --- | --- |
| Bannière de page | 1128 × 191, et ×2 | `banniere-voile`, `banniere-basalte`, `banniere-mosaique`, `banniere-1993` |
| Logo | 400 × 400, et ×2 | `logo-blanc`, `logo-basalte`, `logo-sauge` (`logo-complet` pour comparer) |
| Image de partage | 1200 × 627, et ×2 | `partage-topo`, `partage-photo` |

## Zones à laisser libres sur la bannière

En pixels de la bannière 1128 × 191 :

- **Logo sur desktop** : coin bas-gauche, 300 × 120.
- **Logo sur mobile** : la bannière est recadrée sur les côtés (on garde x 239 → 889 environ) et le
  logo recouvre x 239 → 420 sous y = 110.
- Le message tient donc **entre x 420 et 889**. Les fichiers `*-zones.png` montrent ces repères.

Les proportions de LinkedIn viennent d'une capture de la page actuelle (bannière de 804 px, logo de
128 px qui chevauche de moitié) ; la maquette mobile est une approximation, à vérifier une fois la
bannière posée.

## Contrastes

| Texte | Fond | Rapport |
| --- | --- | --- |
| Blanc | voile 62 % (`--voile`) posé sur du blanc pur, pire cas | 4,63:1 |
| Blanc | dégradé à 85 % (image de partage photo) | 10,1:1 |
| Blanc | basalte | 9,38:1 |
| Vert clair (sur-titre) | basalte | 7,32:1 |
| Basalte | vert clair | 7,32:1 |
| Basalte | blanc | 9,38:1 |

Logos (élément graphique, non soumis au contraste du texte) : sauge sur basalte 3,65:1, sauge sur
blanc et blanc sur sauge 2,57:1.
