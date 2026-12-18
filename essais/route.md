# Neige et sol mouillé sur Italy

*Essai du 18 décembre 2026 · Panorama 3 · révision `9fe6b2916abd` · [English](#test-notes)*

## Résultats

La voiture reste garée. Dans les neuf directions de contrôle, le rendu des surfaces change jusqu’à **4 670 m de la voiture**. Sur la vue de l’île, la plus grande distance mesurée est de **3 877 m**. La caméra libre se trouve en altitude. Les distances partent du véhicule.

| Points de terrain stables | Neige détectée | Effet de sol mouillé détecté |
|---|---:|---:|
| Ensemble des vues | 4 079 / 4 111 | 5 489 / 5 841 |
| À plus de 1 500 m | 3 949 / 3 980 | 4 324 / 4 567 |
| À plus de 3 000 m | 1 573 / 1 583 | 1 704 / 1 740 |

[Terrain d’origine](../photos/horizon-dry.webp) · [Neige](../photos/horizon-snow.webp) · [Sol mouillé](../photos/horizon-wet.webp) · [Données par vue](horizon.json)

## Mesure

1. Sur BeamNG.drive 0.41 sous Direct3D 12, figer le jeu, la caméra et le ciel. Conserver la surface choisie et couper les précipitations. Pour chaque vue, mesurer le rendu entre deux témoins où la passe de surface est coupée.
2. Tracer 75 × 43 rayons par vue. Conserver le terrain à moins de 6,5 km de la caméra, à plus de 2,3 m au-dessus du niveau d’eau retenu et à au moins 6 m des limites du terrain. Écarter les écarts de hauteur supérieurs à 22 cm par rapport au terrain et les pentes d’environ 45 % ou plus.
3. Prendre la médiane de neuf couleurs autour de chaque point sur les PNG de 2 560 × 1 421. Mesurer la distance entre deux couleurs par la racine de la moyenne des carrés des différences de canaux RVB sur une échelle de 0 à 255. Écarter les points dont les deux témoins diffèrent de plus de 7 unités.
4. Exiger une variation supérieure à trois fois la dérive des témoins, face à chacun des deux témoins. Le seuil minimal est de 5 pour le sol mouillé et de 8 pour la neige. Pour la neige, la luminance pondérée doit aussi augmenter de plus de 6 et la saturation ne doit pas dépasser de plus de 0,05 celle du témoin le moins saturé.

Les points retenus varient entre les deux séries. L’ombre, le revêtement et les changements de brume influencent la couleur. Les mesures portent sur les portions visibles du terrain. Elles ne donnent ni la part de la carte physiquement recouverte, ni une portée des gouttes individuelles, ni une mesure de fluidité.

## Test notes

Italy, BeamNG.drive 0.41, Direct3D 12, nine fixed views. The vehicle remained parked. In each view, a capture with the surface pass enabled was compared with two controls, one before and one after. We paused precipitation and held the camera and sky fixed. Original PNG captures were 2,560 × 1,421. The WebP images on this page are for viewing.

Of the stable terrain samples more than 3 km from the vehicle, **1,573 of 1,583** passed the snow test and **1,704 of 1,740** passed the wet surface test. The most distant detection reached 4,670 m across all views and 3,877 m in the island view.

The test used 75 × 43 rays per view, rejected water, steep slopes and non-terrain hits, then compared nine-point median RGB values. RMS colour differences had to exceed three times the control drift, with a minimum of 8 levels for snow and 5 for wet ground. Snow also required a luminance increase above 6 and a saturation increase of at most 0.05. These tests describe a visible response on selected terrain. They cannot establish whole-map physical coverage, the range of individual drops or frame rate gains.

[View data](horizon.json) · [Back to Panorama](https://l9v42.github.io/panorama-3/en/)