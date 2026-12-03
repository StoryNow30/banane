#!/usr/bin/env node
'use strict';
/* CH-162 (D-385) : une séance Écho garde-t-elle les points de ses visites ? Mesure seule, hors ligne, sur les vidages d'une séance
 * (`ariane-echo-*-segNN.json`, dézippés). Aucun code d'Ariane modifié.
 *
 *   node --max-old-space-size=8000 chantiers/CH-162/mesurer-echo.cjs <dossier> [--json SORTIE.json]
 *
 * Par séance (`session.id`) :
 *  - « fichier seul » : pour chaque vidage, part des visites qu'il porte (records) qui ont, DANS CE FICHIER, au moins une capture
 *    avec des points exportés (`trace.pointsExported > 0`) — ce que voit un analyste qui n'ouvre qu'un fichier ;
 *  - « recollé » : union des records et des captures de tous les vidages (comme `tools/merge-segments.cjs`), même critère ;
 *  - état de la meilleure capture de chaque visite (`status`) ; visites corrigées par l'opérateur (`humanFinalReference` présente).
 * Sortie : comptes seulement, aucun identifiant. */
const fs = require('node:fs'), path = require('node:path');
const args = process.argv.slice(2), dossier = args[0], sortie = args.includes('--json') ? args[args.indexOf('--json') + 1] : null;
const fichiers = []; (function m(d) { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); if (f.isDirectory()) m(p); else if (/ariane-echo-.*-seg\d+\.json$/.test(f.name)) fichiers.push(p); } })(dossier);
const seances = new Map();
const pts = c => Number(c?.trace?.pointsExported ?? c?.trace?.pointsSaved ?? 0);
for (const f of fichiers.sort()) {
  const j = JSON.parse(fs.readFileSync(f, 'utf8')); const sid = j.session?.id; if (!sid) continue;
  const s = seances.get(sid) || { fichiers: 0, parFichier: [], visites: new Map(), captures: new Map(), annonce: 0 }; seances.set(sid, s);
  s.fichiers++; s.annonce = Math.max(s.annonce, j.session?.visits?.length ?? j.closureSummary?.visits ?? 0);
  const capF = new Map(); for (const c of j.clouds || []) if (c.format?.includes('lidar-capture') && c.visitId) { const a = capF.get(c.visitId) || []; a.push(c); capF.set(c.visitId, a);
    const b = s.captures.get(c.visitId) || new Map(); b.set(c.captureId, c); s.captures.set(c.visitId, b); }
  const recs = j.records || []; let avec = 0;
  for (const r of recs) { if ((capF.get(r.visitId) || []).some(c => pts(c) > 0)) avec++; s.visites.set(r.visitId, { corrigee: r.humanFinalReference != null && Object.keys(r.humanFinalReference || {}).length > 0 }); }
  s.parFichier.push({ visites: recs.length, avecPoints: avec });
}
const res = [];
for (const s of seances.values()) {
  const etats = {}; let avec = 0, corr = 0, corrAvec = 0;
  for (const [v, info] of s.visites) {
    const caps = [...(s.captures.get(v)?.values() || [])]; const ok = caps.some(c => pts(c) > 0); if (ok) avec++;
    if (info.corrigee) { corr++; if (ok) corrAvec++; }
    const best = caps.sort((a, b) => pts(b) - pts(a))[0]; const e = best?.status ?? 'aucune-capture'; etats[e] = (etats[e] || 0) + 1;
  }
  const fv = s.parFichier.reduce((a, x) => a + x.visites, 0), fa = s.parFichier.reduce((a, x) => a + x.avecPoints, 0);
  res.push({ vidages: s.fichiers, visitesAnnoncees: s.annonce, visites: s.visites.size, fichierSeul: { visites: fv, avecPoints: fa },
    recolle: { visites: s.visites.size, avecPoints: avec }, corrigees: corr, corrigeesAvecPoints: corrAvec, etatMeilleureCapture: etats });
}
if (sortie) fs.writeFileSync(sortie, JSON.stringify(res, null, 1));
console.log(JSON.stringify(res, null, 1));
