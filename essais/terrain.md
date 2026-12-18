# Panorama 3 · Italie / Italy

18 décembre 2026 · Build `2e0e5f9bb70a` · BeamNG.drive 0.41 · Direct3D 12 · [English](#english) · [Site](https://l9v42.github.io/panorama-3/)

## Une roue qui patine

Nous avons alterné deux configurations sur une même piste meuble humide. Même pick-up, accélérateur à fond, frein à 42 % durant le patinage, séquence de 10,4 secondes simulées avec arrêt final. Nous avons relevé les demandes de mise à jour du terrain et la profondeur nette en fin d’essai au niveau de la première roue suivie. Chaque essai se termine par un contrôle du retour à la hauteur initiale sur 529 points.

| Essai / Run | Configuration | Mises à jour / Updates | Profondeur / Depth (mm) | Points restaurés / Restored |
|---:|:---|---:|---:|---:|
| 1 | A | 19 | 125.31 | 529 / 529 |
| 2 | B | 14 | 119.27 | 529 / 529 |
| 3 | B | 13 | 100.62 | 529 / 529 |
| 4 | A | 18 | 118.48 | 529 / 529 |
| 5 | B | 13 | 122.31 | 529 / 529 |
| 6 | A | 18 | 118.44 | 529 / 529 |
| 7 | A | 18 | 121.58 | 529 / 529 |
| 8 | B | 13 | 123.57 | 529 / 529 |

La référence A demande 18,25 mises à jour en moyenne. B, la configuration retenue, en demande 13,25, soit 27,4 % de moins. En contrepartie, la moyenne des profondeurs mesurées passe de 120,95 à 116,44 mm. On ne peut pas déduire une amélioration des FPS de ce comptage. Des à-coups restent possibles pendant les modifications de terrain. Quatre essais par configuration ne suffisent pas pour généraliser à toutes les cartes.

## La limite entre l’eau et la neige

Cinq cadrages fixes, précipitations suspendues. Pour chaque vue, nous comparons deux témoins sans neige, le rendu antérieur et deux prises avec correction. Un échantillon de terrain est retenu quand la hauteur du point visible et celle du terrain coïncident à 10 cm près et que les deux témoins diffèrent d’au plus 7 niveaux RVB en moyenne quadratique. On retient les points à au moins 20 cm sous la surface ou à au moins 50 cm au-dessus. Les vues sans point admissible dans une catégorie n’ajoutent rien à son total.

Nous utilisons la médiane des couleurs d’un carré de 3 × 3 pixels. Un éclaircissement exige plus de 6 niveaux de luminance supplémentaire par rapport aux deux témoins et un écart RVB d’au moins 8 niveaux et au moins trois fois la dérive entre témoins.

| Points / Samples | Nombre / Count | Ancien / Previous | Nouveau 1 / Updated 1 | Nouveau 2 / Updated 2 |
|---|---:|---:|---:|---:|
| Immergés / Submerged | 3 106 | 1 985 | 2 | 3 |
| Émergés / Above water | 5 726 | 5 685 | 5 675 | 5 684 |

Un éclaircissement peut également venir d’une variation de lumière. L’essai évalue un effet visible de la couche de neige sur ces images. Il ne valide ni la physique de la mer ni une couverture de toutes les cartes.

[Ancien rendu](../photos/rivage-old.webp) · [Nouveau rendu](../photos/rivage-back.webp) · [Essai à distance](route.md)

## English

We alternated four runs each of A (control) and B (updated) with the same pickup on wet, soft ground. During wheelspin we used full throttle and 42% braking. Each run lasted 10.4 simulated seconds, including stopping. The first table shows terrain update requests, final net depth at the first tracked wheel and the number of grid samples restored when the effect was turned off. Requests decreased from 18.25 to 13.25 per run on average, down 27.4%. Mean depth changed from 120.95 to 116.44 mm. Frame time spikes remain possible. This small test does not measure FPS gains.

For the second table we used five fixed coastal views, each with two snow-free controls, the previous render and two captures with the fix. We took the median RGB over 3 × 3 pixels, keeping terrain within 10 cm of the visible hit and a control drift of at most 7 RMS levels. Samples were at least 20 cm below water or 50 cm above it. A positive detection required a luminance increase above 6 versus both controls and an RMS colour difference of at least 8 levels and three times the control drift. Lighting can affect this optical test. These results apply to the sampled views and do not establish physical accuracy or map-wide coverage.

[Previous](../photos/rivage-old.webp) · [Updated](../photos/rivage-back.webp) · [Distance test](route.md#test-notes)