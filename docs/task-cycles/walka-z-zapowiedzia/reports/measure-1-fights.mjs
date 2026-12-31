// usage: node fights.mjs <copy> <dump.json> [overlay.json]
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
const [copy, dump, overlay] = process.argv.slice(2);
const load = (p) => import(pathToFileURL(resolve(copy, p)).href);
if (overlay) {
  const { layOverlay, OVERLAY_TABLES } = await load("balance/overlay.mjs");
  const merge = (t, p) => {
    for (const [k, v] of Object.entries(p))
      if (v && typeof v === "object" && !Array.isArray(v) && t[k]) merge(t[k], v);
      else t[k] = v;
  };
  for (const [k, v] of Object.entries(JSON.parse(readFileSync(overlay))))
    if (k !== "description") merge(OVERLAY_TABLES[k], v);
}
const { seedRunsOf } = await load("balance/progression.mjs");
const { runSeeds, seedRange } = await load("balance/engine.mjs");
const mean = (l, f) => +(l.reduce((s, x) => s + f(x), 0) / l.length).toFixed(2);
for (const { summary, rows } of JSON.parse(readFileSync(dump))) {
  const row = rows.find((r) => r.programId === summary.bestProgramId);
  const start = seedRunsOf({ mapId: summary.mapId, programId: row.programId, practiceIn: summary.practiceIn, gear: {} }, row.stock);
  const res = runSeeds({ ...start, seeds: seedRange(1, 500) });
  const ok = res.filter((r) => r.outcome === "solved");
  console.log(JSON.stringify({
    map: summary.mapId, program: row.programId, label: row.programLabel,
    share: ok.length / 5,
    fightsAll: mean(res, (r) => r.attacks), fightsSolved: mean(ok, (r) => r.attacks),
    minutesAll: mean(res, (r) => r.minute), minutesSolved: mean(ok, (r) => r.minute),
    damageSolved: mean(ok, (r) => r.combatDamage),
    gear: start.gear, practice: summary.practiceIn,
    harder: summary.harder, withOpener: summary.withOpenerShare, opener: summary.openerBestShare,
  }));
}
