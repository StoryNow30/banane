# CH-162 : capture d'Écho — rapport de mesure (D-385)

**Corpus :** les deux séances Écho archivées avec leurs vidages automatiques (`banane-data`, 18/11 Vision 20 : 10 vidages ; 19/11 Vision 21 : 15 vidages). Les zips finaux de séance ne sont pas archivés. **Outil :** `chantiers/CH-162/mesurer-echo.cjs`. Aucun code d'Ariane modifié.

## 1. Les visites ont-elles leurs points ? (ÉTABLI)
| Séance | Visites | Avec points, vidages recollés | Visites corrigées | Corrigées avec points |
|---|---:|---:|---:|---:|
| 18/11 | 472 | 441 (93,4 %) | 153 | 148 (96,7 %) |
| 19/11 | 467 | 417 (89,3 %) | 176 | 174 (98,9 %) |

Chaque vidage porte déjà les points de ses propres visites (fichier seul : 443 sur 481 et 423 sur 482). Le chiffre de 11 % rapporté le 24/11 concernait le zip final seul, absent d'ici : **SUPPOSÉ** qu'il ne garde que les dernières visites. Le recollage existe déjà (`tools/merge-segments.cjs`). **Pour l'apprentissage, le manque de points n'est pas le vrai problème** tant qu'on garde tous les vidages.

## 2. Le vrai problème : des nuages incomplets (ÉTABLI)
État des 2 294 captures des deux séances : `complete-loaded-buffers` 834 (médiane **100 points**), `partial-interrupted` 666 (médiane 3 072), `partial-resource-limit` 418 (médiane 5 545), `read-complete-empty` 370 (0 point), `partial-interrupted-empty` 6.
- Meilleure capture par visite : complète pour **109 visites sur 472** (23 %) et **97 sur 467** (21 %) ; le reste partiel ou sans capture.
- Les captures « complètes » sont les plus pauvres (100 points en médiane) : la vue chargée au moment de la lecture n'a presque rien sous les rails.
- `partial-resource-limit` : **408 sur 418** arrêtées par `maxInspected` (500 000 points inspectés), 10 par `maxMillis` (1 800 ms).
- `partial-interrupted` : la lecture est coupée (l'opérateur passe au cut suivant avant la fin, PROBABLE).

## 3. Conception proposée (aucun code ; chaque point attend une décision écrite de l'opérateur)
1. **Lire dans la boîte du rail d'abord** : filtrer par la zone d'intérêt avant d'inspecter, pour que `maxInspected` ne soit plus atteint ; mesurer d'abord sur ces vidages combien des 418 seraient complets.
2. **Ne pas perdre une lecture interrompue** : garder le point d'arrêt et compléter à la visite suivante du même cut, ou au repos.
3. **Contexte de la visite** : zone ADV / PN (depuis les règles métier du lot) et attributs intensité, classification, source (comme le lecteur du lot depuis CH-159) ; la couleur est exclue (noire ou nulle sur le corpus de lot).
4. **Raison de la correction** : le module existe, coupé par défaut ; l'allumer est un choix d'interface pour l'opérateur.
