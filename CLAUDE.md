# Ariane : règles pour tout agent qui travaille dans ce dépôt

Ariane est une extension Chrome qui place des rails dans ESV (LiDAR). Ce fichier est lu par toute session Claude du projet. Il résume ce qu'il faut savoir avant d'écrire une ligne. Le détail de l'organisation est dans `fiches/RESEAU_IA.md` ; l'état du projet dans `LIRE_EN_PREMIER.md` et `BANANE_5.0_CAHIER_V2.md` ; les décisions de l'opérateur dans `DECISIONS.md` (D-xxx, jamais réécrites).

## Démarrer une session
- Lis `fiches/PASSATION_SESSION.md` en premier : ordre de lecture, abonnement au hub, état du projet, ce qui est en attente.

## Diffusion restreinte et secrets (passation du 03/12)
- **R2_D_05** (méthodologie de fiabilisation des extractions de rails, v1.3) est en Diffusion Restreinte : jamais dans le dépôt, un commit, une API, un chat, un e-mail ; ni texte, ni figure, ni capture. Elle vit hors git chez l'opérateur, avec les analyses `cha10-analyse`. Toute évolution métier qui en vient attend une décision écrite de l'opérateur.
- Aucun secret dans le dépôt : jeton, mot de passe, clé, adresse du relais, `telecommande-relais.json`, configuration ou sessions d'outils d'IA.

## Langue et ton
- Tout en français : code commenté, commits, fiches, rapports. L'opérateur se désigne « l'opérateur ».
- Ne rapporter que du mesuré, qualifié ÉTABLI / PROBABLE / SUPPOSÉ. Jamais un chiffre non mesuré.

## Interdits absolus (aucune exception, aucun ticket ne les lève)
- **Jamais de nom d'opérateur, de code projet ESV, d'adresse ESV, d'UUID ni de capture d'écran** dans un fichier du dépôt ou un commit. Les exports terrain (zips, journaux, nuages) ne sont jamais versés ici : ils vivent dans le dépôt `banane-data`. Seules les sessions Claude du projet et OpenCode (D-364) les lisent dans `banane-data` ; aucun autre service externe (D-306).
- **Ariane n'envoie SKIP que pour un saut borné confirmé en relecture (D-382, révise D-241)** — cas 1 à 4 encadrés par $M = 2$ voisines saines de chaque côté et bornés à $K_{\max}$ (4 / 5 / 4 / 6), jamais en dehors de cette règle, jamais sur un vert déjà validé dans ESV (`valid`) — et **ne valide jamais un cut non résolu**. Sens (D-264, opérateur) : « non résolu » = ni le moteur ni le lot n'ont de décision ; un cut décidé par le lot (décision sur le lot, GCV2 L1) est résolu.
- **Pendant un lot Orbite, Ariane valide sur place les verts déjà `valid` des trous de 1 à 3 cuts d'une grappe (D-383, piste 1)** — `goToCut` puis Maj+Espace, jamais Next Invalid, jamais un cut déjà traité, jamais le dernier cut de la partie. `actif: false` sur `lot.absorberVertsTrous` retrouve le chemin antérieur. Écho : aucun effet.
- **La deuxième passe écrit, plafonnée à 10 cuts par lot** (D-259 ; `passeDifferesDefaut` : `ecriture:true`, `ecritureMax:10`). Lever ce plafond, ou la couper, demande une décision écrite de l'opérateur.
- **Pas de réécriture d'historique** (rebase, amend d'un commit poussé, force-push) sans ordre explicite de l'opérateur. Pas de pull request sans demande.
- **Aucun nom de modèle d'IA** dans les fichiers ni les messages de commit, hors le pied de commit imposé par le harnais.
- Un exécutant (ticket `chantier/…`) ne touche **jamais** `src/engine.js`, `src/adapter-page.js`, `src/geometry*.js`, `src/gcv2*.js`, `src/lot-decision.js`, l'écriture dans ESV, `manifest.json`, la version, le paquet, ni le tronc.

## Branches
- **Tronc d'Ariane 6 : `ariane6`** (D-378). Tronc de la 5.0 : `claude/50-test17`, pour ses seuls correctifs. **Depuis D-384 (03/12), Claude est l'intégrateur** : le VPS et OpenCode n'existent plus (sauvegarde du 02/12, branches `backup/vps-2026-12-02/*`, à ne rejouer ni fusionner sans demande de l'opérateur). **Aucun code n'est changé, fusionné, empaqueté ou publié sans que l'opérateur ait vu le résultat et l'ait demandé.** Historique : Claude intégrateur (D-303), puis OpenCode (D-364, D-375). Ni Codex ni Cursor (D-306).
- Un chantier = une branche `chantier/<ticket>` partie du tronc, un ticket `chantiers/<ticket>.md` lu en entier avant de commencer.
- Documents de pilotage et données : dépôt `banane-data` (branche `claude/execute-prompt-00-18ra5a`).

## Hub (messagerie des agents)
- **Entre sessions Claude (mère ↔ filles), le canal est `send_message`** (direct, la cible se réveille) : question bloquante = `send_message` à la mère (`@parent`), réponse = `send_message` à la fille. Priorité `next` par défaut (le message se joint au tour en cours) ; `now` seulement pour arrêter la cible : il INTERROMPT l'outil en cours (mesuré le 28/10 : une lecture Figma annulée). Le hub n'est pas un canal de réveil entre sessions Claude (elles postent avec le même compte GitHub : le message passe pour un écho et ne réveille pas) ; il reste le **journal public** (ticket, rapport, verdict, décision), et le seul canal avec l'action GitHub. Plus aucun envoi Telegram ni autre envoi externe sans demande explicite de l'opérateur (destinataire et contenu nommés). Tout ce qui compte est aussi reporté sur le hub. **Le texte de fin de tour d'une fille n'arrive jamais à la mère** (il reste dans sa conversation, mesuré le 28/10) : une fille envoie un `send_message` à `@parent` avant de finir un tour qui contient une question ou un état, et à chaque jalon ; la mère programme un contrôle (`ScheduleWakeup`, 10 min) après avoir lancé ou relancé une fille. Un ordre de l'opérateur donné à une fille dans sa propre conversation ne se lève que par l'opérateur dans cette conversation, jamais par la mère.
- Le canal public d'un chantier est sa pull request. On y parle **uniquement** par `node tools/hub.cjs dire --chantier CH-NNN --de <émetteur> --type <type> "texte"` (ou `--fichier`), jamais à la main. Protocole : `hub/PROTOCOLE.md`. Une `question` bloque : on attend la `reponse`, on ne devine pas. Fin de travail = un `rapport` ; les `verdict` viennent des machines ou de l'intégrateur.

## Preuves avant de livrer
- Essai rouge d'abord, puis le code, puis l'essai vert (`tests/*.test.cjs`, vm ou navigateur).
- Essais ciblés en cours de travail : `node --test tests/<fichier>.test.cjs`. Le `verify` complet (`node tools/verify.cjs`, ~2 700 essais, 20 s par fichier, machine au repos) est lancé **une fois par version** par l'intégrateur, pas par chantier.
- Maquette ESV : `CHROMIUM=/opt/pw-browsers/chromium node tests/esv-maquette/essais.cjs` quand un chemin navigateur change.
- Tout changement d'un module de décision passe la garde (`node tools/garde-gcv2.cjs`) et la parité (`tools/parite-relecture-sw.cjs`, `tools/parite-l1se-sw.cjs --passe`) ; le diff des fichiers de décision doit être vide ou expliqué ligne à ligne.

## Commits
- En français, préfixés par le ticket (« CH-012 : … ») ou la version (« Test 24 : … »), un commit par étape cohérente, jamais de fichier généré à la main (`audit/verification.*` vient du verify).

## Coût
- Modèle économique par défaut ; le plus fort seulement pour concevoir ou relire, et on dit pourquoi.
- Pas d'agent pour lire un journal : un script (`banane-data/outils/analyse-lots/`). Un rapport fait une page.
