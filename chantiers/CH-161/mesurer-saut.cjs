#!/usr/bin/env node
'use strict';
/* CH-161 (D-385) : la règle de saut borné de D-382 (`evaluerSautBorne`, cas 1 à 4), appliquée PENDANT LE LOT aux cuts différés,
 * sauterait-elle ces différés ? Mesure seule, hors ligne, sur un export de lot : AUCUN code d'Ariane n'est modifié.
 * Les modules sont chargés tels quels : moteur `src/gcv1-shadow.js` (`scientificProposeBoth`, comme le service worker en relecture),
 * `src/relecture-ombre.js` (`skipOmbre`), `src/relecture-cas-particuliers.js` (`qualifierCoupe`, `evaluerSautBorne`, réglage livré).
 *
 *   node --max-old-space-size=8000 chantiers/CH-161/mesurer-saut.cjs <dossier dézippé de l'export> [--json SORTIE.json]
 *
 * Entrées lues : journal (`ariane-journal-v4-*.json`) et segments de nuages (`ariane-gcv1-corpus-*-segNN.json`) dans le dossier et ses
 * sous-dossiers. Fenêtre de chaque différé c : amont c-2, c-1 et aval jusqu'à c+Kmax+M, comme le service worker (l. 4640-4670 de
 * background.js), mais seulement avec les cuts dont l'export a le nuage (les cuts du lot). Les cuts du lot sont `invalid` dans ESV.
 * Zone et surface (flushPct, advRails, coeurPN) : événement `regles-metier-ombre` du lot. Écartement de référence : médiane, par partie,
 * des écartements des cuts validés par le lot (`reel.ecartementMm`), sinon 1435.
 * Sortie : comptes par partie et une ligne par différé (partie, cut, action, motif, k, mAmont, mAval, raison). Aucun identifiant. */
const fs = require('node:fs'), path = require('node:path');
const RACINE = path.resolve(__dirname, '..', '..');
const Sh = require(path.join(RACINE, 'src/gcv1-shadow.js'));
const R = require(path.join(RACINE, 'src/relecture-ombre.js'));
const CP = require(path.join(RACINE, 'src/relecture-cas-particuliers.js'));
const S = require(path.join(RACINE, 'src/settings.js'));

const args = process.argv.slice(2), dossier = args[0], sortieJson = args.includes('--json') ? args[args.indexOf('--json') + 1] : null;
if (!dossier) { console.error('usage : mesurer-saut.cjs <dossier> [--json SORTIE]'); process.exit(2); }
const fichiers = []; (function marcher(d) { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); if (f.isDirectory()) marcher(p); else fichiers.push(p); } })(dossier);
const journalF = fichiers.find(f => /ariane-journal-v4-.*\.json$/.test(f));
const segments = fichiers.filter(f => /ariane-gcv1-corpus-.*-seg\d+\.json$/.test(f)).sort();
const J = JSON.parse(fs.readFileSync(journalF, 'utf8'));
const cfg = CP.reglage(S.relectureCasParticuliers);
const M = cfg.voisinesSainesMin || 2, KMAX = Math.max(...Object.values(cfg.kMax || CP.K_MAX || { a: 6 }));

const cle = (p, c) => p + ':' + c;
const differes = [], zones = new Map(), gauges = new Map();
for (const e of J.events) {
  const id = e.identity;
  if (e.type === 'defer-intent' && id) differes.push({ part: id.part, cut: id.cut });
  if (e.type === 'regles-metier-ombre' && id) {
    const z = e.zone || {}, s = e.surface || {};
    const zone = z.pn ? 'pn' : z.adv ? 'adv' : z.grappe?.active ? 'grappe' : null;
    zones.set(cle(id.part, id.cut), { zone, flushPct: s.flushPct, advRails: s.advRails, coeurPN: s.coeurPN === true });
    if (e.reel?.stage !== 'deferred' && Number.isFinite(e.reel?.ecartementMm)) { const a = gauges.get(id.part) || []; a.push(e.reel.ecartementMm); gauges.set(id.part, a); }
  }
}
const mediane = a => { const b = [...a].sort((x, y) => x - y); return b.length ? (b.length % 2 ? b[(b.length - 1) / 2] : (b[b.length / 2 - 1] + b[b.length / 2]) / 2) : null; };
const gRef = p => mediane(gauges.get(p) || []) ?? 1435;

/* Nuages nécessaires : chaque différé et sa fenêtre. */
const voulus = new Set();
for (const d of differes) for (let c = d.cut - M; c <= d.cut + KMAX + M; c++) voulus.add(cle(d.part, c));
const captures = new Map();
for (const f of segments) {
  const seg = JSON.parse(fs.readFileSync(f, 'utf8'));
  for (const cap of seg.clouds || []) {
    const k = cle(cap.identity?.part ?? cap.part, cap.identity?.cut ?? cap.cut);
    if (!voulus.has(k)) continue;
    const prec = captures.get(k);
    if (!prec || String(cap.capturedAt) > String(prec.capturedAt)) captures.set(k, cap);   /* la plus récente */
  }
}

const qualifies = new Map();
function qualifier(p, c) {
  const k = cle(p, c); if (qualifies.has(k)) return qualifies.get(k);
  const cap = captures.get(k); let q = null;
  if (cap) {
    const z = zones.get(k) || {};
    let science = null; try { science = Sh.scientificProposeBoth(cap); } catch { science = null; }
    let skip = null; try { skip = R.skipOmbre([cap]); } catch { skip = null; }
    q = CP.qualifierCoupe({ cut: c, zone: z.zone ?? null, flushPct: z.flushPct, advRails: z.advRails, coeurPN: z.coeurPN, capture: cap, science,
      skipOmbre: skip, statutEsv: { statut: 'invalid' }, ecartementRefMm: gRef(p) }, cfg);
  }
  qualifies.set(k, q); return q;
}

const lignes = [];
for (const d of differes) {
  const q0 = qualifier(d.part, d.cut);
  if (!q0) { lignes.push({ ...d, action: 'non-mesure', raison: 'nuage absent' }); continue; }
  const amont = []; for (let c = d.cut - M; c < d.cut; c++) { const q = qualifier(d.part, c); if (q) amont.push(q); }
  const aval = []; let saines = 0, anom = 1;
  const kMax = cfg.kMax?.[q0.motif] ?? CP.K_MAX?.[q0.motif] ?? 4;
  for (let c = d.cut + 1; c <= d.cut + kMax + M; c++) { const q = qualifier(d.part, c); if (!q) break; aval.push(q); if (q.saine) { if (++saines >= M) break; } else { if (saines > 0) break; if (++anom > kMax) break; } }
  const dec = CP.evaluerSautBorne({ amont, suite: [q0, ...aval], cutDepart: d.cut }, cfg);
  lignes.push({ ...d, zone: zones.get(cle(d.part, d.cut))?.zone ?? null, suspect: !!q0.suspect, motifCoupe: q0.motif ?? null,
    action: dec.action, motif: dec.motif, k: dec.k, mAmont: dec.bornes?.mAmont ?? amont.filter(x => x.saine).length,
    mAval: dec.bornes?.mAval ?? null, voisinsAmontMesures: amont.length, raison: dec.raison ?? null });
}

const parPartie = {};
for (const l of lignes) { const p = parPartie[l.part] ||= { differes: 0, sautes: 0, suspects: 0, nonMesures: 0, actions: {} };
  p.differes++; if (l.action === 'skip-borne') p.sautes++; if (l.suspect) p.suspects++; if (l.action === 'non-mesure') p.nonMesures++;
  p.actions[l.action] = (p.actions[l.action] || 0) + 1; }
const total = { differes: lignes.length, sautes: lignes.filter(l => l.action === 'skip-borne').length, suspects: lignes.filter(l => l.suspect).length,
  nonMesures: lignes.filter(l => l.action === 'non-mesure').length, motifs: {} };
for (const l of lignes) if (l.action === 'skip-borne') total.motifs[l.motif] = (total.motifs[l.motif] || 0) + 1;
const res = { build: J.build ?? null, reglage: { M, kMax: cfg.kMax ?? CP.K_MAX }, total, parPartie, lignes };
if (sortieJson) fs.writeFileSync(sortieJson, JSON.stringify(res, null, 1));
console.log(JSON.stringify({ build: res.build, total, parPartie }, null, 1));
