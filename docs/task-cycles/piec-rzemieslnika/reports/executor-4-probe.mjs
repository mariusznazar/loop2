import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { offsetToAxial } from "../../dist/browser/sim/hex.js";
import { loadSavedGame } from "../../dist/browser/sim/saved-game.js";
import { DOCUMENT } from "../../tests/sim/saved-game-fixture.mjs";

const outcome = (d) => {
  const a = loadSavedGame(d);
  return a.ok ? "ok" : a.reason;
};
console.log("no furnace on map, null:", outcome(structuredClone(DOCUMENT)));
for (const [label, value] of [["no furnace on map, given", { at: { q: 0, r: 0 }, minutesLeft: 0, emberMinutesLeft: 0 }], ["no furnace on map, absent", undefined]]) {
  const d = structuredClone(DOCUMENT);
  if (value === undefined) delete d.game.run.furnace;
  else d.game.run.furnace = value;
  console.log(label, outcome(d));
}
const runs = (d) => [d.game.run, ...Object.values(d.game.loops).map((l) => l.run)];
for (const id of new Set(runs(DOCUMENT).map((r) => r.mapId))) MAPS[id].furnace = { col: 1, row: 1 };
const at = offsetToAxial(1, 1);
console.log("furnace map, null:", outcome(structuredClone(DOCUMENT)));
const cases = [
  ["cold", at, 0, 0], ["lit", at, 90, 0], ["embers 60", at, 0, 60], ["embers 61", at, 0, 61],
  ["embers while burning", at, 1, 1], ["negative minutes", at, -1, 0], ["negative embers", at, 0, -1],
  ["half minute", at, 0.5, 0], ["other tile", { q: at.q + 1, r: at.r }, 0, 0],
];
for (const [label, where, minutesLeft, emberMinutesLeft] of cases) {
  const d = structuredClone(DOCUMENT);
  for (const run of runs(d)) run.furnace = { at: where, minutesLeft, emberMinutesLeft };
  const a = loadSavedGame(d);
  console.log(label, outcome(d), a.ok ? JSON.stringify(a.state.run.furnace) : "");
}
