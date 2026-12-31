// Variant c: for each variant of the fox, the rarest attacks per rung that keep the present margin.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
const load = (p) => import(pathToFileURL(resolve("tuned", p)).href);
const { MAPS } = await load("dist/browser/sim/data/maps.js");
const { CREATURES } = await load("dist/browser/sim/data/creatures.js");
const { seedRunsOf } = await load("balance/progression.mjs");
const { runSeeds, seedRange } = await load("balance/engine.mjs");
const dump = JSON.parse(readFileSync("deep-q.json"));
const ids = ["forestDeep", "forestDeep2", "forestDeep3", "forestDeep4"];
const margins = [3.0, 6.0, 11.2, 11.0];
const mean = (l, f) => +(l.reduce((s, x) => s + f(x), 0) / l.length).toFixed(1);
for (const variant of process.argv.slice(2)) {
  const [a, b, h] = variant.split("/").map(Number);
  CREATURES.fox.moves[0].damage = a; CREATURES.fox.moves[1].damage = b;
  CREATURES.fox.strikeDamage = b; CREATURES.fox.health = h;
  let openerShare = 93.6;
  for (let k = 0; k < 4; k++) {
    const src = dump[Math.max(0, k - 1)];
    const row = src.rows[0];
    const play = (gap) => {
      const attacker = MAPS[ids[k]].attackers[0];
      attacker.chancePerMinute = +(1 / (0.4 * gap)).toFixed(3);
      attacker.cooldownMinutes = Math.round(0.6 * gap);
      const res = runSeeds({ ...seedRunsOf({ mapId: ids[k], programId: row.programId, practiceIn: src.summary.practiceIn, gear: {} }, row.stock), seeds: seedRange(1, 500) });
      const ok = res.filter((r) => r.outcome === "solved");
      return { gap, chance: attacker.chancePerMinute, quiet: attacker.cooldownMinutes, share: ok.length / 5, fightsAll: mean(res, (r) => r.attacks), fightsSolved: mean(ok, (r) => r.attacks), minutes: mean(res, (r) => r.minute), minutesSolved: mean(ok, (r) => r.minute) };
    };
    const target = openerShare - margins[k];
    // The share rises with the mean gap between attacks: bisect for the widest gap at or under the target.
    let lo = 45, hi = 500, best = play(lo);
    if (best.share <= target + 0.5) {
      while (hi - lo > (lo < 120 ? 3 : 12)) {
        const mid = Math.round((lo + hi) / 2);
        const r = play(mid);
        if (r.share <= target + 0.5) { lo = mid; best = r; } else hi = mid;
      }
    }
    console.log(variant, ids[k], "target", target.toFixed(1), JSON.stringify(best));
    openerShare = best.share;
  }
}
