# Décisions techniques

> **Rangement R du plan 5.0 (25/10/2026).** Fichier unique, décisions dans l'ordre des numéros : union du tronc (`claude/50-test17`, D-224 et D-232 à D-238), de la branche de documentation (`claude/execute-prompt-00-18ra5a`, D-111 à D-223 et D-239 à D-249) et de la branche d'interface (`claude/50-ui-5.0`, D-230 et D-231, absentes ailleurs). Aucun texte de décision n'a été réécrit : quand deux branches portaient le même numéro, le texte qui contient l'autre est gardé (D-079 et D-110 : une ligne de correction ajoutée sur la branche de documentation). D-178 et D-181 sont pris dans leur forme de `claude/50-ui-5.0`, identique à celle de la branche de documentation sauf les noms de modèles, remplacés par des niveaux (règle du cahier § 2, essai `tests/noms-modeles.test.cjs`). Les décisions 4.4 et 4.7 à numéro non entier (D-4.4.2 à D-4.7c) sont rangées entre D-027 et D-028. **D-097, D-098 et D-099 portent chacun deux décisions différentes** depuis l'origine du fichier (deux séries des 13 et 14 octobre) : les deux textes sont gardés, dans l'ordre où ils figuraient, sans trancher. **D-225 à D-229 n'ont jamais été attribués** (recherche sur toutes les branches, 25/10/2026). Vérification de la numérotation : `node tools/decisions-numeros.cjs`.

## D-001 - Préserver la référence originale

Date : 10 septembre 2026.  
La V4.0 d'origine est conservée dans `archive/` et exclue des modifications et du paquet installable.

## D-002 - Placement par gabarit U50 soutenu par les surfaces

Date : 10 septembre 2026.  
La translation proposée utilise le minimum affiné du recalage du contour complet du champignon. Les ajustements du plan de roulement et du flanc interne restent obligatoires comme preuves de support et sont conservés comme diagnostics. Motif : sur les 47 corrections, l'intersection seule était moins proche des pointages humains et pouvait sélectionner des surfaces parasites de passage à niveau.

## D-003 - Refuser l'ambiguïté plutôt que gonfler la confiance

Date : 10 septembre 2026.  
Un second bassin de recalage distant d'au moins 20 mm rend la proposition non applicable lorsque son coût est inférieur à 1,5 fois le meilleur coût. Un déplacement latéral supérieur à 60 mm est également refusé si l'autre rail ne fournit pas au moins 40 mm de soutien latéral. Ces seuils sont des barrières de sécurité expérimentales, évaluées sur les 47 cuts et le corpus historique; ils ne sont pas une règle métier ESV.

## D-004 - Ne pas activer de correction propre à la part 11

Date : 10 septembre 2026.  
Une correction médiane apprise sur les 47 cuts réduit encore l'erreur, mais elle n'est pas intégrée au moteur. Le projet ESV n'étant pas observable, une part numérotée 11 pourrait appartenir à un autre projet. Une calibration ne pourra être appliquée qu'avec une identité de dataset vérifiable et une évaluation sur des portions indépendantes.

## D-005 - Ne pas reconstruire l'écartement ESV par hypothèse

Date : 10 septembre 2026.  
La distance entre origines de profils ou un calcul LiDAR ne remplace pas la valeur ESV sans preuve d'équivalence. `src/gauge.js` fournit uniquement un parseur et une classification pure testables; aucun sélecteur DOM, aucune lecture ESV et aucune action SKIP ne sont inventés.

## D-006 - Séparer sécurité et couverture

Date : 10 septembre 2026.  
Les métriques publient simultanément l'erreur des propositions acceptées et leur couverture. Une baisse d'erreur obtenue par davantage de refus ne doit jamais être présentée seule.

## D-007 - Représenter la décision opérateur explicitement

Date : 10 septembre 2026.  
Les exports de Mes corrections distinguent `operatorDecision: VALIDATE` de `operatorDecision: SKIP`. Un SKIP conserve la paire avant/finale et le LiDAR disponible, mais il est exclu de l'entraînement par `usableForTraining: false` et `trainingExclusionReason: operator-skip`. Aucun motif d'écartement n'est déduit du raccourci.

## D-008 - Relayer le SKIP natif sans le remplacer par une navigation

Date : 10 septembre 2026.  
Après sauvegarde acquittée, `Shift + Backspace` est relayé une fois au gestionnaire clavier ESV. Le chemin manuel SKIP n'appelle pas `O2N3DCutNextInvalid3DRail`. Banane observe ensuite le changement d'identité du cut. Sans navigation dans le délai, la session passe en erreur avec résultat incertain et ne réémet pas la commande.

## D-009 - Ne pas automatiser la règle d'écartement en 4.2

Date : 10 septembre 2026.  
Le seuil inférieur est fixé à 1 410 mm : en dessous, SKIP ; de 1 410 à moins de 1 430 mm, validation avec tolérance. La valeur ESV n'étant pas encore observable de manière fiable, la 4.2 enregistre uniquement la décision humaine. Le pilote automatique et son interface ne reçoivent aucune logique SKIP liée à l'écartement.

**Révisé en 4.7 — voir D-027.** La borne basse passe à 1 405 mm et l'issue « SKIP » disparaît : le mot « définitivement » de la rédaction d'origine ne tient plus.

## D-010 - Différer le correctif de couverture du pilote automatique

Date : 10 septembre 2026.  
L'opérateur rapporte que le pilote 4.1 s'interrompt beaucoup plus souvent que le 4.0 lorsqu'un des deux rails ne reçoit aucune proposition. Aucun seuil géométrique ni comportement du pilote n'est modifié avant l'analyse des corrections récentes par Terra. Ce retour est conservé comme régression d'usage à mesurer, pas comme preuve suffisante pour desserrer immédiatement les garde-fous.

## D-011 - Quatre preuves indépendantes après commande

Date : 10 septembre 2026.  
`commandSent`, `afterObserved`, `serverConfirmed` et `navigationObserved` ne sont jamais déduits les uns des autres. Une navigation ne confirme ni l'état final ni l'enregistrement serveur. Une cible changée avant relecture met le lot en pause avec une anomalie explicite.

## D-012 - Pause par défaut sur proposition incomplète

Date : 10 septembre 2026.  
Un rail non résolu conserve l'identité, l'avant, le LiDAR, la proposition partielle, les motifs et confiances. Le pilote se met en pause sur le même cut et n'envoie aucune validation partielle. Le SKIP n'est possible que par action explicite de l'opérateur.

## D-013 - Les validations sans mouvement sont positives

Date : 10 septembre 2026.  
Une décision `VALIDATE` avec deux positions inchangées devient `VALIDATE_NO_MOVEMENT`. Les quatre catégories humaines sont mutuellement exclusives et les deux rails avant/après restent exportés.

## D-014 - Banc hors ligne sans apprentissage

Date : 10 septembre 2026.  
Le banc appelle la géométrie pure sur les nuages et états initiaux, puis compare au résultat humain. Il n'accède pas à ESV, n'envoie aucune commande et ne modifie ni modèle ni seuil. Le build du moteur et ses paramètres sont empreintés dans chaque résultat.

## D-015 - Ne pas intégrer le voisinage au moteur principal

Date : 10 septembre 2026.  
L'ordre réel, les voisins verts, la geominfo et le contexte de voie manquent. `previousCutId`, `nextCutId`, `sequenceIndex` et la structure geominfo sont préparés, mais la continuité ne peut devenir qu'un futur signal secondaire de baisse de confiance ou de pause.

## D-016 - Isoler un Mode Natif strictement passif

Date : 11 septembre 2026.  
Le Mode Natif possède sa propre page, sa machine de session et sa provenance. Son adaptateur n'expose à l'observateur que des lectures et la sauvegarde. Les chemins `apply`, sélection gauche/droite, `next`, `VALIDATE` et `SKIP` ne lui sont pas fournis. Les autres modes sont bloqués tant que sa session est ouverte.

## D-017 - Observer l'entrée dès le chargement sans la capturer

Date : 11 septembre 2026.  
Le script `document_start` relève les événements fiables et les décrit dans un message interne. Il n'appelle jamais `preventDefault`, `stopPropagation` ou `stopImmediatePropagation` pour Natif et ne fabrique aucun événement clavier ou souris. Cette position précoce permet de conserver l'intention même si un gestionnaire ESV ultérieur interrompt sa propre propagation.

## D-018 - Séparer visites et périodes d'observation

Date : 11 septembre 2026.  
Une nouvelle identité affichée ferme la visite active et en ouvre une autre. Un retour sur le même cut crée également un nouveau `visitId`. Pause ferme la période ; Reprendre crée un nouvel `observationPeriodId`. `visitIndex` décrit seulement l'ordre d'observation et ne renseigne jamais `sequenceIndex`, `previousCutId` ou `nextCutId` ESV sans preuve dédiée.

## D-019 - Borner et dégrader la collecte

Date : 11 septembre 2026.  
La file réelle est limitée à 128 événements. La lecture de la vue courante cède la main tous les 512 points et se limite à 512 nœuds, 60 000 points conservés, 1 200 000 inspectés et 300 ms. Une surcharge réduit d'abord la collecte puis passe en métadonnées seules ; les compteurs et motifs sont exportés. Une panne durable produit un signal visible unique.

## D-020 - Ne pas mélanger une observation Natif avec un label explicite

Date : 11 septembre 2026.  
`native-passive-observation` reste séparé de `explicit-manual-session`. Un geste clavier est une intention observée, pas une confirmation serveur. Même lorsqu'une visite respecte les critères de cohérence et reçoit `usableAsNativeReference:true`, elle conserve `usableForTraining:false` jusqu'à une revue et une promotion explicites hors session ESV.

## D-021 - Geler le placement et le pilote en V4.4

Date : 11 septembre 2026.  
Le chantier V4.4 porte uniquement sur la collecte native. `src/geometry.js`, `vendor/capture-core.js` et `src/engine.js` sont inchangés octet pour octet par rapport à la V4.3. Les résultats du banc hors ligne V4.3 restent donc la référence du moteur.

## D-022 - Corriger la perte de points sans toucher au moteur

Date : 13 septembre 2026.  
L'audit des trois exports V4.4 a démontré que la lecture séquentielle des nœuds Potree épuisait presque toujours ses 300 ms avant la zone utile, malgré des sondes dans la ROI. Le lecteur historique `vendor/lidar.js` reste inchangé. Un lecteur réservé au Natif classe les nœuds déjà chargés par sondes et distance, puis lit par portions avec des limites explicites. Aucun clic de sélection, déplacement de caméra, commande native ni navigation ne lui est accessible.

## D-023 - Sauvegarder des observations par rail sans associer des cibles différentes

Date : 13 septembre 2026.  
La gauche et la droite possèdent leurs propres portions LiDAR durables, matrices, poses, identité, vue et horodatage. Un rail qualifié est analysable seul. Une paire peut unir des observations non simultanées si leur identité, repère et poses initiales sont compatibles. Tout changement pendant lecture est rapporté ; aucun état du nouveau cut n'est incorporé à l'ancien.

## D-024 - Séparer candidature géométrique et promotion d'entraînement

Date : 13 septembre 2026.  
Un nuage non vide ne suffit pas : couverture utile, transformation numérique, pose initiale, chunks sauvegardés, intention unique et référence humaine compatible sont vérifiés. `VALIDATE_NO_MOVEMENT` reste distinct de SKIP et du simple passage ; plusieurs intentions restent ambiguës. `usableForOfflineEvaluationByRail` et `usableAsNativeReference` désignent uniquement des candidats ; `usableForTraining:false` reste invariable.

## D-025 - Chronologie et récupération sans fiction

Date : 13 septembre 2026.  
`eventSeq` est monotone par session et distinct de la séquence spatiale ESV. Une période interrompue récupérée indique une fin d'heure inconnue et n'invente pas de dernier état. Les événements et portions sont sauvegardés avant l'export final ; les pertes et plafonds sont tracés.

## D-026 - Rejeu hors ligne à frontière anti-fuite

Date : 13 septembre 2026.  
Le banc Natif reconstruit l'entrée du moteur depuis les portions géométriques et l'état initial, génère les propositions puis seulement compare à la position humaine finale. Les anciens exports V4.4 restent des preuves de panne, pas un nouveau jeu comparable. Aucune amélioration de précision n'est annoncée sans essai ESV 4.4.1 et comparaison sur les mêmes cuts.

## D-027 - Contrat d'écartement 1 405 / 1 430 / 1 470, sans SKIP automatique

Date : 21 septembre 2026.  
Contrat opérateur en vigueur : sous 1 405 mm `LOW_INVALID`, de 1 405 à moins de 1 430 mm `TOLERANCE` (admissible), de 1 430 à 1 470 mm inclus `NOMINAL` (admissible), au-delà `HIGH_INVALID`. Les trois bornes n'existent qu'à un endroit, `src/gauge.js`.

Deux changements par rapport à D-009. La borne basse passe de 1 410 à **1 405 mm**. Et un hors-contrat n'est **jamais** un SKIP : c'est une **abstention**. Le module d'écartement ne rend plus aucune issue décisionnelle, et aucune voie automatique ne peut dériver un SKIP d'une mesure — le SKIP reste une décision de l'opérateur seul. Ce que D-009 refusait d'automatiser était la *décision* ; ce que 4.7 automatise est le *refus d'agir*, qui n'est pas la même chose.

Contrairement à D-009, la règle est désormais **appliquée** au runtime, sur l'écartement **prévu** après application des deltas — jamais sur l'état avant, qui est précisément ce que Banane corrige. Deux étages : la composition GCV1 rend les deux rails abstenus, et `Engine.apply()` refuse de commander. Ce dernier étage est global à tous les modes, parce que le contrat est une contrainte physique de la voie et non une règle propre à GCV1.

## D-4.4.2 - Preuves acquittées avant les intentions et interface discrète

Date : 13 septembre 2026. Chaque instantané de rail issu des seuls points visibles conserve son identité, sa fenêtre d'acquisition, la pose initiale et les preuves de source/repère. La sauvegarde du bloc est acquittée avant l'événement de checkpoint. La qualification temporelle s'appuie sur l'acquisition plutôt que sur l'arrivée tardive du message de fin ; une contradiction ultérieure révoque explicitement l'instantané. Les exports V4.4.1 ne sont jamais requalifiés rétroactivement. L'ouverture du panneau Banane masque le bouton flottant dans ESV jusqu'à fermeture de la dernière fenêtre, sans action ESV. Aucune modification du moteur de placement.

## D-4.4.3 - Fenêtres réellement vivantes plutôt que filtre URL

Date : 13 septembre 2026. Le retour ESV contredit la validation simulée V4.4.2. La présence de Banane est désormais définie par les fenêtres créées et les connexions vivantes de ses cinq pages, sans se fier au filtrage d'onglets par URL d'extension. Ces connexions se rétablissent après arrêt/reprise du service worker. Pour écarter également une règle CSS ESV et les réponses asynchrones obsolètes, le bouton flottant est retiré physiquement du DOM puis réinséré, et les mises à jour plus anciennes sont ignorées. La notification provenant de Banane n'observe ni ne modifie les commandes de l'opérateur dans ESV.

## D-4.7 - Différer un unresolved GCV1 par navigation sans décision

Date : 20 septembre 2026. En Pilote TEST, un cut dont GCV1 n'a pas résolu au moins un rail peut être quitté sans décision : aucune application de rail, aucun VALIDATE, aucun SKIP. La politique `unresolvedPolicy` est figée dans le scope du lot à sa création — `defer` par défaut pour un nouveau lot Pilote GCV1, `pause` si l'opérateur le choisit, `pause` pour un lot antérieur qui n'a pas le champ. Ni un redémarrage ni un changement du réglage d'interface ne convertit un lot en cours.

La branche `defer` exige une proposition GCV1 attribuée sans ambiguïté au cut courant, une capture LiDAR référencée, et au moins un rail portant `status: unresolved` avec `source: geometry-candidate-v1-abstention`. Une proposition absente, d'une autre identité, un repli hors GCV1, un delta manquant sans abstention ou une erreur technique gardent leur diagnostic et leur pause : `missing === true` ne suffit jamais à lui seul. Les politiques de faible confiance et l'admissibilité des candidates S1 à confiance non calibrée ne changent pas.

Un différé est une issue du **pilote**, pas une résolution scientifique. `batch.deferred` est une collection distincte de `processed`, `skipped`, `paused`, `interrupted` et `manuallyCompleted` ; elle n'est jamais comptée comme une validation, et un lot qui en contient ne peut pas finir sur « Terminé confirmé ». L'enregistrement `banane-deferred-unresolved-v1` porte `decision: DEFERRED_UNRESOLVED`, `usableForTraining: false`, `trainingExclusionReason: gcv1-unresolved-deferred`, et conserve les statuts GCV1 des deux rails tels quels. Les champs `bananeValidated`, `validationCommandSent`, `skipCommandSent` et `applyCommandSent` décrivent les commandes Banane de cette opération — `commandScope: banane-operation-only` — et non un audit rétroactif de tout ce qu'ESV a connu de ce cut.

## D-4.7b - La commande de navigation utilisée, et l'équivalence Maj+Z observée

Date : 20 septembre 2026. `nextWithoutDecision` clique `O2N3DCutNextInvalid3DRail`, relevé dans les sources V2–V2.4.2 et câblé depuis la V3 ; le chemin SKIP ne passe pas par lui (D-4.4 ci-dessous). L'inspection directe du JavaScript ESV chargé dans Edge, le 20 septembre 2026, établit que ce bouton et le raccourci Maj+Z atteignent **la même fonction native** : le gestionnaire clavier contient `e.shiftKey && 90 == e.which ? t.buttonNextInvalidCut()` et le bouton est câblé par `$("#O2N3DCutNextInvalid3DRail").click(function(){ t.buttonNextInvalidCut() })`, `buttonNextInvalidCut()` appelant `loadNextInvalidCut("positive")`. Les chemins décisionnels sont séparés dans le même code : `buttonValidateRail()` et `buttonValidateRailAndNext()` passent par `railPairUpdated(…, "valid", …)`, `buttonSkipRail()` par `railPairUpdated(…, "skipped", …)`. Le contrat « navigation sans décision » est donc observé, pas supposé, et la preuve retournée porte `shortcutEquivalence.established: true` avec les deux chemins, la source et la date.

Cette preuve vient de l'observation du code chargé, **pas d'une documentation du fournisseur**. `buttonNextInvalidCut`, `loadNextInvalidCut` et l'identifiant DOM restent des symboles internes non publiés, susceptibles de changer à une mise à jour d'ESV : la preuve le dit par `source` et `stability`, et KI-026 tient la limite de maintenance. Aucun `KeyboardEvent` « Z » n'est synthétisé pour autant, bien qu'un gestionnaire clavier soit maintenant observé : le défaut 6 d'`AUDIT_PILOTE.md` rappelle qu'un événement dispatché ne prouve pas sa prise en compte, alors que le bouton expose sa présence et son état `disabled` avant l'action.

La corrélation disponible est celle du bridge — une requête, une réponse, un `operationId` que Banane transporte et qu'ESV ne renvoie pas — plus un contrôle d'identité complète, de page et de part effectué **dans la page**, juste avant l'action. Une navigation manuelle concurrente pendant cette fenêtre reste hors de portée, et le champ `correlation` le dit plutôt que de l'omettre. `commandInvoked` vaut `true` seulement après le retour de l'appel, `false` seulement sur un refus antérieur au clic, et `unknown` partout ailleurs : une incertitude n'est jamais rendue comme un `false` rassurant.

## D-4.7c - Autorisation d'opération, finalisation déterministe, export par opération

Date : 21 septembre 2026, correctif post red-team Astra.

**Autorisation portée par l'opération (D1).** Une navigation sans décision n'est dispatchée que si son autorisation est encore valide au moment de l'appel, et le contrôle est relu sans qu'aucun `await` ne le sépare de l'appel — le moteur étant mono-tâche, rien ne peut s'intercaler. `stop()` et `pause()` posent l'état du lot et la révocation SYNCHRONEMENT, avant tout `await`. La révocation ne vaut que tant que `dispatchedAt` est absent ; une fois la commande transmise, elle est enregistrée comme demandée après coup et n'autorise à affirmer aucune non-émission. Dans la page, `cancelledOperations` et `invokedOperations` sont corrélés à l'identifiant d'opération et ne sont jamais vidés par une autre requête, contrairement au drapeau global `cancelled` que chaque entrée de l'adaptateur remet à faux. Le résultat ne dépend donc pas de l'ordre d'arrivée du `cancel` et de la requête. Une opération déjà invoquée ne peut pas l'être une seconde fois, et le second appel rend `commandInvoked: 'unknown'` : il n'a pas cliqué, mais l'opération a pu agir.

**Finalisation réparable (D3).** L'événement `defer-finalized` porte un `eventId` déterministe dérivé de l'`operationId` et un `timestamp` figé sur l'instant de finalisation déjà persisté. Réémis après une interruption, il est identique et reste un seul événement logique — le stockage le déduplique par sa clé, le journal en mémoire aussi. Une finalisation durable retrouvée sans son événement est réparée à partir de l'intention durable et de l'entrée deferred de la MÊME opération : aucune commande ESV, aucun second deferred, et aucun champ relu depuis `s.proposal` ou `s.lidarId`, qui décrivent déjà un autre cut au moment d'une reprise.

**Un `deferral` vient d'une seule opération (D4).** L'export regroupe les événements différés par `operationId`, choisit explicitement une opération — finalisation durable unique, sinon intention encore persistée, sinon opération unique — et n'agrège que les siens. L'ordre du tableau et l'ordre lexical des UUID n'entrent jamais dans ce choix : `store.all('events')` rend les événements par clé aléatoire, pas par chronologie. À timestamp égal dans une même opération et pour un même type, l'identifiant sert de départage reproductible entre événements équivalents, jamais de chronologie. Une ambiguïté réelle est publiée telle quelle (`DEFER_AMBIGUOUS`, motif, identifiants en présence) plutôt que résolue arbitrairement, et un événement historique sans `operationId` n'en reçoit jamais un après coup.

**Priorité de la décision opérateur (D2).** La clôture automatique de borne ne s'applique qu'à un lot encore en marche. Un STOP ou une PAUSE demandés pendant la navigation conservent le résultat deferred acquis et l'état opérateur ; la borne atteinte est consignée et sera constatée à la reprise explicite.

## D-028 - Collecte Natif au rythme réel (4.7.2 à 4.7.4)

Date : 22 septembre 2026. La lecture Natif n'est plus interrompue par un
mouvement de caméra ; elle lit par tranches de temps avec accès direct aux
buffers ; la garde se réduit à l'identité du cut et à la pose des rails ; une
relecture n'est relancée que pour de nouveaux nœuds chargés tant que la pose
n'est pas qualifiée (4.7.2). La fin de session reste sous la limite de message
de 64 MiB et une modification de la découpe ESV relance la lecture (4.7.3). Plus
aucune lecture après un déplacement de rail par l'opérateur, qui ne nourrirait
jamais le moteur (4.7.4, `collector.captureAfterOperatorRailChange`). Le
placement et le Pilote ne sont pas touchés par ces trois versions.

## D-029 - Entrée du banc : lecture complète de la pose de départ

Date : 22 septembre 2026 (cahier 4.8, amendement n°2). Le banc donne au moteur
l'instantané qualifié plus la suite de la même lecture — même capture, même
côté, même pose — acquise avant la première action humaine. La frontière
anti-fuite (D-026) est inchangée. `first-snapshot` reste disponible pour
comparer ; l'évaluateur historique 4.4 n'est pas modifié.

## D-030 - Le Pilote ne lit pas « comme le Natif »

Date : 22 septembre 2026 (cahier 4.8, amendement n°2). Le Pilote lit déjà tous
les points chargés dans la zone après stabilisation du niveau de détail. Le gain
de résolution mesuré venait de l'entrée du banc, pas de la lecture ; le chantier
envisagé est annulé.

## D-031 - Flanc partiel dans le Pilote (4.7.5)

Date : 22 septembre 2026, décision de la direction (cahier 4.8, amendement n°3).
Un rail dont le dessus a au moins 15 points et le flanc 3 à 5 points peut être
publié, sans pente hors domaine, rapport de perte ≥ 1,5, deux rails exigés,
écartement dans le contrat. Option de laboratoire existante `partialFaceKeep`,
fichier gelé intact. Bilan, moteur réel sur cinq collectes : cuts appliqués
56 → 113, 72 jugés, 0 faux au-delà de 10 mm, pire rail 6,5 mm. Dérogation au
§1.5 (P2) pour cette seule règle. Retour 4.7.4 au premier cut appliqué en flanc
partiel trouvé faux au-delà de 10 mm.

## D-032 - Calage de convention des rails publiés (4.7.6)

Date : 22 septembre 2026 (cahier 4.8, amendement n°4). Le moteur pose le gabarit
au milieu de la bande de points LiDAR, l'opérateur en enveloppe : rail 2,8 mm
trop bas, écartement 4,5 mm trop large en médiane. `src/placement-convention.js`
cale chaque rail publié : dessus au 90e centile des points + 1,0 mm, flanc à la
médiane des points − 2,6 mm, pas de correction latérale sous 6 points de flanc,
pas de calage sous 15 points de dessus ni au-delà de 8 mm. Appliqué après S1 et
avant la garde d'écartement ; A_STAR, S1 et seuils inchangés. Hors ligne, chaque
session retenue à tour de rôle : latéral médian 2,39 → 1,60 mm, vertical
2,83 → 1,13 mm, écartement 4,67 → 2,34 mm ; aucune décision de cut changée.

**Validation.** La relecture Natif d'un lot Pilote est ancrée : l'opérateur part
du placement proposé et ne retouche qu'au-delà de sa tolérance (KI-034, KI-035).
La mesure qui fait foi est une collecte Natif indépendante — l'opérateur pose
depuis l'état ESV, sans proposition — sur une partie non utilisée pour
l'ajustement, rejouée hors ligne calage actif puis coupé
(`tools/brain-audit.cjs --convention on|off`). Retour 4.7.5 si le calage y est
plus loin de l'humain que le placement brut, en médiane latérale ou verticale,
ou s'il rend faux au-delà de 10 mm un cut que le placement brut n'aurait pas
rendu faux.

## D-033 - Continuité de voie : étudiée, pas activée

Date : 22 septembre 2026 (cahier 4.8, amendement n°3). Dans les appareils de
voie, recentrer la recherche du moteur gelé sur la position prédite par les cuts
voisins appliqués donne 12 cuts justes, 0 faux et 6 différés sur 19 avec des
voisins des deux côtés (7 justes, 0 faux en passage unique). Une seule partie,
un seul jour : outil `tools/continuity-study.cjs`, rien dans l'extension.
Préalables à toute activation : mesure sur au moins deux autres parties avec
appareils de voie, puis observation dans le Pilote sans application.
L'écartement des cuts voisins ne peut servir que de garde, jamais de cible.

## D-034 - A1 redéfini deux fois ; A2 écarté de la 4.8

Date : 22 septembre 2026 (cahier 4.8, amendements n°1 et n°4). Le score de
justesse pour classer des hypothèses (A1 d'origine) est sans objet : le
classement déterministe retrouve le meilleur couple admissible 17 fois sur 17.
Le modèle d'abstention qui l'a remplacé est lui aussi sans objet : aucun cut
appliqué n'est faux sur 76 jugés. A1 devient le calage de convention (D-032).
L'inférence embarquée (A2) est écartée de la 4.8 : entrée alors affamée, service
worker MV3 détruit après une trentaine de secondes d'inactivité ; réouverture
par amendement seulement.

## D-035 - Bilan des curseurs du cahier 4.8, §8 (critère C5)

Date : 23 septembre 2026. Source : `audit/brain-audit-2026-09-22.json` (moteur
4.7.6, 385 cuts, parties 13, 18, 19, 20), rails abstenus jugés contre la
validation humaine ; « juste au premier rang » signifie que le meilleur minimum
de la grille était à 10 mm ou moins de la pose humaine.

| Curseur | Valeur retenue | Coût mesuré | Décision |
|---|---|---|---|
| `minFace` | 6, avec flanc partiel 3–5 points si le dessus est bien vu | Voir D-031 | **Desserré** en 4.7.5 (D-031). Reste : 60 rails abstenus pour flanc, 27 sur 41 jugés justes au premier rang, avec moins de 3 points de flanc. Pas de nouveau desserrage sans une autre preuve (continuité de voie, D-033). |
| `minTop` | 15 | 15 rails abstenus ; sur 13 jugés, 7 justes au premier rang, 3 à un rang suivant, 3 absents | **Conservé.** Desserrer publierait au mieux 7 justes pour 6 douteux ; aucun bilan de desserrage n'est encore mesuré. Bilan incomplet, à instruire. |
| Competitive set `loss/lmin` (ambiguïté) | 1,5 | 13 rails abstenus ; sur 12 jugés, 7 justes au premier rang, 5 faux au premier rang | **Conservé.** Desserrer publierait 5 rails faux sur 12. Le classement doit venir d'une autre information (continuité de voie), pas d'un seuil plus lâche. |
| Pente hors domaine | inchangée | 10 rails abstenus ; sur 7 jugés, 6 justes au premier rang | **Conservé**, hors liste du §8. Coût réel, gain de desserrage non mesuré. |
| Garde d'ambiguïté S1 | active | KI-031 : une abstention de plus, une erreur > 50 mm de moins | **Conservé.** |
| Seuil de confiance | neutralisé en Pilote GCV1 | 0 cut mis en pause sur 74 (KI-033) | **Conservé.** |
| Fenêtre de fraîcheur de la référence | 1 500 ms | 9 rails sans référence sur 477 qualifiés, contre 145 faute de validation | **Conservée.** Ce n'est pas elle qui prive le banc de références, c'est l'absence de validation (KI-039). |

Le contrat d'écartement n'est pas un curseur (cahier §8) : inchangé.

## D-036 - Observation « continuité » dans le Natif (4.7.7)

Date : 23 septembre 2026. Décision de la direction, sur la base de l'amendement
n°7 du cahier 4.8 et de sa relecture indépendante.

À la fin de chaque première visite Natif, Banane calcule la proposition que le
moteur GCV1 aurait faite en partant de la droite des cuts voisins déjà validés
par l'opérateur, et la consigne dans la visite (`continuityObservation`). Elle
n'est **ni appliquée, ni affichée, ni commandée** : l'opérateur ne doit pas
être influencé, sinon sa pose cesse d'être un juge indépendant.

Règles (`src/continuity-observer.js`), fixées après la relecture :

- ancres : validations fiables et ANTÉRIEURES de la session, aux règles de
  référence du banc (une seule intention VALIDATE, état associé, fraîcheur de
  0 à 1 500 ms), même partie et même repère de scène, à 3 numéros de cut au
  plus ; les 2 plus proches. Jamais une proposition du moteur ;
- sans ancre : aucun calcul (pas de retour à la pose ESV) ;
- points : une capture par côté, prise à la pose ESV exacte avant le premier
  changement de rail, visibilité prouvée, doublons retirés ;
- moteur, calage et garde d'écartement appelés tels quels ; aucune cible
  d'écartement ; l'écart à la prédiction est consigné pour juger toute garde
  de continuité hors ligne ;
- calcul hors de la file des événements, une visite à la fois, au plus 4 en
  attente ; la fin de session attend les calculs en cours (15 s au plus).

Coupure : `BananeSettings.continuity.observe`. Retour : 4.7.6
(`RETOUR_ARRIERE.md`). Critère d'arrêt : si, sur la collecte, le départ par
continuité fait plus de cuts faux que le départ ESV rejoué sur la même entrée.

## D-037 - Plan de mi-parcours du cahier 4.8

Date : 23 septembre 2026. Décision de la direction sur l'audit interne à
mi-parcours (l'audit indépendant est en cours ; les deux seront versés
ensemble).

Constat retenu : dans la majorité des cuts différés, le moteur a calculé la
bonne position et ne la choisit pas — ambiguïté entre le rail et un champignon
voisin, ou paire refusée par l'écartement parce qu'un rail est sur ce voisin.
Sur le terrain (Pilote 4.7.6, partie 19), 11 différés sur 13 relèvent du choix.

- **Objectif intermédiaire : 80 % des cuts de lots Pilote**, deux rails dans le
  contrat, 0 cut faux au-delà de 10 mm, rapporté par partie. Les 90 % du §2
  restent le cap.
- **Chantier 1 — décider sur le lot** : utiliser la position prédite par la
  voie pour choisir entre les minima que le moteur calcule déjà ; étude hors
  ligne d'abord (`tools/lot-choice-study.cjs`), amendement ensuite si elle le
  justifie.
- **Chantier 2 — lots Pilote terrain** sur des parties à appareils de voie,
  relus en Natif ; C1 compté sur les cuts du lot.
- **Chantier 3 — aligner le banc sur le Pilote** : le filtre de qualification
  centré sur la pose ESV ne doit plus retirer du banc les cuts que le Pilote
  sait lire.
- **Chantier 4 — P2** : 30 cuts replacés en aveugle.

## D-038 - Comparaison des deux audits à mi-parcours ; définitions de mesure

Date : 23 septembre 2026. Sources : `audit/mi-parcours/AUDIT_CLAUDE.md` et
`audit/mi-parcours/AUDIT_ASTRA.md` (indépendant). Les deux convergent sur
l'objectif intermédiaire de 80 % et sur la décision au niveau du lot.

Retenu de l'audit indépendant, sans changer le plan D-037 :

- **Dénominateur de C1** : tous les cuts DISTINCTS d'un lot Pilote complet
  déclaré ; un cut sans entrée, différé, refusé par la garde ou de résultat
  inconnu reste au dénominateur ; une revisite n'est pas un nouveau cut. Le
  taux sur cuts avec entrée est un diagnostic, jamais le dénominateur.
- **Critère « faux » bidimensionnel** : erreur latérale OU verticale au-delà
  de 10 mm, mesurée sur valeurs brutes. Vérifié : sur les 233 cuts jugés
  justes des deux audits du moteur, aucun ne dépasse 10 mm verticalement ;
  les chiffres passés ne changent pas, la définition si.
- **Périmètre explicite** : les cuts 9033 et 9241, exclus à la demande de
  l'opérateur, le sont dans chaque bilan qui les concerne, et le bilan le dit.
- **Minima proches ≠ paires récupérables** : le plafond « ~88 % » de l'audit
  interne n'est pas une mesure ; seule une paire complète, admissible et jugée
  compte (chantier 1, `tools/lot-choice-study.cjs`).
- **Journaliser les candidats** : minima et paires de chaque rail consignés
  dans l'observation, pour séparer absence d'observation, bon rail non choisi
  et paire refusée (prochaine version d'observation).
- **Qualification par côté instrumentée** (chantier 3) : raison, présence,
  visibilité, capture avant geste, doublons.
- **Holdout par partie** et P2 avant toute conclusion de généralisation.

## D-039 - D1 : choix par la voie autorisé ; 4.7.8 en observation dans le Pilote

Date : 23 septembre 2026. Décision de la direction sur le résultat de la
phase 0 (`audit/lot-choice-2026-09-23.json`). Amendement n°9 du cahier.

- La règle « la prédiction ne fait que déplacer la fenêtre » est levée pour le
  choix par la voie, aux conditions du n°9 §9.1.
- Variante visée : deux passages (reprise des différés en fin de lot), rails
  éligibles élargis aux abstentions de qualité (variante B), chaînage gardé à
  10 mm ; le seul passage est mesuré en parallèle.
- Mise en œuvre : 4.7.8 en observation dans le Pilote, jamais appliquée ;
  activation soumise à D2.

## D-040 - Relecture : une visite sans correction ni validation vaut acceptation

**24 septembre 2026, direction.** « Pour moi et tous les opérateurs, si on
visite un cut sans le corriger ni le valider, c'est que le cut est bon et bien
placé. » La relecture d'un lot Pilote suit donc la convention des opérateurs :

- visite **sans validation et sans changement de pose**, d'au moins 0,5 s :
  la pose vue est **acceptée** ; le cut est jugé, erreur nulle par
  construction, compté « accepté sans retouche » à part des cuts validés ;
- visite **retouchée sans validation** : pose finale incertaine, non jugeable ;
- passage de moins de 0,5 s (touche Z en rafale) : non jugeable.

C4 (faux) porte sur les cuts validés et acceptés ; **C2 (précision) reste
mesuré sur les seuls cuts validés** : une acceptation dit « pas faux », pas « à
combien de millimètres ». Mise en œuvre : `tools/acceptance-report.cjs`.
Premier lot 4.7.8 de la partie 31 : 34 cuts appliqués jugés sur 35 (9 validés,
25 acceptés), 0 faux.

## D-041 - 4.7.10 : le Pilote applique la décision sur le lot, après la relecture du lot 2

**24 septembre 2026, direction.** Accord pour une grosse mise à jour du Pilote
reprenant les avancées retenues : en 4.7.10, la décision sur le lot
(`src/lot-decision.js`, D-039) **commande** au lieu d'être seulement consignée.
Condition : la relecture du lot 2 de la partie 31 (4.7.9) juge **0 faux** sur
les cuts que la décision sur le lot applique et que le Pilote laissait. Aucun
développement avant cette relecture.

La pause automatique quand ESV ne charge pas le nuage (KI-049) n'est pas
retenue pour l'instant : le cas ne s'est pas reproduit depuis.

**Relecture du lot 2 (24/09) : condition non remplie.** Décision sur le lot :
1 faux sur 69 jugés, le cut 7026, un CHOIX à un seul appui (KI-050). La
4.7.10 ne sort pas sous la forme prévue ; formes possibles et mesures :
`audit/choix-un-appui-2026-09-24.md` §5, en attente de la direction.

**Appuis validés (24/09, direction).** La voie retenue pour les lire est que
le Pilote se déplace seul sur les cuts voisins pour y lire leur pose ;
chantier ultérieur. L'inspection 3 bis (carte d'ESV) sera faite par
l'opérateur.

## D-042 - 4.7.10 sous la forme prévue : un faux toléré, correctif s'il se répète

**24 septembre 2026, direction.** « Franchement, un seul faux, on peut être
tolérant : on peut sortir la 4.7.10 sous la forme initialement prévue, et si
une anomalie identique se répète deux ou trois fois, on apportera un
correctif. »

- La 4.7.10 applique la décision sur le lot telle qu'observée en 4.7.8 et
  4.7.9 — premier passage gardé, reprise depuis la voie, choix par la voie, y
  compris à un seul appui. La condition de D-041 (0 faux) est levée par la
  direction pour ce seul faux (7026, KI-050).
- **Correctif** : dès que l'anomalie de KI-050 (choix à un seul appui, minimum
  loin d'une prédiction juste) se reproduit sur des lots relus, deux ou trois
  fois, je le propose, mesuré sur toutes les données relues
  (`audit/choix-un-appui-2026-09-24.md` §4 donne les candidats). Tout faux d'une
  autre nature est analysé et remonté aussitôt.
- Les faux des cuts placés par la décision sur le lot sont comptés à part
  (`tools/acceptance-report.cjs`, `c4.byLotCommand`).
- Le réglage « Observer seulement » rend la 4.7.9 sans réinstaller.

## D-043 - Cibles hors de la vue d'ESV : pas de chantier 4.8

**24 septembre 2026, direction.** Sur la partie 33, les poses de départ d'ESV
sont à 13–21 cm des rails ; la décision sur le lot les retrouve, mais hors de
la vue de ±20 cm où le Pilote clique (KI-051). « Quand ça m'arrive, je déplace
la caméra en dézoomant et en déplaçant la vue au clic droit. Je ne pense pas
qu'on soit obligé de l'inclure dans les chantiers de la 4.8. »

- La 4.7.11 diffère ces cuts au lieu d'arrêter le lot ; l'opérateur les pose.
- Aucun déplacement automatique de la caméra ni clic en deux temps en 4.8.
- Conséquence déclarée : sur une partie où ESV part loin des rails, la
  couverture du Pilote est bornée par la vue (partie 33, second lot : 78 %).

## D-044 - Garde de paire active dans le Pilote (4.7.12)

**24 septembre 2026, direction** (« ok »), sur la livraison du chantier 2
(branche `chantier-48/faux-isoles`, commit `c434a9a`, intégrée). Un premier
passage dont un rail est repêché par S1 **et** dont le calage de convention est
hors domaine sur l'un des deux rails est **différé**, et ne devient pas appui
(`src/lot-decision.js`, `pairGuard`). **Rectifié (relecture 4.7.12)** : la garde
ne fait pas que différer — en retirant un appui, elle change les décisions des
cuts suivants (partie 34 : 1835 et 1837 deviennent des choix à un seul appui,
le cas de KI-050 ; justes tous deux à la relecture).

- Mesure (`audit/garde-paire-verification-2026-09-24.md`) : dans le Pilote
  actuel, 241 et 409 arrêtés (faux), aucun juste perdu, 243 gagné ; ne se
  déclenche sur aucun des trois lots Pilote relus ni sur la partie 30.
- Premier déclenchement sur un vrai lot : partie 34 (lot 4.7.11, rejoué avec
  les règles de la 4.7.12), cut 1834. **Relu : faux de 26,5 mm**, seul faux du
  lot ; avec la garde, 0 faux sur 71 jugés.
- Le rejeu de l'outil d'acceptation suit les règles de la version de chaque
  lot ; `--regles-actuelles` impose celles de la version courante.

## D-045 - Interface de la 4.8 : « La ligne »

**24 septembre 2026, direction.** Pour le chantier B (Banane UI Next), la
direction retient la proposition « La ligne » (`design/ui-next-claude/`), de
préférence aux maquettes de Luna. Son intégration au panneau est un chantier
de la phase 3 (version candidate) ; les invariants du test H restent la
condition : politique effective affichée, « Différés : N » fidèle, incertitude
visible avec son cut, aucun bouton présenté comme réussi sur un simple accusé.

## D-046 - Relecture indépendante de la 4.7.12 : corrections et questions ouvertes

**24 septembre 2026.** Livraison du chantier 3 (branche
`claude/banane-relecture-478-vnvl2u`, rapport `audit/chantiers/relecture-478.md`),
intégrée. Corrigé en 4.7.14 :

- **B1, bloquant (KI-053)** : une paire du moteur retirée par la garde de
  continuité n'est plus jamais rendue par un repli (position de la voie hors de
  la vue, caméra inconnue, repère ou écartement non relus, erreur) : le cut est
  différé. C'est l'intention même de la garde ; aucun seuil ne change.
- **I3 (KI-052)** : « Reprendre » sur le cut archivé est refusé avant tout
  changement d'état ; le lot reste arrêté et reprend au cut suivant.
- **Règles du rejeu** : la décision consigne ses règles (`lot-decision-v2`,
  `pairGuard`) ; l'outil d'acceptation les lit dans le lot.
- **C4** : l'outil rapporte aussi les faux sur les seuls cuts validés.

Questions ouvertes à la direction : engager C4 sur les seuls cuts validés
(les acceptations D-040 comptées à part) ; maintenir D-044 (recommandé :
la partie 34, jamais vue, lui donne un faux arrêté et aucun juste perdu) ; les
appuis validés (4.9) feraient entrer des poses humaines dans l'entrée de la
décision : un amendement au test I du §14 serait nécessaire avant tout code.

## D-047 - Bilan des curseurs de la décision sur le lot ; reprise appui jusqu'à 15 mm (4.7.15)

**24 septembre 2026.** Critère C5, `audit/curseurs-lot-2026-09-24.md`. Chaque
curseur de `src/lot-decision.js` déplacé seul, décision rejouée en un seul
passage (appuis recalculés), garde de paire active, sur 6 sessions Natif et
4 lots Pilote relus. Base (4.7.14) : 652 cuts décidés, 489 jugés, 4 faux
(398, 402, 983, 7026).

- **`chainMm` 10 → 15 mm, desserré en 4.7.15** (autorisé par la direction le
  24/09) : une reprise depuis la voie devient appui si elle tombe à 15 mm au
  plus de la prédiction. +4 justes, 0 faux, 0 juste perdu. La décision consigne
  ses règles (`lot-decision-v3`, `chainMm`) ; le rejeu d'un lot antérieur garde
  10 mm.
- **Conservés** : `guardMm` 30 (20 : −4 justes ; 40 : +1), `chooseMm` 15
  (10 : retire le faux isolé 7026 pour 5 justes, D-042 ; 20 : −2), `gap` 3
  (2 : −14 justes ; 4 : +1 faux, 1835), `anchors` 2 (3 : −1), garde de paire
  (D-044).
- Les quatre faux restants ne dépendent d'aucun de ces curseurs dans les
  plages essayées : 398 et 402 sont des premiers passages sans aucun appui,
  983 est à 3,9 mm de la voie de ses voisins, 7026 est isolé (D-042).
- Filtres du choix (base 4.7.15) : `minFace` 3 et `maxDzMm` 20 conservés
  (2 : +2 justes dont un à 9 mm ; 5 : −6 ; `maxDzMm` 10 : −10, 30 : 0).
  `minTop` du choix : 5 donne +11 justes, 0 faux, 0 perdu, au banc Natif
  seulement (3 et 1 : +13, dont un cut au seuil de 10 mm) — **proposé à 5,
  à trancher par la direction**. `chainMm` 30 ajoute un faux (1205) : 15 est
  confirmé.

## D-048 - Relecture ciblée des lots

**24 septembre 2026, direction.** Le prochain lot Pilote (4.7.14) est relu sur
une zone ciblée, pas en entier : la direction juge la fiabilité suffisante pour
ne plus tout relire. Conséquence : C4 et la précision portent sur les seuls
cuts de la zone ; chaque rapport donne la zone, le nombre de cuts jugés et la
part du lot qu'ils représentent, et n'extrapole pas au reste du lot. Le lot
4.7.12 de la partie 35 (233 cuts, 203 placés) ne sera pas relu : relecture non
enregistrée.

## D-049 - 4.9 : décentrer la caméra d'ESV pour atteindre le champignon

**24 septembre 2026, direction.** « Quand l'écartement est trop important et
que la correction à effectuer est hors de la caméra ESV, il faudrait un outil
permettant de décentrer la caméra afin que le super cerveau aille chercher la
portion où placer le champignon sur le nuage de points. » Chantier inscrit au
cahier 4.9 (`BANANE_4.9_CAHIER.md`, §1), ouvert à cette date en brouillon avec
les autres chantiers déjà renvoyés à la 4.9. Rien ne change en 4.8 (D-043).

## D-050 - 4.7.16 : garde d'écartement voisin à 20 mm, choix à 5 points de dessus

**24 septembre 2026, direction** (« ok pour les deux, je valide »), sur la
recommandation du bilan (`audit/ecartement-voisin-2026-09-24.md`,
`audit/curseurs-lot-2026-09-24.md`).

- **Garde d'écartement voisin, 20 mm** : paire écartée si son écartement
  s'éloigne de plus de 20 mm de la médiane des 3 appuis les plus proches ;
  garde seulement, jamais cible (cahier §3.6, §7 invariant n°1). 15 mm
  écarterait un cut juste où l'écartement change réellement (9047).
- **`minTop` du choix : 5** (était 15). Filtre du choix seulement ; un choix
  n'est jamais appui. 3 et 1 n'ajoutent que 2 justes, dont un au seuil.
- Ensemble, 6 sessions Natif et 5 lots Pilote relus : 711 décidés au lieu de
  690, +13 justes, −1 faux (7026), aucun juste perdu. Réserve : les gains du
  choix viennent du banc Natif ; le premier lot 4.7.16 relu les confirme ou non.
- Écartés : aide au choix par l'écartement et « cible » (aucun cut changé).

## D-051 - Faux de premier passage sans appui : observer, aucune garde

**24 septembre 2026**, sur l'étude du chantier 7 (`audit/chantiers/faux-sans-appui.md`,
branche `chantier-48/faux-sans-appui`, intégrée). Base reproduite : 711 cuts
décidés, 4 faux (398, 402, 983 de la partie 20 ; 137 de la partie 2), tous des
premiers passages. Six gardes simples mesurées en un seul passage, appuis
recalculés : aucune n'arrête ces faux sans perdre de cuts justes. La plus large
(écart à la pose ESV > 50 mm) en arrête trois, mais perd 110 justes et crée
deux faux par ricochet (405, 114) ; celle du calage hors domaine arrête 137 et
perd 12 justes ailleurs. Les seuils ESV ont été choisis après observation des
faux : aucun n'est validé.

- **Retenu : observer, ne rien activer.** Aucun code ne change.
- Ces faux restent nommés dans chaque bilan ; le signal qui les séparerait
  n'existe pas encore dans ce que le moteur publie en premier passage.

## D-052 - Un appui est un cut posé ; suites de la relecture 4.7.16 et du chantier 5 (4.7.18)

**24 septembre 2026.** Relecture indépendante de la 4.7.13 à la 4.7.16
(`audit/chantiers/relecture-4716.md`) et chantier 5 (`audit/chantiers/acceptation.md`),
intégrés.

- **Un appui est un cut posé** (constat B1, KI-057 ; question 2 du chantier 5).
  La décision propose un appui ; il n'entre dans la mémoire du lot qu'une fois
  ses positions commandées, appliquées et le cut validé. C'est la règle écrite
  au n°10 (« les cuts déjà placés du même lot »). Mesure
  (`audit/appui-pose-2026-09-24.md`) : Natif inchangé ; sur les lots Pilote,
  434 décisions commandables au lieu de 436, 207 justes au lieu de 209, faux
  inchangés (1). Les deux cuts perdus (partie 2 : 115, 116) n'avaient d'appuis
  que grâce au défaut : 113 et 114, hors de la vue. Règle consignée
  (`anchorRule:'placed'`, `lot-decision-v5`) ; le rejeu d'un lot antérieur garde
  l'ancienne règle, et la parité de la partie 35 reste de 233/233.
  **À confirmer par la direction** : c'est la lecture du cahier, et son seul coût
  mesuré est de deux cuts justes.
- **« Réessayer ce cut » refusé si les rails ont bougé pendant la pause**
  (KI-055) : la pose de l'opérateur n'entre jamais dans le moteur (§10, §14 I).
  Le correctif est dans le service worker ; `src/engine.js` est épinglé.
- **Version de création du lot consignée** (`scope.extensionVersion`, constat
  I1) : le rejeu la préfère à celle de l'export. Les lots déjà exportés restent
  soumis à la limite décrite par le relecteur.
- **C5 dans le rapport d'acceptation** (KI-056) : une ligne par section.
- **Constat I2** (preuve terrain de la 4.7.16 manquante) : il est toujours
  ouvert, et seul un lot neuf, complet et relu le lèvera.
- **Constat M1** (provenance de la navigation dans le statut) : il est traité
  par la 4.7.17 (commande en trois étapes, serveur toujours « non disponible »).
  Le contrôle visuel dans Edge reste à faire.
- **Terrain** (25/09) : l'opérateur est resté en 4.7.14 ; les 4.7.15 à 4.7.17
  n'ont jamais tourné sur ESV. Le premier lot 4.7.18 relu confirme ou non, en
  une fois, les règles de D-047, D-050 et D-052 ; le rejeu isole l'effet de
  chacune. Retour arrière de terrain : 4.7.14.
- Temps du banc (chantier 5, question 6) : les deux essais les plus longs
  (`lot-decision-navigateur*`, 7,2 et 7,6 s sur 10) sont chacun un scénario
  unique. Ils ne sont pas découpés.

## D-053 - Passage à niveau en dernier recours, voie encadrée, reprise des différés, arrêt au dernier cut (4.7.19)

**25 septembre 2026.** Demande de l'opérateur après les deux lots 4.7.18
(parties 2 et 3) : un lecteur « passage à niveau » et la reprise encadrée des
différés, à mettre en test sur le terrain. Mesure :
`audit/passage-niveau-lecteur-2026-09-25.md`.

- **`crossing` en dernier recours.** Au passage à niveau, le rail est lu par
  son ornière (`src/level-crossing.js`), seulement sur un cut que la chaîne
  diffère : paire posée si l'écartement est dans le contrat (admissibilité),
  si elle passe la garde d'écartement voisin et, avec des appuis, si elle tombe
  à la voie à `crossingVoieMm` 10 près. Jamais sur un cut décidé, jamais après
  la garde de paire. Banc relu : +45 cuts décidés, 36 jugés, 1 faux (partie 34,
  4551, 10,5 mm), aucun juste perdu ; lots 4.7.18 : +18, 17 jugés, 0 faux ; le
  passage à niveau 5377–5384 est décidé en entier. **Écarté** : le lecteur
  comme arbitre (premier passage gardé seulement si le moteur s'accorde avec
  l'ornière, ni reprise ni choix au passage à niveau), qui retirait 43 cuts
  justes sans arrêter aucun faux.
- **`framed` actif** (`frameGap` 8, `frameAnchors` 3) : un cut qui a des
  appuis posés des deux côtés est prédit par une courbe passant par eux. Sans
  effet en avancée normale.
- **Lot « Reprise des différés »** : il part des cuts posés et validés par le
  lot précédent autour de ses différés, figés dans son périmètre et consignés
  pour le rejeu. Aucun cut validé à la main n'entre (§14 I). Pas encore mesuré.
- **Arrêt au dernier cut du lot** (retour terrain) : paire posée sans
  validation, ou cut non résolu laissé sans commande ni navigation, pour
  qu'ESV ne passe pas à la partie suivante. Par l'état du lot ;
  `src/engine.js` reste épinglé.
- **KI-059** : capture, réponses et exports sous la limite de 64 Mio.
- Règles consignées (`lot-decision-v6` : `crossing`, `framed`) ; les lots
  antérieurs sont rejoués sans lecteur ni voie encadrée.
- **Non retenu, à décider par la direction** : des appuis validés à la main
  pour les cuts isolés d'un reliquat (amendement au §14 I nécessaire).

## D-054 - §14 I amendé : voisins validés comme appuis, sous garde de cohérence

**25 septembre 2026, direction.** Question ouverte par l'amendement n°13
(§13.3) : dans un reliquat, les cuts isolés n'ont d'appui que dans des cuts
validés à la main. Réponse de la direction : **validé**.

- Des cuts **voisins** validés par l'opérateur peuvent servir d'appuis à la
  voie de la décision sur le lot. Jamais de pose du cut décidé, jamais
  d'écartement cible : le contrat [1405, 1470] mm reste une admissibilité.
- **Garde de cohérence** obligatoire : un voisin n'est gardé que s'il s'aligne,
  sur les deux rails, avec au moins deux autres voisins de la fenêtre (±5 cuts),
  à 8 mm (latéral et vertical, repère du rail du cut décidé) ; moins de trois
  voisins cohérents : aucun appui validé. Mesuré sur la partie 19 : 57 % →
  79 %, 0 faux sur 7 jugés ; le voisin faux (9219, SKIP à 40–55 mm) est écarté
  (`audit/appuis-valides-2026-09-24.md`).
- **4.7.20** : la garde et l'entrée « voisins validés » sont dans
  `src/lot-decision.js` (`consistentValidated`, `decideCut({validated})`),
  partagées par le banc et le Pilote ; décision consignée (`validatedAnchors`).
  **Pas encore de source sur le terrain** : le Pilote ne voit que le cut
  affiché, et ESV ne navigue que vers le « cut non validé suivant ». Lire un
  voisin validé demande une navigation vers un cut donné, ou des poses validées
  enregistrées par Banane dans la même page. À instruire avec l'opérateur
  (cahier, amendement n°14).

Parties 6 et 9 (25/09) : dans un reliquat, c'est le seul levier notable ; la
reprise dans la même page n'ajoute que 3 cuts en partie 6.

Relecture de la partie 9 (mesure du 26/09, `audit/relecture-p9-2026-09-26.md`) :
avec 360 voisins validés avant le lot, la garde livrée gagne 17 cuts (14 justes
sur 15 jugés, 1 faux : 7889, 20 mm) mais retire 6 décisions justes au passage à
niveau 4890–4902 et à 3971 : là, quatre voisins validés sont faux de 31 à 34 mm
et cohérents entre eux, ce que la garde ne voit pas. Utilisés en dernier recours
(seulement pour un cut sinon différé, comme le lecteur d'ornière, D-053) :
aucune décision retirée, 85,3 % au lieu de 80,3 %. **Proposition, non décidée** :
variante née de la partie 9, à confirmer ailleurs avant d'être adoptée.

## D-055 - Bilan C5 : `gaugeGap`, `gaugeCount` et `crossingVoieMm` conservés

**25 septembre 2026.** Les trois réglages sans bilan de variation (C5, rapport
de sortie) ont été déplacés un à la fois sur le banc du 25/09 (règles 4.7.20 ;
jeux du banc D-053 ; partie 9 exclue, c'est la partie de validation) :
`audit/curseurs-c5-4720-2026-09-25.md`.

- `gaugeGap` 10 conservé : 5 ou 15 cuts, aucune décision ne change.
- `gaugeCount` 3 conservé : 2 ou 5 appuis, aucune décision ne change.
- `crossingVoieMm` 10 conservé : à 5 mm, rien ne change ; à 15 mm, un cut de
  plus (partie 31, 7026), jugé juste. Un seul cut, sur des parties de réglage :
  trop mince pour desserrer ; à revoir sur de nouveaux lots de réglage.

Restent sans bilan de variation : `frameGap` et `frameAnchors` (sans effet en
avancée normale ; ils n'agissent que dans un lot « Reprise », dont aucun n'a
encore tourné dans la même page) et `validatedMinInliers` (règle mesurée, sans
source terrain).

## D-056 - Interface Pilote simplifiée : réglages fixes, cerveau actif, détails ouverts, Assisté retiré, bornes remplies (4.7.21)

**26 septembre 2026, direction.** « Je ne devrais plus avoir à activer par
défaut le cerveau de placement, le mode tenter (essai), tenter la proposition
expérimentale… pour moi tout cela j'active par défaut à chaque fois » ;
« afficher par défaut les détails » ; « on peut supprimer le mode assisté » ;
« que Banane remplisse automatiquement le premier et dernier cut d'une partie
[…] si j'ai besoin de modifier, je modifie ».

- **Réglages du lot fixes** : rail non résolu différé, décision sur le lot
  appliquée, proposition expérimentale tentée (le lot GCV1 la forçait déjà,
  KI-033). Sélecteurs et seuil retirés ; pendant un lot, ses politiques
  effectives restent affichées (cahier 4.7 §10).
- **Cerveau de placement actif par défaut**, sélections autorisées en essai.
  Constat : dans un lot Pilote GCV1 il ne change pas les positions posées (la
  sélection est celle de GCV1) ; il agit sur la proposition V4.6 consignée.
- **Détails ouverts par défaut** (journal, diagnostic et corpus GCV1).
- **Assisté retiré de l'interface** ; le moteur garde le mode (épinglé).
- **Bornes remplies par Banane** : premier cut = celui qu'ESV affiche ; dernier
  cut = fin retenue pour la partie (saisie d'un lot précédent, ou fin
  constatée quand ESV a quitté la partie), sinon « fin de partie » : le lot va
  jusqu'à ce qu'ESV quitte la partie et se clôt seul (KI-061). Modifiables.
- Ni le moteur ni la décision sur le lot (`lot-decision-v6`) ne changent.

## D-057 - Sortie 4.8 : faux isolés tolérés, lot arrêté compté, P2 en 4.9, rotation réglage / validation

**26 septembre 2026, direction**, après la relecture de la partie 12
(`audit/relecture-p12-2026-09-26.md`).

- **Seuil C4 de sortie : faux isolés expliqués tolérés.** « Ne pas exiger zéro
  rail faux sur la 4.8, on a déjà considérablement réduit l'écart avec les
  précédentes versions. » Zéro faux reste la cible, pas une condition de
  sortie. Chaque faux des lots de validation est nommé avec son type dans le
  rapport de sortie ; D-042 s'applique toujours (un type qui se répète appelle
  un correctif). Mesure : 4 faux sur 161 cuts jugés (parties 9 et 12).
- **Un lot arrêté en cours de route compte** (C1 et C4 sur ce qu'il a traité),
  s'il est relu. Un reliquat qui repasse sur les différés d'un lot de la même
  partie est compté par partie, pas en plus (`c1:false`).
- **P2 (précision humaine) reporté en 4.9.** « Banane pose exactement comme un
  autre opérateur l'aurait fait. » C2 est publié comme écart à la relecture de
  l'opérateur, sans plancher humain, et dit comme tel.
- **Rotation réglage / validation adoptée** (« je valide à 100 % »). Chaque
  partie neuve est d'abord une partie de validation : sa mesure est consignée
  avant tout réglage ; ensuite seulement elle entre au banc de réglage, et la
  partie neuve suivante devient la validation. Parties 9 et 12 : mesures
  consignées, elles passent au réglage pour la 4.8.5.
- **Reportés en 4.8.5** : voisins validés comme appuis, en dernier recours
  (D-054, relecture de la partie 9) ; les pistes des faux 7738 (choix à un
  appui, 2e du type après 7026) et 7743 (premier passage à 27,7 mm de la
  voie) ; le biais vertical aux passages à niveau (« je ne le trouve pas mais
  on analysera » : au banc, aucun calage).
- **Feuille de route** : 4.9 (vitesse, UI/UX, code, cerveau, vue réduite, P2
  refait) ; après la 4.9, le « méga cerveau » (précision apprise) ; 5.0
  multi-session ; suivi mobile en lecture seule, éventuellement en 5.5.
- **Interface** : bouton d'ouverture dans ESV redessiné en blanc, discret
  (contrôle Edge du 26/09 : rien d'autre à redire).

## D-058 - 4.8.0 : Ariane, Écho, Orbite ; C1 atteint ; ESV rafraîchi ; revue d'interface

**27 septembre 2026, direction.** « Comme la 4.8 est un tournant majeur, le
nom de Banane devient ARIANE ; Natif devient Écho ; Pilote devient Orbite » ;
« 79 % c'est comme 80 %, donc objectif atteint, c'est la même moyenne sur les
autres lots » ; « je valide tout le reste » ; « je donne donc le go pour la
4.8 » (photos et vidéo du menu à montrer avant la livraison définitive).

- **Noms** : Ariane (l'extension), Écho (observation du travail manuel, ex-
  Natif), Orbite (lots automatiques, ex-Pilote). Renommés : interface,
  messages, bouton d'ouverture et bandeau dans ESV, manifeste, noms des
  fichiers exportés (`ariane-…`). **Inchangés** : identifiants internes,
  clés de stockage, champs `format` des exports (les outils reconnaissent un
  export par son contenu), noms des dépôts. Le moteur épinglé garde ses
  textes ; le service worker les traduit vers le panneau.
- **C1** : objectif intermédiaire retenu comme atteint à 79 % (parties 9 et
  12 : 79,3 % et 79,2 %). Rapport de sortie : `c1Seuil` 79.
- **ESV lent** (nuages absents, vue qui ne se recentre pas) : le remède est de
  rafraîchir ESV. Après F5, ESV repart du premier cut non validé (direction,
  27/09). **Option 1 retenue** : Ariane se met en pause et le dit ; après F5,
  « Reprendre » revient au cut du lot par « cut non validé suivant » sans
  rien valider, rattache le lot à la nouvelle page (appuis translatés dans le
  nouveau repère, écartés si la translation ne se vérifie pas) et reprend.
  Le rafraîchissement automatique (option 2) a été écrit puis retiré : cinq
  revues de code y trouvaient chaque fois une nouvelle interaction (lectures
  du panneau, pause, arrêt, rechargement en cours) ; la direction avait
  prévu ce repli (« vraiment juste si tu ne trouves aucune solution »).
- **Fin de partie lue dans ESV** : le panneau d'ESV affiche « N on M
  treated » (photo du 27/09 : 6593 on 6732, partie 14). Le lire donnerait la
  fin de partie dès le premier lot : **4.8.5**. Le correctif KI-063 suffit
  pour la 4.8 (direction).
- **Revue d'interface** (skills `artifact-design`, `code-review`) : libellés,
  cohérence, export complet en un clic ; deux défauts de la revue de code
  corrigés avant livraison.
- **Validation (28/09)** : « si tu as suffisamment tout rejoué et tout reçu et
  trouvé aucun potentiel bug je valide la 4.8 ». Rejoué avec le code final :
  tous les lots reçus (parties 9, 11, 12 ; 633 cuts), décisions identiques
  ligne à ligne. Sept revues de code sur la reprise ; la dernière trouvait
  encore la page rechargée **pendant** une commande (erreur Chrome classée
  ERROR, non reprenable) et « Arrêter » grisé pendant une reprise : corrigés,
  chacun avec son essai rouge sans le correctif. Reste simulé seulement :
  le rechargement d'ESV et les textes d'erreur de Chrome (à confirmer au
  premier lot terrain).

## D-059 - Audit qualité 4.8 (Astra) : P1 et P2 locaux corrigés dans la 4.8.0, avant sa sortie

**28 septembre 2026.** Audit indépendant de la 4.8.0 demandé par la direction
(code, performances, données, UX/UI ; `consignes/chantier-8-auditeur.md`).
Rapport : `audit/chantiers/audit-qualite-480.md`. Un P1 : Écho purgeait ses
nuages sans preuve de téléchargement (KI-064).

- **Le P1 est corrigé avant la sortie**, par le téléchargement confirmé
  (`chrome.downloads`) plutôt que par la seule neutralisation de la purge :
  la purge garde son rôle (session qui repart de zéro) sans risque de perte.
- **Les P2 locaux sont corrigés dans la même version** (D02, D03, U01, U02,
  U03, P01 pour la vue du panneau, P02, texte de D04) : chacun est petit, et
  deux touchent ce que l'opérateur envoie pour l'analyse.
- **La version reste 4.8.0** (direction : « ça restera une 4.8.0 pas
  .1 ») : les corrections entrent dans la 4.8.0 avant sa sortie. Le paquet
  du matin du 28/09 (`d3874290…`, construit depuis `a68201a`) est **remplacé**
  et ne doit plus être installé ; le nouveau paquet 4.8.0 a sa propre
  empreinte (`PASSATION_4.8.0.md`). Aucune règle métier ni décision sur le
  lot ne change ; la validation D-058 porte sur ce qui est inchangé.
- **Reportés** (réponse : `audit/chantiers/qualite-480/reponse.md`) :
  C02 en 4.8.x ; C01, P01 (stockage), P03, U04 et la provenance de D04 en
  4.9 (`BANANE_4.9_CAHIER.md` §2). La question P03 (comparaison V4.6 à chaque
  cut) et les budgets de latence et de mémoire (questions 3 et 4 de l'audit)
  restent à la direction.
- La fluidité réelle dans ESV et la mémoire sur un long lot ne sont pas
  certifiées : première mesure avec la session de
  `consignes/chantier-8-operateur.md`.

## D-060 - 4.8.0 fusionnée et stable ; 4.8.5 : garde d'écartement à 1 420 mm, KI-066 et KI-067

**28 septembre 2026, direction**, sur l'audit d'orchestration
(`audit/orchestration-480-485-490-2026-09-28.md`) : « je valide tout ».

- **Fusion** (« go fusion ») : `main` avancé à la branche (avance rapide,
  `64f2d6e`) ; banane-data : `main` avancé de même (`ddc3282`). Étiquettes
  `v4.8.0` sur `fabd77e` (le code du paquet `38aa29a2…`), `v4.7.21` sur
  `ead1cd1` (cible de retour arrière) et `v4.7.0` sur `5928be4` : refusées à
  la session (HTTP 403, la session ne pousse que des branches) ; **créées par
  la direction le 28/09** avec leurs publications GitHub (zip joint à
  `v4.8.0`), vérifiées par l'orchestrateur (`git ls-remote --tags`).
- **La 4.8.0 reste la version stable** de l'opérateur, installée dans ESV.
  Les versions de test (4.8.5…) s'installent à côté, chacune depuis son
  propre dossier, **une seule Ariane active à la fois** (interrupteur de la
  page des extensions, puis F5 sur ESV) : l'adaptateur est injecté dans la
  page ESV, commune à toutes les extensions. Une version de test porte un nom
  distinct et refuse de se connecter si une autre Ariane est active dans
  l'onglet.
- **Qualité finale de la 4.8.0** : relectures de la partie 15 et des 37 cuts
  restants de la partie 11 faites par l'opérateur le 28/09, mais sans
  l'observation Écho active : **validée à 100 % par l'expertise de la
  direction, non enregistrée**. C4 de la partie 15 reste donc non mesuré ; la
  partie 15 n'entre pas au banc comme partie jugée (pas de référence
  enregistrée). La mesure enregistrée reprend avec la partie neuve de la 4.8.5.
- **4.8.5** : KI-066 et KI-067 y entrent (le paquet 4.8.0 validé reste
  intact) ; **garde d'écartement bas à 1 420 mm** sur les premiers passages
  sans appui (garde seulement, jamais une cible ; banc : faux 10 → 9, 0 juste
  perdu, `audit/relecture-p11-2026-09-28.md` §5). Partie de validation de la
  4.8.5 : une partie jamais passée par Ariane, choisie par l'opérateur.
  *Mise en œuvre (D2, 29/09, orchestrateur)* : `lot-decision-v7` ;
  « sans appui » = aucun appui de prédiction (voie encadrée comprise) ; un
  refus n'est jamais reposé par Ariane (ni reprise, ni ornière). Limite
  connue : sur une voie réellement étroite (1 405 à 1 419 mm), sans appui,
  tous les premiers passages seraient refusés ; chaque refus est examiné à la
  relecture (porte J2).
- **Audit de l'orchestration de la suite** confié à Astra
  (`consignes/chantier-9-auditeur.md`).

## D-061 - Pilotage de la suite : une version de test à la fois, portes chiffrées, instrumentation passive

**28 septembre 2026, direction** : « je valide toutes tes décisions », sur
l'audit de l'orchestration (`audit/chantiers/audit-orchestration-485.md`).

- **Cadence** : une seule version de test sur le terrain à la fois ; cycle de
  2 à 3 jours (paquet → un lot et sa relecture → mesure et fiche de décision →
  décisions). Pas de nouveau paquet sans retour du précédent, sauf panne
  bloquante.
- **Temps de l'opérateur** : un créneau d'environ 1 h 15 par cycle, dont 20 à
  30 min d'attention ; une seule tâche par cycle (un lot, puis sa relecture) ;
  le reste par l'instrumentation ou une tâche de 10 min au plus.
- **Instrumenter au lieu d'inspecter** : les versions de test relèvent
  passivement des textes et états d'ESV (compteur « N on M treated », présence
  des rails d'autres cuts dans la page), sans aucune commande ni modification
  d'ESV, et les rangent dans le journal. Aucun code d'ESV dans les dépôts.
- **Portes de la 4.8.5 stable** : C1 ≥ 79 % ; C3 : 0 hors contrat ; C4
  évaluable (≥ 80 % des posés jugés), au plus 2 faux pour 100 jugés, chacun
  typé ; 0 interruption non reprenable ; refus de la garde à 1 420 mm comptés
  (0 à 2 attendus).
- **Amendement après le contre-regard d'Astra (28/09, soir)** : le plafond
  « 0 à 2 refus de la garde » n'est plus une porte : chaque refus est examiné
  à la relecture (aucun refus d'une pose qui aurait été juste, sauf décision
  nommée). **Décidé par la direction** : C4 exige au moins 100 posés jugés, pris
  dans l'ordre du lot sans choix, les posés non jugés listés ; **D8 (« Relire ce
  lot dans Écho ») non retenu**. Chaque mesure publie aussi la borne haute de
  Clopper–Pearson à 95 % (information, pas une porte) : 2 faux sur 100 jugés
  donnent 7,0 %, et la 4.8 elle-même (4 faux sur 161) 6,2 %. Démontrer un taux
  sous 2 % demanderait 183 jugés sans faux, 277 avec un, 359 avec deux : c'est
  un objectif cumulé sur plusieurs parties, pas une porte de version (Astra,
  deuxième passe, calcul refait par l'orchestrateur).
  (`audit/chantiers/audit-orchestration-485-astra.md`).
- **Ordre des portes** : code gelé → banc et essais → essai terrain d'une
  version de test → audit indépendant (Astra) avant toute version **stable**
  → décision de la direction en dernier.
- **Numérotation** : version stable = étiquette `vX.Y.Z`, jamais
  reconstruite ; version de test = manifeste `4.8.5.N`, nom « Ariane 4.8.5
  TEST », `version_name` « 4.8.5 test N » ; un nouveau paquet prend N+1.
- **Étiquettes** : créées par la direction sur GitHub (la session ne peut pas
  en pousser) ; l'orchestrateur prépare une branche `release/vX.Y.Z` sur le
  commit à étiqueter.
- Plan de développement et fiche de l'opérateur : `PLAN_SUITE.md`,
  `consignes/operateur-suite.md`.

## D-062 - Fin de partie mémorisée seulement sur preuve M−1 ; mise en sécurité pendant une pose (4.8.5 test 2)

**29 septembre 2026, direction**, après la livraison du paquet test 1 ;
appliquée par la version de test 2 (`4.8.5.2`, « 4.8.5 test 2 ») ; le
paquet test 1 déjà livré n'est pas modifié.

- **(a) Total de la partie** : le total M affiché par ESV est le nombre de
  cuts de la partie ; la numérotation part de 0 ; le dernier cut est M−1
  (confirmé par la direction).
- **(b) Fin de partie après un différé** : la fin de partie n'est mémorisée
  que si, à la reprise, ESV affiche une partie **supérieure** ET le cut du
  dernier différé est **M−1**, M relevé par l'instrumentation passive (D4).
  Sinon le lot se ferme sans rien mémoriser, et le panneau dit que ce cut
  pourrait être le dernier, à saisir comme dernier cut si l'opérateur veut le
  retenir.
- **(c) Mise en sécurité pendant une pose** : la pose en cours va à son
  terme ; la validation suivante est refusée ; le lot passe en pause.
- **(d) Risque restant, accepté par la direction** : « autre Ariane pendant
  une pose : la pose se termine, la validation est refusée, l'opérateur
  contrôle le cut ».

## D-063 - Préparer la 4.8.5 stable ; C4 validé sur l'expertise de la direction (partie 25)

**29 septembre 2026, direction** : « go » pour préparer la 4.8.5 stable.

- **Porte C4** : la relecture de la partie 25 (test 1 : 62 posés jugés,
  2 faux, cuts 112 et 113) est jugée suffisante pour la porte C4 de la 4.8.5.
  La qualité est validée **sur l'expertise de la direction**, sans mesure
  conforme à la lettre de la porte (moins de 100 posés jugés) : le rapport de
  sortie le dit (`audit/rapport-sortie-4.8.5.md`), comme D-060 pour la 4.8.0.
- **Lot 33** (test 1) : pas de relecture ; observation de l'opérateur « RAS »
  (non enregistrée).
- **Moteur de décision identique** entre le test 1 et le test 2 (aucun
  changement de `src/lot-decision.js` ni de `src/engine.js` entre `36b8242` et
  `0d29e54`) : la validation de la partie 25 vaut pour le code du test 2. Les
  lots 25 et 33 ont tourné sous le test 1 : le code de fin de partie de
  D-062 (test 2) n'a pas été exercé en réel.
- **Candidat stable** : même code que `0d29e54` (test 2) ; seuls la version
  et le nom changent (`4.8.5`, « Ariane », conventions de D-061). Paquet
  reproductible, portes J1, `verify` à 0, CHANGELOG, retour arrière vers la
  4.8.0, fiche d'installation. **Ni merge, ni étiquette, ni publication** sans
  accord de la direction.
- **KI-068** consigné sans changement de code (export du journal d'Orbite
  alourdi par les données d'Écho) ; correction après la 4.8.5.
- Détail et chiffres : `audit/lot-485-p25-2026-09-29.md` et
  `audit/lots-20-24-33-2026-09-29.md`, branche `claude/banane-48-cahier`.
- **Amendement (29/09, relecture indépendante de D-062)** : D-062 est jugée
  conforme, sauf un message à corriger avant l'étiquette (texte seul) : partie
  supérieure affichée, M connu, cut N ≠ M−1 → « la partie compte M cuts, son
  dernier cut est le M−1 ; le cut N n'est pas le dernier ; rien n'est retenu »,
  sans inviter à saisir N ; l'invitation reste quand M est inconnu. Nouveau
  paquet candidat ; le premier (`8911282`, `ac931b5d…`) n'est ni étiqueté ni
  publié. `SUITE` et la commande `next` restent telles quelles (`next` est
  inatteignable après une pose). Les portes J1 de `8911282` valent pour le
  candidat corrigé : aucun changement de `src/lot-decision.js`,
  `src/engine.js` ni `src/gauge.js` entre les deux.

## D-064 - 4.8.5 stable : feu vert, étiquette et publication

**29 septembre 2026, direction** : « feu vert ». La 4.8.5 devient la version
stable : `main` fusionné (`da89e8b`), étiquette `v4.8.5` sur `323356c` (le
code du paquet), publication GitHub « Ariane 4.8.5 — stable » avec
`ariane-v4.8.5.zip` (SHA-256 `cf4401bf…484d`, empreinte de la publication
vérifiée par l'orchestrateur, identique aux trois constructions). Cible de
retour : 4.8.0 (`v4.8.0`, `fabd77e`). Installation :
`consignes/installation-4.8.5.md`.

## D-065 - KI-069 : au dernier cut d'une partie, valider par Ctrl+Entrée, sans passer au suivant (4.8.6 test 1)

**30 septembre 2026, opérateur et direction** (retour terrain, partie 36, 4.8.5 stable). Au dernier cut à
valider d'une partie, « valider et passer au suivant » fait charger la partie suivante ; idem pour le
« suivant » d'un différé. Décision : sur le dernier cut de la partie, valider par le raccourci d'ESV
Ctrl+Entrée, qui valide SANS passer au suivant, et n'envoyer JAMAIS « suivant » après un différé sur ce cut.

- **Déclenchement, conservateur** (même exigence que D-062) : le cut N est certainement le dernier quand
  N = M−1, M lu dans le relevé passif du cut N lui-même (même partie, même cut, un seul compteur
  « N on M treated », N < M, relevé postérieur au début du cut). Sinon : comportement de la 4.8.5, inchangé.
  Le dernier cut non validé plus tôt que M−1 (partie 25 : 8338 pour M = 8530) n'est pas détectable : ESV
  quittera encore la partie, accepté.
- **Mécanique** : action `validateInPlace` (`src/adapter-page.js`) ; Ctrl+Entrée relayé comme le raccourci de
  SKIP (keydown puis keyup sur `document`, key/code « Enter », keyCode et which 13, ctrl seul, bubbles,
  cancelable, composed). **Hypothèse de l'opérateur, non vérifiée (aucun accès à ESV ici)** : ce raccourci
  appelle `buttonValidateRail()`, « valider sans suivant ». À confirmer sur le terrain (test 1).
- **Preuve** (moteur `src/engine.js` inchangé) : identité inchangée et compteur « N on M treated » passé de N
  à N+1 (`serverConfirmed`) ; `navigationObserved` n'est JAMAIS vrai. Sans compteur lisible avant, rien n'est
  émis. Sans effet, cut changé ou erreur : arrêt explicite du lot (état d'erreur du moteur, message : pose
  gardée non validée, à valider dans ESV) ; JAMAIS de repli vers « valider et suivant ».
- **Fin de lot** (`lotExitOf`, `closeAtExit`) : « Fin du lot : dernier cut de la partie (M−1) validé ; ESV est
  resté sur ce cut. » Différé à N = M−1 : `engine.deferUnresolved` est enveloppé dans `background.js` (le
  moteur n'est pas modifié) ; aucune commande n'est envoyée, aucune intention de navigation n'est ouverte ;
  « Fin du lot : dernier cut de la partie (M−1), différé ; rien n'a été envoyé à ESV. » Le cut est consigné
  (`DEFER_DERNIER_CUT_SANS_ENVOI`), non compté comme différé confirmé.
- **Repli sélectionnable** (test seulement) : réglage `validationDernierCut: 'bouton'` (`src/settings.js`),
  qui clique le bouton d'ESV dont l'identifiant est `boutonValiderSansSuivant` (celui de
  `buttonValidateRail()`, à relever dans ESV, jamais deviné : nul = refus avant émission). Par défaut :
  Ctrl+Entrée. À n'employer que si l'essai montre que Ctrl+Entrée n'a pas l'effet attendu.
- **Sécurité (D-062 c, d)** : `validateInPlace` n'est PAS dans `EN_SECURITE` (ensemble des actions permises
  une fois l'adaptateur en sécurité) : elle est refusée comme `validateAndNext`, avec « pose faite, non validée ».
- **Journal** : `dernier-cut-detecte`, `validation-en-place` (M, N, commande « ctrl-entrée », compteurs) ou
  `dernier-cut-differe`. Rien d'autre ne change.
- **Conséquence sur D-062 (b)** : à N = M−1 avec relevé frais, ESV ne quitte plus la page au différé ; la fin
  de partie n'est donc plus mémorisée par ce chemin (le code de D-062 est inchangé et reste atteignable
  quand le relevé est périmé). La mémorisation de la fin de partie reste celle de D-062.
- - **Retour terrain du 30/09 (test 1, partie 37, M = 8640) et extension du déclenchement (test 2)** : 8504 était le
  dernier cut À VALIDER de la partie, pas M−1 ; Ariane l'a différé, ESV a quitté la partie (le test 1 n'a jamais
  envoyé Ctrl+Entrée). Le compteur le dit : devant = (M − traités) − (cuts déjà différés par le lot) − 1 ; sur ce
  journal : 75, 74, …, 3, 2, 1, puis 0 à 8504. Devant = 0 : dernier cut à valider (`motif: 'dernier-invalide'`),
  même traitement que M−1 (Ctrl+Entrée puis arrêt ; différé : rien envoyé, arrêt), message « dernier cut à valider
  de la partie (N) ». Sûr par excès : un cut à valider hors lot ou différé par un lot antérieur gonfle « devant »
  (jamais de faux zéro) ; écartés : cut différé situé devant, SKIP ou reprise à la main dans le lot, traités
  illisibles ou ≥ M. Le cas de la partie 25 (8338 pour M = 8530), jugé non détectable plus haut, l'est donc.
  Réserve : un cut validé à la main dans ESV pendant le lot dégonflerait « devant » ; non couvert.
- **Feu vert de l'opérateur (30/09, lot 39)** : journal du test 2 relu : partie 39, cut 8643 = M−1 (M = 8644), différé :
  événement `dernier-cut-differe`, aucune commande « suivant », lot clos sur « Fin du lot : dernier cut de la partie
  (8643), différé ; rien n'a été envoyé à ESV » ; ESV est resté sur la partie. **Non observé sur le terrain** : la
  validation par Ctrl+Entrée elle-même (le cut du lot 39 était un différé) ; l'hypothèse `buttonValidateRail()` reste
  à confirmer au premier dernier cut posé. La 4.8.6 stable reprend le code du test 2 (`69b31c9`) : seuls la version
  et le nom changent (manifeste `4.8.6`, « Ariane »). Cible de retour : 4.8.5. Sans étiquette ni fusion ni publication
  avant l'accord de l'opérateur.
- **Hors périmètre** : KI-068 (export) et la détection « lot terminé sauf différés » restent en 4.9. Une
  politique de faible confiance « SKIP » sur le dernier cut enverrait encore le raccourci de SKIP.
- `src/lot-decision.js`, `src/engine.js`, `src/gauge.js` : `git diff` vide. Version de test 4.8.6.1
  (« 4.8.6 test 1 », D-061), à installer à côté de la 4.8.5 ; cible de retour : 4.8.5.

## D-066 - Cadrages complémentaires validés ; apprentissage avancé dans la 4.9

**30 septembre 2026, opérateur et direction.** Les cadrages « revenir à un cut »
et « faux 398/402 » sont validés. Pour l'apprentissage des positions, la
direction précise : « Je veux avancer ça dans la 4.9 ». Le report après la
4.9 ne s'applique donc plus à ce chantier.

- Retour à un cut puis étude des faux, au début de la 4.9.5 avant B1, selon
  `consignes/cadrages-complementaires-49-2026-09-30.md`.
- Apprentissage dans la 4.9 : qualification des exemples, essais hors ligne,
  comparaison puis intégration conditionnelle. Sa place précise reste à
  auditer et confirmer ; proposition : après B1 à B3, avant clôture de 4.9.5.
- Aucun changement du moteur épinglé ni activation dans ESV autorisés par cet
  accord de principe. Les critères ouverts seront fixés sur les mesures.
- « S » permet le déplacement vers une coupe voisine selon l'opérateur ; le
  chemin utilisable par l'extension et son contrôle d'identité restent à vérifier.
- Organisation : conversations de cadrage, d'analyse des exports et de
  développement ; transmissions par l'opérateur ; relectures indépendantes.
- Avenant : `consignes/avenant-49-d066-2026-09-30.md`. Cahier signé conservé.
  Prochaine étape : audit séparé avant développement. Aucun accord de merge,
  étiquette, publication, envoi de branche ou dépôt de données à ce stade.

## D-067 - Compléments après audit ; inventaire tôt en série et navigation sûre

**30 septembre 2026, opérateur et direction : « Oui ».** Accord sur les cinq
compléments présentés après le retour d'audit, avec les précautions vérifiées
par l'orchestrateur.

- Réserver et faire approuver les parties nécessaires aux portes avant V3 ;
  les parties 9 et 12 ont déjà servi au réglage, elles ne sont pas neuves.
- Inventorier les exemples réellement exploitables ; 150 rails ne constituent
  pas un seuil d'autorisation du régresseur. Si le volume est insuffisant,
  continuer qualification/collecte ; aucune activation apprise autorisée.
- Vérifier l'environnement réel de l'étude 398/402 par reproduction complète ;
  une annonce de 16 Go de mémoire ne suffit pas.
- Après acceptation de V1, avant V2 : mission d'inventaire et de qualification
  confiée à l'analyste, sans entraînement ni travail parallèle.
- Lire D-066 et son avenant, puis D-067, avant les documents historiques ;
  l'apprentissage est dans la 4.9, sans réécriture du cahier signé.
- Retour à un cut : aucune navigation de consultation pendant pose, validation
  ou déplacement ; pause effective du lot et contrôle d'identité avant reprise.
- Texte adopté : `consignes/avenant-49-d067-2026-09-30.md`. Attendre confirmation
  de l'auditeur puis soumettre la mission P2/V1. Aucun développement lancé,
  aucune autorisation de publication, d'envoi de branche ou de dépôt de données.

## D-068 - Coupes difficiles avancées dans la livraison principale 4.9

**1er octobre 2026, opérateur et direction : « non en 4.9 ».** Correction du
palier 4.9.5 présenté pour les coupes difficiles : retour à une coupe,
étude 398/402, voisins fiables B1, rails hors écran B2, B3 si nécessaire,
font partie de la livraison principale 4.9, sans attendre une 4.9.5.

- Ordre relatif conservé : après les mesures, exports, accélération, U1 à U3
  et V5 conditionnel ; retour à une coupe, étude 398/402, B1, B2, B3 conditionnel.
- Les portes, dépendances, protections et relectures restent exigées ; aucune
  activation de garde ou changement de moteur autorisé par ce déplacement.
- Apprentissage inclus dans la 4.9 selon D-066 ; place précise toujours à
  confirmer, intégration sur décision distincte.
- Avenant : `consignes/avenant-49-d068-2026-10-01.md`, à joindre aux missions
  après D-066 et D-067. Les textes signés ne sont pas réécrits.
- Aucun développement, changement de manifeste, paquet ou publication effectué.

## D-069 - Préparation P2 par un autre opérateur ; choix délégué de la partie

**1er octobre 2026, opérateur et direction :** « je vais demander à un opérateur
de les déplacer lui-même puis je ferai la nouvelle pose. Choisi seulement
quelle partie. » La direction propose l'aide humaine et délègue le choix
de la partie à l'orchestrateur.

- Partie retenue : **24**, déjà utilisée en Natif et par Orbite ; elle n'est
  pas indiquée comme partie de validation dans le registre consulté
  (`audit/rotation-parties.md:32-33,48`). Cela évite de consommer une partie
  neuve pour P2. Le lot récent a posé 107 coupes et sa relecture en a jugé 103
  (`audit/lots-20-24-33-2026-09-29.md:17`) : ces nombres ne prouvent pas
  30 anciennes poses manuelles indépendantes admissibles.
- But de l'aide : déplacer les deux rails avant que l'opérateur de mesure
  voie la pose initiale. Écho doit déjà enregistrer la session et conserver
  la pose initiale puis l'éloignement d'au moins 50 mm de chaque rail ;
  l'état éloigné ne doit pas être validé. Aucun lot Orbite actif.
- Une coupe pilote hors de la liste reste à cadrer pour vérifier ce chemin.
  Le choix de partie ne prouve pas que le protocole terrain fonctionne.
- Les 30 identités et leur provenance manuelle, la règle des tentatives,
  la préservation des références, la version installée et le transfert
  complet à l'analyste restent à confirmer avant la séance complète.
- P2 reste non mesuré. Aucun chantier V1, code, publication ou dépôt de données
  autorisé par cette décision. Aucun résultat terrain inventé.

## D-070 - Méthode P2 avec validation intermédiaire ; réception de 31 paires

**1er octobre 2026, opérateur et direction.** L'opérateur demande une validation
avec Maj+Espace de la position déplacée, une navigation puis sa propre revisite,
repose et validation. Il indique aussi avoir navigué après sa validation finale.
Le pilote 3717 a été contrôlé séparément avant la séance complète.

- Pour cette séance, cette instruction remplace l'interdiction de valider
  la position déplacée écrite dans D-069. L'historique de D-069 est conservé.
  Écho doit conserver l'origine du premier passage avant tout déplacement.
  Le calcul compare cette origine à la pose finale de l'opérateur, et non à la
  position déplacée qui a été validée entre les deux.
- Projet confirmé par l'opérateur : `RAIL-<code du projet>`, partie 24. L'export
  déclare 4.8.6 ; son `projectId` est absent. Cette absence ne constitue pas
  une preuve de changement de projet.
- L'opérateur confirme les poses d'origine manuelles, l'absence de vue des anciennes
  positions et une liste fixée avant séance : déclarations humaines conservées
  comme telles, sans les attribuer aux journaux. Le mode de constitution de
  la liste n'est pas documenté ; aucun tirage aléatoire n'est revendiqué.
- Réception : 31 paires techniques complètes / 62 rails ; 2 paires descriptives,
  2 non mesurées, 1 coupe seulement traversée. Toutes les paires admissibles
  sont retenues, sans choisir après coup les 30 meilleurs résultats.
- Les calculs publiés concordent avec le recalcul de l'orchestrateur sur le CSV :
  latéral médiane/p90/max 1,45 / 3,84 / 6,05 mm ; vertical 1,39 / 4,77 / 8,15 mm.
  Variation enregistrée entre poses manuelles, sans étalonnage physique indépendant.
- Une correction de colonne d'heure est demandée à l'analyste, sans changement
  attendu des mesures. Relecture indépendante puis acceptation par la direction
  restent requises. **P2 n'est pas accepté par cette réception.** Aucun seuil
  modifié, entraînement, démarrage de V1 ou nouvelle séance demandée à ce stade.
- Pièces : `audit/chantiers/p2-mesure-2026-10-01/` ; transmission préparée dans
  `consignes/relecture-mesure-p2-2026-10-01.md`. L'orchestrateur n'a pas lu le
  fichier brut de la séance complète. Aucun envoi ou dépôt de données autorisé
  implicitement, aucune fusion, étiquette, publication ou modification de code.

**Complément de réception, 01/10 :** correction de la colonne d'heure reçue
et vérifiée par l'orchestrateur. Sur 72 lignes, seules les 66 heures de capture
renseignées changent ; les six cellules vides restent vides. Tous les autres
champs, les classes, les écarts et les statistiques sont identiques.
Les empreintes annoncées concordent ; les originaux sont conservés.
La réserve de présentation est levée, sans acceptation de P2 et sans lancement
de V1. Pièces : `audit/chantiers/p2-mesure-2026-10-01/correction/` ; dossier
de transmission à jour : `consignes/dossier-relecture-mesure-p2-2026-10-01-v02.md`.

**Réception de la relecture indépendante, 02/10 :** son rejeu confirme
31 paires / 62 rails. Les classes, 66 écarts signés, fraîcheurs et distributions
concordent avec les livrables corrigés. Son verdict reste « Correction
nécessaire » : il a examiné le CSV et la méthode initiaux et précise que
les pièces corrigées n'étaient pas jointes. Les autres réserves limitent
la portée de la mesure, sans demander une nouvelle séance.
Un complément ciblé du même relecteur sur les pièces déjà corrigées est
préparé dans `consignes/complement-relecture-p2-2026-10-02.md`. Son rapport
initial est conservé dans `audit/chantiers/p2-mesure-2026-10-01/relecture-independante/`.
P2 reste en attente d'acceptation par la direction ; aucun démarrage de V1.

## D-071 - P2 accepté ; démarrage de V1 autorisé

**2 octobre 2026, 07 h 40 (Europe/Paris), opérateur et direction.**
Accord explicite de l'opérateur : **« P2 accepté, go V1 »**, en réponse à la
proposition d'acceptation et au bloc V1 préparés au commit `2f2cc45`.

- **P2 accepté comme mesure d'information** : 31 coupes complètes, 62 rails.
  Latéral absolu médiane/p90/max : 1,45 / 3,84 / 6,05 mm ; vertical :
  1,39 / 4,77 / 8,15 mm. Les limites de D-070 et du rapport indépendant
  restent conservées : déclarations humaines, choix de liste non établi,
  projet absent de l'export, absence d'acquittement serveur et d'étalonnage
  physique indépendant. Aucun seuil modifié ni nouvelle séance P2 demandée.
- La correction d'heure et l'avenant indépendant favorable sont les pièces
  retenues. Les rapports initiaux et le cahier signé restent intacts.
  Fiche d'acceptation : `consignes/acceptation-p2-2026-10-02.md`.
- **V1 autorisé**, conformément au bloc proposé : développement et
  vérification de la mesure par phase, sur la 4.8.6 stable
  `042aee649bc25b89c46a26def481f87f46d047ac`, sans accélération ni changement
  des décisions ou des commandes ESV. Branche retenue :
  `sol/49-v1-mesure-par-phase`, issue de cette base ; jamais `main`.
- Mission de référence à remettre au développeur :
  `consignes/mission-v1-2026-10-02.md`, avec avenants locaux joints.
  Lecture de banane-data autorisée, écriture interdite. Avant le premier
  commit V1 : environnement privé vérifié, relevé portes-j1 et verify sur
  4.8.6 non modifiée. La comparaison d'identité utilise ce relevé 4.8.6,
  sans remplacer la référence historique 4.8.0 de portes-j1.
- Le go ne vaut pas acceptation de V1. Son diff sera relu par l'orchestrateur
  et un relecteur indépendant ; les projets/parties et le nombre de lots
  terrain seront soumis avant les mesures. L'acceptation exige les portes du
  cahier, dont la couverture de 100 % des coupes d'un lot, plusieurs lots
  mesurés et zéro décision changée sur 633 coupes et huit jeux.
- Aucun chantier parallèle, inventaire ou apprentissage lancé. L'inventaire
  D-067 reste après acceptation de V1, avant V2. Aucun dépôt de données,
  paquet terrain, fusion, étiquette, publication ou envoi de branche
  autorisé par cette décision. L'orchestrateur remet la mission ; il n'écrit
  pas le code de l'extension et ne prétend pas avoir lancé la session externe.

## D-072 - Développement parallèle de chantiers indépendants

**Décision de l'opérateur du 2 octobre 2026, 08 h 09 (Europe/Paris).**
Le développement indépendant de V1, U1 et de la préparation U2 est autorisé,
avec copies isolées et fichiers réservés. Les portes de qualité, relectures,
acceptations et conditions terrain restent obligatoires. Aucun accord de
fusion ou de publication n’en découle. L’inventaire D-067 reste après
acceptation V1 ; aucun apprentissage anticipé.

Avenant faisant foi : `consignes/avenant-49-d072-parallele-2026-10-02.md`,
restitué exactement depuis l’annexe 1 de la mission U1 remise le 2 octobre.
Cette entrée consigne de nouveau une décision déjà prise, pas une nouvelle
décision de la direction. La copie locale retrouvée à la réception des
livraisons s’arrêtait à D-070 ; D-071 a été restituée textuellement depuis
sa mission, D-072 depuis son avenant. Les anciens objets commits locaux
ne sont pas prétendus retrouvés.

## D-073 - Présentation des mesures et préparation du test V1

**Décision de l'opérateur du 4 octobre 2026, 08 h 01 (Europe/Paris)** : « C'est OK ». Texte adopté, intact :
`consignes/avenant-D073-presentation-mesures-v1-2026-10-04.md`. Projet absent du fichier : déclaration séparée,
sans inventer `projectId` ; étapes qui se chevauchent : chronologie réelle conservée, aucun double compte ni zéro
fabriqué. Autorise la préparation locale du paquet de test V1 (candidat relu `baa548d`) ; ne relâche pas
`coverage.complete`, n'accepte pas V1 et n'autorise ni séance ESV, ni publication, ni écriture dans banane-data.
Consignée ici par l'orchestrateur Claude Code le 4 octobre au soir (numéro vérifié sans collision).

## D-074 - Reprise complète par Claude Code ; ESV reconstruit indépendamment ; réécriture du code GPT

**Instruction de l'opérateur du 4 octobre 2026** (`00_DEMARRAGE_CLAUDE_CODE.md` de la passation révisée, consignée par
l'orchestrateur Claude Code le 4 octobre au soir ; cette entrée consigne une instruction reçue, pas une décision
nouvelle de l'orchestrateur).

- Claude Code reprend le pilotage après l'intérim GPT. L'opérateur a demandé l'arrêt des relances aux développeurs GPT ;
  aucun nouveau retour n'est envoyé au précédent développeur ESV.
- Les missions indépendantes sont lancées en parallèle (D-072 et instruction actuelle), sans nouveau go de principe.
- ESV est reconstruit localement à partir des seuls originaux récupérés le 4 octobre, avec une conception
  indépendante ; le précédent prototype est exclu. Le banc reste privé, hors des dépôts Ariane.
- Le code modifié ou apporté par les sessions GPT (tout ce qui suit `042aee6`) est à réécrire pour une architecture
  claire et efficace, sans changer le moteur épinglé ni les décisions ; les réécritures sont des candidats, relus
  indépendamment, non acceptés d'office.
- Étude approfondie d'ESV et d'Ariane (fonctions, efficacité opérateur, captures, géométrie, moteur, super cerveau,
  apprentissage, exports, fiabilité) et feuille de route argumentée (4.9 / expériences / gains mesurés ou espérés).
- Restent réservés à l'opérateur : périmètre, critères d'acceptation, fichiers gelés, activation d'un nouveau comportement,
  nouvelle séance terrain, publication. Les correctifs V1 proposés ne sont pas adoptés. Aucune fusion, étiquette,
  publication, envoi de branche ou écriture dans banane-data sans accord explicite.
- Pilotage : `PILOTAGE_REPRISE.md` (état, propriétaires de fichiers, statuts, preuves).

## D-075 - Envoi des branches de travail sur GitHub autorisé

**Réponse de l'opérateur du 4 octobre 2026 au soir : « Oui »**, à la question de l'orchestrateur Claude Code : envoyer sur
GitHub les branches de travail `claude/…` (pilotage puis équipes, au fur et à mesure), jamais `main`, sans fusion.
But : un point de sauvegarde durable hors du conteneur temporaire (recommandation des trois audits).
Portée : envoi de branches de travail seulement. Ni fusion, ni étiquette, ni publication, ni paquet terrain, ni
écriture dans banane-data ; une branche envoyée n'est pas une branche acceptée. Verify à zéro échec avant chaque
commit envoyé.

## D-076 - Plan de la suite validé par l'opérateur ; lecture directe du code ESV demandée

**Réponse de l'opérateur du 5 octobre 2026** : « Très bien je valide ton plan », à la recommandation de l'orchestrateur Claude
Code : (1) terminer V1 proprement, car la mesure fiable conditionne tout ; (2) tenter en premier l'idée « lecture des
points » de l'étude de performance (une seule modification par version de test) ; (3) observer le signal de fin de
chargement avant de s'en servir. Rejetés : V4 comme levier de vitesse, raccourcissement aveugle des attentes.

Portée exacte : ordre de travail uniquement. L'idée de lecture touche l'option de pause du lecteur gelé : **la sortie
du gel reste une décision écrite distincte, non prise**. Aucun gain n'est acquis avant un essai terrain.

L'opérateur demande aussi que l'orchestrateur lise lui-même le code source d'ESV pour trouver ce qui améliorerait Ariane ou
simplifierait son usage interne, et joint un complément de collecte (navigation et validation réelles, 4 octobre).
Les résultats sont des propositions à décider, pas des changements. Rapport privé hors dépôt (code ESV).

## D-077 - Observateur passif autorisé en version de test ; ordre ; retour à une coupe ; « le reste » validé

**Réponse de l'opérateur du 5 octobre 2026** : « 1) oui j'autorise ; 2) ça marche 3) ça marche. Je valide le reste », aux trois
décisions posées par l'orchestrateur après sa lecture du code d'ESV (`missions/ANGLES_ESV_RAPPORT.md`, privé).

1. **Observateur passif autorisé**, en version de test, **sans aucune commande ajoutée** : écoute de l'écriture de
   validation d'ESV (statut HTTP et corps), lecture des pages de la liste des coupes de la partie, mesure des
   chargements de points par visite, événements internes pour l'identité. Ouvre le développement de ces lectures
   dans le périmètre de V1 ; il ne change aucune règle de pose.
2. **Ordre** : preuve d'écriture et liste des coupes avant V2.
3. **Retour à une coupe** : saut direct par l'événement interne d'ESV si l'essai du banc le confirme, sinon pas à pas.
4. **« Le reste » : interprété par l'orchestrateur comme l'acceptation de ses recommandations présentées à l'opérateur**, soit :
   correction du débordement du tiroir « Réglages de la collecte » à 200 % et du focus après Pause/Reprendre (patchs
   proposés par la mission F, à appliquer par G, propriétaire du panneau, après sa relecture) ; deux choix d'affichage
   proposés par G (pas de rapprochement de deux pages ESV par le seul numéro de partie après rechargement sans reprise
   du lot ; comptage des coupes 9033 et 9241 de la partie 19 dans le résumé, réversible).

**Non couvert par cette réponse, donc non autorisé** : sortie du gel du lecteur de points (option de pause), activation
en production d'un nouveau comportement, séance terrain, fusion, étiquette, publication, activation de
l'apprentissage, changement de seuil ou de porte, collecte ciblée supplémentaire. Chacun demande sa décision écrite.
Si l'opérateur entendait « le reste » plus largement, il le dira. Consignée par l'orchestrateur Claude Code.

## D-078 - Décisions du 6 octobre validées : V1 adopté pour test, U1 et U2 acceptés, lecteur hors gel (test), séance terrain, V4

**Réponse de l'opérateur du 6 octobre 2026** : « Je valide les décisions proposées, tu peux continuer le pilotage », aux cinq
décisions du message de synthèse (voir `FEUILLE_DE_ROUTE_49.md`), avec les recommandations de l'orchestrateur Claude Code :

1. **V1 : réécriture (`37dd5df`) et correction (3) segments et ERROR (`6b9ed26`) adoptées pour la prochaine version de test.**
   Critère « lot rouvert ou en ERROR » **signé** : seuls les intervalles fermés sont publiés, la vie complète d'un lot reste
   « non mesurée » tant que sa dernière fin n'est pas connue, une substitution de lot ne vaut jamais clôture. Patch d'export du
   panneau : **la mission G l'intègre** après sa propre relecture. **Correction (2) chronologie concurrente : non adoptée** ; le critère D-073
   « chronologie complète et expliquée » reste **à signer** par l'opérateur. V1 reste **non accepté** : il le sera après plusieurs lots
   terrain (couverture 100 %, décisions identiques au banc, attestation du projet).
2. **U1 et U2 acceptés** : panneau `3f8a79d` (G) et banc `4da97cd` (F), relus par des équipes indépendantes.
3. **Lecteur de points gelé** : l'appel de `vendor/lidar.js` avec son option de pause existante, fichier inchangé, est
   **hors du gel**, en version de test, avec A/A préalable, un seul changement par version, mêmes points qu'au banc. L'idée I1
   (lecture sans attendre une image d'ESV) est donc autorisée à l'essai, **pas** en production.
4. **Séance terrain de test autorisée** pour V1 adopté plus observateur passif (D-077), en journalisation seulement, aucune décision
   d'Ariane changée, sur une partie à réserver. Le paquet de test est préparé par l'orchestrateur ; l'opérateur lance la séance.
5. **V4** : abandonné comme levier de vitesse (0,3 % du cycle) ; gardé seulement pour la clarté « seul GCV1 commande », après V3.
   V5 : attend la mesure de V3 ; en 4.9 seulement les diagnostics sans réécriture d'état (I4).

**Non couvert, donc non autorisé** : fusion, étiquette, publication, activation en production d'un nouveau comportement,
activation de l'apprentissage, changement de seuil, de porte ou de critère du cahier, collecte ciblée supplémentaire, adoption de
la correction (2), signature du critère D-073. Propriété du manifeste pour l'observateur : mission A (entrée `content_scripts` et version
seulement). Consignée par l'orchestrateur Claude Code.

## D-079 - Séance terrain test 2 (partie 7) : résultats ; D-073 signé ; exports allégés ; données de la partie 7 pour l'ESV local

**Réponse de l'opérateur du 7 octobre 2026** : « je valide tout », aux propositions de l'orchestrateur Claude Code.

1. **Critère D-073 « chronologie complète et expliquée » : signé.** Pour chaque coupe, chronologie réelle avec les chevauchements,
   aucun temps compté deux fois, durée non calculable = « non mesuré » (jamais zéro), aucune commande ESV ajoutée pour séquentialiser,
   chaque seconde attribuée à une étape ou marquée « non expliquée ». La correction (2) de V1 (branche `claude/49-v1-corrections-proposees`,
   `86dc727`) devient **adoptable après relecture indépendante** ; elle n'est pas encore adoptée. V1 reste non accepté (plusieurs lots,
   couverture 100 %, décisions identiques au banc, attestation).
2. **Exports allégés (V2) : lancement autorisé.** Étape A (une seule copie des nuages, événements et diagnostic une fois, sans perte)
   et « Sauvegarder tout » en un clic (un zip). Mode complet : intensité et classe conservées ; mode léger : retirées. Le mode léger
   avec arrondi des points reste conditionné à un rejeu comparé complet/léger. Étude : mesures privées hors dépôt.
3. **Données de la partie 7 pour l'ESV local : mises de côté (décision de l'opérateur du 7 octobre).** L'extension Claude ne convient pas (elle ne doit
   pas lire le jeton de connexion, et naviguer dans ESV n'est pas une lecture pure). Méthode retenue pour plus tard : HAR enregistré par l'opérateur
   dans Chrome sur les coupes laissées de côté, nettoyé des échanges `login.microsoftonline.com` avant envoi (le HAR « nettoyé » de Chrome garde
   les jetons dans le corps de ces réponses ; l'original reçu a été supprimé, copie propre privée sans jeton). Reprise seulement sur besoin précis.
4. **Séance terrain test 2, partie 7 d’un projet neuf (identifiant de projet ESV tenu hors dépôt), poste perso, Chrome 154, 4.9.0.2** : 156 coupes invalides visées,
   121 validées, 35 mises de côté (écartement hors contrat, placements concurrents) ; observateur présent et sans perte ; 120 écritures de
   validation observées avec statut 204 (aucun échec, aucune nouvelle tentative), la 121e validée en place sans écriture dans l'export ;
   V1 cohérent (0 perdue, 0 en attente) ; cycle médian 7,9 s (indicatif : lecture de l'extension à 09:35 pendant les premières minutes, sans effet visible).
   Le lot suivant (partie 10) est lancé sans l'extension. Un script chargé dynamiquement (chemin aléatoire) est vu sur la page ; nature non établie, contenu non lu.
   Aucun merge, tag, publication, activation de production ou d'apprentissage, aucun changement de seuil ou de porte.
- Note du 15 octobre 2026 (D-115) : inexact sur un point, le mode allégé conserve l'intensité des points (D-091).

## D-080 - Paquet de test 4.9.0.3 prêt pour la séance terrain (12 octobre 2026) : enregistrement de l'orchestrateur

Enregistrement, pas une décision nouvelle de l'opérateur. Rien d'autorisé au-delà de D-078 et D-079 : aucun merge, tag, publication, activation de production
ou d'apprentissage, aucun changement de seuil, de porte ou de critère.

1. **Contenu** (branche `claude/49-test-3`, tête `3cbf304`, poussée) : V2 (exports allégés, zip unique, bouton « Vider le cache des exports »,
   vidage automatique **désactivé par défaut**), grâce de 5 s de l'observateur (dernière écriture rangée), V1 correction (2) (critère D-073 signé),
   corrections du tour 1 de relecture (vidage permis après une fin naturelle, compteurs de vidage exacts, grâce gardée au redémarrage du service worker,
   temps entre cycles publié par l'outil, identifiant de projet ESV retiré de la consigne).
2. **Paquet** : `ariane-4.9.0-test.3.zip`, version 4.9.0.3, 1 245 159 octets, SHA-256 `3612bd38…2fabba`.
   verify : 1296 essais, 1294 réussis, 0 échec, 2 sautés (mode partiel), géométrie inchangée, moteur conforme à la baseline V4.6.0.
3. **Relecture indépendante** : cinq angles, contre-vérification des constats, 16 constats corrigés ou tranchés au tour 1, tous résolus à la revérification
   (rapport privé hors dépôt). Deux observations restantes, sans perte de capture : une écriture tardive d'une autre coupe, rangée pendant la grâce,
   reste rattachée à la dernière visite dans l'outil d'analyse ; un lot en ERROR garde le bouton « Vider » grisé (côté sûr).
4. **Mesure V1 rejouée** sur le lot réel de la partie 10 : identique à la milliseconde (258 cycles, 61,0 s non expliquées sur 1 997,4 s, soit 3,05 %).
   Nouveau : le temps entre deux cycles est publié à part (262 transitions, 199,0 s, dont 112,4 s sans étape) ; l'enregistreur n'est pas modifié.
5. **Non vérifié** : vrai ESV et vrai serveur, Edge, lot Orbite complet jusqu'à sa fin, mémoire sur un export de 400 Mo et plus.
6. **Question ouverte pour l'opérateur** : activer le vidage automatique par défaut ? Recommandation : non, pour le premier test terrain.
   Test A/A (même version sur deux parties neuves) : quand l'opérateur le souhaite.

## D-081 - Relecture proportionnée au risque (12 octobre 2026)

**Réponse de l'opérateur du 12 octobre 2026** : « Oui go », à la proposition de l'orchestrateur Claude Code (même jour), après la question « Il y a réellement besoin autant de relecture à chaque fois ? ».

Constat : pour le test 3 (4.9.0.3) cinq relectures indépendantes ont trouvé cinq points à corriger, mais n'ont pas vu le blocage du vidage du cache rencontré par l'opérateur sur le terrain (lot fini sur un dernier cut différé) ; pour le test 4 (4.9.0.4), trois relectures ont trouvé une perte de données possible (course) et des valeurs de séance dans des essais. Elles ont aussi coûté plusieurs heures et deux arrêts sur limite d'utilisation.

Règle à partir de maintenant :

| Type de changement | Contrôle |
|---|---|
| Ce qui efface ou peut perdre des données (vidage, export, enregistrement) | une relecture indépendante ciblée, parfois deux |
| Mesure, observateur | une relecture ciblée |
| Texte, consigne, affichage | essais et relecture de l'orchestrateur, sans équipe |
| Tout | essais complets à zéro échec, puis séance terrain de l'opérateur |

Rien ne change à la règle « zéro donnée perdue », ni aux portes, seuils et critères du cahier. L'audit d'Astra du diff avant toute version stable (cahier § 7) reste exigé : cette règle ne concerne que les relectures de développement.

## D-082 - Séance terrain test 3 (12 octobre) : résultats ; défaut du vidage ; paquet 4.9.0.4 : enregistrement de l'orchestrateur

Enregistrement, pas une décision nouvelle de l'opérateur. Rien d'autorisé au-delà de D-078, D-079 et D-081 : aucun merge, tag, publication,
activation de production ou d'apprentissage, aucun changement de seuil, de porte ou de critère. L'identifiant du projet et les valeurs
de la séance restent hors dépôt.

1. **Séance du 12 octobre, 4.9.0.3, poste pro, Chrome, extension Claude désactivée, partie 3 d'un projet neuf.** Lot 1 : 192 coupes visées,
   174 validées, 18 reportées, fin de partie. Lot 2 (reprise des 18) : 9 validées, 8 reportées de nouveau, 1 interrompue, fin sur dernier cut
   différé. Total : 183 coupes validées sur 192.
2. **Observateur et exports.** Écritures d'ESV : 375 sur 375 acceptées (statut 204), aucune perdue ; les 174 validations du lot 1 sont toutes
   relevées, dont la dernière, arrivée pendant la grâce de 5 s (c'était le défaut du test 2). Un seul zip par export, chaque nuage une seule fois
   (192 puis 210), aucun nuage manquant, zips intacts. Mesure V1 : 3,0 % de temps non expliqué sur le lot 1 (3,05 % sur le lot de la partie 10).
   Cycle médian 8,3 s (lot 1) : indicatif, pas comparable sans A/A. Qualité des poses (C1 à C4) : non analysée.
3. **Défaut trouvé par l'opérateur : « Vidage impossible : une capture est en cours (STALE) »** après un lot terminé sur son dernier cut différé (la
   capture « avant » de ce cut reste ouverte). Cause : `src/export-cache.js`, règle de refus trop large. Aucune perte (refus côté sûr), mais le vidage
   manuel était inutilisable après ce type de fin de lot, qui est courant. Les cinq relectures du test 3 ne l'avaient pas vu.
4. **Correction : paquet 4.9.0.4** (« 4.9.0 test 4 », branche `claude/49-test-4`, tête `0fcc4f6`, poussée). Après un lot fini pour de bon, une capture
   ouverte ne bloque plus le vidage ; son nuage et ce qui s'y rapporte sont gardés et repartent au prochain export. Refus inchangés : lot arrêté à
   la main avec capture ouverte, lot en cours, en pause ou en erreur, action en cours, Écho, grâce de 5 s. Une course trouvée à la relecture (nuage
   supprimé alors que sa visite reste) est corrigée et revérifiée. verify : 1352 essais, 1350 réussis, 0 échec, 2 sautés (mode partiel). Paquet :
   `ariane-4.9.0-test.4.zip`, 1 258 402 octets, SHA-256 `ddf94276…be8dd`, sans tests ni identifiant de projet. Non vérifié : vrai ESV, Edge, bouton
   « Recharger » du navigateur, lot Orbite complet dans le vrai ESV.
5. **Points ouverts.** (a) Données héritées d'ESV dans l'ancien dépôt (`tests/corpus/` depuis le 15 septembre, `datasets/automatic/` et `audit/native-offline-*`
   dans les paquets) : nature réelle ou fabriquée non vérifiée, en tension avec la règle « aucune donnée d'ESV dans les dépôts » ; à trancher par
   L'opérateur. (b) L'historique de la branche `claude/49-test-4` contient, dans un commit intermédiaire d'essais, des valeurs de la séance (numéro de coupe,
   total, heure de fin de lot), retirées à la tête ; pas d'identifiant de projet. (c) Vidage automatique par défaut : toujours désactivé, décision à
   prendre. (d) Test A/A et V3 : pas commencés.

## D-083 - Consommation de tokens : mode économe (12 octobre 2026)

**Instruction de l'opérateur du 12 octobre 2026** : « Je veux que mes tokens soient utilisés intelligemment, de sorte à ne pas niquer ma consommation
avec tes multi et revérification avec 30 agents à la fois. » Cette entrée consigne cette instruction ; les règles d'application sont celles de
l'orchestrateur Claude Code, qui les applique dès maintenant.

Mesure faite le même jour sur la transcription de la session (estimation, prix des modèles non connus) : environ 59 % du coût vient des
missions d'étude du début (23 agents), 17 % du test 3 (19 agents lancés), 14 % du fil principal, 8 % du test 4. Cause principale : chaque appel
d'outil d'un agent relit tout son contexte (900 M de tokens relus pour 0,5 M produits) ; viennent ensuite les enchaînements
intégrer-relire-vérifier-corriger-revérifier et les arrêts sur limite d'utilisation (21 agents échoués).

Règles :
1. **Analyse d'un export de séance : faite par l'orchestrateur avec les outils du dépôt (`analyse-locale.cjs`, `perf-lot.cjs`), sans agent.**
2. **Chantier de code : un agent d'implémentation. Une relecture indépendante ciblée seulement si le code efface ou peut perdre des données (D-081).**
3. **Au plus 4 agents par chantier, environ 25 appels d'outil par agent (écrit dans le prompt), jamais de relecture en cascade, un seul contrôle complet
   (`verify`) par version.**
4. **Avant tout chantier de plus de 2 agents : estimation du coût donnée à l'opérateur, et accord de l'opérateur.**
5. Lecture par extraits (`grep`, `sed`) plutôt que de fichiers entiers ; rapports courts.
6. Choix du modèle par tâche (proposé à l'opérateur, pas encore décidé) : le plus fort pour la relecture et la correction qui touchent aux données, un modèle
   plus léger pour le mécanique (texte, rapport, relevé, paquet).

## D-084 - Limites d'écartement 1420 à 1470 mm ; C4 à faire évoluer (12 octobre 2026)

**Instruction de l'opérateur du 12 octobre 2026**, consignée par l'orchestrateur Claude Code :
1. « Mise à jour des limites d'écartement : **1420 à 1470** » (elles étaient [1405, 1470]).
2. **C4 doit évoluer** : « on ne pourra pas toujours attendre la correction humaine » ; l'opérateur estime que les coupes posées par Ariane sont exactes à environ 97 %.

État au moment de l'enregistrement (lu dans le dépôt, **rien n'est modifié dans le code**) :
- La borne basse 1405 est dans `src/gauge.js` (`lowMm`), dans l'outil de rapport d'acceptation (classe `LOW_INVALID`) et dans les textes signés (cahier, passations,
  `PROJECT_STATE.md`) ; ces textes ne sont pas réécrits, cette entrée fait foi à partir d'aujourd'hui. `src/lot-decision.js` a déjà une garde de première passe
  `lowGaugeGuardMm: 1420`. Passer la borne à 1420 change des décisions pour les paires comprises entre 1405 et 1420 mm : l'effet doit être mesuré par un rejeu du banc
  (633 cuts, 8 jeux) avant adoption, et les critères « décisions identiques » des chantiers V1, V2, V4, U1 à U3 se lisent désormais contre la nouvelle borne.
- C4 actuel (cahier § 5.1) : au moins 100 posés jugés par une relecture humaine, au moins 80 % des posés jugés, au plus 2 faux pour 100 jugés. Références du cahier : 4.8.0 =
  1 faux sur 353 (0,28 %), partie 25 = 2 faux sur 62 (3,2 %, soit 96,8 % exactes). Un taux de 3 % dépasserait le seuil actuel de 2 pour 100.
- Options pour faire évoluer C4 (à choisir par l'opérateur, rien n'est décidé) : (a) relecture humaine d'un échantillon tiré au hasard (30 à 40 coupes par partie) au lieu de 100 et plus,
  avec cumul sur plusieurs parties (D-061) ; (b) pour les chantiers qui changent la capture (V3), comparaison appariée de deux versions sur les mêmes coupes, « zéro écart non
  expliqué », sans relecture humaine (cahier § 5.2, niveau 3) ; (c) étude d'un indicateur sans humain : reprise ultérieure d'une pose par l'opérateur, vue par l'observateur passif ;
  (d) score de justesse hors ligne, sans activation (feuille de route, idée D I-3).
- Aucun changement de seuil, de porte ou de critère n'est appliqué tant que l'opérateur n'a pas choisi.

## D-085 - Borne 1420 mm mesurée puis adoptée ; C4 retiré des portes de la 4.9 ; C4 à retravailler pour la 5.0 (12 octobre 2026)

**Réponses de l'opérateur du 12 octobre 2026** à l'orchestrateur Claude Code (suite de D-084) : sur les paires entre 1405 et 1420 mm, « il y en a quasiment pas » ;
(1) « Oui » : mesurer l'effet de la borne 1420, puis l'adopter ; (2) tout ce que prévoit le cahier de la 4.9 « n'aura pas de grandes influences sur le placement
du champignon par le super cerveau d'Ariane » : **C4 est retiré des portes de la 4.9**, exclusivement pour la 4.9 ; (3) **C4 sera retravaillé entièrement** : l'opérateur a des orientations
différentes de ce qui était prévu pour la 5.0.

Effet : la porte « C1 et C4 non dégradés » du cahier (§ 7) devient « **C1 non dégradé** ». Les autres portes, C3 = 0 et zéro capture perdue compris, sont inchangées. C4 reste
calculé à titre d'information quand une relecture existe ; il ne bloque plus rien en 4.9.

Mesure de la borne 1420 (orchestrateur, sans agent) :
- Lots du 12 octobre (210 coupes, parties neuves) : 0 paire appliquée entre 1405 et 1420 mm (appliquées de 1426,2 à 1465,4 mm) ; les 6 refus d'écartement sont tous sous 1350 mm.
  **Aucune décision ne change sur ces lots.**
- Rapports historiques du dépôt : 1 cas dans la zone, partie 34 coupe 1834, appliquée à 1411,2 mm et jugée FAUSSE (26,5 mm).
- Essais synthétiques : les paires fausses du moteur (poses ESV décalées de 150 à 250 mm) sont à 1415 à 1418 mm ; la nouvelle borne les abstient en amont.
- **Non mesuré** : rejeu du banc de 633 coupes (corpus natif privé absent ici, `verify` en mode partiel).

Réalisé : branche `claude/49-ecartement-1420` (tête `4aa5167`, poussée, base `claude/49-test-4`, non fusionnée) : `src/gauge.js` (`lowMm` 1420), essais de frontière mis à jour, deux essais de fixture
recalés (choix par la voie à 140 mm au lieu de 150 ; instantané sous 1405 pour le chemin KI-053), `verify` 1354 essais, 1352 réussis, 0 échec, 2 sautés. Pas de paquet : la borne partira dans la prochaine
version de test. Les textes signés ne sont pas réécrits.

## D-086 - Sessions courtes par chantier, routage des modèles, compaction ; coupes difficiles et apprentissage maintenus en 4.9 (12 octobre 2026)

**Réponses de l'opérateur du 12 octobre 2026** au point d'étape de l'orchestrateur Claude Code :
1. **Non** : les coupes difficiles (retour à une coupe, 398/402, B1, B2, B3), l'apprentissage et V5 **ne sont pas déplacés hors de la 4.9** (D-066, D-068 maintenus).
2. **Oui, très d'accord** pour une session courte par chantier avec fiche de reprise ; et « pour chaque tâche tu saches évaluer quel modèle Claude utiliser avec le niveau d'effort adéquat,
   auto-compact lorsque nécessaire ou opportun ». Règles écrites dans `PILOTAGE_SESSIONS.md` ; première fiche : `fiches/FICHE_AA_V3.md`.
3. **On enchaîne** : version installée par l'opérateur, puis test A/A (la même version sur deux lots comparables), puis V3.

Limites dites à l'opérateur : l'orchestrateur règle le modèle et l'effort de ses agents ; le modèle et l'effort de la conversation, `/compact` et `/clear` restent des commandes de l'opérateur, l'orchestrateur
signale les points de compaction recommandés. Le routage est une recommandation, à corriger avec les coûts mesurés par chantier. Rien d'autre ne change : portes, seuils et critères (D-085 compris).

## D-087 - A/A calculé sur les exports reçus ; V3 : expérience I1 tirée cut par cut (4.9.0.6) ; dérive mesurée, V5 déclenchable (13 octobre 2026)

**Instructions de l'opérateur du 12 et 13 octobre 2026** : « Tu peux lancer la suite des chantiers notamment sur celui du gain de temps » ; « Tu as eu assez d'exports pour le faire » ;
« Ok après la 4906 continue les chantiers ». Consignées par l'orchestrateur Claude Code, sans agent.

1. **A/A (cahier § 4.2, M3) calculé sur les exports reçus**, au lieu de deux lots neufs : cinq lots d'au moins 40 cuts en 4.9.0.2, 4.9.0.3 et 4.9.0.4 (capture, analyse et décision
   inchangées depuis le 29/09), cycle V1 (navigation → cut suivant observé, ≤ 60 s, la définition des portes). Scripts privés, résultats :
   - **Entre parties** (lots d'au moins 150 cuts) : cycles médians de 7,16 à 8,30 s. Comparer deux versions sur deux parties différentes est inutilisable.
   - **Blocs alternés simulés (M1)**, blocs de 10 à 30 cuts : écart P95 de 12,5 à 18,7 %.
   - **Tirage fixe cut par cut** (règle de la 4.9.0.6) : écarts réalisés de 0,4 à 1,6 % ; P95 sur 500 autres tirages de 4 à 7 % (lots d'au moins 150 cuts). **T3 proposé : 7 %** sur le
     cycle médian. **C1** (part posée) entre deux moitiés tirées : P95 de 8 à 13 points ; tolérance proposée **8 points** sur un lot d'au moins 300 cuts.
   - **Dérive dans un lot** : du 1er au 3e tiers, +30 % et +38 % sur le cycle des deux plus longs lots, toute dans le service worker (analyse, décision, pose, validation). Voir 4.
2. **Méthode de comparaison proposée** (change la décision M1 du 30/09, cahier § 2.4, **à valider par l'opérateur**) : les deux modes sont comparés **dans un même lot**, chaque cut tiré une fois
   pour toutes d'après son numéro. Bruit deux à trois fois plus faible que les blocs alternés, aucun changement d'extension entre blocs, ni partie, ni heure, ni dérive dans l'écart.
   « Une seule modification par version » est tenu : la moitié « référence » lit exactement comme la 4.9.0.5.
3. **V3, expérience I1** (D-078 : option de pause existante de `vendor/lidar.js`, fichier inchangé, version de test seulement) : version **4.9.0.6** « 4.9.0 test 6 » = 4.9.0.5 + I1 tirée cut par cut
   (`pilote.lectureI1 = 'tirage'`). Mêmes points lus quelle que soit la pause (essai sur le banc de 500 000 points). Mode consigné par cut dans le journal. Outil de mesure :
   `tools/perf-v3.cjs` (deux modes d'un même lot : cycle, C1, étapes de la capture par rail, intervalle à 95 %). Sur la partie 5 (sans I1), l'outil rend 1,9 % d'écart, dans le bruit.
   Décomposition de la capture (8 lots) : par rail, sélection 0,30 s, stabilité 0,83 s (à 67 % exactement le délai de 800 ms), lecture 0,95 s ; I1 vise la lecture (labo 0,90 → 0,29 s).
4. **V5** : cause probable lue dans le code, `save()` réécrit tout l'état à chaque événement (environ 30 par cut) et l'état garde tous les enregistrements depuis le dernier vidage
   (2 Mo et 30 ms de copie par sauvegarde avec 432 enregistrements, contre 0,4 Mo et 7 ms au départ). Fiche : `fiches/FICHE_V5.md`. **Seuil de dérive proposé : +10 % du 1er au 3e tiers
   d'un lot d'au moins 150 cuts** (cahier § 11 n° 15) ; mesuré +30 et +38 % : V5 serait déclenché. Décision de l'opérateur.

Réalisé : branche `claude/49-test-6` (base `claude/49-test-5`, tête `81e6e6f`, poussée, non fusionnée), `verify` 1372 essais, 1370 réussis, 0 échec, 2 sautés (corpus natif privé absent) ;
paquet `ariane-4.9.0-test.6.zip` (SHA-256 `91b4240627bf3b1456cf54b5aded5a6d9943e04b16be39c54c443a4b238ca7b2`, 1 269 166 octets, sans `tests/`) ; non essayé dans Chromium ni sur le vrai ESV ; consigne
`consignes/seance-terrain-test-6-2026-10-13.md` (un lot d'au moins 300 cuts, partie neuve). **Non autorisé** : fusion, étiquette, publication, production ; I1 hors version de test ; tout seuil
ou porte du cahier (T3, tolérance C1, méthode et seuil V5 restent des propositions jusqu'à la réponse de l'opérateur).

## D-088 - V3 « mode rapide » : trois attentes de prudence retirées sur un cut sur deux (4.9.0.7), prouvé au banc ESV local (13 octobre 2026)

**Instruction de l'opérateur du 13 octobre 2026** : « J'ai l'impression qu'on rame vraiment sur cette mission du gain de temps […] tu dois innover, réfléchir à des solutions que
personne n'aurait pensé, exploiter le code au mieux, trouver des failles (pour ça qu'on a fait un ESV local), cherche […] sans relâche, cette mission ne doit pas être un échec. »
Consignée par l'orchestrateur Claude Code ; travail fait sans autre agent qu'une relecture indépendante du diff (D-081 : le code touche la pose).

1. **Où part le temps** (lot du 12 octobre, 181 cuts posés, cycle médian 8,49 s) : capture 4,83 s (par rail : sélection 0,29 s, stabilité 0,85 s, lecture 1,05 à 1,11 s),
   analyse 1,25 s, décision 0,18 s, pose 1,35 s (dont 0,65 s de recentrages), validation 1,04 s. Les attentes de prudence (sélection, 800 ms de stabilité, recentrages de la pose)
   font environ 2,5 s par cut ; le service worker (analyse, pose, validation hors commandes ESV) environ 3 s, en dérive (V5).
2. **Trois failles d'ESV exploitables, lues dans son code et prouvées au banc ESV local** (code d'origine d'ESV et de Potree, essai `x_turbo`) :
   - **Pose sans recentrage (P1)** : le clic sur le canevas pose le rail du côté COURANT au point où le rayon de la caméra coupe le plan de coupe (5 × 7 m, les deux rails dedans) ;
     ESV ne vérifie pas que ce point est dans la vue. Le bouton de rail change le côté tout de suite, la caméra ne suit qu'à l'image suivante. Un clic calculé avec la caméra active,
     dans la même tâche, pose donc le rail visé même hors de la vue : 5 poses sur 5 sous 0,6 mm, 1 à 4 ms chacune ; l'écriture de validation porte exactement ces positions.
   - **Sélection à l'image (I2)** : le rail demandé est dans la vue dès l'image qui suit le clic (6 sur 6), au lieu de trois sondages immobiles à 80 ms.
   - **Signal de fin de chargement (I3)** : « aucun chargement en cours et mêmes nœuds sur deux images de suite » donne les mêmes nœuds qu'après 800 ms dans 32 vues sur 32 ;
     il ne conclut jamais quand un bloc d'ESV reste pendu (4 sur 4) : la règle des 800 ms reste le repli.
3. **Version de test 4.9.0.7** « 4.9.0 test 7 » = 4.9.0.6 + I2, I3, P1, sur le **même tirage cut par cut** (`pilote.modeRapide = 'tirage'`) : un cut « rapide » a les quatre pièces
   (I1 compris), un cut « référence » fait tout comme la 4.9.0.5. Chaque pièce se coupe seule (`pilote.rapide`). Gardes : côté d'ESV relu sur la classe de son bouton avant le clic,
   l'autre rail ne doit pas bouger (sinon arrêt, état à réconcilier), pose à 1 mm sinon recentrage comme avant ; lecture au signal contrôlée (rien ne change pendant la lecture,
   sinon relecture à la règle des 800 ms). **Le mode rapide groupe trois changements dans un bras** : écart à la règle « une modification par version » du cahier, proposé parce que
   le tirage cut par cut mesure le tout dans un seul lot et que chaque pièce reste isolable par réglage. **À valider par l'opérateur.**
4. **Preuve de bout en bout au banc** (essai `x_ariane` : le vrai code de page d'Ariane injecté dans le vrai ESV, cache de Potree vidé avant chaque coupe, latence simulée 40 et
   120 ms par bloc, une session par mode, mêmes coupes) : **points lus identiques 12 visites sur 12** ; capture médiane 2,96 s contre 5,45 s (120 ms) et 2,25 s contre 4,66 s (40 ms) ;
   pose 7 ms contre 655 ms ; écart des poses rapides au plus 0,64 mm. Gain au banc : environ 3 s par cut. **Non mesuré sur le vrai ESV** (carte graphique, réseau, Edge).
5. **Relecture indépendante** (un agent, lecture seule, confrontée au code d'ESV et de Potree) : rien de bloquant. Appliqué : le signal exige aussi la même caméra et la même
   découpe sur ses deux images (Potree choisit les nœuds avec celles de l'image précédente) ; une lecture de la scène qui échoue est réessayée à l'image suivante. Banc après
   correction : mêmes empreintes de points 6 visites sur 6, lecture au signal sur les deux vues.
6. **Suite proposée** : V5 (stockage incrémental, dérive du service worker) en 4.9.0.8 après la mesure de la 4.9.0.7 ; puis, selon ce que la 4.9.0.7 laissera dans
   l'attente de chargement, préchargement des nœuds du cut suivant (I6, idée nouvelle, non essayée).

Réalisé : branche `claude/49-test-7` (base `claude/49-test-6`, tête `adfcd8d`, poussée, non fusionnée), `verify` 1391 essais, 1389 réussis, 0 échec, 2 sautés (corpus natif privé absent) ;
paquet `ariane-4.9.0-test.7.zip` (SHA-256 `f2d01aef4d4eb65d0a9f0d7a2931d975ec2d2fef7a7a65bcb6397b1cab26876a`, 1 276 335 octets, sans `tests/`) ; consigne
`consignes/seance-terrain-test-7-2026-10-13.md` (un lot d'au moins 300 cuts, partie neuve ; la test 7 contient la test 6, qui n'a pas été essayée sur le terrain). Essais du banc privés
(`missions/B_ESV/banc/essais/x_turbo.cjs`, `x_ariane.cjs`, hors dépôt). **Non autorisé** : fusion, étiquette, publication, production ; mode rapide hors version de test ; tout seuil ou porte du
cahier (le regroupement de trois changements dans un bras reste une proposition jusqu'à la réponse de l'opérateur).

## D-089 - V5 : sauvegarde de l'état à taille constante (4.9.0.8) ; inventaire du poids des exports (13 octobre 2026)

**Instruction de l'opérateur du 13 octobre 2026** : « Constat confirmé sur terrain, quand on ne pouvait pas vider le cache et qu'Ariane conservait l'historique des précédents lots, au bout
de quelques lots, Ariane devenait affreusement long à poser. […] quel que soit le poids des données, elles ne devraient pas ralentir la pose. Deuxièmement, […] poursuivre le
développement des json contenus dans le ZIP, trouver des pistes d'allègement sans pour autant perdre en qualité et précision des données capturées. » Consignée par l'orchestrateur.

1. **Cause mesurée dans un vrai Chromium** (extension de mesure, privée) : `chrome.storage.local.set` coûte environ **50 ms par Mo** (0,14 Mo : 4,5 ms ; 1,1 Mo : 57 ms ; 2,1 Mo : 133 ms ;
   4 Mo : 220 ms ; 7,9 Mo : 470 ms ; 2 Ko : 0,6 ms). Le moteur réécrivait **tout** son état à chaque événement (une vingtaine par cut), **visites de tous les lots comprises** :
   `s.records` n'était jamais réduit, **même après « Vider le cache des exports »** (le vidage ne touche que IndexedDB ; `background.js` le disait : « l'état du moteur, lui, garde tout »).
   Export du 12 octobre : 235 visites = 1,6 Mo (environ 7 Ko chacune) ; quelques lots = plusieurs Mo, donc plusieurs secondes de sauvegarde par cut. Le constat de l'opérateur est expliqué.
2. **Version de test 4.9.0.8** « 4.9.0 test 8 » = 4.9.0.7 + V5 :
   - une visite ou capture abandonnée dont l'écriture IndexedDB est **confirmée** n'est sauvegardée que par son identifiant, à sa place ; toute autre entrée reste recopiée (rien ne repose
     sur une écriture non sûre) ;
   - au démarrage, visites relues dans IndexedDB ; une visite absente a été vidée après export : retirée et comptée. **Ancien format** : les visites absentes d'IndexedDB (déjà vidées)
     sont **archivées une fois** hors de l'état (`banane3VisitesHorsCache`), rien n'est effacé ; sans archive possible, elles restent comme avant ;
   - les événements d'information (étapes de la page, diagnostics du pont), déjà dans IndexedDB, ne réécrivent plus l'état.
   - `records` et `incomplete` restent écrits vides : une version antérieure (retour arrière) relit l'état sans planter ; ses ajouts sont repris à la remise à jour.
   **Moteur ré-épinglé** (`audit/v4.6.0-engine-baseline.json`, périmètre déclaré) : `src/engine.js` change ; géométrie, GCV1 et lecteur LiDAR inchangés. **À valider par l'opérateur.**
   **Relecture indépendante** (un agent, lecture seule) : rien de bloquant en marche normale ; deux pertes possibles sur panne d'IndexedDB (identifiants effacés si la base est
   illisible au démarrage ; modification perdue si une réécriture échoue), **corrigées avec essais**. **Vrai Chromium, vraie extension** : chrome.storage rend les objets clés triées
   (défaut trouvé et corrigé) ; ancien état de 600 visites (4,3 Mo, 104 ms par sauvegarde) migré en 4,6 Ko et **0,97 ms par sauvegarde** ; 200 visites vidées archivées, 400 relues.
3. **Inventaire du poids des exports** (export du 12 octobre, 219 Mo bruts, 54 Mo compressés) : le corpus LiDAR fait 88 % du ZIP. Dans un nuage : les nœuds 52 %, dont 85 % de **sondes
   de diagnostic** (« for diagnostics only ») surtout sur des nœuds sans point retenu (6 nœuds sur 30 ont des points) ; les points 27 %, écrits avec 17 chiffres alors que la source
   (Float32 de Potree) n'a qu'une précision de 61 µm ou plus à ces distances. Chiffré sur un vrai segment (11,3 Mo compressés) : sondes des nœuds sans point retirées → 7,0 Mo ;
   + textes répétés et doublons exacts factorisés, visibilité en 0/1 → 7,0 Mo ; + points arrondis au micromètre (écart max 0,5 µm, sous le pas Float32 : rien de mesuré n'est perdu)
   → **5,7 Mo (−49 %)** ; toutes les sondes retirées → 4,5 Mo (−60 %). **Propositions, non appliquées : décision de l'opérateur** (les sondes sont des diagnostics du lecteur ; le lecteur
   `vendor/lidar.js` reste gelé : l'allègement se ferait à l'export, ou à la réception dans le service worker).

Réalisé : branche `claude/49-test-8` (base `claude/49-test-7`, tête `e95dbae`, poussée, non fusionnée), `verify` 1407 essais, 1405 réussis, 0 échec, 2 sautés ; paquet
`ariane-4.9.0-test.8.zip` (SHA-256 `c58af02781c0a5a7caf81cd11e772e8e63a571d37323c0f60696d0f9bfcb53a4`, 1 283 050 octets, sans `tests/`) ; consigne `consignes/seance-terrain-test-8-2026-10-13.md`
(un lot d'au moins 300 cuts, puis si possible un second lot sans vider le cache entre les deux ; la test 8 contient les tests 5 à 7, non essayées sur le terrain). Mesures privées
(`scratchpad/v5/`, hors dépôt). **Non autorisé** : fusion, étiquette, publication, production ; allègement des exports (propositions du point 3) avant la décision de l'opérateur.

## D-090 - Premier lot terrain en 4.9.0.8 : mode rapide −64 % sur le temps par cut, qualité identique (13 octobre 2026)

**Lot de l'opérateur** du 13 octobre (export privé, hors dépôt) : 4.9.0.8, une partie, 112 cuts (95 posés, 17 différés) en 8 min 24 s, fin de partie traitée (dernier cut validé
en place, compteur passé de N à N+1). Tirage cut par cut : 46 référence (comme la 4.9.0.5), 66 rapides. Calculs de l'orchestrateur (`tools/perf-v3.cjs`, scripts privés) ;
le workflow d'analyse à 4 agents s'est arrêté sur la limite de session sans rendre de résultat (environ 426 000 jetons dépensés) : vérifications refaites sans agent.

1. **Vitesse** : cycle médian V1 **2,44 s** en rapide contre **6,73 s** en référence (**−63,7 %**, intervalle à 95 % de −4,77 à −3,63 s ; bruit A/A 7 %). Mesure indépendante
   (intervalle entre deux changements de cut) : 2,79 s contre 7,05 s (−60 %). Capture 1,35 s contre 5,11 s ; pose (phase V1) 0,19 s contre 0,86 s. 132 vues lues au signal, 0 repli
   sur 800 ms en rapide ; 0 relecture, 0 erreur, 0 repli de pose. Voisinage : un cut rapide après un rapide 2,32 s, une référence après une référence 6,55 s (−65 % si tout était rapide).
2. **Qualité** (même lot, deux moitiés) : part posée 84,8 % dans les deux bras ; points par capture 3 574 contre 3 579 ; écartement des paires posées médiane 1 436,7 mm dans
   les deux bras (1 429 à 1 448 mm) ; reports au même taux (rails « flanc interne insuffisamment observé » : 10,6 % des cuts rapides, 10,9 % des cuts référence) ; un cut rapide reporté
   pour écartement hors contrat (1 312 mm), cas unique, non attribuable sans relecture ; preuves de validation identiques (navigation). Aucun incident.
3. **V5** (deux bras) : phases des cuts posés, analyse 0,51 à 0,54 s et validation 0,21 à 0,24 s, contre 1,25 s et 1,04 s sur le lot du 12 octobre (autre partie, lot long avec
   historique) ; tiers du cycle rapide 2,79 / 2,56 / 2,29 s : pas de dérive sur ce lot court. À confirmer sur un lot d'au moins 300 cuts.
4. **Artefact de mesure** : en rapide, la lecture par rail apparaît à 0,00 s (l'étape « capture-read » est horodatée par le pont après la lecture, la suite de `scheduler.yield`
   passant avant la tâche de message) ; la durée totale de capture est juste. Correctif proposé : horodater les étapes dans la page.
5. **Proposé à l'opérateur** : (a) généraliser le mode rapide (`modeRapide: 'toujours'`) en gardant un échantillon de référence d'un cut sur dix pour la surveillance ; (b) allègement A
   des exports (−48 % du corpus sur ce lot) ; (c) horodatage des étapes dans la page ; puis préchargement du cut suivant et réduction du transfert de la capture.

## D-091 - Décisions de l'opérateur sur le lot 4.9.0.8 : mode rapide sur neuf cuts sur dix, allègement A des exports, moteur V5 validé ; version de test 4.9.0.9 (13 octobre 2026)

**Réponse de l'opérateur du 13 octobre 2026** aux trois décisions de D-090 : « 1. Je valide et avec le temps et la confiance nous pourrions l'étendre voire supprimer cela.
2. Oui. 3. Je valide. » Consignée par l'orchestrateur.

1. **Mode rapide généralisé** (réglage `modeRapide: 'echantillon'`) : un cut sur dix, tiré d'après son numéro (même hachage que le tirage, premier dixième), reste en
   référence pour surveiller la qualité ; répartition régulière (un cut de référence tous les 5, 8 ou 13 cuts, 28 à 32 sur 300). L'échantillon pourra être réduit ou
   supprimé avec le temps et la confiance (l'opérateur). La règle est consignée à la fin de chaque capture (`regleLecture`).
2. **Allègement A des exports** (réglage `export.mode: 'allege'`) : sondes de diagnostic retirées des seuls nœuds sans point retenu dont aucune sonde ne touche la zone ;
   `nearestToRailOrigin`, points, intensité, classe, pointSources, visibilité inchangés au bit près ; chaque nuage allégé porte `exportLightening`. Rejoué sur l'export du lot
   4.9.0.8 : corpus 21,7 → 14,6 Mo compressés (−33 %), 2 711 nœuds allégés, touches de zone des sondes inchangées (357), aucun autre champ modifié, nuage source intact, rejeu
   des décisions du lot (acceptance-report) fidèle sur 112 cuts sur 112. Écarts à ce que D-090 chiffrait (−48 %) : les 121 nœuds vides dont une sonde touche la zone (anomalie
   à comprendre) gardent leurs sondes ; l'arrondi des points au micromètre est abandonné après relecture indépendante (il faisait échouer le rejeu exact à 0,3 µm : 103 sur 112).
3. **Moteur** : le changement de `src/engine.js` fait pour V5 (D-089) peut aller au-delà des versions de test ; l'audit indépendant avant toute version stable reste dû ; la
   baseline le note.
4. **Mesure** : chaque étape de la page porte son heure (`pageMs`) ; `tools/perf-v3.cjs` l'utilise. Au banc ESV local, vrai code de page : lecture par rail en rapide 0,17 à
   0,48 s à l'heure de la page, contre 0 à 11 ms à l'heure de réception (artefact de D-090) ; en référence les deux concordent.
5. **Analyse** : `tools/perf-v3.cjs` range chaque visite selon le mode consigné de sa capture (un lot repris après retour arrière ou lu avec `--tous` peut mêler deux règles,
   et le rapport le dit) ; rapport du lot 4.9.0.8 inchangé.
6. **Version de test 4.9.0.9** « 4.9.0 test 9 » = 4.9.0.8 + points 1, 2, 4 et 5 : `ariane-4.9.0-test.9.zip`, SHA-256 `0d9637b0…5fba7`, 1 290 817 octets, tête `4faf5a2`
   (`claude/49-test-9`, poussée) ; verify 1424/1422/0/2 ; relecture indépendante (un agent : deux défauts d'analyse corrigés et revérifiés, aucun défaut de pose) ; banc ESV local
   avec le vrai code de page. Consigne `consignes/seance-terrain-test-9-2026-10-13.md` (retour arrière vers la 4.9.0.8). Recette d'analyse d'un lot pour toute session :
   `PILOTAGE_REPRISE.md` § 8.

## D-092 - Fin des essais de volume : la direction juge suffisants les lots reçus ; passage à la suite du cycle (13 octobre 2026)

**Décision de l'opérateur du 13 octobre 2026** : « On va s'arrêter là. Nous n'avons pas besoin d'aller jusqu'à 300 cuts, la direction estime ce nombre suffisant. Nous pouvons passer à la
suite du cycle de développement du projet. » Consignée par l'orchestrateur. Le critère « un lot d'au moins 300 cuts sans vidage » (D-087, D-089) est **levé** par la direction ; il n'a
pas été atteint en un seul lot, et le texte ne prétend pas le contraire.

Preuves terrain disponibles (aucune n'est un lot unique de 300 cuts) :
- 4.9.0.8 (tirage un cut sur deux) : cinq lots du 13 octobre, environ 600 cuts : rapide −60 à −62 % du cycle médian, part posée égale ou meilleure, écartement identique, aucune dérive
  (cycle stable par tiers de lot), un incident en mode référence (recentrage refusé par ESV, hors rapide).
- 4.9.0.9 (un cut sur dix en référence, `echantillon`) : partie 13 (138 cuts) et partie 15 (139 cuts), 277 cuts dont 252 en rapide : −53 à −64 %, part posée 80,7 % et 89,8 % en rapide,
  C3 observé à 0 (écartements posés de 1 424 à 1 465 mm), 0 capture en erreur, lecture par rail mesurée (0,26 s), exports allégés produits sur le poste (environ −25 % par cut ;
  les nuages denses pèsent plus). Les trois derniers cuts de la partie 13 à 0 point sont une fin de ligne normale (confirmé par l'opérateur) ; une partie des reports de la partie 13 vient d'une
  coupure de connexion de l'opérateur (Ariane a reporté sans poser).
- Non vérifié : lot unique de 300 cuts ou plus, Edge, Chrome/Edge avant la version 129, réseau lent, audit indépendant du moteur.

Suite du cycle (propositions, rien d'autre n'est décidé) : (1) U3, bloqué par l'action de `D` à fixer par l'opérateur ; (2) 4.9.0.10 : préchargement du cut suivant et fiche de départ des parties
(validés, invalides, total, conservée hors du cache et exportée) ; (3) audit d'Astra du diff avant toute version stable ; (4) signature des portes du cahier § 7.

## D-093 - Réponses de l'opérateur sur U3 et lancement de la 4.9.0.10 : fiche de départ des parties, raccourcis écrits ; préchargement non inclus (13 octobre 2026)

**Réponse de l'opérateur du 13 octobre 2026** (consignée par l'orchestrateur) : « D c'est pour passer au cut de droite. Maj + espace c'est pour valider un cut. […] Tu peux lancer la 0.10. »
Sur l'identifiant de projet de `DECISIONS.md` (ligne 487, session ancienne) : « m'en fou » : **laissé tel quel**, aucune modification.

1. **U3** : actions écrites : `D` = passer au cut de droite, `Maj + Espace` = valider un cut (actions d'ESV ; elles corrigent la lecture « rail droit » de l'étude E). Aucun
   raccourci ajouté ; essais que ni l'un ni l'autre n'est doublé ou détourné (`tests/u3-raccourcis.test.cjs`). Fiche : `fiches/FICHE_U3_RACCOURCIS.md`. Porte MINIMUM de U3 atteinte
   en essais hors ligne ; le comportement réel d'ESV sur ces touches repose sur la parole de l'opérateur.
2. **Fiche de départ des parties** (demande de l'opérateur : retrouver les validés et invalides de chaque partie, oubliés avant une séance) : le résumé de liste d'ESV d'avant séance
   (`list-summary`, déjà observé) alimente une fiche (heure, partie, validés, invalides, total), gardée dans une clé à part de `chrome.storage.local` (`banane3FichesDepart`, 200
   fiches au plus), que le vidage du cache ne touche pas ; affichée dans le panneau (bloc « Départs des parties »), recopiée dans chaque export (`fichesDepart` du bilan,
   `CONTENU.txt`). Cette fiche ne peut pas remonter les parties passées : elle ne couvre que les séances faites avec la 4.9.0.10.
3. **Préchargement du cut suivant : non inclus.** Rien ne démontre qu'il soit faisable sans toucher à ce qu'ESV charge : la vue d'un cut ne se charge qu'une fois la navigation
   faite, et la pose du cut courant exige que ce cut reste affiché pendant l'analyse (0,6 à 0,9 s). Le transfert de la capture ne pèse que ~0,1 s. Piste à étudier à part : relever,
   par cut, quels nœuds de points ESV charge (sans stocker d'adresse) pour voir si un chargement anticipé par le cache HTTP est possible. Décision de l'opérateur nécessaire avant tout essai.
4. **Version de test 4.9.0.10** « 4.9.0 test 10 » = 4.9.0.9 + points 1 et 2 : `ariane-4.9.0-test.10.zip`, SHA-256 `09c32aaf…03949`, 1 296 165 octets, tête `2698492`
   (`claude/49-test-10`, poussée) ; verify 1442/1440/0/2 (moteur et géométrie inchangés) ; **aucune relecture par agent** (D-081, D-083 : lecture de données sans suppression, essais
   sur le service worker réel, relecture du diff par l'orchestrateur ; un défaut trouvé par le banc : une minuterie du panneau décalait le rang que des essais lui attribuent, corrigé).
   Consigne `consignes/seance-terrain-test-10-2026-10-13.md` (retour arrière vers la 4.9.0.9).

## D-094 - Départ d'Astra : plus d'audit d'Astra ; 4.9 bientôt délivrée, 4.9.5 à suivre (13 octobre 2026)

**Déclaration de l'opérateur du 13 octobre 2026** (consignée par l'orchestrateur) : « Astra nous quitte, nous n'aurons plus besoin de ses audits. […] Je considère que nous avons bientôt délivré la 4.9 :
il reste seulement à aboutir et peaufiner ce qui reste à faire pour la livraison d'une version stable. Nous allons pouvoir aussi bientôt effectuer les chantiers de la 4.9.5. »

1. **Audit d'Astra du diff avant toute version stable (D-061, cahier § 7) : retiré** des portes de la 4.9.0, par décision de la direction. Le texte signé du cahier n'est pas réécrit ; cette décision le remplace.
2. **L'audit indépendant du changement de moteur (V5, `src/engine.js`, D-089, D-091 point 3)** est lié à ce départ : il n'était pas nommé « Astra » mais restait dû avant toute version stable. Le seul
   changement de code gelé de la 4.9 est le diff de V5. **Proposition de l'orchestrateur, non décidée** : une seule relecture indépendante ciblée de ce diff (un agent, D-081, accord de l'opérateur requis par D-083), ou l'abandon de cette
   relecture sur décision de l'opérateur.
3. **Reste pour la version stable (4.9.0)** : test 10 sur une partie (fiche de départ, confirmation de la vitesse sur partie neuve, § 4) ; signature par l'opérateur du critère D-073 (V1) ; publication des trois mesures ensemble (durée
   totale, arrêts pour 100 cuts) ; sortie de V4 de la 4.9.0 (recommandé, en attente de l'opérateur) ; signature des portes ; fusion, étiquette et publication : décisions de l'opérateur, jamais faites sans lui.
4. **4.9.5** : chantiers B1, B2, 398/402, apprentissage, retour à une coupe, un à la fois après la stable ; ordre à décider avec l'opérateur.

## D-095 - Périmètre de la 4.9.5 rapide ; V4 sorti de la 4.9.0 ; trois mesures publiées ; relecture ciblée du moteur V5 lancée (13 octobre 2026)

**Réponse de l'opérateur du 13 octobre 2026** (consignée par l'orchestrateur) : « Je valide tout le reste sinon », à la suite de mes recommandations : la 4.9.5 doit être rapide et efficace pour bouger sur la 5.0 (« que je vais
redéfinir avec toi »). **Lecture retenue** par l'orchestrateur (à corriger par l'opérateur si elle est fausse) : l'opérateur valide l'ensemble de ce qui a été proposé sans réserve nommée.

1. **V4 sorti de la 4.9.0** (levier de 0,3 % du cycle, D-076) : reporté à la 5.0 avec l'état actuel de sa préparation.
2. **4.9.5 rapide** : (a) **B1 + 398/402**, un seul chantier (même levier : lire les voisines validées dans la liste des coupes d'ESV, en dernier recours et comme garde de continuité au premier passage) ;
   (b) **retour à une coupe**. **Renvoyés à la 5.0** (définie avec l'opérateur) : **B2, B3 et l'apprentissage**. Cela modifie D-086 point 1 (« non déplacés hors de la 4.9 »), sur l'accord de l'opérateur.
3. **Trois mesures du cahier (§ 4.3)** : publiées avec la comparaison de `tools/perf-v3.cjs` (cycle médian hors silences avec P90, max et silences ; durée totale du lot ; arrêts pour 100 cuts avec causes séparées).
   Les interventions manuelles restent « non mesurées » (leur liste d'événements n'est pas établie). Essai ajouté ; tête `claude/49-test-10` ; le paquet test 10 n'est pas modifié (outil seulement).
4. **Relecture indépendante ciblée du diff de moteur V5** (`src/engine.js`, 87 lignes depuis la 4.8.6) lancée : un agent, lecture seule, (D-081, D-083). Résultat (un agent, 92 000 jetons, 16 appels) : **aucune perte de donnée dans le chemin normal** (arrêt entre l'écriture IndexedDB et la sauvegarde d'état, échec d'écriture, ordre, doublons, clé
   `recordId||id` identique : vérifiés ; `tests/v5-sauvegarde.test.cjs` 12/12). Trois constats, relus par l'orchestrateur sur le code : (i) **défaut latent** (`src/engine.js` `init`/`save`) : si la relecture des
   visites échoue au démarrage, un `save()` ultérieur réécrirait `recordIds` et `incompleteIds` vides (les visites restent dans IndexedDB, leur lien à l'état se perdrait) ; risque faible, le service worker n'accepte aucun
   message avant la fin de l'initialisation, et l'essai existant qui devait couvrir ce cas ne prouve rien (il vérifie un état jamais modifié) ; (ii) après un vidage puis un redémarrage, la validation du cut courant ne
   retrouve plus sa visite supprimée et n'en met pas à jour les champs (gênant, aucune donnée perdue, la visite avait été vidée après export) ; (iii) en migration depuis la 4.9.0.7, une visite jamais écrite dans IndexedDB
   est archivée dans `banane3VisitesHorsCache`, clé que rien ne relit ni n'exporte. **Correctif proposé, non appliqué** (3 lignes dans `src/engine.js` + essai réel + ré-épinglage du moteur, donc accord de l'opérateur) : (i) ; (ii)
   et (iii) sont notés dans `KNOWN_ISSUES.md`.
5. **Accord requis avant B1** : la lecture de la liste des coupes d'ESV (bords X/Y/Z, statut) n'a aucun chemin trouvé hors d'un objet interne d'ESV ; la piste passive est de lire les réponses de la liste que l'observateur
   hooke déjà (`list-page`), en lecture seule, sans stocker d'adresse. C'est une lecture d'ESV hors du périmètre actuel de l'observateur (comptes seulement) : **décision de l'opérateur demandée**.

## D-096 - Pleins pouvoirs de décision à l'orchestrateur jusqu'à la livraison de la 4.9 ; B1 accepté en lecture de la liste des coupes ; B1 lancé en mode ombre (13 octobre 2026)

**Réponses de l'opérateur du 13 octobre 2026** (consignées par l'orchestrateur) : 398/402, B1, retour à une coupe, B2, B3 et apprentissage : « ok » ; report de B2, B3 et de l'apprentissage dans la définition de la 5.0 : « ok » ;
lecture des bords et du statut des cuts voisins dans la liste des coupes d'ESV, en lecture seule, sans rien stocker d'autre, aucune commande ni échange ajouté : « complètement ok ». Et : « Tout le reste est ok, je t'accorde
la liberté de valider, pousser et entreprendre sans l'attente de mon accord ce que tu veux jusqu'à la livraison finale de la 4.9. Les décisions t'appartiennent. » Il laisse aussi le choix du modèle, tâche par tâche.

1. **Portée de l'autonomie** : validation, poussée sur les branches de travail, lancement de chantiers et d'agents (en gardant l'économie de jetons de l'opérateur : agents rares, relectures proportionnées, D-081, D-083), choix du
   modèle et de l'effort. **Non couvert, à demander** : fusion dans `main`, étiquette, publication, mise en production de la version stable (règle antérieure maintenue, aucune parole de l'opérateur ne la lève nommément) ; pas de PR sans demande.
2. **KI-070 corrigé** (`claude/49-test-11`, `8806f05`) : `src/engine.js` (4 lignes), vrai essai (il échoue sans le correctif), baseline moteur ré-épinglée. Le correctif est dans la future 4.9.0.11, pas dans la test 10.
3. **B1 + 398/402** : constats mesurés sur un lot réel de 125 cuts (monde − scène = translation constante) ; fiche `fiches/FICHE_B1.md` ; implémentation confiée à un agent (modèle fort, mandat borné, branche `claude/49-test-11`)
   en **mode ombre** (réglage `appuisListe` à `ombre` : rien ne change dans les poses ; la décision hypothétique est seulement consignée) ; l'activation exigera le rejeu 398/402 et un lot terrain en ombre.
4. **Ordre de la suite** : B1 en ombre (4.9.0.11) → retour à une coupe → activation de B1 selon l'ombre → version stable 4.9.0 → 4.9.5 déclarée. V4, B2, B3, l'apprentissage : 5.0 (D-095).

## D-097 - Test 11 (4.9.0.11) livrée ; chantier UX lancé en session séparée (13 octobre 2026, nuit)

**Décision de l'orchestrateur (pleins pouvoirs D-096).** La test 11 = test 10 + B1 en mode ombre (calculé à côté, consigné `b1-ombre`, jamais appliqué) + correctif de sauvegarde KI-070. Branche `claude/49-test-11` (286d924 + version), verify 1465 réussis / 0 échec / 2 sautés. Le travail de l'agent B1 (coupé par un redémarrage du conteneur) était déjà commité : relu par l'orchestrateur, poussé, vérifié. Paquet `ariane-4.9.0-test.11.zip`, SHA-256 `a9675f286a14fcdba2e1acf8521241ccc5dc8a734d29a1d88bd2f7f1b36c1a1c`. Activation de B1 : seulement après lecture des notes `b1-ombre` d'un lot de terrain (justes perdus, faux ajoutés).
**Chantier UX (demande de l'opérateur)** : la moitié basse de la vue Orbite est jugée illisible. Session dédiée (niveau fort), branche `claude/ux-variantes`, brief `design/ux-2026-10/BRIEF.md`, références Porsche et capture actuelle dans `design/references/ux-2026-10/` : quatre variantes, l'opérateur choisit, puis intégration sans toucher aux identifiants du panneau. L'intégration au panneau sera rapatriée dans la ligne de test après le choix (merge des fichiers `panel.*` seulement).

## D-097 - Parties 17 et 18 corrigées en Écho : référence d'entraînement (14 octobre 2026)

L'opérateur corrigera à la main, en mode Écho, les parties 17 et 18 (test 12, 4.9.0.12). Ces corrections servent de **vérité terrain** : (1) juger B1 en ombre (28 poses ajoutées à juger, 1 pose retirée sur le cut 5290, partie 18 ; critère d'activation : 0 mauvaise pose ajoutée, 0 bonne pose perdue) ; (2) entraîner le « cerveau » (GCV2) ; (3) analyser le comportement métier pour la 5.0 (déplacement autonome, correction des voisins). Les prochaines sessions Écho sont traitées en priorité d'analyse, avant toute autre mesure. Les exports d'origine (états de pose d'Ariane avant correction) doivent être conservés par l'opérateur : sans eux, la comparaison avant/après est impossible. Aucune donnée de partie dans les dépôts publics.

## D-098 - Retour à une coupe livré en lecture seule (branche `claude/49-retour-coupe`, 977108e) ; D-045 maintenue pour l'UX (14 octobre 2026)

**Décision de l'orchestrateur (pleins pouvoirs D-096).** (1) Retour à une coupe : action d'adaptateur `goToCut` (événement interne d'ESV si un écouteur est visible, sinon pas à pas par les boutons précédent/suivant, sinon refus avec raison), action de service worker `goto-cut` / `goto-cut-cancel`, événement de journal `goto-cut`, réglage `retourCut`. Lecture seule : zéro validation, zéro SKIP, zéro rail. Refusé pendant un lot sans pause effective, une pose, une validation ; garde D-067 : après un retour en pause, Reprendre/Réessayer/SKIP/Reprise manuelle refusés tant qu'ESV n'affiche pas de nouveau le cut du lot. Aucun bouton de panneau (la session UX réécrit le panneau). Rien n'est appelé par la décision de pose : ni moteur, ni vitesse changés. verify 1483 réussis / 0 échec / 2 sautés ; essai Chromium 7/7 sur page synthétique. **Non vérifié sur le vrai ESV** (hypothèses du banc local : index = N, partie en texte, boutons précédent/suivant sans décision). Aucun appel automatique tant que l'opérateur n'a pas validé l'usage sur le terrain. (2) UX : le bloc « Ce lot applique » quitte la vue principale à la demande de l'opérateur ; la politique effective reste affichée dans « Détails du lot » (+ pastille discrète si politique non par défaut) : l'invariant D-045 est maintenu.

## D-098 - Premier apprentissage hors ligne sur l'Écho de la partie 17 (14 octobre 2026)

Hors ligne uniquement, aucune activation. Sur 600 cuts avec pose finale humaine, prédiction « pose = interpolation entre les deux voisins finalisés les plus proches » (cuts espacés d'environ 1 m ; le voisin le plus proche seul est faux de 1 m) : médiane 4,5 mm, P90 9,7 mm, P99 25 mm, y compris sur les 66 rails de cuts différés par Ariane (pose de départ : 44 mm médian, 116 mm P90). Pour les cuts posés par Ariane : 4,7 mm contre 5,0 mm. La régression linéaire sur plusieurs voisins est moins bonne que l'interpolation des deux plus proches. Limites : voisins pris dans les finales humaines (pas dans les poses d'Ariane), un seul lot, les cuts isolés sans voisin ne sont pas couverts. Suite : B1 doit consigner sa pose en ombre ; rejouer avec des voisins posés par Ariane.

## D-099 - Test 12 (4.9.0.12) livrée : test 11 + retour à une coupe + panneau Orbite variante A (14 octobre 2026)

**Décision de l'orchestrateur (pleins pouvoirs D-096).** Branche `claude/49-test-12` (c9db895) = `claude/49-retour-coupe` (977108e) fusionnée avec `claude/ux-variantes` (e3820af, variante A « Accueil » retenue par l'opérateur). verify 1490 réussis / 0 échec / 2 sautés. Paquet `ariane-4.9.0-test.12.zip`, SHA-256 `949afdb108bf2911a0b2d8fab2935e92719488efbbda4f7549ff69d4e9c38e1e`. Retour arrière : test 11 (SHA-256 a9675f28…1a1c). Le retour à une coupe n'est appelé nulle part et n'a pas de bouton. D-045 maintenue (politique dans « Détails du lot », pastille si hors défaut). L'opérateur n'avait pas encore testé les tests 10 et 11 : la 12 contient tout, une seule installation suffit.

## D-099 - Rejeu de l'interpolation avec voisins posés par Ariane (14 octobre 2026)

Même lot (partie 17, Écho). Voisins = poses de départ d'Ariane (192 cuts posés), cible = pose finale humaine. Cuts différés couverts : 9 sur 35 avec voisins posés à moins de 2 cuts de chaque côté (erreur médiane 5,5 mm, maximum 9 mm ; pose de départ : 70 à 120 mm), 14 sur 35 jusqu'à ±5 (P90 22 mm), 20 sur 35 jusqu'à ±20 (P90 67 mm, maximum 84 mm). Cuts posés recalculés par leurs voisins : 6,2 mm médian (pose propre d'Ariane : 5,0 mm). Les trous de 19 cuts (5976 à 5979) donnent 28 à 84 mm : au-delà de ±5, l'interpolation n'est plus fiable. Règle candidate pour la 5.0 : interpoler seulement si les deux voisins posés sont à ±3 cuts ; ne rien poser au-delà. 15 cuts différés sur 35 restent sans solution (voisins absents ou trop loin). Un seul lot : à confirmer sur d'autres parties avant tout test terrain.

## D-100 - Confirmation de l'interpolation sur un autre lot : partie 20, Écho du 23 septembre (14 octobre 2026)

Lot indépendant (partie 20, version 4.7.6, 238 cuts à pose finale humaine, cuts 109 à 989). Voisins = poses finales humaines. Interpolation entre les deux voisins les plus proches (écart jusqu'à ±3 cuts) : 208 cuts sur 238 couverts, erreur médiane 2,8 mm, P90 7,1 mm, P99 13,9 mm, maximum 152 mm. Pose de départ : médiane 4,9 mm mais P90 115 mm. Même conclusion que D-098 et D-099 : la méthode corrige les grosses erreurs sans abîmer les bonnes poses. Réserve : voisins pris dans les finales humaines ; la classe « posé ou différé par Ariane » n'existe pas pour ce lot (4.7.6). Deux lots concordent ; il reste à tester avec des voisins posés par Ariane sur un deuxième lot 4.9.

## D-101 - Règles métier de validation sauvegardées pour la 5.0 (14 octobre 2026)

L'opérateur a partagé la conversation de formation d'un opérateur (ADV, rouges isolés, passages à niveau, « un vert n'est pas forcément bon »). Sauvegardée dans `fiches/METHODES_METIER_5.0.md`, avec la limite qu'elle impose à D-098 à D-100 : les zones à risque (ADV, PN, voisinage d'un invalide) n'ont pas été séparées dans les mesures, et un voisin posé y peut être faux. Pas de gros travaux avant la 5.0 (décision de l'opérateur). Priorité : terminer la 4.9.

## D-102 - Réponses de l'opérateur du 14 octobre 2026 : B3 dans la 4.9, UX renforcée, accord sur le reste

Décisions de l'opérateur :
1. **B3 (transitions du lot) entre dans la 4.9 finale** (modifie D-095 : B3 n'est plus renvoyé à la 5.0). B2 et l'apprentissage restent en 5.0. Porte du cahier § 10 : décisions inchangées au banc ; reprise, pause, arrêt, F5 inchangés. Chantier confié à une session dédiée (`claude/49-b3-transitions`, base test 12), sans changement de comportement, version distincte de l'UX.
2. **UX** : (a) la tuile du lot du maquette retenu (« Lot », progression en %, nombre de cuts, plage premier → dernier cut, pagination) manque dans le panneau réel ; (b) « Départs des parties » doit avoir plus d'importance et de cohérence (une carte par partie, même langage visuel) ; (c) soin général : clarté, lisibilité, couleurs, thèmes clair et sombre. Confié à la session UX (`claude/ux-variantes`, cible 4.9.0.13), aucune fonction nouvelle.
3. **Accord de l'opérateur sur le reste** de la proposition du même jour : B1 reste en ombre dans la 4.9.0 (une bonne pose retirée, partie 18 cut 5290 ; la pose proposée n'est pas consignée) ; B1 doit consigner la pose qu'il proposerait ; relecture ciblée du moteur V5 ; recalcul de C1 et C3 sur les parties 17 et 18 ; rejeu de l'export allégé sur la partie 17.
4. Rappel : fusion dans `main`, étiquette et publication de la 4.9.0 stable restent à demander à l'opérateur en une ligne, avec l'état complet.

## D-103 - Test 13 (4.9.0.13) livrée : panneau UX validé par l'opérateur (14 octobre 2026)

Branche `claude/ux-variantes`, tête `ff27df0` (version 4.9.0.13 ; `background.js` : seule la chaîne de version de secours). Contenu : grande tuile du lot, cartes « Départs des parties », contrastes WCAG AA, aucun changement de comportement ; l'opérateur a validé les captures. verify 1494 réussis, 0 échec, 2 ignorés. Paquet reconstruit par l'orchestrateur : `ariane-4.9.0-test.13.zip`, SHA-256 `a55f60bb6eb5e23424c45aa31ef4189b42b349c8e68895aee1549f5c0bfbf201` (1 336 170 octets ; celui de la session UX, `f7915e60…`, diffère car les dates des fichiers entrent dans le zip : seul `a55f60bb…` est celui livré). Retour arrière : test 12, `949afdb1…e38e1e`. Écarts avec la maquette : pas de pourcentage tant que la fin de partie est inconnue ; trois points = étapes du cut, pas de pagination. À fusionner avec B3 (`claude/49-b3-transitions`) avant la stable.

## D-104 - B3 livré (14 octobre 2026)

Branche `claude/49-b3-transitions` (base test 12, tête `a41a56e`, 4 commits, version inchangée, panneau et `src/engine.js` non touchés). Neuf transitions nommées (démarrage, pause, reprise, arrêt, rechargement, cut suivant, différé, fin de lot, erreur) dans un coordinateur de `background.js` qui appelle chaque action tout de suite et rend son résultat tel quel ; journal des noms en mémoire seulement, jamais exporté. 9 essais ajoutés (d'abord rouges en caractérisation, attendus jamais modifiés) ; verify : 1 501 essais, 0 échec, 2 sautés (corpus privé absent). Relecture de l'orchestrateur du diff de `background.js` (hors déplacement de « Démarrer », sans modification) : enveloppes fidèles, aucune attente ni effet ajoutés, aucun constat. **Non prouvé** : le banc complet avec corpus (poste de l'opérateur) n'a pas été lancé ; la preuve restante est une séance terrain. Fusion prévue : test 15 = test 14 (UX) + B3, paquet séparé pour pouvoir revenir à la test 14 sans perdre l'UX. Conflit attendu sur `audit/verification.*` : à régénérer après fusion.

## D-105 - Tests 14 et 15 livrées (14 octobre 2026)

Test 14 (4.9.0.14, `claude/ux-variantes` e996262) : correction de la tuile du lot (vert vide en « fin de partie »). Règle : fin connue de la partie, sinon M−1 lu au compteur d'ESV (même partie, source compteur) ; sinon bande animée « fin de partie inconnue », jamais de pourcentage ; le vert garde le plus loin atteint dans le lot. Paquet reconstruit par l'orchestrateur : SHA-256 `8e36e2326cefe5c8c9bc40d617b05aaf8a9ca27feca8bd7fb4a0af3ed98abf72` (retour arrière : test 13, `a55f60bb…bf201`). Cas réel de l'opérateur (partie 23, lot du cut 1, fin factice 999999, compteur relevé une seule fois à 7591 sur 9260) repris en essai, commit 5ad0e83.
Test 15 (4.9.0.15, tête `b9652df`) : test 14 + B3 (fusion `e1b8f6d`, code de B3 inchangé), verify 1 514 réussis, 0 échec, 2 ignorés. Paquet reconstruit : SHA-256 `cdbb6fe9f7d9aa41963499fdfc49485da5a61d74dad5ae000f043f89bcc896ce` (retour arrière : test 14).
Partie 23 de l'opérateur (test 13, 12:01 à 12:48 UTC, arrêtée par lui) : cycle médian 3,07 s (rapide) contre 7,33 s (référence), −58 % ; part posée 75,8 % contre 74,5 % (C1 non dégradé sur trois parties) ; départ 8 599 + 661 = 9 260 ; B1 en ombre : 50 poses ajoutées à juger, 1 pose retirée (cut 2029, garde 16,9 mm) ; B1 reste en ombre.

## D-106 — Test 15 évalué, test 16 livrée (2026-10-15)

- Test 15 (partie 24, lot « fin de partie ») : B3 tient sur le terrain (pause/reprise, F5 en plein lot, arrêt en plein cut, fin de partie) ; 514 cuts invalides traités une fois chacun (409 posés, 105 différés), 0 capture perdue. Cycle rapide 2,65 s contre 5,71 s en référence (−54 %), C1 79,2 % contre 79,6 %. Non couverts : lot à plage fixe, erreur dans l'avis.
- Défauts vus : reprise après « Arrêter » posait la proposition d'avant l'arrêt sans relire les rails (confirmé par essai) ; « Reprendre » après la fin rejouait la fin ; journal B3 absent de l'export.
- 4.9.0.16 (branche `claude/49-test-16`, 6c61bdb ; paquet SHA-256 1d69dff2c58eb337e2a579c01eb44266e64296fc90d4c388f8875627d2c79926) : export en volumes zip autonomes ≤ 17 Mo, historique des départs par partie, sélecteur d'onglet lisible et désambiguïsé, tuile Lot animée (réduire les animations respecté), pluriels, garde-fou rails à la reprise, « Lot déjà terminé », `transitionsLot` exporté. verify : 1 538 réussis, 0 échec, 2 ignorés. `src/engine.js` inchangé.

## D-107 — Test 16 mesurée, test 17 livrée (2026-10-15)

- Test 16 (partie 26, lot sur toute la partie, sans intervention) : 370 invalides traités une fois (311 posés, 59 différés), 0 arrêt, 16,8 min. Cycle rapide 1,69 s contre 5,91 s en référence (−71 %), C1 84,0 % contre 84,6 %. Export en 4 volumes autonomes (13,8 à 15,9 Mo) : le découpage marche ; `transitionsLot` présent.
- Le gain par rapport au test 15 (2,65 s) vient de l'attente de stabilité (0,80 s → 0,03 s par rail : 627 vues lues au signal, 35 au repli 800 ms, contre 445 / 489). Enquête sur le code : aucun changement de la .16 ne touche la capture (`src/adapter-page.js` identique) ; cause attribuée à la page ou partie ESV, à confirmer sur une autre partie.
- 4.9.0.17 (branche `claude/49-test-17`, 9a329b6 ; SHA-256 84dbe34ee0b3291592fbd4d65e09e750fe7142e8d0f86b8473af51f4ca4a6b76) : % de la tuile = invalides traités ÷ invalides de la fiche de départ pour un lot sur toute la partie (« N / M invalides »), position sinon ; heure de Paris dans le panneau et CONTENU.txt (JSON en UTC) ; bornes alignées ; bord lumineux caché sous 1,5 %. verify : 1 553 réussis, 0 échec, 2 ignorés. `src/engine.js` inchangé.

## D-108 — Partie 25 (test 16) : le gain de la partie 26 venait d'ESV (2026-10-15)

- Même code (4.9.0.16), partie 25 : cycle rapide 3,12 s contre 6,00 s en référence (−48 %), C1 81,0 % contre 83,0 % ; stabilité par rail revenue à 0,80 s (353 vues au signal, 461 au repli 800 ms). Confirme D-107 : le 1,69 s de la partie 26 tenait à ESV. Fourchette durable du mode rapide : −48 % à −58 %, jusqu'à −71 % quand ESV signale proprement la fin du chargement.
- 454 cuts sur 485 invalides traités une fois ; pause de sécurité au cut 9228 (« Lecture LiDAR instable, vue non recentrée ») : comportement voulu. Export en 10 volumes (max 15,96 Mo), complet.
- Retour de l'opérateur : « carré, rien à signaler ». Reste à voir sur le terrain avec la 4.9.0.17 : % des invalides, heure de Paris, essais B3 avec interventions.

## D-109 — Test 17 (partie 27) et piste majeure : le signal de fin de chargement s'éteint ~10 min après le chargement de la page ESV (2026-10-15)

- Test 17, partie 27 : lot 1 (cut 0 → 5430, 288 posés, 68 différés), pause de sécurité « LiDAR instable » au cut 5430, reprise, F5 en pleine validation du cut 5440 (adaptateur sans réponse, comme prévu). L'opérateur a ensuite démarré un nouveau lot depuis le cut 535 (premier invalide restant affiché par ESV après F5) : il a revisité les 68 différés du lot 1 (66 re-différés, 2 posés) puis fini la partie ; dernier invalide (9240) validé en place. Cut 5440 posé deux fois (la validation du premier passage avait été coupée par le F5) : sans effet nuisible. CONTENU.txt en heure de Paris : conforme.
- Vitesse : sur toute la séance, rapide 2,51 s contre 5,80 s (−57 %). Lot 2, page ESV fraîche après F5 : 1,72 s (−71 %), 420 vues au signal, 0 au repli 800 ms.
- Piste (signal-age, 5 pages ESV, tests 15 à 17) : pendant les ~10 premières minutes d'une page ESV, la plupart des vues sont lues au signal ; ensuite le signal disparaît (0 lecture au signal) et tout passe au repli 800 ms, sauf une page (1868, partie 26) qui l'a gardé. Un F5 rétablit le signal. Hypothèse : `Potree.numNodesLoading` ne revient plus à 0 au bout d'un moment. Si elle se confirme, garder le signal (ou rafraîchir la page à bon escient) vaut −70 % durable au lieu de −50 %. Chantier candidat pour la 4.9.5, à instruire hors ligne d'abord (consigner `numNodesLoading` et les conditions du signal à chaque repli).

## D-110 — Relecture finale de la 4.9.0 : D1 et D2 corrigés, D3 renvoyé à la 4.9.5, B3 validé sur le terrain, exports non tenus renvoyés (2026-10-15)

- **Relecture finale indépendante** de la version candidate (branche `claude/49-rc`, code de la 4.9.0.17) : aucun défaut de pose, aucune fuite de données, aucune permission nouvelle. Trois défauts relevés.
- **D1, corrigé dans la 4.9.0** : vidage du cache refusé indéfiniment (« la clôture de la mesure V1 du lot n'est pas terminée ») après une fin de lot hors de la boucle du moteur : « Clôturer le résultat incertain », fin de partie après un différé (cas fréquent, KI-067) et SKIP explicite du dernier cut ; « Arrêter » est caché sur ces lots. Correctif (`background.js`, `cloreMesureHorsBoucle`) : la mesure V1 est close à ces trois endroits avec l'état réel du lot, comme pour « Arrêter » hors tâche ; jamais pendant une tâche, jamais deux fois. Essai : `tests/rc490-d1-vidage-fin-hors-boucle.test.cjs` (rouge sans le correctif, vert avec).
- **D2, corrigé dans la 4.9.0** : fiche de départ fausse possible. Le résumé de la question « y a-t-il des invalides ? » d'ESV (`listKey` 'undefined', une ligne) devenait une fiche 0 / 1 / 1, écrite en parallèle et sans verrou : elle pouvait écraser la vraie (7 602 / 137 / 7 739). Correctif (`src/export-cache.js`) : ces résumés sont ignorés (`listKey` 'undefined' ou absent, liste de moins de 2 lignes) et les écritures des fiches sont mises en file. Essai : `tests/rc490-d2-fiche-depart.test.cjs`.
- **Outil hors ligne** (`tools/perf-phases.cjs`) : une version stable à trois nombres (4.9.0, 4.9.5) est rangée après ses versions de test 4.9.0.N : l'état de l'observateur est dit pour les journaux de la 4.9.0 stable.
- **D3, renvoyé à la 4.9.5** : une écriture refusée par ESV (HTTP 500) est quand même comptée comme acceptée. Identique en 4.8.6 ; jamais vu sur 924 écritures observées. Correctif proposé : dans l'enveloppe `adapter.validateAndNext` de `background.js`, attendre l'observation `write` qui suit `validateInESV` (500 ms au plus, dernier essai par `railPairId`) ; réponse non 2xx → erreur → pause « résultat incertain » ; pas d'observation → comportement actuel.
- **B3, quatre derniers essais validés sur le terrain par l'opérateur le 15 octobre avec la 4.9.0.17, sans export** : Arrêter puis Reprendre refusé si les rails ont bougé ; Reprendre après la fin → « Lot déjà terminé » ; lot à plage fixe jusqu'à sa fin ; erreur dans l'avis. L'opérateur confirme aussi la reprise automatique au bon endroit après une mise en veille du PC suivie d'un F5.
- **Exports non tenus (porte, lignes 8b et 8c) : décision de l'opérateur du 15 octobre** : il accepte la 4.9.0 sans « Préparer pour analyse » à zéro différence ni le −40 % de taille ; les deux critères sont renvoyés à la 4.9.5.
- Fusion dans `main`, étiquette et publication : toujours à la décision de l'opérateur.
- Correction (D-113) : 2 écritures refusées (HTTP 502) sur ~3 530, relancées par ESV et acceptées en 204 ; voir D-113.

## D-111 — 4.9.0 fusionnée dans main ; 4.9.5 test 1 livrée (2026-10-15)

- Feu vert de l'opérateur (15 octobre) : `claude/49-rc` fusionnée dans main (PR #5, 5444245) après fusion des documents de cadrage du 30/09 présents sur main (code inchangé, verify 1 560 / 0 échec). Paquet final `ariane-v4.9.0.zip`, SHA-256 341a0d0bf4957face8fa072d772ee5e2b72c3af2648c71c6e20fd7a5db75b3ac. L'étiquette `v4.9.0` n'a pas pu être poussée depuis le conteneur (403) : l'opérateur crée l'étiquette et la publication depuis GitHub.
- 4.9.5 test 1 (branche `claude/495-test-1`, 543279d ; SHA-256 2c78f3d1bc12008b7db0c46a571d87443ec1e9a4e6de42296f6a462b67650269) : (A) relevé `diag` à chaque lecture de vue (condition manquante au repli, `numNodesLoading`, âge de la page, compteurs Potree, mémoire), décision de lecture inchangée, ≈ 0,4 % de journal en plus, outil `tools/signal-age.cjs` ; (B) D3 sans attente : écriture de validation non 2xx observée sans 2xx dans les 2 s → événement `ecriture-refusee` et pause au prochain point sûr avec message ; sans observation, comportement 4.9.0. verify 1 580 / 0 échec. Séance demandée : 30 min d'Orbite sans F5, puis un F5 et 10 min.

## D-112 — Réponses de l'opérateur à l'audit Écho ; cadrage 5.0 (15 octobre 2026)

**Cadrage 5.0** : priorités de l'opérateur = (A) poser juste plus souvent, (B) traiter seul les zones difficiles (ADV, PN, voisinage des rouges), (D) apprendre des corrections Écho sans réglage manuel. « Plusieurs sessions, onglets et parties » est **retiré** du cahier. Écho parfait (audit `fiches/AUDIT_ECHO_5.0.md`, branche `claude/echo-audit`) et l'ESV locale comme banc de preuve (`fiches/AUDIT_ESV_LOCALE.md`, branche `claude/esv-locale-audit`) sont **nécessaires en 4.9.5** pour développer la 5.0.

**Réponses de l'opérateur aux demandes de l'audit Écho (§ 4.4)** :
1. Validation en Écho : **Maj+Espace = valider** (sa commande habituelle) ; **Ctrl+Entrée = valider et passer au suivant** ; **Ctrl+flèche avant/arrière = passer au cut suivant/précédent sans valider**. À modéliser dans la maquette ESV locale (relevé à confirmer sur le vrai ESV : les gestionnaires clavier n'ont pas été relevés).
2. L'opérateur ne corrige **que quand Écho est actif** (jamais avant le démarrage, ni pendant une pause, ni après un F5 sans reprise).
3. **Oui** à la reprise automatique d'Écho après un F5 (Écho n'envoie rien à ESV).
4. **Oui** à un signalement de la raison de la correction, **sur l'interface d'Écho** (panneau Ariane), pas dans ESV.
5. **Oui** à l'export Écho en volumes zip de 17 Mo avec CONTENU.txt, comme Orbite.
6. **Oui** à la lecture passive de la liste des coupes à chaque visite (±10 lignes, rien d'écrit).
7. ESV reste en anglais ; un seul onglet ESV pendant Écho.
8. **Oui** à l'instantané du nuage après une grosse correction.
9. Question de l'opérateur : **faire tourner Orbite en même temps qu'une session Écho** (candidat 5.0 ; exige des états séparés par onglet ; en contradiction partielle avec 7 et avec le retrait des multi-onglets : à trancher dans le cahier 5.0).
10. Demande de l'opérateur : **améliorer Écho** (les quatre étapes 4.9.5 de l'audit, puis les chantiers 5.0 : contexte métier, poses comparées, raison, manifeste de corpus).

## D-113 — Première récolte d'idées pour la 5.0 ; correction de D-110 sur les écritures refusées (15 octobre 2026)

- `fiches/IDEES_5.0.md` : 17 idées (causes mesurées des 399 différés des 4 lots 4.9 : flanc absent 29 %, pente 18 %, garde de paire 20 %, paire/ambiguïté 10 % ; angles morts d'ESV : événements jQuery non écoutés, colonnes de liste jetées, appariement cut ↔ ligne établi à 0 mm, SeenByOperator/TreatedByOperator). Deux angles de recherche sur six menés ; les quatre autres arrêtés pour le budget de jetons, relançables.
- **Correction de D-110** : deux écritures de validation refusées (HTTP 502) ont bien eu lieu sur le terrain (partie 25, test 16, cuts 760 et 770) ; ESV a relancé seul et obtenu 204 ; Ariane a accepté les deux sans le voir. Compte juste : 2 refus sur 3 530 écritures observées. Le correctif D3 de la 4.9.5.1 (fenêtre 2 s) tolère cette relance.
- Trois questions posées à l'opérateur (relevé Success*/RailSpacing/RailType ; trace laissée dans ESV ; export d'un relevé de liste).

## D-114 — Idées 5.0 validées ; trace dans ESV ; premier export Écho 4.9.5 ; recherche relancée (15 octobre 2026)

- L'opérateur valide toutes les idées de `fiches/IDEES_5.0.md` (D-113). Les quatre angles de recherche arrêtés (données et apprentissage ; métier et opérateur ; fiabilité, plateforme et banc ; regard extérieur) sont relancés à sa demande ; la synthèse sera fusionnée dans la fiche.
- **Trace dans ESV (exigence de l'opérateur : « exactement la même trace qu'un traitement manuel par un humain »).** Ariane n'écrit rien elle-même sur le serveur : pour valider, elle envoie à la page le raccourci Ctrl+Entrée (`src/adapter-page.js:780`) et c'est ESV qui fait son PUT, comme pour un humain ; pour un cut différé, elle s'y rend puis repart, et c'est ESV qui pose `SeenByOperator`, comme pour un humain qui regarde et passe. Aucune marque distincte d'Ariane : conforme. Seules différences observables : le rythme (régulier, un cut toutes les 3 à 4 s) et le raccourci (l'opérateur valide par Maj+Espace) ; à vérifier au relevé (point suivant) que le corps du PUT est le même pour les deux raccourcis.
- Réponses de l'opérateur : 1) oui au relevé de 2 min des colonnes Success*/RailSpacing/RailType ; 2) aucune marque distincte d'Ariane ; 3) « relevé de liste » à expliquer (lire la liste ESV après la correction manuelle d'une partie et exporter l'écart avec les poses d'Ariane : vérité terrain sans capture).
- **Premier export Écho 4.9.5.1** (5,5 min, 37 visites, 31 validations, 6 passages sans décision) : 26 paires utilisables sur 31 ; 12 rails perdus « référence validée non observée », 8 pour nuage insuffisant ; aucune touche Ctrl utilisée (validation par Maj+Espace uniquement, caméra par W/A/D), donc Ctrl+Entrée et Ctrl+flèche restent à observer ; 36 captures coupées par un changement de clip, 28 par la limite de ressources, 27 sautées après déplacement du rail ; 17 Mo pour 5,5 min.
- Fiches de départ du jour (D-092), avant Orbite : partie 24 : 9 275 cuts, 514 invalides ; partie 26 : 9 184, 370 ; partie 25 : 9 261, 485 ; partie 27 : 9 260, 523.

## D-115 — Seconde récolte d'idées 5.0 : six angles, trois juges, 12 idées retenues (15 octobre 2026)

- Recherche relancée à la demande de l'opérateur et menée à terme (six chercheurs, trois juges, synthèse) ; `fiches/IDEES_5.0.md` remplacé par la note finale (12 idées regroupées sur 56, 19 angles morts d'ESV, 23 idées écartées, 9 questions, socle 4.9.5). Le tableau des différés de la première récolte est gardé en annexe.
- Trois constats transversaux : (1) la liste des coupes d'ESV est une archive exacte des poses (PUT = pose d'Ariane + T, dispersion 0,00 mm ; ligne N = pose de départ du cut N à 0,0 mm sur 100 % des cuts) ; (2) le moteur refuse surtout pour des raisons de modèle (flanc 29 %, pente 17 %, garde de paire 19 %), aucune des trois portes jugée contre la pose humaine depuis D-035/D-044 ; (3) `AUDIT_SUPER_CERVEAU` § 1 décrit l'inverse du code : le delta publié est la graine du gabarit, l'intersection reste dans `metrics.surfaceIntersection`. À corriger.
- Idées de tête : relire la liste après la relecture de l'opérateur (vérité terrain à 100 % sans Écho) ; convention refusée (410 rails posés bruts, biais ~9 mm) et garde de paire (89 différés pour 2 cuts d'origine) ; graine contre intersection ; rail « dessus seul » ; porte de pente ; T calibrée sur la pose de départ et provenance des appuis (77 à 87 % des appuis B1 sont des verts d'extraction) ; ombre GCV1 à chaque visite Écho ; cohérence voisins ; seconde passe utile ; famine de flanc (LOD ou nuage) ; bus jQuery d'ESV ; carte de la partie. Coût total ≈ 35 jours dont ~10 de mesure hors ligne.
- Premier outil à écrire : la jointure Écho ↔ Orbite par cut (AUDIT_ECHO C-03) ; une dizaine de mesures en dépendent.
- Questions déjà répondues : trace dans ESV (aucune marque distincte, D-114) ; relevé console (oui). Sept questions restent ouvertes (bords monde au-delà de D-096 ; D-044 et ré-épinglage ; cuts ADV/PN connus ; visite de verts ; Écho sur une partie 24 à 27 ; reprise automatique bornée ; protocole de relecture).

## D-116 — Cadrage de l'opérateur sur la seconde récolte ; la 4.9.0.20 devient la base d'Écho (15 octobre 2026, soir)

- L'opérateur valide tout, avec une règle : **chaque élément est traité avec le même niveau d'importance**, pas d'ordre de priorité entre les 12 idées.
- **Méthodes métier** (`fiches/METHODES_METIER_5.0.md`) : importance n° 2, voire n° 1, du cahier 5.0.
- **Écho** : la capture parfaite et l'export alignés sont dans la 4.9.5 (outil de collecte) ; l'apprentissage à partir de ces corrections est dans la 5.0. Objectif rappelé par l'opérateur : « arriver avec une 5.0 grave boostée ».
- **Super cerveau et méga cerveau en parallèle** : combler les lacunes du cerveau actuel (portes trop sévères, idées 2 à 5) tout en concevant GCV2.
- **Base Écho : la branche `claude/49-echo-corrections` (4.9.0.18 → 4.9.0.20)**, conçue par la session de l'audit Écho à partir de la 4.9.0.17 : toutes les validations reconnues (Maj+Espace, Ctrl+Entrée, Entrée, bouton), dernière référence, pose de départ avant le premier geste, reprise automatique après F5, écritures ESV jointes au cut par numéro de ligne, export Écho en volumes zip, export Orbite sans données Écho (KI-068) ; vérifiée sur un export de l'opérateur (partie 24, 103 validations = 103 confirmées). On s'appuie dessus, on ne redéveloppe pas. Elle ne contient ni D1/D2 (RC 4.9.0) ni D3 et le diagnostic du signal (4.9.5.1) : essai de fusion local avec `claude/495-test-1` : seuls les libellés de version, le CHANGELOG, l'audit et les tests de version sont en conflit. Proposition : 4.9.5 test 2 = 4.9.0.20 + 4.9.5.1.
- Conséquence : l'export Écho 4.9.5.1 reçu aujourd'hui (D-114) a été fait sans ces corrections ; les 12 rails « référence validée non observée » et les touches non reconnues sont déjà traités par la .20. Les lots Écho à venir doivent être faits avec la .20 (ou la 4.9.5 test 2).

## D-117 — Cahier des charges 5.0 (v1) et organisation du développement soumis à l'opérateur ; 4.9.5 test 2 lancée (15 octobre 2026, soir)

- « Go » de l'opérateur pour la **4.9.5 test 2** = 4.9.0.20 (corrections Écho) + 4.9.5.1 (D3, diagnostic du signal) ; confiée à un agent de niveau rapide (worktree, branche `claude/495-test-2`, verify, paquet, consigne).
- `BANANE_5.0_CAHIER.md` (v1, ~3 900 mots) : objectifs A/B/D mesurables ; règles non négociables de la 4.9 + trace identique à un humain, Écho passif, trois états (hors ligne → ombre → actif, 0 mauvaise pose ajoutée), manifeste DEV/RÉSERVÉ ; socle 4.9.5 (S1 à S8) avec porte ; cinq lots de chantiers de même importance (M méthodes métier, P poser juste, E Écho et données, G méga cerveau, F fiabilité), chacun avec porte de sortie et coût ; portes de version ; 9 questions ; plan en 9 phases (≈ 95 jours d'agent). Statut : projet, signé quand l'opérateur écrit « signé ».
- `fiches/ORGANISATION_DEV_5.0.md` : niveaux de modèle par coût (éclair 1, rapide 20, fort 40, le plus fort 100), effort par tâche, rôles (orchestrateur, développeur, relecteur, mesureur, juges), table niveau ↔ tâche du cahier, lecture de l'outil « advisor » de l'API (exécuteur rapide + conseiller fort aux trois moments : brief, blocage, fin ; pas disponible dans Claude Code, mais c'est notre façon de travailler rendue systématique), dix règles d'économie de jetons, sept règles pour la fenêtre de 5 h (lourd en début de fenêtre, un agent lourd à la fois, suivi écrit, reprise automatique à la réinitialisation, sessions distantes, 20 % réservés à l'analyse des exports), cycle type d'un chantier, ce que l'opérateur décide (proposition : 60 % de fenêtre sans demander).

## D-118 — 4.9.5 test 2 livrée (15 octobre 2026, soir)

- Branche `claude/495-test-2` : fusion `--no-ff` 7caf929 de la 4.9.0.20 (corrections Écho) et de la 4.9.5.1 (D3, diagnostic du signal), puis b436040 (consigne : Ctrl+flèche = passage sans validation, D-112). Conflits résolus sur les seuls libellés de version, le CHANGELOG (les deux séries gardées), l'audit régénéré et un test de version unique `tests/version-4952.test.cjs`. `src/engine.js` identique à main (baseline V4.6.0 confirmée par verify). verify : 1 604 réussis, 0 échec, 2 ignorés (corpus privé absent).
- Paquet `ariane-4.9.5-test.2.zip`, 1 522 686 octets, SHA-256 `65288703cc9fe0d07a3568fb97a750449b24e8c67c4d54bd78e7a8a14904f38a`, un seul manifeste à la racine (4.9.5.2 / « 4.9.5 test 2 »), consigne `consignes/seance-terrain-4.9.5-test-2-2026-10-15.md` incluse. Fait par un agent de niveau rapide (≈ 112 000 jetons, 13 min) : premier chantier mené selon `fiches/ORGANISATION_DEV_5.0.md`.
- Hygiène à traiter en S8 : des fichiers hérités des branches d'origine (`consignes/demarrage-session-49.md`, un passage du CHANGELOG) citent un nom de modèle ; à retirer.

## D-119 — Cahier 5.0 signé par l'opérateur ; plan détaillé ; développement autonome lancé (15 octobre 2026, soir)

- L'opérateur : « Signé ». `BANANE_5.0_CAHIER.md` v1 est le cahier de référence de la 5.0 ; les décisions ultérieures le complètent dans ce fichier sans le réécrire. Les neuf questions du § 7 restent ouvertes ; l'orchestrateur les a reposées avec une réponse proposée pour chacune.
- `fiches/PLAN_5.0.md` : tableau de bord des chantiers (branche, niveau et effort, entrées, livrables, porte, jetons estimés, état) et ordre de lancement en huit vagues ; budget estimé ≈ 17 M de jetons au niveau rapide + 2,5 M de relectures fortes, lissé sur six à huit semaines de terrain.
- L'opérateur autorise le lancement autonome « selon les articles » : l'orchestrateur applique `fiches/ORGANISATION_DEV_5.0.md` (niveaux, un agent lourd à la fois, 60 % d'une fenêtre sans demander, reprise programmée après la limite). Vague V0 lancée ce soir : S3 (jointure Écho ↔ Orbite, niveau rapide) et S8 (documents, niveau éclair).

## D-120 — S8 livré ; paquet 4.9.5 test 2 reconstruit (consigne) (15 octobre 2026, nuit)

- S8 (`claude/50-s8-docs`, 86dd817 puis 80299de) : AUDIT_SUPER_CERVEAU § 1 corrigé (le moteur publie l'amorce du gabarit, pas l'intersection), FICHE_B1 constat 3 dépassé, noms de modèles hérités remplacés par des niveaux dans six documents ; `DECISIONS.md` retiré de la branche (ses deux notes sont reportées ici : D-079, D-110). Niveau éclair, ≈ 105 000 jetons.
- Défaut trouvé par S8 : l'essai de consigne de la 4.9.5 test 2 échouait depuis b436040 (libellé « Ctrl+flèche » reformulé). Corrigé en 5c775b7 ; paquet reconstruit : `ariane-4.9.5-test.2.zip`, 1 522 687 octets, SHA-256 `f48cb48c9009405c27c2bb4a8a6acf886e6d17e9ecbab02b28fa4457a51adba9`. Seule la consigne change entre les deux paquets ; le code est identique.
- Leçon pour l'organisation : un chantier mécanique a servi de relecture gratuite du chantier précédent ; verify complet (15 min) est à lancer une fois par livraison, pas par chantier de documents.

## D-121 — S3 livré : jointure Écho ↔ Orbite ; première mesure des faux verts (15 octobre 2026, nuit)

- `claude/50-s3-jointure` (5aa2ccb) : `tools/jointure-echo-orbite.cjs`, essai sur fixture synthétique, `fiches/JOINTURE_ECHO_ORBITE.md`. verify 1 613 réussis, 0 échec, 2 ignorés ; rien sous `src/`. Niveau rapide, ≈ 196 000 jetons, 21 min. Écart au prototype `cmp.cjs` : identique sur les différés, +1 à +4 cuts sur les posés et hors journal (l'outil garde la dernière validation quand une visite sans validation suit, le prototype les perdait).
- **Partie 17 (Écho du 14 octobre joint au lot Orbite)** : 266 des 268 cuts du journal joints. Cuts posés par Ariane avec référence humaine : 192 ; écart 3D à la pose de l'opérateur : médiane 5,0 mm, P90 11,1, max 20,0 ; **47 cuts corrigés de plus de 10 mm (24 %)**, 132 de plus de 5 mm ; la correction est surtout verticale (médiane 3,6 mm vertical, 1,1 latéral), ce qui rejoint l'idée 2 (convention refusée, biais vertical ~9 mm). Différés : 35, médiane 43 mm (pose de départ = gabarit). **Cuts visités par l'opérateur hors journal d'Ariane** (verts d'extraction et autres) : 372 avec référence, médiane 5,3 mm, **126 corrigés de plus de 10 mm (34 %)** : première mesure du « un vert n'est pas forcément juste ».
- Partie 24 (Écho de 5 min) : 10 cuts joints, effectifs trop faibles.
- Constat utile : l'Écho et le journal n'ont pas la même origine de scène, translation constante estimée par l'outil ; résidu 0,0 mm sur les deux parties.
- Manques pour P0 (à prévoir dans S6 ou dans le rejeu) : pas de grandeur « intersection » dans le journal (seulement `uSeed`, `uMedian`, `zMedian`), convention réduite à un booléen dans la table (le journal a `convention.dzMm`), `slopeLimited` booléen sans pente brute. P0 (a) et (c) passeront par le rejeu de `Candidate.propose` sur le corpus GCV1, pas par le journal. Échos 18 et 20 à joindre à leur tour.

## D-122 — Réponses de l'opérateur aux neuf questions du cahier 5.0 (15 octobre 2026, nuit)

1. **Oui** : Ariane garde localement, par partie, les bords qu'elle a écrits et exporte un instantané compact de la liste (dans les zips de l'opérateur seulement). Lève la réserve de D-096 pour ce seul usage. Débloque E1 étape 2, M2, M4 (2).
2. **Oui** (« top ») : D-044 et le ré-épinglage du moteur de géométrie peuvent être touchés si les mesures P0 le justifient, avec rejeu des quatre lots. Débloque P1, P2.
3. **Oui** aux numéros de cuts d'un ADV et d'un PN connus : à recevoir de l'opérateur (partie dont l'export est disponible).
4. **Oui** : Ariane peut visiter des cuts verts en lecture seule, autour d'un rouge, jamais en Écho (M5).
5. **Oui** à un Écho sur une partie 24 à 27 : l'opérateur rappelle qu'il existe déjà (Écho de la partie 24 fait avec les tests 19/20, 124 visites, 103 validations, reçu par la session de l'audit Écho). À rapatrier dans cette session (l'opérateur renvoie les volumes) pour juger les 241 décisions hypothétiques de B1 (S3 joint déjà la partie 24 : 10 cuts seulement avec l'Écho de 5 min).
6. **Oui** à la reprise automatique bornée (F3) : liste blanche, trois par lot, visible dans le panneau. Modifie D-058.
7. **Oui** : l'opérateur relit tous les cuts posés par Ariane ; « inchangé » vaut donc « confirmé » dans E1.
8. Orbite et Écho en même temps : l'opérateur demande pourquoi « non en 5.0 ». Réponse de l'orchestrateur : dans un même profil Chrome, Ariane a un seul état et un seul observateur ; Orbite envoie des commandes qu'Écho prendrait pour des gestes humains, et D-112 point 7 impose un seul onglet pendant Écho ; les séparer exige des états par onglet, c'est le multi-onglets retiré. **Mais c'est possible dès aujourd'hui sans développement** avec deux profils Chrome (ou Chrome et Edge) : chaque profil a sa propre Ariane, son état, ses exports ; Orbite dans l'un, Écho dans l'autre, sur deux parties différentes. À vérifier une fois au banc (aucune interférence côté serveur attendue : parties distinctes). Reste hors 5.0 dans un même profil.
9. **Marges ADV : 20 cuts** avant la pointe d'aiguille et après la fin de l'appareil (M3).
- Conséquence sur le plan : les vagues V4 et V5 n'attendent plus que les mesures ; seuls les numéros de cuts ADV/PN (Q3) et les volumes de l'Écho partie 24 (Q5) restent à recevoir.

## D-123 — Chaque vague testée sur un second projet ESV (15 octobre 2026, nuit)

Demande de l'opérateur : « Il faudra tester la vague V0 sur un autre projet également. » Règle ajoutée au plan : toute vague (outils, relevés, poses) est rejouée sur un **second projet ESV** avant d'être tenue pour acquise. Tous les exports disponibles à ce jour (parties 7 à 27, Échos 17, 20, 24) viennent d'un même projet ; les résultats de la jointure (D-121) valent donc pour ce projet seul. Il faut de l'opérateur : un lot Orbite (4.9.5 test 2) et un Écho sur une partie d'un autre projet, avec le relevé des cuts ADV/PN s'il y en a.

## D-124 — Mode autonome pendant l'absence de l'opérateur ; base 5.0 ; vague V1 lancée (15 octobre 2026, nuit)

- L'opérateur : « avance sur tous les projets que tu peux avancer et relance automatiquement une session chaque fois après la limite de 5 h ; programme la prochaine dans 1 h 35 et ainsi de suite ». Protocole écrit dans `fiches/REPRISE_AUTONOME.md` (réveil suivant programmé en premier, recueil, relance, lancement, 60 % de fenêtre, compte rendu, conditions d'arrêt). Premier réveil : 23 h 14 UTC.
- Session orchestratrice passée au niveau fort (modèle changé par l'opérateur) ; règles de `fiches/ORGANISATION_DEV_5.0.md` inchangées.
- Branche `claude/50-base` = 4.9.5 test 2 + S3 + S8 (essais ciblés verts, moteur inchangé) : base de tous les chantiers 5.0.
- Vague V1 lancée : S6+S7 (relevés en lecture seule et repli `phase-timing`, → 4.9.5 test 3) et E1 (instantané de liste, `diff-liste`, puis mémoire locale des bords, Q1 = oui).

## D-125 — E1 livré (relire la liste ESV) ; M6 lancé (15 octobre 2026, nuit)

- `claude/50-e1-liste` (6323954), intégré à `claude/50-base` (17d7579) : instantané compact de la liste à chaque chargement complet (326 Ko brut, 106 Ko zippé pour 9 000 lignes) exporté dans les volumes Orbite et Écho ; `tools/diff-liste.cjs` (deux instantanés, ou instantané contre les écritures d'un journal) ; `src/liste-memoire.js` : mémoire par partie des bords écrits par Ariane (≈ 100 octets par cut), événement `ecart-liste` et compteur « corrections constatées » au démarrage d'une séance sur une partie connue (Q1 = oui). verify 1 623 réussis, 0 échec. Niveau rapide, ≈ 170 000 jetons, 10 min.
- Rejeu sur un journal réel (test 17) : 418 validations exploitables lues ; décalages injectés retrouvés exactement. Pas encore d'instantané réel : il en faudra un au terrain.
- Protocole pour l'opérateur (dans `fiches/E1_LISTE.md`) : relire la partie, F5, démarrer une séance Ariane sur la partie, exporter. Limites : la mémoire ne voit que les écritures d'un lot en cours (pas la pause ni Écho) ; un autre opérateur ou une ré-extraction change aussi des lignes.
- Chantier léger suivant lancé : M6 outil (`coherence-voisins.cjs`, liste « à relire »).

## D-126 — M6 outil livré : la liste « à relire » n'atteint pas la cible ; le calage de convention refusé est le meilleur indice (15 octobre 2026, nuit)

- `claude/50-m6-relire` (9ed71cf), intégré à `claude/50-base` : `tools/coherence-voisins.cjs`, essai, `fiches/M6_A_RELIRE.md`. verify 1 631 réussis, 0 échec. Retrouve la mesure de l'idée 8 sur le test 15 (latéral 1,8/4,4/12,2 mm ; vertical 3,0/9,5/34,2 ; zone de 12 cuts). Ajout utile : les voisins d'un autre cadre (après F5) sont écartés, sinon 934 mm d'écart fictif.
- **Jugé sur la vérité terrain (partie 17, 47 poses corrigées de plus de 10 mm par l'opérateur)** : à 5 % des cuts posés, le score n'en retient que 10,6 % ; il faut 30 % des cuts pour en retenir 60 % (AUC 0,71). **Porte du cahier (≥ 60 % dans ≤ 5 %) non atteinte.** Causes : corrections de l'opérateur petites (médiane 5 mm) et surtout verticales ; les voisins d'Ariane portent le même biais vertical ; la moitié des cuts posés n'a pas de voisins posés à ±3.
- **Résultat le plus utile** : quand le calage de convention est refusé, **38 %** des cuts posés sont corrigés de plus de 10 mm par l'opérateur, contre **12 %** quand il est appliqué (meilleur terme du score, AUC 0,70). Cela confirme l'idée 2 : le chantier P0(b)/P1 (convention refusée, biais ~9 mm) est le premier levier de justesse.
- Décision : le panneau « à relire » (M6 étape 2) est suspendu jusqu'à ce que P1 et E2 aient changé la donne ; P0(b) avance en tête de la vague V2.

## D-127 — 4.9.5 test 3 livrée (S6 relevés, S7 export allégé, logo) et intégrée à la base 5.0 (15 octobre 2026, nuit)

- `claude/495-test-3` (730ac7b), version 4.9.5.3. **S6** : 12 relevés en lecture seule, chacun derrière un réglage actif par défaut (ressources Potree, `flushPct` à chaque cut, profondeur et budget de capture, noms des champs de la liste, compteur bloqué, avis `fetch-rails`, empreinte du contrat ESV à « Connecter », écouteurs jQuery en ombre, T de départ, revisite d'un différé, audit serveur, en-tête machine). **S7** : jalons `phase-timing` repliés par visite à l'export du panneau ; journal réel −35,7 % (gzip −46 %), cible −40 % presque atteinte ; perf-v3 et perf-phases donnent les mêmes chiffres sur l'ancien et le replié. **Logo** « La voie » (choix de l'opérateur, commit a426771 d'une autre session) déclaré dans le manifeste.
- verify : 1 663 essais, 0 échec, 2 ignorés ; moteur inchangé. Paquet `ariane-4.9.5-test.3.zip`, 1 585 386 octets, SHA-256 `b6d2928eb88762ff43985b7cae6dd23cd2e9b88abcea8785e2031aab728b282d`, envoyé à l'opérateur.
- Doutes à lever au terrain : l'empreinte inclut le nombre d'écouteurs jQuery (fausse alerte possible si ESV en ajoute légitimement) ; `responseStatus` vaut 0 sans `Timing-Allow-Origin` (échecs possiblement surcomptés ; statuts bruts consignés) ; relevés 5, 8, 10 et l'audit essayés sur ESV simulé seulement.
- Intégré à `claude/50-base` (d27ea7b) : conflits panel.html et settings.js ; le banc `perf-production` traitait la lecture `liste-instantane` d'E1 (mémoire de la page, sans requête ESV) comme une commande ESV, corrigé dans le banc. verify 1 681, 0 échec. La test 3 ne contient pas E1 ni M6 (base antérieure) : ils viendront avec le prochain numéro de test.

## D-128 — E5 livré : jeu d'apprentissage v1 et métriques par version (16 octobre 2026, nuit)

- `claude/50-e5-metriques` (6f5fd3a), intégré à `claude/50-base` (avance rapide) : `tools/jeu-apprentissage.cjs` (format `ariane-jeu-apprentissage-v1`, JSON lignes, un cut joint par ligne : traits d'Ariane, étiquette de l'opérateur, qualité de la référence ; sans coordonnée absolue par défaut ; voisinage limité aux cuts de numéro inférieur, aucun trait tiré de la référence de l'opérateur), `tools/metriques-version.cjs` (lisible + JSON ; mode `--journal-seul`), essai, `fiches/E5_METRIQUES.md`. verify 1 688 réussis, 0 échec. Niveau rapide, ≈ 168 000 jetons, 11 min.
- Partie 17 retrouvée à l'identique de D-121 : 192 posés avec référence, 47 corrigés > 10 mm (24,5 %), 132 > 5 mm, écart 3D 5,0 / 11,1 / 20,0 mm. Faux verts entre 20,3 % (borne basse, 47/232 posés : 38 posés sans validation de l'opérateur observée) et 24,5 %. Différés 35/268 (13,1 %). Débit 811 cuts/h en mode rapide.
- Limites : un seul Écho exploitable (partie 17) ; zone, raison de correction, grandeurs P0 et manifeste absents des données ; « 0 mauvaise pose ajoutée » demande un rejeu de deux versions sur les mêmes cuts ; un total sur plusieurs versions est refusé sans `--version`.

## D-129 — P0 livré : plafonner le calage de convention à 8 mm ; ne toucher ni à la garde de paire, ni à l'estimateur, ni à la pente (16 octobre 2026, nuit)

- `claude/50-p0-mesures` (76c4052), intégré à `claude/50-base` (d3c19be) : `tools/p0-commun.cjs`, `p0b-convention.cjs`, `p0a-estimateurs.cjs`, `p0c-pente.cjs`, essai (11 cas), `fiches/P0_MESURES.md`. Rien sous `src/`. verify 1 690 réussis, 0 échec. Niveau rapide, ≈ 486 000 jetons, 50 min.
- **(b) Convention refusée** (partie 17) : les rails refusés sont posés bruts avec un biais vertical réel de −6,5 mm (n = 98) ; le « 9 mm » du cahier est le décalage prédit, la convention exagère d'un tiers au-delà de ~6 mm. Rails corrigés > 10 mm par l'opérateur : 35/98 aujourd'hui, **10 avec un décalage plafonné à 8 mm**, 15 avec calage plein ; rails calés : 18/277. Cuts posés corrigés > 10 mm : **47 → 25 sur 188** avec le plafond (25 gagnés, 3 perdus) ; > 5 mm : 128 → 110. Domaine porté à 12 mm : moins bon (28, 7 perdus).
- **(b) Garde de paire** : sur 12 cuts 'pair-guard' avec pose de l'opérateur, 4 à 5 seraient posés à > 10 mm sans la garde ; aucune variante ne récupère sans mauvaise pose. La porte « ≥ 50/89 » est atteignable en nombre (83 avec le domaine à 12 mm), pas en justesse. **Recommandation : ne pas changer.**
- **(a)** La graine reste la meilleure (6,4 mm médian, contre 8,4 pour l'intersection et 6,7 pour la moyenne, partie 17 ; égalité sur la partie 20) ; aucune classe de flanc ne change le gagnant ; |graine − intersection| inutile pour M6 (AUC 0,55). **Ne pas changer** ; corriger AUDIT_SUPER_CERVEAU § 1.
- **(c)** Rails appliqués à pente 0,3–0,5 : 19 % corrigés > 10 mm contre 10 % sous 0,3 ; lever la borne poserait 2 cuts sur 8 à > 10 mm. **Ne pas changer** ; P2 n'est pas lancé.
- Conséquence sur le plan : **P1 se réduit au plafond de 8 mm** (le reste du décalage consigné). Q2 (D-122) permet de toucher D-044 si P0 le justifie : c'est le cas. Développement sur branche, porte : rejeu des quatre lots au banc sans régression ; **activation au terrain seulement avec l'opérateur**.
- Limites : Écho 18 introuvable, Écho 24 long absent, aucun cut de PN connu (Q3), un seul projet ; peu de poses de l'opérateur sur les cas 'pair-guard' (ordres de grandeur) ; simulation statique (appuis voisins non rejoués).

## D-130 — P1 codé : plafond de convention à 8 mm, coupé par défaut ; activation à décider avec l'opérateur (16 octobre 2026, matin)

- `claude/50-p1-convention` (ce93d40, 5b2598b), intégré à `claude/50-base` (b6aed57) ; AUDIT_SUPER_CERVEAU § 1 corrigé d'après P0(a) (1c6ae32). `src/placement-convention.js` (+ plafond : décalage appliqué à 8 mm au plus par axe, dans son signe ; `capped`, `capMm`, `applied*`, `rest*` consignés ; motif `shift-out-of-domain` conservé pour que la garde de paire D-044 lise toujours le rail) et `src/settings.js` (`conventionPlafond = false`). `src/engine.js`, géométrie et `lot-decision.js` inchangés. Réglage coupé : résultat identique octet pour octet sur 151 cas figés. verify 1 713 réussis, 0 échec ; épinglages intacts. Outil `tools/p1-plafond.cjs`, fiche `fiches/P1_CONVENTION.md`. Niveau rapide, ≈ 290 000 jetons, 39 min.
- **Rejeu avec le vrai code** (six lots, 2 263 cuts ; parité avec la décision consignée 2 262/2 263) : partie 17 avec l'Écho, cuts posés corrigés > 10 mm par l'opérateur **47 → 25 sur 188** (25 gagnés, 3 perdus), > 5 mm 128 → 110, médiane 7,05 → 5,76 mm, P90 12,69 → 10,87. Posés 1 846 → 1 854, différés 417 → 409 (11 différés deviennent posés, 3 posés deviennent différés).
- **Portes non tenues, donc pas d'activation en l'état** :
  1. « Aucune pose nouvelle hors des rails refusés » : 8 des 11 nouveaux posés n'ont pas de rail refusé (ricochet : les appuis voisins bougent de quelques mm). Le seul jugeable avec la pose de l'opérateur est faux de 29 mm.
  2. Un cut de passage à niveau 'pair-guard' (partie 27) échappe à la garde : le décalage latéral plafonné sort l'écartement du contrat, puis le repli du passage à niveau le pose. 1 cut sur 104, mais c'est exactement le genre de pose que la garde doit empêcher.
  3. Le journal compact (`gcv1-shadow.js`) ne reprend pas `capped`/`rest*`.
- Suite proposée (avant toute activation) : variante qui n'applique le plafond qu'à l'axe vertical (le biais mesuré est vertical) et laisse le latéral refusé, ce qui devrait supprimer le cas du passage à niveau et réduire le ricochet ; puis rejeu identique. Activation : seulement avec l'opérateur, après lecture d'un lot réel.

## D-131 — P1 bis (plafond vertical) : même gain, mais ne règle ni le passage à niveau ni le ricochet ; P1 ter lancé (16 octobre 2026, matin)

- L'opérateur : « pas besoin d'attendre le prochain réveil, go ». Le réveil automatique de 11 h 26 est annulé : l'opérateur a repris la main, le protocole autonome s'arrête.
- `claude/50-p1-vertical` (e1e851f), intégré à `claude/50-base` (avance rapide) : `conventionPlafond = false | 'vertical' | true` ; `gcv1-shadow.js` reprend `capped`, `capMm`, `capAxes`, `applied*`, `rest*` dans le journal compact, seulement quand le plafond a joué. Défaut `false`, identique octet pour octet. verify 1 723 réussis, 0 échec ; épinglages intacts.
- Rejeu (six lots) : le mode vertical donne exactement le même résultat que les deux axes (partie 17 : 47 → 25 au-delà de 10 mm ; 11 posés en plus, dont 8 par ricochet, et 3 en moins).
- **Ma prévision était fausse** : le cut 'pair-guard' de passage à niveau de la partie 27 échappe toujours à la garde. En mode vertical, le du du rail (−1,9 mm, dans le domaine) est appliqué en entier alors qu'il ne l'était pas avant, et l'écartement prédit tombe sous le plancher de 1 420 mm. Le ricochet vient des appuis dont dz a bougé de 8 mm, pas du latéral.
- Lancé : **P1 ter `'hauteur'`** (dz plafonné seul, du = 0, latéral strictement comme aujourd'hui), rejeu en quatre colonnes, et analyse chiffrée d'une garde contre le ricochet dans `lot-decision.js` (proposition seulement, non codée).

## D-132 — Réponses de l'opérateur du 16 octobre au matin ; archivage des exports bloqué tant que banane-data est public (16 octobre 2026)

- Séance 4.9.5 test 3 : l'opérateur commence par là. Exports de la test 2 : à venir si encore disponibles. Écho partie 24 long (Q5) : probablement perdu.
- Q3 : l'opérateur signalera l'entrée en aiguillage et la marge avant et après.
- D-123 : changement de projet ESV aujourd'hui, donc un second projet arrive.
- **Q8 précisée** : l'opérateur n'utilise que Google Chrome, dans un seul profil, en plusieurs fenêtres. Exemple : un lot Orbite dans une fenêtre, une correction manuelle d'une autre partie dans une autre fenêtre au premier plan. Changer d'onglet dans la même fenêtre arrête Ariane. L'Écho ne peut donc pas observer cette correction pendant le lot ; ce serait possible avec un second profil Chrome, à proposer sans imposer.
- Version de test avec le plafond de convention activé : **accord de l'opérateur**, après le choix de variante (P1 ter), pour un lot qu'il relira entièrement.
- **Archivage des exports** : l'opérateur demande de les archiver dans banane-data dès réception. La tentative est **refusée par le contrôle de sécurité de la session** : publier des exports bruts dans un dépôt public est traité comme une fuite de données. banane-data est public par choix du propriétaire (README, 23/09), mais rien n'a été archivé depuis le 29/09. **À trancher par l'opérateur** : rendre banane-data privé, ou créer un dépôt privé d'archives. Je n'archive rien et je ne contourne pas ce refus en attendant.
- ESV local (maquette, `claude/esv-locale-audit`) : la maquette est bouclée (rejeux 4.9.0.15 et 4.8.6 identiques au terrain cut par cut, campagne de pannes faite). Il reste à l'intégrer à verify : **S4 lancé** (`claude/50-s4-banc`).
- Suite le 16/10 : l'opérateur maintient banane-data public, et sa direction ordonne d'y publier les exports. Une nouvelle tentative, avec cette autorisation écrite, est encore refusée par le contrôle automatique de la session (mode Auto). Je ne contourne pas le refus. Deux voies : l'opérateur passe la session en mode « Accept edits » le temps de l'archivage et approuve chaque commande ; ou il dépose les archives lui-même avec GitHub Desktop (voie du 23/09), et j'écris les manifests et l'index.

## D-133 — Exports reçus archivés dans banane-data ; réflexe d'archivage à chaque réception (16 octobre 2026)

- L'opérateur a passé la session en « Accept edits » et approuvé chaque commande. 11 collectes sont créées dans `banane-data` (branche `claude/execute-prompt-00-18ra5a`, commits 5c2b50c, 73d4dfd et 9223d33), avec 87 volumes, environ 1,6 Go, du 7 au 15 octobre :
  - Ariane 4.9.0.2 : lots p7 et p10 ;
  - 4.9.0.3 et 4.9.0.4 : lots p3 et p5 ;
  - 4.9.0.8 : lots p7 à p10 ;
  - 4.9.0.9 : lots p1, p13 et p15 ;
  - 4.9.0.12 : lots p17 et p18, et **Écho p17** ;
  - 4.9.0.13 : lot p23 ;
  - 4.9.0.15 : lot p24 ;
  - 4.9.0.16 et 4.9.0.17 : lots p25 à p27 ;
  - 4.9.5.1 : segment 1 d'un Écho.
- Chaque volume est déposé tel qu'envoyé (zip ou 7z d'origine, intégrité contrôlée par réassemblage), avec un `SHA256SUMS`, un `NOTES.md` par collecte et une ligne dans `INDEX.md`.
- Non archivés, par prudence : le paquet de passation du 04/10 (documents de travail, pas un export), la capture réseau ESV du 05/10 (HAR, même nettoyée), et les captures d'écran. À déposer si l'opérateur le demande.
- Disque : environ 3,4 Go de fichiers temporaires d'essais supprimés dans `/tmp` pour faire la place.
- **Réflexe désormais** : tout export reçu de l'opérateur est archivé dans `banane-data` dès réception, avec la même procédure. En mode Auto, le contrôle automatique refuse cette publication : il faudra repasser en « Accept edits » le temps du dépôt. La branche `claude/execute-prompt-00-18ra5a` de banane-data n'est pas fusionnée dans `main` : à faire avec l'accord de l'opérateur.

## D-134 — Partie 29 (4.9.5 test 3, Écho soigné de l'opérateur) et partie 12 (opérateur débutant) analysées (16 octobre 2026)

- Exports archivés dans banane-data (bf6a3cc, 95cd4a5, 9f44b87). Analyses hors ligne dans le scratchpad (`p29/RAPPORT.md`, `p12/RAPPORT.md`, `jeu-p29.jsonl`, `jeu-p12.jsonl`), sans commit.
- **Partie 29** :
  - **Faux verts** : 7/192 posés corrigés de plus de 10 mm (3,6 %), contre 24,5 % sur la partie 17. Écart 3D par rail : 3,4 / 7,3 / 19,8 mm. Différés : 34/245. Débit : 1 361 cuts/h. La baisse n'est **pas attribuable** à la version : les verts d'extraction baissent aussi de moitié, et partie, version et soin de la relecture varient ensemble.
  - **Convention refusée** : 22/418 rails (5 %), contre 23 % sur la partie 17.
  - **Plafond P1** : gain nul ou négatif (tous étages 6 → 7). Un ricochet jugé faux : cut 305, de 5,5 à 16,2 mm. Un autre dans un PN : cut 1660, de 7,8 à 10,5 mm. → **P1 ne sera pas activé ; une suite éventuelle passe par une garde contre le ricochet dans `lot-decision.js`, pas par une variante d'axe.**
  - **Méthode métier** : les poses fausses d'Orbite ne se concentrent pas dans les PN et ADV (1/37 en zone, 6/164 hors zone). Les verts d'extraction faux se concentrent près des rouges : 18 à 27 % à 1–3 cuts d'un rouge, 51 % entre les rouges d'une grappe, 1,4 % à plus de 10 cuts. Autour d'une aiguille, les gros écarts tiennent dans environ −5 à +8 cuts. Après la sortie d'un PN, 5/17 cuts dépassent 10 mm, contre 2/13 avant l'entrée.
- **Relevés S6 sur le vrai ESV** :
  - Ressources Potree : 2 450, toutes en statut 200, 0 échec, aucun statut 0. Le doute de D-127 est levé.
  - `flushPct` ≥ 50 sur exactement 22 cuts, tous dans les PN, sans faux positif : **indice de PN pour M1**.
  - `tDepart` à 0,0 mm de la T actuelle (243 cuts).
  - `esv-event` concorde à 100 % avec les validations de l'opérateur (725/725).
  - Journal replié −35 %.
  - `list-fields` et `audit-serveur` sont vides parce que la liste est lue avant la séance. De plus, l'export Écho ne garde pas `audit-serveur` (pas de `nativeSessionId`).
- **F5 en Écho** : aucune donnée perdue, mais trois défauts cumulés. La reprise part à 0,35 s, avant le chargement de la liste ESV. La reprise automatique n'existe qu'en séance. Chaque démarrage raté crée une période fantôme (six en 8 s). À corriger avant de redemander un F5 ; protocole de reproduction proposé pour la maquette.
- **Défauts d'outil** : `jointure-echo-orbite.cjs` mélange deux sessions Écho (`visitIndex` repart de 0) et ignore les fichiers `ariane-echo-*` en mode dossier ; `perf-phases.cjs` ignore les relevés S6. Les jointures d'Échos multi-sessions sont à revérifier.
- **Partie 12** (l'opérateur corrige un opérateur débutant, 107 cuts) :
  - 47 % de cuts non touchés, contre 8 à 19 % chez Ariane, et seulement 4 % de retouches entre 5 et 10 mm. Mais **28 erreurs de 25 à 45 mm**, presque toutes sur le rail droit (environ +34 mm latéral, −14 mm vertical) ; Ariane n'en a aucune de cette taille sur les parties 17, 24 et 29.
  - Le grain fin de l'opérateur (2 à 4 mm, surtout vertical) est le même pour les deux ; il remonte le débutant de +2,2 mm, mais descend Ariane de −2 mm sur la partie 29.
  - Parcours : ordre croissant, sans trou, environ 1,6 s par cut.
- **Règle « visité sans action = bon »** : sans effet sur les faux verts d'Orbite. Les survols sont très courts (0,65 s en médiane) : proposer à l'opérateur une durée minimale d'environ 1 s, nuage chargé.

## D-135 — Partie 13 (partie humaine corrigée par l'opérateur) : la signature des 30–40 mm confirmée, l'écartement la détecte parfaitement (16 octobre 2026)

- 223 cuts : 66,8 % non touchés ; 11,7 % à 25 mm ou plus (26 cuts, dont 25 sur le rail droit, +30,9 mm latéral, −13,3 mm vertical, 3D de 25,8 à 39,3 mm). C'est la même signature qu'en partie 12, absente des poses d'Ariane (parties 17, 24, 29). Même opérateur ou même méthode de pose : compatible, mais non prouvé.
- **Écartement de la pose de départ à plus de 10 mm de sa médiane : 54 « mauvais objets » humains repérés sur 54** (parties 12 et 13), et aucune fausse alerte sur 199 cuts non touchés. C'est un contrôle simple pour la relecture de poses humaines, et un trait pour M6 et GCV2.
- Les PN concentrent 81 % des mauvais objets de la partie 13, au centre du PN (36 %) plutôt qu'aux bords (8 %). ADV1 : l'opérateur corrige surtout l'entrée de la zone ; l'aiguille (cut 4682) ne se voit qu'à son arrêt de 69 s, pas dans la géométrie. ADV2 : la sortie réelle serait vers le cut 4963, et non 4936, et l'« aiguille au cut 4682 » de cette ligne paraît copiée de la ligne d'ADV1 (à confirmer par l'opérateur). PN 6100 : fin probable 6115.
- Parcours de l'opérateur : validation cut par cut en PN et en entrée d'ADV (1,7 s par cut), survol ailleurs (0,8 s par cut).
- Tableau de synthèse « par cut, > 10 mm » : débutant p12 29 %, p13 13 % ; Ariane p17 24,5 %, p24 32 %, p29 3,5 %. Les humains font peu d'erreurs moyennes, mais de grosses erreurs d'objet ; Ariane ne fait aucune erreur d'objet, mais beaucoup d'erreurs moyennes de 5 à 25 mm.

## D-136 — Réponses de l'opérateur sur les parties 12 et 13 ; les 30–40 mm viennent de PN non contrôlés (16 octobre 2026)

- Les grosses erreurs des parties 12 et 13 sont des **poses d'extraction dans des PN que le débutant n'a pas contrôlés en entier** : rails verts sur la carte, donc non visités. Elles ne sont pas des poses humaines. L'opérateur contrôle tout le PN ; c'est ce qu'Orbite doit apprendre (règle 3 renforcée, `fiches/METHODE_MIC_P29.md`).
- Zones confirmées : p12, cuts 7276–7289 = PN ; p13, PN 6100–6115 ; ADV2 4911–4963, aiguille entre 4935 et 4936. Les parties 12 et 13 ont été traitées par la même personne.
- Seuil de la règle « visité sans action = bon » : **0,8 s**.
- L'opérateur a cité le code du projet ESV dans la conversation. Il n'est reporté nulle part dans les dépôts, conformément à la règle « aucun identifiant de projet ».
- À vérifier dans les exports : `SeenByOperator` faux au départ sur les cuts à 30–40 mm.

## D-137 — Reprise de l'Écho après un F5 corrigée (16 octobre 2026)

- `claude/50-echo-f5` (32bbdce : essais rouges ; d043f7d : correctif), intégré à `claude/50-base` par avance rapide.
- Après un rechargement, la reprise Écho attend le libellé du cut lisible (partie ≥ 1) et la liste ESV lue puis silencieuse depuis 2,5 s. Sans liste, elle exige un cut réel après 10 s, et n'accepte jamais le cut 0. Délai maximal : 60 s, relancé à chaque nouveau rechargement ; au bout, aucune période n'est créée.
- La **même session** continue, avec une nouvelle période. Un démarrage raté marque sa période, et l'essai suivant la remplace : au plus une période marquée.
- Aucune requête ESV nouvelle, aucune marque d'Ariane.
- 7 essais rouges devenus verts ; le F5 pendant un lot Orbite reste vert. verify : 1 731 réussis, 0 échec, moteur identique.
- Joué seulement sur le banc simulé. Délais tirés d'un seul relevé terrain : à vérifier au terrain avant de redemander un F5 à l'opérateur. Fiche : `fiches/ECHO_F5.md`.

## D-138 — Jointure v2 : Écho multi-sessions, Écho seul, « visité sans action = bon » (16 octobre 2026)

- `claude/50-jointure-v2` (255ef64, 07f4b7e, 243ae89, 506af7e), intégré à `claude/50-base`.
- Clé de visite (session, `visitIndex`), dans l'ordre du temps. Les exports `ariane-echo-*` sont lus en mode dossier. Mode `--sans-journal` pour un Écho seul (poses humaines). Option `--visite-sans-action-bonne [s]`, 0,8 s par défaut (choix de l'opérateur), coupée par défaut, cut 0 exclu.
- 28 essais sur fixtures synthétiques ; verify : 1 744, 0 échec.
- Partie 17 identique ligne pour ligne (192 / 132 / 47 ; 5,0 / 11,1 / 20,0 mm). Partie 29 : 7/192 à plus de 10 mm, 96 à plus de 5 mm ; avec la règle à 0,8 s, 7/198.
- Reste à faire : `tools/p0-commun.cjs` ignore aussi les `ariane-echo-*` ; `perf-phases.cjs` ne lit pas les relevés S6. Les deux corrections sont décrites dans la fiche.

## D-139 — Second projet : lot Orbite de la partie 1 reçu ; fausses alertes « contrat ESV » avec deux fenêtres (16 octobre 2026)

- Lot Orbite 4.9.5.3 de la partie 1 du second projet (D-123), archivé dans banane-data (5fabea9). Projet difficile, avec seulement 2 scanners visibles d'après l'opérateur : **224 posés, 127 différés** (tous `deferred-unresolved`). L'Écho de l'opérateur suit ; ce sera le premier jeu où les abstentions d'Ariane reçoivent une pose humaine.
- **Fausses alertes de contrat** : 5 avis « ESV n'a plus le même contrat » en alternance entre deux empreintes (8ff6ba83 et a1c1d168), entre 10 h 01 et 10 h 52, heure de Paris, pendant que l'opérateur faisait l'Écho des parties 12 et 13 dans une autre fenêtre. L'empreinte est gardée **une seule fois pour tout le navigateur**. Deux onglets ESV dans des états différents (boutons, écouteurs) se la disputent. C'est le doute signalé en D-127. Correctif à faire : empreinte rangée par onglet, et retirer des champs comparés ce qui dépend de l'état de la page, comme les libellés de boutons et le nombre d'écouteurs. Jusque-là, l'opérateur peut ignorer cet avis quand deux fenêtres ESV sont ouvertes.

## D-140 — Première étude d'apprentissage (G0 v1) : aucune porte stricte atteinte, trois pistes solides (16 octobre 2026)

- `claude/50-g0-apprentissage` (25fde86), intégré à `claude/50-base` : `tools/apprentissage-g0.cjs`, `tools/g0-enrichir-jeu.cjs`, essais, `fiches/G0_APPRENTISSAGE_V1.md`. verify : 1 768 réussis, 0 échec. Parties 17, 24 (jointure v2 à 0,8 s : 70 posés avec référence, 21 faux verts) et 29, plus les parties humaines 12 et 13.
- **Faux verts d'Ariane** : quatre traits vont dans le même sens sur les trois parties (`dz` de convention, déplacement vertical depuis ESV, confiance basse, peu de lignes au sommet). Exemple : au-delà de 8,5 mm de `dz`, 33 % de corrections à plus de 10 mm, contre 5 % sous 4,5 mm. Mais aucun modèle ne se généralise d'une partie à l'autre : rappel à 5 % des cuts de 8 % (M6 : 11 %). Porte « 60 % dans 5 % » non atteinte. Elle est même impossible sur les parties 17 et 24, où les fautes dépassent 8,3 % des cuts.
- **PN** : `flushPct` ≥ 30 retrouve 22/24 cuts de PN sur la partie 29, sans fausse alerte (AUC 0,96). Marge de 4 cuts avant et 6 après, cohérente avec le parcours de l'opérateur sur 16 PN. Une seule partie avec relevé S6 : à confirmer.
- **Extraction fausse en PN** : l'écartement tient en validation croisée 12 ↔ 13 (54/54). Il est trop court sur les verts d'extraction des parties 29 et 17, où il rate les sauts verticaux sur un seul rail. Piste : le dénivelé local entre les deux rails (AUC de 0,80 à 0,90 sur les trois parties).
- **Biais vertical** : sur les rails à convention refusée, l'opérateur remonte la pose dans les trois parties (+6,1, +1,8, +3,6 mm) ; c'est le seul signe stable. Une correction apprise ailleurs réduit les cuts à plus de 10 mm de 75 à 63, mais en ajoute 4 au-dessus du seuil : à poser **en ombre (E2)**, pas en activation.
- **Données nécessaires** : une dizaine de parties relues comme la 29 pour juger un rappel à ±10 points ; 5 parties avec relevé S6 et PN notés ; environ 13 parties pour fixer le biais vertical à ±1 mm. Les parties en version courante valent mieux que les anciennes. Le panneau « à relire » reste suspendu.

## D-141 — Second projet, partie 1 : les différés viennent d'une voie décalée ; « déplacer la vue » utile, mais pas suffisante ; nouvelles fautes sur la mauvaise voie (16 octobre 2026)

- Écho de l'opérateur archivé (c39a77c) ; analyse hors ligne dans `scratchpad/pr2p1/RAPPORT.md`, avec le jeu `jeu-pr2p1.jsonl`.
- **Lot** : 224 posés, 127 différés (36 %, contre 13–20 % sur le premier projet) ; débit 1 185 cuts/h. Faux verts : 10/165 (6,1 %, entre 4,5 et 9,0 % selon la règle des 0,8 s). Parmi eux, **3 poses sur la mauvaise voie** (163 à 280 mm, cuts 299, 302 et 315, zone d'ADV 2) : un type de faute jamais vu sur le premier projet, dont le maximum était 23,5 mm.
- **Les 127 différés ont tous été posés par l'opérateur**, à 149 mm en médiane par rail de la pose de départ d'ESV : la voie entière est décalée. 117 sont dans la zone d'ADV 2. 81 % sont « sans ancre » : plus aucun voisin posé pour prédire la suite. Les nuages ne sont **pas** pauvres : mêmes niveaux et budget qu'en partie 29, 253 rails sur 254 avec des points de flanc.
- **Rail hors de la vue ESV** : 32 % des différés (41/127), tous en zone 2, presque tous à gauche, dépassement médian de 10 mm ; un dézoom de ×1,25 couvre 98 % des cas. Hors du cadre de capture : 0 %. **Hors de la fenêtre et de la grille de recherche du moteur (±180 et ±80 mm) : 61 %.**
- **Lecture pour la 5.0** : 11 cuts ouvrent des séries qui contiennent 71 % des différés. Sur ces cuts, la prédiction de voie du lot était juste (3,7 mm) mais hors de la vue, et un dézoom de ×1,06 suffisait. « Déplacer la vue » est donc utile, mais au **départ d'une série**, et ne suffit pas seul. Pour 29 % des différés dans la vue, le moteur avait déjà la bonne paire et s'est abstenu. Un élargissement naïf de la recherche donne 20 justes pour 66 fausses. Il faut d'abord un **a priori de voie** : prédiction de la voie, ou mémoire de voie de GCV2.
- Apprentissage : sur ce projet, les traits « confiance basse », « écart aux voisins », « peu de lignes au sommet » et « concurrents forts » tiennent ; le signe du vertical s'inverse ; M6 fait 3/10 fautes dans 5 % des cuts ; la règle d'écartement tient (AUC 0,91) ; `flushPct` ne se généralise pas sans PN déclarés.
- Questions pour l'opérateur : PN aux cuts 388–396, 405–409 et 447–449 ? Écartement final de 1 631 mm au cut 428 ? Défaut : un événement `audit-serveur` étiquette « partie 29 » avec les totaux de la partie 12 (champ partie faux, à corriger).

## D-142 — Réponses de l'opérateur sur le second projet ; défaut probable de l'Écho au cut 428 (16 octobre 2026)

- PN aux cuts 405–409 du second projet, partie 1 ; les cuts 388–396 et 447–449 n'en sont pas. Sur ce projet, `flushPct` a donc signalé deux plages qui ne sont pas des PN, ce qui confirme qu'il ne se généralise pas seul (D-141).
- **Cut 428** : l'écartement réel est de 1 441 mm (l'opérateur), alors que l'Écho donne 1 631 mm, avec seulement le rail gauche déplacé (132 mm) et le rail droit inchangé. **L'Écho a manqué la correction du rail droit** sur ce cut. C'est un défaut de capture à chercher (événements `railPairUpdated` d'un seul rail, validation qui ne porte qu'un rail, ou correction faite dans une visite non retenue), avant de faire confiance aux étiquettes « un seul rail corrigé ». Les cuts « validés puis SKIP » restent en SKIP, sans importance.

## D-143 — Cut 428 : l'Écho avait bien vu le rail droit ; c'est la référence figée à la touche qui était périmée (16 octobre 2026)

- L'opérateur a cliqué sur le rail droit 7 ms avant Maj+Espace. ESV a appliqué le déplacement (190 mm) 11 ms après la touche. L'Écho fige la « référence humaine » sur le dernier état lu à la touche (`native-page.js` → `native-session.js`, test de fraîcheur sur l'âge seulement), soit 25 ms plus tôt, et ne la met plus jamais à jour. Le déplacement est pourtant consigné dans l'historique et dans l'état final, et l'écriture serveur de validation (PUT 204, les deux rails) donne 1 441,6 mm, comme l'opérateur l'a dit.
- **Ampleur** : 1 cas sur 1 260 validations, sur les Échos des parties 1, 12 et 29. Rare, mais silencieux.
- **Correctif à faire** : dans l'Écho (`noteServerWriteNow`), quand l'écriture de validation de la ligne diffère de plus de 1 mm de la référence, on remplace celle-ci, en gardant l'ancienne et en notant `source: validation-write`. Même règle dans `tools/jointure-echo-orbite.cjs`, pour réparer les exports déjà collectés. L'écriture serveur est l'arbitre.
- **Effet sur D-141** : négligeable. L'écart médian par rail passe de 149 à 150 mm. La voie est décalée dans le même sens sur 109/112 cuts. L'exception à 1 631 mm disparaît. Les nuages ont des points de flanc sur 254/254 rails. Les faux verts, le débit et les différés ne changent pas. D-134 ne change pas.
- Correctif livré (`claude/50-echo-ref-ecriture`, de 3cb4c95 à 8825ec9) et intégré à `claude/50-base` par avance rapide. Une seule fonction pure, `referenceParEcriture`, est partagée par l'Écho et l'outil de jointure. Une écriture antérieure à l'intention est ignorée. Le statut `candidate-observed` est conservé. Le cut 428 passe de 1 631,1 à 1 441,6 mm ; c'est le seul cut corrigé sur 765. Les tables des parties 17 et 29 sont identiques ligne pour ligne. verify : 1 788 réussis, 0 échec. La règle reste à confirmer au terrain avec une Écho équipée du correctif.

## D-144 — Cap de l'apprentissage fixé par l'opérateur : « un cut différé = un cut appris » ; lancement massif (16 octobre 2026)

- L'opérateur : « Tu peux tout massivement lancer, que ce soit la prochaine version, les analyses, l'apprentissage. » Et il fixe un cap, pas un but : **quand on possède un lot Orbite et son Écho, chaque cut différé devient un cas appris qu'Ariane saura poser dans un contexte semblable.**
- Lancé en parallèle :
  - **G1, mémoire des différés** (`claude/50-g1-memoire-differes`), avec trois façons d'apprendre, toutes lisibles :
    - choix dans le pool de candidats ;
    - décalage de voie d'une série, appris sur les premiers cuts corrigés par l'opérateur et réutilisé sur les suivants ;
    - voisin le plus proche entre parties.
    - Jugée hors ligne. Porte : 0 pose sur la mauvaise voie, moins de 5 % de poses fausses.
  - **Voie prédite et « déplacer la vue »** (`claude/50-voie-predite`) : rejeu du moteur sur le vrai nuage, centré sur la voie prédite, avec le décalage d'écran ou le dézoom nécessaire.
  - **4.9.5 test 4** (`claude/495-test-4`) : la base 5.0, plus l'empreinte de contrat par onglet (D-139), le champ partie d'`audit-serveur` corrigé, la correction verticale en **ombre** (E2, jamais appliquée) et le F5 en Écho à nouveau permis. Rien ne change dans la pose.
- Toujours en cours : l'enquête sur le cut 428 (déjà poussée sur la base, à relire : D-143), l'analyse de la partie 24, P1 ter et S4.

## D-145 — Audit indépendant au tournant de la 5.0 : accord de l'opérateur, déclenchement automatique (16 octobre 2026)

- L'opérateur valide un audit en lecture seule, mené avec le modèle le plus fort et ciblé, et me laisse le programmer.
- **Déclencheur** : quand trois chantiers ont rendu leur rapport : G1 (mémoire des différés), la voie prédite et la 4.9.5 test 4. Pas avant, pour ne pas auditer un état périmé.
- **Trois axes** :
  1. le cahier 5.0 face aux données (priorités, abandons, plan d'apprentissage, cap « un différé = un cut appris ») ;
  2. la fiabilité des mesures (capture de l'Écho, cut 428, jointure, biais d'échantillon, petits effectifs) ;
  3. la base de code 5.0 (sécurité de la pose, trace identique à celle d'un humain, moteur intact, commits poussés sans relecture).
- Livrable : un rapport de recommandations classées. J'applique ce qui est simple et sûr ; le reste est soumis à l'opérateur.

## D-146 — 4.9.5 test 4 livrée ; D-143 relu (16 octobre 2026)

- **D-143 relu** (de 3cb4c95 à 8825ec9). C'est de l'observation pure : `native-session.js` et l'outil de jointure. Ni requête ESV, ni écriture, ni pose. La référence remplacée est gardée et marquée `supersededBy`. Accepté.
- **Test 4** : `claude/495-test-4`, version 4.9.5.4, partie de 8825ec9.
  - Contenu : empreinte du contrat par onglet (D-139), partie d'`audit-serveur` lue dans la séance en cours, correction verticale E2 en **ombre** et F5 en Écho permis (D-137).
  - Relecture de `lot-decision.js` : `decideCut` appelle la décision de base telle qu'elle était, puis ajoute seulement la clé `ombreVerticale`. Une erreur rend la décision intacte. `commandRails` ne lit pas cette clé.
  - `src/engine.js` est identique à `main`. verify : 1 814 réussis, 0 échec, 2 ignorés (corpus natif absent). Les trois premiers passages ont dépassé le délai, parce que la machine était saturée par G1 et la voie prédite.
  - Paquet `ariane-4.9.5-test.4.zip`, 1 754 648 octets, SHA-256 `52e09e429937f2c451e3578a411bf53c1a5cd6393305edd8584935a1c9f285d7`.
  - La consigne demande un seul F5 en Écho, en fin de partie, heure notée, et un essai à deux fenêtres ESV.
- **Doutes déclarés par l'agent** :
  - l'empreinte précédente ne survit pas à un redémarrage du navigateur ;
  - les classes des boutons de rail restent comparées : une fausse alerte reste possible ;
  - le F5 en Écho n'a été joué que sur le banc.
- **Pour l'audit (axe 3)** : des noms de modèle figurent dans `DECISIONS.md` (ligne 14), `fiches/FICHE_B1.md` et `PILOTAGE_SESSIONS.md`. Ils sont déjà sur `main` et dans les paquets précédents. À retirer, avec l'opérateur pour `main`.

## D-147 — Voie prédite et « déplacer la vue » : rejeu hors ligne, règle prudente, rien d'activé (16 octobre 2026)

- Livré sur `claude/50-voie-predite` (199bee8). Intégré à `claude/50-base` par avance rapide. Trois fichiers seulement : outil, essai, fiche `fiches/VOIE_PREDITE.md`. Rien sous `src/`, verify vert.
- **Fidélité** : le rejeu appelle les vrais modules. Il refait le lot réel à 0,5 mm près (351/351 en partie 1 du second projet, 244/244 en partie 29). Il retrouve les 10 faux verts de D-141.
- **Partie 1 du second projet, 127 différés** :
  - sans déplacer la vue, aucune pose possible ;
  - vue déplacée, série complète : 42 poses, 2 fausses, 0 sur la mauvaise voie ;
  - **règle prudente** : seulement pour les différés, l'étage moteur, une confiance ≥ 55, une chaîne ≤ 10 et un écartement à 10 mm des appuis. Elle pose 27 cuts (21 %), 0 faux, 0 mauvaise voie. 15 de ces poses demandent un geste sur la vue. Aucun des 224 cuts déjà posés ne change.
- Partie 29 : la règle ne change rien.
- Les seuils sont lus sur ces deux parties : la règle passera un lot neuf **en ombre** avant toute activation, qui se fera avec l'opérateur.
- **Pièce à construire** : `amenerDansLaVue`, avec dézoom ou glisser, au plus 3 gestes par rail. La vue est remise en place avant le cut suivant. Il faut d'abord relever sur la maquette si ESV accepte ces gestes.
- **Écho** : y consigner longueur, durée et caméra des glissers.
- **Confirmé par l'opérateur le 16 octobre** : il déplace la vue en glissant au **clic gauche**, ou en dézoomant. La mention « clic droit » de D-043 est fausse.

## D-148 — G1, mémoire des différés : une seule façon tient, et rien n'est activé (16 octobre 2026)

- Livré sur `claude/50-g1-memoire-differes` (15de62c) et intégré à `claude/50-base` (8f3b369). Seuls l'outil, l'essai et la fiche `fiches/G1_MEMOIRE_DIFFERES.md` changent. Rien sous `src/`, verify vert.
- 236 cas, un par différé posé par l'opérateur : partie 1 du second projet 127, partie 17 35, partie 24 40, partie 29 34. Chaque partie est jugée par un modèle appris sur les trois autres.
- **(a) Choix dans le pool** : 11 posés, 6 sur la mauvaise voie. Le classement ne se transfère pas d'une partie à l'autre. Abandon.
- **(c) Voisin le plus proche** : 6 posés, 5 faux. Abandon.
- **(b) Mémoire de voie de la série** : 56 posés, 53 justes à 10 mm près, 3 faux (5,4 %), 0 sur la mauvaise voie. La porte des 5 % n'est pas démontrée : la borne haute est à 14,6 %. Il faudrait environ 73 poses sans faute sur des parties neuves.
- Le décalage constant par rapport à la pose de départ ESV est faux sur le second projet.
- **Limites** :
  - le gain vient des longues séries ;
  - la tête de série reste à l'opérateur ;
  - le jugement suppose qu'Ariane voit les corrections de l'opérateur pendant le lot, ce qu'elle ne fait pas aujourd'hui ;
  - le réglage de (b) est sensible au protocole de simulation.
- **Suite** : (b) en ombre, dans le lot et l'Écho, avec un événement par différé. Il faut définir avec l'opérateur comment Ariane voit ses corrections. (b) recoupe la règle prudente de D-147 et sera rapprochée d'elle dans l'audit.
- Les trois chantiers du déclencheur de D-145 sont rentrés. L'audit est lancé.

## D-149 — Audit indépendant de la 5.0 : résultats et suites (16 octobre 2026)

- L'audit (D-145) est rendu. Il était en lecture seule et a rejoué 115 essais ciblés. Le rapport complet est hors dépôt, dans le carnet de la session (`audit50/AUDIT_5.0.md`).
- **Ce qui est sûr** :
  - la 4.9.5.4 et la base 5.0 ne changent pas la pose ;
  - `src/engine.js` est identique à `main` ;
  - aucune ombre ne touche `positions` ni les commandes ;
  - D-143 est accepté.
  - Trace dans ESV : Ariane n'émet aucune requête propre, aucun en-tête, aucun champ écrit. Les commandes passent par ESV lui-même.
- **Reste à mesurer sur la trace** : la nature des écritures par cut, Orbite contre Écho, et l'éventuelle télémétrie cliente d'ESV, à vérifier sur la maquette.
- **Bloquant avant toute activation d'une pose nouvelle** :
  - B1 : un manifeste des parties. Les parties 17, 24, 29 et la partie 1 du second projet ont servi à régler. Toute partie neuve est réservée.
  - B2 : la porte doit avoir un effectif, avec une borne de Wilson < 5 % : 73 poses sans faute, ou 110 avec une seule. Seuil de métier, à soumettre à l'opérateur.
- **Appliqué tout de suite** :
  - I1 : noms de modèles d'IA retirés de la branche pilote, remplacés par des niveaux ;
  - I5 : la branche pilote est déclarée « documents seulement » dans `LIRE_EN_PREMIER.md`.
- **Lancé** :
  - hygiène sur la base 5.0 : manifeste des parties, réglages figés, noms de modèles, renommage de l'ombre verticale en P8, verify sous `nice` et verrou, textes à recouper ;
  - jointure par cadre de scène et rejeu de la partie 24 (I2). Le même chantier refuse la règle « visité = bon » après une perte de page ou sur une capture vide (I3 a), et avertit quand deux sessions se chevauchent (U5) ;
  - les ombres : la règle prudente de voie prédite dans Orbite d'abord, puis la mémoire de série dans l'Écho, avec un module commun (I8). Le même chantier ajoute la dernière empreinte connue dans `storage.local` (U1) ;
  - la mesure de la trace (I6).
- **À soumettre à l'opérateur** :
  - B2 ;
  - le seuil de 0,8 s (I3 c) ;
  - les amendements du cahier (I7) ;
  - le mode de travail qui rendrait la mémoire de série active (I8 4) ;
  - une seconde relecture d'une trentaine de cuts pour mesurer le bruit de la référence (U6) ;
  - le retrait des noms de modèles sur `main`.

## D-150 — Base 5.0 : test 4 et hygiène de l'audit intégrées (16 octobre 2026)

- Dans `claude/50-base`, dans l'ordre :
  - la 4.9.5 test 4 (7c0a694) ;
  - l'hygiène de l'audit, `claude/50-audit-hygiene` (5e8e9a0) ;
  - le renommage de l'ombre verticale en P8 (21910eb).
- Le renommage touche les commentaires et le libellé seulement. Les clés `ombreVerticale`, `ombreVerticaleRefusee` et `e2-vertical-refuse-v1` ne changent pas.
- **B1** : `datasets/manifeste-parties.json`. Les parties 17, 24, 29 du projet 1 et la partie 1 du projet 2 sont en apprentissage. Toute autre partie est réservée. Les outils de réglage refusent une partie réservée, sauf avec `--juger-partie-reservee`.
- **I4** : `datasets/reglages-figes.json` (règle prudente D-147, G1 b, ombre verticale à 3,6 mm). Un essai vérifie qu'ils concordent avec le code.
- **I1** : plus aucun nom de modèle d'IA dans la base. Un essai l'interdit, et l'essai de consigne de la test 4 n'écrit plus ces noms en clair.
- **U8** : `verify` tourne en priorité basse. Il refuse de partir si `wt/lourd.lock` existe ; `BANANE_VERROU_LOURD=""` coupe ce contrôle.
- verify : 1 861 réussis, 0 échec, 2 ignorés (corpus natif absent). Le moteur est conforme à la baseline.
- Toute partie de la test 3 ou de la test 4 reçue désormais est **réservée** : elle servira à juger, jamais à régler.

## D-151 — Trace dans ESV : les écritures d'Ariane sont celles d'un humain ; restent les lectures et le rythme (16 octobre 2026)

- Livré sur `claude/50-mesure-trace` (9f2d6c9, fa874c0), intégré à `claude/50-base` par avance rapide. Contenu : l'outil `tools/trace-ecritures.cjs`, son essai et la fiche `fiches/TRACE_ESV.md`. Rien sous `src/`.
- Mesure faite sur les parties 29 et 1 du second projet, lot Orbite contre Écho.
- **Identique à l'opérateur** :
  - les écritures (PUT en XHR, code 204) ;
  - les champs, l'ordre des clés, les valeurs et la précision ;
  - l'ordre « vu » puis « validation » ;
  - aucune écriture qu'un humain ne ferait jamais.
- **Différences, classées par risque** :
  1. **Moyen** : plus de lectures de nuage par cut (4,2 contre 1,7 en partie 29, 2,5 contre 1,8 en partie 1). Elles ont la même forme et restent dans la plage humaine. Cause supposée : les commandes de vue.
  2. **Faible à moyen** : presque aucune pause, 1 % des intervalles au-delà de 5 s contre 7 à 9 % chez l'opérateur. Le cycle est concentré entre 2 et 3 s. Le débit de pointe est le même que celui de l'opérateur.
  3. **Faible** : en partie 29, le lot avance par sauts vers l'avant.
- **Ce que les exports ne montrent pas** : la télémétrie cliente d'ESV, les événements d'interface synthétiques. Il faut le vérifier sur la maquette : capture réseau d'un passage manuel contre un passage en lot, sur les mêmes cuts.
- **Aucune action nouvelle proposée.** Réduire un écart (pauses, lectures) changerait le comportement dans ESV : c'est à l'opérateur de décider.
- **Remarque** : l'essai `memoire-differes` frôle sa limite de 20 s sous charge (15 s seul). À alléger.

## D-152 — Jointure par cadre de scène : la partie 24 était juste, seule une étiquette était fausse (16 octobre 2026)

- Livré sur `claude/50-jointure-cadres` (11b0bfc à 2eef69c), intégré à `claude/50-base` (55a14b9). Seuls l'outil, les essais et les fiches changent, rien sous `src/`.
- **I2** : la translation est estimée pour chaque cadre de scène. Sur la partie 24, le lot a été lancé sur deux pages, d'où deux translations écartées de 65 m. Le P90 passe de 65 m à 0 et les cuts en repli de 17 à 0. Les tables des parties 17, 29 et de la partie 1 du second projet sont identiques ligne pour ligne.
- **I3 (a)** : la règle « visité = bon » est refusée moins de 60 s après une perte de page et pour une visite aux captures vides. Les deux comptes, avec et sans la règle, sont publiés (I3 b).
- **U5** : le résumé signale les sessions Écho qui se chevauchent. Aucune des quatre parties n'en a.
- **Effet** : G0 inchangé (21 faux verts sur 70 en partie 24). G1 (b) inchangé (56 poses, 53 justes, 3 fausses, 0 mauvaise voie). D-147 inchangé. Pour D-141, il faut citer les deux comptes : 10 faux verts sur 165 avec la règle, 10 sur 111 sans.
- Sur la partie 1 du second projet, les 54 cuts « visités = bons » restent 54. 6 d'entre eux n'ont aucune capture ; 44 tiennent sur une visite de moins de 2 s.
- Les 60 s sont un choix, pas une mesure.

## D-153 — Ombres de la voie prédite (Orbite) et de la mémoire de série (Écho) : intégrées, pas encore livrées (16 octobre 2026)

- Livré sur `claude/50-ombres-voie`, jusqu'à 4cadc00. Intégré à `claude/50-base` par avance rapide. verify : 1 917 réussis, 0 échec, 2 ignorés. Moteur intact.
- **Module commun** `src/voie-recentree.js`, « recentrer sur la voie », utilisé par les deux rejeux et par l'extension. Il concorde avec les rejeux : sur la partie 1 du second projet, la règle prudente déclare posables exactement les mêmes 27 cuts. G1 (b) reste à 56 poses, avec un rapport identique.
- **Orbite** : un événement `voie-predite-ombre` par cut différé. Le calcul part après la décision et la commande, sur des copies, et ne rend rien. Relu : `voieOmbrePlanifier` n'écrit ni dans `batch` ni dans les appuis, et n'envoie aucune commande.
- **Écho** : un événement `memoire-differes-ombre`, calculé avant la lecture de la référence humaine, dans la file de la continuité. Il a besoin de la liste des différés du lot, présente dans l'état d'Ariane. S'il ne la trouve pas, il le dit (`differes-inconnus`).
- **U1** : la dernière empreinte de contrat connue est gardée dans `storage.local`. Elle est consignée, sans jamais donner d'avis.
- **Poids** : environ 90 Ko par lot de 350 cuts, soit 0,4 % du journal.
- **Risque à mesurer avant livraison** : l'ombre d'Orbite relance le moteur, jusqu'à 2,5 s, pendant la capture du cut suivant, dans le même service worker. Sur la partie 1, elle l'aurait fait 60 fois. Le cycle du lot pourrait ralentir, et son rythme change la trace (D-151). La test 5 ne partira qu'avec une mesure du cycle sur le banc, ombre coupée puis active. Si le cycle s'allonge, il faudra soit couper l'ombre d'Orbite, soit la différer en fin de lot.
- **Ordre** : la test 5 attend le retour terrain de la test 4.

## D-154 — Cycle du lot avec l'ombre de la voie prédite : coût négligeable sur le poste du terrain (16 octobre 2026)

- Livré sur `claude/50-mesure-cycle-ombre` (2c878f1), intégré à `claude/50-base` par avance rapide. Contenu : l'outil `tools/cycle-ombre.cjs`, son essai et la fiche `fiches/CYCLE_OMBRE.md`. Rien sous `src/`.
- **Banc** : le vrai `background.js` joue un lot contre un ESV simulé qui rend les vrais nuages et les vrais temps de capture de la partie 1 du second projet. Ombre coupée puis active, 3 lots par réglage, en alternance. Le cycle médian est le même (2,83 s), le P90 aussi (5,9 s), et les durées restent dans le bruit. Décisions et commandes sont identiques.
- **Calcul sur tout le lot**, au poste du lot : 18 différés sur 127 sont retardés, 4,1 s en tout (0,4 %), 0,78 s au pire. Sur un poste 2,5 fois plus lent : 35 s (3,3 %), 2,7 s au pire.
- **Décision** : l'ombre reste active pendant le lot, dans la test 5. La différer en fin de lot coûterait environ 190 Mo de mémoire et serait perdue au redémarrage du service worker. Un garde-fou est à prévoir si un poste plus lent montre un retard : plafonner la relance.
- La test 5 relèvera `ms` sur chaque événement d'ombre : il est déjà dans l'événement.
- Limites : une seule partie, banc sous Node et non Chromium, rapport de vitesse estimé sur le moteur seul.

## D-155 — Réponses de l'opérateur à l'audit, cap sur l'autonomie, nuit à gros moyens (16 octobre 2026)

- **Porte d'activation** : l'opérateur trouve les 5 % trop sévères. Proposition, à confirmer dans le cahier v1.1 : jamais de pose sur la mauvaise voie, et pas plus de faux qu'Orbite aujourd'hui (4 à 9 % de faux verts selon les parties), mesurés en ombre sur des parties neuves. Il faut environ 30 à 40 poses, soit une ou deux parties à voie décalée.
- **Mémoire de série (G1 b)** : l'opérateur ne veut pas d'un mode où Ariane dépend de ses corrections pendant le lot. Le but est l'autonomie, avec les règles métier. G1 (b) reste un outil de mesure dans l'Écho, pas un mode de travail. Priorité à la voie prédite, au déplacement de la vue et aux règles métier.
- **Bruit de la référence (U6)** : une seconde relecture à l'aveugle est impossible dans ESV, car l'opérateur y verrait sa propre correction. Le bruit sera mesuré sur les données existantes, sans travail pour l'opérateur.
- **Noms de modèles d'IA sur `main`** : l'opérateur donne son accord. Retirés de `main` (4c9fee0), documents seulement, rien sous `src/`.
- **Nuit du 16 au 17** : l'opérateur demande de grands chantiers aux niveaux forts, avec relance après chaque réinitialisation. Le plan et les règles assouplies sont dans `fiches/REPRISE_AUTONOME.md`.
- Rien n'est activé au terrain sans l'opérateur.

## D-156 — Déplacer la vue : la pièce est écrite et coupée ; la maquette ne réagit pas aux gestes (16-17 octobre 2026)

- Livré sur `claude/50-deplacer-vue` (2209034 à 4e64445), intégré à `claude/50-base` par avance rapide. Essais ciblés verts, et verify de l'agent : 1 955 réussis, 0 échec. Moteur intact.
- **Pièce `amenerDansLaVue`** : dézoom à la molette, sinon glisser au clic gauche, au plus 3 gestes par rail. Elle relit la caméra, reprojette, pose, puis remet la vue. Un pré-vol essaie le geste sans rien poser.
  - Conditions : seulement pour un cut différé parce que la cible est hors de la vue, à l'étage « window », et qui passe la règle prudente D-147.
  - Réglage `deplacerVue.actif=false`. Coupé, les commandes à ESV sont identiques octet pour octet.
- **Gestes vérifiés dans Chromium** : la suite d'événements est la même que celle d'une vraie souris. Le `click` final d'un glisser est volontairement omis, car il poserait le rail. La molette envoie `wheel` avec `wheelDeltaY` (sinon le zoom part dans le mauvais sens). Un faux cran n'atteint jamais un écouteur `mousewheel` : si ESV n'écoute que lui, le dézoom d'Ariane sera sans effet.
- **La maquette ne réagit à aucun geste**. La réaction du vrai ESV n'est donc pas mesurée : gain en mm par pixel, persistance du zoom, lectures de nuage par geste. Les vérifications à faire sur le vrai ESV avant activation sont au § 6 de `fiches/DEPLACER_VUE.md`. Le relevé Écho des gestes de l'opérateur y répondra en partie.
- **Écho** : le relevé des glissers et des crans de molette de l'opérateur est **actif par défaut** (`echo.gestesVue`), en observation pure avec des écouteurs passifs. Il ajoute environ 1 Ko par geste.
- **Remarque à garder pour la trace (D-151)** : la pose directe du mode rapide peut déjà cliquer à des coordonnées hors de la partie visible de la vue, ce qu'un humain ne peut pas faire. À examiner.

## D-157 — Mode rapide : le clic du rail gauche tombe hors de la fenêtre, une marque côté page (17 octobre 2026)

- Enquête en lecture, rapport hors dépôt (`clic-hors-vue/RAPPORT.md` dans le carnet de la session).
- **Constat vérifié** : en mode rapide (`poseDirecte`, 9 cuts sur 10), Ariane presse le bouton du rail gauche puis clique tout de suite, avant que la caméra d'ESV ait suivi. Le clic est donc calculé dans la vue du rail droit, où la cible gauche tombe vers NDC −7 : environ 2 000 px à gauche du canevas, hors de la fenêtre. C'est voulu depuis D-088, et le seul garde-fou est |NDC| < 50.
- Reconstitution sur les lots réels : 185 clics sur 185 en partie 29 et 205 sur 205 en partie 1 du second projet. Les poses sont justes (relues à 1 mm), et le serveur ne voit rien de différent : les écritures sont identiques (D-151).
- **Pourquoi c'est une marque** : un vrai clic humain à ces coordonnées n'atteindrait jamais le canevas. Elle n'est visible que si la page d'ESV relève les coordonnées des clics, ce qui n'est pas vérifié.
- **Correction proposée, non appliquée** : poser avec recentrage, le chemin des cuts de référence, qui refuse une cible hors de la vue. Sans code : `rapide.pose=false`. Coût : 0 cut différé en plus, mais environ +0,67 s par cut rapide, soit +13 à +19 % de durée de lot. Variante : rail droit en direct et rail gauche recentré, pour environ moitié moins de temps.
- **Décision à l'opérateur** : c'est un arbitrage entre le débit et la trace humaine (sa règle « aucune marque distincte »).
- À noter aussi : Chromium arrondit les coordonnées à l'entier, donc les décalages d'un demi-pixel de `DECALAGES_CLIC` donnent 0 ou −1 px.

## D-158 — Bruit de la référence de l'opérateur : environ 1 mm par axe ; le seuil de 10 mm tient, celui de 5 mm comme taux seulement (17 octobre 2026)

- Livré sur `claude/50-bruit-reference` (5d246a6, 2b73df1), intégré à `claude/50-base` (bf47d1c). Seuls l'outil, l'essai et la fiche `fiches/BRUIT_REFERENCE.md` changent, rien sous `src/`.
- Mesuré sur 8 sessions Écho, soit 3 013 cuts dont 2 209 validés :
  - les relectures espacées de l'opérateur retrouvent la même pose à 0,5 mm près dans 79 % des cas, avec un écart maximal de 4,6 mm ;
  - le grain du clic est de 0,386 mm par pixel ;
  - entre voisins, l'écart est de 1,5 mm en latéral et 2,3 mm en vertical (borne haute) ;
  - le dernier pas d'un réglage est de 0,75 mm.
  Fourchette retenue : 0,75 à 1,5 mm par axe en latéral, jusqu'à 2,3 mm en vertical.
- **Le seuil de 10 mm a un sens.** **Celui de 5 mm** a un sens comme taux sur une partie, pas comme verdict sur un cut : la zone grise va de 3,6 à 6,4 mm. Un écart de moins de 3 points entre deux taux ne se lit pas.
- Débutant contre l'opérateur (228 cuts communs) : 41,7 % des références sont la pose de départ elle-même, et 23,7 % sont déplacées de 25 mm ou plus.
- Le biais propre à l'opérateur ne se mesure pas avec un seul opérateur. Les relectures ne sont pas à l'aveugle.
- verify de l'agent : 0 échec, mais 8 fichiers annulés par délai sous charge (load 11). Ils passent seuls. Un verify complet sera relancé sur une machine calme avant la test 5.

## D-159 — Règles métier de l'opérateur, en ombre : PN retrouvés 17 sur 17 ; gain net modeste en différés, fort en relecture (17 octobre 2026)

- Livré sur `claude/50-regles-metier` (d987016 à 6bc01a9), intégré à `claude/50-base`. Les conflits avec « déplacer la vue » ont été résolus en gardant les deux. Les règles métier s'appliquent **après** « déplacer la vue », et ne peuvent que différer.
- **Module** `src/regles-metier.js` et événement `regles-metier-ombre` (ombre active). L'activation est coupée, règle par règle (`zone-validation-en-place`, `pn-chaque-cut`, `grappe-differes`). Une règle activée ne peut que transformer une validation en différé.
- **Détection des PN sans la liste de l'opérateur** : chaussée au ras des rails sur les quatre côtés, sur deux cuts proches. **17 PN de l'opérateur sur 17, et 0 fausse zone**, sur les parties 29, 12, 13 et la partie 1 du second projet. Les plages tombent à 0 à 3 cuts près. Les ADV n'ont pas de signal géométrique fiable : on passe par la grappe de différés.
- **Écartement** : écart à la médiane de la partie supérieur à 15 mm. 54 cas sur 54 chez le débutant, 14 sur 15 en partie 29, 19 sur 19 au second projet, 5 sur 9 en partie 17.
- **Si tout était activé** : 18 faux verts évités sur 85, au prix de 96 cuts différés en plus, soit environ 2 à 5 minutes de l'opérateur sur 4 lots. Les gains viennent de `grappe-differes`, dont les 3 poses sur la mauvaise voie du second projet. `pn-chaque-cut` n'évite aucune faute de plus de 10 mm.
- **Le fort potentiel est la liste des verts à contrôler.** En partie 29, 256 verts signalés contiennent 67 des 83 erreurs de plus de 10 mm. Cela représente environ 8,5 minutes de relecture, alors que l'opérateur a relu 585 verts en 36 minutes. À présenter à l'opérateur.
- Toutes les parties ont servi à régler, réglages figés. Les parties 12 et 13 sont passées en apprentissage dans le manifeste (elles servent depuis D-140).
- Zones à faire confirmer par l'opérateur : partie 24, cuts 6569–6585 et 8518–8535, et un PN possible en partie 12, cuts 4495–4499.

## D-160 — Faux verts : presque tous viennent de la hauteur ; aucune règle de différé fiable (17 octobre 2026)

- Livré sur `claude/50-faux-verts` (ef34ef7 à fbb81e0), intégré à `claude/50-base`. verify complet sur machine calme, toutes branches de la nuit fusionnées : **2 006 réussis, 0 échec**, 2 ignorés, moteur conforme.
- **Typologie des 85 faux verts** :
  - 70 viennent de la **convention verticale**, c'est-à-dire la hauteur ;
  - 4 de la voie décalée, 2 du flanc partiel, 1 du nuage pauvre ;
  - 0 d'un mauvais minimum, 0 d'une validation en place.
  - Dans 81 cas sur 85, l'opérateur garde le même minimum de la grille qu'Ariane et ne fait que corriger la hauteur.
- **Aucun signal ne trie les faux verts** d'une partie à l'autre (AUC de 0,52 à 0,78), comme dans G0. La règle « hauteur ambiguë » (`faux-vert-ombre`, calage ≥ 11 mm et dessus ≥ 14 mm) est consignée seulement. En validation croisée, son bilan net est nul.
- **Le vrai levier est la pose verticale**. Une correction apprise, de la forme a + b × épaisseur du dessus, ferait passer les faux verts de 85 à 66, mais elle en crée 7 nouveaux. Ce serait une pose différente : non livrée. Elle passera d'abord en ombre, et la décision reviendra à l'opérateur. À rapprocher de l'ombre verticale à 3,6 mm (P8) et de l'abandon du plafond P1.

## D-161 — Hauteur apprise, en ombre : 85 → 61 faux verts sans en créer, en validation croisée (17 octobre 2026)

- Livré sur `claude/50-hauteur-apprise` (9503d42 à 6162729), intégré à `claude/50-base` par avance rapide. verify de l'agent : 2 023 réussis, 0 échec. Moteur intact.
- **Modèle** : part × (a + b × épaisseur du dessus), borné à ±5 mm.
  - Rail calé : demi-correction, un dessus épais descend de 1 à 3 mm.
  - Rail refusé : remonté de 5 mm au plus, descendu si le dessus dépasse 16 mm.
  - Abstention dans l'ornière d'un PN, sans calage lisible, ou sous 15 points.
- **Validation croisée par partie** : 85 → 61 faux verts, 24 corrigés, 0 créé. Partie 17 : 47 → 28. Partie 24 : 21 → 19. Partie 29 : 7 → 4. Second projet : 10 → 10.
- À comparer avec P8 (3,6 mm constant) : 85 → 68, avec 1 créé. **Les deux restent en ombre.** Seule la hauteur apprise a un chemin d'activation (`appliquer:false`). Les deux ne doivent jamais s'appliquer ensemble.
- **Preuve « ombre sans effet »** : décisions et commandes identiques sur les 1 380 cuts des 4 lots réels.
- **Limites** :
  - le gain tient dans le bruit de la référence : les cuts passent de 10 à 14 mm à 6 à 10 mm ;
  - le « 0 créé » dépend du seuil de 10 mm (6 créés à 9 mm) ;
  - le gain vient surtout de la partie 17, en 4.9.0.
  - Avant toute activation, il faut régler : l'appui mémorisé non corrigé, le calcul de `faux-vert-ombre` sur la pose non corrigée, et la marge de vue de 2 mm.
- Porte B du cahier v1.1, à juger sur des parties neuves.

## D-162 — Liste des verts à contrôler : 3 erreurs sur 4 en 5 fois moins de relecture ; test 5 lancée (17 octobre 2026)

- Livré sur `claude/50-verts-a-controler` (2de2d30 à 2878e86), intégré à `claude/50-base` (0f96f17). verify complet sur une machine calme : **2 047 réussis, 0 échec**, moteur conforme.
- **Le calcul se fait en fin de lot.** La liste s'affiche dans le panneau, groupée par plages (« grappe 268–278 », « PN 1656–1663 »), avec le temps estimé, et elle est jointe à l'export (`ariane-verts-a-controler-partieN-….json`). **Aucune action dans ESV.** Elle est active par défaut ; le réglage `vertsAControler` la coupe.
- **Le classement** combine l'écart d'écartement à la médiane de la partie, le saut de hauteur par rapport aux voisins, les rouges proches et les différés voisins.
- **Rejeu** :

  | Partie | À contrôler | Verts relus par l'opérateur | Erreurs de plus de 10 mm trouvées | Temps |
  |---|---|---|---|---|
  | 29 | 121 | 584 | 63 sur 83 (76 %), dont 38 des 39 gros écarts | 7,5 min au lieu de 36 |
  | Partie 1 du second projet | 77 | 275 | 27 sur 35 | 4,8 min au lieu de 23 |
  | 17 (4.9.0) | — | — | 53 % seulement | — |

  En validation croisée du seuil, 77 % des erreurs sont trouvées en relisant 25 à 32 % des verts.
- **Limites** :
  - toutes les parties ont servi à apprendre les poids ;
  - la liste réelle sera plus longue (estimation pessimiste en partie 29 : 154 verts, soit 9,5 minutes) ;
  - il faut que la liste ESV ait été chargée en entier ;
  - les ADV restent invisibles.
- **Test 5 lancée** depuis `claude/50-base` (0f96f17), sur `claude/495-test-5`. Elle sera relue au niveau maximal avant d'être envoyée à l'opérateur. Le mode rapide reste tel quel tant que l'opérateur n'a pas tranché D-157.

## D-163 — 4.9.5 test 5 : relue au niveau maximal, envoyée à l'opérateur (17 octobre 2026)

- Construite sur `claude/495-test-5` (fb7dad9, d7b89ba, f89e00b, c2dc0e0), à partir de la base 5.0 (0f96f17), puis réintégrée dans `claude/50-base` par avance rapide. Version 4.9.5.5.
- **Relecture indépendante au niveau maximal, en lecture seule. Verdict : envoyer.**
  - Aucune ombre ne peut toucher la pose, la commande, les appuis ni les cuts envoyés.
  - Tous les chemins d'activation sont coupés.
  - Les écouteurs de l'Écho sont passifs.
  - La liste des verts n'envoie rien à ESV.
  - Déplacer la vue, coupé, est inerte.
- **Deux points importants de la relecture, corrigés avant l'envoi** :
  - I-1 : l'ombre « mémoire des différés » de l'Écho relance deux fois le moteur par différé, et ce coût n'a pas été mesuré au banc. Elle est **coupée au terrain** (`memoireDifferesOmbre.actif=false`), car les données de l'Écho passent avant et l'opérateur ne veut pas de ce mode (D-155). Les essais la jouent toujours active.
  - I-2 : la consigne est complétée (faux vert douteux, message « Liste d'ESV non lue »).
- verify : 2 046 réussis, 0 échec, 2 ignorés. Moteur identique à `main`.
- **Paquet** `ariane-4.9.5-test.5.zip` : 2 075 808 octets, SHA-256 `594a026b13d1fe7e1d159ea246b60f43627dccb977652b7d60f94b72ff7a6fea`. Le premier paquet, construit avant la relecture, n'est pas envoyé.
- **Contenu** : tout ce que contenait la test 4, plus :
  - en ombre : voie prédite, règles métier, faux vert « hauteur ambiguë », hauteur apprise, P8 ;
  - en observation : le relevé des gestes en Écho, la liste des verts à contrôler et la dernière empreinte de contrat ;
  - coupé : déplacer la vue.
  La pose est inchangée. Le mode rapide est inchangé, D-157 attend l'opérateur.
- Points utiles de la relecture, gardés pour la test 6 : le retour arrière sans « Recharger », l'ordre de lecture du journal dans `vertsAControler`, `BananeSettings` non gelé, la liste absente d'un export sans zip.

## D-164 — Vague 4 intégrée : clic humain du mode rapide (3 réglages), détection des ADV, points utiles (17 octobre 2026)

- Le conteneur a redémarré pendant la nuit, mais les trois chantiers avaient fini leurs commits. Je les ai vérifiés et poussés. Ils sont intégrés à `claude/50-base` : verify **2 075 réussis, 0 échec**, moteur conforme.
- **Clic humain du mode rapide** (`claude/50-rapide-humain`, `fiches/RAPIDE_HUMAIN.md`) : réglage `pilote.rapide.clicHumain`.
  - `'tel-quel'` (défaut) : comportement actuel.
  - `'gauche-recentre'` : plus aucun clic hors fenêtre, pour +6 à +9 % de durée de lot. Le rail droit reste posé « à la machine » (clic dans la même milliseconde que le bouton), et l'ordre des rails change.
  - `'tout-recentre'` : +12 à +18 % de durée de lot.
  - Avec les deux modes corrigés : 0 clic hors vue, mêmes poses, 0 différé de plus, mesuré au banc sur deux lots réels.
  - Garde-fou consigné `clic-hors-vue` dans tous les modes.
  - Arrondi des demi-pixels : biais d'environ 0,19 mm par axe, et la reprise à −0,5 px ne sert jamais. Rien n'est changé.
  - **L'opérateur (17 octobre) : « essayer les 2 méthodes »** → test 6 avec un choix dans le panneau.
- **Détection des ADV** (`claude/50-detection-adv`, `fiches/DETECTION_ADV.md`) : signal du « rail de plus » dans le profil en travers (aiguille, contre-rail, cœur).
  - **8 zones de l'opérateur sur 8**, 12 aiguilles sur 12, aucune plage sans ADV, aucun PN pris pour un ADV.
  - Zone `adv` en ombre dans les règles métier. Branchée sur la liste des verts : au second projet, 33 erreurs sur 35 au lieu de 27, et 20 gros écarts sur 20, pour 7 verts de plus.
  - Toutes les parties étiquetées ont servi à régler.
- **Points utiles de la relecture de la test 5** (`claude/50-utiles-t6`) :
  - verts à contrôler : le dernier lot fait foi ;
  - la liste est jointe aussi à l'export sans zip ;
  - `BananeSettings` gelé ;
  - fiches corrigées ;
  - `memoire-differes` coupé en deux fichiers ;
  - la phrase de retour arrière pour la test 6 (désactiver, redécompresser, réactiver, Recharger, F5).

## D-165 — 4.9.5 test 6 : choix du clic et règle « grappe » dans le panneau ; relue au niveau maximal, envoyée (17 octobre 2026)

- Demandes de l'opérateur : « essayer les 2 méthodes » pour le clic du mode rapide, puis « go » pour un interrupteur de la règle grappe.
- Construite sur `claude/495-test-6` (b56172f à 2d60d04), depuis la base a362a29, puis réintégrée dans `claude/50-base` par avance rapide. Version 4.9.5.6.
- **Panneau** :
  - choix du clic : « Comme avant » (défaut), « Variante : rail gauche recentré », « Tout recentré, comme un humain » ;
  - case « Règle métier : grappe », décochée par défaut. Allumée, elle ouvre le chemin d'activation de `grappe-differes` seulement, et ne peut que différer.
  - Les deux choix sont gardés dans `storage.local`, figés par lot, consignés dans `batch-started`, dans l'export et dans `CONTENU.txt`. Les règles restent en ombre dans tous les cas.
- **Relecture indépendante au niveau maximal, en lecture seule. Verdict : envoyer.**
  - Par défaut, l'empreinte des commandes est identique à celle du code de la test 5.
  - Les modes corrigés ne font aucun clic hors de la partie visible.
  - La règle ne fait que différer, et aucun appui n'est pris sur un cut différé.
  - Le coût de l'ADV est de 7 ms par cut.
  - verify : 2 093 réussis, 0 échec.
- **Points de la relecture** :
  - I-1 : en mode corrigé, un clic hors de la fenêtre arrête le lot en erreur, là où « Comme avant » cliquait quand même. Cela n'arrive que si le canevas d'ESV dépasse la fenêtre. Consigne passée à l'opérateur par message : fenêtre grande ; en cas de « Position proposée hors de la vue », exporter et repasser en « Comme avant ».
  - I-2 : mesurer dans l'export l'effet indirect de la règle sur les appuis.
  - Utiles : `CONTENU.txt` ne décrit que le dernier lot, et le `DECISIONS.md` du paquet est en retard.
- **Paquet** `ariane-4.9.5-test.6.zip` : 2 120 050 octets, SHA-256 `63cb96d3dfe30ef23a487f160d9ba45b0f3fa2ba3c777a140bdc4d09ef2d0b6e`.

## D-166 — Premier lot de la test 6 au terrain (partie 8, second projet) : Variante sans clic hors vue, règle grappe active mais jamais déclenchée (17 octobre 2026)

- Lot du 17/10, de 9 h 57 à 10 h 00, archivé dans banane-data (`2026-10-17_v4.9.5.6_projet2-partie-8`). Choix du lot, consignés dans `batch-started` et dans `CONTENU.txt` : `clicHumain: gauche-recentre`, `regleGrappeDifferes: true`.
- 31 invalides : 29 posés (dont 14 par la voie) et 2 différés. Cycle médian 1,78 s, P90 5,9 s : la médiane est la même qu'en partie 29 avec la test 3 (1,76 s).
- **Clic hors vue : aucun événement `clic-hors-vue`.** La Variante a supprimé les clics hors fenêtre (à confirmer sur un lot plus long).
- **Règle grappe** : active, mais aucune grappe dans ce lot (0 différé autour). Aucun cut n'a été mis en attente par la règle.
- **Ombres** : `regles-metier-ombre` voit un PN (« cœur ») sur 7 cuts et des zones d'ADV. La carte « À contrôler » a été vue chez l'opérateur : 17 cuts, ADV 846–911, autour du différé 899, ADV 5467–5555 et PN 5936–5954, environ 1 minute.
- **Défaut d'affichage** : après la fin du lot, la case cochée affiche « Activée pour le prochain lot », alors qu'elle était déjà active pour ce lot. L'opérateur a cru qu'elle n'avait pas servi. Le libellé est à corriger à la prochaine version : dire ce qu'a utilisé le dernier lot et ce qu'utilisera le prochain.

## D-167 — Test 6, partie 9 en « Tout recentré » : la règle grappe agit ; l'opérateur attend que les règles métier s'appliquent aux PN et aux ADV (17 octobre 2026)

- **Partie 9**, second projet. Lot parti à 10 h 04, exporté à 10 h 06, archivé (`2026-10-17_v4.9.5.6_projet2-parties-8-9`), choix `tout-recentre` et règle grappe activée.
  - 29 posés et 13 différés. **La règle grappe a mis 4 cuts en attente** (7002, 7353, 8623, 8624).
  - 0 clic hors vue.
  - Cycle médian 2,41 s, contre 1,78 s en Variante sur la partie 8. Ce sont deux parties différentes, on ne peut pas encore conclure.
  - Ombre : PN reconnu sur 4049–4056.
- **Second lot sur la partie 8 (10 h 01)** : la partie était déjà finie, donc le lot a seulement revalidé le cut 5948 puis il est sorti. L'opérateur a cru à un défaut ; il faut un message clair quand il ne reste rien à faire.
- **Malentendu** : l'opérateur s'attendait à ce que la case « règle métier » applique ses règles aux aiguilles et aux PN. Le libellé « grappe (aiguille, série de rouges) » est trompeur. Sur la partie 8, Ariane a posé 6 cuts dans l'ADV 846–911, 15 dans l'ADV 5467–5555 et 8 dans le PN 5936–5954. Seule l'ombre PN aurait gardé 7 de ces cuts.
- **Proposé à l'opérateur** : trois cases claires (PN, ADV, série de différés), et le choix entre « Ariane me laisse ces zones » et « elle pose et me les signale ».

## D-168 — l'opérateur : « Ariane doit savoir poser par elle-même, c'est le but » ; les zones PN et ADV ne lui sont pas laissées (17 octobre 2026)

- Réponse à D-167 : l'opérateur écarte « Ariane me laisse les zones ». Les cases « me laisser chaque cut d'un PN / d'un ADV » ne seront **pas** construites. Pour l'instant, Ariane pose dans les zones et les signale dans « À contrôler » (choix B).
- **Cap** : qu'Ariane applique elle-même la méthode de l'opérateur dans les zones, y compris le contrôle des **verts**, dont elle ne visite aucun aujourd'hui. Les grosses erreurs d'extraction se trouvent dans ces verts.
- **Chantier lancé** : `claude/50-zones-autonomes`, au niveau fort.
  - Qualité des poses d'Ariane dans les zones.
  - Correction prudente des verts de zone, mesurée sur les Échos.
  - Coût en temps.
  - Trace laissée en visitant un vert.
  - Ombre `zones-ombre` si une règle tient.
- La visite des verts est une action nouvelle dans ESV : elle sera décidée avec l'opérateur, chiffres en main.
- La case grappe reste, avec un libellé à corriger : « série de différés », et non « aiguille ».

## D-169 — Lot des parties 2, 3, 4, 6, 7 du second projet (test 3) : bilan et premières prédictions scellées avant Écho (17 octobre 2026)

- **Bilan** (sans Écho) :

  | Partie | Décidés | Posés | Différés |
  |---|---|---|---|
  | 2 | 89 | 61 | 28 (31 %) |
  | 3 | 38 | 37 | 1 (3 %) |
  | 4 | 55 | 48 | 7 (13 %) |
  | 6 | 83 | 72 | 11 (13 %) |
  | 7 | 151 | 130 | 21 (14 %) |

  - Débit de 1 000 à 1 225 cuts par heure, cycle médian de 2,4 à 2,6 s. Aucun incident.
  - Pas de voie décalée d'ensemble comme en partie 1 : 53 des 68 différés sont en zone d'ADV.
  - Un avis de contrat probablement faux (classes des boutons de rail).
  - Ariane pose le cut 1 de chaque partie et le cut 0 de la partie 2, alors que l'opérateur les ignore en partie 1 (SKIP).
- **Prédictions figées** avec les réglages de `datasets/reglages-figes.json` (empreinte bff4c5ba…) et la base 2d60d04. Fichier `PREDICTIONS.json`, SHA-256 `9deaa9a17cc273e20a5a42d72a17cb629d49cb66c57df9f702a90878387d7196`, déposé dans banane-data (`travail/2026-10-17_predictions-projet2-p2-p7`) **avant toute Écho**. Il prédit :
  - voie prédite : 0 différé posable ;
  - règles métier : 18 PN et 15 ADV, avec 123 cuts qui seraient mis en attente si toutes les règles étaient actives ;
  - hauteur apprise : 41 cuts changés, dont 5 au plafond de +5 mm ;
  - verts à contrôler : entre 103 et 214 verts, soit 6 à 13 minutes.
- Demande à l'opérateur, quand il fera les Échos : noter les PN et les ADV, faire toute la partie 2, les zones d'ADV des parties 6 et 7, les 5 cuts à +5 mm, et relire tous les verts d'une partie courte en chronométrant.

## D-170 — Recadrage de l'opérateur : la 5.0 doit faire elle-même la relecture qu'il fait en Écho (17 octobre 2026)

- **L'opérateur** : « le but n'est pas de me laisser plus de travail avec des contrôles à effectuer ; l'application des règles métier vise à réduire ce travail de contrôle ; Ariane doit savoir le faire ; j'ai distribué de nombreux lots Orbite → Écho montrant la méthode, et c'est ce que j'attends d'Ariane sur la 5.0 ».
- **Ce que je corrige** : la liste « À contrôler » et les mises en attente (règle grappe) ne sont que des étapes. Elles laissent encore le travail à l'opérateur. Le cap de la 5.0 est une **relecture autonome** : après les rouges, Ariane visite ce que l'opérateur aurait visité (autour des rouges, PN, ADV avec leurs marges, cuts isolés, verts compris), corrige comme lui (moteur et hauteur apprise), puis valide.
- **Mesure de réussite** : la part des corrections de l'opérateur, dans ses couples Orbite et Écho, qu'Ariane reproduit seule à 5 et à 10 mm près, face aux cuts justes qu'elle abîme. On la mesure en validation croisée par partie, puis sur des parties réservées.
- Le chantier `claude/50-zones-autonomes` est élargi à toute la relecture : fiche `RELECTURE_AUTONOME.md`.
- **Question posée à l'opérateur** : Ariane peut-elle visiter des cuts verts dans ESV, d'abord sans rien modifier (visite, calcul, note), puis en corrigeant une fois les chiffres validés ?

## D-171 — Accord de l'opérateur : Ariane peut visiter des cuts verts dans ESV, d'abord sans rien modifier (17 octobre 2026)

- L'opérateur : « je suis d'accord ». La relecture autonome (D-170) commence par une **ombre de terrain**. Après le lot, Ariane visite les cuts que l'opérateur aurait relus, verts compris : zones PN et ADV avec leurs marges, abords des rouges et des différés, cuts isolés, liste « À contrôler ». Pour chacun, elle capture, calcule la pose qu'elle donnerait (moteur et hauteur apprise) et note l'écart avec la pose actuelle. **Elle ne modifie rien et ne valide rien.**
- La correction réelle viendra plus tard, avec l'opérateur, une fois les chiffres validés sur des parties réservées avec Écho.
- Chantier lancé : `claude/50-relecture-ombre`, au niveau fort. Réglage coupé par défaut, case dans le panneau. La trace est celle d'une visite humaine.

## D-172 — Règle SKIP de l'opérateur pour les premiers cuts (et tous les autres) (17 octobre 2026)

- L'opérateur : « si aucun point ne s'affiche oui, si un seul scanner s'affiche oui c'est à skip aussi, sinon il ne faut jamais les ignorer, il faut les visiter et corriger si besoin ».
- **Règle** : un cut se met en SKIP seulement si **aucun point** ne s'affiche, ou si **un seul scanner** s'affiche. Dans tous les autres cas, cuts 0 à 3 compris, Ariane le visite et le corrige si besoin, comme les autres.
- Le cut 1 de chaque partie posé par Ariane au lot des parties 2 à 7 (D-169) n'est donc pas une faute en soi : il faut vérifier s'il avait des points des deux scanners.
- Aujourd'hui Ariane refuse tout SKIP. Pour suivre la règle : d'abord une **détection en ombre** (« ce cut serait à SKIP : aucun point / un seul scanner »), notée au journal et comparée aux SKIP de l'opérateur dans les Échos ; l'envoi réel du SKIP, par le même geste qu'un humain, reste coupé et ne s'active qu'avec l'opérateur.

## D-173 — Condition de l'opérateur pour la test 7 : règles métier fonctionnelles et UX réorganisée (17 octobre 2026)

- L'opérateur : la test 7 ne se fabrique **que lorsque l'avancée sur les points du matin est réelle** (D-170 à D-172 : relecture autonome, pose seule en zones PN et ADV, règle SKIP). Elle doit être **fonctionnelle sur les règles métier** : elles agissent, pas seulement en ombre.
- Ce que j'en tire : chaque règle qui agit dans la test 7 doit avoir ses chiffres au banc, mesurés en validation croisée sur parties d'apprentissage puis jugés sur parties réservées, avec 0 mauvaise voie. Ce qui ne tient pas reste en ombre et c'est dit à l'opérateur.
- L'opérateur veut aussi une **réorganisation propre du panneau**, désorganisé par les derniers ajouts. Le chantier `claude/50-panneau-t7` est élargi : inventaire, nouvelle structure (lot, règles du prochain lot, résultats, relecture, détails repliés), sans perte d'information ni changement vers ESV.
- Temps et calcul : gros calculs et essais autorisés jusqu'au retour de l'opérateur.

## D-174 — Relecture autonome : la correction des verts de PN peut agir, le reste reste en ombre (17 octobre 2026)

- **Fait (étude `claude/50-zones-autonomes`, fusionnée dans 50-base)** : la sélection « méthode de l'opérateur » contient 94 % de ses corrections de plus de 10 mm.
- **Règle figée** (`datasets/relecture-reglages-proposes.json`) : 8 mm au moins, 45 mm de latéral au plus, écartement à 15 mm au plus de la médiane, sur les verts seulement, jamais un cut posé ou différé par le lot.
  - En validation croisée : 79 justes, 0 mauvaise voie, 6 abîmés sur 1 445. **PN 36/36.** ADV 18 % d'erreurs, abords 14 %.
  - Sur les parties réservées 1:25 et 1:11 : 0 mauvaise voie, PN 3/3.
- **Décision** :
  - dans la test 7, seule la correction des verts de PN est proposée en mode « corriger » ;
  - ADV, abords, verts hors zone, cuts du lot et SKIP restent en ombre ;
  - le réglage reste coupé par défaut ; l'opérateur choisit le mode dans le panneau.
- **Non démontré** : la porte des 9 % demande 39 actions sans erreur, et il n'y en a que 9 de jugées. Les Échos des parties 2 à 9 du projet 2 suffiraient.
- **Suite** : atelier P-7 pour la pose en ADV, aux abords et dans les grappes. La SKIP « un seul scanner » ne se mesure pas : ESV fond les scanners en un seul nuage.

## D-175 — Revue de la relecture de fin de lot : pas de fusion avant 11 corrections (17 octobre 2026)

- **Revue adverse** : quatre angles (écritures, trace, fidélité à l'étude, régressions), chacun repris par un sceptique. Synthèse dans `scratchpad/revrelo/SYNTHESE_REVUE.md`, hors dépôt.
- **Ce qui tient (F)** :
  - mode coupé : commandes identiques octet pour octet (5 scénarios et un lot réel rejoué, 335 commandes) ;
  - mode ombre : aucune commande d'écriture ;
  - le code rend la décision de l'étude sur 1 323 cuts sur 1 323 ;
  - PN : 36 justes, 0 erreur, 0 mauvaise voie.
- **Ce qui bloque (F)** :
  - le rôle « vert » est présumé : un SKIP de l'opérateur, un cut repris à la main ou le dernier cut d'un lot borné peuvent être corrigés, jusqu'à écraser une correction de l'opérateur ;
  - deux passes peuvent tourner en même temps.
- **Constats importants (F)** :
  - **le geste de validation** : l'opérateur valide toujours par **Maj+Espace** (1 377 fois sur 1 377 dans les Échos), jamais par Ctrl+Entrée ;
  - **les réglages** : s'ils sont absents ou faux, la règle retombe sur un défaut plus permissif ;
  - **le plafond de 120 cuts** coupe les PN ;
  - **la chaîne d'appuis** part des poses du lot, contrairement à l'étude ;
  - **le rythme** : il n'y a pas de pause, et la passe démarre 1,5 s après le lot.
- **Constat (F)** : en ombre, ESV écrit lui-même « vu » sur chaque cut neuf affiché. Une visite de l'opérateur fait la même chose. Mais le panneau et la fiche disaient « ne modifie rien » : il faut les corriger et le dire à l'opérateur.
- **Nuance de chiffre (F)** : 29 des 36 corrections PN justes viennent des parties 12 et 13, qui n'ont pas de lot. Sur des parties traitées par lot, on n'a que 7 PN sur 7.
- **Décision** :
  - la branche n'est pas fusionnée ;
  - un chantier de correction appliquera les 11 points ;
  - le mode « corriger » passera par le geste de l'opérateur (Maj+Espace), ou restera verrouillé tant que ce geste n'est pas prouvé.

## D-176 — Avis de l'opérateur sur la relecture de fin de lot ; rythme et départ (17 octobre 2026)

- **L'opérateur** : « d'accord, on teste, je veux voir ce que ça donne. Je suis un peu dubitatif : je pensais qu'elle le ferait au fur et à mesure, comme un véritable opérateur. »
- **Ce que j'en retiens** : la façon naturelle, c'est d'appliquer la règle **au fil du lot**. Quand le lot passe dans un PN ou une ADV, ou sur un rouge isolé, il visite et corrige aussi les cuts voisins (verts compris), puis il reprend vers le rouge suivant.
  - La logique est la même que celle de la passe de fin de lot : sélection, calcul, règle prudente. Seul change le moment où elle s'applique.
  - La test 7 garde la passe de fin de lot, parce qu'elle est prête et revue. Le mode « au fil du lot » devient le chantier suivant ; il sera comparé à la passe sur les mêmes parties.
- **Rythme** :
  - pas de pauses artificielles, car le lot Orbite n'en fait pas non plus et l'opérateur n'en voit pas l'utilité ;
  - **départ automatique juste après le lot, sans compte à rebours.** l'opérateur : « pas besoin de toute cette fantaisie ; quand Ariane travaille, je ne corrige pas un cut ». Le bouton d'arrêt de la passe reste ;
  - cela remplace le point 10 de D-175, qui demandait des pauses et un départ au clic.

## D-177 — l'opérateur livrera 1 000 à 1 500 corrections, avec une documentation, pour le méga cerveau (17 octobre 2026)

- **L'opérateur** : il livrera « le double ou le triple » des 500 corrections prévues pour la GCV2 (lot G du plan), de quoi mesurer un vrai écart avec l'ancienne version. Il fera aussi joindre une documentation.
- **Protocole retenu** :
  - lot Orbite avec la version courante, puis Écho sur la même partie, exports d'origine gardés ;
  - de préférence des parties neuves, et pas seulement du projet 2 ;
  - les PN et les ADV notés (début, fin, aiguilles).
- **Partage des parties** : dans le manifeste, apprentissage ou réservée, **avant** toute lecture des résultats. Une partie sur trois environ est gardée pour le jugement.
- **Écart avec l'ancienne version** : mesuré hors ligne, en rejouant les mêmes captures avec l'ancien moteur et avec le nouveau. L'opérateur n'a pas à faire tourner deux versions.
- **Documentation** : avant de la verser dans un dépôt, vérifier qu'elle n'est ni propriétaire ni sensible. Les deux dépôts sont publics. Sinon, la garder hors dépôt et n'en reporter que les règles, reformulées.
- **Précision de l'opérateur, sur les corrections des débutants** : « elles sont utiles, car j'y applique le bon comportement de la règle métier. La lacune des débutants est bien plus dans la règle métier que dans leur placement sur le nuage. » Conséquence : les Échos sur des parties de débutants servent à apprendre **la sélection** (quoi relire, où, avec quelles marges, quand corriger). Les couples Orbite → Écho servent à apprendre **la précision de pose d'Ariane**. Les deux jeux restent séparés dans le manifeste.

## D-178 — Pas de le niveau le plus fort avant la dernière session qui précède la réinitialisation hebdomadaire (17 octobre 2026)

- **L'opérateur** : il reste 85 % de l'utilisation hebdomadaire. La réinitialisation a lieu demain, dimanche 18 octobre, à 22 h. D'ici là, **le niveau le plus fort est interdit, sauf pendant la dernière session de 5 h qui précède cette réinitialisation**.
- **Conséquences** :
  - les chantiers et les revues tournent avec le modèle de session par défaut ;
  - la relecture de la test 7 se fait **sans le niveau le plus fort dans tous les cas**, avec le modèle de session au niveau d'effort le plus haut. L'opérateur : « il suffira pour la test 7 » ; puis, le quota étant presque épuisé, il garde **le niveau rapide** comme modèle de session pour cette relecture (D-181) ;
  - aucun agent ni workflow ne porte un agent du niveau le plus fort avant elle.

## D-179 — Maj+Espace sur un vert valide sur place, sans changer de cut (17 octobre 2026)

- **L'opérateur** : « Maj+Espace sur un vert ne fait pas avancer au prochain cut non validé, juste ça valide. » ESV **reste sur le même cut**.
- **Conséquence pour la relecture corrigée (5c67a64)** : la passe attendait l'arrivée au cut + 1 comme preuve de sa validation. La maquette avait été réglée ainsi, hors dépôt. Sur le vrai ESV, elle se serait arrêtée après la première correction : rien de faux, mais une passe inutile.
- **Correction décidée** :
  - preuve de la validation : la ligne écrite « valid » **et** le même cut toujours affiché ;
  - la passe avance ensuite d'un pas, avec le geste de l'opérateur ;
  - la maquette des essais valide sur place, comme le vrai ESV.
- La correction est faite avec les défauts que la contre-revue retiendra, avant la fusion.

## D-180 — l'opérateur accepte les chiffres de l'ADV et des abords : ils pourront agir en mode corriger (17 octobre 2026)

- **L'opérateur** : « Je trouve les chiffres acceptables, on les améliorera en cours de développement. » Les chiffres en question sont ceux de l'étude (parties d'apprentissage) :
  - PN : 36 justes sur 36 actions, 0 erreur ;
  - ADV : 11 justes sur 17, 18 % d'erreurs, 1 cut abîmé ;
  - abords (voisins verts d'un rouge isolé, d'une grappe ou d'un différé) : 30 justes sur 37, 14 % d'erreurs, surtout des écarts de hauteur ; 0 mauvaise voie dans toutes les zones.
- **Ce que j'en retiens** : c'est un choix de l'opérateur, pas une porte franchie. Le seuil de 9 % n'est **pas démontré** pour l'ADV et les abords (il faut 39 actions sans erreur, et il n'y en a que quelques dizaines de jugées). L'opérateur accepte ce risque pour avancer et mesurer sur le terrain.
- **Décision** (modifie D-174, qui reste valable pour le reste) :
  - dans la test 7, le mode « corriger » peut agir sur les verts de **PN, d'ADV et d'abords**, avec la même règle prudente (8 mm au moins, 45 mm de latéral au plus, écartement à 15 mm au plus, verts seulement) ;
  - restent en ombre : les verts hors zone (2 actions seulement), tout cut posé ou différé par le lot, le SKIP ;
  - le défaut reste **coupé** : c'est l'opérateur qui choisit « corriger » dans le panneau, donc l'activation sur le terrain reste son geste ;
  - les réglages gardent un interrupteur par zone, pour repasser une zone en ombre sans toucher au code.
- **Mesure sur le terrain** : l'ombre continue de calculer et de noter toutes les zones ; les Échos de l'opérateur qui suivent un lot en mode corriger montrent s'il a dû reprendre des cuts corrigés par Ariane. C'est la mesure qui dira si la zone peut rester ouverte.
- **Suite** : le changement part sur la branche de la relecture, avec les corrections de la contre-revue en cours et celle de D-179, avant la fusion dans 50-base.

## D-181 — Quota presque épuisé : le niveau rapide pour la relecture de la test 7, travail resserré (17 octobre 2026)

- **L'opérateur** : il reste très peu de quota ; il refuse de repasser sur niveau fort. La relecture de la test 7 se fait avec **le niveau rapide**, au plus haut effort, sans le niveau le plus fort.
- **Conséquences** :
  - la contre-revue lancée à cinq angles et au plus haut effort est **arrêtée** : elle relisait du code que D-179 et D-180 font changer ;
  - un seul agent applique D-179 (Maj+Espace sur place) et D-180 (ADV et abords), avec un seul verify complet à la fin ;
  - la contre-revue est refaite **une fois**, resserrée (écritures et trace d'abord), sur la tête corrigée ;
  - l'atelier P-7 finit ses derniers sceptiques puis s'arrête ; pas de nouveau gros calcul avant la test 7 ;
  - pas de nouvel atelier sans nécessité : les essais ciblés d'abord, le verify complet une seule fois.

## D-182 — P-7 : la combinaison des quatre correctifs reste en ombre, hors test 7 (17 octobre 2026)

- **Fait (validation croisée sur les parties d'apprentissage, branche `claude/50-p7-combi`)** : les quatre correctifs (différés en chaîne, voisins sûrs, graine d'écartement fictive, garde de paire) tiennent à la réfutation. La combinaison des trois utiles passe de 79 à 124 justes, avec +3 erreurs, 0 cut abîmé en plus, 0 mauvaise voie ; PN 36/36 inchangé.
- **Pourquoi elle n'agit pas** : le gain vient de 51 actions sur des cuts que le lot a différés. 37 déplacent un rail de plus de 45 mm en travers, ce que D-159 interdit ; 7 visent un point à plus de 200 mm de la pose d'ESV, où la vue d'ESV n'est pas rejouée (D-156).
- **Décision** : la test 7 garde la règle de D-180 (PN, ADV, abords ; verts seulement ; jamais un cut du lot). La combinaison reste en ombre sur sa branche, qui n'est pas fusionnée.
- **Non fait, pour économiser le quota (D-181)** : le jugement unique sur les parties réservées. Il se fera plus tard, avec les réglages figés `datasets/relecture-reglages-p7-combinaison.json` et les critères de la synthèse P-7 (§ 3.3).
- **Pistes suivantes** : recentrer puis recapturer (74 cuts hors de portée), garde verticale (16 cuts laissés, 9 actions fausses de hauteur), robustesse de la chaîne.

## D-183 — Relecture finale de la test 7 : le code est bon, deux défauts de texte corrigés avant l'envoi (18 octobre 2026)

- **Fait (relecture finale, plus haut effort, 248 appels d'outils, sur le paquet tel que l'opérateur l'installe)** : aucune écriture sans le choix de l'opérateur, aucune marque d'Ariane ; mise à jour par-dessus la test 6 : relecture coupée, aucune clé de stockage ne peut l'activer ; mode coupé : commandes identiques à la test 6 ; ombre : 0 écriture d'Ariane ; corriger : 20 corrections = 20 poses = 20 Maj+Espace = 20 écritures « valid » sur la maquette ; arrêt et déblocage tiennent ; retour arrière vers la test 6 sans erreur ; version « 4.9.5 test 7 » partout, 0 erreur de console. Ce qui n'a pas pu être vu : le vrai ESV, Edge, un gros cache.
- **Défauts bloquants, corrigés (5ca5e49)** : (1) la consigne annonçait « Comme avant » coché et la case de la règle vide, faux après une mise à jour (« Tout recentré » et la règle sont gardés) ; (2) un code de projet ESV restait dans `DECISIONS.md` (forme courte que l'essai ne reconnaissait pas) : retiré de banane et du pilote, l'essai reconnaît la forme courte (rouge sur l'ancien fichier, vert après). L'historique git garde la trace du code ; l'effacer demande de réécrire l'historique, donc l'accord de l'opérateur.
- **Défauts importants et mineurs, corrigés** : la passe ne part seule que pour un lot jusqu'à la fin de la partie (sinon la carte dit pourquoi) ; avis « partie complète » : « Aucune pose ni validation n'a été envoyée à ESV » (une capture de lecture part) ; durées « 3 à 9 minutes en Ombre, 12 au plus en Corriger » et « ×4,5 à ×9 » ; texte du panneau sans « L'opérateur » ni « propose » brut ; poids du journal mesuré à 12 Ko par cut ; export après « Relecture finie » ; remettre « Coupée » après la séance.
- **Laissé tel quel, à décider avec l'opérateur** : (a) le choix de la relecture est à environ 1 750 px sur 2 636, sous « Résultats du dernier lot », alors qu'il se règle avant le lot (la consigne dit où il est) ; (b) pendant la passe, le haut du panneau dit « Arrêté » ; (c) hygiène héritée, déjà dans la test 6 : noms d'autres IA dans des fiches, `claude/…` dans 55 fichiers, un lien d'artefact, des chemins locaux, le pseudo « L'opérateur » dans 76 fichiers, des exports bruts dans l'historique de banane (tests/corpus, fixtures, incidents, 14 Mo). Rien de neuf apporté par la test 7.
- **Chiffres à ne pas sur-lire** : PN 36/36, dont 29 viennent de parties sans lot ; borne haute 9,6 % : la porte des 9 % (39 actions) n'est pas franchie non plus pour le PN.

## D-184 — Test 7 au terrain : premiers lots en mode corriger, parties 10 et 11 (18 octobre 2026)

- **Reçu et archivé** dans banane-data (fe7299d, baad843) : deux exports du 18/10, 9 h 37 à 9 h 50, avec « Tout recentré », règle « grappe » coupée et relecture « corriger ». Pas d'Écho : rien n'est encore jugé contre la pose de l'opérateur.
- **Partie 10** : lot de 9 cuts, 9 posés. Relecture seule, 22 s : 12 relus, 1 corrigé (cut 4130, 31 mm, écartement 1 474,8 → 1 439,2 mm pour une médiane de 1 433,5), 12 « vu ».
- **Partie 11** : 131 cuts, 119 posés, 12 différés, 6,4 min. Relecture seule, 4 min 20 s (affiché : 8 min 42 s) : 144 relus (PN 67, ADV 40, abords 32, écartement 4, hors zone 1), **17 corrigés** (11 PN, 6 ADV ; 9 à 44 mm, aucun de 50 mm ou plus), 139 « vu ». 14 des 17 cuts corrigés étaient dans la liste « À contrôler » (63 cuts sur 409 candidats).
- **Sain** : 437 écritures PUT, toutes en 204 ; aucune pause ; contrat ESV inchangé ; relecture démarrée seule après un lot jusqu'à la fin de la partie, comme prévu.
- **Non jugé** : si les 18 corrections sont justes. Il faut l'œil de l'opérateur ou un Écho sur ces cuts. Rien ne dit non plus que le seuil de 9 % tient pour l'ADV et les abords.
- **Proposition retirée** : remplacer Ctrl+Entrée par Maj+Espace pour le dernier cut du lot. Ctrl+Entrée vient de la décision de l'opérateur (D-065, KI-069) ; Maj+Espace sur un cut rouge passe à un autre cut et risque de faire quitter la partie. L'opérateur avait accordé le changement ; il n'est pas fait. Un essai sur le vrai ESV (Maj+Espace sur le dernier cut rouge d'une partie) trancherait.
- **Défaut d'export à instruire** : le volume 1 de l'export de 9 h 50 contient une copie du volume 2 (27,8 Mo au lieu d'environ 17). Les données sont complètes ; seul le poids est faux. Cause non cherchée.
- **Suite** : lot en « Ombre » sur une partie neuve ; Écho de l'opérateur sur les cuts corrigés (4130 de la partie 10, les 17 de la partie 11) pour les juger.

## D-185 — Écho de l'opérateur sur la partie 11 : les 17 corrections d'Ariane tiennent, mais la relecture a laissé 15 erreurs (18 octobre 2026)

- **Reçu et archivé** (banane-data, 5e35fe1) : Écho de 731 visites (12 h 32 à 12 h 54), 11 zips, avec les notes de l'opérateur sur les zones. Jointure faite avec `tools/jointure-echo-orbite.cjs` (règle « visité = bon » à 0,8 s) sur le journal du lot.
- **Les 17 corrections d'Ariane** : l'opérateur n'en a déplacé aucune (0 mm d'écart avec sa pose finale). 8 ont une référence solide (visite d'au moins 0,8 s) ; 9 (cuts 8375 à 8379, 9569 à 9582) n'ont été vues que 0,3 à 0,7 s, sans aucun geste. L'opérateur : « le reste c'est très bien ». Aucune correction d'Ariane n'a été défaite.
- **Ce que la relecture a laissé** : l'opérateur a corrigé de plus de 10 mm **15 verts** que la relecture n'avait pas corrigés (5546, 6391, 6415 à 6419, 7177, 7299, 7300, 7389, 7409, 7410, 7411, 7414) et **1 cut posé par le lot** (7420, 31,6 mm). Sur les 122 verts relus et laissés, 5 étaient faux (4 %). Les 12 différés du lot ont tous été corrigés par l'opérateur.
- **Trois causes, lues dans le journal** :
  1. **Plafond de 40 cuts en ADV** (`plafondParZone`) : sur environ 278 cuts de zones d'ADV détectées (6425–6488, 7288–7350, 7388–7470, 8223–8290), seuls 40 ont été relus (6425 à 6466). Manqués : 7299, 7300, 7389, 7409 à 7414, dont 6 étaient dans la liste « À contrôler » (la liste n'est donc pas entièrement visitée).
  2. **Première zone d'ADV non détectée** : l'opérateur l'a contrôlée de 6362 à 6424 (cut 6391 dans un cœur d'ADV, pose mauvaise). Ses cuts sont entrés comme « écartement », en ombre seulement (D-180) : Ariane disait « je corrigerais » pour 6391 (18,4 mm), 6416 (17,4 mm) et 7177 (14,7 mm), proches des 18,6, 14,5 et 17,6 mm de l'opérateur, sans avoir le droit de corriger. 6417 à 6419 n'ont pas été relus.
  3. **Cut isolé 7177** : Ariane n'a pas contrôlé le cut d'avant ni celui d'après.
- **Marge de fin d'ADV** : l'opérateur contrôle jusqu'à 8309 (aiguille 8257), la zone d'Ariane s'arrête à 8290. Au-delà de 8290, aucune erreur de plus de 10 mm (8291 : 8,0 mm) : pas de preuve que la marge d'Ariane était trop courte.
- **Notes de l'opérateur à garder** : ADV 6362 → 6480 (aiguille 6456) ; ADV commencé à 7299 sans aiguille (même voie), contrôle jusqu'à 7385, aiguille 7390, fin de marge 7456 ; ADV avec marge commencé à 8229, fin d'aiguille 8257, fin de marge 8309 ; PN 4558 (écrit 4458, confirmé 4558 par l'opérateur) et 5528 très bien (seul 5546 à revoir).
- **Cap de l'opérateur** : un cut corrigé = un cut appris pour GCV2. Cet Écho compte **77 cuts corrigés** par l'opérateur (11 différés, 57 verts hors lot, 9 posés par le lot), dont 27 de plus de 10 mm.
- **Propositions, à décider avec l'opérateur** (rien n'est changé dans 50-base) : lever le plafond de 40 en ADV ; élargir la détection d'ADV pour couvrir la marge d'entrée et chaîner les zones proches ; laisser corriger les cuts « écartement » dans les mêmes limites ; contrôler le cut d'avant et d'après un cut isolé ; visiter toute la liste « À contrôler » ; revoir la marge de fin (8290 contre 8309), sans erreur démontrée.
- **Limites** : une seule partie, un seul Écho ; 9 des 17 corrections reposent sur une visite rapide et sur la note de l'opérateur ; le plafond de 40 explique 7 des 15 oublis, la zone non détectée 6 (6391, 6415 à 6419), l'isolé 1 (7177) ; 5546 reste à expliquer ; plusieurs cuts relus ont une référence trop courte ou absente (8296, 9571, 9195…), donc non jugés.

## D-186 — Corrections de la couverture de la relecture, préparées sur une branche, rien d'activé (18 octobre 2026)

- **L'opérateur** (réponse à D-185) : oui, préparer les corrections ; le PN du début est bien 4558. Il demande aussi si « chaque différé corrigé = un cut appris » : le principe est noté (D-144, D-177) et les 12 différés de la partie 11 ont tous une pose de l'opérateur, mais aucun n'est encore dans le jeu d'apprentissage : toute partie reçue après le 16/10 est réservée (`datasets/manifeste-parties.json`) jusqu'à une décision écrite. Proposition faite à l'opérateur : passer la partie 11 en apprentissage (elle a servi à juger puis à régler ces corrections). Réponse attendue.
- **Branche `claude/50-relecture-couverture`** (de `claude/50-base` da9debf, deux commits : eed6390 et 2bf876d). Essais d'abord rouges, puis verts ; la relecture reste coupée par défaut, c'est l'opérateur qui choisit « corriger ».
  1. **Plus de plafond en ADV** (il était de 40 cuts) ; les budgets des abords (70), des verts hors zone (20) et de l'écartement (20) restent.
  2. **Zones d'ADV enchaînées** quand le trou entre elles est de 40 cuts au plus (l'opérateur contrôle d'un trait 7288 à 7470 ; trou de 37 cuts).
  3. **Cuts de la liste « À contrôler » et cuts « écartement » jamais écartés par un budget de zone** ; le plafond global facultatif reste un choix explicite.
  4. **Cut « écartement » relu avec son cut d'avant et son cut d'après** (marge de 1).
  5. **Zone « écartement » corrigeable si les réglages l'ouvrent** (H5 de l'audit rouvert, accord de l'opérateur) : fermée par défaut et par tout fichier qui ne l'ouvre pas, ouverte dans le fichier proposé, mêmes limites que les abords (8 mm au moins, 45 mm en travers au plus, écartement à 15 mm de la médiane, verts seulement, jamais un cut du lot).
- **Rejeu de la sélection sur les entrées de la partie 11** : 391 cuts relus au lieu de 144 ; 13 des 15 oublis seraient relus (restent 6418 et 6419, dans la zone d'ADV non détectée) ; durée estimée par le panneau : 21 min (à 3 s le cut), mesurée vers 12 min à 1,8 s le cut, contre 4 min 20 s. **Non établi** : que ces cuts seraient bien corrigés (il faut les captures) ; seuls 3 cuts « écartement » ont leur proposition comparée à celle de l'opérateur (6391, 6416, 7177 : à 3 mm près), un quatrième (8296) n'a pas de référence.
- **Pas fait** : détecter la première zone d'ADV (6362–6424, recherche à faire sur les nuages de la partie 11), la marge de fin à 8309, la version de test 8 et sa consigne (la consigne annonce encore 3 à 9 minutes en Ombre et 12 au plus en Corriger : à changer avant tout envoi).
- **verify complet** : en cours au moment de l'écriture ; résultat dans `fiches/REPRISE_AUTONOME.md`.

## D-187 — Test 8 (4.9.5.8) construite ; la partie 11 passe en apprentissage (18 octobre 2026)

- **L'opérateur** : « oui vas y » à la construction d'une version de test 8 avec les corrections de couverture de la relecture (D-186) ; « absolument » au passage de la partie 11 du second projet dans l'ensemble d'apprentissage (accord écrit ici, D-177 : un cut corrigé par l'opérateur = un cut appris pour GCV2). Il fournira d'autres corrections dans l'après-midi du 18 octobre.
- **Apprentissage** : `datasets/manifeste-parties.json` reçoit la partie 11 (second projet) comme « apprentissage », motif : elle a servi à juger puis à régler la couverture de la relecture. Les parties reçues après le 16/10 restent réservées tant qu'aucune décision écrite ne les passe en apprentissage.
- **Test 8** : branche `claude/50-relecture-couverture` (de `claude/50-base` da9debf, commit d58a6f1), manifeste `4.9.5.8`, paquet `ariane-4.9.5-test.8.zip`, 2 271 656 octets, SHA-256 `20bb3847ad6071bb7aba76d509ae6bb32821f2bc99e3955076c9627d843d1e06`. Pose inchangée, `src/engine.js` inchangé (identique à la base V4.6.0). La relecture reste coupée par défaut. Consigne : `consignes/seance-terrain-4.9.5-test-8-2026-10-18.md` (la relecture d'une partie comme la 11 passe d'environ 4 minutes à environ 12 : estimé, non mesuré).
- **verify complet** : 2 226 essais, 2 224 réussis, 0 échec, 2 ignorés (corpus natif absent) ; géométrie inchangée.
- **Rien activé, rien fusionné** : la branche n'est ni dans `claude/50-base`, ni dans `main`. Le zip a été remis à l'opérateur ; c'est lui qui choisit « Corriger » ou « Ombre » sur une partie neuve.
- **Non établi** : que les 13 cuts maintenant couverts seraient bien corrigés (il faut un lot et un Écho sur une partie neuve) ; la détection de la première zone d'ADV de la partie 11 (6362–6424) ; Maj+Espace sur le dernier cut rouge d'une partie.
- **Suite** : lot en « Corriger » et en « Ombre » sur des parties neuves, puis Écho ; exports de l'opérateur de l'après-midi (les archiver puis les lire comme D-184 et D-185) ; Échos des parties 10, 2, 7, 6, 4, 8, 9 du second projet.

## D-188 — Échos des parties 10, 14, 15 et 16 archivés ; compteur des cuts appris par la GCV2 ; nuit en autonomie (19 octobre 2026, vers 0 h 30)

- **L'opérateur** (avant de dormir) : « analyse tout ce que tu peux, je t'accorde toutes les autorisations durant ma nuit de sommeil et reprogramme comme d'habitude après chaque réinitialisation ». Je lis cette autorisation comme couvrant le travail, les outils, les branches et les archives ; **elle ne couvre pas** ce que l'opérateur s'est toujours réservé : fusion dans `main`, étiquette, publication, activation d'une pose sur le terrain, pas de PR sans demande. Réveil programmé : `send_later` +305 min.
- **Fichiers reçus** : Échos des parties 14 (4 zips), 15 (21 zips), 16 (12 zips) et 10 (1 zip), avec deux fichiers de notes de l'opérateur ; tout est archivé dans banane-data (4 collections `2026-10-18_v4.9.5.7_echo-partie-10/14/15/16`, commits 2df4abb à bcb9ebf). Aucune identité d'opérateur, adresse ni code de projet dans les zips (analyse de tout leur contenu). Les notes de l'opérateur contenaient le code de projet ESV en première ligne : il est retiré de l'archive (jamais dans un dépôt). L'opérateur dit que ces Échos sont ceux de l'opérateur débutant : il corrige des parties déjà validées, sans lot Orbite (comme les parties 12 et 13 du 16 octobre).
- **Manque** : l'export final de la partie 15 n'a pas été envoyé ; les segments 11 à 18 et 32 de ses sauvegardes manquent (l'Écho se lit jusqu'au cut 7601). Demande à faire à l'opérateur : le final de la partie 15 et les sauvegardes de 18 h 44 à 18 h 48.
- **Avis de l'opérateur sur l'apprentissage** (notes jointes) : ne pas tenir compte des SKIP dans les calculs pour l'instant ; **un cut corrigé = un cut appris et entraîné à la GCV2** ; tenir un compteur des cuts appris depuis le début de la 5.0, avec une file entre « en apprentissage » et « appris », à jour entre chaque séance ; les cuts visités et non modifiés (0,6 s) peuvent aussi être appris ; on ne s'arrêtera pas à 1 000 ou 1 500 cuts, il en faudra bien plus.
- **Compteur** (`tools/compteur-gcv2.cjs`, branche `claude/50-compteur-gcv2` ; `fiches/COMPTEUR_GCV2.md`) : sur les 10 Échos archivés (projet 1 : parties 12, 13, 14, 15, 16, 24, 29 ; projet 2 : parties 1, 10, 11), **1 631 cuts corrigés** (1 023 de plus de 5 mm, 527 de plus de 10 mm), 442 validés tels quels, 1 177 visités sans action d'au moins 0,6 s, soit 3 250 cuts apprenables ; SKIP non comptés (13). Le chiffre de la partie 11 (77) est celui de D-185. Tout est « en file » : le dépôt ne sait pas quand la GCV2 est entraînée.
- **Les 1 000 à 1 500 corrections de D-177 sont déjà dépassées** (1 631) ; reste à décider quelles parties on garde en réserve pour juger la GCV2 sans qu'elle les ait apprises.
- **Partie 10, lot Orbite contre pose finale de l'opérateur** : sur les 9 cuts posés par le lot (1 et 4122 à 4129), 7 sont gardés tels quels, un bouge de 4,4 mm (4122), un de 10,6 mm (4126, rail gauche). Le cut 4130 corrigé par la relecture (31 mm) : l'opérateur le retouche de 4,0 mm. Les 10 autres cuts relus par Ariane sont retouchés de 5,4 mm au plus (médiane 3,3 mm). L'opérateur écrit « RAS la pose et la relecture était parfaite » : les retouches de quelques mm sont des corrections au sens de l'Écho. La mémoire des cuts du lot (« aucun cut mémorisé d'Ariane ») n'était plus là au départ de cet Écho : à expliquer.
- **Parties 15 et 16 contre les notes de l'opérateur** : les zones qu'il cite portent bien des corrections (PN 144–160, ADV 5889–6081, petit PN 6169, ADV 7036–7232, PN 7598–7601 ; partie 16 : PN 1698–1702, aiguille 1775–1778, ADV 8735–8785). Partie 14 : 48 corrections par plages (3312–3322, 3790–3791, 5082–5094, 6591–6601, 8636–8649, 9436–9453) : « que des PN » d'après l'opérateur. Sur ces trois parties : 288 cuts corrigés, dont 117 de plus de 5 mm et 47 de plus de 10 mm.
- **Questions pour l'opérateur, une à la fois** : (1) quand un cut est-il « appris » : une fois archivé, ou une fois la GCV2 réentraînée ? (2) compter aussi les retouches de 5 mm ou moins (608 des 1 631) ? (3) garder quelques parties en réserve pour juger la GCV2 ? (4) les parties 14, 15, 16 sont-elles du projet 1 ? (5) le final de la partie 15.
- **À faire cette nuit** : verify de la branche du compteur, puis comparer les zones de l'opérateur (PN, ADV, aiguilles) à la détection d'Ariane sur les nuages des Échos 15 et 16 (première zone d'ADV non détectée, marges).

## D-189 — Le moteur contre la pose finale de l'opérateur sur les parties 14, 15 et 16 : mesure, aucun réglage (19 octobre 2026, nuit)

- **Méthode** : `node tools/relecture-autonome.cjs extraire` (hors ligne, branche `claude/50-compteur-gcv2`), sur les Échos archivés (D-188). Pour chaque cut visité par l'opérateur : le moteur livré (4.9.5.7), en première passe, sur les points capturés AVANT son premier geste, comparé à sa pose finale. Écart d'un cut = le plus grand des deux rails (mm, 3D, repère profil). Compte seulement les cuts où le moteur propose une pose pour les deux rails. Ces parties sont réservées (manifeste) : **lues pour mesurer, rien n'a été réglé**, aucun réglage n'a changé.
- **Départ de l'opérateur débutant contre l'opérateur** : sa pose de départ est à 5 mm ou moins de la pose finale de l'opérateur pour 79 % des cuts jugés (partie 14), 91 % (partie 15), 87 % (partie 16).
- **Moteur seul contre l'opérateur** (même cuts) : à 5 mm ou moins pour 90 % (partie 14, 77 cuts), 90,5 % (partie 15, 210 cuts, compte partiel), 72 % (partie 16, 227 cuts) ; à 10 mm ou moins pour 100 %, 98,6 %, 95 %. Il fait mieux que le départ sur la partie 14 (90 % contre 79 %), autant sur la 15, moins bien sur la 16 (72 % contre 87 %) : il rapproche les cuts que l'opérateur corrige, mais éloigne de l'opérateur des cuts déjà justes (partie 16 : plus loin de l'opérateur que la pose de départ, de plus de 1 mm, sur 160 des 227 cuts).
- **Sur les cuts que l'opérateur a corrigés de plus de 5 mm** (118 avec référence : 23, 36, 59) : le moteur propose une pose pour 63, se rapproche de l'opérateur pour 55 et s'en éloigne pour 3 ; à 5 mm ou moins de l'opérateur pour 47 sur 63 (75 %), à 10 mm ou moins pour 60 sur 63 (95 %). Pour 39 cuts, il **s'abstient** (« différé, pas d'appui » : 5 de la partie 16 à écartement hors contrat, plusieurs avec un rail absent ou ambigu) ; 16 cuts n'ont pas de nuage (dont 9 de la partie 15, dont des segments manquent).
- **Lecture** : ce moteur n'est utile à la relecture que sous une règle prudente (agir seulement quand sa pose s'écarte de la pose de départ d'au moins 8 mm, seuil de la règle prudente) ; sinon il éloigne de l'opérateur des cuts qui étaient déjà justes. Et il ne couvre qu'un peu plus de la moitié des cuts que l'opérateur corrige de plus de 5 mm.
- **Limites** : trois parties, un seul opérateur débutant ; la partie 15 est tronquée (export final absent) ; l'écart est celui du cut entier, pas de la seule zone ; la règle prudente n'est PAS jugée ici (il manque la table des zones PN et ADV de ces parties, sans lot Orbite) ; les cuts de la zone ADV notée par l'opérateur ne sont pas séparés des autres dans cette mesure. Je n'ai pas non plus mesuré la détection des zones d'ADV et de PN : l'indicateur par cut de la surface du moteur n'est pas la détection de zone, il ne la prouve ni ne l'infirme.
- **Suite** : (1) juger la règle prudente figée sur ces trois parties, avec une table de zones construite à partir des notes de l'opérateur ; (2) revoir les abstentions du moteur dans les zones qu'il corrige (appuis) ; (3) quand l'opérateur enverra le final de la partie 15, relancer.

## D-190 — La règle prudente figée, jugée sur les parties 14, 15 et 16 ; zones d'ADV et de PN contre les notes de l'opérateur (19 octobre 2026, 4 h)

- **Ce qui est jugé** : la règle de service figée de D-180 (variante `chaîne+h`, agir seulement si la pose du moteur s'écarte d'au moins 8 mm de la pose de départ, rail déplacé de 45 mm au plus en travers, écartement à 15 mm de la médiane ; zones PN, ADV et abords ; jamais sur les verts hors zone). **Rien n'est réglé** : les parties 14, 15 et 16 sont réservées (manifeste), lues avec `--juger-partie-reservee`, aucun réglage ne change d'après ce résultat. Outil : `relecture-autonome.cjs table --sans-lot` (nouveau, branche `claude/50-compteur-gcv2`) : sans lot Orbite, les zones se reconnaissent par le moteur sur tous les cuts visités, sans aucune étiquette de l'opérateur.
- **Résultat sur 528 cuts mesurables** (90, 206, 232) : l'opérateur corrige de plus de 10 mm **35 cuts** ; la règle agit sur 40 cuts, **ramène 29 de ces 35 à 10 mm ou moins de la pose de l'opérateur (83 %)**, en reproduit 26 à 5 mm ou moins, **0 mauvaise voie**, **2 cuts abîmés** (un en partie 15, un en partie 16 : une pose qui était juste, déplacée de plus de 10 mm de celle de l'opérateur), 3 petits déplacements dans le gris (5 à 10 mm). Elle **laisse faux 6 cuts**, tous en partie 16 ; elle s'abstient sur 87 cuts. Erreur parmi les actions : 5 % (2 sur 40), borne de Wilson à 95 % ≤ 16,5 % ; part de cuts abîmés : 0,4 % de tous les cuts visités. Par partie : 14 → 15 corrections justes sur 17 actions, 0 abîmé ; 15 → 6 sur 12, 1 abîmé ; 16 → 8 sur 11, 1 abîmé, 6 laissés faux.
- **Lecture** : la porte figée (0 mauvaise voie, erreur parmi les actions ≤ 9 %) est franchie en total (0 ; 5 %). Elle ne l'est pas partie par partie à la lettre en partie 16 (1 sur 11 = 9,1 %), et la borne de Wilson (≤ 16,5 %) est loin au-dessus de 9 % : trois parties ne prouvent pas la porte, elles ne l'infirment pas non plus. La règle se comporte sur ces trois parties comme sur les six d'apprentissage (1:12 : 21 justes sur 21 actions ; 1:13 : 12 sur 17). **Aucune activation n'est décidée ni proposée par moi** : c'est le choix « corriger » du panneau, et il reste à l'opérateur.
- **Zones reconnues par le moteur contre les notes de l'opérateur** :
  - **Partie 14** (« que des PN ») : 6 PN reconnus (cœurs 3314–3320, 3783–3791, 5086–5096, 6593–6601, 8637–8648, 9441–9448) ; chacun tombe sur une plage où l'opérateur a corrigé (3312–3322, 3790–3791, 5082–5094, 6591–6601, 8636–8649, 9436–9453), et toutes ses plages de corrections sont couvertes. Aucune zone d'ADV, aucune fausse zone.
  - **Partie 15** : PN 144–160 reconnu en entier (cœur 148–156, marges 144–162) ; PN 7598–7614 à 71 % (7598–7609 ; 10 cuts de la plage ne figurent pas dans l'Écho reçu) ; ADV 5889–6081 reconnue de 5890 à 6033 (75 %) et ADV 7036–7232 de 7008 à 7163 (65 %), avec un PN en 7220–7227 qui tombe dans la zone de l'opérateur. **Le manque vient surtout des données absentes** : les cuts 6034–6081 et 6169–6173 sont tous « sans nuage » (segments 11 à 18 de l'export non reçus), 8137–8151 n'est pas dans l'export. Pour 7164–7232, 27 cuts sur 69 n'ont pas de nuage ; il reste ~42 cuts avec nuage où la fin de zone n'est pas reconnue.
  - **Partie 16** : ADV 8735–8785 reconnue en entier (8718–8804 avec marges) ; les huit PN que l'opérateur n'a pas voulu noter (« il y a quasi que ça ») sont reconnus à 5886, 6172, 6424, 6985, 7197, 7416, 8364 et 8973, chacun sur une plage où il a corrigé ; **le PN 1678–1702 n'est pas reconnu comme PN mais comme ADV** (1693–1814, avec l'aiguille de l'opérateur au cut 1778 : c'est bien une zone d'ADV à cet endroit, l'opérateur l'a notée comme PN en début de plage) ; une 3e ADV reconnue, 4006–4071, sur une plage où l'opérateur a corrigé (4030–4040) : à lui de dire si c'est une ADV.
- **Où tombent les corrections de l'opérateur de plus de 10 mm** (42 cuts mesurables sur les trois parties) : **27 dans les PN**, 8 dans les ADV, **7 hors de toute zone reconnue** (6 en partie 16, 1 en partie 15). Les PN, qui sont un tiers des cuts visités (217 sur 686), portent près des deux tiers des grosses corrections. La règle ne touche pas les cuts hors zone (ils restent en ombre, décision D-180) : ces 7 cuts, 17 % des grosses corrections, lui échappent par construction.
- **Limites** : trois parties, un seul opérateur débutant ; les zones n'existent que sur les cuts que l'opérateur a visités (pas de lot) ; la partie 15 est tronquée ; la borne de confiance reste large (≤ 16,5 %).
- **Suite** : quand l'opérateur enverra le final de la partie 15, relancer (extraire, table, juger). Question pour l'opérateur : la zone 4006–4071 de la partie 16 est-elle une ADV ?

## D-191 — Réponses de l'opérateur sur le compteur de la GCV2 (19 octobre 2026, matin)

- **« Appris » = la GCV2 est entraînée dessus** (pas seulement archivé). Aucune GCV2 n'est encore entraînée : le compteur « appris » reste à 0 ; les 1 631 cuts corrigés sont tous « en file ».
- **Retouches de 5 mm ou moins** : l'opérateur ne tranche pas (« chaque cut doit être entraîné pour améliorer précision et fiabilité, à toi de voir »). Choix : le compteur de l'opérateur compte **tous** les cuts corrigés, quelle que soit l'ampleur ; le chiffre « de plus de 5 mm » reste affiché à part, pour ne pas confondre le nombre d'exemples et le nombre d'exemples qui apprennent quelque chose. À rediscuter si l'entraînement montre que les petites retouches ne servent à rien.
- **Parties 14, 15 et 16** : « le projet de l'opérateur débutant », comme les parties 12 et 13 (projet 1). Les sources du compteur ne sont plus « à confirmer ».
- **Partie 15, export final** : l'opérateur va chercher, il ne l'a peut-être plus.
- **Zone 4006–4071 de la partie 16** : l'opérateur répondra dans la journée.
- **Parties en réserve pour juger la GCV2** : l'opérateur demande ce que cela veut dire ; explication donnée (un examen que la GCV2 n'a jamais vu) ; décision en attente.

## D-192 — l'opérateur valide le plan ; rotation examen → apprentissage ; suite du plan des règles métier et conception G0 écrites au niveau le plus fort (19 octobre 2026, matin)

- **L'opérateur** : « Ne t'en fais pas, j'aurai toujours de nouvelles parties inédites pour nous tester. À toi de me dire si c'est réellement utile ou pas ; je vais avoir de nouvelles corrections à te fournir chaque jour, chacune dans le but de réaliser le méga cerveau GCV2. Je valide tout ton plan de développement. » Il lance le niveau le plus fort une dernière fois pour prendre connaissance du contexte, **élaborer la suite du plan des règles métier**, puis **attribuer chaque mission à un niveau de modèle**, avant de lancer lui-même le développement de la GCV2 avec le niveau recommandé.
- **Parties réservées** : avec des parties neuves chaque jour, la réserve permanente n'est plus nécessaire ; la règle devient une **rotation** : toute partie nouvelle est d'abord un examen (réservée, jugée avec les réglages et paramètres figés), puis passe en apprentissage après décision écrite. **Deux témoins fixes**, jamais appris : 1:25 et 1:11, pour comparer entre elles les versions successives de la GCV2. Réponse à l'opérateur : utile, et sans perte d'aucune correction.
- **Écrit** (branche pilote) : `fiches/PLAN_SUITE_5.0.md` (état des lieux, rotation, cycle quotidien, 11 missions règles métier RM-1 à RM-11, 7 missions GCV2 G0 à G2, attribution des niveaux, modèle de la session GCV2, décisions de l'opérateur, calendrier) et `fiches/G0_GCV2_CONCEPTION.md` (la GCV2 comme couche qui choisit, corrige et doute au-dessus du moteur : hypothèses rejouables depuis le réservoir de cellules, la voie prédite et les voisins ; score de justesse appris et calibré ; garde-fous non appris ; seuils τ et δ ; protocole d'apprentissage et de jugement ; ordre relecture puis lot ; rappel atteignable comme première porte).
- **Niveau recommandé pour la session GCV2** : **fort, effort haut** pour l'orchestrateur et le relecteur ; **rapide** pour les développeurs en sous-agents ou sessions distantes (effort haut pour G1-b et G1-d) ; **éclair** pour la mécanique. Le plus fort ne développe pas : il revient sur un seul point de passage, après G1-b, si l'opérateur le demande.
- **Premières missions à lancer** : G1-a (jeu d'hypothèses et rappel atteignable), RM-1 (première ADV de la partie 11), RM-4 (abstentions), RM-10 (manifeste : rotation et passage de 1:14, 1:15, 1:16, 2:10 en apprentissage, sur confirmation de l'opérateur) ; RM-5 à chaque export de la test 8.
- **Réveil nocturne** : le déclencheur programmé pendant le sommeil de l'opérateur (`trig_018ksb7jSBYZVyEzpkmWsC1q`, 08 h 32 UTC) est **supprimé** : l'opérateur est réveillé et lance une session dédiée ; le cycle quotidien du plan le remplace.
- **Ce qui reste à l'opérateur** : relecture de G0, confirmation de RM-10, zone 4006–4071 de la partie 16, final de la partie 15, fusions, activation. Fusion dans `main`, étiquette et publication restent les siennes.

## D-193 — l'opérateur : « je te laisse tout lancer de façon autonome » ; RM-10 fait, G1-a et RM-4 lancés (19 octobre 2026, matin)

- **L'opérateur** : « Je te laisse tout lancer de façon autonome. N'oublie pas de me tenir à jour du compteur de cuts appris et de sa file d'attente. » Je lis cette autorisation comme la confirmation de RM-10 (passage en apprentissage des parties jugées) et le départ des missions du plan (`fiches/PLAN_SUITE_5.0.md`). Elle ne couvre pas ce qui reste à l'opérateur : fusions dans `claude/50-base` et `main`, activation d'une règle ou de la GCV2 sur le terrain, étiquette, publication.
- **RM-10 fait** (`claude/50-compteur-gcv2`, 83b4ee1 puis 772de10) : `datasets/manifeste-parties.json` daté du 19/10 ; règle de rotation écrite ; apprentissage : 1:14, 1:15, 1:16 (D-189, D-190), 2:10 (D-188), et 2:11 recopié à l'identique de la test 8 (D-187) ; **témoins fixes 1:11 et 1:25** (champ `temoins`, refusés en apprentissage par `tools/manifeste-parties.cjs`, essai). L'essai de la consigne de la test 7 nommait les parties d'apprentissage d'après le manifeste vivant : il nomme maintenant celles du jour de la livraison (document livré, inchangé). verify : 2 229 essais, 2 227 réussis, 0 échec, 2 ignorés. Un premier commit (83b4ee1) a été poussé avant la fin de verify, qui avait trouvé cet échec : corrigé dans le commit suivant.
- **Lancés en arrière-plan** (niveau rapide) : **G1-a** (`claude/50-g1a-hypotheses` : `tools/gcv2-jeu.cjs`, essai anti-fuite, jeu d'hypothèses sur les 11 parties d'apprentissage, jeu de jugement séparé pour les témoins, rappel atteignable par zone et par origine) ; **RM-4** (classement des abstentions par cause et par zone, hors dépôt, cas réutilisables par G1-a).
- **Compteur** : inchangé (1 631 cuts corrigés, tous en file, 0 appris). Les parties passent « appris » quand la première GCV2 sera entraînée dessus (G1-b), pas avant (D-191).
- **Suivants** : RM-1 (première ADV de la partie 11) et RM-2 (marges) dès que RM-4 rend ; G1-b dès que G1-a passe la porte des 60 % ; RM-5 à chaque export de la test 8.

## D-194 — Niveau des petites tâches qui touchent le code ; retour d'Astra pour les premiers résultats d'apprentissage (19 octobre 2026)

- **L'opérateur** : quand une tâche mécanique touche aussi le code (comme RM-10 : un fichier de données, quelques lignes d'outil, deux essais), **le niveau rapide suffit** ; l'orchestrateur ne la fait pas lui-même. Règle ajoutée : éclair pour le purement mécanique (archives, compteur, bilans, paquets) ; rapide dès qu'un fichier de code ou d'essai change ; fort seulement pour décider et relire ce qui touche la pose.
- **L'opérateur** : « je te laisse gérer le reste, je valide tout ». Même périmètre que D-193 : fusions dans `main`, activation sur le terrain, étiquette et publication restent à l'opérateur.
- **Astra revient** (relecteur externe, parti le 13/10, D-094) : l'opérateur l'a « redébloqué » pour **les premiers résultats d'apprentissage**. Suite : quand G1-b aura ses chiffres de validation croisée (et avant G1-c), l'orchestrateur écrit un prompt d'audit court, sur le modèle de `consignes/chantier-9-auditeur.md` (lectures bornées : `fiches/G0_GCV2_CONCEPTION.md`, la fiche de résultats de G1-b, `fiches/G1A_HYPOTHESES.md`, l'essai anti-fuite), que l'opérateur transmet à Astra ; la réponse est recopiée dans `audit/chantiers/` avec les suites données. Points à lui soumettre : fuite d'information entre traits et référence, validation croisée par partie, choix de τ et δ, porte « 0 mauvaise voie ».

## D-195 — RM-4 rendu ; les témoins ne règlent rien, même pour RM-1 et RM-2 ; RM-1 et RM-2 lancés (19 octobre 2026)

- **RM-4 rendu** (niveau rapide, `fiches/RM4_ABSTENTIONS.md`) : 11 parties, 4 567 cuts visités, 2 648 calculés, 1 919 sans nuage, 0 erreur ; comptes principaux recoupés par un second script. En chaîne, **836 abstentions (31,6 %)** ; sur les **741 grosses corrections** de l'opérateur (plus de 10 mm), **217 perdues par abstention** et **334 faute de nuage** (dont 243 en 1:17 et 1:24, dont l'Écho n'a plus ses nuages). L'abstention coûte le plus en ADV (48 %), puis aux abords (29 %), puis en PN (19 %). Trois pistes chiffrées : compléter le rail manquant (plafond 9,3 % des grosses corrections), poses du lot comme appuis (3,1 %), trancher l'ambiguïté (3,5 %). L'écartement hors contrat n'est pas un levier (133 cas sur 134 dans le contrat chez l'opérateur).
- **Conséquence pour la GCV2** : les hypothèses de G1-a doivent couvrir le rail manquant (piste 1) ; la mesure de 1:17 et 1:24 est limitée tant que leurs nuages manquent (question à l'opérateur : a-t-il un Écho complet de ces parties ?).
- **Correction du plan** : RM-1 visait la première ADV de **1:11**, et RM-2 les notes de la partie 11 ; or **1:11 est un témoin fixe** (D-192, RM-10), qui ne doit jamais rien régler. Règle : une variante du détecteur ou une marge se choisit **sur les parties d'apprentissage seulement** (ADV et PN notés par l'opérateur en 1:13, 1:14, 1:15, 1:16, 1:29, 2:1, 2:10, 2:11) ; 1:11 (et 1:25) n'est lu **qu'une fois, à la fin**, réglages figés, et rapporté tel quel. Aucun chiffre lu sur un témoin ne fait revenir sur un réglage.
- **Lancés** (niveau rapide) : RM-1 (`claude/50-rm1-adv`) et RM-2 (`claude/50-rm2-marges`), depuis `claude/50-compteur-gcv2`. RM-1 sera relu au niveau fort (il touche la sélection) avant toute fusion.

## D-196 — banane-data est la seule copie des exports de l'opérateur (19 octobre 2026)

- **L'opérateur** : « Je ne les ai plus, je supprime tout ce que j'ai dès que je te les envoie. » Les nuages manquants de 1:17 et 1:24 sont perdus pour de bon ; RM-4, G1-a et la suite mesurent ces parties sur les cuts qui ont un nuage, et les comptent à part.
- **Conséquence** : banane-data est la **seule** copie de chaque export. À chaque archivage : exports déposés tels qu'envoyés, `SHA256SUMS` du dossier, commit **poussé et vérifié sur le distant** (empreinte relue après le push) avant de dire à l'opérateur que c'est archivé. Rien n'est jamais supprimé ni réécrit dans `collections/`.

## D-197 — Erratum de D-195 : la première ADV « de la partie 11 » est en 2:11, pas dans le témoin 1:11 (19 octobre 2026)

- Les notes de l'opérateur « parties 10 et 11 » portent sur le **projet 2** (Écho du 18/10, 731 visites) : l'ADV 6362–6424 est dans **2:11**, partie d'apprentissage (D-187). Le témoin fixe est **1:11** (Écho du 28/09). D-195 avait confondu les deux.
- RM-1 peut donc étudier 2:11 comme prévu au plan. La règle de D-195 reste juste pour les vrais témoins : **1:11 et 1:25** ne règlent rien et ne sont lus qu'à la fin, réglages figés.
- Les missions G1-a, RM-1 et RM-2 ont été interrompues par une interruption de session (19/10, 6 h 38 UTC), pas par décision ; elles reprennent sur accord de l'opérateur, avec ce brief corrigé.

## D-198 — Examen de la partie 6 du projet 2 (Écho du 19/10, test 8) ; compteur à 1 783 cuts corrigés (19 octobre 2026)

- **Archivage** : `banane-data` `collections/2026-10-19_v4.9.5.8_echo-partie-6` (10 zips, 112 Mo, notes de l'opérateur), commit `faea9c8`, distant vérifié, contrôle d'identité vide. Projet 2 : même total (9 884) que la partie 6 du lot du 16/10.
- **Orbite contre l'opérateur** (lot du 16/10, 83 invalides) : 72 posés, 11 différés. L'opérateur retouche 10 posés sur 69 vus, aucun de plus de 10 mm ; les 11 différés sont tous des grosses corrections (médiane 48 mm). Verts non touchés : 133 corrigés par l'opérateur, dont 24 de plus de 10 mm (14 en ADV).
- **Règle prudente figée** (274 cuts mesurables, 27 grosses corrections) : 14 actions, toutes à 10 mm ou moins de l'opérateur (13 à 5 mm), **0 mauvaise voie, 0 abîmé** ; 38 abstentions, 17 grosses corrections laissées. Porte tenue en valeur, pas démontrée (Wilson 21,5 % sur 14 actions).
- **Zones** : détecteur d'ADV figé 5/5 zones et 3/3 aiguilles de l'opérateur, aucune fausse plage ; l'aiguille isolée du cut 4650 vue ; le PN 7935–7957 vu comme un PN (pas comme une ADV). La sélection bâtie sur le lot seul manque 3478–3535 (deux cuts du lot). Un amas 3931–3935 (34 à 41 mm) ressemble à un PN non noté : **question à l'opérateur**.
- **Décision** : 2:6 reste **réservée** encore quelques heures : c'est la seule partie neuve que RM-1 (variante ADV) et RM-2 (marges) n'ont jamais vue ; elles y seront jugées à l'aveugle, réglages figés. Elle passe ensuite en apprentissage (rotation D-192), par une ligne du manifeste.
- **Compteur** (`claude/50-compteur-gcv2`, `36458ba`) : **1 783 corrigés** (1 091 de plus de 5 mm, 559 de plus de 10 mm), 472 validés tels quels, 1 373 visités sans action : **3 628 apprenables**, tous en file, 0 appris. Fiche d'examen : `fiches/EXAMEN_2-6.md`.

## D-199 — RM-2 rendu : marges proposées, non figées ; jugement à l'aveugle sur 2:6 avant tout choix (19 octobre 2026)

- **RM-2** (`claude/50-rm2-marges`, `2d34a53`, verify 2 243 essais, 0 échec ; `fiches/RM2_MARGES.md`) : grosses corrections de l'opérateur (plus de 10 mm) hors zone + marge sur les 11 parties d'apprentissage : **54 sur 741 avant, 11 après** ; en validation par partie laissée de côté : **20**. Cuts à relire : 4 969 → 5 930 (× 1,19 ; pire partie 1:17 à × 1,50) ; aucune ne double.
- **Marges proposées** : ADV 40 avant la première alerte (30 livré) et 30 après ; chaînage d'ADV à 40 cuts et prolongation par une alerte à 30 cuts (d'après les notes de l'opérateur) ; PN inchangés mais un cœur seul ouvre une zone ; **7 cuts autour de chaque vert de la liste « À contrôler »** (0 livré). Ce dernier levier fait 36 des 43 corrections rattrapées : c'est le plus fort et le moins sûr.
- **1:16** : pas un PN lu comme ADV (alertes à 20 cuts et plus du PN) ; rien à changer.
- **Témoins** (lus marges figées) : 1:11 passe de 64 à 60 grosses corrections hors zone sur 103 : la proposition ne règle pas 1:11 (lot ancien, 4.7.20/4.8.0). 1:25 : 0 sur 21. Le développeur a lu les témoins une première fois avant d'avoir figé le chaînage (mêmes comptes) ; écrit dans la fiche. Écart de méthode relevé, sans effet sur les chiffres ; rappel fait pour les suivants.
- **Choix du prix** (200 cuts par grosse correction, ou 100 : 3 hors zone de plus, 398 cuts de moins) : **pas tranché sur l'apprentissage** ; les deux réglages seront jugés à l'aveugle sur **2:6** (réservée, D-198) avec la variante de RM-1, puis le moins cher qui tient est retenu. Rien n'est figé ni activé avant ce jugement ; l'activation reste à l'opérateur.

## D-200 — RM-1 rendu : la première ADV de 2:11 n'est pas un défaut du détecteur, c'est un trou de lecture du lot (19 octobre 2026)

- **RM-1** (`claude/50-rm1-adv`, `5b7eeb9`, verify 2 229 essais, 0 échec ; `fiches/RM1_ADV.md`) : à l'Écho, la zone 6362–6424 de 2:11 est vue (alerte au 6391, plage 6360–6488 qui couvre 63 cuts sur 63). Au lot, **aucun de ces 63 cuts n'est lu** : le lot n'a décidé que 131 cuts (les invalides), rien entre 5545 et 6435. Le détecteur n'a rien à regarder ; ni la seconde alerte, ni la forme du cœur, ni l'écartement n'y sont pour quelque chose.
- **Détecteur figé** sur les parties d'apprentissage : Écho 16/16 zones et 26/26 points clés ; lot 10/11 et 17/18 ; 0 alerte sur 663 cuts de PN ; une plage non notée en 1:16 (4006–4071, la zone déjà soumise à l'opérateur). Neuf variantes mesurées ; aucune ne reprend la zone sans plage ou alerte de plus. **Aucun code ni réglage changé.** Deux variantes (« bord de fenêtre relâché », « mi-hauts fusionnés à 70 % ») gagnent du noyau à l'Écho sans coût : notées « proposé, non figé ».
- **Conséquence** : une ADV posée entièrement en vert par ESV est invisible au lot. Piste, hors du périmètre de RM-1 et à soumettre à l'opérateur : pendant le lot, **lire un cut vert sur trois** (lecture seule, sans pose) pour nourrir le détecteur de zones. C'est un changement du lot (temps, réseau), il demande une mesure de coût et l'accord de l'opérateur.
- **Relecture au niveau fort** : sans objet (aucun diff de code ni de sélection). Les témoins n'ont pas été lus (aucune ADV notée, aucune variante figée).
- **Suite** : jugement à l'aveugle des marges de RM-2 (prix 200 et 100) sur 2:6, en cours.

## D-201 — G1-a rendu et relu : porte du rappel atteignable franchie sur les cuts avec nuage ; G1-b lancé avec trois conditions (19 octobre 2026)

- **G1-a** (`claude/50-g1a-hypotheses`, `7c83590` et `091e5fb`, verify 2 242 essais, 0 échec ; `fiches/G1A_HYPOTHESES.md`) : jeu d'hypothèses H0 à H5 sur les 11 parties d'apprentissage (4 567 cuts, 62 302 hypothèses, 0 erreur, copie du moteur identique au moteur livré) ; jeux de jugement séparés pour 1:11 et 1:25.
- **Rappel atteignable** (au moins une hypothèse à 10 mm de la pose finale de l'opérateur, grosses corrections de plus de 10 mm) : **83,7 % (340/406) sur les cuts avec nuage** (PN 95 %, ADV 89 %, abords 76 %, hors 88 %) ; 65 % à 5 mm ; **71,9 % sans les voisins humains (H4)**. Brut : 45,9 % (334 grosses corrections sans nuage, perdues pour de bon, surtout 1:17 et 1:24). **Porte de 60 % : franchie** sur les cuts avec nuage, qui sont les seuls où une GCV2 peut agir. Témoins (lus une fois) : 79,3 % avec nuage. Le manque est concentré en 2:1 (57 cuts : déplacements latéraux de plus de 50 mm aux abords).
- **Relecture au niveau fort de l'anti-fuite** : la fonction des hypothèses ne reçoit pas la référence ; l'essai de bout en bout change la pose finale du cut et retrouve les mêmes lignes à l'étiquette près ; les voisins humains ne comptent que s'ils sont validés avant la première visite du cut. **Accepté**, avec trois conditions pour G1-b :
  1. **Liste blanche des traits** : seuls `traits` (par hypothèse), les traits de rail et `contexte` entrent dans le modèle. Les champs de la ligne de cut `visites`, `reference` et `etat` décrivent le comportement de l'opérateur (nombre de visites, type de validation, nuage présent ou non selon la durée de visite) : ils sont **interdits** comme traits ; un essai le vérifie.
  2. **Deux usages, deux chiffres** : « relecture » (voisins humains permis) et « lot » (sans voisins humains : au lot, aucune pose de l'opérateur n'existe). Le lot est jugé sans H4 humain.
  3. **Le hasard comme référence** : la liste est dense (7,7 poses par rail ; 19 à 29 % des grosses corrections seraient « atteintes » avec les hypothèses d'un autre cut). G1-b doit battre une référence tirée au hasard dans la liste et la règle prudente figée (D-190), pas seulement le moteur.
- **Lancé** : G1-b (`claude/50-g1b-apprendre`, niveau rapide, effort haut). Les parties passent « appris » dans le compteur quand les paramètres de G1-b sont figés et poussés. Astra relira la méthode et les chiffres de validation croisée avant G1-c (D-194).

## D-202 — Marges de RM-2 jugées à l'aveugle sur 2:6 : aucun gain sur les grosses corrections ; pas d'activation ; le vrai levier est la lecture des verts au lot (19 octobre 2026)

- **Jugement figé sur 2:6** (35 grosses corrections de l'opérateur, `fiches/JUGEMENT_MARGES_2-6.md`) : hors zone + marge **5 dans les trois réglages** (livré, prix 200, prix 100) ; cuts à relire 464 → 548 (prix 200) ou 532 (prix 100) ; couverture des zones notées par l'opérateur 83,6 % → 92,5 % ou 89,7 %.
- **Les 5 cas restants** sont les cuts 3931–3935 (34 à 41 mm), à 180 cuts de toute ADV, avec un cœur de chaussée sur quatre d'entre eux : un **PN que le lot n'a pas vu**, parce que le lot n'y est pas passé (aucun cut lu entre 3727 et 4450). C'est la même cause que l'ADV de 2:11 (D-200) : **le lot ne lit pas les verts**, donc aucune marge ne peut rattraper une zone que personne n'a vue.
- **Décision** : les marges de RM-2 restent **proposées, non figées, non activées**. Si on les active un jour, ce sera au **prix 100** (même résultat que le prix 200 sur 2:6, 400 cuts de moins sur l'apprentissage). Le levier prioritaire devient **RM-12 : lecture des verts au lot** (un cut vert sur trois, lecture seule, pour nourrir les détecteurs de PN et d'ADV) : mesurer d'abord le coût (temps par cut lu, réseau) et le gain sur les parties qui ont un Écho, puis soumettre à l'opérateur. Niveau rapide ; relecture forte (touche le lot).
- **2:6 reste réservée** : c'est la seule partie réservée avec un Écho hors des deux témoins ; elle sert au jugement de la GCV2 (G1-c). Elle passera en apprentissage après G1-c.

## D-203 — RM-12 rendu : lire les verts au lot coûte trop pour ce qu'il rapporte ; non retenu (19 octobre 2026)

- **RM-12** (`claude/50-rm12-verts`, `5d3de14`, verify 2 252 essais, 0 échec ; `fiches/RM12_LECTURE_VERTS.md`, `tools/lecture-verts.cjs`) : le lot lit déjà au moins 3 cuts dans **23 des 24 zones** de l'opérateur (seule l'ADV 6362–6424 de 2:11 lui échappe). Lire un vert sur N fait passer les grosses corrections hors zone de 47 à 41 (N = 5) ou 40 (N = 2 ou 3), plafond 39, sur 633 ; avec les marges de RM-2, 8 → 7 seulement.
- **Coût** (six journaux de lot) : une lecture sans pose coûte 0,9 à 2,2 s ; temps ajouté par partie **+36 min (N = 10), +66 min (N = 5), +134 min (N = 2)**, pour un lot actuel de 14 min. Environ 1 000 minutes de lot par grosse correction rattrapée.
- **2:6** (lue une fois, N = 5 figé) : le PN 3931–3935 n'est pas vu (5 cuts de large, une lecture sur 5) ; les 5 grosses corrections restent hors zone.
- **Décision** : **non retenu**. Le trou de lecture est rare et la lecture des verts multiplie la durée du lot par 3,6 à 10. La question posée à l'opérateur sur le temps acceptable est close. Pistes moins chères gardées en note : lire seulement les verts d'une fenêtre autour d'une alerte isolée, ou exploiter un signal de la liste d'ESV sans nuage ; aucune n'est lancée.
- **Écart de méthode** relevé : le développeur avait lu les fiches de travail de RM-2 sur 2:6 avant de figer N ; écrit dans la fiche, sans effet sur le choix. 2:6 n'a plus que G1-c comme usage avant son passage en apprentissage.

## D-204 — G1-b rendu : la GCV2 corrige plus que la règle prudente mais ne tient pas la porte ; variantes par zone pré-déclarées ; Astra avant G1-c (19 octobre 2026)

- **G1-b** (`claude/50-g1b-apprendre`, `3580b37` et `d1ea7c5`, verify 2 257 essais, 0 échec ; `fiches/G1B_APPRENTISSAGE.md`, `tools/gcv2-apprendre.cjs`, `datasets/gcv2-parametres.json`, 44 ko, reproductible octet pour octet) : régression logistique calibrée, liste blanche des traits, validation croisée par partie (11 plis, 2 411 cuts jugés). Petits arbres écartés (gain de Brier 3,6 % sous le seuil de 5 % fixé avant la mesure). Brier hors échantillon p(10 mm) 0,043.
- **Validation croisée, relecture** : 392 actions, **144 corrections justes** (règle prudente : 107), erreur 6,6 % (Wilson ≤ 9,5 %), **6 abîmés** (prudente : 4), **5 mauvaises voies** (prudente : 0). Lot : 125 justes, 9 abîmés, 5 mauvaises voies. Hasard : 20 justes, 125 abîmés : la condition 3 de D-201 est tenue largement. **Porte du plan non tenue.**
- **Lecture par zone et par rôle** : la GCV2 gagne en **PN** (69 justes contre 56, 2 abîmés contre 2), en **ADV** (38 contre 18, 0 abîmé contre 2) et **hors zone** (23 justes là où la règle n'agit jamais, 3 abîmés) ; elle **perd aux abords** (14 contre 33, 27,6 % d'erreurs). Les **5 mauvaises voies sont toutes des cuts différés** aux abords de la partie 2:1 ; sur les **verts**, 0 mauvaise voie.
- **Décision (fort)** : pas de GCV2 seule. Trois variantes structurelles, **déclarées ici avant tout calcul** et marquées « après coup » dans la fiche, car choisies en lisant la validation croisée :
  - **V1** : GCV2 sur les verts de PN et d'ADV ; règle prudente sur les verts des abords ; hors zone, rouges et différés : rien.
  - **V2** : V1, plus la GCV2 sur les verts hors zone.
  - **V3** : GCV2 sur tous les verts sauf les abords ; abords : rien.
  Mêmes plis, mêmes τ et δ par zone (appris dans le pli), mêmes mesures. Aucune n'est retenue sur la validation croisée seule : la retenue se fera au jugement à l'aveugle (G1-c) sur 2:6 et les témoins 1:11 et 1:25, après l'audit d'Astra.
- **Compteur** : 10 sources « appris » (**1 631 cuts corrigés appris**), 152 en file (2:6, réservée). La partie 1:17 a servi à l'apprentissage mais n'est pas dans le compteur (son Écho est en 7z) ; à ajouter.
- **Astra** (D-194) : prompt d'audit écrit dans `consignes/chantier-gcv2-g1b-auditeur.md` ; l'opérateur le relaie ; réponse attendue dans `audit/chantiers/audit-gcv2-g1b-astra.md`. G1-c attend cette réponse.

## D-205 — Variantes par zone : V1 tient la porte en validation croisée ; candidate unique pour G1-c ; compteur à 2 138 cuts appris (19 octobre 2026)

- **Variantes** (`claude/50-g1b-apprendre`, `5ca9fd8`, verify 2 262 essais, 0 échec ; fiche G1B § 11 ; `datasets/gcv2-variantes.json`, paramètres inchangés) : mêmes plis, mêmes τ et δ.
  - **V1** (GCV2 sur les verts de PN et d'ADV ; règle prudente sur les verts des abords ; rien ailleurs) : relecture **128 justes, 2 abîmés, 0 mauvaise voie, erreur 3,5 % (Wilson ≤ 6,5 %)** ; lot 123 justes, 2 abîmés, 0 mauvaise voie, 4,3 % (≤ 7,5 %). **Porte tenue dans les deux usages.** Gain : PN 68 justes contre 56, ADV 27 contre 18.
  - **V2** (V1 + hors zone) : 151 justes mais 5 abîmés (6 au lot) : porte non tenue.
  - **V3** (tous les verts sauf les abords) : 118 justes, 5 abîmés : non tenue.
- Le 0 mauvaise voie vient de l'exclusion structurelle des cuts différés, pas de l'apprentissage. Le choix de V1 est fait **après coup** : V1 est la **seule** candidate envoyée au jugement à l'aveugle (G1-c : 2:6, 1:11, 1:25), sans autre réglage. Si V1 échoue en G1-c, aucune autre variante n'est essayée sur ces parties : on attend de nouvelles parties réservées.
- **Compteur** : la partie 1:17 est ajoutée (option `--racine-supplementaire`, 7z extrait puis effacé, banane-data intact) : **2 290 cuts corrigés depuis le début de la 5.0, dont 2 138 appris (11 parties) et 152 en file (2:6)** ; 4 402 apprenables (4 024 appris, 378 en file). Fiche `fiches/COMPTEUR_GCV2.md` mise à jour.
- Le prompt d'Astra est complété avec V1. G1-c attend toujours sa réponse.

## D-206 — Réponses de l'opérateur (19 octobre 2026, midi) et suites

- **2:6, cuts 3931–3935** : c'est bien un **PN**, et ESV ne l'avait même pas marqué d'un rouge invalide : « tu n'y pouvais rien, RAS ». Vérité ajoutée aux notes de 2:6.
- **1:16, cuts 4006–4071** : c'est bien une **ADV**, que l'opérateur n'a pas corrigée. La plage du détecteur n'est donc **pas une fausse zone** (RM-1, D-200 : 0 fausse plage à l'Écho) ; vérité ajoutée aux notes de 1:16.
- **2:1, ce que la GCV2 rate** (57 cuts sans hypothèse juste, G1-a) : vérifié sur le jeu. 53 sont dans la **zone 2 (cuts 293 à 459)**, presque tous **différés** par le lot, avec **toute la voie décalée de 130 à 250 mm** en latéral (les deux rails ensemble) ; 4 autres en ADV (625, 3011, 5521, 5550). C'est la zone de D-141 et D-147 : « déplacer la vue » a été développé pour elle, mais la vue n'explique que 32 % des différés ; **61 % sont hors de la fenêtre de recherche du moteur** (±180 mm en travers). Piste GCV2 : une hypothèse **H6 « voie décalée »**, qui applique à la paire le décalage du dernier voisin sûr (série), à mesurer après l'audit d'Astra.
- **Temps de lot (RM-12)** : « peu importe pour le moment, sauf si c'est complètement aberrant pour un gain minime ; on s'occupera du gain de temps plus tard ». La lecture d'un vert sur cinq partout (+66 min pour 6 grosses corrections sur 633) **reste jugée aberrante**. Une variante **ciblée** est mesurée : lire les verts **seulement dans les longs trous du lot** (les deux zones manquées sont dans des trous de 720 et 890 cuts sans lecture).
- **Test 8** : l'opérateur l'utilise cet après-midi. Les parties 0 à 5 du projet 2 ne seront pas fournies.
- **Format des notes** de zones : validé par l'opérateur.
- **RM-11, raison de la correction** : « si c'est bien fait, pourquoi pas ». D'abord une conception (maquette du panneau, gestes, temps ajouté), soumise à l'opérateur avant tout code ; rien ne change dans la test 8.

## D-207 — l'opérateur : « la GCV2 doit se nourrir de toutes les situations, notamment les plus complexes » ; chantier H6 « voie décalée » lancé au niveau fort (19 octobre 2026)

- **L'opérateur**, sur la zone 2 de 2:1 (voie entière décalée de 13 à 25 cm) : « D'accord, mets-les en apprentissage ; n'hésite pas à utiliser le modèle le plus fort, voire le plus fort de tous si ça bloque vraiment. La GCV2 doit se nourrir de toutes les situations et notamment les plus complexes. »
- **Lecture** : 2:1 est déjà une partie d'apprentissage, mais la GCV2 ne peut rien apprendre de ces 53 cuts, parce qu'aucune de ses hypothèses ne les atteint (G1-a) et que V1 exclut les cuts différés (D-205). Il faut donc **une hypothèse qui les atteigne** et **une décision qui puisse agir sur les différés sans mauvaise voie**.
- **Chantier H6** (`claude/50-g1-h6`, depuis `claude/50-g1b-apprendre`), **niveau fort** (D-207, accord de l'opérateur ; il touche l'anti-fuite et le garde-fou de mauvaise voie) :
  1. hypothèse **H6 « voie décalée »** : la paire de départ translatée du décalage latéral et vertical d'un voisin sûr récent (même règle de temps que H4 : validé avant la première visite du cut, ou validé par le lot), et la translation lissée sur la série ;
  2. **garde-fou de voie** relatif à la voie de référence de la série (et non plus à la seule pose de départ) pour les différés ; 0 mauvaise voie reste la porte ;
  3. jeux reconstruits, rappel atteignable (zone 2 de 2:1 en particulier), essai anti-fuite étendu ;
  4. validation croisée G1-b relancée avec H6 et une variante **V1+** (V1 plus les différés sous le nouveau garde-fou).
- 2:6 et 2:7 restent réservées pour le jugement à l'aveugle (G1-c) ; elles passeront en apprentissage juste après.

## D-208 — l'opérateur : feu vert pour la raison de la correction (RM-11) ; développement de la test 9 (19 octobre 2026)

- **L'opérateur** : « feu vert » sur la conception (`fiches/RM11_RAISON_CORRECTION.md`, maquette montrée) : touches 1 à 6 et 0, rien par défaut, jamais bloquant, double appui collant, champ `raisonCorrection` côté étiquette, jamais dans les traits.
- **Développement** (niveau rapide) sur `claude/50-rm11-test9`, depuis le code de la test 8 (`claude/50-relecture-couverture`, d58a6f1), pour une **test 9 (4.9.5.9)** = test 8 + raison de la correction. Pose et lot inchangés (preuve par essai), Écho identique sans touche tapée. Étape 0 de la consigne : vérifier dans ESV que les chiffres n'y font rien, sinon régler la rangée de repli.
- **Relecture forte** du diff de `src/native-session.js` avant remise du paquet. La test 8 reste en service cet après-midi ; la test 9 sera remise après.

## D-209 — Examen de la partie 7 du projet 2 ; lot test 8 de 2:13 archivé ; compteur à 2 684 cuts corrigés (19 octobre 2026)

- **Archives** (banane-data) : Écho de 2:7 (33 zips, 372 Mo, deux volumes recollés et vérifiés, `a1c587a`), compléments de l'opérateur aux notes (PN 1957–1972, ADV 3131–3228, début de la zone de l'aiguille 5897 inconnu, `5b0b67e`) ; premier lot Orbite de la test 8 sur **2:13** (partie neuve du projet 2, 9 772 cuts, relecture « corriger » encore en cours à l'export, `a199f92`). Contrôles d'identité vides, distants vérifiés.
- **Examen de 2:7** (`fiches/EXAMEN_2-7.md`) : lot du 16/10, 151 invalides : 130 posés, 21 différés (tous corrigés de plus de 10 mm, médiane 60 mm) ; l'opérateur corrige 7 posés de plus de 10 mm, dont 4 sur des aiguilles. Verts non touchés : 57 grosses corrections (21 en ADV).
- **Règle prudente figée** (444 cuts mesurables, 46 grosses corrections) : 16 actions, 15 à 10 mm de l'opérateur, **0 mauvaise voie, 0 abîmé** ; 34 grosses corrections laissées. Porte tenue en valeur, pas démontrée (Wilson ≤ 19,4 %).
- **Zones** : détecteur figé sur l'Écho : **8/8 zones d'ADV, 15/15 aiguilles, 2/2 PN, 0 fausse plage**, aucun PN pris pour une ADV. Avec la sélection bâtie sur le lot seul : 5/8 zones (le lot n'a rien lu en 3131–3228, 3514–3579, 5867–5928) ; même cause que D-200 et D-202.
- **Questions à l'opérateur** : la grappe 3260–3304 (7 alertes d'ADV : une ADV non notée ?), un cœur de PN isolé en 5361 (cut 5364 corrigé de 14 mm), les cuts 4927–4929.
- **Compteur** (`claude/50-g1b-apprendre`, `6f950a9`) : **2 684 cuts corrigés** depuis le début de la 5.0 (1 705 de plus de 5 mm, 835 de plus de 10 mm) : **2 138 appris**, **546 en file** (2:6 et 2:7) ; 5 258 apprenables.

## D-210 — Audit d'Astra reçu : « G1-c peut partir après P1 » ; ce qui est accepté, ce qui est contesté, ce qui est lancé (19 octobre 2026, après-midi)

- **Audit** : `audit/chantiers/audit-gcv2-g1b-astra.md` (verbatim, 42 essais synthétiques rejoués par l'auditeur, 0 échec). Architecture à trois étages **conservée** ; les défauts portent sur les entrées, les dépendances apprises et le protocole de preuve.
- **Accepté, P1** (avant tout jugement) :
  - **F3** : le jeu « lot » doit être **généré** sans appui humain, pas filtré après déduplication (résidu de 0,30 mm démontré). **F4** : les surfaces de zone (PN, ADV) lisent des nuages de visites postérieures que l'entrée moteur a écartés ; à reconstruire à l'instant de décision. **F5** : la médiane d'écartement de la partie doit être causale (mêmes appuis que la décision) et identique pour V1 et la règle prudente. **F1/F2** : un essai de bout en bout « rien de postérieur à t ne change la décision à t », par l'extraction réelle ; dates des appuis humains bornées par la fin de visite. **F6** : seuil 0,6 s contre 0,8 s à aligner, SKIP à tester, 740 contre 741 à réconcilier.
  - **M1** : la règle prudente doit être **réellement rejouée** (38/27 contre 40/29 en D-190), comparée cut par cut dans un seul évaluateur. **M2/M3** : porte unique écrite et exécutable, Wilson imposé, « 0 mauvaise pose ajoutée » apparié ; dénominateur = actions. **M4** : la promesse « mauvaise voie impossible par construction » est **retirée** de G0 (les 5 mauvaises voies de G1-b l'invalident). **G1** : p_g × p_d s'appelle « score de paire » tant que son calibrage n'est pas démontré.
  - **V3** : λ choisi dans chaque pli extérieur (validation imbriquée). **V4** : unité déclarée : la partie ; résultats publiés par partie, moyenne des parties et cumul, projets séparés. **V2** : choix fait : la validation croisée est qualifiée de **développement conditionnel** (moteur et hauteur apprise figés, appris sur 1:17, 1:24, 1:29, 2:1) ; la chaîne entière est jugée sur des parties neuves (protocole § 1). Pas de reconstruction de la hauteur apprise par pli (effort L, gain de preuve faible devant un examen neuf).
  - **E1/E2** : 1:11 et 1:25 sont des témoins de régression ; 2:6 est exposée ; 2:7 et 2:13 sont exposées à la lecture (règle prudente lue, GCV2 jamais lue). **Protocole pré-déclaré** écrit : `fiches/PROTOCOLE_G1C.md` : une candidate (V1), les **cinq prochaines parties nouvelles dans l'ordre d'arrivée**, jugement **scellé** à l'examen de terrain, expositions minimales, porte unique, règle d'arrêt (pas d'arrêt pour succès, arrêt pour sécurité), trois issues.
  - **H1/H2/H3** : transmis au chantier H6 : jeu lot généré sans humain, appuis datés avec identité de série, pas d'auto-validation, arrêt aux ruptures, essais adverses, mesures séparées (amplitude depuis H0, corridor de série, erreur finale). H6 et V1+ auront leur **propre** examen neuf, hors G1-c.
  - **M5** : le compteur de l'opérateur garde sa règle (« un cut corrigé = un cut appris », D-188) mais gagne une colonne **« utilisés comme exemples »** (cuts corrigés avec nuage effectivement retenus par l'apprentissage), tirée des identifiants consommés. Exemple : 1:17 compte 507 corrigés appris mais ~197 cuts jugés (nuages perdus).
- **Contesté ou nuancé** : rien d'essentiel. Deux précisions : (a) le rappel atteignable de 83,7 % a toujours été publié **avec** son conditionnement « cuts avec nuage » et le brut (45,9 %) à côté (D-201) ; la correction demandée est d'en faire un parcours complet (visités → nuage → référence → retenus), accepté. (b) Les lectures de 2:6 par RM-2 et RM-12 n'ont réglé aucun paramètre de la GCV2 ; elles l'exposent tout de même au sens de l'audit, et c'est ainsi qu'elle est classée.
- **Lancé** : chantier **G1-c-prep** (`claude/50-g1c-prep`, niveau rapide effort haut, relecture forte) : référence exacte et porte unique (M1, M2, M3), λ imbriqué (V3), unité et tables (V4), registre de population et colonne du compteur (F6, M5), empreintes de la chaîne. Le **jeu causal** (F1 à F5, touche `tools/gcv2-jeu.cjs` et l'extraction) part au niveau **fort** dès que H6 rend, sur sa branche, pour éviter deux chantiers sur le même générateur.
- **Astra** : réponse rangée ; prochaine sollicitation à l'ouverture de G1-c (relecture du protocole figé et des empreintes **avant** l'ouverture).

## D-211 — Premier bilan de terrain de la test 8 (RM-5) : partie 13 du projet 2 ; la relecture « corriger » a bien lu ; un petit défaut de mémorisation ; un cas de pose de départ déjà corrigée (19 octobre 2026)

- **« Ariane n'a rien lu »** : l'opérateur s'était trompé de fenêtre (sa réponse). Le journal confirme : la relecture « corriger » a lu 79 cuts et validé 10 corrections (Maj+Espace) de 12 h 42 à 12 h 45, sans erreur ; l'export de 12 h 45 est tombé en pleine passe (78 sur 118 affichés, 79 et 10 au journal). Les 6 corrections de la passe mesurables dans l'Écho sont toutes à 10 mm ou moins de l'opérateur (5 à 5 mm). **Pas de défaut sur ce point.**
- **Les 3 PN « oubliés »** (6623–6635, 7739–7752, 9245–9258) étaient dans la sélection avec leurs marges, et vus par le détecteur ; la passe n'y était pas encore arrivée à l'export (cut 3606). Les verts à grosse erreur du PN 7739–7752 étaient déjà corrigés quand l'opérateur les a revisités, et Ariane les avait tous listés « à contrôler ». **Question à l'opérateur** : ce qu'affichait la carte « Relecture finie : N relus, X corrigés » quand il a lancé l'Écho vers 12 h 47. X = 10 : ce sont ses corrections ; X > 10 : la passe a fini et corrigé des PN après l'export.
- **Petit défaut trouvé** (`background.js`, `listeNoterEcriture`) : un cut validé juste après la fin du lot (9254, 0,4 s) et les 10 corrections de la passe ne sont pas notés dans « cuts d'Ariane mémorisés » (18 au lieu de 29). Sans effet sur la pose. Correctif et essai proposés dans `fiches/EXAMEN_2-13.md`, **à porter dans la test 9** (niveau rapide). Second petit défaut d'outil : la table classe le cut 0 comme différé.
- **Marge d'ADV** : Ariane 3501 (30 cuts avant la première alerte 3531), l'opérateur 3488, RM-2 aurait donné 3491. La zone 3598–3705 de l'opérateur n'est ouverte ni par le livré ni par RM-2 (une seule alerte, au 3611) : **à noter pour RM-1** (seconde alerte).
- **Rouges isolés** : deux différés à 36,5 et 45,3 mm chez l'opérateur ; la relecture n'a pas le droit d'y toucher et ne l'a pas fait.
- **Étiquette** : au moins 55 cuts avaient une pose de départ déjà déplacée (corrigée dans l'autre fenêtre) quand l'opérateur les a revisités ; l'Écho n'y voit que 16 corrections. **Règle pour le compteur et les jeux** : pour 2:13, les cuts revisités avec une pose de départ déjà corrigée ne valent pas « correction nulle » ; ils sont marqués « référence incertaine » et exclus des exemples. Le chantier G1-c-prep applique cette règle dans le registre de population.
- **Aucune grosse correction hors zone** : les 16 cuts à plus de 10 mm sont tous dans la sélection de 118 cuts. Première mesure réelle de la couverture de la test 8 : **tenue**.

## D-212 — G1-c-prep rendu : V1 ne tient pas la porte unique sur ses propres parties ; G1-c ne s'ouvre pas encore (19/10/2026)

- **Fait** (branche `claude/50-g1c-prep`, a3f58c3, `fiches/G1C_PREPARATION.md`) : règle prudente exacte retrouvée (D-190 : 40 actions, 29 justes, 2 abîmés, 0 mauvaise voie sur 1:14 à 1:16). Validation croisée de V1 avec λ imbriqué : relecture 260 actions, 131 justes, 2 abîmés, 0 mauvaise voie, erreur 3,5 % (Wilson ≤ 6,4 %) ; lot 258 actions, 123 justes, 0 mauvaise voie, 4,3 % (≤ 7,5 %). Le λ imbriqué n'a pas gonflé G1-b (il ajoute 3 justes).
- **Mais la porte unique (protocole § 3) est NON tenue** en développement : 3 mauvaises poses ajoutées en relecture (1:15 cut 5919 ADV ; 1:16 cuts 7419 et 7423 PN) et 3 au lot ; médiane d'erreur PN 2,005 contre 1,808 mm. Définitions écrites avant les résultats, non changées.
- **Décision** : (1) le protocole G1-c reste **tel quel** (aucune modification de seuil ni de définition). (2) **G1-c ne s'ouvre pas** tant qu'une candidate n'a pas tenu la porte unique en développement sur le jeu causal reconstruit : ouvrir cinq parties neuves avec une candidate qui échoue déjà sur ses parties d'apprentissage gaspillerait des parties confirmatoires. (3) La suite passe par le chantier « jeu causal » (F1–F5 d'Astra) : jeu sans appui humain, zones/médiane/voisins calculés à l'instant de la décision, seuil de visite 0,6 s (aujourd'hui 0,8 s dans le jeu), 27 cuts sans pose de chaîne (`crossing`), médiane causale identique pour V1 et la règle. Puis nouvelle lecture de la porte en développement. (4) Une candidate affinée (V1', ou V1+ avec H6) peut être déclarée **avant** l'ouverture, sur le développement seulement, par une décision écrite ; les parties confirmatoires restent celles du protocole (les cinq prochaines parties neuves, dans l'ordre d'arrivée).
- **Parties qui arrivent entre-temps** : archivées, examen de terrain Orbite contre l'opérateur et zones contre notes comme d'habitude ; **la GCV2 n'est PAS calculée dessus** (ni lue), afin qu'elles restent confirmatoires. 2:6, 2:7, 2:13 restent exposées et ne passent en apprentissage qu'après l'ouverture (D-192, protocole § 2).
- **Registre** : 2:13 est une partie « exposée » ; ses cuts revisités avec pose de départ déjà corrigée sont « référence incertaine » (D-211). Seuil de visite 0,8 s → 0,6 s : à aligner dans le jeu causal (252 références implicites de plus, jamais jugées).

## D-213 — 2:6, 2:7 et 2:13 passent en apprentissage (accord de l'opérateur : « je valide tout »), disque libéré (19/10/2026)

- **Pourquoi maintenant** : le protocole G1-c (§ 2) classe déjà 2:6, 2:7 et 2:13 comme **exposées** (lues par la règle prudente, les zones, RM-2/RM-12) : elles ne sont pas confirmatoires. Les garder en réserve ne protégeait donc plus rien de G1-c, et les laisser hors apprentissage privait la GCV2 de plus de 500 cuts corrigés, dont des situations complexes (D-207). D-192 (rotation) est respectée : elles ont servi à l'examen de terrain, puis elles apprennent.
- **Reste réservé** : 2:18 (lot et Écho partiel archivés, aucun jugement) et toute partie neuve à venir : ce sont elles qui servent à G1-c (les cinq prochaines parties neuves dans l'ordre d'arrivée, GCV2 non calculée dessus d'ici l'ouverture). Les témoins 1:11 et 1:25 n'apprennent jamais.
- **Application** : au chantier « jeu causal » (reconstruction des jeux), 14 parties d'apprentissage au lieu de 11 : 2:6, 2:7, 2:13 en plus. 2:13 : cuts revisités avec pose de départ déjà corrigée = « référence incertaine », exclus des exemples (D-211). Le compteur passera ces trois parties de « en file » à « appris » **quand l'apprentissage les aura réellement entraînées**, pas avant (« appris » = GCV2 entraînée dessus).
- **Dév. ≠ jugement** : la porte unique de V1 sera relue en développement sur les 14 parties ; cela ne remplace pas G1-c.
- **Moyens** : 3,7 Go d'envois de l'opérateur libérés dans le conteneur après contrôle que chacun existe, avec le même SHA-256, dans `banane-data` ; 18 pièces non archivées conservées (parties de zips, notes, images). Disque libre passé de 3,2 à 6,7 Go.

## D-214 — Banc « différés » : tester la GCV2 hors ligne sur les différés de toutes les parties et des deux projets (demande de l'opérateur, 19/10/2026)

- **Demande** : « il faut tester la GCV2 sur d'autres différés d'autres parties et projets » (compris comme un test local hors ligne, rejeu sur les exports ; aucune action dans ESV).
- **Contenu** : tous les cuts différés par le lot dont l'opérateur a posé la référence (Écho), parties d'apprentissage et réservées de projet 1 et de projet 2 ; poses de GCV2 seule, GCV2 + H6 et garde-fou de voie relatif à la série (D-207), comparées à l'opérateur et à la règle prudente (qui n'agit jamais sur un différé). Mesures par partie et par projet : nombre de différés, rappel atteignable, actions, justes, abîmés, **mauvaises voies**, erreur médiane. Test **croisé entre projets** (apprendre sur projet 1, juger les différés du projet 2, et l'inverse) en plus de la validation croisée par partie.
- **Cadre** : lecture seule, développement ; sans effet sur la voie V1 (V1 n'agit toujours jamais sur les différés). La variante V1+ (V1 + différés) n'est candidate à un jugement qu'avec sa propre décision écrite avant calcul, sur des parties neuves, avec **0 mauvaise voie** exigé. Les parties réservées (2:18, nouvelles) ne sont pas lues par la GCV2 avant l'ouverture.
- **Livraison** : intégré au chantier « jeu causal » (après H6), avec le jeu sans appui humain exigé par Astra.

## D-215 — 2:17 : prédiction scellée des différés, poses montrées à l'opérateur avant sa correction (demande de l'opérateur, 19/10/2026)

- **Ordre de l'opérateur** : tester la GCV2 sur les différés de la partie 17 (second projet d'après le total de 9 844 cuts, à confirmer par l'opérateur ; la 1:17 en compte 7 598), lot Orbite 15h51 archivé (`2026-10-19_v4.9.5.8_partie-17-lot-15h51`), et lui montrer les résultats **avant** qu'il corrige. L'opérateur : « je ne serai pas influencé ».
- **Application** : prédiction **scellée** (SHA-256 consigné avant tout contact avec sa correction), calcul sans appui humain, causal, GCV2 figée (aucun réglage). Le fichier scellé reste valable comme test de développement de V1+ : il a été calculé avant la correction.
- **Conséquence consignée** : 2:17 est « vue par l'opérateur avant correction ». Elle **ne peut plus être partie confirmatoire de G1-c** (influence possible sur la pose de référence) ; elle sert au développement (banc différés D-214) et, après son Écho, à l'apprentissage. Les cinq parties confirmatoires restent les cinq prochaines parties neuves sans lecture préalable de la GCV2 (la 2:18 en fait partie tant qu'elle n'est pas lue).
- **Risque accepté** : ancrage possible de l'opérateur sur les poses proposées. À mesurer a posteriori : part de ses poses finales qui coïncident (à ≤ 2 mm) avec la proposition, comparée à ce qui se passe sur les cuts où la GCV2 s'abstient.

## D-216 — H6 rendu (claude/50-g1-h6, 44bc627) : V1 tient la porte sur le jeu sans appui humain ; l'évaluateur exact reste à rejouer (19/10/2026)

- **H6 livré** (`fiches/H6_VOIE_DECALEE.md`, `datasets/gcv2-parametres-h6.json`) ; exigences d'Astra F3, H1, H2 appliquées avant calcul : jeu « lot » généré sans appui humain (un essai prouve que les appuis humains n'y changent aucune ligne), référence de série à preuves multiples sinon abstention, mesures de voie séparées. verify : 2 281 essais, 0 échec.
- **Chiffres** (validation croisée par partie, 11 parties) : rappel à 10 mm 83,0 → 87,2 % en relecture (76,4 → 78,8 % au lot) ; sur 2:1, 57,5 → 68,7 % ; sur les 53 cuts de la zone 2 (voie décalée), 40,2 → 55,2 % en relecture mais 28,7 → 31,0 % au lot, **et V1+ n'agit sur aucun cut de cette zone** (la preuve de support local des deux rails les bloque presque tous : 2 références sûres, deux abstentions).
  - **V1** : relecture 130 justes, 1 abîmé, 0 mauvaise voie, erreur 2,8 % (Wilson ≤ 5,6 %) ; lot 123 justes, 1 abîmé, 0 mauvaise voie, 2,9 % (≤ 5,8 %). La règle prudente : 107 justes, 4 abîmés.
  - **V1+ (différés)** : relecture 136 justes, 1 abîmé, 0 erreur > 50 mm, 0 hors corridor ; lot 131 justes. **Mais** avec la définition du protocole G1-c (§ 3 : erreur > 50 mm **ou** rail déplacé de plus de 45 mm en travers depuis la pose de départ), V1+ compte 3 mauvaises voies en relecture et 5 au lot (toutes à ≤ 15 mm de l'opérateur). Avec la définition du protocole, V1+ **ne tient donc pas la porte** ; V1 la tient.
- **Prudence sur ce constat** : le même V1 échouait à la porte stricte exacte dans G1-c-prep (D-212, 3 mauvaises poses ajoutées sur les anciens jeux). Les jeux ont été reconstruits depuis (repère du lot corrigé, jeu sans appui humain) : la porte « bascule » d'un jeu à l'autre. H6 n'a pas utilisé l'évaluateur exact de G1-c-prep. **La conclusion est donc suspendue** jusqu'au rejeu de l'évaluateur exact sur les nouveaux jeux : c'est la première tâche du chantier « jeu causal » (14 parties : 2:6, 2:7, 2:13 en plus ; seuil de visite 0,6 s ; médiane causale ; poses de chaîne manquantes ; empreintes).
- **Doutes de l'agent, retenus** : zone 2 = un seul épisode d'un seul opérateur ; assouplir la preuve de support serait un nouveau choix, à déclarer avant toute mesure ; H6 coûte 3 grosses corrections au rappel de base ; D-206 compte 53 cuts en zone 2 (52 retrouvés plus le 159).
- **Décision** : G1-c reste fermé (D-212). V1+ ne devient pas candidate telle quelle. Pas de nouvelle règle sur les différés sans la définition de mauvaise voie du protocole.

## D-217 — Cap « différés −90 % » : changement d'objectif et d'architecture de développement (ordre de l'opérateur, 19/10/2026)

- **Ordre** : la direction attend de la GCV2 des résultats spectaculaires : **réduire de 90 % la quantité moyenne de différés** par lot et **améliorer la qualité et la précision de la pose**. Les portions travaillées sont des portions de test, sans impact réel : le niveau de sécurité qui encadre la pose peut être revu. Méthode demandée : celle de la 4.9 (vitesse : −20 % espéré, −70 % obtenu) : un cap unique, un banc sur rejeu réel, toutes les pistes explorées et mesurées, et l'on garde ce qui mesure bien.
- **Ce qui change** : (1) l'objectif premier n'est plus « 0 mauvaise voie en autonomie » mais **« presque plus de différés, avec une pose plus proche de l'opérateur que la pose de départ »** ; un différé coûte à l'opérateur une pose complète depuis la pose de départ d'ESV (souvent 1 500 mm) : une pose approchée **non cachée** (laissée invalide, ou validée mais inscrite aux verts à contrôler) lui coûte moins. (2) La séparation **poser / valider** devient le levier central : le lot peut poser la meilleure hypothèse sans la valider, ou la valider en la marquant à contrôler. (3) Le **gel** du moteur et de la décision du lot (`src/engine.js`, `src/lot-decision.js`) est **levé pour le chemin du lot sur les portions de test**, sous banc de rejeu ; la géométrie reste figée tant qu'une mesure n'exige pas le contraire. (4) Les garde-fous (preuve de voie de série, 45 mm latéral, τ, δ, support des deux rails, garde d'écartement bas) sont **chacun mis à l'épreuve** sur le banc : on mesure ce que chacun coûte en différés et ce qu'il évite en poses éloignées de l'opérateur ; on ne garde que ce qui paie.
- **Ce qui ne change pas** : la mesure reste honnête (rejeu causal, sans appui humain, prédictions scellées avant lecture de l'Écho) ; les parties réservées restent réservées pour juger ; le protocole G1-c garde son sens pour la revendication « autonomie sûre », qui devient secondaire. Aucun code de projet, aucune identité dans les dépôts.
- **Mesures du cap** (par lot, par partie, par projet) : taux de différés = différés / cuts traités par le lot (base : tous les lots archivés) ; écart à l'opérateur des cuts posés par la GCV2 contre écart de la pose de départ (gain par cut, là où un Écho existe) ; erreur médiane et part à 10 mm / 5 mm des poses ; poses à plus de 50 mm de l'opérateur (comptées, publiées, plus éliminatoires sur les portions de test).
- **Architecture** : un banc unique de rejeu des lots archivés (`banc-differes`), des chantiers parallèles par levier (un worktree chacun), chaque levier mesuré contre la base sur le même banc, puis combinés ; une version de terrain « test 10 » quand le banc montre le gain, en ombre d'abord si la pose touche ESV.
- **Première étape (lancée)** : diagnostic exhaustif des différés sur tous les lots archivés des deux projets : motif de refus du moteur, zone, nuage, pose de départ, hypothèse la plus proche de l'opérateur quand un Écho existe, et ce que chaque garde-fou coûte.

## D-218 — Nouvelle conception UI/UX pour la 5.0, dans une session de R&D à part (ordre de l'opérateur, 19/10/2026)

- **Ordre** : l'interface est devenue « bordélique » ; les phases de test ont ajouté trop de boutons et de cases ; l'opérateur veut une conception **radicalement différente** pour la 5.0, et un fonctionnement **aussi simple que prévu** : pas de cases à cocher toujours de la même façon, ce qui est coché à chaque séance devient un défaut.
- **Application** : une session de recherche et développement distincte est ouverte (branche `claude/50-ui-5.0`) avec, dans l'ordre : inventaire honnête de chaque bouton/case/réglage (qui s'en sert, quelle décision l'a introduit, ce que les consignes de séance font cocher à chaque fois), conception nouvelle pensée depuis la séance de l'opérateur (zéro réglage en séance, une action principale à la fois, état en une phrase, un seul geste « envoyer », profils nommés à la place des grilles de cases, rien de retiré des journaux ni des exports), deux ou trois directions contrastées en maquettes HTML, recommandation, puis développement derrière une bascule (ancien panneau conservé tant que l'opérateur n'a pas validé), exports identiques octet pour octet, essais, paquet.
- **Appui** : le skill de patrons de conception tiré de refactoring.guru (branche `claude/design-patterns-ariane-69osmz`, `claude/skills/design-patterns/`) sert là où un symptôme réel du code du panneau le justifie, jamais par principe.
- **Hors périmètre de cette session** : moteur, lot, relecture, Écho et GCV2 (le cap D-217 continue en parallèle). Le moteur et la géométrie restent intacts.

## D-219 — Diagnostic des différés rendu (claude/50-diag-differes, f086437) ; candidate « L1 » déclarée pour la test 10 (19/10/2026)

- **Base** (40 lots Orbite archivés, deux projets) : 6 878 cuts traités, 1 367 différés (19,9 % pondéré, 34 par lot). Cap −90 % = 137 différés au plus sur cette base, 3 à 4 par lot.
- **Où naissent les différés** : dans le **moteur**, à la pose de départ d'ESV (1 500 mm) : 79 % des différés partent de là. Motifs : « sans appui » 64 % (un seul rail résolu 648, paire hors contrat 159, aucun cut posé à ≤ 3 cuts pour reprendre), reprise sans minimum qualifié 16 %, garde de paire 16 % (212 sur 214 en projet 1), cible hors de la vue 21 (projet 2). Zones : abords 72 %, ADV 26 %, PN 3 %.
- **Ce qui était à portée** (282 différés jugeables contre l'opérateur) : une hypothèse à 10 mm pour 62 % (86 % hors 2:1), à 50 mm pour 79 % ; **94 % ont une hypothèse plus proche de l'opérateur que la pose de départ** ; 21 % perdus d'avance (57 sur 60 en 2:1). Un différé coûte à l'opérateur 86 mm en médiane (51 mm en projet 1, 191 mm en 2:1).
- **Garde-fous les plus coûteux** : le couloir de 45 mm depuis la pose de départ appliqué aux différés (665 poses empêchées ; sur 80 jugées, 52 à 10 mm, 4 à plus de 50 mm) ; la règle « jamais les différés » (238 ; 43 à 10 mm sur 54, 1 à plus de 50 mm) ; la garde de paire du lot (211 ; 19 à 10 mm sur 36, 0 à plus de 50 mm). **À garder** : le contrat d'écartement du moteur (éteint : 13 poses sur 14 à plus de 50 mm), τ, l'écartement de la paire.
- **Pistes chiffrées** (unions de contrefactuels rejoués un par un, sur les données qui les ont choisies) : P1 GCV2 sur les différés sans le couloir de 45 mm, τ/δ/écartement gardés : −71,6 %, 3,3 % de poses à plus de 50 mm (0 sur 29 hors échantillon) ; P2 = P1 + vue déplacée + garde de paire éteinte + appuis de reprise à 10 cuts : −74,1 %, 3 % ; P3 = P2 + sous τ, valider la meilleure paire et l'inscrire aux verts à contrôler : −89,9 %, mais 20 % à plus de 50 mm (49 sur 51 en 2:1 ; 1,3 % hors 2:1) ; P5 poser sans valider sous τ : la pose de départ est améliorée dans 87 % des cas.
- **Candidate L1 pour la test 10, déclarée ici avant toute mesure neuve** : P2 en entier ; et, sous τ, **poser sans valider** (le cut reste invalide, l'opérateur repart d'une pose approchée) **sauf** si la meilleure paire est à plus de 150 mm de la pose de départ (cas « voie décalée » type 2:1 : alors on ne pose pas). Variante L1-v (« valider et inscrire aux verts à contrôler » sous τ, hors cas > 150 mm) chiffrée en parallèle, non activée sans décision écrite. Contrat d'écartement du moteur, τ, écartement de la paire : inchangés.
- **Méthode** : (1) banc de **rejeu conjoint** (pas une union) de L1 sur les 40 lots ; (2) **prédiction scellée** de L1 sur les différés de 2:17 et 2:18 avant les Échos de l'opérateur (parties neuves : c'est là que les pistes, choisies sur l'échantillon, se jugent) ; (3) test 10 (4.9.5.10) : L1 sur le chemin du lot, en profil, mesurée sur le terrain ; ancien comportement conservé en profil. Poses à plus de 50 mm comptées et publiées, non éliminatoires sur les portions de test (D-217).
- **Limites retenues** : 32 différés jugés seulement hors échantillon ; 2:1 pèse 45 % des jugés ; les témoins ne jugent pas les différés (pas de lot 4.9 pour 1:11, autre état d'ESV pour 1:25) ; B1 (voisins de la liste d'ESV) non jugeable car il ne consigne pas sa pose.

## D-220 — Fait de terrain : dans ESV, chaque changement de pose est définitif (l'opérateur, 19/10/2026)

- Toute pose écrite dans ESV, validée ou non, est enregistrée tout de suite et survit au rechargement et à la fermeture de l'onglet.
- **Jugement d'un différé** : il est jugeable quand la pose de départ vue par l'Écho de l'opérateur est celle laissée par le dernier lot, **quel que soit le délai** (rechargement, lendemain, plusieurs jours), tant qu'aucune autre écriture n'a touché le cut entre les deux (autre fenêtre sans Écho, autre lot, relecture, autre opérateur). « Même séance » n'est pas exigé.
- **Test 10 (L1)** : une pose « posée sans valider » reste dans ESV ; pas d'étape de vérification de survie au rechargement. Inversement, chaque pose L1 change l'état d'ESV pour de bon : le journal du lot consigne, pour chaque cut touché, la pose d'ESV avant la commande et la pose envoyée, pour que le banc et la jointure jugent le gain (écart de la pose d'avant à l'opérateur contre écart de la pose L1 à l'opérateur).
- **Séances « différés seulement »** (l'opérateur) : permises à tout moment après le lot ; les cuts non visités sont « sans référence », jamais « justes » ; ces séances nourrissent l'apprentissage et le banc des différés, pas le jugement de V1 sur les verts.

## D-221 — Banc conjoint L1 (40 lots) rendu ; règle « les poses L1 ne servent pas d'appui » (19/10/2026)

- **Banc** (branche claude/50-l1-differes, `fiches/L1_BANC_SYNTHESE.md`) : rejeu fidèle (1 366 différés rejoués pour 1 367 réels). Taux de différés, poses approchées comptées comme différés : total 19,9 % → **L1 5,0 % (−74,9 %)**, L1-v 2,1 % (−89,3 %) ; projet 1 : −84,1 % (L1), −94,5 % (L1-v) ; projet 2 : −43,5 % (L1), −71,6 % (L1-v). Le reste : 2:1 (127 → 83), 2:17 (41 → 33), 2:18 (37 → 32), surtout des ADV.
- **Contre l'opérateur** (282 différés jugés ; 2:17 et 2:18 exclus) : erreur médiane des poses L1 9,7 mm contre 85,8 mm pour la pose de départ ; gain médian 36,4 mm ; 51 % à 10 mm, 63 % à 20 mm ; projet 1 7,8 mm (88 % à 20 mm), hors 2:1 6,7 mm (86,5 % à 20 mm), 2:1 gain médian 1 mm. Poses à plus de 50 mm de l'opérateur : 35 (30 non validées), dont 33 en 2:1.
- **Défaut trouvé** : en rejeu conjoint, L1 **modifie la chaîne des cuts que le lot posait déjà** (59 poses réelles plus validées, 430 posées à plus de 1 mm de la pose réelle, médiane 3,4 mm), parce que ses poses deviennent des appuis et que la garde de paire est éteinte. Ce n'était pas voulu : le cap porte sur les différés.
- **Décision (sûreté, pas réglage de performance)** : dans la test 13, **une pose L1 sur un différé ne sert jamais d'appui** à la chaîne du lot, et la garde de paire reste éteinte seulement pour les cuts que la chaîne actuelle différerait ; tout cut que la chaîne actuelle pose est posé exactement comme en 4.9.5.9 (essai : mêmes commandes sur ces cuts). Le banc conjoint est rejoué avec cette règle (« L1-s »), qui devient la candidate de terrain ; L1 et L1-v restent publiés à côté.
- **Frontière** : les différés restants sur les parties neuves du projet 2 sont des **ADV**. Un chantier ADV dédié suit (hypothèses dans les aiguillages, voie posée de l'autre côté de l'ADV, apprentissage sur les corrections d'ADV de l'opérateur).

## D-222 — Méthode d'apprentissage permanente : rejouer et itérer jusqu'à la cible (l'opérateur, 20/10/2026)

- **Constat de l'opérateur** sur l'apprentissage L1-e (test 14) : arrêté au premier gain, alors que la cible n'était pas atteinte (22 différés restants sur 2:19 rejouée, 55 contre 60 hors apprentissage). Jugé insuffisant (« n'oublie pas notre cap »).
- **Règle, pour tout apprentissage futur** (tout lot, tout Écho, toute partie partagée) :
  1. **Une cible chiffrée** fixée avant de commencer. Celle d'aujourd'hui : moins de 5 différés par partie rejouée, avec une pose de qualité.
  2. **Rejouer la partie dans le banc local** (le vrai code sur le lot réel archivé) et **itérer** : reprendre un par un les cuts qui restent, trouver pourquoi la pose de l'opérateur n'était pas atteinte ou pas choisie, changer l'étage responsable, rejouer. **Explorer tous les leviers** (méthode de la 4.9 : une cible, un banc réel, tous les angles). **Ne pas s'arrêter au premier gain** : on s'arrête quand la cible est atteinte, ou quand chaque différé restant est expliqué et prouvé hors de portée.
  3. **Puis les autres parties** qui ont un Écho, chacune avec la même cible.
- **Garde-fous inchangés** (D-220 : toute pose est définitive dans ESV) :
  - Qualité d'abord : poses validées à 10 mm de l'opérateur (les quelques cas à 20 mm listés), 0 mauvaise voie, 0 pose à plus de 50 mm, 0 cut vert changé, aucune pose sans preuve du nuage.
  - Le chiffre hors apprentissage (leave-one-partie-out) est toujours publié à côté du chiffre sur la partie rejouée, et une règle qui ne vaut que pour une partie est dite comme telle.
  - Pas de paquet avant la cible atteinte avec cette qualité, `verify` vert, prédictions scellées intactes.
- **Premier usage** : chantier « cap 5 » (branche claude/50-l1-cap5, depuis claude/50-l1-apprentissage 045f338), sur 2:19 puis 2:17, 2:18, 2:11 et les parties jugées du banc.

## D-223 — Garde-fous : budgets d'erreurs au lieu du zéro absolu (l'opérateur, 20/10/2026 ; amende D-222)

- **Constat** : les garde-fous à zéro ont freiné le développement. Couloir de 45 mm (665 poses empêchées ; sur 80 jugées, 52 à 10 mm, 4 à plus de 50 mm), garde de paire (211, 0 à plus de 50 mm parmi les jugées), porte G1-c fermée pour 2 poses ajoutées (zéro erreur impossible à prouver sur de petits échantillons), « plus de 150 mm » qui cachait sur 2:19 un biais d'écartement corrigeable.
- **Principe** : le coût d'une erreur dépend de ce que l'opérateur en voit. Un différé ou une pose rouge fausse est repris de toute façon ; une **pose verte fausse** est la seule dangereuse (risque de ne pas être revue, définitive dans ESV, D-220).
- **Budgets acceptés** (sur les poses validées jugées, intervalle sur un effectif suffisant, publiés à chaque mesure) :
  - mauvaise voie validée : **1 % au plus** ;
  - pose validée à plus de 50 mm de l'opérateur : **3 % au plus** ;
  - pose entre 10 et 20 mm : **acceptée** (mesure de qualité, plus un garde-fou) ;
  - cut vert changé : **accepté si le gain net est mesuré** (plus de poses rendues justes que de poses dégradées) ;
  - pose sans preuve du nuage : **toujours zéro** (pas de pose inventée).
- **Seuils d'arrêt** (couloir 45 mm, 150 mm, garde de paire, τ, δ) : plus des règles de principe, des **réglages du banc**, choisis par le gain mesuré.
- **Règle de passage** : une version passe si elle fait gagner du temps net à l'opérateur (différés évités moins coût des erreurs) en restant sous ces budgets. Pendant les portions de test (sans impact réel), les budgets peuvent être plus larges ; ils se resserrent avant une livraison.
- Remplace les « 0 » de D-222 (mauvaise voie, poses à plus de 50 mm, cuts verts changés) ; le reste de D-222 tient.

<!-- Numérotation : D-224 à D-238 existent sur d'autres branches (claude/50-apprentissage-3-0, claude/50-test17) ; cette entrée garde le numéro suivant de la lignée globale. -->

## D-224 — Partie 0 du projet 3 : examen à réglages figés de la v5, puis apprentissage (21/10/2026)

- **Ordre de l'opérateur expert** : mettre en apprentissage les corrections de ses deux Échos (21/10, 41 puis 543 visites) sur le lot de la test 15 de la partie 0 du projet 3, après un examen à réglages figés (rotation D-192).
- **Examen** (fiches/APPRENTISSAGE_3_0.md) : v5 de la test 16 (réglages livrés, `BANC_LEVIERS` vide) contre le témoin v4, aucun réglage modifié, vérité d'Écho = validations humaines seules (56 cuts sur 337 ; 154 avec la règle « visité sans action = bon », donnée à part). Avec la liste d'ESV : cuts laissés sans pose 18 → 15 ; poses jugées 20 → 22 ; à 10 mm ou moins 6 → 14 ; à plus de 50 mm 6 → 4 ; 0 vert de la chaîne changé. Sans la liste : 30 → 26 cuts sans pose, 3 poses à plus de 50 mm dans les deux versions. Toutes les poses jugées sont en ADV.
- **Constat** : première mesure hors échantillon de la v5 ; le budget de D-223 (pose à plus de 50 mm : 3 % au plus) n'est pas tenu sur cette partie (4 sur 22). Aucun réglage n'est changé d'après cet examen ; les cuts concernés (794, 846, 847, 869, et les 15 cuts sans pose) nourrissent la recherche de la semaine.
- **Effets** : `datasets/manifeste-parties.json` (bloc projet 3, partie 0, D-224) ; `tools/manifeste-parties.cjs` et `tools/banc-differes.cjs` acceptent le numéro de partie 0 ; la vérité des verts non visités attend un contrôle complet de la partie.
- Note de numérotation : ce fichier s'arrête à D-110 sur cette branche ; les décisions D-111 à D-223 sont dans le `DECISIONS.md` de la branche pilote.

<!-- Test 18 (intégration, 21/10/2026) : D-232 à D-236 repris de la branche d'interface (claude/50-ui-5.0) mot pour mot, le prénom de l'opérateur remplacé par « l'opérateur ». -->

## D-230 — Interface 5.0 : les directions A à E sont rejetées ; trois présentations (Linear, Raycast, Figma et Arc) à essayer sur Chrome (19 octobre 2026)

- **L'opérateur** : il rejette les trois premières directions, puis la piste « Apple TV » et la piste « produits Apple » (trop proches de l'actuel, trop pauvres, mauvais point de départ, ni profils ni « Envoyer »). Il cite Linear en tête, puis Raycast, Arc et Figma. Les maquettes F (Linear), G (Raycast, refaite plus fidèle) et H (Figma et Arc) lui plaisent toutes (« très réussies, je ne sais pas quoi choisir ») : il veut **les essayer sur Chrome**.
- **Décision** : trois versions installables, une par présentation (4.9.5.10 Linear, 4.9.5.11 Raycast, 4.9.5.12 Figma et Arc), construites sur la test 9 par un **habillage** de `panel.js` (qui reste le moteur de la page) qui clique les boutons d'origine : pose, lot, relecture, Écho et exports inchangés, aucun message de plus au service worker. Ancien panneau conservé. Pas de « Envoyer », pas de profils, pas d'envoi automatique.
- **Numéros** : `4.9.5.10` à `4.9.5.12`, nom « 4.9.5 test N » exigé par les essais de version. Si la « test 10 » du cap différés (D-217) est construite à part, elle prend le numéro suivant.
- **À décider avec l'opérateur après l'essai** : la présentation retenue (ou une combinaison), et ce qui manque (verts à contrôler, départs des parties, résumé de la partie restent dans l'ancien panneau).

## D-231 — Interface 5.0 : la direction « accueil à vignettes » est retenue ; première version intégrée sur la L1 (20/10/2026)

- **L'opérateur** : après les maquettes J, K et L (écartées) et quatre audits, il fixe ses références (accueil à grandes vignettes façon Apple TV, couleurs riches par activité, grands titres et listes denses, transitions fluides) et retient la maquette M (`maquettes/ui-5.0/M-accueil.html`), Orbite dans sa composition « grand titre à gauche, carte de suivi à droite ».
- **Décision** : version de test 4.9.6.1 « 4.9.6 test 1 (UI-L1) » posée sur la 4.9.5 test 13 (L1) ; seul le panneau change (habillage de `panel.js`, qui reste le moteur de la page). Les règles « chaque chiffre une seule fois », « une seule action », « tout compact » ne sont plus des règles absolues.
- **Vérifié dans le code** : une pose interrompue bloque toute écriture jusqu'à l'archivage du résultat (« Reprendre » n'est pas proposé) ; la maquette J se trompait.
- **Restent hypothèses** : « pause demandée » déduite du clic ; la Revue ne coche pas encore « examiné » ; l'usage à côté d'ESV, à taille réelle, est à juger sur le terrain.

## D-232 — Interface 5.0 : retour de l'opérateur sur la 4.9.6 test 1 ; maquette v2 et palette alternative, sans nouvelle version (21/10/2026)

- **L'opérateur** : il n'aime ni les gros titres, ni les phrases qui prennent par la main, ni la ligne « pose des rails » (parcours du lot). Il demande un logo en accord avec la direction, des onglets ESV démarqués et faciles à connecter dans Orbite et Écho, un bouton « Vider le cache » en évidence dans les deux, et une interface alternative de type palette (Raycast), discrète, au choix dans Réglages et depuis l'accueil.
- **Décision** : pas de nouvelle version ; maquette `maquettes/ui-5.0/N-ariane-v2.html` et deux vidéos. Le vidage du cache reste désactivé tant qu'un lot n'est pas terminé (comportement actuel du panneau), avec la raison écrite à côté et la confirmation d'origine.
- **À corriger à l'intégration** : la borne de fin « 999999 » affichée telle quelle sur la 4.9.6.1 ; l'état « Prêt » quand aucun onglet n'est connecté.
- **Hypothèses** : les onglets ESV n'ont souvent que le titre « ESV » ; ils se distinguent par leur rang, leur fenêtre et « au premier plan » (vocabulaire du panneau actuel), la partie n'étant connue qu'une fois connecté.
- **Ajout de l'opérateur (21/10)** : pouvoir **mettre la relecture en pause** et la **relancer même après un F5**. **Vérifié dans le code** (`background.js`, `relecture-arreter`, `relecture-lancer`) : « Arrêter la relecture » existe et termine la passe à la fin de l'étape en cours ; il n'y a pas de pause ; le panneau a un bouton pour relancer (`relecture-lancer`, `src/carte-relecture.js`, visible quand le lot est clos et la relecture pas finie), mais il repart d'une sélection neuve, sans retenir les cuts déjà relus (correction du 21/10 : le premier relevé avait dit « pas de bouton », c'était faux) ; la passe vit en mémoire du service worker et ne survit pas à un F5 ou à un redémarrage (seul un marqueur « interrompue » est écrit au journal). **C'est donc une fonction nouvelle** : garder la sélection et le cut atteint dans le stockage, reprendre sans repasser sur les cuts relus, ne jamais couper entre la pose et la validation d'une correction. Elle touche le code de la relecture (pas la pose du lot) et demandera ses propres essais. Maquette : `N-ariane-v2.html` (scènes « Relecture » et parcours « pause et F5 »).

## D-233 — Palette alternative refaite : trop fouillie ; relecture, F5 et réglages décidés (21/10/2026)

- **L'opérateur** sur la palette (type Raycast) de la maquette N : « un peu trop fouillie, pas fou fou ». **Refaite** : une ligne de recherche, l'état en petit à droite, **quatre commandes au plus** à l'ouverture (celles qui servent maintenant) ; activités, onglets, cache, réglages et le retour à l'interface Ariane n'apparaissent que si l'on tape. Plus de groupes, de pastille d'état séparée, de colonne « type », de fond imitant ESV. L'accès depuis l'accueil est une ligne discrète en bas à droite (« Interface palette · Ctrl K »), en plus de Réglages.
- **Relecture en pause** (plan : `fiches/PLAN_RELECTURE_PAUSE.md`) : garde jusqu'au prochain lot ou « Arrêter », au plus une journée ; **F5 pendant la relecture : un réglage « mettre en pause » (défaut) ou « arrêter »**, au choix de l'opérateur (« les deux ») ; la session principale décide du numéro de version et de la coordination avec la L1.

## D-234 — Pause et reprise de la relecture : construite, éteinte par défaut (2026-10-21)

- Construit selon fiches/PLAN_RELECTURE_PAUSE.md : point de reprise écrit après chaque cut relu, pause et reprise par le service worker, reprise possible après F5 ou redémarrage d'Ariane, gardée au plus un jour.
- Réglage « Pause et reprise de la relecture » **éteint par défaut** (clé `banane51RelecturePauseReglage`) : éteint, la relecture se comporte exactement comme avant (essai `relecture-pause-identique`).
- F5 « les deux » = un réglage : mettre en pause (défaut quand la fonction est allumée) ou arrêter.
- Une relecture en pause bloque le lot et la deuxième passe (mêmes gardes que la relecture vivante) jusqu'à « Reprendre » ou « Arrêter ». Jamais de pause entre la pose et la validation d'une correction.
- Nouvelle présentation : ligne + « Reprendre la relecture » / « Arrêter la relecture » à l'accueil et dans Orbite (clic sur les boutons du module `src/relecture-pause.js`).
- Bloc A : « 999999 » jamais affiché (« fin de partie ») ; pastille « Aucun onglet ESV » au lieu de « Prêt » sans onglet.
- Pas de numéro de version ni de zip : la session principale s'en charge.
- À mesurer sur ESV réel : délai de réinstallation de l'observateur après F5.
- Constat : `manifeste-parties` (21 s) et `verts-a-controler-sw` (19 s) frôlent la limite de 20 s par fichier déjà sans ces changements.

## D-235 — Interface 5.0 : bloc D, « nouvelle présentation » du panneau (l'opérateur dit oui à la maquette v2, 21/10/2026)
- **L'opérateur** : « C'est un oui » à la construction de la maquette v2 (`maquettes/ui-5.0/N-ariane-v2.html`). Construite sans nouvelle version ni zip ; **éteinte par défaut** : un choix « Ariane, nouvelle présentation (essai) » dans Réglages › Interface (variante `ariane2`). Le défaut livré reste décidé par la session principale.
- **Ce qui change, dans la présentation seulement** (aucun message nouveau au service worker, aucun export changé) : plus de grand titre ni de phrase d'accompagnement dans Orbite, Écho et l'accueil (titre discret « Partie N » et une ligne d'état courte) ; plus de ligne « parcours du lot » ; nouveau logo (deux rails en A, dégradé corail → violet) ; rangée « Onglets ESV » sous la barre du haut (une puce par onglet de la liste du panneau, un clic choisit l'onglet puis clique « Reconnecter ESV » ; l'onglet connecté prend la couleur de l'activité ; verrouillé pendant un lot) ; bande « Cache des exports » avec « Vider le cache » bien visible dans Orbite et Écho, grisé avec la raison écrite tant que le panneau l'interdit, même confirmation que l'ancien panneau ; accès discret à la palette (icône en haut et lien d'accueil, Ctrl K), la palette (variante `raycast`) a une commande de retour « Interface Ariane ».
- **Limite honnête** : le panneau d'origine n'a qu'**une** connexion à ESV, partagée par Orbite et Écho. La rangée d'onglets montre donc une seule puce « connectée », colorée selon l'écran ouvert ; la maquette montrait deux liens indépendants (Orbite sur un onglet, Écho sur un autre), ce qui demanderait un changement du moteur de connexion — non fait.
- Essais : `tests/ui5-rendu.test.cjs` (+4), `tests/ui5-navigateur-ariane2.test.cjs`. La présentation Ariane d'origine reste identique (un essai le vérifie).

## D-236 — Interface 5.0 : bloc E, palette sobre ; l'ancienne présentation Raycast est supprimée (21/10/2026)
- **Demande** : la session principale constate que la palette sobre de D-233 n'était construite nulle part (le bloc D n'avait que l'ancienne présentation Raycast avec une commande de retour). L'opérateur avait dit « oui » à la v2, palette sobre incluse (D-233, refaite après son retour « un peu trop fouillé »).
- **Construit** : une ligne de recherche, l'état en petit à droite (« Orbite en cours · 31/120 », « Collecte en cours · 5 », « Hors ligne », « ESV ne répond plus »), **quatre commandes au plus à l'ouverture** (celles du moment : boutons du panneau, pause/reprise de la relecture, connexion si aucun onglet n'est choisi). Activités, onglets, cache (grisé avec sa raison), Réglages, retour à l'interface Ariane et ancien panneau **n'apparaissent qu'en tapant** (sept résultats au plus). Entrée lance la commande choisie (jamais une commande grisée), ↑ ↓ pour choisir, Ctrl K ramène aux cartes, Réglages ouvre ceux d'Ariane. Atteignable par l'icône discrète, le lien d'accueil et Ctrl K, comme dans la maquette.
- **Supprimé** (au lieu d'empiler) : tout le dessin Raycast d'origine (groupes « Suggestions / Vues et réglages », colonne de type, panneau latéral de chiffres, fond imitant ESV, pied de page, écran de Réglages propre) et son CSS ; la commande « Interface Ariane » ajoutée par erreur à la palette de Linear.
- Reste éteinte par défaut ; mêmes boutons du panneau que partout (aucun message nouveau au service worker). Une seule connexion ESV partagée reste acceptée. Essais : `tests/ui5-rendu.test.cjs` (+2) et `tests/ui5-navigateur-ariane2.test.cjs` (+1).

## D-237 — Décisions de l'opérateur pour la version complète du 21/10 (test 18) (21/10/2026)

- **Numérotation** : la 4.9.5.17, « 4.9.5 test 17 (UI) », est un paquet « interface seule » sur le moteur de la test 16, livré à part ; la version complète est la **4.9.5.18, « 4.9.5 test 18 (L1-e6) »**.
- **Deuxième passe des différés en fin de lot : elle POSE dans ESV, allumée dès l'installation, sans limite de poses.** Toutes les gardes d'écriture restent : cut rouge vérifié dans la liste d'ESV (jamais d'écrasement d'un vert), pose relue à 1 mm, validation prouvée (compteur, cut affiché, écriture « valid » vue), arrêt au premier refus ou à la première anomalie, aucun départ automatique quand le lot s'arrête sur une pose d'Ariane non validée. Un interrupteur dans Réglages la coupe sans toucher au code.
- **Interface** : le panneau d'avant reste le défaut ; le lien « Essayer le nouveau panneau » ouvre la maquette v2 (D-235) ; v2 et palette sobre (D-236) validées. Pause et reprise de la relecture livrées éteintes, réglage F5 « mettre en pause » (défaut) ou « arrêter » (D-233, D-234).
- **Double connexion Orbite + Écho abandonnée pour cette version** : trop risqué (32 usages de l'onglet choisi dans le service worker) ; une seule connexion ESV partagée.
- **Parties** : 3:0 en apprentissage (D-224) ; **3:1 et 3:5 réservées** comme examens (ni lues, ni rejouées, ni réglées).

## D-238 — Test 18 construite : deuxième passe en écriture avec interrupteur, leviers v6 (hauteur 25 mm, garde de voie absolue) (21/10/2026)

- **Contenu** (`fiches/PASSATION_T17_INTEGRATION.md`) : la test 16 plus D-224, avec les branches des rôles UI-PORT, PASSE2, SANSPOSE, FAUTES et les correctifs de la relecture du paquet « interface seule ».
- **Interrupteur de la deuxième passe** dans Réglages, « écrit dans ESV ». Il est gardé par l'action existante `choix-lot` (clé `banane51PasseDifferes`) et n'est pas figé dans le scope. Il est lu à la fin du lot, à la relance et avant chaque cut écrit. Clé absente : allumée ; toute autre valeur que `true` : coupée.
- **Panneau** : consigne « La deuxième passe travaille, ne touche à rien dans ESV », « Arrêter la deuxième passe », « Relancer la deuxième passe », cache grisé pendant l'écriture. Sans ces boutons, la passe ne pouvait ni être arrêtée depuis le panneau, lot clos, ni relancée après un lot arrêté sur une pose non validée.
- **Leviers v6 livrés** : `rechHauteurMaxMm` 25, `vetoVoieAbsMm` 100, `voieIncoherenteMm` 40. Au banc, avec la deuxième passe : 0 cut changé sur les neuf anciens lots. Sur 3:0, plus aucune pose à plus de 20 mm : avant, 4 poses fausses de la test 16 et le 865 de la passe ; 794, 846 et 847 sont désormais justes, 865 et 869 restent rouges.
- **Coupés** (non prouvés, ou question à l'opérateur) : `rechListeResMm` ; contre-expertise des verts de la chaîne en ADV (`contreChaine*` : elle change des verts et n'est pas branchée dans le service worker).
- **Relectures adversariales** (deux, avant le paquet) : écriture seulement après un pas, jamais sur une cible bloquée ; passe et relecture jamais ensemble ; relance = décisions refaites ; cuts sous τ exclus comme au banc ; chaque garde d'écriture a son essai. Laissé et documenté : gain du banc = majorant (cible hors de la vue : arrêt) ; un cut posé par la passe reste « différé » dans l'état du lot.
- **Limite** : 3:0 est la seule partie qui exerce ces leviers ; aucune mesure hors échantillon (3:1 et 3:5 réservées). L'écriture de la deuxième passe n'a jamais été jouée dans ESV : au premier lot, l'opérateur est présent et elle s'arrête au premier refus.

## D-239 — 5.0 centrée sur les résultats de la GCV2 et l'autonomie ; garde de non-régression GCV2 (l'opérateur, 22/10/2026)

- **Décision** : pour l'opérateur, le cœur de la 5.0 est les résultats de la GCV2 et l'autonomie d'Ariane. La direction a changé en cours de route (D-217, D-223) vers plus d'autonomie ; le cahier du 15/10 n'est plus la référence sur l'ordre des chantiers ni sur « ombre avant actif ». `BANANE_5.0_CAHIER_V2.md` le remplace sur ces points.
- **Validation** : « je valide tout, à condition qu'on ne perde rien de nos perf sur GCV2 ». Valide le cahier version 2 : tableau de bord (cuts sans pose, précision, budgets D-223, autonomie), cibles du § 5, chantiers retenus et mis de côté du § 6.
- **Condition** : garde de non-régression GCV2 (cahier v2 § 2). Toute modification de la décision d'un cut est rejouée contre la base gelée de la test 18 (9 lots de réglage et 3:0) avant paquet ; critères stricts ; tout recul est une décision écrite de l'opérateur avec le compromis chiffré. Le juge et la base sont à verser au dépôt (le juge est aujourd'hui hors dépôt).
- **Reste ouvert** : seuil d'autonomie (après mesure de base sur 3:1 et 3:5), contre-expertise des verts de chaîne, ré-épinglage de `engine.js` pour la deuxième passe, projet de la partie 2.
- **Rapport d'Astra du 21/10** (`audit/chantiers/audit-decodage-voie-precision-astra.md`) : priorité au choix de voie après vérification que la bonne paire existe parmi les candidats ; hauteur apprise comme référence du chantier précision.

## D-240 — Retour de terrain sur les tests 18 et 19 ; deux chantiers ajoutés à la 5.0 (l'opérateur, 23/10/2026)

- **Retour de l'opérateur** : les tests 18 et 19 ont tourné sur une trentaine de parties ; « extrêmement satisfaisant », la plupart du temps très peu de différés. Aucun export partagé : l'observation est qualitative, à chiffrer par le tableau de bord (cahier v2 § 4).
- **Observation** : un certain nombre des différés qui restent sont des cuts à SKIP (pas tous). Chantier ajouté : détection en ombre selon la règle D-172 (aucun point, ou un seul scanner), mesure de la part concernée, envoi réel du SKIP seulement sur accord écrit de l'opérateur.
- **Demande** : ajouter, à la fin et avant la 5.0 officielle, un chantier pour retrouver la rapidité d'exécution poussée en 4.9, notamment pour la relecture, avec les chiffres obtenus alors comme références à réatteindre (cahier v2 § 6 bis, chantier 9). La mesure de base démarre tôt ; le temps par cut entre dans la garde de non-régression (critère 6).
- **Aussi** : l'opérateur a abandonné la 3:5 (retirée de la file d'analyse le 22/10) ; l'Écho transmis le 22/10 est la partie 4:2 et non la 3:2 (notes d'archive corrigées). De petits détails d'interface sont à recueillir auprès de l'opérateur.
- **Effet sur le cahier** : `BANANE_5.0_CAHIER_V2.md` complété (§ 1, § 2, § 6, § 6 bis, § 7) ; `fiches/ARCHITECTURE_5.0.md` ajoute les modules SK et V.

## D-241 — Ariane ne SKIP jamais un différé (l'opérateur, 23/10/2026 ; précise D-240 et D-172)

- **Décision** : « les différés ne sont pas à skip ». Ariane n'envoie jamais de SKIP, ni sur un différé ni sur un autre cut. Remplace l'étape « envoi réel du SKIP sur accord de l'opérateur » de D-240 et la mention d'un envoi futur de D-172.
- **Ce qui reste** : la détection en ombre (« ce cut ressemblerait à un cut à SKIP : aucun point, ou un seul scanner »), notée au journal, comparée aux SKIP de l'opérateur dans les exports, sans aucune commande ESV, pour chiffrer la part concernée. Chantier renommé « cuts à SKIP parmi les rouges restants : détection en ombre seule ».
- **Règle générale confirmée** : aucune validation ni SKIP automatique d'un cut non résolu.

## D-242 — Performance et vitesse, surtout en relecture, avec constance pour toute amélioration du moteur (l'opérateur, 23/10/2026)

- **Demande** : ajouter au cahier l'amélioration de la performance et de la vitesse, surtout en relecture, et garder cette constance pour l'amélioration du moteur.
- **Chiffres retrouvés** (cahier v2 § 6 bis) : référence 4.9.0.8 en mode rapide, cycle médian 2,44 s par cut (6,73 s en référence) ; relecture de la test 7 sur la partie 11, 144 cuts en 4 min 20 s (1,8 s par cut) ; relecture de la 3:0 en test 15, 439 cuts en 33 min 47 s (4,6 s par cut), après un premier arrêt (navigation refusée pendant une capture) ; lot de la 4:2 en test 18, cycle médian 1,6 s.
- **Règle** : le temps par cut en lot et en relecture entre dans la garde de non-régression GCV2 (critère 6) de façon permanente ; chaque amélioration du moteur annonce son coût en temps ; un recul demande une décision écrite de l'opérateur.
- **Cibles** : relecture 1,8 s par cut ou mieux sur une grande partie ; lot 2,44 s ou mieux sur une partie difficile. Mesure de base dès le tableau de bord, sur l'export du cache de l'opérateur s'il le fournit.

## D-243 — Interface : reconnexion à ESV après rechargement et historique des parties (l'opérateur, 23/10/2026)

- **Demande** : (1) l'extension se reconnecte seule à la page ESV à chaque rechargement ; (2) à défaut, un bouton de reconnexion dans la barre du haut, à côté de « Onglets ESV » ; (3) l'historique des parties traitées sur la page d'accueil. D'autres détails d'interface suivront.
- **Cause : SUPPOSÉE, non constatée** (précision de l'opérateur le 23/10 : l'adaptateur ne disparaît pas ; c'est le bouton de reconnexion du menu qui ne fonctionne pas comme il l'attend, il sert à choisir l'onglet et non à se reconnecter). Lecture du code (test 18) : `chrome.tabs.onUpdated` ne rétablit la connexion que pour Écho (`echoReprise`), pas pour Orbite. À reproduire avec le message exact affiché par le panneau avant de corriger.
- **Chantier** : cahier v2, chantier 10 ; architecture, module U. Livré avec les autres détails d'interface, sous la garde.
- **Ajout du 23/10 (capture de l'opérateur)** : le message « ESV n'est pas connecté. Recharge la page ESV (F5)… » reste affiché alors que la connexion est bonne. Lecture du code : `src/ui5.js` passe `connexionOuverte` = état ouvert du volet « Connexion à ESV » et `src/ui5-rendu.js` en tire le message ; `panel.js` ouvre ce volet dans plusieurs cas (statut `unavailable`, aucun ou plusieurs onglets, échec de découverte) et ne le referme que dans l'action de connexion. À corriger en basant le message sur `connection.status` ; à reproduire d'abord.

## D-244 — Architecture de développement validée ; Orbite en file de parties (l'opérateur, 23/10/2026)

- **Validation** : l'opérateur valide l'architecture de développement révisée (`fiches/ARCHITECTURE_5.0.md`, auto-audit du cahier v2) : ordre, versions de test T20 à T26, règles de fabrication ; T20 (interface) d'abord.
- **Nouveau chantier** : un bouton dans Orbite, qui, activé, permet de passer à la partie suivante programmée, de noter ses données de départ (validés, invalides, ignorés), de commencer à poser, et ainsi de suite sur toutes les parties programmées. Cahier v2, chantier 11 ; architecture, module P, version T27.
- **Conditions** : action de changement de partie relevée d'abord sur la maquette ESV ; reconnexion automatique après rechargement ; garde verte ; arrêt à la première anomalie ; bouton éteint par défaut ; l'opérateur présent au premier essai.

## D-245 — File de parties : réponses de l'opérateur ; interface repensée (l'opérateur, 23/10/2026 ; précise D-244)

- **Réponses** : (1) l'opérateur renseigne le **nombre de parties** à traiter ; (2) après chaque partie : **relecture et correction**, activables ou désactivables par un bouton, **pas d'export automatique** ; (3) **rien n'arrête la file à part un bouton d'arrêt**. Remplace les règles d'arrêt proposées par l'orchestrateur (arrêt à la première anomalie, budget D-223) : aucun arrêt de prudence. Les cas où continuer est impossible (page qui ne change pas de partie, onglet fermé, ESV muet, lot qui s'arrête sur un refus) arrêtent la file avec une alerte et un bilan.
- **Risque accepté** : une erreur répétée sur plusieurs parties sans personne. Paramètres retenus : premier essai à deux parties avec l'opérateur présent, bilan par partie, bouton d'arrêt.
- **Interface** : à repenser autour de ces ajouts, avec clarté, simplicité et efficacité, sans perdre de donnée. Maquette cliquable de l'accueil validée par l'opérateur avant le code ; T20 puis T27.

## D-246 — Relecture indépendante du plan : corrections appliquées et questions à l'opérateur (23/10/2026)

- **Objet** : une relecture indépendante du cahier V2 et de l'architecture (31 constats, F-01 à F-31) a été appliquée à `BANANE_5.0_CAHIER_V2.md` et à `fiches/ARCHITECTURE_5.0.md`. **Aucune décision de l'opérateur (D-239 à D-245) n'est modifiée.** Précision sur D-244 : sa règle d'arrêt (« arrêt à la première anomalie ») est remplacée par D-245 ; D-244 n'est pas réécrite.
- **Corrections** : la deuxième passe est allumée par défaut depuis la test 18 (D-237, D-238), donc « aucune écriture réelle » est retiré et le protocole de première écriture devient un contrôle a posteriori ; base gelée à deux colonnes (sans passe / avec passe), garde bloquante sur « sans passe », tout écart de recalcul présenté à l'opérateur comme un recul ; diagnostic de la relecture refait par la mesure par phase d'abord (T22 après V-a), plafond `ADAPTER_BUSY` « identique, cause non revérifiée » avec borne haute et arrêt avec motif ; exigence de puissance des cibles, statut « terrain hors réglage » des ~30 parties, parcours de vitesse fixe et méthode de tolérance ; formule exacte de D-241 reprise partout (jamais de SKIP ; jamais de validation d'un cut non résolu ; les validations de la passe et de la relecture suivent leurs gardes) ; historique lu dans `banane3FichesDepart` plus une fiche de fin de lot persistante, deux états (équipé, prêt), T20a / T20b avec critères mesurables ; file de parties : arrêt de prudence supprimé de l'architecture, tableau des motifs de fin, changement de partie en hypothèse (deux variantes sur la maquette, borne 60 s), diagramme d'états, registre persistant des écritures, alerte visible non bloquante, critère T27 par catégorie de commande, garde retirée des prérequis de la file ; partie à 95 différés ; réponse sur la passation externe ; table chantier / module / version ; T21, T24, T27 scindés ; test 19 et maquette ESV à rapatrier dans R ; budget avec T27 et 30 % de marge ; hypothèses étiquetées SUPPOSÉES ; ordre révisé du 23/10 (proposition) à côté de l'ordre initial.
- **Questions à l'opérateur** (cahier § 8, architecture § g) : la deuxième passe était-elle allumée pendant les ~30 parties ? quel panneau utilises-tu, l'ancien ou le nouveau ? si une partie s'arrête sur sa propre garde, on passe à la suivante en notant l'échec ou on arrête tout (validation du tableau des motifs de fin) ? la passe reste-t-elle allumée dans la file ? statut de la partie 4:2 et des ~30 parties de terrain ; parcours de vitesse fixe ou retrait du mot « permanent » ; fiches de départ puis « Exporter tout », et export de la partie à 95 différés ; relevé du sélecteur de parties et accord sur les actions ESV nouvelles (changement de partie, « déplacer la vue ») ; validation de l'ordre révisé ; accord sur la passation externe.

## D-247 — Réponses de l'opérateur aux questions de la relecture du plan (23/10/2026 ; suite de D-246)

- **Réponses de l'opérateur** : la deuxième passe était **allumée pendant les ~30 parties** des tests 18 et 19 ; il utilise le **nouveau panneau** (l'alternative), la palette étant trop pauvre en informations ; une partie qui s'arrête sur sa propre garde **n'est jamais arrivée** ; la passe **reste allumée dans la file** ; export : fiches de départ puis « Exporter tout », plus la partie à 95 différés ; **accord** pour le relevé du sélecteur de parties et pour les actions ESV nouvelles (changement de partie, « déplacer la vue ») ; **accord** sur l'ordre révisé et la passation externe (réponse de l'architecte) ; une troisième relecture indépendante est demandée.
- **« Je ne sais pas » de l'opérateur** (statut des parties de terrain et de la 4:2 ; parcours de vitesse fixe) : défauts de l'orchestrateur écrits au cahier v2 § 8, à revoir si l'opérateur le demande. Défaut sur une partie arrêtée par sa propre garde : la file continue en notant le motif, sauf impossibilité technique.
- **Effets** : le protocole de première écriture de la passe devient un contrôle a posteriori ; l'interface 5.0 cherche la simplicité avec densité d'information (retour sur la palette).

## D-248 — Correction du défaut de D-247 et suites de la 3e relecture (23/10/2026 ; suite de D-247)

- **Objet** : la troisième relecture indépendante demandée par l'opérateur (D-247, point 10) a été appliquée à `BANANE_5.0_CAHIER_V2.md` et à `fiches/ARCHITECTURE_5.0.md`. Elle constate que le report de D-247 n'avait été fait que dans le § 8 du cahier : douze corrections de D-246 étaient incomplètes. **Aucune décision de l'opérateur (D-239 à D-247) n'est modifiée ; D-247 n'est pas réécrite.**
- **Correction du défaut de D-247** : le défaut « la file continue en notant le motif, sauf impossibilité technique » ne s'applique **pas** à un lot (ni à une passe, ni à une relecture) arrêté sur une pose écrite mais non validée (pose commandée sans validation prouvée, `reconcileRequired`, écriture incertaine). D-237 (aucun départ automatique après une pose d'Ariane non validée) et D-245 (cas où continuer est impossible) s'y appliquent : la passe ne démarre pas, la file s'arrête avec alerte. Le défaut reste pour `partie-sans-rouge`, `depart-sur-vert`, passe ou relecture arrêtées sans écriture en suspens ; un refus ou une anomalie propre au lot arrête la file (D-245). Le tableau des motifs de fin (architecture, module P) est écrit en conséquence ; il reste à faire confirmer par l'opérateur.
- **Report de D-247 partout** : passe allumée pendant les ~30 parties et dans la file (contrôle a posteriori), nouveau panneau, accords (relevé du sélecteur, actions ESV nouvelles de principe, ordre révisé, passation), 4:2 en une seule formulation (« terrain hors réglage, avec Écho, utilisable pour les deux familles, jamais pour régler ; pas une partie d'examen », défaut de l'orchestrateur à revoir si l'opérateur le demande).
- **Contrôle a posteriori de la passe avant T27a** (et avant T25 et T27b) : liste des cuts écrits par la passe tirée des exports, échantillon d'au moins 60 cuts revu par l'opérateur dans un Écho ciblé, seuil 0 mauvaise voie et 0 pose à plus de 20 mm, jamais « contrôle fait » sans effectif ; valeurs proposées par la relecture, à faire accepter par l'opérateur. G (scénario de changement de partie) et H (diagnostic) sont aussi avant T27a. La garde bloque aussi sur la qualité « avec passe ». Les cuts écrits par la passe sont comptés à part des différés. T27b est bloquée sans mesure d'erreur ou règle pour les corrections de la relecture.
- **Exports d'abord** : la demande d'export (fiches de départ, puis « Exporter tout ») passe avant l'installation de T20a, qui s'installe par-dessus dans le même dossier (le manifeste n'a pas de champ `key`). **Connexion** : le correctif du message exige un statut mis à jour à chaque ré-équipement de l'onglet ; `onUpdated` ne rétablit que l'Écho, le lot n'est repris qu'au clic « Reprendre ». **Tableau de bord** : B-min dans T21a, B complet ensuite. **Vitesse** : « permanent » au banc seulement ; comparaison appariée sur la maquette (hypothèse cachée : une partie validée n'offre peut-être pas de lot rejouable, SUPPOSÉ).
- **Ordre révisé du 23/10, version 2** (à confirmer par l'opérateur) : exports ; R seul ; T20a puis T21a (avec contrôle de la passe, B-min, H en diagnostic) ; G ; T27a avec T22 en parallèle ; T27b ; puis T20b et le reste.
- **Laissé à l'opérateur** (cahier § 8, architecture § g) : tableau des motifs et exception « écriture incertaine » ; formule des N parties (seulement celles qui ont des rouges) ; statut de la 4:2 ; Écho ciblé d'environ 60 cuts et contrôle des corrections de la relecture ; envoi des exports avant T20a ; relevé du sélecteur ; panneau par défaut à la livraison ; seuils de l'alerte non bloquante ; durées de la 3:1 lues alors que D-237 la disait réservée.

## D-249 — Déplacement de la vue : défaut du terrain à traiter en priorité (l'opérateur, 23/10/2026)

- **Constat** (export du cache du 23/10, `fiches/ANALYSE_CACHE_2026-10-23.md`) : partie 0, 91 différés sur 535 ; 30 tentatives de déplacement de la vue (un cran de molette), 30 échecs « caméra immobile » ; la deuxième passe de la partie 33 a écrit 1 pose sur 10 décidées (« cible hors de la vue »). Anomalies : passe de la partie 0 arrêtée sans fin ni écriture, partie 29 sans cut traité, 70 cuts « sans appui » non repris.
- **Décision de l'opérateur** : oui, traiter le déplacement de la vue comme un défaut prioritaire. L'opérateur n'a pas interrompu la partie 0 à la main et n'a vu aucun message.
- **Chantier** : cahier v2, chantier 12 (module VUE) ; diagnostic en lecture seule d'abord, correctif relevé sur la maquette et accepté par l'opérateur, mesuré sous la garde ; avant la file de parties (T27a).

## D-250 — L'opérateur valide tout : partie 0 jugée, priorités nouvelles, réponses de D-248, Signal panneau par défaut, règle des modèles (opérateur, 25/10/2026)

- **Validation générale** : « je valide absolument tout ». Le rapport de la partie 0 jugée contre l'Écho (`fiches/ANALYSE_PARTIE0_ECHO_2026-10-23.md`, contre-vérifié par un agent indépendant) est archivé ; `fiches/ANALYSE_CACHE_2026-10-23.md` reçoit ses corrections (partie 29 ; les 70 « sans appui »), sans réécrire le reste.
- **Deux priorités nouvelles, issues de la partie 0** :
  1. **GCV2 dans le lot sous la garde (T21a)** : sur la partie 0, les cuts d'abord différés puis posés par L1 dans le lot dépassent le budget D-223 (5 poses à plus de 50 mm sur 42 jugées, 12 %) alors que la première passe le tient (2 sur 208). La garde de T21a mesure cette étape à part et bloque sur elle. Signal relevé : écartement changé de 50 à 70 mm par la pose d'Ariane, quand la correction de l'opérateur déplace les deux rails ensemble d'environ 200 mm. Une seule partie : taux à confirmer.
  2. **La deuxième passe survit au redémarrage du service worker, avant T27a** : la passe du lot 1 (59 « poserait », 57 à 10 mm ou moins, 1 à 150 mm) n'a rien écrit ; le service worker a redémarré 32 s après sa dernière décision, et la passe, qui vit en mémoire, a disparu sans événement de fin ni relecture. Établi : le redémarrage et la perte. Probable, non prouvé : l'arrêt du service worker par Chrome. Correctif : état de la passe persistant et reprise ou fin notée au redémarrage, mesuré sur la maquette.
- **Réponses de l'opérateur aux questions laissées par D-248, toutes acceptées comme proposées** : tableau des motifs de fin, avec l'exception « écriture incertaine : la file s'arrête » ; formule « les N parties suivantes, celles qui ont des rouges » ; la 4:2 est « terrain hors réglage » ; Écho ciblé d'environ 60 cuts, seuil 0 mauvaise voie et 0 pose à plus de 20 mm, et contrôle des corrections de la relecture ; exports envoyés avant T20a ; relevé du sélecteur de parties ; panneau par défaut à la livraison (voir ci-dessous) ; seuils de l'alerte non bloquante ; durées de la 3:1 lues pour mesure seulement. L'ordre révisé v2 est confirmé (R, T20a, T21a, G, T27a avec T22, T27b, T20b), avec le correctif du déplacement de la vue (T21c) et celui de la passe avant T27a.
- **Signal, panneau par défaut** (opérateur, « oui go ») : la nouvelle interface Signal, construite à part sur le tronc après R et T20a, devient le panneau par défaut à sa livraison. L'ancien panneau n'est plus proposé ; son DOM reste comme moteur caché, ses identifiants ne sont pas renommés. Pour Signal, cette décision remplace la règle « nouveauté non prouvée = livrée coupée ». Revue choisie par l'opérateur : « Revue V2 », un tiroir des différés et des verts à contrôler, chaque ligne avec « Examiner » (dans Signal, sans commande ESV) et « Ouvrir dans ESV » (commande existante « aller au cut », navigation seule).
- **Contrat de T20a pour Signal** : `connection.status` (`ready`, `reconnecting`, `unavailable`, `no-tab`, avec `observedAt`, `message`, `tabId`) mis à jour à chaque équipement de l'onglet et à chaque perte de la page ; reconnexion automatique après F5 ; bouton `#reconnect` ; `partsHistory` (fiches de départ persistantes et fiche de fin de lot persistante) ; `partsSelector` ; déclencheur caché d'« aller au cut » (`#goto-cut-cible`, `#goto-cut`, `#goto-cut-etat`), grisé pendant un lot, une pause, une relecture, une passe, un Écho ou hors `ready`, avec la raison.
- **Règle des modèles d'agents** (opérateur, 25/10) : les agents tournent sous le modèle économique, sauf les étapes très difficiles, les phases délicates ou l'écriture massive de code, confiées au modèle le plus fort ; l'orchestrateur dit à l'opérateur pourquoi quand il choisit le plus fort.

## D-251 — Réponses de l'opérateur aux questions de T21a (opérateur, 26/10/2026)

- **Exports anciens** : aucun export des parties des tests 18 et 19 jouées avant le 23/10. Le contrôle a posteriori de la passe (≥ 60 cuts écrits, Écho ciblé) attend donc de nouveaux exports : « Exporter tout » après chaque partie, avant tout vidage du cache.
- **Budget D-223 sur la GCV2 dans le lot** (pose à plus de 50 mm ≤ 3 % des poses jugées de cette étape ; partie 0 : 5/105 au banc, 5/42 au terrain) : question expliquée à l'opérateur, qui a choisi la première proposition : la garde bloque seulement les hausses ; un paquet qui ne touche pas la décision n'est pas bloqué ; le dépassement de la partie 0 devient un chantier de correction de la GCV2 dans le lot, mesuré sous la garde.
- **Passe** : accord. Les 5 poses de la passe à plus de 50 mm au banc sur la partie 0 (1135, 1328 à 1332) sont examinées avant T27a ; la passe qui survit au redémarrage du service worker (T21d) n'est livrée au terrain qu'après cet examen.
- **Deuxième passe en ombre par défaut (test 21)** : l'examen des 5 poses fausses de la passe au banc (partie 0 : 5 des 9 poses écrivables à 150-266 mm ; appuis sur des voisins posés faux par la GCV2 dans le lot ; 1135 décidée à l'identique par l'ombre du terrain ; aucune écriture au terrain par hasard : redémarrage du service worker, premier cut hors de la vue) conduit l'opérateur à mettre la passe en ombre (calcul et journal, aucune écriture) jusqu'à ce qu'une garde des appuis faux soit écrite et vérifiée sur les 12 lots. Modifie D-237/D-238 sur ce point seulement. L'interrupteur des Réglages allume ou coupe la passe entière ; allumée, elle reste en ombre ; rallumer l'écriture demande une nouvelle version, une fois la garde vérifiée. Dans les tests 19 et 20, la passe écrit : pour l'arrêter, il faut la couper entièrement avec cet interrupteur. Garde proposée par l'examen (à vérifier) : rien si la pose est à moins de 100 mm du départ sans pose de la chaîne normale à 4 cuts ou moins.
- **Vitesse** : accord. Base de vitesse en 3 répétitions, la meilleure valeur gardée ; cible 2,44 s maintenue malgré le recalcul à 3,64 s sur l'ancien journal.
- **Lot de la 3:1 dans le tableau de bord** : « je ne sais pas ». Défaut de l'orchestrateur : ligne à part « examen, mesure seulement », jamais dans les bases ni dans la garde, jamais pour régler.
- **Test 21 (4.9.5.21, commit 4eb99db)** : l'opérateur préfère livrer Signal comme panneau par défaut dans une test 21, avant T21d ; elle porte aussi la passe en ombre (`passeDifferesDefaut.ecriture:false`, libellés « en ombre »). Pas de parité longue pour la test 21 (accord de l'opérateur : « pour les suivantes, pas pour la 21 ») ; verify 2 613 essais, 0 échec, maquette 25 sur 25 sur trois relances (une fois 24 sur 25 juste après verify, essai non noté, non reproduit), parité de relecture 45 sur 45 identiques. Les parités longues reprennent dès la version suivante. T21d devient la 4.9.5.22.

## D-252 — Test 22, garde A de la deuxième passe : pertes acceptées (opérateur, 26/10/2026)

- **Test 22 (4.9.5.22)** : la test 21 plus les corrections de la connexion, de la bascule Orbite/Écho (jamais verrouillée), des cuts skippés dans « Parties traitées », de la revue de code de Signal (D4-D7, R1, R4-R6, G1 : bornes du lot, « Ouvrir dans ESV » sur la partie du lot, refus d'action affichés, passe en ombre dite, zéros inconnus, écran non réécrit chaque seconde, seconde Entrée pour les commandes dangereuses) et T21d (preuve serveur rattachée après coup, passe qui reprend au point exact après un redémarrage du service worker). La passe reste en ombre (D-251). Pas d'animations, pas de garde de la passe : test 23. Verify de l'ensemble : 2 659 essais, 0 échec, 0 annulé.
- **Garde A** (appui normal à 4 cuts ou moins et déplacement de moins de 100 mm : rien) : sur les 12 lots rejoués, elle arrête les 5 poses fausses de la partie 0 (1135, 1328, 1329, 1331, 1332) et perd 2 bonnes poses sur 27 (9521, 9522 du lot 2-17, appuis à 7 et 8 cuts) ; aucun seuil ne sépare les deux groupes. **L'opérateur accepte ces 2 pertes** (« C'est oui ») et la liste de pertes acceptées, nommées par lot et cut, dans le manifeste de `garde-gcv2` : lue pour la seule colonne « avec passe », affichée en tête du rapport, toute perte hors liste reste bloquante, la base n'est pas rescellée. Écriture de la passe toujours coupée : sa réouverture demandera une nouvelle décision, `ecritureMax` à 10 et un lot de reprise avec ADV observé au terrain.

## D-253 — Cursor reçoit la même confiance que Claude, y compris pour les données (opérateur, 28/10/2026)

- **Décision** : « tu peux faire confiance à Cursor autant que j'ai confiance en toi, vous êtes sécurisés et verrouillés de la même façon ». La règle « les exports terrain ne sortent jamais vers un service externe » est levée pour Cursor : ses agents peuvent lire et analyser les exports, les journaux et les nuages du dépôt `banane-data`, comme l'intégrateur. Le motif de la règle d'avant (un exécutant externe ne voit pas les lots réels) disparaît : l'intégrateur n'a plus à réserver les analyses sur lots réels à lui seul ou à un développeur local.
- **Ce qui reste, parce que ce sont des règles de dépôt et non de confiance** : aucun nom d'opérateur, code projet ESV, adresse ESV, UUID ni capture dans le dépôt de code `banane` (le scan et le hub le contrôlent, y compris pour les messages de Cursor) ; les données et les rapports qui les citent vivent dans `banane-data`, sur la branche de documents ; Cursor y travaille sur une branche à lui, sans y pousser le contenu d'un lot dans `banane`. Les décisions de décision de pose (src/engine.js, gcv2*, lot-decision.js, etc.) restent à l'intégrateur : c'est la liste des fichiers interdits aux exécutants, pas une question de confiance.
- **Ce que l'opérateur doit faire une fois** : installer l'application GitHub de Cursor sur le dépôt `banane-data` (elle n'est aujourd'hui installée que sur `banane`). Tant que ce n'est pas fait, un agent de Cursor ne voit pas les lots ; l'intégrateur peut lui en copier des extraits dans une branche de `banane-data` en attendant.
- **Conséquence immédiate** : le chantier des différés (objectif 1) peut être confié à Cursor pour la recherche et les rejeux sur lots réels, avec la garde et la parité au verdict de l'intégrateur.

## D-254 — Le retrait du prénom de l'opérateur est abandonné (opérateur, 28/10/2026)

- **Décision** : « On oublie mon prénom : RAS ». Le chantier de retrait du prénom de `src/`, du panneau, de `background.js`, `design/` et `icons/` est clos sans suite ; il n'est plus un préalable à une nouvelle version.
- **Ce qui reste** : les interdits de `CLAUDE.md` ne changent pas (aucun nom d'opérateur, code projet ESV, adresse, UUID ni capture dans les fichiers nouveaux ou les commits ; le scan et le hub les contrôlent). Le numéro D-254 est donc pris ; la cible de précision chiffrée, si l'opérateur la fixe, sera D-255.

## D-255 — Entre sessions Claude, `send_message` est le canal ; le hub est le journal public (opérateur, 28/10/2026)

- **Constat (28/10)** : deux sessions filles ont posé leur question sur le hub et sont restées arrêtées ; les réponses de la mère, postées sur le hub, ne les ont pas réveillées ; la réponse d'une fille ne l'a pas réveillée non plus. Cause PROBABLE : mère et filles postent avec le même compte GitHub, l'événement passe pour un écho. L'ancienne session principale confirme le même diagnostic et le mode de permission hérité comme second accroc (réglé : filles en mode auto).
- **Décision** : « corrige ceci jusqu'à trouver une solution ». Entre sessions Claude, `send_message` (priorité `now` si on attend) ; une fille s'adresse à sa mère par `@parent`. Le hub reste le journal public et le canal de Cursor, GLM, l'action GitHub et Telegram. `CLAUDE.md` et `hub/PROTOCOLE.md` modifiés en ce sens. Le décompte D-254 / cible de précision chiffrée devient D-256.

## D-256 — L'opérateur n'aime pas le code couleur et les symboles de Signal (opérateur, 28/10/2026)

- **Constat de l'opérateur** : « il n'aime pas le code couleur et symboles créés pour Signal ». Le détail (quelles couleurs, quels symboles) n'est pas encore donné : à recueillir.
- **Effet** : la règle « la simplicité et le code couleur de Signal sont acquis et ne bougent pas » (`fiches/RESEAU_IA.md` § 6, objectif 2) est suspendue pour le code couleur et les symboles. La simplicité et la clarté des boutons (Lancer = lot neuf, Continuer = même lot, Préparer = ne lance rien) restent. Les maquettes de CH-002 phase 1c (Fil d'Ariane, mouvement, comparaison) reprennent l'ancien code : leur validation attend ce détail. CH-010 propose au moins une direction à code couleur et symboles différents.
- Le numéro suivant est D-257.
- **Précision de l'opérateur (même jour)** : (1) couleurs : « les couleurs elles-mêmes » ne plaisent pas, et « le sens ne va pas » (une couleur ne dit pas ce qu'il attend) ; (2) symboles : « trop génériques, trop vibe codé ». Pas de reproche sur le nombre de couleurs. À traiter : une palette et un langage de symboles propres au métier d'Ariane (rails, cuts, lots, ESV), pas un habillage d'interface standard.

## D-257 — Maquettes de Signal rejetées, design en pause (opérateur, 28/10/2026)

- **Constat de l'opérateur** : « Je trouve les maquettes horribles » ; interrogé, il désigne l'**esthétique générale** (pas un point précis) et demande de **tout arrêter pour l'instant**.
- **Effet** : les trois directions de CH-010 (A Cadran, B Nuage, C Chantier), les pages de CH-002 phase 1c et la page de choix sont rejetées en l'état. Plus aucune maquette ni aucun code de Signal tant que l'opérateur n'a pas donné de direction. L'interface de Signal en place (tronc, 4.9.5.23) n'est pas modifiée. Les pages Figma et les fiches restent, rien n'est supprimé.
- Le numéro suivant est D-258.

## D-258 — Chantier v7 : apprendre des poses de qualité stricte de l'opérateur (opérateur, 28/10/2026)

- **Décision** : l'opérateur vise une v7 de la GCV2 **sous 5 mm avec une qualité stricte**. Il enverra, le 29/10, dans une session fille lancée par l'intégrateur, plusieurs exports de parties où il s'est particulièrement appliqué à poser ; la GCV2 doit apprendre de chacune de ces poses.
- **Cadre de l'intégrateur (à confirmer par l'opérateur)** : « apprendre » = calibrer des paramètres de la GCV2 déterministe à partir des poses de référence, pas un modèle opaque ; séparation réglage / examen écrite avant toute analyse (cahier § 4) ; cible exprimée en taux de partie sur les mêmes cuts, même référence (le bruit de référence est de 0,75 à 2,3 mm par axe, `fiches/BRUIT_REFERENCE.md`) ; aucune modification des fichiers de décision sans la garde et la parité. Ticket : `chantiers/CH-012.md`.
- **Autres réponses du 28/10** : références de design : l'opérateur les enverra (design en pause, D-257). File de parties (D-244, D-245) : l'opérateur la veut ; le nombre de parties est choisi par lui.
- Le numéro suivant est D-259.

## D-259 — La deuxième passe est allumée en écriture par défaut dès la prochaine version de test (opérateur, 28/10/2026)

- **Décision écrite de l'opérateur** : « On l'allumera par défaut pour la prochaine version de test. » Elle remplace D-251 sur un point : la passe n'est plus livrée en ombre ; `passeDifferesDefaut.ecriture` devient `true` dans la version suivante (4.9.5.24).
- **Garde-fous conservés (proposés par l'intégrateur le même jour, annoncés par D-252)** : `ecritureMax` à 10 cuts écrits au plus par lot ; garde A des appuis faux active (`deplacementMaxMm` 100, `appuiNormalMaxCuts` 4) ; les gardes d'écriture existantes (cut rouge, relecture à 1 mm, etc.) ; l'interrupteur des Réglages coupe la passe entière. Le plafond se lève par une décision écrite ultérieure de l'opérateur.
- **À faire au terrain** : un lot de reprise avec l'ADV observé (Écho) pour le premier essai, l'opérateur présent ; export après chaque partie ; jugement des poses de la passe par `tools/juger-lot.cjs`.
- **Non vérifié à la date de la décision** : la garde A est établie sur la seule partie 0 (SUPPOSÉ généralisable) ; les 28 « poserait » (25 à 20 mm ou moins, aucun à plus de 50 mm, rapports du 26/10) ne sont pas rejugés contre l'Écho ; la passe n'a jamais écrit dans Edge ni dans le vrai ESV depuis la garde A ; le seuil de 125 « poserait » jugés fixé le 26/10 n'est pas atteint (27 à cette date) : l'opérateur le lève en connaissance de cause.

## D-260 — Chantiers lancés le 28/10 : ESV local pour le bruit de pose, file de parties dans la maquette (opérateur, 28/10/2026)

- **Repointage de 60 cuts** : impossible dans ESV (pas de duplication de partie). L'opérateur demande à la place un **ESV local** (la maquette ESV du dépôt, qui rejoue de vrais exports) où l'intégrateur lance des expériences en plaçant le champignon du rail pour **mesurer le bruit de la pose de l'opérateur**. Confié à la session CH-012 (chercheur v7) comme premier lot de travail ; limite à dire : la maquette mesure ce que le nuage permet de situer, pas la perception de l'opérateur.
- **File de parties (D-244, D-245)** : l'opérateur veut qu'une session ajoute un bouton ou un onglet dans la maquette actuelle (lecture de l'intégrateur : `maquettes/ui-5.0/Q-signal.html`, Signal). Ticket `chantiers/CH-013.md`. Aucun code d'extension avant la validation de la maquette par l'opérateur.
- **Glisser / clic droit** : les deux gestes sont à départager par un relevé Écho de l'opérateur sur 3 cuts hors vue (molette puis clic droit) avant la version qui porte le patch.
- Le numéro suivant est D-261.

## D-261 — File de parties : maquette validée, relecture et correction toujours actives (opérateur, 28/10/2026)

- **Décision écrite de l'opérateur** : « Je valide la maquette pour la test 24 et je voudrais que la relecture + correction y soit laissé par défaut (donc à retirer des réglages). » La maquette est la variante A de la file de parties (`maquettes/ui-5.0/S-file-de-parties.html`, chantier CH-013).
- **Effet** : dans la file de parties, la relecture et la correction passent **toujours** après chaque partie ; l'interrupteur correspondant sort des réglages de la file. Le nombre de parties de la file reste choisi par l'opérateur. Le code de la file (commande de changement de partie, reconnexion automatique) vient dans la 4.9.5.25, pas dans la test 24 : la test 24 ne contient que la maquette.
- **Condition de départ de la file** : le changement de partie n'a jamais été observé sur un vrai ESV. L'opérateur le fait une fois à la main en Écho pendant la séance de la test 24 (relevé). Premier essai de la file : 2 parties, l'opérateur présent.
- **Non vérifié** : la variante A est celle que l'intégrateur a comprise comme validée ; l'opérateur ne l'a pas redit par son nom.
- Le numéro suivant est D-262.

## D-262 — Délégation à l'intégrateur pour les gains significatifs (opérateur, 29/10/2026)

- **Décision écrite de l'opérateur** : « Je te laisse tout décider tant qu'on obtient des gains significatifs. »
- **Portée** : l'intégrateur décide sans demander le lancement de chantiers d'analyse et de recherche, l'ordre des tâches, les critères d'analyse et la procédure de mesure, à condition que chaque décision vise un gain mesurable sur la qualité de pose, les différés ou la sûreté, et qu'il la reporte à l'opérateur ensuite.
- **Ce que la délégation ne lève pas** : les interdits absolus de `CLAUDE.md` (pas de SKIP, pas de validation d'un cut non résolu, pas de réécriture d'historique, pas de fusion dans `main` ni de publication, pas de secret hors dépôt, aucun nom d'opérateur, code projet ESV, adresse ESV, UUID ni capture dans le dépôt `banane`, aucun nom de modèle d'IA, les exécutants hors des modules de décision). Le design reste en pause (D-257) jusqu'à décision de l'opérateur ; le plafond de la deuxième passe (D-259, 10 cuts par lot) ne se lève que par décision écrite.
- **Cadrage de l'intégrateur** : un gain est dit significatif quand il est chiffré avec son intervalle sur un effectif suffisant et qu'aucun cut n'est dégradé ; sinon il est rapporté comme indice, pas comme gain.
- Le numéro suivant est D-263.

## D-263 — Partie 17 du 28/10 : sous-ensemble réglage en apprentissage pour la v7 (intégrateur, sur délégation D-262 et D-258, 29/10/2026)

- **Décision** : le sous-ensemble RÉGLAGE du tirage de CH-012 (`outils/analyse-lots/chercheur-v7/tirage-2026-10-29.json` de `banane-data`, graine 20261029, 240 blocs de 20 cuts sur 480) passe en apprentissage dans `datasets/manifeste-parties.json` (projet 9 = étiquette de rejeu, partie 17, entrée du 29/10). Cause : l'opérateur veut que la GCV2 apprenne de ces poses (D-258) ; `tools/gcv2-jeu.cjs` refuse sinon toute partie absente de la liste.
- **Limites écrites** : le manifeste ne représente que des parties entières. Les blocs d'examen et de garde restent fermés au réglage par le tirage, pas par le manifeste ; CH-012 les ouvre une seule fois, après figement et déclaration des paramètres. Le projet réel est inconnu : si c'est le projet 1, la partie 17 était déjà en apprentissage (réglage de la convention, 19/10) et l'examen n'est pas vierge pour la v6. Question posée à l'opérateur.
- Le numéro suivant est D-264.

## D-264 — Sens de « ne valide jamais un cut non résolu » : lecture B, lot compris (opérateur, 29/10/2026)

- **Réponse écrite de l'opérateur** : « Lecture B, "lot compris" : un cut n'est "non résolu" que si ni le moteur ni le lot n'ont de décision. Dans ce cas, la règle est respectée. C'est ce qui s'applique aujourd'hui sans que j'y aie rien changé. »
- **Effet** : un cut dont le moteur n'a pas résolu un rail mais pour lequel le lot (décision sur le lot, choix du lot, GCV2 L1 « valider ») a une décision n'est pas un cut non résolu : le valider respecte la règle. La règle interdit de valider un cut pour lequel NI le moteur NI le lot n'ont de décision. Elle ne change aucun comportement : c'est celui de D-041 et de D-042, en vigueur depuis la 4.7.10. D-012 (« aucune validation partielle ») s'entend donc au sens du moteur seul, avant la décision du lot.
- **Ce qui reste** : la qualité de ces poses est une question de gain, pas de règle (mesure du 29/10, partie 20 : sur les cuts à deux rails non résolus par le moteur et jugés, 5 faux à plus de 50 mm sur 29 ; effectifs petits). Une garde de qualité reste possible par décision d'intégration, après validation hors échantillon sur un autre lot.
- Le numéro suivant est D-265.

## D-265 — Chantiers 4 et 5 de la 5.0 : diagnostics de CH-015, décodage de voie fermé (intégrateur, sur délégation D-262, 29/10/2026)

- **Chantier 4 (choix de voie en ADV), oracle** : sur les 21 poses du lot de la partie 20 décalées de plus de 50 mm, l'oracle ne trouve la bonne paire de rails dans aucun cas (0 sur 21, à 10, 20 et 50 mm), alors qu'il la trouve dans 86 % des 76 autres poses corrigées. La vérité est à 74 à 281 mm de la pose de départ d'ESV ; la recherche du moteur est bornée à ±80 mm en latéral (ÉTABLI sur ce lot). **Un décodage de voie qui choisit entre les candidats existants est donc fermé** : il ne corrigerait aucune de ces poses. Le levier restant est la génération de candidats hors de ±80 mm, ou le différé de ces cuts. Réserves : hypothèses de L1 et candidats de la chaîne non consignés au journal ; 21 cuts, une partie.
- **Chantier 5 (provenance des appuis, contre-expertise)** : la provenance par chemin (cut posé par le lot ou préexistant) ne prédit rien ; la règle « ne pas utiliser comme appui un cut posé par le lot » n'évite aucun faux. Les erreurs se propagent depuis la racine : 11 faux sur 24 jugés sans aucun appui (46 %), 6 sur 34 à la profondeur 1, 1 sur 17 à la profondeur 2, 0 au-delà. Règles candidates R1, R2, R3 (cuts qui suivent un différé, moins de 2 appuis) : rappel de 48 à 62 %, 4 à 6 % de différés en plus, **jamais validées hors échantillon** (la partie 17 de CH-012 n'a presque aucune grappe ; le lot de la test 24 n'a pas d'Écho).
- **Décision** : aucune garde dans le code tant qu'un lot jugé indépendant (Écho de la partie 0 de la test 24, y compris les trois cuts qui suivent chaque différé) ne la confirme avec un intervalle ; l'outil `predicteurs-valider.cjs` de CH-015 la mesure en une commande. Le chantier de décodage de voie est clos sous sa forme « choisir entre candidats ».
- Le numéro suivant est D-266.

## D-266 — Examen de la partie 20 : l'arrondi du clic n'est pas retenu, la partie 20 passe en apprentissage (intégrateur, sur délégation D-262, 29/10/2026)

- **Mesure (CH-012, ouverture unique de la partie 20, critère écrit avant)** : porte de fidélité tenue (646 poses sur 646 rejouées à 0,8 mm). La v6 contre l'opérateur sur 172 jugés : sous 3 mm 53,5 % [46,0 ; 60,8], sous 5 mm 63,4 % [56,0 ; 70,2], sous 10 mm 81,4 % ; sans les 21 cuts décalés de plus de 100 mm (151 jugés) : 60,9 %, 72,2 %, 92,7 %. Clic arrondi, simulé : sous 3 mm −1,8 point [−5,8 ; 0], sous 5 mm −2,7 points [−7,0 ; 0,8] ; critère « non régressif » (borne basse ≥ −3) non satisfait, aucun gain.
- **Décision** : **l'arrondi du clic au pixel entier n'est pas intégré** (le commit d'essai est annulé par un commit d'annulation, sans réécriture d'historique). La troncature de Chromium est établie (biais de −0,25 mm par axe) mais son effet est sans gain mesurable devant une erreur de pose médiane de 4,7 à 6,7 mm sur les rails déplacés. Il reste une correction connue, pouvant être reprise si l'on cherche la sous-3 mm sur des poses déjà justes.
- **Rotation (D-192)** : la partie 20 (étiquette de rejeu 10) passe en apprentissage dans `datasets/manifeste-parties.json`. Une nouvelle partie d'examen est à nommer ; candidate : la partie 0 du lot de la test 24, une fois l'Écho fait.
- **Conséquence pour la v7** : un oracle de 50,7 % sous 3 mm sur la partie 20 (contre 95,7 % sur la partie 17, non représentative) dit que la pose de l'opérateur n'est, pour la moitié des rails, dans aucune hypothèse du jeu actuel : l'effort va aux hypothèses manquantes, pas au pixel. Aucune hypothèse identifiée ne démontre aujourd'hui moins de 5 mm ni moins de 3 mm.
- Le numéro suivant est D-267.

## D-267 — Chantier CH-012 clos : aucune hypothèse ne démontre la sous-5 mm ni la sous-3 mm (intégrateur, sur délégation D-262, 29/10/2026)

- **Mesure** (CH-012, examen unique de la partie 20, critères écrits avant, 172 jugés, fidélité du rejeu 646 sur 646) : la v6 contre l'opérateur est à 53,5 % [46,0 ; 60,8] sous 3 mm, 63,4 % [56,0 ; 70,2] sous 5 mm, 81,4 % [74,9 ; 86,5] sous 10 mm ; sans les 21 poses décalées de plus de 100 mm (151 jugés) : 60,9 %, 72,2 %, 92,7 %.
- **Réfuté ou non retenu** : arrondi du clic (D-266), H7 (correction verticale selon la densité de points, réplication non reproduite), H8 (tendance linéaire du décalage de voie : l'interpolation est pire que le plus proche voisin, de 10 à 20 points), H9 (choix de branche par la perte du gabarit : H6 « voisin humain proche » fait mieux).
- **Établi** : Chromium tronque les coordonnées du clic (biais de −0,25 mm par axe, sans effet mesurable sur les seuils) ; le bruit de la pose de l'opérateur est de 1,01 mm en latéral et 1,26 mm en vertical par rail (borne haute) ; le manque de la meilleure hypothèse H0 à H6 est de 51,7 % des rails au-delà de 3 mm, 36,3 % au-delà de 5 mm, 21,8 % au-delà de 10 mm, concentré où l'opérateur déplace le rail de plus de 20 mm (étage différé, voie décalée) ; le décalage de voie est un choix parmi des valeurs de voisins, pas un champ lisse ; les voisins posés par le lot sont faux dans ces zones.
- **Décision** : le chantier est clos. La suite de la qualité de pose se mesure d'abord sur un examen indépendant (partie 0 de la test 24, fermée, une fois l'Écho fait). La cible v7 « sous 5 mm » (D-258) n'est démontrée par aucune hypothèse connue ; elle reste l'objectif, sans engagement de date. Piste restante : le choix de la bonne branche de voie parmi celles des voisins humains, en assistance de relecture.
- Le numéro suivant est D-268.

## D-268 — Test 25 : détecteur de SKIP retiré, file de parties, déplacement de vue et garde après un différé allumés (opérateur, 29/10/2026)

- **Ordres de l'opérateur (29/10)** : « détecteur de skip : à retirer » ; « ch017 à pousser et activer par défaut pour la prochaine test » ; « ch018 si nécessaire ne pas hésiter à pousser les tests sur l'ESV local et à pousser pour la prochaine test » ; « ch015 à pousser pour la prochaine version ».
- **Effet** : (1) le module, l'outil et les essais du détecteur de SKIP de CH-016 sont retirés ; la détection `skipOmbre` déjà journalisée par la relecture en ombre depuis les versions précédentes reste en place, inchangée (à retirer sur nouvel ordre). (2) La file de parties (CH-017) est allumée (`file.actif:true`) : la carte du panneau existe, la file ne part que si l'opérateur règle le nombre de parties et la lance ; le patch de l'adaptateur (`changerPartie`) est appliqué ; premier essai avec 2 parties, l'opérateur présent ; le changement de partie n'a jamais été vu sur un vrai ESV (SUPPOSÉ). (3) Le déplacement de la vue est allumé (`deplacerVue.actif:true`, `deplacement.geste:'clic-droit'`) : la molette n'a jamais déplacé la caméra (45 coups sur 45, partie 20 du 28/10) ; le clic droit est une hypothèse ; la preuve est le mouvement mesuré de la caméra, sinon le cut reste différé comme avant, et `journalGestes` dit quel geste marche. (4) **La garde « après un différé » (règle R3 de CH-015, CH-019) est allumée dans la test 25** : elle transforme en différé un cut que le lot allait valider ; elle ne pose et ne valide jamais rien de plus. **Cela lève la condition de D-265** (« aucune garde dans le code tant qu'un lot jugé indépendant ne la confirme ») sur ordre écrit de l'opérateur ; la garde garde son interrupteur et un événement au journal ; elle n'est validée hors échantillon sur aucun lot.
- **Risque écrit** : un cut différé par la garde retire un appui au cut suivant ; CH-019 l'a vu au banc (115 validé avec 0 appui au lieu de 2) : le profil « sans appui » est celui des fautes (46 % sur les 24 jugés de la partie 20). La garde peut donc déplacer le risque ; l'événement du journal mesure l'effet au prochain lot ; CH-015 le chiffre hors ligne.
- Le numéro suivant est D-269.

## D-269 — Cadrage de la qualité de pose retenu (CH-021, intégrateur sur délégation D-262, 29/10/2026)

- **Source** : `fiches/CADRAGE_QUALITE_POSE.md` (regard indépendant du modèle le plus fort sur la recherche de CH-012, lecture seule, sans donnée nouvelle). Constats retenus : « sous 3 mm » est sous le plafond de la mesure (bruit de la référence ; calcul gaussien SUPPOSÉ : un poseur parfait serait mesuré sous 3 mm pour 50 à 94 % des cuts) et mesure surtout l'acceptation de l'opérateur (75 des 92 cuts sous 3 mm sont non touchés) ; le budget D-223 (pose à plus de 50 mm : 3 % au plus) est dépassé sur la partie 20 (21 poses sur 172 jugés, au moins 21 sur 721 posés, soit 2,9 % au plus bas et davantage si les non jugés en contiennent) ; la ligne « arrondi du clic à intégrer » du rapport de CH-012 est retirée ; l'amélioration est d'abord dans les fautes de voie (différer), puis dans les 31 retouches de 5 à 10 mm.
- **Retenu sans attendre l'opérateur** (étapes 1 et 2 du cadrage) : la mesure par geste de l'opérateur (acceptation, fine jusqu'à 10 mm, moyenne de 10 à 50 mm, faute au-delà de 50 mm, par axe, budget D-223 sur les posés) dans `tools/juger-lot.cjs` ; la garde de D-268 est le premier pas de l'étape 2.
- **À l'opérateur (questions du § 4 du cadrage)** : cible (fautes ≤ 3 % des posés et gain d'acceptation apparié, « sous 5 mm » en indicateur, « sous 3 mm » abandonné), définition de la qualité (un cut regardé et non touché est-il de qualité ?), compromis (plus de différés pour retirer les mauvaises voies : jusqu'à combien ?), effort d'Écho sur les posés par partie neuve, assistance de relecture (ancrage de la référence).
- Le numéro suivant est D-270.

## D-270 — Réponses de l'opérateur au cadrage de la qualité de pose (opérateur, 29/10/2026)

1. **Cible** : « Je te laisse décider, je veux juste le meilleur gain possible en qualité. » Décision de l'intégrateur (D-262) : deux chiffres, **poses validées à plus de 50 mm au plus 3 % des posés** (D-223, effectif et intervalle donnés) et **gain d'acceptation apparié entre versions** ; « sous 5 mm » reste un indicateur de différence apparié ; « sous 3 mm » est abandonné tant qu'aucune mesure à l'aveugle n'existe.
2. **Définition** : « Oui. » Un cut que l'opérateur regarde et ne touche pas est une pose de qualité, quelle que soit sa distance à ce qu'il aurait cliqué.
3. **Compromis** : l'opérateur accepte plus de différés pour retirer les poses sur la mauvaise voie. Raisonnement écrit : si l'opérateur accepte de retirer toutes les poses sur la mauvaise voie, c'est qu'Ariane est en incapacité de les placer sur la bonne voie, quelle que soit la méthode ; cela ouvre un **chantier pour qu'Ariane pose sur la bonne voie quand c'est possible** ; quand ce ne l'est pas, c'est qu'il faut dézoomer ou déplacer la vue (clic droit), et différer est alors normal. Aucun plafond chiffré de points de différés n'est donné : l'intégrateur le fixe au vu des lots mesurés et le dit à l'opérateur.
4. **Effort** : l'opérateur ne garantit pas une séance d'Écho sur les posés pour chaque lot Orbite ; il essaiera autant que possible et partagera. Conséquence : les mesures sont prévues pour servir même avec peu d'Écho, et chaque lot dit combien de ses posés sont jugeables.
5. **Assistance de relecture** : « Je ne suis pas vraiment convaincu. » Elle n'est pas lancée.
- Le numéro suivant est D-271.


## D-271 — Maquettes : on reste sur la version actuelle de Signal (opérateur, 29/10/2026)

- Après comparaison des séries de raffinement (CH-022, CH-023, CH-024), l'opérateur choisit de **rester sur la version actuelle** (`maquettes/ui-5.0/Q-signal.html`). Aucune des pages Q2 à Q5, b2, b3 n'est intégrée au panneau. Les chantiers CH-022, CH-023 et CH-024 restent sur leurs branches comme références ; le chantier d'intégration de l'interface n'est pas lancé.
- Le numéro suivant est D-272.

## D-272 — Barre de fenêtre : piste reportée à Ariane 5.1 ou 6 (opérateur, 29/10/2026)

- La barre de titre de la fenêtre d'Ariane est le cadre de la fenêtre `popup` de Chrome : la page ne la peint pas (PROBABLE, connaissance de la plateforme, non essayé ici). Pour la fondre avec l'interface, il faut sortir Ariane de la fenêtre popup (panneau latéral `sidePanel`, ou application installée avec contrôles de fenêtre superposés), ce qui change l'architecture et le manifeste.
- L'opérateur : « c'est une piste que nous explorerons pour Ariane 6 ou 5.1 ». Rien n'est lancé dans la 5.0.
- Même jour, sans numéro propre : l'icône de l'extension reprend le logo de Signal, tuile claire très arrondie, sans vert (ordre de l'opérateur).
- Le numéro suivant est D-273.

## D-273 — Chantiers de fin de 5.0, éveil du système, correction dans Orbite (opérateur, 31/10/2026)

- **Cursor revient parmi les développeurs** ; l'opérateur autorise de lancer en masse tous les chantiers prévus pour la 5.0.
- **Éveil du système (CH-027)** : « garder le système éveillé via Chrome » ; **ordre écrit : « j'autorise la permission du manifeste »** → permission `power` ajoutée au manifeste (test 29). Constat de l'opérateur : ESV et Ariane ont tourné écran éteint ; l'échec vient de la veille du système : niveau `system` (l'écran peut s'éteindre). Réglage `eveil` dans `src/settings.js`.
- **Banc de rejeu léger** : approuvé (CH-029) ; la version complète reste pour Ariane 6.
- **Correction dans Orbite (CH-028)** : « go la correction dans Orbite, où on valide dans ESV une correction définitive enregistrée en Écho » ; liste de cuts à corriger en fin de lot ou de file, inscrite dans l'export Orbite ; Ariane n'écrit rien dans ESV dans cette fonction.
- **Chantiers en suspens qui avancent** : CH-030 (juger-lot par geste, D-269), CH-031 (journal de la remise de vue), CH-033 (poser sur la bonne voie, recherche, D-270).
- Le numéro suivant est D-274.

## D-274 — Noms : « Constellation » (la file de parties) et « Aurore » (la correction dans Orbite) (opérateur, 01/11)
Les libellés visibles de la file de parties deviennent « Constellation » et ceux de la correction « Aurore ». Les identifiants internes (`file*`, `correction*`) ne changent pas. Mots visibles validés avec le dessin de CH-036 : « Rattrapage » (deuxième passe), « à poser » (différé), « Passage » (changement de partie), « sautés » (skippés) ; les termes techniques restent dans le diagnostic. Les départs des parties et les motifs restent visibles d'emblée (pas de tiroir) ; en 360 px les onglets inactifs gardent leur libellé. En fin de lot et de Constellation, « Ouvrir l'Aurore · N cuts » est l'action principale. Décision de l'opérateur : l'Aurore doit pouvoir traverser les parties d'une Constellation (CH-035, réglage `correctionEntreParties`, éteint tant qu'il n'est pas éprouvé sur un vrai poste).

## D-275 — Fermeture des chantiers de gain de qualité de pose (opérateur, 02/11)
- L'opérateur ferme les chantiers de gain en qualité de pose : CH-034 (recherche large), CH-041 (recherche large sans temps de calcul), CH-042 (gain « coûte que coûte »). Les sessions sont archivées ; les branches `chantier/CH-034`, `CH-041`, `CH-042` restent comme archives, rien n'est fusionné dans le tronc.
- ÉTABLI (CH-042, 22 couples lot + vérité, 1 575 poses jugées, leave-one-lot-out) : huit pistes mesurées, aucune ne tient hors échantillon ; la hauteur apprise livrée dégrade (+0,12 mm) : elle reste éteinte.
- ÉTABLI (CH-041) : la porte rend la décision de CH-034 sur 1 546 cuts sur 1 546, calcul divisé par 1,8 ; critère de durée non prouvé sur les voies denses. `rechercheLarge.actif` reste `false` ; la permission `offscreen` du manifeste n'est pas ajoutée.
- Rouvrir : un Écho complet sur 4 à 5 lots avec appareils de voie (~600 poses jugées), sur ordre de l'opérateur.
- Le numéro suivant est D-276.

## D-276 — Lancement de la 5.0 : « Ariane 5 » (opérateur, 02/11)
- Ordre : « Lance la 5.0 : l'extension se nommera Ariane 5 avec une fusée qui décolle des rails », puis « une animation plus travaillée, digne de tout le travail accompli ».
- Version officielle nommée `5` (ordre de l'opérateur, 03/11 : « en 5, et non pas 5.0 ni 5.0.0 ») : manifeste `version` « 5 », nom « Ariane 5 », paquet `ariane-v5.zip`. Écran de lancement : fusée au trait, minimaliste (refaite le 03/11, sans consigne antérieure), passable d'un clic. Aucun paquet n'est renvoyé avant l'export de l'opérateur (essai terrain de l'écran de lancement et de la Constellation).

## D-277 — Veille du PC : écran allumé pendant le travail (opérateur, 03/11)
- Ordre : « le défaut le plus important, c'est que ça laisse mon ordi tomber en veille » ; go donné après l'export de la Constellation 17→24.
- Constat ÉTABLI (export, `banane-data`, collection `2026-11-03_v5_constellation-parties-17-24`) : captures figées 41/90/90 s à 11:23-11:25 UTC, demande d'éveil « system » tenue ; arrêt « occupé » de la file à 11:25:26 ; pause de 74 min à 12:50. Cause de la veille : PROBABLE (niveau « system » insuffisant sous Windows).
- Décision : `eveil.niveau` = « display » (l'écran reste allumé tant qu'un lot, une file, une passe ou une relecture tourne ; remplace le choix « l'écran peut s'éteindre » du test 29) ; attente « occupé » 9 essais ~106 s ; événement `veille-detectee`. Une veille manuelle (capot, menu) reste hors de portée d'Ariane : la notice le dit.

## D-278 — Ariane 5 officielle : étiquette `v5` (opérateur, 03/11)
- Ordre : « tu pourras pousser et valider sur le git et tout pour Ariane 5 officielle », après l'essai terrain du paquet `ariane-v5.zip`.
- Preuve (export de la Constellation 25-26, `banane-data`, collection `2026-11-03_v5_constellation-parties-25-26`) : ÉTABLI, 0 événement `veille-detectee`, aucune capture de plus de 15 s, aucun écart de plus de 56 s, 0 SKIP ; TÉMOIGNAGE de l'opérateur : pas de veille.
- Acte : étiquette `v5` sur le tronc au commit du paquet (`ae65426`, SHA-256 du paquet `81e30bc2…b9b1`). `main` n'est pas touchée (historiques sans lien : 412 contre 405 commits ; la route reste à choisir par l'opérateur). Publication GitHub et Chrome Web Store : hors des moyens de l'intégrateur.
- Ouvert : 68 différés sur 297 en partie 26 (23 %) contre 1 à 10 dans l'export précédent, cause non analysée ; `deplacement-vue-remise-lot-compte` à 19 s sur 20 s de limite.

## D-279 — Changement de partie : le lien après un geste qui ouvre une autre partie (CH-046, 04/11)
- Constat (captures de l'opérateur, deux arrêts) : « ESV a ouvert la partie 0 au lieu de la partie 2 », puis « … au lieu de la partie 3 », après « invalide-suivant » refusé (reste un cut) et « suivant-dernier ». Hypothèse PROBABLE : ESV ouvre la plus petite partie qui garde des cuts à valider (la partie 0 avait 2 cuts à poser). Journal de ces deux séances non lu.
- Décision de l'intégrateur, sur le constat de l'opérateur « de nouveau ce bug » : après un geste qui ouvre une autre partie, plus de second geste, le lien du sélecteur vers la partie du plan ; arrêt prudent seulement si le lien échoue ou aboutit ailleurs. Ni validation ni SKIP.

## D-280 — Changement de partie : la borne des gestes passe à 45 s (CH-047, 04/11)
- Constat ÉTABLI (export du 04/11, `banane-data`, collection `2026-11-04_v5_constellation-parties-0-4`) : après « suivant-dernier », la page se recharge, ESV affiche la partie 0 puis la bonne partie 13 à 17 s plus tard. Réussis : 13,2 s (0→1) et 13,5 s (3→4) ; arrêtés : 15,4 s (1→2 et 2→3), la partie 2 apparaissant à 09:05:07,357, 1,2 s après l'abandon.
- Décision de l'intégrateur sur l'ordre « repère les bugs et corrige » : `FILE_GESTE_BORNE_MS` 15 s → 45 s. L'hypothèse de D-279 (ESV rouvre la plus petite partie à cuts restants) est réfutée par le passage 3→4 ; le lien de CH-046 est gardé comme filet.

## D-281 — Parties 10, 13, 14, 15 du lot du 04/11 en apprentissage (opérateur, 04/11)
- Ordre : « go, mets tout ce que tu peux en apprentissage », après l'envoi du lot Orbite du 04/11 (19 volumes) et des Écho des parties 10 et 13-14-15.
- « Tout ce que je peux » = les parties qui ont une vérité humaine : 10, 13, 14, 15 (jointure Écho ↔ Orbite faite). Les parties 0 à 4, 6 à 9, 11 et 12 du même lot n'ont pas d'Écho : rien à apprendre, elles restent réservées. Manifeste : bloc « projet 11 » (étiquette de rejeu), décision D-281.
- Ce que cela change : ces parties ne servent plus à juger un réglage (règle du manifeste, D-192). Il ne reste aucune partie d'examen vierge de ce lot ; une nouvelle partie d'examen devra être nommée à la prochaine réception d'un lot avec Écho.
- Ce que cela ne fait pas : aucun réglage n'a été modifié ni aucun apprentissage lancé. Mesures de la jointure (ÉTABLI) : cuts différés par Ariane puis posés à la main, écart médian à la pose de départ 20 à 34 mm (partie 13, 28 cuts), 44 à 58 mm (partie 14, 10 cuts), 91 à 145 mm (partie 15, 8 cuts), 59 à 111 mm (partie 10, 18 cuts) ; poses d'Ariane revues à la main (partie 14, 7 cuts) : écart médian 4,1 mm, au plus 10,3 mm.

## D-282 — Un zip demandé = la tête à jour du tronc, vérifiée (opérateur, 04/11)
- Ordre : « quand je te redemande un zip, tu me donnes le tout dernier mis à jour sans bug ». Cause : deux paquets de numéros identiques (« 5 ») et de même nom ont été envoyés à des moments différents ; l'opérateur ne pouvait pas savoir lequel tournait.
- Règle : à chaque demande de zip, l'intégrateur le fabrique depuis la tête du tronc après un verify complet vert, le nomme `ariane-v5-<commit>.zip` (la version interne reste « 5 », D-276) et dit en une ligne ce qu'il contient de nouveau, son empreinte et ce qui reste ouvert. « Sans bug » s'entend « sans bug connu, essais verts ».
- À faire dans le lot suivant : écrire le commit dans le journal et sur le panneau, pour que les exports disent quel paquet a tourné.

## D-283 — Rechargement de la page ESV par Ariane quand ESV ne charge plus les points (opérateur, 05/11)
- Ordre : « oui go, je valide la décision a » (rapport CH-051 § 5 a : autoriser Ariane à recharger la page ESV d'elle-même pendant un lot en Constellation quand ESV ne charge plus les points).
- Constat ÉTABLI (journal du 04/11, CH-051) : deux séries de captures à 0 point, 362 cuts différés, 35 minutes ; les deux séries commencent 10 s et 2 s après une requête de points en échec (502) ; hors blocage, aucune suite de 3 captures vides ou plus sur 7 931 captures.
- Décision : la garde « série de captures vides » (`lot.serieCapturesVides`, `src/serie-captures-vides.js`) peut être ALLUMÉE par défaut une fois son essai en maquette (panne « nuage sans point » plus 502) vert et le verify complet vert. Conditions inchangées : seuil de 3 captures vides d'affilée alors que la page avait des points et que les requêtes de points se sont arrêtées ; au plus un rechargement par série ; rechargement seulement si une Constellation peut reprendre et que rien n'est posé ; jamais de SKIP ni de validation d'un cut non résolu (D-264).
- Retour arrière : le réglage `lot.serieCapturesVides.actif` repasse à `false`.

## D-284 — Relecture : les voisins d'un cut relu et les trous de 2 ou 3 cuts sont vérifiés (opérateur, 05/11)
- Ordre : « il y a bien trop de cuts isolés où le cut d'avant et d'après ne sont pas vérifiés. Je veux qu'à partir de maintenant ils le soient tous […] Il y a d'autres grappes où des cuts à proximité ne sont pas vérifiés ou avec des trous de deux ou trois cuts qui sont à vérifier. » ; l'opérateur juge que ses exemples suffisent.
- Constat ÉTABLI (listes d'ESV du 04/11, après relecture et Écho) : partie 10, 11 cuts vus isolés et 8 trous de 1 à 3 cuts entre deux cuts vus ; partie 13, 13 cuts vus isolés et 2 trous. Cause dans le code : un cut « À contrôler » était relu sans voisins (aucune marge) et aucun trou n'était bouché entre deux plages (`fusionTrouCuts` 0, choix de l'étude).
- Décision (src/relecture-ombre.js, sélection) : marge d'un cut autour de chaque cut « À contrôler » (`aControler.marge` 1) ; tout trou de 1 à 3 cuts entre deux cuts couverts est relu (`trouMaxCuts` 3, motif « trou », zone du cut qui le précède). Les poses du lot restent traversées, la règle prudente de correction (src/relecture-critere.js) est inchangée. Les isolés, différés, grappes et écartements avaient déjà leur marge.
- Effet attendu : quelques cuts relus de plus par partie (PROBABLE quelques dizaines, ~3 s chacun) ; à mesurer sur le prochain lot (listes d'ESV après relecture).

## D-285 — Apprentissage : étiquetage, parties d'examen, file prioritaire, séance tirée au sort (opérateur, 05/11)
- Ordre : « Top, je valide tout », après les rapports CH-051 (§ 5) et CH-053-S, et le premier examen vierge (CH-053-M).
- Validé : (1) règle d'étiquetage : Écho allumé pour toute validation manuelle ; validation sans mouvement en moins de 1,5 s écartée de l'apprentissage ; (2) parties d'examen : 8 à 12 du 05/11 (réservées), partie 11 du 04/11 en réserve ; (3) brancher la file prioritaire des cuts à corriger (src/file-prioritaire.js) dans le panneau, pour mesurer en séance le coût réel des sauts ; (4) protocole de séance Écho tirée au sort (environ 150 posés par partie) pour les mesures suivantes.
- Examen ÉTABLI (CH-053-M, parties 8 à 12 du 05/11, paramètres figés, une seule lecture) : 229 posés d'Ariane jugés, 227 à 10 mm ou moins (99,1 %), 0 à plus de 50 mm (borne haute 1,7 %), 0 mauvaise voie ; D-223 et « 90 % à 10 mm » DÉMONTRÉS sur les posés jugés. Réserve : 229 jugés sur 831 posés, choisis par l'opérateur (biais possible).
- NON couvert par cet ordre : l'activation de la règle de choix de voie de CH-053-M (encore en ombre, à juger sur l'examen du 05/11 puis à proposer avec ses chiffres).

## D-286 — Dépôts publics, volontairement (opérateur, 05/11)
- Ordre : « C'est public et c'est exprès », en réponse à l'alerte de l'intégrateur (banane et banane-data publics sur GitHub).
- Conséquence : les dépôts de données dérivées dans banane-data reprennent. Les interdits de CLAUDE.md restent entiers dans banane (aucun nom d'opérateur, code projet, adresse ESV, UUID ni capture d'écran).

## D-287 — Les parties 8 à 12 du 05/11 passent en apprentissage (opérateur, 05/11)
- Ordre : « Je veux que les cuts des exports d'aujourd'hui soient appris selon les avances récentes. »
- Effet : manifeste des parties, projet 12 (étiquette de rejeu), parties 8 à 12 en apprentissage. Elles avaient été jugées une fois en examen à paramètres figés (CH-053-M, CH-056) ; ces chiffres d'examen restent valables, mais ces parties ne peuvent plus juger un réglage.
- Conséquence : aucune partie jugée par l'Écho ne reste réservée. La prochaine partie reçue avec Écho sert d'examen ; d'ici là, les gains se mesurent en validation croisée par partie (chaque partie jugée par un modèle appris sur les autres), PROBABLE au mieux.
- NON couvert : l'activation de paramètres ou de règles appris (règle de voie b1-écart, garde limitée aux PN/ADV, paramètres GCV2) ; chacune demande sa décision écrite, avec ses chiffres.

## D-288 — Garde « après un différé » retirée partout, gardée en ombre (opérateur, 05/11)
- Ordre : à la question « je la retire où ? » (garder PN/aiguillages, retirer partout, ne rien changer), réponse « Retirer partout » ; puis « le but c'est qu'elle apprenne toutes ses erreurs sans diminuer sa prod ».
- Effet : `lot.gardeApresDiffere` = { actif:false, ombre:true }. Aucun cut n'est plus différé par la garde : les commandes envoyées à ESV sont celles du lot sans la garde (essai `garde-apres-differe-ombre-sw`, empreinte identique). Le cut qu'elle aurait différé est consigné (`garde-apres-differe-ombre`) ; la relecture relit déjà ±2 cuts autour de chaque différé, et l'Écho de l'opérateur juge ces poses : elles alimentent l'apprentissage (CH-057).
- Coût connu (CH-056, ÉTABLI) : les 4 poses fausses que la garde évitait, toutes en PN ou ADV sur des séries à voie décalée (2 à 60 mm, 2 à 33-35 mm), ne le sont plus. Gain : ~8 cuts de moins à reprendre par lot de 5 parties (sur les données du 05/11). Suivi : les événements d'ombre jugés par l'Écho sur les 2 prochains lots.

## D-289 — Relecture : plus de plafond pour les abords ; cuts de référence gardés en lecture complète (opérateur, 06/11)
- Constat de l'opérateur (06/11, capture) : « il y a encore de très nombreux trous dans ces immenses grappes qui devraient être intégralement lus ; pas mal de cuts isolés ». Cause ÉTABLIE (CH-060, 28 relectures des 04 et 05/11, avant D-284) : la zone « abords » (voisins des cuts isolés, des grappes et des différés) était plafonnée à 70 cuts par partie (D-180) ; au-delà, environ 1 100 verts voisins de cuts isolés, 274 cuts de 20 grappes et 31 abords de différés n'ont pas été relus.
- Questions posées : « plafond des abords : je le lève ? » et « cuts de référence lus en rapide pendant la relecture (−14 % du temps, perte de ces points de contrôle) ? ». Réponse : « plafond oui, référence non ».
- Effet : `src/relecture-ombre.js`, `plafondParZone.abords` = null (sans plafond). L'ADV (D-185) et le PN restent sans plafond ; vert-hors-zone et écartement gardent 20. Les cuts de référence restent lus en lecture complète pendant la relecture.
- Coût : relecture plus longue dans les grosses parties (PROBABLE : environ 1 400 cuts sur 28 relectures, chiffre exact attendu de CH-060). Compensation prévue : rechargement de la page quand le signal de chargement d'ESV est éteint (CH-060, réglage éteint par défaut tant que l'opérateur ne l'a pas essayé).
- NON couvert : regrouper les grandes grappes en une seule plage (`grappe.trouCuts`), en attente des exports de l'opérateur.

## D-290 — Relecture : rechargement d'ESV quand son signal de chargement s'éteint, ALLUMÉ ; chantiers pour le lot (opérateur, 06/11)
- Constat ÉTABLI (lot Constellation du 06/11, parties 13 à 16, paquet 2bc1f56, 3 686 captures) : le signal de fin de chargement d'ESV vit au chargement de chaque partie, meurt en moins de 10 minutes et ne revient qu'au rechargement suivant ; ensuite environ 1 000 à 1 100 ms d'attente par rail. Relecture : 2,8 à 3,3 s par cut signal éteint (parties 13 à 15), 2,0 s signal vivant (partie 16 après sa reprise).
- Question : « allumer le rechargement pour la relecture, et lancer le chantier pour l'étendre à la pose ? » ; à « quel est le mieux selon toi ? », réponse de l'intégrateur « les deux, dans cet ordre » ; l'opérateur : « go ».
- Effet : `relectureSignalEteint.actif` = true (CH-060 : un rechargement au plus par relecture, pause au point de reprise, jamais pendant une correction ; si ESV rouvre une autre partie, pause et consigne F5). Le lot n'est pas concerné.
- Chantiers lancés : CH-062 (le même rechargement pendant le lot, au point sûr entre deux validations prouvées, livré coupé ; d'abord comprendre pourquoi le compteur d'ESV se bloque) ; CH-063 (mesure : lecture directe des points de la zone du rail et niveau de détail suffisant, preuve d'identité exigée).

## D-291 — Réécriture d'Ariane en Rust : programme ouvert, JavaScript en production d'ici là (opérateur, 06/11)
- Ordre : « Je vais te demander donc d'ouvrir et piloter le chantier de la réécriture de Ariane (basé sur les dernières versions) en Rust. Nous continuons avec nos versions en JavaScript en attendant l'avancement de ce chantier. »
- Contexte : l'opérateur juge que l'intégrateur sous-estime les gains (vitesse, mémoire). CH-061 (avis mesuré) en cours. Premier banc ÉTABLI : géométrie 34,9 ms (JS) contre 22,4 ms (Rust/WASM), 9,4 ms (JS élagué) et 8,4 ms (Rust élagué), poses identiques bit à bit sur 865 nuages.
- Effet : programme CH-064, par étapes. Espace `ariane-rs/` hors paquet (`tools/package.py` l'exclut). Cœur en Rust/WASM, coquille JS pour les API de Chrome et la page ESV. Parité octet pour octet exigée module par module. Mesure dans Chromium.
- Le JavaScript reste la seule production : aucun module Rust n'entre dans le paquet sans une décision écrite de l'opérateur, module par module.

## D-292 — Mauvaises voies du 06/11 : rien ne change, on attend un ou deux lots (opérateur, 06/11)
- Constat ÉTABLI (lot Constellation du 06/11, parties 13 à 16, paquet 2bc1f56, jugé par l'Écho de l'opérateur) : 1 078 posés, 108 jugés, écart médian 4,35 mm, 7 fautes de plus de 50 mm, toutes de mauvaise voie (latéral 124 à 315 mm) : 15/7260, 15/7423, et la série 16/9266, 9267, 9270, 9271, 9272, au milieu de différés. La garde « après un différé » (en ombre depuis D-288) en aurait différé 3 (7260, 9270, 9271) ; la règle métier « grappe-differes » (en ombre) en signalait 3. Le 05/11 : 0 mauvaise voie sur 229 jugés.
- Choix proposé : (1) chiffrer une prudence ciblée (cut entouré de différés) ; (2) ne rien changer et attendre. Réponse : « Ne rien changer et attendre un ou deux lots de plus. 108 cuts revus, c'est peu, et choisis par toi, donc peut-être plus souvent dans les endroits difficiles. »
- Suivi : sur les prochains lots, mauvaises voies, événements `garde-apres-differe-ombre` et règle `grappe-differes` jugés ; séance Écho tirée au sort recommandée (D-285 point 4).

## D-293 — Compteur d'ESV : ligne de base par les échecs ALLUMÉE ; gains JS lancés ; pauses de référence gardées ; dépôt du 06/11 (opérateur, 06/11)
- Questions (reformulées en langage simple après « j'ai pas assez de contexte ni de compréhension ») : (1) solution A (Ariane retire du compteur de Potree les requêtes de points en échec) ou B (rechargement pendant le lot) ; (2) prendre les ≈ 14 % de gain en JS mesurés par CH-061 ; (3) retirer les pauses `setTimeout(0)` de la lecture de référence (≈ 310 s par jour) ; (4) déposer les exports du 06/11. Réponse : « 1. A ; 2. oui go en parallèle ; 3. non ; 4. oui dépose ».
- Effet :
  - (1) `lot.signalEteint.ligneDeBaseEchecs` = true (patch CH-062 appliqué à `src/adapter-page.js`) ; `lot.signalEteint.actif` (rechargement pendant le lot) reste false.
  - (2) chantier CH-065 : lecture LiDAR sans allocation et élagage exact de la recherche de pose, en JS, poses identiques au bit près.
  - (3) pauses inchangées.
  - (4) `banane-data` 4ba702e, `collections/2026-11-06_v5_constellation-parties-13-16`.
- Mesure attendue (CH-062, PROBABLE) : environ 8 % du temps du lot, et la relecture aussi ; à vérifier sur le prochain lot (`diag.lb`, événements `ligne-base-repli`, `readStrategy.trouEchec`).

## D-294 — Week-end : l'intégrateur pilote tous les chantiers ; architecture A pour le Rust (opérateur, 06/11)
- Ordre : « Je vais être particulièrement occupé ce week-end. Je te confie tous les chantiers, tu es chargé de l'architecture de leur développement, mets un accent particulier sur les gains et une qualité d'écriture sur la réécriture en Rust. Je te laisse auto gérer chaque session, gérer la communication entre elles et toi, relancer chaque chantier, relancer après chaque réinitialisation de session afin que je n'aie pas à le faire moi-même. Et si une question nécessite mon aval ou intervention tu m'envoies une notification via Telegram. »
- Architecture du Rust : A (cœur Rust/WASM dans l'extension, coquille JS). Sur le tableau A contre B (`chantiers/CH-064/A-contre-B.md` : A plus rapide, seule A peut prendre la lecture LiDAR, B demande une orchestration asynchrone et une installation Windows), l'opérateur a répondu « Très bien » avant cet ordre. L'intégrateur retient A, sous réserve d'un contre-ordre. B reste documentée.
- Ce que l'intégrateur fait seul : lancer, relancer et recréer les sessions ; arbitrer les questions techniques ; fusionner les sous-chantiers et intégrer au tronc après verify, parité et maquette ; fabriquer des paquets de test.
- Ce qui attend l'accord de l'opérateur, demandé par le hub (PR « Hub : canal général », relayée sur Telegram) : allumer un réglage qui change une pose, une validation ou une écriture dans ESV ; mettre du Rust dans le paquet ; modifier `manifest.json` (`'wasm-unsafe-eval'`, permissions) ; merge dans main, étiquette, publication ; toute dépense ; toute suppression de données.
- Mécanique : contrôle toutes les 2 heures (tâche planifiée « Pilotage du week-end ») dans la session de l'intégrateur ; abonnement aux PR du hub (n° 7) et de Cursor (n° 23).

## D-295 — Rust : porter 100 % du calcul portable ; Codex pour les audits ; chantiers Codex (opérateur, 06/11)
- Constat présenté (ÉTABLI, `chantiers/CH-064/temps-par-cut.md`, Chromium au repos, 200 nuages) : calcul par cut, lecture LiDAR comprise, 1 141 ms au tronc, 177 ms en JS élagué, 200 ms tout en WASM, 128 ms en JS élagué avec le LiDAR en WASM ; gain propre du Rust ≈ 49 ms par cut. Part réécrite : environ 3 500 lignes sur 24 250 (≈ 14 % du code, ≈ 60 % du calcul portable ; compte de lignes, SUPPOSÉ). Ce qui touche aux API Chrome, au DOM, à la page ESV et à l'orchestration ne peut pas être en Rust dans l'architecture A.
- Ordres : « Tu peux demander des audits à chatgpt astra et chatgpt 6.1 sol » ; après l'échec de l'API (aucun crédit) : « D'accord restons sur codex » ; « Vu qu'on a énormément de quota sur chatgpt tu peux lancer d'autres multiples chantiers de développement » ; « Continue de bosser c'est bien » ; « Ok continue de bosser jusqu'à 100 % ».
- Effet :
  - le gel de l'élargissement du Rust (pris par l'intégrateur le 06/11 en attente de cet avis) est levé : tout le calcul pur portable est porté en Rust (tranche J4 de la décision, puis l'inventaire du chef), toujours au bit près et hors du paquet ;
  - « 100 % » s'entend du calcul portable ; rien ne change pour le JS qui parle à Chrome, au DOM ou à ESV ;
  - mettre du Rust dans le paquet, `manifest.json` et les fichiers gelés restent soumis à l'accord de l'opérateur (D-294) ;
  - audits par « @codex review » (PR n° 25) à chaque fusion d'une équipe ; chantiers Codex CH-066 (fuzz VBA) et CH-067 (audit des correctifs du tronc) ; la clé API OpenAI enregistrée n'est pas utilisée (pas de crédit).
- Après les 100 % : « on utilisera des gros reviewers de code pour voir si le code rust est bien intégré » — revue d'intégration complète par plusieurs relecteurs forts (Codex et sessions Claude au niveau fort), avant toute proposition d'entrée du Rust dans le paquet.

## D-296 — Rust dans le paquet : accord ; « 100 % » élargi à tout ce qui peut passer en Rust (opérateur, 06/11)
- Ordre : « Oui accord pour mettre du rust dans le paquet. Les 100 % visent le calcul et tout ce qui peut passer en rust dans l'ordre du possible. »
- Effet :
  - le Rust (cœur WASM, architecture A) peut entrer dans le paquet. Chaque module y entre seulement avec : parité au bit près sur les données réelles, repli JS automatique sur tout refus, verify, parité de la relecture et du lot, maquette, et la revue d'intégration par de gros relecteurs (D-295) ;
  - ordre d'entrée : la lecture LiDAR d'abord (elle tourne dans la page, où le WASM est permis sans changer `manifest.json`), puis la géométrie et la décision ;
  - un module qui devrait tourner dans le service worker demande `'wasm-unsafe-eval'` dans `manifest.json` : l'intégrateur le signalera à l'opérateur avant de l'y mettre ;
  - les fichiers gelés (`src/geometry.js`, `vendor/lidar.js`) ne changent de comportement que par des patchs prouvés identiques au bit près ;
  - « 100 % » : le calcul, plus tout ce qui peut techniquement passer en Rust dans une extension Chrome.
- Le numéro suivant est D-297.

## D-297 — CH-065 : géométrie élaguée du lot oui, geometry.js et lidar-direct en attente (opérateur, 06/11 soir)
- Intégrés au tronc : `geometrie-elaguee-lot` et `mediane-exacte` (`src/geometry-candidate-v1.js`, non gelé), environ −29 s par journée (mesuré par CH-065, sorties identiques). Avec eux, `garde-empreintes.patch` (gardes d'empreintes sans les blocs déclarés de CH-065).
- `geometrie-elaguee-v46` (`src/geometry.js`, gelé) : non. Gain d'environ 2 s, insuffisant pour toucher un fichier gelé.
- `lidar-direct` (`vendor/lidar.js`, gelé) : accord, sous condition du relevé de console d'ESV (`tools/ch065-releve-accesseur.js`) avec `three.revision` = « 124 » et une lecture directe possible sur tous les nœuds. Sinon, pas d'intégration.
- La chaîne `CONTRACT.geometrySha256` n'est pas changée.

## D-298 — Nom du premier paquet en Rust : « Vision » (opérateur, 06/11 soir)
- Le premier paquet qui embarque le cœur Rust s'appelle « Vision », aussi dans Chrome : la clé `name` de `manifest.json` (aujourd'hui « Ariane 5 ») est changée au moment de fabriquer ce paquet (accord écrit de l'opérateur pour cette modification de `manifest.json`).
- Vérifié : aucun code de `src/` ni `background.js` ne lit le nom du manifeste, donc la reprise des lots n'en dépend pas.

## D-299 — Cap d'architecture après « Vision » : améliorer ce qui est mesuré, pas de refonte (opérateur, 07/11)
Acte la méthode et les priorités issues de trois avis externes et des mesures de CH-064 à CH-074. Ne dégèle PAS D-293 : toute modification des fichiers gelés reste soumise à une décision écrite séparée.
- **Constat (mesuré)** : le gain propre du Rust est d'environ −49 ms par cut (banc) et d'environ 3 % d'une lecture sur des coupes réelles en maquette ; le nettoyage du JS a donné environ −970 ms par cut. Plusieurs fonctions portées perdent en WASM à cause des échanges JS ↔ WASM (CH-069, CH-070). La lecture d'une coupe (~1,8 s) est surtout de l'attente, pas du calcul.
- **Architecture cible** : extension modulaire (panneau, pilote, adaptateur ESV, moteur de calcul, sessions et mesures), pilotée par des états observés d'ESV, moteur interchangeable (JS ou Rust/WASM selon la mesure), Rust uniquement là où il apporte un gain mesuré sur le parcours complet. Une grande partie existe déjà : on fait évoluer, on ne réécrit pas.
- **Principes** : un seul responsable de l'enchaînement (le pilote) ; identifiants de coupe et d'opération dans chaque échange, pour rejeter les résultats périmés ; états observés plutôt que pauses fixes, avec délai maximal et arrêt explicite si la confirmation n'arrive pas ; conventions communes (unités, repères, identifiants, erreurs, annulation) sans imposer une interface identique à tous les calculs ; comparaison sur le parcours complet, résultats identiques au bit près.
- **Ordre** :
  1. Typage limité (CH-075) : vérification TypeScript sans génération de code, annotations en commentaires, types distincts pour unités, repères et identifiants, un premier module (coordonnées et ses échanges) réellement vérifié, contrôle automatique du périmètre couvert. Commits d'annotations (code exécuté identique, prouvé) séparés des commits de corrections fonctionnelles (comparaison des résultats).
  2. Mesure d'une journée réelle avec « Vision », étape par étape, avec un profil de performance de Chrome ciblé.
  3. Remplacement des attentes fixes justifiées par ces mesures, après décision écrite sur les fichiers gelés. Pour chaque étape : définir ce qui prouve qu'elle est finie (bonne coupe, bonne opération), le délai maximal et l'arrêt explicite.
  4. Worker pour le moteur, seulement si un bénéfice identifiable subsiste (fluidité, réutilisation des données, débit du lot). Un Worker ne corrige pas à lui seul les échanges coûteux : garder les données près du calcul et regrouper les opérations.
- **Portage Rust** : on termine les chantiers déjà faits sans perdre leur travail ; on n'en ouvre pas de nouveaux par fonction ; rien n'entre dans un paquet sans gain mesuré (règle « gain seulement »).
- **Pistes écartées dans les contraintes actuelles** (pas des impossibilités définitives) : réécriture générale (TypeScript ou Rust), moteur Rust natif hors du navigateur, calcul sur carte graphique (WebGPU : pas de double précision, résultats non identiques au bit près), serveur distant (données terrain interdites hors du dépôt `banane-data`), anticipation de la coupe suivante tant qu'ESV ne donne pas un signal fiable de changement de coupe. L'API officielle d'ESV est une question à poser au fournisseur par l'opérateur. Les scripts d'analyse restent en Node.

## D-300 — Place du Rust dans le cap de D-299 (opérateur, 07/11)
Complète D-299 sans la modifier.
- Ariane est une architecture hybride : TypeScript/JavaScript orchestre (interface et réglages, pilotage des coupes et interactions avec ESV, attente des états, pause et reprise, coordination des traitements) ; Rust → WebAssembly calcule là où il gagne (traitements LiDAR au gain démontré, calculs géométriques intensifs, recherche et évaluation des candidats rails si les bancs le justifient, réutilisation des structures de calcul en mémoire).
- On confie au Rust des **traitements complets** (recevoir les points, préparer les structures de recherche, calculer les candidats, renvoyer les résultats), pas une multitude de petits appels.
- Le Rust déjà bénéfique reste en place (lecture LiDAR de « Vision ») ; une fonction plus lente une fois les échanges comptés reste en JavaScript. Si le Worker est retenu, le moteur Rust/WASM peut y tourner.
- La part du Rust grandit avec les besoins et les preuves de performance, sans objectif de « tout passer en Rust » : D-299 et D-300 remplacent sur ce point la cible « 100 % » de D-295 et D-296.

## D-301 — Le développement passe à l'agent Codex (opérateur, 07/11)
- L'agent Codex (ChatGPT) reprend tout le développement et devient l'intégrateur : il pousse sur le tronc `claude/50-test17` et fabrique les paquets, avec les mêmes règles de preuve (`CLAUDE.md`, `fiches/PASSATION_CODEX.md`).
- Codex peut lire et analyser les données terrain de `banane-data`, comme Cursor (extension de D-253). Rien de ces données n'entre jamais dans `banane`.
- Inchangé : les accords écrits de l'opérateur (`manifest.json`, fichiers gelés, réglages de pose ou de validation, dépenses, suppressions, merge dans `main`, étiquettes), D-293, D-299 et D-300.

## D-302 — Maquette ESV dans l'environnement de Codex : contournement autorisé (opérateur, 08/11)
- L'opérateur autorise Codex à contourner, **dans son propre environnement de test seulement**, la politique du navigateur qui interdit de charger une extension (`ExtensionInstallBlocklist`), pour faire tourner la maquette ESV et les essais navigateur. Voie à essayer d'abord : un autre Chromium (celui de Playwright, ou une construction de test) désigné par `CHROMIUM`, installé par le script de préparation de l'environnement.
- Ne s'applique ni au poste de l'opérateur, ni à ESV, ni à aucun autre système. Si la politique vient du fournisseur de l'environnement et que ses conditions l'interdisent, on s'arrête et la maquette passe par Cursor ou par Claude.

## D-303 — Claude redevient l'intégrateur (opérateur, 08/11)
- L'opérateur rend la main à Claude : intégration du tronc `claude/50-test17`, paquets, pilotage des chantiers (D-299, D-300). Codex ne pousse plus sur le tronc ; il peut rester exécutant sur une branche `chantier/…` si l'intégrateur le lui confie. D-301 (lecture de `banane-data` par Codex) et D-302 restent valables pour ce rôle d'exécutant.
- Premier travail : faire servir la lecture Rust sur le vrai ESV. Relevé de console de l'opérateur (08/11) : three.js 124 présent, mais les nœuds de Potree utilisent une seconde copie de `BufferAttribute` (même code, indentation différente, fonctions distinctes) : 0 lecture servie sur 1 363 le 08/11 (« accesseur inconnu »).

## D-304 — Témoin de qualité : un cut sur cinquante (opérateur, 08/11)
- La lecture « référence » (témoin de D-091) passe d'un cut sur dix à un cut sur cinquante (règle `echantillon50`, même hachage ; un témoin à 1/50 l'est aussi à 1/10). « echantillon » reste lisible.
- Mesure qui fonde la décision (« Vision 2 », 08/11, partie 5, ÉTABLI) : 24 captures « référence » sur 222 = 111 s sur 310 s de capture (36 %), 4,5 s chacune contre 0,65 s en rapide.
- Aucun fichier gelé touché (`src/adapter-page.js`, `src/settings.js`).

## D-305 — Chargement des points d'ESV et reprise des chantiers (opérateur, 08/11)
- Résultats de « Vision 2 » (08/11, même ordinateur que « Vision 1 », ÉTABLI) : lecture Rust servie 444/444 ; cut médian 1,3 s (2,3 s avec « Vision 1 ») ; lecture des points environ 37 ms par côté (environ 190 ms) ; capture = chargement d'ESV 54 %, témoins « référence » 36 %, attentes d'Ariane 6 %, lecture 5 %. Poses : 54 posés, 4 différés, 0 sauté.
- Chargement des points d'ESV, dans l'ordre : piste 0 (mesure en lecture seule du chargement des nœuds : téléchargement, décompression, file d'attente, sans aucune adresse gardée), puis piste 1 (plus de téléchargements en parallèle), piste 3 (préchauffer le cache du navigateur pour la coupe suivante), piste 4 (moins de détail chargé) et piste 5 (anticiper la navigation) à étudier, chacune avec ses preuves. Toute action qui modifie un réglage d'ESV ou ajoute des requêtes à son serveur reste soumise à un accord écrit au moment de la livrer.
- Reprise de tous les chantiers en suspens, Codex compris, organisée par une session orchestratrice qui tient compte de D-299 à D-305 et des résultats de « Vision 2 ».

## D-306 — Plus de Codex ni de Cursor (opérateur, 08/11)
- Codex et Cursor ne travaillent plus sur Ariane. Tous les exécutants sont des sessions Claude lancées par l'intégrateur (`send_message` à `@parent`). Le droit de lecture de `banane-data` accordé à Codex et Cursor (D-253, D-301) tombe avec eux.
- Le plan ORCH-305 garde ses chantiers ; les tâches prévues pour Codex (clôture CH-064, module 2 de CH-075, étude CH-078) passent à des sessions Claude ; CH-072 et CH-073 (Cursor) sont fermés sans fusion, branches gardées.

## D-307 — Piste 1 abandonnée ; préchauffage allumé pour un lot d'essai (opérateur, 08/11)
- Piste 1 abandonnée (« je suis d'accord ») : la mesure de « Vision 3 » montre que Potree n'a qu'un ou deux nœuds en vol au plus ; plus de téléchargements en parallèle ne gagnerait rien.
- Piste 3 (CH-077, préchauffer le cache du navigateur pour la coupe suivante) : l'opérateur a répondu « go » à la proposition de l'intégrer et de l'ALLUMER dans « Vision 5 » pour un lot d'essai, avec le réglage sobre (rayon 0,75 m : environ 6 nœuds, 0,4 Mo par coupe au banc). C'est l'accord écrit demandé par D-305 pour des requêtes ajoutées au serveur d'ESV : elles visent les nœuds que Potree demanderait, à l'adresse qu'il construit.
- Mesures qui fondent la décision (banc de la maquette CH-077, ÉTABLI) : −45 % sur la chaîne d'étages, 6 nœuds sur 14 de la coupe suivante servis par le cache, prédiction de la coupe suivante juste 45/45, 0 requête de plus au rayon 0,75. « Vision 4 » (partie 7, ÉTABLI) : 72 nœuds servis par le cache pendant la relecture, donc le serveur autorise la mise en cache.
- Le préchauffage ne lit ni ne commande la pose ; il part sans être attendu et s'annule au début de chaque capture. `lot.chargement.prechauffer.actif:false` le coupe entièrement. Le garder allumé après le lot d'essai demandera une nouvelle décision, au vu de ses chiffres.

## D-308 — Les cuts validés faux : trois mesures (opérateur, 09/11)
- Proposition de l'intégrateur, réponse de l'opérateur : « Oui les trois, go ». Origine : la relecture Écho du 08/11 (partie 6) a montré 9 cuts validés faux, l'écartement restant dans la norme. Mauvaise voie d'environ 150 mm sur les cuts 220, 360 et 361 (écartement d'Ariane 1458 à 1462 mm, opérateur 1432 à 1437 mm ; l'ombre B1 avait vu juste sur le 220). Imprécision de 5 à 17 mm sur 142, 143, 221, 228, 231 et 232, posés par la décision sur le lot, qui serre la voie d'environ 8 mm.
- 1. Ces 9 cuts deviennent des **cas de contrôle permanents**. Les données restent dans `banane-data` ; l'essai de `banane` se saute sans le corpus privé.
- 2. Une **garde contre la mauvaise voie** sur les cuts que le lot valide (écartement nettement différent de celui des voisins) : d'abord **en ombre** (calculée et consignée, sans effet).
- 3. Une **correction du serrage** de la décision sur le lot, **en ombre** (pose corrigée consignée à côté de la pose réelle).
- Passer la 2 de l'ombre à la pause motivée, ou la 3 de l'ombre à l'écriture, demandera un nouvel accord écrit, au vu des chiffres. Jamais de SKIP ; aucun cut non résolu validé.

## D-309 — Préchauffage des coupes éloignées ; « Vision 6 » (opérateur, 09/11)
- Lot « Vision 5 » du 09/11 (partie 8, préchauffage allumé, ÉTABLI) : le préchauffage est parti 1 735 fois sans demander un seul nœud. 717 fois, les nœuds de la coupe suivante étaient déjà chargés (coupe voisine) ; 990 fois, la coupe suivante n'a pas été prédite par la table B1, même quand c'était la voisine. Capture médiane selon le saut vers la coupe suivante (PROBABLE) : coupe voisine 0,09 s (407 cuts) ; 2 à 10 coupes 1,4 s (46) ; 11 à 50 coupes 1,6 s (32) ; plus de 200 coupes 4,6 s (14).
- Proposition de l'intégrateur, réponse de l'opérateur : « je valide tout ». CH-080 : prendre la coupe suivante dans l'ordre de travail d'Ariane et la liste d'ESV (positions de toutes les coupes), et préchauffer seulement les coupes éloignées. C'est l'accord écrit de D-305 pour les requêtes ajoutées au serveur d'ESV, limitées aux nœuds que Potree demanderait pour cette coupe.
- « Vision 6 » livrera CH-080 et les mesures de D-308 (garde de voie et serrage du lot en ombre, cas de contrôle).

## D-310 — Préchauffage avec lecture de la hiérarchie, livré tel quel pour un lot d'essai (opérateur, 09/11)
- CH-080 mesuré en maquette (saut de 50 coupes, 15 répétitions, ÉTABLI) : de la validation à « aucun chargement », 798 → 551 ms (−31 %), grâce à la lecture des fichiers de hiérarchie EPT de la zone lointaine. Coût estimé sur le lot du 09/11 (SUPPOSÉ) : environ 900 requêtes que Potree ne redemandera pas et environ 200 Mo de plus par lot (760 Mo chargés par le lot), parce que la zone de 0,75 m est plus large que ce que Potree charge. Cela dépasse la lettre de D-309.
- Question de l'intégrateur (options : livrer tel quel pour un lot d'essai, recommandé ; zone plus petite à mesurer d'abord ; sans hiérarchie). Réponse de l'opérateur : « l'option 1 : je ne trouve pas ça gênant, j'ai pas mal de ressources allouées au téléchargement ». Réglage livré : `rayonM: 0.75`, `sautMin: 11`, `hierarchie: true`, `hierarchiesMax: 8`, plafonds inchangés (24 nœuds, 8 Mo). Le coût réel sera lu sur le lot d'essai.

## D-311 — Objectif de la prochaine livraison : un lot en orbite fluide (opérateur, 09/11)
- Mots de l'opérateur : « je veux que le prochain lot en orbite soit parfaitement fluide, tous les points doivent être préchargés avec l'avance, donc une exigence sur la justesse de l'anticipation de l'outil ».
- Traduction en cibles mesurables par l'intégrateur, à lire sur le lot d'essai de « Vision 7 » : coupe suivante prédite juste ≥ 99 % ; nœuds chargés par Potree à l'arrivée déjà préchauffés ≥ 90 % sur les sauts de 2 coupes ou plus ; capture médiane après un saut proche de celle de la coupe voisine ; aucun retard de la coupe en cours. Préchauffage dès un saut de 2 coupes (`sautMin` 2), dans les plafonds existants.
- Un 100 % ne peut pas être garanti : Potree choisit une partie des nœuds à l'arrivée selon la caméra, et une coupe peut ne pas être prédite (reprise, retour en arrière). Ce qui manque sera chiffré.

## D-312 — Aller cinq fois plus vite (opérateur, 09/11)
- Mots de l'opérateur : « je veux que tu multiplies la vitesse de nos chantiers par 5. Par 5. Et sans exagération, nous avons besoin d'avancer plus vite. »
- Mesures de l'intégrateur, qui ne lèvent aucun interdit de CLAUDE.md ni aucun accord écrit :
  1. Chaque exécutant lance lui-même, dans sa propre machine, le verify complet et la maquette avant son PRÊT, et joint les chiffres ; l'intégrateur refait les essais ciblés et la parité, puis un seul verify par paquet. La machine de l'intégrateur n'est plus le goulot.
  2. De l'étude au code sans attendre l'aval, sauf si le chantier touche un fichier gelé, un module de décision, l'écriture dans ESV, `manifest.json`, ou ajoute des requêtes vers ESV au-delà de ce que l'opérateur a accordé : là, l'étude est envoyée et l'exécutant attend.
  3. Plus de chantiers en parallèle, chacun sur sa machine, pris dans le cap de D-299 et D-300 ; un outil d'analyse automatique des exports remplace l'analyse à la main de chaque lot.
  4. Contrôle des exécutants toutes les 30 minutes au lieu de toutes les heures.

## D-313 — Attentes fixes de la pose et de la validation remplacées par des états observés (opérateur, 09/11)
- Accord écrit de l'opérateur, mot pour mot : « J'autorise le remplacement des attentes fixes de la pose et de la validation par des états observés, fichiers protégés compris, livré d'abord pour un lot d'essai, avec les mêmes poses et validations prouvées sur le faux ESV. »
- Exécuté par CH-084 (étude puis code). Règle 4.3 : pour chaque étape, une preuve de fin (bonne coupe ET bonne opération), un délai maximal, une pause motivée si la preuve n'arrive pas. Jamais de SKIP ; aucun cut non résolu validé. Preuves avant livraison : poses, validations et commandes à ESV identiques sur le faux ESV, garde GCV2 et parités, verify et maquette.
- D-293 est levée pour ce seul objet (attentes fixes de la pose et de la validation) ; les autres fichiers gelés et réglages restent soumis à accord.

## D-314 — « Vision 8 » regroupe l'anticipation complète, les attentes observées et le préchargement dans la mémoire d'ESV (opérateur, 09/11)
- Contexte : l'intégrateur venait de lister CH-081 (anticipation complète, intégrée), CH-084 (attentes observées, D-313) et CH-083 (faire charger par Potree, dans la mémoire d'ESV, les nœuds de la coupe suivante pour les grands sauts ; agit sur l'affichage d'ESV, jamais sur son serveur ni sur les validations ; accord écrit demandé). Réponse de l'opérateur : « je veux que tout ça soit intégré dans vision 8 ».
- L'intégrateur lit cette réponse comme l'accord écrit pour CH-083, dans ces limites : rien vers le serveur au-delà des requêtes que Potree ferait pour ces nœuds (D-310) ; aucune pose ni validation touchée ; la coupe en cours n'est jamais privée de ses points (budget de points de Potree respecté, preuve en maquette) ; mémoire mesurée ; un réglage pour couper ; livré pour un lot d'essai.
- « Vision 8 » attend donc CH-083 et CH-084 ; sa livraison est décalée.

## D-315 — Attentes de la lecture des points raccourcies pour le lot d'essai (opérateur, 09/11)
- Question de l'intégrateur : ramener le repli de stabilité de 800 à 600 ms quand rien ne bouge (environ 4 % des vues, 2 à 4 s par lot, PROBABLE) et le minimum d'images stables de 3 à 2 (environ 10 s par lot, SUPPOSÉ) ; deux attentes de la capture, hors de D-313, dans un fichier gelé. Réponse de l'opérateur : « oui j'accepte ».
- Livré par CH-084, sous réglage, allumé pour le lot d'essai de « Vision 8 », avec les preuves : mêmes poses et mêmes validations sur le faux ESV, et lectures identiques là où les points sont stables.

## D-316 — « Vision 10 » : une erreur passagère d'ESV met le préchauffage en pause au lieu de l'arrêter pour le lot (opérateur, 09/11)
- Constat du lot « Vision 9 » (partie 14, ÉTABLI) : une seule réponse 502 d'ESV, à 20:34:18 (Paris), a déclenché la règle « refus-serveur » de CH-085 ; le préchauffage s'est arrêté pour les 75 dernières validations du lot, et les 5 sauts de plus de 200 coupes n'ont pas été préparés (4,6 s médian).
- Proposition de l'intégrateur : une erreur passagère (5xx, load() en échec, chargement à nous au-delà de `delaiMs`) met le préchauffage en pause 10 s ; arrêt pour le lot au 3e épisode, ou dès un vrai refus (401, 403). Réponse de l'opérateur : « go vision 10 ».
- Exécuté par CH-089 (`src/prechauffage.js`, réglages `pauseMs` 10 000 et `refusMax` 3) ; aucune pose, validation ni écriture dans ESV touchée.

## D-317 — « Vision 11 » : capacité du préchauffage et corrections de la relecture CH-092, sans nouveauté (opérateur, 09/11 et 10/11)
- Étude CH-090 (ÉTABLI) : une coupe voisine attend parce que le préchauffage ne lance que 2 chargements à la fois (7 nœuds candidats par coupe en partie dense, 2 lancés) ; le plafond de 256 Mo, compté pour la vie de la page, l'éteint après environ 330 coupes. Proposition : 4 chargements à la fois ; plafond compté par opération, avec une garde du tas à 1,5 Go ; défauts 2 à 6 de CH-092 corrigés ; oubli des erreurs passagères après 10 min. Réponse de l'opérateur : « go vision 11 ».
- Le 10/11, sur trois questions de l'intégrateur (Vision 11 sans nouveauté, CH-093 reporté ; accord pour le moteur, voir D-318 ; relevés de console pendant le lot) : « oui aux trois, go ». Livraison de Vision 11 demandée pour le 10/11 à 8 h.

## D-318 — Accord écrit pour deux corrections dans le moteur, livrées à part dans « Vision 12 » (opérateur, 10/11)
- Question de l'intégrateur : accord écrit pour toucher `src/engine.js`, pour (1) la reprise après une écriture refusée (pause ECRITURE_NON_CONFIRMEE, défaut 1 de CH-092) et (2) la reprise après un arrêt du service worker (« Capture avant déjà ouverte », CH-091) ; livrées dans une version séparée, avec les mêmes poses et validations prouvées sur le faux ESV. Réponse de l'opérateur : « oui aux trois, go ».
- Limites : ces deux objets seulement ; jamais de SKIP, aucun cut non résolu validé ; garde de pose, parités, verify et maquette avant livraison ; empreinte du moteur ré-épinglée avec l'ancienne gardée. Les autres fichiers gelés restent soumis à accord.

## D-319 — Suites de l'audit du 10/11 : quatre défauts du moteur et de l'adaptateur accordés, libellé de la passe, SKIP et `CLAUDE.md` en attente (opérateur, 10/11)
- Question de l'intégrateur, après `fiches/AUDIT_PROJET_2026-11-10.md` : (1) bouton « SKIP explicite » : le retirer, ou écrire l'exception ; (2) corriger le texte du panneau qui dit que la deuxième passe n'écrit pas ; (3) accepter le texte proposé pour `CLAUDE.md` ; (4) accord écrit pour corriger les quatre défauts du moteur et de l'adaptateur (§ 3, points 1 à 4), avec les mêmes preuves que « Vision 12 » ; puis « Vision 13 » (défauts du service worker et du panneau), un profil Chrome avant toute optimisation, le ménage en dernier sans rien supprimer sans sa liste, CH-093 non intégré.
- Réponse de l'opérateur, mot pour mot : « 1. Le skip… C'est une règle que je souhaite intégrer en réalité que bien plus tard… sous Ariane 6.0 2. Pourquoi pas 3 redonne moi le texte que je valide Ok pour le reste ».
- Lecture de l'intégrateur : (1) SKIP : rien n'est touché au bouton ni à son chemin tant que l'opérateur n'a pas précisé (question reposée) ; (2) libellé de la passe : accepté (CH-097) ; (3) `CLAUDE.md` : texte redonné à l'opérateur, aucune modification avant sa validation ; (4) « Ok pour le reste » : accord écrit pour les quatre défauts du moteur et de l'adaptateur (CH-096 ; `src/engine.js`, `src/adapter-page.js`, `src/core.js`), dans les limites de D-318 (jamais de SKIP, aucun cut non résolu validé, garde de pose, parités, verify et maquette, empreintes ré-épinglées), et pour la suite proposée.

## D-320 — Texte de `CLAUDE.md` validé ; bouton « SKIP explicite » masqué jusqu'à Ariane 6.0 (opérateur, 10/11)
- Propositions de l'intégrateur : trois phrases de `CLAUDE.md` (qui lit le fichier ; la deuxième passe écrit, plafonnée à 10 cuts par lot ; le hub sans Cursor ni GLM) ; masquer le bouton « SKIP explicite » du panneau en attendant Ariane 6.0, sans toucher au code du moteur.
- Réponse de l'opérateur, mot pour mot : « validé, masque le bouton skip ; je valide tes recommendations ».
- Fait : les trois phrases de `CLAUDE.md` remplacées telles que proposées ; réglage `skipExplicite.bouton: false` (`src/settings.js`), lu par `panel.js` : le bouton reste masqué, le chemin du moteur est inchangé ; essai `tests/skip-bouton-masque.test.cjs`. La règle « Ariane n'envoie jamais SKIP » reste entière ; le SKIP sera traité comme une règle à part sous Ariane 6.0 (D-319).
- « Je valide tes recommandations » : lu comme l'accord pour les recommandations déjà posées (CH-093 laissé sur sa branche ; deux sessions à la fois au plus). Le nettoyage du disque de la machine n'était pas une recommandation mais une question : rien n'est supprimé.

## D-321 — Modèle le plus fort et étude à plusieurs agents sur les coupes non résolues (opérateur, 10/11)
- Message de l'opérateur, mot pour mot : « nous avons 2 réinitialisations, tu peux donc lancer le modèle le plus fort à chaque fois et lancer en ultra code une tâche tenace dont on peine à résoudre ».
- Question de l'intégrateur (quatre tâches proposées : coupes non résolues ; mémoire de la page ; temps de calcul d'un cut ; cause réelle du défaut 4 de CH-096). Réponse de l'opérateur : « Coupes non résolues ».
- Lecture de l'intégrateur : la limite « deux sessions à la fois sur le modèle le plus fort » (D-320) est levée ; l'étude porte sur les cuts où le moteur s'abstient ou pose sur la mauvaise voie. Elle reste hors ligne puis en ombre : aucune règle de pose ni de validation ne change sans accord écrit, chiffres à l'appui (D-294, D-308). Si elle rouvre un chantier de gain fermé par D-275, l'opérateur en est prévenu avant.
- Fait le 10/11 : cadrage par un flux de onze agents en lecture seule (sept lectures, un cadrage, deux critiques, une révision) ; la limite d'usage de 5 heures a été atteinte pendant ce flux (arrêt de 09:48 à 13:30, heure de Paris), puis tout a été relancé.

## D-322 — Étude « coupes non résolues » : parties des 06, 08 et 10/11 en apprentissage, recherche large rejouée hors ligne, séance Écho tirée au sort (opérateur, 10/11)
- Cadrage rendu (`fiches/CADRAGE_COUPES_NON_RESOLUES_2026-11-10.md`) : une trentaine de pistes déjà essayées, une seule règle qui a tenu un examen (recherche large en mode différer, CH-034), quatre mesures à faire, et un manque de coupes jugées tirées au sort.
- Trois questions de l'intégrateur, trois réponses de l'opérateur : (1) les parties relues les 06, 08 et 10/11 peuvent servir à l'étude : « Oui, en apprentissage » ; (2) rejouer la recherche large malgré D-275 (environ 600 poses jugées demandées, 312 disponibles) : « Oui, hors ligne » ; (3) préparer une liste à relire en Écho (environ 150 coupes posées tirées au sort sur une partie, plus les différés) : « Oui, prépare la liste ».
- Limites : la recherche large reste éteinte dans l'extension, D-275 tient pour tout le reste ; aucun réglage ni aucune règle de pose ne change sans accord écrit, chiffres à l'appui. Il n'y a plus de partie d'examen vierge : tout résultat reste PROBABLE jusqu'à la prochaine relecture Écho de l'opérateur, qui servira d'examen.
- Fait : chantiers CH-099 (recherche large hors ligne) et CH-100 (trois mesures, manifeste, juge des posés faux) ; tirage par plages entières, graine 20261110, sur le lot « Vision 12 » de la partie 9 (31 plages, 150 coupes, plus 8 différés ; script et liste dans `banane-data/outils/analyse-lots/tirage-echo/` et la collection du lot).

## D-323 — Interface du panneau : nouvelle tentative, sur le modèle le plus fort (opérateur, 10/11)
- Demande de l'opérateur : « Améliorer l'UI/UX, les visuels & le design parce qu'[le modèle utilisé jusque-là] ne faisait pas du bon boulot » (nom du modèle retiré : interdit de `CLAUDE.md`).
- Lecture de l'intégrateur : le design de Signal, en pause depuis D-257 et figé par D-271, est rouvert. Chantier CH-101 : l'existant photographié dans ses états réels, une critique, trois propositions montrées sur ces mêmes états ; aucune intégration avant le choix écrit de l'opérateur. Les reproches de D-256 et D-257 sont le cahier des charges ; la simplicité et la clarté des boutons restent acquises ; le bouton « SKIP explicite » reste masqué (D-320).

## D-324 — Propositions d'interface de CH-101 rejetées ; nouveau tour, style « sobre et net » et « système » (opérateur, 10/11)
- Constat de l'opérateur, mot pour mot : « Je trouve les maquettes proposés horribles, pire que tout ce qui a été proposé. Utilise la compétence rédiger prompt [nom du modèle retiré : interdit de `CLAUDE.md`] et me faire de meilleures propositions. »
- Ses réponses aux questions de l'intégrateur (même jour) : ce qui déplaît dans A « Plan de voie », B « La coupe » et C « Main courante » : l'allure générale, trop chargé, les couleurs et les polices, les dessins « métier » (les quatre réponses cochées) ; point de départ : « les deux » (une proposition qui améliore le panneau actuel, une ou deux en rupture) ; style qui lui plaît : « Sobre et Net + Système Apple ou Google » ; ce qui le gêne à l'usage dans le panneau actuel : « Rien, c'est surtout laid ».
- Lecture de l'intégrateur : les trois propositions du premier tour sont rejetées et ne sont pas intégrées. La demande de D-256 de « symboles propres au métier » est remplacée : plus de dessin de voie ni de rail ; les reproches de D-256 sur les couleurs et sur les symboles génériques tiennent. Le travail attendu est de la finition (caractères du système, hiérarchie, espacements, une couleur d'accent rare, thème clair et sombre), pas une nouvelle organisation.
- Fait : demande du deuxième tour écrite avec la compétence de rédaction de prompt (`chantiers/CH-101/tour-2.md`) et envoyée à la session du chantier ; trois propositions (l'actuel fini, deux en rupture), sur les mêmes états, page publiée ; aucune intégration avant le choix écrit de l'opérateur (D-323 tient).
- À ressortir à la livraison des nouvelles maquettes (demande de l'opérateur) : le dépôt public `https://github.com/expo/exact`.
- Précision de l'opérateur (même jour), mot pour mot : « Tu n'utilisera pas le repo sans mon autorisation et ne le consultera pas avant, ce sera pour une autre demande. » Le rappel se limite donc à lui redonner l'adresse ; aucune session ne lit ni n'utilise ce dépôt avant son accord.

## D-325 — Deuxième tour de CH-101 jugé trop proche de l'existant ; refonte complète demandée (opérateur, 10/11)
- Constat de l'opérateur, mot pour mot : « Je trouve que ça ressemble déjà trop à ce qui existe déjà. Quel est l'intérêt de faire un prompt pour me faire des propositions à ceux qui existe déjà ».
- Cause (intégrateur) : la demande du deuxième tour imposait la même organisation, aucune information retirée et un travail d'apparence seulement ; la rupture y était impossible. Erreur de l'intégrateur, qui avait trop tiré de la réponse « rien, c'est surtout laid ».
- Ses réponses aux deux questions posées ensuite : liberté : « Refonte complète » (tout peut bouger : disposition, tailles, forme de l'avancement, textes ; l'information secondaire peut passer derrière un clic ; les propositions ne doivent plus ressembler au panneau actuel) ; ce qui doit se voir en premier pendant un lot : « Tout va bien ou non » et « Où en est le lot ».
- Ce qui tient : D-324 (style « sobre et net » et « système », plus de dessin « métier », pas d'écran chargé), le rôle des boutons, aucune action ajoutée ni supprimée, bouton « SKIP explicite » masqué (D-320), aucune intégration avant son choix écrit (D-323).
- Fait : demande du troisième tour dans `chantiers/CH-101/tour-3.md`, envoyée à la session du chantier.

## D-326 — Nouvelles maquettes du panneau construites avec Exact, page blanche (opérateur, 10/11)
- Demande de l'opérateur, mot pour mot : « Reprends mon repo que je t'avais filé et rédige un prompt skilled [nom du modèle retiré : interdit de `CLAUDE.md`] ou l'ion s'en sert pour designer et nouvelles maquettes ». Cette demande lève sa consigne de D-324 (« Tu n'utilisera pas le repo sans mon autorisation ») pour cet usage : le dépôt public `https://github.com/expo/exact`.
- Ses réponses aux questions de l'intégrateur : rôle d'Exact : « Outil de maquettes » (l'extension reste en HTML) ; machine : « Dans le cloud, rendu web » ; point de départ : « Page blanche » (aucune des trois propositions du troisième tour de CH-101 n'est retenue).
- Ce qu'est Exact (lu par l'intégrateur dans le README, commit du 10/11) : un moteur d'applications ; l'interface s'écrit dans un langage, Contract ; un agent la construit, la lance, la photographie et la teste ; ce que l'auteur ne précise pas (contrôles, couleurs, caractères) vient de la plateforme. Avant la version 1.0, sans promesse de stabilité. Sous Linux : hôte web et hôte Linux seulement.
- Fait : ticket `chantiers/CH-102.md` écrit avec la compétence de rédaction de prompt, session neuve lancée sur le modèle le plus fort (D-323). CH-101 est clos (trois tours non retenus, branche gardée comme référence). Tient toujours : D-323 (aucune intégration avant le choix écrit), D-324 et D-325 (style, refonte complète, l'état et l'avancement au premier plan), D-320 (bouton SKIP masqué).

## D-327 — Maquettes avec Exact arrêtées par l'opérateur (opérateur, 11/11, dans la conversation de la session CH-102)
- Constat de l'opérateur devant les vignettes des trois propositions (« La fiche », « La carte », « Le bandeau »), mot pour mot : « C'est terrible moche ». Ses réponses aux questions de la session (rapportées par elle) : ce qui est moche : l'allure générale, les couleurs, la composition et les caractères ; une moins mauvaise : aucune ; la suite : « Arrêter Exact », il décide avec l'intégrateur.
- Effet : CH-102 est arrêté, aucune page publiée, rien d'intégré. La branche `chantier/CH-102` reste comme référence (`maquettes/ui-ch102/LISEZ-MOI.md`). Rien n'a été envoyé au projet Exact.
- Fait établi par la session (non refait par l'intégrateur) : Exact s'installe et tourne dans une machine du cloud (hôte web, tests des huit états verts), mais sur l'hôte web il dessine une application web générique, pas les contrôles d'Apple ; l'allure native n'existe que sur ses hôtes macOS et iOS, donc sur un Mac avec Xcode. L'intégrateur avait signalé cette limite avant le lancement et l'avait sous-estimée.
- Bilan des quatre essais du 10 et 11/11 (trois tours de CH-101, un de CH-102) : aucun retenu. Recommandation de l'intégrateur et de la session : pas de nouveau tour de maquettes sans une référence choisie par l'opérateur (une ou deux captures d'interfaces qu'il trouve belles). Le panneau en place n'est pas modifié.

## D-328 — Interface du panneau : une référence (Linear, Cursor) et une proposition de designer produit (opérateur, 11/11)
- Demande de l'opérateur, mot pour mot : « Ok cherche autour de linear Cursor mais prompt avec le skill [nom du modèle retiré : interdit de `CLAUDE.md`] pour une vrai proposition product designer front end ». Elle répond à la recommandation de l'intégrateur de ne plus lancer de tour sans référence choisie par lui (D-327).
- Lecture de l'intégrateur : la référence de goût est Linear et Cursor, à étudier sur du vrai matériel ; une seule proposition assumée, comme la présenterait un designer produit qui code : une étude sourcée, un petit système (couleurs, texte, espacements, composants), et deux écrans finis en vrai HTML (« lot en cours », « rail non résolu »), montrés vivants sur une page publiée et posés dans Figma si le connecteur le permet. Les autres états ne se dessinent qu'après sa réaction.
- Hypothèses prises sans lui redemander : sombre et clair ; écran du lot seulement ; aucune action ni rôle de bouton ne change ; s'inspirer des principes sans reprendre logos, pictogrammes, polices propriétaires ni captures de ces produits.
- Fait : ticket `chantiers/CH-103.md` écrit avec la compétence de rédaction de prompt, session neuve lancée sur le modèle le plus fort. D-323 tient (aucune intégration avant son choix écrit).

## D-329 — Interface : la proposition d'après Linear et Cursor ressemble encore à l'existant ; nouvelle méthode, le bento de composants (opérateur, 11/11)
- Constat et demande de l'opérateur, mot pour mot : « Je ne comprends toujours pas pourquoi tu continues à proposer des propositions qui ressembles à l'actuel. Bref I want asked for a bento of polished ui components / let it generate multiple styles and chose one / told it to make more components / told it to add micro interactions / add animate in and animate out and let it loop ».
- Cause (intégrateur) : les cinq essais redessinaient toujours les mêmes écrans du panneau, avec les mêmes textes et les mêmes contraintes ; le style n'avait presque aucune place pour changer. La proposition de CH-103 n'est pas retenue ; CH-103 est clos, sa branche reste comme référence.
- Méthode demandée, dans cet ordre : (1) un bento de composants soignés, en plusieurs styles ; il en choisit un ; (2) plus de composants dans ce style ; (3) les micro-interactions ; (4) les animations d'entrée et de sortie, en boucle. Le style se choisit sur des composants, pas sur les écrans du panneau.
- Fait : étape 1 faite par l'intégrateur lui-même, sans session fille : cinq styles (Graphite, Porcelaine, Verre, Brut, Keynote) sur le même jeu de huit composants, page publiée ; source dans `maquettes/bento/bento-ariane.html`. Aucune intégration avant son choix écrit (D-323).

## D-330 — Style retenu pour la suite : Graphite (opérateur, 11/11)
- Réponse de l'opérateur devant le bento en cinq styles, mot pour mot : « Le graphite est pas mal. Tu as les compétences nécessaires pour des animations et Motion design moderne ? »
- Effet : Graphite est la base des étapes suivantes de sa méthode (D-329). Fait par l'intégrateur : treize composants en Graphite, micro-interactions, entrée et sortie en boucle ; page publiée, source dans `maquettes/bento/graphite-ariane.html`. « Pas mal » n'est pas un accord d'intégration : D-323 tient.

## D-331 — Le style Graphite plaît ; l'adapter à l'interface du panneau (opérateur, 11/11)
- Réponse de l'opérateur devant Graphite animé, mot pour mot : « Il y a peut être un langage meilleur et plus optimisé pour ces animations ? Le style me plaît maintenant il faut adapter tout ça à l'interface qu'on cherche à construire ».
- Effet : le style du panneau est Graphite. Fait par l'intégrateur : maquette vivante du vrai panneau du lot en Graphite (huit états, deux tailles, vrais noms de boutons, lecture automatique d'un lot), page publiée, source dans `maquettes/bento/panneau-graphite.html`. Animations en CSS, transform et opacity seulement (le panneau tourne à côté d'ESV).
- Reste à décider par lui avant l'intégration dans l'extension (D-323 tient) : son accord sur cette maquette ; le pourcentage à la place de « total inconnu » ; réglages et cache des exports dans le menu « ··· » ; les autres écrans (Écho, Constellation, Aurore, réglages) dans le même style.

## D-332 — Maquette Graphite du panneau : l'onglet Constellation manquait (opérateur, 11/11)
- Remarque de l'opérateur, mot pour mot : « Il manque constellation ».
- Fait : onglet Constellation (la file de parties) ajouté à la maquette, entre Écho et Aurore comme dans le panneau actuel, avec ses cinq états (prête, en cours, passage, arrêtée, terminée), l'anneau à un segment par partie, les quatre temps de la partie, le bilan par partie, les départs des parties, et les noms de boutons du panneau actuel. Écho et Aurore restent à dessiner dans ce style ; leurs onglets le disent.

## D-333 — Accord pour construire le panneau en Graphite (opérateur, 11/11)
- Réponse de l'opérateur devant la maquette du panneau avec Constellation, mot pour mot : « Nickel tu peux construire ».
- Effet : c'est le choix écrit qu'attendait D-323. Chantier CH-104 : intégrer dans l'extension la maquette `maquettes/bento/panneau-graphite.html` (Orbite, huit états ; Constellation, cinq états), et passer les autres écrans (Écho, Aurore, réglages, accueil) au même système sans changer leur organisation.
- Choix pris par l'intégrateur faute de réponse explicite aux trois questions posées (à corriger s'il le dit) : le pourcentage ne s'affiche que si le panneau connaît réellement un total, sinon pas de chiffre inventé ; réglages, cache des exports et commandes passent dans le menu « ··· » comme sur la maquette ; le thème clair est gardé en état de marche avec une palette dérivée, qu'il n'a pas vue.
- Tient : aucune action ajoutée, supprimée ni renommée ; bouton « SKIP explicite » masqué (D-320) ; animations en déplacement et opacité seulement, à côté d'ESV ; la version livrée sera « Vision 14 », après verify et maquette.

## D-334 — Constellation doit se distinguer d'Orbite (opérateur, 11/11)
- Demande de l'opérateur, mot pour mot : « En vrai, j'aimerais un panneau un petit pain pour constellation parce qu'on la distingue très peu de orbite ». Lu par l'intégrateur comme « un panneau un peu à part pour Constellation » (dictée) ; à corriger s'il voulait dire autre chose.
- Fait dans la maquette (`maquettes/bento/panneau-graphite.html`, même page publiée) : Constellation a sa couleur (bleu ciel ; Orbite reste violet) et sa propre tuile d'état : le nom de la partie en grand, « 2 sur 5 », et une chaîne d'un point par partie (faite, en cours, à venir, arrêtée) à la place de l'anneau ; les quatre temps de la partie dessous. Le reste (bilan par partie, départs, boutons) ne change pas.
- CH-104 intègre cette version de la Constellation. En attente : son avis sur cette version.

## D-335 — Constellation : une molette pour le nombre exact de parties (opérateur, 11/11)
- Avis de l'opérateur sur la Constellation à part (D-334) : « Pas trop mal ». Puis : « Tu peux le construire dans la prochaine test, vérifie bien que tout fonctionne et qu'il n'y ai aucun bug », et « je [veux] juste que ce soit bien cette fois coté fluidité Motion design etc ».
- Demande de l'opérateur devant le vrai panneau en démonstration, mot pour mot : « dans constellation ce serait bien qu'on ai une espèce de molette (visuellement cohérent avec la maquette) afin de régler le nombre exact de partie que l'on souhaite lancer ? »
- Constat (ÉTABLI, lu dans le code) : le panneau n'offre que 1, 2, 3, 4, 5 ou 8 parties (`panel.js`), alors que la file en accepte de 1 à 20 (`src/file-parties.js`, `MAX_PARTIES`). Le nombre de parties est déjà le choix de l'opérateur (D-245, D-261). La molette ne change donc que le panneau : aucun ordre nouveau, rien dans le service worker.
- Effet : CH-104 remplace les six boutons par une molette de 1 à 20, dans le style Graphite, partout où le nombre se choisit ; la chaîne des parties tient jusqu'à 20. Le nom « Nombre de parties », la valeur par défaut et l'ordre envoyé au lancement ne changent pas. Elle entre dans Vision 14.

## D-336 — Livraison de Vision 14 accélérée par plusieurs agents d'un autre modèle (opérateur, 11/11)
- Ordre de l'opérateur, mot pour mot : « accélère la livraison stp mets des agents [nom du modèle retiré : interdit de `CLAUDE.md`] dessus afin que ça ne soit pas coupé par la limite de [nom du modèle retiré] ; multiplie ensuite les agents [nom du modèle retiré] chargé de la livraison accéléré du paquet pour l'avoir plus vite ».
- Effet : pour la fin de Vision 14, les nouvelles sessions filles tournent sur le modèle qu'il nomme, et non sur le plus fort (exception à D-321 et D-323, limitée à cette livraison). Deux chantiers ouverts en parallèle de CH-104 : CH-105 (la molette de D-335) et CH-106 (relecture critique du panneau, sans écrire dans le code). La session de CH-104 finit ses photos, ses contrôles et sa page ; si la limite la coupe, l'intégrateur reprend sa part avec les outils qu'elle a poussés.
- Limite dite à l'opérateur : deux agents ne peuvent pas écrire les mêmes fichiers en même temps, et la vérification complète finale (une vingtaine de minutes de machine) ne se divise pas.

## D-337 — Vision 14 livrée ; premier avis de l'opérateur et Constellation de 6 parties (opérateur, 11/11)
- Vision 14 livrée le 11/11 (build `5e8d305`) : le panneau en Graphite (CH-104), la molette du nombre de parties (CH-105), les corrections de la relecture critique (CH-106). Deux pages publiées en privé pour lui : le vrai panneau en mouvement, et le vrai panneau de Vision 13 à côté de celui de Vision 14, sur les mêmes faux lots.
- Avis de l'opérateur, mot pour mot : « en matière de design on progresse même si ce n'est pas encore parfait parfait parfait. Je te livrerai les lots, j'ai lancé une constellation de 6 parties, je te laisserai en juger les lots. »
- Effet : le design reste ouvert (il dira ce qui le gêne ; méthode de D-329 : montrer sur le vrai panneau avant de livrer). À la réception des exports : juger les six parties (pose, rattrapage, relecture), et relever ce que le nouveau panneau a montré pendant la Constellation (la molette à 6 est un nombre que l'ancien panneau n'offrait pas).

## D-338 — Bug de la relecture sur captures vides ; le design doit aller plus loin (opérateur, 11/11)
- Constat de l'opérateur pendant la Constellation de 6 parties, mot pour mot : « premier bug observé pendant la relecture où ariane pose à une vitesse folle dingue parce que les points ne s'affichent pas, c'est sur la partie 15. »
- Lu dans le code par l'intégrateur (ÉTABLI) : la garde des captures vides (`gardeSerieVides`, CH-051) ne joue que pendant un lot en cours ; pendant la relecture, une capture vide est refaite une fois puis consignée « aucun point », et la relecture passe au cut suivant. Rien n'arrête une série. Vision 14 n'a rien changé à cette partie du code : le trou existait avant. Inconnu tant que les exports ne sont pas lus : si une correction a été écrite pendant la course. Chantier CH-107 ouvert (constat d'abord, puis une garde qui met la relecture en pause, recharge ESV et reprend au premier cut vide).
- Avis de l'opérateur sur le design de Vision 14, mot pour mot : « en vrai en matière de design c'est cool, c'est plus vivant, surtout au niveau des différentes couleurs, mais je pense qu'on peut aller plus loin au niveau de l'épuration et de la qualité de certaines police et qu'on pourrait lancer encore plus loin l'aspect premium de l'interface. »
- Effet : prochaine étape du design par la méthode de D-329 (le montrer sur le vrai panneau avant de construire) : épuration et typographie, garder les couleurs.

## D-339 — Direction de design retenue : « Épure, un caractère par panneau » (opérateur, 11/11)
- Après la page des trois directions (A Épure, B Instrument, C Signature), avis de l'opérateur, mot pour mot : « mon préféré est l'épurée mais ça ne va pas assez loin, sinon j'aime bien la C à part la police qui ne va pas du tout. En fait ce que j'aimerais bien c'est que chaque panneau puise dans une identité visuelle qui les distingue les uns des autres tout en conservant un esprit d'épuration. »
- L'intégrateur a composé la direction D (`maquettes/caractere/direction-d.css`, posée par-dessus le panneau de Vision 14 dans une page publiée en privé) : A poussée plus loin (Inter en coupe d'affichage, chiffres fins, peu de gras), la structure de C sans sa police (une seule surface, sections séparées par un trait fin), et une identité par panneau : Orbite violet et l'orbite, Écho turquoise et l'onde, Constellation bleu ciel et les étoiles, Aurore rose et l'aube. Couleurs d'état inchangées.
- Réponse de l'opérateur devant la direction D, mot pour mot : « wow je vois que tu t'es surpassé question design, c'est de la frappe ! » : retenue. Chantier CH-108 : la construire dans le vrai panneau. Deux couleurs nouvelles (Écho turquoise, Aurore rose) et le thème clair de cette direction ne lui ont pas encore été montrés seuls : à lui dire à la livraison.
- Police : `fonts/Inter-latin-opsz-wght.woff2` (Inter, axes taille optique et graisse ; même licence SIL OFL que `fonts/OFL-Inter.txt`, paquet libre fontsource 5.3.0).

## D-340 — Objectif de vitesse : poser au rythme du calcul, points déjà chargés (opérateur, 11/11)
- Idée de l'opérateur, mot pour mot : « sinon la vitesse folle dingue pendant le bug que j'ai rencontré plus tôt dans la soirée me fait penser que c'est la vitesse idéale que je voudrais qu'on atteigne dans le futur, je suis sûr qu'on a encore une marge de progression à atteindre ! ce serait complètement fou d'avoir tous les points déjà chargés et de pouvoir poser à cette vitesse puisqu'il ne restera que le calcul de pose à effectuer (et qui est déjà très rapide) ! »
- Lecture de l'intégrateur : la course de la partie 15 montre ce que coûte un cut quand ESV n'a rien à charger. L'écart avec un cut normal est l'attente du chargement des points par ESV (Potree). C'est un objectif, pas une décision de changer quoi que ce soit aujourd'hui.
- Effet : à la réception des exports de la Constellation du 11/11, mesurer d'abord, par cut, ce que coûtent la navigation, l'attente des points, la capture et le calcul (le journal les donne), pour savoir quelle part du temps un chargement à l'avance pourrait gagner. Pistes déjà en place à rouvrir avec ces chiffres : le préchauffage (D-316, D-317), la lecture LiDAR en Rust (D-296), et la limite de mémoire de la page (CH-098).

## D-341 — Reprise de la relecture après un F5 : allumée par défaut (opérateur, 11/11)
- Question posée (CH-109) : A, allumer par défaut la pause et la reprise de la relecture ; B, dans une Constellation, clore au bout d'un délai une relecture restée en pause et passer à la partie suivante. Réponse de l'opérateur, mot pour mot : « je choisi A ». A est retenu ; B ne l'est pas.
- Constat sur son export (Constellation du 11/11, parties 15 à 17, ÉTABLI au journal) : aucune correction de la relecture n'a été écrite sur un cut sans point ni sur un cut à moins de 100 points (partie 15 : 12 corrections, sur des cuts d'au moins 7 550 points ; partie 16 : 45, au moins 6 210). Partie 16 : un F5 pendant la relecture l'a arrêtée (reprise éteinte), puis le changement de partie a échoué sur ESV en rechargement et la Constellation s'est arrêtée. Partie 17 : une correction refusée par la page (« Vue ESV non recentrée ») et non remise a arrêté la Constellation sur la règle de sécurité (écriture incertaine). CH-109 : A, et un changement de partie qui attend qu'ESV revienne (C, défaut).
- Comparaison avec les lots précédents (ÉTABLI, mêmes outils) : relecture de la partie 9 sous Vision 12 : 1 cut vide sur 999 ; partie 14 sous Vision 9 : 1 sur 284 ; ce soir : partie 15, 252 sur 562 ; partie 16, 125 sur 654. Capture au cut suivant, médiane : 192 ms (Vision 12), 478 ms (ce soir). Cause non établie : à chercher avant toute autre nouveauté.

## D-342 — Cause établie des cuts sans point du 11/11 : les erreurs 502 d'ESV bloquent Potree (constat de l'intégrateur, 11/11)
- ÉTABLI au journal de la Constellation du 11/11 (`banane-data`, collection `2026-11-11_v14_constellation-15-17`, NOTES.md) : les cuts sans point tombent en deux plages seulement (19:51:40-19:53:32 et 20:26:53-20:27:51 UTC), pendant lesquelles ESV ne télécharge plus aucun nœud de points ; chacune commence exactement à la 4e réponse 502 d'ESV depuis le chargement de la page.
- ÉTABLI avant (relevé de console du 10/11, collection `2026-11-10_v5_vision12-essai` ; CH-062) : après un échec, Potree garde le chargement « en cours » pour toujours et le compte ; il n'en lance que 4 à la fois. Au 4e échec, plus rien ne se charge jusqu'au rechargement de la page. Le lot de Vision 12 n'avait eu qu'un 502.
- Conséquence : la dégradation du 11/11 ne vient pas du panneau de Vision 14 (hypothèse de l'intégrateur, retirée) ni d'Ariane, mais d'ESV qui a répondu 502 huit fois en 55 minutes, et d'un défaut de Potree qui transforme chaque échec en place perdue.
- Remède en place : la garde de CH-107 (la relecture se met en pause et recharge ESV après 3 cuts vides) et la reprise allumée (D-341). Remède à la racine, à soumettre à l'opérateur (écriture dans la page ESV, fichier protégé `src/adapter-page.js`) : quand un chargement de nœud échoue, rendre sa place à Potree et le laisser redemander le nœud.

## D-343 — Accord écrit : réparer le chargement de Potree dans la page ESV (opérateur, 11/11)
- Question posée : quand le serveur d'ESV renvoie une erreur sur un bloc de points, qu'Ariane rende sa place à Potree et le laisse redemander le bloc (écriture dans la page ESV, fichier protégé `src/adapter-page.js` ; rien sur les poses ni la validation). Réponse de l'opérateur, mot pour mot : « Oui accord accordé ».
- Effet : chantier CH-110. L'exécutant livre le changement de `src/adapter-page.js` sous forme de patch ; l'intégrateur l'applique et refait les preuves. Réglable, allumé par défaut ; le remède de CH-107 (pause et rechargement) reste en place derrière.

## D-344 — La caméra changée pendant la lecture n'arrête plus le lot (opérateur, 11/11)
- Fait (ÉTABLI, export de 22:26) : partie 20, cut 89, la lecture des points a échoué sur « La caméra a changé pendant l'export ». Cette erreur était classée fatale : lot en ERREUR, Constellation arrêtée (`refus-lot`). L'opérateur dit avoir touché la vue « légèrement ».
- Question posée : qu'Ariane relise les points quand la vue bouge pendant la lecture, au lieu de tout arrêter (la lecture ratée est jetée en entier). Réponse de l'opérateur, mot pour mot : « oui !! ».
- Effet : `src/core.js` range ce message parmi les erreurs de capture passagères. La page relit la vue (jusqu'à `pilote.tentativesParVue`, 3, chaque fois après l'attente de vue stable, caméra comprise) ; si toutes échouent, le lot se met en pause reprenable, sans rien envoyer. Restent fatals : découpe du nuage changée, cut ou rail changé, arrêt demandé. Essais : `tests/d344-camera-relue.test.cjs` ; retrait déclaré dans `tests/pose-lot-inchanges-4959.test.cjs`.

## D-345 — Télécommande d'Ariane sur iPhone, en lecture et en écriture, par un relais en ligne (opérateur, 12/11)
- Constat de l'intégrateur : une Ariane complète sur iPhone n'est pas faisable (iOS arrête la partie de fond d'une extension, pas de téléchargement ni de clavier, PROBABLE d'après la documentation d'Apple) ; deux Ariane qui écrivent dans ESV en même temps sont dangereuses. Proposé : Ariane reste sur Chrome, l'iPhone devient sa télécommande, synchronisée en direct.
- Questions posées : 1. un relais en ligne par où passent l'état et les ordres (nouvelle sortie de données, D-306) ; 2. des boutons d'action, pas seulement la lecture ; 3. Telegram comme relais. Réponses de l'opérateur, mot pour mot : « 1. Accord établi de ma part par écrit 2. Oui accord 3. Hmm » et « Pas en lecture seule, mais écriture et lecture ».
- Effet : chantier CH-111. Relais : un Cloudflare Worker de l'opérateur (même schéma que `hub/telegram/`), sans Telegram (« Hmm » : pas retenu). Ce qui sort est chiffré de bout en bout avec une clé d'appairage que seuls l'extension et le téléphone connaissent : le relais ne lit ni l'état ni les ordres. Jamais d'adresse, de code projet, d'UUID ni de nom ESV dans ce qui sort. Ordres permis : ceux des boutons du panneau (pause, reprise, arrêt du lot, de la relecture, de la Constellation), par les mêmes chemins et les mêmes gardes que le panneau ; jamais SKIP, jamais une validation ni une pose demandée depuis le téléphone.

## D-346 — Étude de la mauvaise voie en zone d'aiguillage et apprentissage des cuts des Échos des 11 et 12/11 (opérateur, 12/11)
- Constat (ÉTABLI, Écho de la partie 16 du 12/11 contre le lot du 11/11, `banane-data/collections/2026-11-12_v15_echo-partie16/NOTES.md`) : 378 posés, 11 faux de plus de 10 mm, dont 7 de 141 à 312 mm, tous en zone d'appareil de voie signalée en ombre, à écartement normal (mauvaise voie, PROBABLE). La garde de voie en ombre n'en arrête que 2 ; la zone « adv: alerte » seule en différerait 27 bons pour 1 faux. Partie 15 : 31 posés revus, aucun faux de plus de 10 mm.
- Proposé par l'intégrateur : une étude hors ligne, sans toucher aux règles de pose. Réponse de l'opérateur, mot pour mot : « oui lance l'étude et lance l'apprentissage de tous les cuts pouvant être appris, servant à améliorer le calcul de pose d'ariane et sa qualité de pose selon nos nouvelles méthodes. »
- Effet : CH-112 (mauvaise voie en zone d'aiguillage : un signe qui sépare la mauvaise voie de la bonne, chiffré en faux arrêtés et bons bloqués) et CH-113 (apprentissage selon D-222 : cible chiffrée, rejeu du vrai code sur les lots archivés, itération étage par étage ; D-144, D-258 ; tous les cuts apprenables des Échos des parties 15 et 16 du 12/11 et des Échos précédents). Garde-fous inchangés : rien ne change dans l'extension sans accord écrit de l'opérateur, chiffres à l'appui ; les fichiers de décision se livrent en patch, avec la garde de pose et la parité. Il n'y a pas de partie d'examen vierge : tout gain reste PROBABLE (validation croisée par plages) jusqu'à la prochaine séance Écho, qui servira d'examen.

## D-347 — Règle « voie des cuts sûrs » en zone d'aiguillage : en ombre d'abord (opérateur, 12/11)
- Résultat de CH-112 (`chantiers/CH-112/rapport.md`, PROBABLE) : zone `adv: alerte`, décalage latéral des deux rails par rapport au dernier cut sûr à 12 cuts au plus, arrêt si les deux rails vont du même côté au-delà de 100 + 2·g² mm. Rejouée sur 2 505 posés (11/11, 06/11, 05/11, 08/11) : 12 des 17 mauvaises voies arrêtées, 0 des 779 bons jugés bloqués, 13 arrêts en tout. Le terme de courbure a été ajouté après avoir vu deux cuts du 08/11 : seule la prochaine séance Écho fera examen.
- Question posée (choix : observation d'abord, agir tout de suite, attendre l'apprentissage). Réponse de l'opérateur : « Observation d'abord (Recommandé) ».
- Effet : chantier CH-114, la règle en ombre (`voie-sure-ombre`, un événement au journal par cut posé en zone alerte), sans aucun effet sur les poses ni le lot. L'allumage demandera un nouvel accord écrit, après lecture des prochains lots et Échos.

## D-348 — Fin du faux avis « ESV n'a plus le même contrat » en fin de séance (opérateur, 12/11)
- Plainte de l'opérateur, mot pour mot : « j'en ai marre de ce message chaque fois que je finis un truc » (avis : « ce qui a bougé : ecouteurs.loading, ecouteurs.newPart, ecouteurs.railPairSeen, ecouteurs.railPairSelected »).
- Cause (ÉTABLI par le code) : l'empreinte du contrat d'ESV hachait la PRÉSENCE des écouteurs jQuery d'ESV ; ESV les pose et les retire selon l'état de la page, comme la sélection du rail avant H14. Faux changement à chaque « Connecter » qui suit un changement d'état.
- Effet (intégrateur, `src/adapter-page.js`, lecture seule au « Connecter ») : forme 3 de l'empreinte, sans les écouteurs ; leurs nombres restent consignés dans `etat`. Une empreinte gardée sous la forme 2 n'est jamais comparée (pas d'avis au premier « Connecter » après la mise à jour). Restent comparés : les boutons, les classes des rails, jQuery, Potree.

## D-349 — Retour de l'opérateur sur le panneau « Épure » (Vision 15) : nouvelle passe de design (opérateur, 12/11)
- Retour, mot pour mot : « je ne suis plus tout à fait convaincu par cette version, la précédente était peut être plus épuré, là c'est trop sombre. pauvre en animation. pas très convaincu par l'identité visuelle de chaque mode. trop de message d'erreur. trop d'informations pas forcément utiles qui casse l'épuration de l'interface et de son confort visuel ».
- Effet : chantier CH-115, maquettes d'abord (aucune intégration avant le choix écrit de l'opérateur) : plus clair, plus animé, une identité commune plutôt qu'une par mode, moins de messages (seuls ceux qui demandent un geste restent au premier plan), moins d'informations visibles d'emblée. Comparaison avec Vision 14 (« Graphite ») et Vision 15 (« Épure »).

## D-350 — Choix de l'opérateur pour le panneau : direction B « Brume », à retravailler (opérateur, 12/11)
- Choix sur la page de comparaison de CH-115, mot pour mot : « direction B mais c'est un peu clair, ça manque de travail sur l'animation motion design et la modernité de la palette ».
- Effet : CH-115 reprend B : un peu plus sombre (entre B et Vision 15), une palette plus moderne, un vrai travail de motion design ; la couche commune d'épuration de CH-115 reste ; le registre de la Constellation reste visible d'emblée (décision du 01/11). Nouvelle page de comparaison (B et ses variantes) avant toute intégration.

## D-351 — Programme « GCV2.1 » : grands chantiers d'analyse pour la qualité de pose (opérateur, 12/11)
- Demande de l'opérateur, mot pour mot : « J'aimerais que tu lances de gros chantiers d'analyses pour améliorer la qualité de pose d'Ariane et d'apprendre des éléments de corrections apportés des derniers lots échos de ces derniers temps y compris des fausses poses. Réduire la marge d'erreur. Je veux qu'on obtienne un véritable gain comme si c'était une GCV2.1. »
- Constat de départ (ÉTABLI, notes de `banane-data`) : sur les Échos des 11 et 12/11, les fautes graves sont des mauvaises voies en zone d'aiguillage (partie 16 du 11/11 : 7 ; partie 23 du 12/11 : 15) ; ailleurs, des retouches de 5 à 40 mm ; l'apprentissage CH-113 n'a trouvé qu'un faible gain sur les différés ; la règle « voie des cuts sûrs » en garde n'a pas tenu son examen (D-347).
- Effet : trois chantiers en parallèle. CH-116 : corpus jugé commun et banc d'évaluation à validation croisée par lot. CH-117 : la mauvaise voie à sa source, dans le choix du moteur (GCV2), pas seulement en garde. CH-118 : la précision des poses justes (retouches de 5 à 50 mm). Méthode D-222 (cible chiffrée, rejeu du vrai code, itération) ; réglages figés AVANT d'être jugés sur des lots qu'ils n'ont pas vus (leçon de D-347) ; fichiers de décision en patch, garde de pose et parité ; rien ne change dans l'extension sans accord écrit de l'opérateur, chiffres à l'appui ; examen final : les prochaines séances Écho.

## D-352 — Programme « GCV2.1 » en continu : chantiers de gain relancés automatiquement (opérateur, 13/11)
- Ordre de l'opérateur, mot pour mot : « si on ne mesure aucun gain : je veux que tu relances automatiquement des chantiers où l'on recherche de nouveaux gains, amélioration du calcul, pose, etc. pas nouvelles fonctionnalités types : rattrapage ou fonctionnalité en ombre. Les gains doivent être obtenus par amélioration du calcul ou de l'activation d'une puce améliorée au mega cerveau de la gcv2.1. J'ai une tonne de tokens à cramer, donc dépense autant que tu le veux. Carte blanche dans l'execution des chantiers. Relance-les automatiquement. »
- Constat (ÉTABLI, rapports CH-113, CH-116, CH-117, CH-118) : aucun gain allumé. Seul candidat : « C2 + C5 » de CH-117, figé, à juger sur le prochain Écho.
- Effet :
  - L'intégrateur tient un carnet de leviers (`chantiers/PROGRAMME_GCV21.md`) et garde plusieurs chantiers ouverts en parallèle. Quand un chantier se clôt, avec ou sans gain, il en lance un autre sans attendre l'opérateur. Quand le carnet est vide, il en écrit de nouveaux d'après les rapports.
  - Seuls comptent les gains du calcul : choix de la voie, pool d'hypothèses, ajustement de la pose, modèle appris dans le moteur. Pas de rattrapage, pas de fonction en ombre, pas de nouvelle fonction de l'interface.
  - Le budget n'est pas compté : sessions au modèle le plus fort, plusieurs en parallèle (dérogation de l'opérateur à la règle « modèle économique par défaut » de `CLAUDE.md`, pour ce programme).
  - La méthode ne change pas : cible chiffrée écrite avant (D-222) ; réglage figé avant d'être jugé ; validation croisée par lot (un lot n'est jamais jugé par un réglage conçu en le regardant) ; garde de pose et parité ; patch éteint. L'allumage dans une version reste soumis à l'accord écrit de l'opérateur, chiffres à l'appui (D-351), et l'examen final reste un Écho neuf.

## D-353 — La vue de la Constellation est surchargée (opérateur, 14/11)
- Retour de l'opérateur sur la vue « Vers la partie N » de la Constellation (Vision 17), mot pour mot : « J'ai trouvé ça horrible cette surcharge d'information dans l'interface ».
- Ce qu'il a sous les yeux (décrit, sans capture) : la frise des parties, quatre onglets (Pose, Rattrapage, Relecture, Passage), puis deux colonnes de texte : « Bilan par partie » (posés, à poser, corrigés, et pour chaque partie une phrase de trois lignes : fin normale, rattrapage, relecture finie, cuts corrigés sur relus, pourcentage) et « Départs des parties, chiffres d'ESV au départ » (date, heure, invalides, validés, sautés, total par partie, et une note sur le compte « skipped »).
- Effet : CH-115 épure aussi cette vue. Par défaut : la frise, l'état en une ligne et les seuls chiffres utiles au geste suivant ; le détail par partie et les chiffres d'ESV au départ ne s'affichent que sur demande. Rien n'est supprimé du journal ni des exports. Proposition sur la page de comparaison avant toute intégration, avec le choix de palette en attente (D-350).

## D-354 — Palettes Glacier et Sarcelle toutes deux retenues, bascule dans le paquet (opérateur, 14/11)
- Décision de l'opérateur devant la page de comparaison de CH-115 (interface épurée, D-353), mot pour mot : « Je valide glacier et sarcelles ; je veux pouvoir switch entre les deux dans le prochain paquet avant de pouvoir faire mon choix. »
- Effet : CH-115 s'intègre dans le prochain paquet (Vision 18) avec l'épure de D-353 et les DEUX palettes, Glacier et Sarcelle, fond Moyen ; un réglage du panneau bascule de l'une à l'autre sans recharger ; Glacier par défaut (recommandation de l'intégrateur, à changer d'un mot). Le choix définitif de l'opérateur viendra après essai ; l'autre palette sera alors retirée.
- Le registre de la Constellation passe à un clic (écart à la décision du 01/11, signalé à l'opérateur le 14/11 ; sans objection de sa part à ce jour, à confirmer à l'essai).

## D-355 — Levier de voie allumé d'office, ajustement de hauteur à l'essai (opérateur, 14/11)
- Accord écrit de l'opérateur, mot pour mot : « Levier de voie allumé d'office, aj5 à l'essai ».
- **Levier de voie (CH-124, levier N)** : Ariane refuse de poser un cut dont le milieu de la paire est à plus de 75 mm de l'axe de la voie, calculé depuis la trajectoire du véhicule de mesure (liste d'ESV lue avant le premier cut de la partie) ; le cut est différé. Allumé par défaut dans la Vision 18. Chiffres présentés à l'opérateur (ÉTABLI) : octobre 13 refus, 13 vraies corrections ; novembre 29 mauvaises voies sur 29 bloquées ; examen vierge 3 sur 3 ; 0 bonne pose bloquée, 0 décision changée ailleurs ; environ 1 différé de plus pour 125 cuts. Condition posée par l'intégrateur et rappelée à l'opérateur : la parité banc / service worker doit être bonne avant l'intégration. Le levier ne valide rien : il s'abstient (règle « jamais de SKIP » intacte).
- **Ajustement de hauteur (CH-121, aj5)** : hauteur seule, 13 mm au plus, poses validées par la chaîne seulement, voisins inchangés. Dans la Vision 18, ÉTEINT par défaut, avec un réglage pour l'allumer à l'essai ; l'opérateur le juge en Écho avant de le garder. Condition : l'écart de parité de 15 lignes sur le 12/11 p23 doit être expliqué comme antérieur à aj5.
- La reprise après refus (N+ : rechoisir parmi les paires centrées sur l'axe) n'est PAS couverte par cet accord : elle sera jugée et proposée à part.

## D-356 — Modèle et effort des chantiers ajustés à l'intérêt (opérateur, 14/11)
- Ordre de l'opérateur après trois coupures par la limite d'usage (audits 3, 4, 6) : baisser l'effort des chantiers, du maximal à l'élevé ou au moyen, et revenir au modèle courant quand l'intérêt le justifie ; garder le modèle le plus fort là où l'intérêt le justifie aussi.
- Effet : l'intégrateur choisit, chantier par chantier, et écrit pourquoi au programme. Règle : recherche ouverte ou conception difficile = modèle le plus fort, effort élevé ; rejeux, gardes, parités, intégration, interface = modèle courant, effort moyen ou élevé. L'effort maximal n'est plus utilisé sans raison écrite. Remplace la dérogation de D-352 sur ce point.

## D-357 — Finir Ariane 5, puis un plan pour Ariane 6 (opérateur, 15/11)
- Ordre de l'opérateur, mot pour mot : « Très bien finis Ariane 5 et on lancera un plan pour Ariane 6 ». Il répond à la question « Qu'est-ce qu'on pourrait faire pour Ariane 6 ? » et aux trois directions proposées par l'intégrateur (ci-dessous).
- **Ce que « finir Ariane 5 » veut dire** (lecture de l'intégrateur, dite à l'opérateur le 15/11, à corriger d'un mot) : (1) le chantier en cours CH-127 va au bout ; un réglage qui passe ses preuves (garde, corpus, examen vierge, parité) est proposé à l'opérateur, sinon il est clos ; (2) **plus aucun chantier de conception nouveau n'est lancé dans Ariane 5** : la relance automatique de D-352 s'arrête avec CH-127 ; (3) la Vision 18 est suivie sur le terrain : lecture du premier export, correction de tout défaut qu'il montre, choix de la palette et verdict de l'essai d'aj5 par l'opérateur ; (4) mise en ordre : base de la garde de pose rescellée, programme « GCV2.1 » clos avec son bilan, sessions filles archivées, fiche de passation et fiche d'état à jour ; (5) un dernier paquet si (1) ou (3) changent le code, sinon la Vision 18 est la dernière version d'Ariane 5.
- **Directions proposées pour Ariane 6** (15/11, non décidées : matière du plan à venir) : (a) l'axe de la voie au cœur du calcul (chercher les rails autour de l'axe, choisir la voie par l'axe en aiguillage, arbitrer la précision de côté par l'axe) ; cible : les différés (603 sur 4 016 cuts du corpus avec le levier N) ; (b) un seul code de décision pour le banc et l'extension (plus de parité à prouver, plus de défaut invisible au banc) ; (c) relecture ciblée, les cuts les plus douteux d'abord (le temps de relecture de l'opérateur ; non mesuré). À ne pas refaire : le panneau, et les petits leviers appris sur des lots déjà vus. Deux choses décideront de l'ordre : le premier export de la Vision 18 (le levier N se tait-il souvent sur le terrain ?) et ce qui pèse le plus à l'opérateur (cuts posés à la main, relecture, durée des lots).

## D-358 — Repenser le code visuel de l'extension jusqu'au niveau de l'artefact (opérateur, 15/11)
- Constat de l'opérateur après la Vision 18 et sa vidéo, mot pour mot : « En vrai ça me semblait bien plus beau dans l'artefact de Claude que dans l'extension. » Puis l'ordre : « Il faudrait repenser le code (sur tout ce qui concerne l'aspect visuel) de l'extension quitte à l'alourdir temporairement jusqu'à obtenir quelque chose aussi propre et agréable visuellement que l'artefact. »
- Mesuré par l'intégrateur le même jour (ÉTABLI) : à 380 × 640 le vrai panneau est identique à la page validée (1 px près) ; l'artefact montrait le panneau réduit à 73 %, encadré, sur fond clair ; à partir de 500 px de large la mise en page bascule et se dégrade (trace des cuts en boîte d'une demi-largeur presque vide, boutons du pied qui ne prennent plus la largeur) ; en Constellation la vue Orbite porte une seconde tuile de trois lignes absente de la scène validée. La largeur réelle du panneau de l'opérateur n'est pas connue (capture demandée).
- Effet : chantier CH-128 (`chantiers/CH-128.md`), confié à la session de CH-115 : une seule mise en page fluide de 320 à 720 px tirée du dessin validé, un réglage de taille à l'échelle de l'artefact, la seconde tuile réduite, et une page publiée qui fait tourner le VRAI panneau à l'échelle 1, pour que ce que l'opérateur valide soit ce qu'il installe. C'est une exception explicite à « plus aucun chantier nouveau » de D-357 : l'ordre vient de l'opérateur. Le paquet qui en sortira sera le dernier d'Ariane 5 (ou « Vision 19 »).

- **Annulé par l'opérateur le même jour, avant tout lancement**, mot pour mot : « nan pas besoin d'alourdir j'ai testé la vison 18 et c'est top mais je te ferai un retour après une journée ». CH-128 n'est pas lancé (aucune session ne l'a reçu) ; son ticket reste au dépôt comme référence, avec les mesures du 15/11, si le retour de l'opérateur après une journée d'usage le demande. Rien ne change dans le panneau de la Vision 18.

## D-359 — Les sessions passent au modèle le plus fort (opérateur, 15/11)
- Ordre de l'opérateur, mot pour mot sauf le nom du modèle, remplacé par son niveau (`CLAUDE.md` : aucun nom de modèle d'IA dans les fichiers ; retrait fait par l'intégrateur le 17/11, essai `tests/noms-modeles.test.cjs`) : « En [modèle le plus fort] désormais ». La session principale tourne désormais sur ce modèle (changé par l'opérateur) ; les sessions filles en cours (CH-116, CH-127) y étaient déjà. Remplace, pour le choix du modèle, D-356 (l'effort reste choisi chantier par chantier, sans effort maximal sans raison écrite).

## D-360 — Le réglage v4BS-sd (chantier des 17 %) n'est pas intégré dans Ariane 5 (opérateur, 16/11)
- Réponse de l'opérateur à la présentation de l'intégrateur (gain mesuré : 7 différés reposés justes sur 4 016 cuts du corpus, 1 sur les examens vierges, 0 faute ; parité non probante ; recommandation de l'intégrateur : pas de paquet pour lui seul), mot pour mot : « Ok on oublie ».
- Effet : v4BS-sd (CH-123, rejugé sous N par CH-127) n'entre pas dans Ariane 5 ; aucune Vision 19 pour lui. Ses patchs et mesures restent sur `chantier/CH-123` et `chantier/CH-127` ; la méthode (rails cherchés sur le côté, paire à l'écartement de référence, seulement sur les différés, sans ricochet) passe au plan d'Ariane 6, où la génération autour de l'axe l'englobera. La Vision 18 reste la dernière version d'Ariane 5, sauf si le retour de l'opérateur sur le terrain demande un correctif.

## D-361 — Retour de l'opérateur sur la Vision 18 en usage réel : panneau et télécommande (opérateur, 16/11)
- Retour de l'opérateur avec deux captures de son panneau (environ 600 px de large). Mot pour mot, l'essentiel : « le design de l'interface est bon mais dans l'identité visuelle de certaines pages, il y a des choses qui me plaisent pas, par exemple, la disposition des éléments… » ; la case rouge de l'avis de relecture « me plaît pas, ce n'est pas plaisant visuellement » ; le titre détaillé de la relecture est « trop long et pas intéressant […] je préférerais « Relecture en cours » tout simplement » ; « un affinement à faire niveau police ? » ; réglages à retirer de l'écran : clic du mode rapide (toujours « Comme avant »), passage de l'Aurore (toujours allumé), série de cuts (toujours éteinte), rattrapage (toujours allumé) ; « le nombre d'exemples d'apprentissage à jour ? » ; « ajouter la troisième palette « Signal » qu'on avait avant » ; les détails techniques « n'ont rien à voir avec aucune palette ». Télécommande : « le lien du service worker pourrait y figurer par défaut. On pourrait laisser plus de pouvoir et de visibilité sur la télécommande, comme visiter les différents onglets avec l'UI/UX identique à l'extension ».
- Effet : chantiers CH-129 (panneau, confié à la session de CH-115) et CH-130 (télécommande), lancés le 16/11. Exception à « plus aucun chantier nouveau » de D-357 : l'ordre vient de l'opérateur. Les quatre réglages retirés de l'écran gardent exactement leur valeur actuelle ; la deuxième passe continue d'écrire, plafonnée à 10. L'adresse du relais, qui contient le nom de l'opérateur, n'entre jamais dans le dépôt. Le paquet qui en sortira sera la Vision 19.

## D-362 — Constellation : les statistiques de parties sortent de la fenêtre, derrière un bouton à icône (opérateur, 16/11)
- Retour de l'opérateur sur l'onglet Constellation de la Vision 18 (capture, environ 600 px, détails « Bilan et départs » ouverts), mot pour mot : « ça je trouve que c'est toujours autant bordelique ; il y a des informations qui ne sont pas nécessaires dans la fenêtre comme les stats de parties qui est déjà dans les réglages (d'ailleurs c'est quand même mieux avoir un bouton pour ça direct dans l'interface mais pas collé aux autres onglets avec un icône) et visuellement ça pourrit l'identité visuelle ».
- Effet : ajouté à CH-129. Les tuiles « Bilan par partie » et « Départs des parties » quittent l'onglet Constellation ; elles s'ouvrent par un bouton à icône dans l'interface, séparé de la rangée d'onglets ; l'écran Constellation garde la tuile d'état seule (partie, chaîne des parties, phrase courte). Rien n'est retiré du journal ni des exports ; aucun ordre retiré.

## D-363 — La deuxième passe passe au cut suivant après un refus avant toute écriture (opérateur, 17/11)
- Constat de l'intégrateur sur le premier lot de terrain de la Vision 18 (16/11, ÉTABLI) : en partie 27, la deuxième passe s'est arrêtée au premier cut (3049, « cible hors de la vue : cette passe ne déplace pas la vue ») ; 0 écrit sur 10 demandés. Question posée : « veux-tu qu'elle passe au cut suivant quand un refus arrive avant toute écriture ? Toujours 10 au plus, et un incident après écriture l'arrêterait toujours. » Réponse de l'opérateur, mot pour mot : « oui ».
- Effet (remplace sur ce point « arrêt au premier refus » de D-237) : un refus rendu AVANT que la passe ait rien envoyé à ESV (cut vert ou traité dans la liste, passage au cut non confirmé, cut atteint par un saut, pose d'ESV changée, cible bloquée, commande refusée, cible hors de la vue) fait passer au cut suivant. Tout le reste arrête la passe comme avant : lecture impossible, nuage absent, refus après la pose (pose non vérifiée, validation refusée avant l'envoi, pose remise), validation incertaine, « Arrêter », lot changé. Le plafond ne bouge pas : les 10 premières poses décidées sont tentées, un refus prend sa place parmi elles. La passe qui a parcouru sa liste avec des refus se dit arrêtée sur le dernier refus, comme avant, et « Relancer » reste offert pour les cuts refusés. La reprise après un redémarrage du service worker repart après le dernier cut refusé, jamais sur lui. Le banc fidèle (`BANC_PASSE_PLAFOND`) suit la même règle.

## D-364 — Passage progressif de la production et du développement à OpenCode (opérateur, 17/11)
- Ordre de l'opérateur, mot pour mot : « J'ai souscris à un abonnement OpenCode et l'objectif c'est de le lui, progressivement léguer toute la production et tout le développement. Tu piloteras toujours la direction à prendre sur ce mois. Mais au fur et à mesure c'est OpenCode qui aura la main à 100 %. »
- Réponses de l'opérateur aux deux questions de l'intégrateur (17/11) : accès aux données « Tout, dès maintenant » (dépôts `banane` et `banane-data`, exports, journaux et nuages compris ; les données lues partent chez le fournisseur du modèle choisi dans OpenCode) ; mode : « Il tourne sur un VPS je peux le connecter à github et tout ce que tu veux ».
- Effet : **D-306 est levée pour OpenCode seulement** (les autres services externes restent exclus). Tous les autres interdits de `CLAUDE.md` tiennent pour OpenCode comme pour Claude (aucun nom d'opérateur, code projet, adresse ESV, UUID ni capture dans `banane` ; jamais SKIP ; plafond de 10 de la deuxième passe ; pas de réécriture d'historique ; aucun nom de modèle d'IA dans les fichiers ; l'adresse du relais jamais dans le dépôt). Ce mois-ci, Claude reste intégrateur et décide de la direction ; OpenCode prend la main par étapes (plan : `fiches/PASSATION_OPENCODE.md`), jusqu'à 100 %. Canal d'OpenCode : le hub (`node tools/hub.cjs dire --de opencode …` sur la pull request du chantier). Règles d'OpenCode : `AGENTS.md`.

## D-365 — OpenCode attend : d'abord clore Ariane 5.0 (opérateur, 17/11)
- Ordre de l'opérateur, mot pour mot : « attends on fera pas ça tout de suite pour le moment, on doit clore ariane 5.0, le pousser sur le git et résoudre tous les bugs potentiels ou ceux que je rencontre ». Puis : « Par exemple l'UI UX je ne suis toujours pas satisfait aussi ».
- Effet : le passage à OpenCode (D-364) est suspendu ; ses fichiers restent au dépôt (`AGENTS.md`, `fiches/PASSATION_OPENCODE.md`, `chantiers/CH-131.md`) pour plus tard. La priorité est la clôture de la 5.0 : bugs rencontrés ou trouvés, interface jusqu'à satisfaction de l'opérateur, puis la 5.0 mise sur la branche principale du dépôt (`main`, aujourd'hui à la 4.9.0), sur accord de l'opérateur pour la manière.

## D-366 — Choisir le cut de départ et de fin d'une relecture (opérateur, 17/11)
- Demande de l'opérateur, mot pour mot : « Ce que je voulais dire, c'est que je trouve qu'il serait pas mal d'ajouter le fait de pouvoir sélectionner le cas de départ et de fin d'une lecture. Quand on clique sur pause, il y a une petite console dans le mode orbite car j'ai déjà rencontré un problème où on a plusieurs queues d'affilée sans point et donc la relecture bug et impossible d'effectuer une relecture » (« cas » et « queues » : cut et cuts, dictée) ; ce qui est arrivé : « Le lot s'est arrêté ».
- Effet : chantier CH-133 (bornes de la relecture dans l'écran de pause et d'arrêt ; ne plus rester bloqué sur une vraie zone sans points). Écarter un cut veut dire ne pas le relire : aucune écriture nouvelle, jamais SKIP.

## D-367 — Clôture de la 5.0 : aj5 allumé par défaut, étude des fautes de la deuxième passe, validation de l'interface (opérateur, 17/11)
- Réponse de l'opérateur aux propositions de l'intégrateur après le lot du 17/11 après-midi (poses à 10 mm ou moins 86,5 % aj5 éteint, contre 92,7 % le 16/11 aj5 allumé ; écart vertical dominant sur 24 des 41 poses à plus de 10 mm ; SUPPOSÉ, lots différents), mot pour mot : « Pour la clôture de la 5.0 Je valide tes points allumer la A5 par défaut. Et de regarder Leila qui a trompé et j'ajoute un dernier point. C'est celui de la validation de l'IUX » (« A5 » : aj5 ; « Leila » : le motif ; « l'IUX » : l'UI/UX, dictée). Puis : « Oui et j'aimerais que la relecture le fait de choisir son début, et sa fin, soit possible si je fais pause, ou si s'est arrêté après un bug » (précise D-366).
- Effet : (1) **aj5 allumé par défaut** : sans choix gardé, l'ajustement de hauteur est allumé (réglage figé `AJ_ESSAI` de CH-121, inchangé, celui que l'opérateur a fait tourner le 16/11) ; « coupé » choisi et gardé reste coupé ; le calcul ne change pas. (2) Étude des poses fausses de la deuxième passe (16/11 : 25/2128, 26/2040 ; 17/11 : 6/7092, 12/1340, 13/8969) : quel motif l'a trompée. (3) La 5.0 n'est close qu'avec l'interface validée par l'opérateur (CH-132 ou suite). (4) CH-133 : bornes de la relecture en pause ET après un arrêt sur un défaut.

## D-368 — Clôture de la 5.0 : interface A, vue « fil » dans Orbite, interface alternative « Cadran » (Figma), recette totale, la 5.0 sur main (opérateur, 17/11 au soir)
- Mots de l'opérateur : « Pour les 3 directions je choisi la A mais pour orbite je voudrais un bouton qui affiche la vue du lot orbite de l'affichage C » ; « pour l'interface alternative dans les paramètres je voudrais que ce soit celle ci : [prototype Figma, page « Direction A — Cadran »] En l'adaptant aux nouveaux boutons et affichages (comme l'historique des validés skipped invalid, constellation, aurore etc...) » ; « La mesure de la règle branche sera pour Ariane 6 » ; « Non je n'ai pas éteint aj5 » ; « Tu auras mon accord pour mettre 5.0 sur la branche main » ; « je veux que tu fasses tous les tests possibles et imaginables pour pas que je me retrouve avec des bugs fonctionnels ou même d'affichages. Tu peux utiliser tous mes tokens et [le modèle le plus fort de la famille récente] en programmant les relances de sessions toute la nuit. Demain matin je veux que ce soit parfait. »
- Effet : CH-134 (direction A « Instrument » par défaut, avec dans Orbite un bouton qui montre la vue « fil » du lot de la direction C) ; CH-135 (interface alternative « Cadran », tirée du prototype Figma, choisie dans les Réglages, adaptée à tous les écrans d'aujourd'hui) ; CH-136 (recette totale : tous les essais, relecture adverse de tout ce qui a changé depuis la Vision 18, et d'abord : **aj5 était éteint le 17/11 alors que l'opérateur l'avait allumé le 16/11 et ne l'a pas éteint** : un réglage perdu, à expliquer) ; la règle « branche » de la deuxième passe passe au plan d'Ariane 6 ; à la fin de la clôture, la 5.0 va sur `main` (avance simple) avec l'étiquette `v5.0`, accord donné. Sessions de nuit au modèle le plus fort de la famille récente, relancées par l'intégrateur.

## D-369 — Dessiner la vraie interface dans Figma, avec ses animations (opérateur, 17/11 au soir)
- Mots de l'opérateur : « n'oublie pas de dessiner la véritable interface sous Figma en gardant des animations aussi bien faites que sous la maquette » ; « (celle de Glacier j'entends) ».
- Effet : une fois CH-134 fini (direction A par défaut, vue fil), l'intégrateur dessine dans Figma les écrans réels du panneau en palette Glacier, avec un prototype animé (transitions entre états, à la manière de la maquette « Direction A — Cadran » et de son tableau des gestes de mouvement). Les sessions de nuit n'ont pas l'accès à Figma : c'est l'intégrateur qui le fait.

## D-370 — L'interface de la 5.0 est validée ; la 5.0 va sur main (opérateur, 18/11 au matin)
- Contexte : après la nuit de clôture (CH-133 à CH-136 intégrés ; interface « Instrument » par défaut avec la vue fil, interface « Cadran » au choix dans les Réglages ; dessin Figma de l'interface réelle avec son prototype animé, D-369), l'intégrateur a laissé `main` et l'étiquette `v5.0` en attente de la validation de l'interface demandée par D-367 (3).
- Mots de l'opérateur, après avoir consulté le dessin Figma : « Je valide l'interface ».
- Effet : la condition (3) de D-367 est remplie ; la 5.0 est close avec la Vision 20. Selon l'accord de D-368, la 5.0 va sur `main` avec l'étiquette `v5.0`. `main` porte une retouche de documents de la 4.9 absente de l'histoire de la 5.0 : une avance simple n'est pas possible telle quelle ; la manière de rejoindre `main` a été demandée à l'opérateur, qui a choisi, mot pour mot : « Fusion, la 5.0 l'emporte » : `main` est fusionnée dans la 5.0 en gardant entièrement les fichiers de la 5.0 (la retouche de documents de la 4.9 est écartée, sans objet sur la 5.0 dont l'essai des noms de modèles passe), puis `main` avance simplement sur la 5.0 et reçoit l'étiquette `v5.0`. Aucune histoire n'est réécrite.

## D-371 — L'interface alternative devient « Riche » (maquette Signal) ; « Instrument » s'appelle « Glacier » ; le compteur des cuts appris est mis à jour (opérateur, 18/11)
- Mots de l'opérateur, après la clôture de la 5.0 : « en vrai à la place de cadran je préférerai ce panneau : [fichier Figma « Ariane Signal 5.0 — interface et mouvement », page « Écrans »] » ; à la question Sobre ou Riche : « je préfère riche » ; à la question de la place : « instrument par défaut » ; puis « instrument à renommer en glacier » ; et « le nombre de cuts appris à mettre à jour ».
- Effet : CH-137 : l'interface « Riche » (le « Fil d'Ariane » et le bloc « Cadence » de la maquette) remplace le Cadran comme interface alternative choisie dans les Réglages ; l'interface par défaut reste celle de CH-134, renommée « Glacier » ; le Cadran est retiré (il reste dans l'histoire du dépôt). CH-138 : le compteur des exemples d'apprentissage (`datasets/compteur-gcv2.json`, réglage « Exemples d'apprentissage », arrêté au 19/10) est recalculé avec tous les Échos archivés depuis. Version suivante : Vision 21, sur le tronc ; `main` reste à la 5.0 jusqu'à la prochaine décision.

## D-372 — L'interface alternative suit la planche « Q4 sombre (mix strict) », pas la finition « Riche » ; des écrans neufs pour les onglets que la maquette n'a pas (opérateur, 18/11)
- Mots de l'opérateur, après D-371 : « je t'interrompt une dernière fois mais c'est celle ci que je préfère pour l'interface alternative : [fichier Figma « Ariane Signal 5.0 — interface et mouvement », page « CH-024 · Signal mix »] » ; à la question de la planche : « Q4 sombre mix et bien sûr il faut créer de nouvelles interfaces pour les nouveaux onglets ».
- Effet : remplace D-371 sur un seul point, la maquette de l'interface alternative : la variante s'appelle « Mix » (valeur gardée `mix`) et suit la planche « Q4 sombre (mix strict) » (export : banane-data `maquettes/figma-signal-mix-q4/`) ; la finition « Riche » est abandonnée. Le reste de D-371 tient : « Glacier » (ex-Instrument) par défaut, Cadran retiré, compteur des cuts appris mis à jour (CH-138). Les onglets et écrans que la planche ne dessine pas (Constellation et son bilan, Aurore, Réglages, vue fil, relecture en cours et bornes, et les autres) reçoivent des écrans neufs dans le même style. Chantier : CH-137.

## D-373 — Passation complète à OpenCode et plan de développement d'Ariane 6 (opérateur, 18/11)
- Mots de l'opérateur, le 18/11 après la clôture de la 5.0 : « prépare aussi la passation complète vers opencode » ; puis « le plan de dev d'ariane 6 ».
- Effet : la condition de D-365 (clore la 5.0) est remplie par D-370 ; la passation de D-364 est préparée en entier : `fiches/PASSATION_OPENCODE.md` réécrite (rôle par étape, préparation du VPS, carte du dépôt, chantier, version, terrain, pièges mesurés, état, premier message à donner à OpenCode), `tools/vps-pret.cjs` (la machine est-elle prête, sans jamais afficher l'adresse du relais ni les motifs), CH-131 refait sur la Vision 20 (CRC de référence `chantiers/CH-131/crc-vision20.txt`), `AGENTS.md` à jour. Le plan d'Ariane 6 est écrit en **proposition** (`fiches/PLAN_ARIANE_6.md`) : lot A mesurer (règle « branche », ancre muette, inconnues de la 5.0, ce qui pèse à l'opérateur), lot B un seul code de décision, lot C l'axe au cœur du calcul, lot D relecture ciblée ; rien n'en est décidé avant la validation écrite de l'opérateur. L'étape 1 d'OpenCode (CH-131) commence quand l'opérateur dit le VPS prêt. CH-137 et CH-138 restent chez Claude (Vision 21).

## D-374 — Les écrans neufs de l'interface Mix sont validés (opérateur, 18/11)
- Après la page des écrans neufs de CH-137 (Constellation et son bilan, Aurore, Réglages, menu, vue fil, relecture et bornes, rattrapage, Écho sans séance, détails techniques, bandeau « Réglages neufs », en sombre et en clair) et la page de comparaison avec la planche Q4, mot de l'opérateur : « je valide ».
- Effet : CH-137 finit sans changer ces écrans, sauf un point laissé à l'intégrateur (lecture de l'intégrateur, réversible d'un mot) : en Constellation « En cours » et « Passage », « Suivre dans Orbite » devient l'action pleine, comme la planche qui en a une par état ; mêmes ordres, même ordre des boutons. Puis maquette ESV, essais du panneau en Glacier et en Mix, intégration dans la Vision 21.

## D-375 — Tout est confié à OpenCode (opérateur, 18/11)
- Contexte : quota de l'opérateur presque épuisé (5 heures : 91 % ; semaine : 96 %, réinitialisée le dimanche à 21 h) ; CH-137 et CH-138 arrêtés proprement par l'intégrateur. Mot de l'opérateur : « on confie tout à opencode ».
- Effet : les étapes 2 à 4 du passage (`fiches/PASSATION_OPENCODE.md`) sont levées : après CH-131, OpenCode est l'intégrateur, avec la main entière (tickets, intégration, verify, paquets, avance du tronc). Premier travail après CH-131 : la Vision 21 (`chantiers/VISION-21.md` : CH-137 et CH-138, avec ce qui reste à prouver). Tous les interdits de `CLAUDE.md` tiennent. Claude relit à la demande de l'opérateur. `CLAUDE.md` et `AGENTS.md` mis à jour.

## D-376 — La 5.0 officielle est la Vision 21 (opérateur, 19/11)
- Mot de l'opérateur après son essai de la Vision 21, six contrôles tous bons (Glacier par défaut ; Mix sans recharger ; choix gardé après F5 ; écrans neufs ; toutes les commandes de l'interface ; lot réel en Glacier) : « c'est bon », « on y go », puis « la 5.0 officielle est la Vision 21 (donc main et l'étiquette v5.0 passent dessus) ».
- Effet : `main` et l'étiquette `v5.0` désignent la Vision 21. L'ancien point de `v5.0` (Vision 20, commit `a19c5ed5`) reste dans l'historique du dépôt, et le paquet de la Vision 20 reste réinstallable. Le paquet officiel est celui dont `BUILD` porte le commit de la version ; il n'est ni dans un commit ni dans une publication (il porte l'adresse du relais).
- Relais de la télécommande : pas encore redéployé à cette date. Mesure du 19/11 : la page servie fait 24 465 octets et ne porte pas les quatre onglets ; celle du dépôt (`telecommande/telephone.html`, Vision 21) en fait 19 459. Le déploiement demande le jeton Cloudflare de l'opérateur, remis hors conversation (`telecommande/INSTALLATION.md` § G).

## D-377 — Le relais se déploie par GitHub Actions, jeton en secret de dépôt (opérateur, 19/11)
- Mot de l'opérateur : « non je ne peux pas avoir node sur mon poste », puis « je ne peux pas utiliser charlie ». Les deux voies de `telecommande/INSTALLATION.md` § G (Node.js sur son poste ; jeton remis à une session dans le cloud) sont donc fermées : le jeton Cloudflare ne passe par aucune conversation, et rien ne doit être installé sur son poste.
- Effet : `.github/workflows/relais.yml` déploie `telecommande/` avec `wrangler` 4, déclenché à la main (confirmation « deploy »), avec le secret de dépôt `CLOUDFLARE_API_TOKEN` que l'opérateur pose et supprime lui-même. Le workflow nettoie le jeton des blancs collés avec, refuse tôt un contenu qui n'est pas un jeton (il en dit alors la longueur, les classes de caractères et les valeurs décimales des octets étrangers, jamais le contenu), et masque l'adresse du relais dans sa sortie.
- Mesuré au passage : premier run en échec (`Headers.set: "***" is an invalid header value`, jeton collé avec un blanc), deuxième en échec (le secret contenait autre chose qu'un jeton — l'opérateur avait collé la mauvaise commande), troisième **réussi** : page servie 19 459 octets, identique au dépôt ; `signal-rendu.js` 122 841 et `panel-signal.css` 94 088, identiques au dépôt. Le nom du Worker, l'appairage et la clé ne changent pas.
- Non fait : rien n'a encore été vu sur un vrai iPhone ; le contrôle des quatre onglets et du « schéma 2 » reste à faire par l'opérateur.

## D-378 — Ariane 6 démarre : plan validé, tronc `ariane6`, conception confiée à un modèle plus fort (opérateur, 19/11)
- Mot de l'opérateur : « ok démarrons le sur un modèle intelligent ? », puis, aux deux questions posées : le plan d'Ariane 6 (`fiches/PLAN_ARIANE_6.md`) et son ordre **A → B → C → D** sont validés **tels quels** ; le tronc d'Ariane 6 est une **branche neuve `ariane6` partie de la Vision 21**, `claude/50-test17` restant le tronc de la 5.0 pour ses correctifs ; le but chiffré est celui du § 3 : différés **sous 5 % puis sous 3 %** des cibles d'un lot, **mesurés sur des lots non vus**, avec **0 mauvaise voie de plus** et **0 pose juste perdue** (point de départ ÉTABLI : 603 différés sur 4 016 cuts, 15,0 %).
- **Conception** : l'opérateur demande que la conception d'un lot soit portée par un modèle plus fort que celui de la session d'intégration ; elle est confiée en sous-agent, sur un brief écrit (ticket de chantier), et l'intégrateur garde le siège de D-375 : il écrit les tickets, relit, fusionne, passe le verify et fabrique les paquets. Le nom du modèle n'est écrit nulle part dans le dépôt (règle des noms de modèles) ; il est dans la conversation et dans l'historique de la session.
- **Premier chantier** : CH-139 = lot A1 (la deuxième passe et le motif « branche »), sur `chantier/CH-139` partie de `ariane6`. Aucun code livré dans A1 : une mesure, un tableau, une proposition chiffrée.
- Ce qui n'est **pas** décidé par cette entrée : rien du lot B (un seul code de décision) ni du lot C (l'axe), qui restent des propositions à valider après les mesures de A ; et les quatre points de « en attente d'une décision écrite » du plan (§ 4) restent en attente.
- Risque dit à l'opérateur le 19/11, non levé : `ARIANE_MOTIFS_INTERDITS` n'est toujours pas posé sur le VPS ; le lot A dépouille des exports de terrain, et seuls les quatre motifs publics sont contrôlés.

## D-379 — Les parties du lot du 18/11 restent réservées : le juge est préservé (opérateur, 19/11)
- Question posée à l'opérateur, deux voies chiffrées : garder les parties 6 à 15 du lot du 18/11 **réservées**, ou les passer en apprentissage en consommant le juge. Réponse : « je choisis A » — **elles restent réservées**.
- Effet : `datasets/manifeste-parties.json` **n'est pas modifié**. Les 96 corrections et les 378 cuts apprenables de ce lot entrent dans le fichier du compteur (`etat: en-file`), mais **aucun entraînement ne se fait dessus** ; l'entraînement continue sur les parties déjà ouvertes (projet 1 : 17, 24, 29, 12, 13 ; projet 11 : 10, 13, 14, 15 ; etc.).
- Ce qui a motivé le choix, mesuré : 59 corrections sur 92 passent les critères de revue (référence présente, statut complet, paire comparable, une intention, déplacement ≥ 1 mm) ; déplacement médian **6 mm** ; sur les 8 parties réservées jugées (50 cuts), le rappel atteignable passe la porte (**78,6 %** des 14 corrections de plus de 10 mm ont une hypothèse à 10 mm, 100 % au moins un rail) ; et la capture est le vrai goulot : **82 cuts sur 451** ont un LiDAR complet, 33 corrections sont rejetées pour paire non comparable.
- Ce que A préserve : la seule mesure honnête sur des lots non vus de la Vision 20 — le manifeste note qu'après D-322 il ne reste plus de partie d'examen vierge.
- Ce que A coûte : 96 corrections de précision (médiane 6 mm) n'entrent pas en entraînement maintenant ; elles restent en file et dans le décompte.

## D-380 — Clôture du lot A, maintien de l'architecture hybride (Lot B en tête), et élargissement du programme d'Ariane 6 aux pistes mesurées sur les journaux des 17–19/11 (opérateur, 19/11)
- Mots de l'opérateur après la clôture du lot A (CH-139, CH-142, CH-143, CH-144) et de F2 (CH-141) :
  - sur la question des langages (« demande à b de tester différents langages (en javascript, rust, C++...) »), après rappel des mesures de D-295 à D-300 (JS nettoyé 177 ms, tout WASM 200 ms, hybride JS + LiDAR Rust 128 ms ; calcul médian en relecture 211 ms), choix explicite « `1.` » : garder l'architecture hybride actuelle et suivre l'ordre prévu (Lot B en tête, puis C et D) ;
  - sur le programme d'Ariane 6 : « `on peut rajouter chaque point au programme mais je voudrais que tu explore d'autres possibilités encore` », puis « `oui` » aux six nouvelles pistes mesurées sur le journal du 19/11 (1 193 cuts), suivi de « `Oui. [...] je veux que tu m'ajoutes cette nouvelle analyse et que tu fasses tout ce que tu viens de me suggérer puis que tu m'analyses d'autres lots sous vision 21 que l'on pourrait étoffer dans le plan de développement d'ariane 6` » après l'analyse approfondie du code et des deux sessions Vision 21 du 19/11 (parties 28 à 36 le matin, 1 193 cuts + 4 522 relus + 15 Échos ; et partie 1 l'après-midi, 363 cuts + 640 relus).
- Effet sur `fiches/PLAN_ARIANE_6.md` :
  - **Lot A clos (19/11)** : A1 (CH-139 : passage « branche » gardé, ancre 29 → 0 au-delà de 50 mm), A2 (CH-142 : ancre muette sur 2,8 % des cuts posés, C1/C2 avant C5), A3 (CH-144 : cut 2475 déjà `valid` avant Maj+Espace ; essais fragiles non reproduits en 52 passages ; Glacier/vue fil/Mix hors de portée sans terrain), A4 (CH-143 : 72 lots, 8,2 h de pose, 0 cut posé à la main, 6,4 h de relecture active dont 78,6 % en visites sans correction → **le lot D s'ouvre**), F2 (CH-141 : rien à toucher en 5.0, porté à B/D).
  - **Lot B enrichi (0 décision changée, sorties géométriques identiques au bit près)** :
    - **B1** : Un seul code de décision partagé entre le banc (`tools/`) et le service worker (`background.js` / `src/`), 0 décision changée sur tout le corpus (garde et parités vides).
    - **B2** : Supprimer le recalcul redondant de V4.6 par capture (`src/gcv1-shadow.js` l. 413 et 585), activer l'élagage exact au bit près de CH-065 sur V4.6 (`src/geometry.js`, déjà prouvé par `Object.is` sur 4 647 nuages dans `tests/ch065-geometrie-elaguee-2.test.cjs`), et mémoïser par `WeakMap(pointsSceneRelative, rail)` le gabarit et la projection des points dans `src/placement-convention.js` (`bandOffsets`). Mesuré sur le 19/11 (ÉTABLI) : le matin (1 193 cuts), sur 1 977 s d'`analysis-envelope`, `v46-pair-complete` (351 s, non lu par la décision d'Orbite) + `v46-scientific` (699 s, 5 284 appels, jusqu'à 52/cut sur rails translatés) prennent 1 050 s (53 %), tandis que la relecture (4 522 cuts) consomme 1 860 s (31,0 min) de calcul JS et la 2e passe 285 s ; l'après-midi (partie 1, 363 cuts + 640 relus), `analysis-envelope` prend 711,4 s dont 309,6 s en V4.6 (2 112 appels, jusqu'à 48/cut) et 227,5 s de calcul en relecture. Gain attendu : −25 à −35 min de CPU par session type, 0 bit géométrique changé.
    - **B3** : Alléger le transfert IPC et le stockage par cut sans changer un seul point lu — (a) capture légère en relecture et 2e passe (où le nuage n'est pas exporté : retirer les champs inutilisés par la géométrie, ~250 Ko au lieu de 1,31 Mo) et estimation arithmétique de la taille du message au lieu du double `JSON.stringify` dans `adapter-page.js` et `bridge.js` (7,52 Go transférés le 19/11 matin, 295 s de sérialisation page→pont + 155 s pont→SW en lot) ; (b) garder le nuage en mémoire du SW entre `analyze`, `observeLot` et `commandLot` au lieu de 3 `store.getCloud` IndexedDB par cut ; (c) replier les événements `adapter-progress` (69 671 événements le 19/11 matin, 40,9 % du journal) en un résumé par commande et espacer `reprisePoser` en relecture.
  - **Lot C enrichi** (ordre issu de A2 : C1/C2 avant C5) :
    - **C0 (jugement sur Échos des leviers d'ombre déjà codés — mesuré le 19/11 sur parties 28 à 33 et partie 1)** :
      - `serrage-lot-ombre` (136 cuts le matin, 54 sur partie 1) : confronté aux 60 cuts revus en Écho (parties 28–33), il **dégrade l'écartement sur 38 cuts contre 14 améliorés** (erreur moyenne d'écartement 2,57 → 3,84 mm) parce qu'il force 1 435 mm sur des coupes que l'opérateur valide sans bouger entre 1 428 et 1 441 mm → **écarté en l'état** (ne pas activer sans référence locale stricte et modulation par la courbure) ;
      - `voie-b1-ecart-ombre` (84/128 posables le matin, 21/51 sur partie 1) : sur les 15 différés restants corrigés par l'opérateur en Écho (parties 28–33, déplacements de 69 à 241 mm), sa pose tombe à 62–247 mm de l'opérateur (un seul cut à 13,8 mm) car en début de grappe décalée il accroche la mauvaise voie → **ne jamais l'activer sans la graine et la garde de l'axe de trajectoire (C1)** ;
      - `garde-voie-ombre` : 3 coupes > 15 mm le 18/11, **0 le 19/11 matin** (1 108 poses), mais **9 coupes signalées sur la partie 1** le 19/11 après-midi (cuts 7, 246, 278 et grappe 310–317 jusqu'à 1 468,6 mm contre 1 445,4 mm de référence) ;
      - `garde-apres-differe-ombre` : 30 cuts sur 47 le matin, 30 sur la partie 1.
    - **C1 (`gA`)** : génération du pool et graine de `pairesRecentrees` autour de l'axe de trajectoire (englobant `v4BS-sd` et `voieListe`), pour attaquer les 83 % de refus de GCV2 L1 (`depart-le-plus-probable` + `sans-approche` + `plus-de-150-mm`, confirmés sur partie 1 : 23 des 28 refus L1) et la grappe de 11 différés d'ADV de la partie 30 (cuts 195–205, décalés de 87 à 241 mm).
    - **C2 à C5** : choix de la voie par l'axe en aiguillage (sur les 892 poses d'Orbite des parties 28–33 revues en Écho : **0 mauvaise voie > 50 mm**, 1 seule pose entre 15 et 50 mm au cut 28/6555 à 34,0 mm par `gcv2-l1`, et 7 entre 10 et 15 mm ; sur la partie 1, **11 refus de l'ancre N** ont protégé le lot), travers et fenêtre de `placement-convention.js` (`bandOffsets`) centrés sur la pose candidate et départagés par l'axe (CH-125), N+ (rechoisir sur le pool restreint aux 11 refus d'ancre de la partie 1 et aux 2 du matin), ancre moins muette (cap `TrajAzimuth` de la liste d'ESV sur les parties rectilignes).
    - **C6** : réentraînement de la GCV2 sur les 6 956 cuts corrigés / 18 548 apprenables (hors parties réservées par D-379) en intégrant l'écart à l'axe (`ecartAxeMm`) comme trait natif du modèle.
  - **Lot D ouvert et détaillé** (relecture ciblée, vitesse de capture/pose et frictions de session) :
    - **D1** : Filtrer/trier les visites de relecture par `liste-memoire.js` (39 parties sur 40, 6 bords à 0,1 mm) et les signaux du lot pour éliminer la majorité des visites sans correction (4 057 / 4 522 le 19/11 matin, 578 / 640 sur la partie 1).
    - **D2** : Garde de confiance en relecture (F2, CH-141) — distinguer la sentinelle `0` non calibrée (S1) d'une confiance réellement basse.
    - **D3** : Ne plus attendre 6 s ni arrêter la Constellation en « correction incertaine » sur un cut déjà `valid` inchangé (A3, cut 2475).
    - **D4** : Changement de partie direct (`suivant-dernier`) en Constellation quand Ariane sait qu'elle a laissé des différés (8 refus sur 8 parties à différés le 19/11 matin) ; passer `pilote.modeRapide` de `'echantillon50'` à `'toujours'` (−8,4 min sur les 124 captures témoins à 3,92 s contre 180 ms en rapide) ; utiliser `selectImage` + `gauche-recentre` dans `poserPuisVerifier` en relecture et 2e passe (`apply` : 695 ms → ~45 ms, −5,4 min, 0 clic hors canevas).
    - **D5 (défaut critique découvert sur le premier lot de la partie 1, cut 35)** : fiabiliser `deplacerVue` et supprimer l'aller-retour de `preVol` — au cut 1/35 (`ndcAvant = -1,023`), le pré-vol (`amenerDansLaVue`) a réussi en 1 734 ms puis remis la vue, mais lors du second glisser dans `apply()`, la caméra d'ESV a basculé en Y (`ndcApres = [0.337, -10.32]`, `gain = 38.984`) après que le rail gauche avait déjà été posé, arrêtant tout le lot en `ERROR` (« État à réconcilier »). Correctif : (1) supprimer le double déplacement `preVol` (−180 s le matin, −44 s sur partie 1) ; (2) dans `apply()`, amener et vérifier la vue des cibles hors-vue (ou poser d'abord le rail hors-vue) **avant** de cliquer le rail déjà dans la vue, et si un glisser dérive anormalement (`|ΔndcY| > 0,5` pour `py = 0`), remettre la vue par `select(side)` et différer proprement le cut **sans qu'aucun rail n'ait été déplacé** (0 lot arrêté en `ERROR`).
    - **D6 (2e passe des différés et restes d'ancre)** : autoriser `deplacerVue` dans `passeDiffPoser` (10 refus sur 10 pour `cible hors de la vue` en partie 34 alors que 22 poses étaient décidées), compter le plafond `ecritureMax: 10` uniquement sur les cuts réellement **écrits** (`resultat === 'ecrit'`), jamais sur les refus avant pose (D-363), et réinscrire dans `l1Restes` les cuts différés en aval par `ancreCommande` (`defer:ancre` : 11 cuts exclus de la 2e passe sur le second lot de la partie 1 parce que `l1ResteOter` tournait avant `ancreCommande`).
  - **Chantiers inscrits au programme (règle précise à valider sur chaque ticket)** : plafond de 10 écritures de la 2e passe, règle SKIP bornée (2 des 12 poses de 2e passe revues en Écho le 19/11 matin, 29/8419 et 31/2204, étaient des zones à SKIP opérateur), panneau latéral intégré de Chrome (`sidePanel`, D-272), synchronisation/export-import des réglages d'un poste à l'autre, banc de rejeu complet (D-273).

## D-381 — Ordonnancement d'exécution d'Ariane 6 (CH-146 à CH-157), bouton de réinitialisation complète dans les Réglages, et répartition hybride des modèles (opérateur, 20/11)
- Demandes et décisions de l'opérateur après l'analyse complète des nouveaux exports du 19/11 après-midi (partie 1, 35 volumes) et le comparatif des modèles disponibles :
  - ajout demandé : « `d'ailleurs je voudrais ajouter un bouton dans les paramètres réinitialisant complètement l'extension comme si on l'ouvrait la première fois` » ;
  - validation de l'ordonnancement et de la répartition hybride des modèles (« `je prends l'option B à 100 % je te laisse faire maintenant !` »).
- Effet :
  1. **Bouton « Réinitialiser l'extension » (CH-149)** : ajouté au bas du tiroir **Réglages** (présent en Glacier, en Mix et sur la Télécommande), avec double confirmation intégrée et garde stricte (interdit pendant un lot en cours, une Constellation active, une 2e passe, une relecture, un Écho, Mes corrections, ou tant qu'une écriture ou pose incertaine reste à contrôler dans ESV). Il vide de façon atomique `IndexedDB` (`clouds`, `events`, `records` et l'index du journal), `chrome.storage.local` (toutes les clés, morceaux, historique, appairage télécommande, réglages et marque de poste neuf `banane5Poste`), `chrome.storage.session`, ferme la liaison de télécommande, retire le bandeau/lanceur ESV, remet la mémoire vive du service worker à son état initial, puis recharge le panneau (retour en Glacier sombre, réglages d'usine, et bandeau « Réglages neufs sur ce poste » affiché comme à la première ouverture).
  2. **Ordonnancement des tickets sur `ariane6`** :
     - **Axe 1 — Lot B (0 bit géométrique changé)** : **CH-146** (B1 : un seul code de décision partagé banc / service worker), **CH-147** (B2 : cache V4.6 par capture + élagage exact CH-065 sur `src/geometry.js` + `WeakMap` dans `src/placement-convention.js`), **CH-148** (B3 : capture légère en relecture/passe, fin du double `JSON.stringify`, nuage en RAM le temps du cut, pli de `adapter-progress` et espacement de `reprisePoser`).
     - **Axe 2 — Réglages & Lot D (zéro crash, relecture éclair, 2e passe débloquée)** : **CH-149** (bouton « Réinitialiser l'extension »), **CH-150** (D5 + D6 : suppression de `preVol`, sécurisation de `deplacerVue` avant tout clic de rail et contre les sauts caméra, `deplacerVue` autorisé en 2e passe, plafond de 10 compté sur les seuls cuts écrits, réinscription des `defer:ancre` dans `l1Restes`), **CH-151** (D4 + D3 : `modeRapide: 'toujours'`, `selectImage` + `gauche-recentre` en relecture/passe, cut déjà `valid` inchangé sans attente de 6 s, `suivant-dernier` direct avec différés), **CH-152** (D1 + D2 : filtre de visites de relecture par `liste-memoire.js` et signaux du lot, distinction sentinelle S1 / confiance A*).
     - **Axe 3 — Lot C (l'axe au cœur du calcul, un levier à la fois sous garde d'octobre + validation croisée + juge réservé D-379)** : **CH-153** (C1 `gA` + C0 `garde-voie`), **CH-154** (C2 + C4 `N+` sur les refus d'ancre), **CH-155** (C3 : `bandOffsets` centré sur la pose candidate + travers départagé par l'axe + évaluation de `conventionPlafond: 'vertical'`), **CH-156** (C5 : sens par `TrajAzimuth` + garde de courbure sur 5 coupes), **CH-157** (C6 : réentraînement GCV2 sur les 6 956 corrigés avec le trait `ecartAxeMm`).
  3. **Répartition hybride (Option B)** : l'exécution des chantiers, essais et vérifications tourne en sous-agents sur les deux modèles de tête à rétention nulle ou sans entraînement (`training: false`) de l'abonnement Go ; le modèle le plus fort sur Console garde l'intégration, la conception géométrique difficile (Lot C) et la relecture froide des modules protégés (B1, B2, Lot C). Aucun nom de modèle n'entre dans les fichiers du dépôt.

## D-382 — Cas particuliers de relecture (CH-159) : SKIP véritable sur saut borné confirmé (révise D-241), pose de relecture sur sous-nappe saine, seuil de 10 % d'échecs par portion de 10 000 ER et passage à la partie suivante (opérateur, 23/11/2026)
- Décisions verrouillées de l'opérateur sur les six questions ouvertes de la conception de CH-159 (`chantiers/CH-159/conception.md`) :
  1. **1C — « Sauter » = envoyer un vrai SKIP à ESV (`skipAndNext`), strictement borné et confirmé (révise D-241)** : Ariane peut envoyer un SKIP à ESV uniquement lorsqu'un saut borné est confirmé en relecture sur les cas 1 à 4, jamais sur un cut non résolu en dehors de cette règle, et **jamais sur un vert déjà validé dans ESV (`valid`, verrou anti-vert-validé)**. Le SKIP explicite de l'opérateur (`skipPaused`, D-008) reste inchangé. La détection en ombre (`skipOmbre`, D-172, motif `aucun-point`) reste consignatrice tant que le saut borné n'est pas confirmé. Aucune coupe d'un saut borné n'entre dans la chaîne d'appuis `ctx.chaine`.
  2. **2A — Deux scanners / rail poli en relecture seulement** : en présence d'un artefact d'un scanner sur deux (ex. rail poli), la relecture pose d'après la sous-nappe non déformée identifiée par géométrie (séparation de sous-nappes, `rawDelta`, accord avec le rail opposé et l'écartement de référence, continuité avec les coupes voisines saines, fidélité au gabarit U50), sans aucune modification de `src/placement-convention.js` ni du moteur du lot. Si les sous-nappes ne sont pas départageables de façon fiable, Ariane s'abstient (ni SKIP ni correction inventée) et journalise. La couleur (`rgba`, `color`, `rgb`, copiée avec ses 3 ou 4 composantes) et la source (`pointSourceID`, `pointSourceId`, `source`, `chain`, `chainId`, `chainID`, `scannerId`, `scannerID`) sont enregistrées au lecteur LiDAR (`vendor/lidar.js`, `vendor/lidar-rust.js`) pour les prochaines captures et servent en appoint journalisé lorsqu'elles sont présentes.
  3. **Bornes du saut borné** : $M = 2$ voisines saines de chaque côté (amont et aval). $K_{\max} = 4$ (cas 1 : lacune de cœur d'aiguille), $K_{\max} = 5$ (cas 2 : nappes de scanners nettement séparées), $K_{\max} = 4$ (cas 3 : rail invisible), $K_{\max} = 6$ (cas 4 : décalibration, notamment à faible vitesse). Au-delà de $K_{\max}$ sans réapparition d'un rail normal aligné avec l'amont : **ne pas sauter**, reprendre l'évaluation coupe par coupe.
  4. **Portions d'au plus 10 000 ER** : tranches fixes par partie d'au plus $10\,000$ ER (`[0..9999]`, `[10000..total-1]`, avec la convention explicite $1\text{ ER} = 1\text{ coupe}$). Le taux d'échec est calculé sur **toutes les coupes** de la portion (y compris celles non visitées en relecture).
  5. **Définition d'échec par portion** :
     - Est un **échec** toute coupe de la portion qui, à l'issue de la relecture de cette portion, reste non résolue : encore différée (`defer` encore ouvert), ou correction de relecture refusée ou en erreur (écriture / validation non confirmée).
     - **Ne sont pas des échecs** : un SKIP borné confirmé (transmis ou seulement décidé, selon que l'envoi a eu lieu : c'est le traitement correct d'un rail non posable) ; une abstention de critère (confiance trop basse, zone coupée, rôle non permis, etc.) qui laisse la pose ESV telle quelle ; une correction de relecture acceptée et confirmée ; un cut déjà validé laissé tel quel.
     - $\text{Taux d'échec} = (\text{nombre d'échecs}) / (\text{nombre total de coupes de la portion})$ (qualité cible $95\,\%$, plafond local $10\,\%$ d'échecs par portion).
  6. **Action en cas de dépassement de 10 % d'échecs sur une portion** : arrêter le reste de la partie courante, journaliser l'événement `relecture-qualite-portion` et `relecture-fin` avec le motif `qualite-portion`, et passer à la partie suivante par le chemin existant (`src/file-parties.js` / `changerPartie`).
- Effet : module pur `src/relecture-cas-particuliers.js`, réglage gelé `relectureCasParticuliers` dans `src/settings.js` (désactivable par `actif: false` pour retrouver le comportement antérieur au bit près), motif `qualite-portion` dans `src/file-parties.js`, câblage dans `background.js`, enrichissement du lecteur LiDAR (`vendor/lidar.js`, `vendor/lidar-rust.js`, `tests/lidar.js`) et mise à jour de `CLAUDE.md`.

## D-383 — Valider sur place les verts des trous de grappe pendant le lot (CH-160, opérateur, 24/11/2026, piste 1)

- Décision de l'opérateur (24/11/2026, piste 1, après mesure sur une session Orbite Constellation en bêta 2, parties 30 à 32 : $13 + 9 + 6 = 28$ verts concernés, dont les coupes 1904 à 1906 de la partie 30) : pendant un lot Orbite, valider sur place (Maj+Espace, marquage `TreatedByOperator`) les cuts verts déjà `valid` dans ESV, non traités et hors du lot, qui occupent un trou de 1 à 3 cuts strictement encadré par deux cuts du lot d'une même grappe. Les trous de 4 ou 5 cuts restent inchangés. La piste limitée à la relecture n'est pas retenue.
- Grappes : même règle que la relecture (`trouCuts = 5`, `min = 3`). Seuls les groupes d'au moins 3 cuts du lot forment des grappes ; les isolés et les paires n'absorbent aucun vert.
- Précalcul au départ du lot à partir de la liste ESV (`liste-instantane`, sinon `liste-memoire` en lecture seule, sans remplir `l1eTable`). Si la liste est absente ou non concordante, une abstention unique est journalisée et le lot continue comme aujourd'hui.
- Hook : après la clôture d'un cut du lot (`validation-accepted` ou `defer-finalized`) et avant le « cut non validé suivant ». Chaque candidat est vérifié en direct (`valid`, jamais traité, hors lot, hors dernier cut de la partie), puis atteint par `goToCut` et validé par `validerMajEspace` (jamais Next Invalid, sans pose, sans SKIP et sans différé). Échec de navigation, d'identité ou de Maj+Espace : journal, le lot continue. La garde du dernier cut de la partie est conservée.
- Écho : aucun effet (uniquement le mode `automatic-test` / Orbite).
- Réglage gelé `lot.absorberVertsTrous` (`actif: true`, `trouCuts: 5`, `min: 3`, `trouMaxCuts: 3`). `actif: false` retrouve le comportement antérieur au bit près.
- Journal : un événement `lot-vert-trou` par candidat (cut, part, lotId, résultat `valide` | `ignore` | `echec` | `abstention`, motif, trou `{ gauche, droite, longueur }`, grappe `{ debut, fin }`). Compteur de bilan `vertsTrous` `{candidats, valides, ignores, echecs}` distinct de `poses`, `differes` et `traites`.
- Statut ESV 3 (« autre ») : traité comme rouge, comme `rougeListe` déjà en vigueur dans `background.js` (un cut au statut illisible n'est pas un vert à valider).
- Effet : module pur `src/lot-verts-trous.js` (`vertsTrousGrappe`, `preparerDepuisTable`, `qualifierCandidatLive`), réglage gelé `lot.absorberVertsTrous` dans `src/settings.js`, câblage dans `background.js` et essais `tests/ch160-lot-verts-trous.test.cjs`.

## D-384 — Claude reprend l'intégration d'Ariane 6 (opérateur, 03/12/2026)
- Contexte : le VPS d'OpenCode a été sauvegardé le 02/12 puis supprimé ; le code non fusionné est sur les branches `backup/vps-2026-12-02/*` ; `ariane6` est à `7ba8a668` (bêta 4). Passation remise à Claude le 03/12.
- Mot de l'opérateur : « oui Claude reprend l'intégration d'Ariane 6 sur ariane6 ; aucun code n'est changé, fusionné, empaqueté ou publié sans que l'opérateur ait vu le résultat et l'ait demandé. »
- Effet : remplace D-375 pour le rôle d'intégrateur. Claude écrit les tickets, relit, intègre, lance le verify et fabrique les paquets sur `ariane6`, mais chaque changement de code, fusion, paquet ou publication attend que l'opérateur ait vu le résultat et l'ait demandé. Les branches de sauvegarde ne sont ni rejouées ni fusionnées sans sa demande. `CLAUDE.md` et `AGENTS.md` mis à jour ; R2_D_05 et les données terrain restent hors du dépôt ; plus d'envoi Telegram ni externe sans demande.

## D-385 — SKIP en cœur d'ADV : la voie C (pendant le lot) est retenue pour étude ; mesurer d'abord, sur le SKIP et sur la capture d'Écho (opérateur, 03/12/2026)
- Question posée : trois voies pour les 96 sauts bornés confirmés et non envoyés du 24/11 (A rien changer ; B lever le verrou anti-vert de D-382, déconseillé ; C appliquer la règle pendant le lot Orbite, où les cuts sont encore `invalid`, pour sauter au lieu de différer), et « la mesure d'abord, sur les deux ? ». Réponse de l'opérateur : « C et oui ».
- Effet : CH-161 (mesure de la voie C, aucun code d'Ariane) et CH-162 (mesure et conception de la capture d'Écho, aucun code d'Ariane). Le verrou anti-vert de D-382 reste entier. Envoyer un SKIP pendant le lot n'est **pas** décidé par cette entrée : la voie C chiffrée sera présentée à l'opérateur, et seule sa décision écrite l'ouvrira.

## D-386 — La voie C (SKIP pendant le lot) n'est pas ouverte ; CH-162 est lancé (opérateur, 03/12/2026)
- Après le rapport de CH-161 (lot du 25/11 : la règle de D-382 appliquée pendant le lot aurait sauté 1 différé sur 87 ; les autres sont en paquets sans voisines saines ou plus longs que Kmax) et la recommandation de l'intégrateur « ne pas ouvrir la voie C telle quelle », puis « lancer CH-162 », mot de l'opérateur : « go ».
- Effet : aucun SKIP pendant le lot ; les bornes de D-382 ne bougent pas ; un élargissement ne serait proposé qu'après une mesure de justesse sur Écho. CH-162 (capture d'Écho, mesure seule) est lancé. Rapports : `chantier/CH-161`, `chantier/CH-162`.
