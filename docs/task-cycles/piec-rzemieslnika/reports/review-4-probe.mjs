// Run from a directory two levels under the worktree root, after a build.
import { FURNACE } from "../../dist/browser/sim/data/furnace.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { offsetToAxial } from "../../dist/browser/sim/hex.js";
import { loadSavedGame } from "../../dist/browser/sim/saved-game.js";
import { carriedSave } from "../../dist/browser/sim/carried-save.js";
import { DOCUMENT } from "../../tests/sim/saved-game-fixture.mjs";

const runs = (d) => [d.game.run, ...Object.values(d.game.loops).map((l) => l.run)];
for (const id of new Set(runs(DOCUMENT).map((r) => r.mapId)))
  MAPS[id].furnace = { col: 1, row: 1 };
const make = (at, minutesLeft, emberMinutesLeft) => {
  const d = structuredClone(DOCUMENT);
  for (const run of runs(d)) run.furnace = { at, minutesLeft, emberMinutesLeft };
  return d;
};
const out = (d) => { const a = loadSavedGame(d); return a.ok ? "ok" : a.reason; };
const at = offsetToAxial(1, 1);
console.log("embers 60, data 60:", out(make(at, 0, 60)));
console.log("embers 61, data 60:", out(make(at, 0, 61)));
const saved = make(at, 0, 60);
FURNACE.emberMinutes = 45; // a retune of the number, same version
console.log("embers 60, data retuned to 45:", out(saved));
const c = carriedSave(saved, 1_760_000_100_000);
console.log("carried:", c.kind, c.kind === "carried" && JSON.stringify({ rescued: c.report.rescued, outingEnded: c.report.outingEnded, run: c.state.run, loops: c.state.loops }));
for (const [label, v] of [["at off the map", { q: 99, r: 99 }], ["at null", null]])
  console.log(label, out(make(v, 0, 0)));
for (const v of [1e300, "1", null, NaN])
  console.log("minutesLeft", String(v), out(make(at, v, 0)));
for (const v of [[], 0, "x", { at, minutesLeft: 0, emberMinutesLeft: 0, extra: 1 }]) {
  const d = make(at, 0, 0); d.game.run.furnace = v; console.log("furnace", JSON.stringify(v), out(d));
}
