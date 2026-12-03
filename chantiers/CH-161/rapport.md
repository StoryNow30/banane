# CH-161 : la règle de saut borné de D-382 appliquée pendant le lot (voie C, D-385) — rapport de mesure

**Lot mesuré :** 25/11, Ariane 6 bêta 2 (build `050cb2cd`), parties 0, 2 et 25 à 42, 1 406 validés et 87 différés (`banane-data`, `collections/2026-11-25_v6b2_lot-parties0-42/`). **Outil :** `chantiers/CH-161/mesurer-saut.cjs` (modules d'Ariane chargés tels quels, réglage livré `relectureCasParticuliers` : M = 2, Kmax 4/5/4/6). Aucun code d'Ariane modifié.

## Résultat (ÉTABLI, rejeu hors ligne)
| Issue de la règle sur les 87 différés | Cuts |
|---|---:|
| **Saut borné confirmé** (lacune de cœur, k = 1, 2 voisines saines de chaque côté) | **1** |
| Abstention : encadrement insuffisant (moins de 2 voisines saines d'un côté) | 27 |
| Reprise coupe par coupe : anomalie sur plus de Kmax coupes | 19 |
| Coupe jugée normale par la règle (le différé vient d'autre chose) | 40 |

- 47 différés sont « suspects » pour la règle : 21 en lacune de cœur, 25 en rail invisible, 1 en nappes séparées.
- Les différés vont **en paquets** (partie 2 : 66 sur 87, entre les cuts 205 et 486) : leurs voisines sont elles-mêmes anormales, d'où l'encadrement insuffisant ou le dépassement de Kmax.
- Avec les bornes de D-382, la voie C aurait sauté **1 différé sur 87** : le taux du lot passe de 5,8 % à 5,8 % (86 sur 1 493).

## Limites
- Les voisines mesurées sont les nuages du lot (cuts `invalid` capturés avant la pose). Un vert hors du lot n'a pas de nuage dans l'export : 12 différés n'ont aucune voisine amont mesurée, 4 en ont une seule. En vrai, Ariane devrait aller capturer ces voisines, ce qui coûte des déplacements.
- La garde « aucun cut sauté n'était posable » (point 4 du ticket) n'est pas faite : il faut la pose finale de l'opérateur (Écho ou liste relue après le lot).
- Un seul lot. Le lot du 18/11 (Vision 20) n'est pas rejoué.

## Lecture
Avec les bornes de D-382, appliquer la règle pendant le lot ne change presque rien : les lacunes de cœur et les rails invisibles du terrain sont plus longs que Kmax ou sans voisines saines. Pour un gain, il faudrait **élargir les bornes** (Kmax, M), donc sauter des plages plus longues sur moins de preuves : c'est un autre risque, à ne pas décider sans une mesure de justesse sur Écho. Proposition : ne pas ouvrir la voie C telle quelle.
