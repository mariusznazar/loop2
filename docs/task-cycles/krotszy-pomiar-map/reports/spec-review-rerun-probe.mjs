// Does a rerun of the contest over a record of the first run ask for seeds the first run never counted?
// Uses the repository's own bestShareOf (balance/best-share.mjs, atOnce = threads), answers saved seeds at once.
import { bestShareOf } from "../../../../balance/best-share.mjs";
let s = 7;
const rnd = () => ((s = (s * 48271) % 2147483647) / 2147483647);
const seeds = Array.from({ length: 500 }, (_, i) => i + 1);
const TRIALS = 60;
for (const [first, again] of [[1, 1], [4, 4], [19, 19], [4, 19], [19, 4]]) {
  let bad = 0, extra = 0;
  for (let t = 0; t < TRIALS; t++) {
    const ids = Array.from({ length: 20 }, (_, i) => `p${i}`);
    const base = 0.1 + 0.8 * rnd();
    const wins = Object.fromEntries(ids.map((id) => [id, seeds.map(() => rnd() < base * (0.7 + 0.3 * rnd()))]));
    const saved = Object.fromEntries(ids.map((id) => [id, new Set()]));
    let counted = 0;
    const run = (atOnce, slow) => bestShareOf({ programIds: ids, seeds, atOnce, countSolved: async (id, part) => {
      const missing = part.filter((x) => !saved[id].has(x));
      counted += missing.length;
      if (slow || missing.length) { const ticks = 1 + Math.floor(rnd() * 6); for (let k = 0; k < ticks; k++) await new Promise(setImmediate); }
      for (const x of missing) saved[id].add(x);
      return part.filter((x) => wins[id][x - 1]).length;
    } });
    const a = await run(first, true);
    counted = 0;
    const b = await run(again, false);
    if (a !== b) throw new Error("share differs");
    if (counted) { bad++; extra += counted; }
  }
  console.log(`first atOnce ${first}, rerun atOnce ${again}: ${bad} of ${TRIALS} reruns counted new seeds, ${extra} seeds in all`);
}
