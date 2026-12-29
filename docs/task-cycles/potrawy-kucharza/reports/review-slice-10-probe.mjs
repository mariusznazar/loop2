import { loadSavedGame, savedGame } from "./head/dist/browser/sim/saved-game.js";
import { carriedSave } from "./head/dist/browser/sim/carried-save.js";
import { DOCUMENT } from "./head/tests/sim/saved-game-fixture.mjs";

const NOW = 1_760_000_100_000;
const first = carriedSave(structuredClone(DOCUMENT), NOW);
if (first.kind !== "carried") throw new Error(first.kind);
const base = JSON.parse(JSON.stringify(savedGame(first.state)));
base.game.camp.characters[1] ??= { satiety: 1, natureEnergy: 1, seed: 1, pieceRandom: 1, flintRandom: 1, cookingRandom: 1, dish: null, current: null, stop: null };
console.log("base loads", loadSavedGame(base).ok);

const hostile = [
  "__proto__", "constructor", "toString", "hasOwnProperty", { toString: null }, ["berrySoup"], null,
].map((item) => ({ item, minutesLeft: 1 }));
hostile.push(
  { item: "berrySoup", minutesLeft: Infinity },
  { item: "berrySoup", minutesLeft: NaN },
  { item: "berrySoup", minutesLeft: 2 ** 53 },
  { item: "berrySoup", minutesLeft: { valueOf: () => 1 } },
  Object.create({ item: "berrySoup", minutesLeft: 1 }),
  Object.defineProperty({ item: "berrySoup" }, "minutesLeft", { get() { throw new Error("getter"); }, enumerable: true }),
  JSON.parse('{"item":"berrySoup","minutesLeft":1,"__proto__":{}}'),
  ["berrySoup", 1], 1, true, undefined,
);
let bad = 0;
for (const dish of hostile) {
  const d = structuredClone(base);
  d.game.camp.characters[1].dish = dish;
  try {
    const loaded = loadSavedGame(d);
    if (loaded.ok) { bad++; console.log("ADMITTED", dish); }
    const c = carriedSave(d, NOW);
    if (c.kind !== "carried" || !loadSavedGame(savedGame(c.state)).ok) { bad++; console.log("carry", c.kind); }
  } catch (e) { bad++; console.log("THREW", String(e)); }
}
const values = [["emberMinutesLeft", 2 ** 53], ["emberMinutesLeft", Infinity], ["emberMinutesLeft", {}], ["embersUsed", "__proto__"]];
for (const [key, value] of values) {
  const d = structuredClone(base);
  d.game.camp[key] = value;
  if (loadSavedGame(d).ok) { bad++; console.log("ADMITTED", key, value); }
  carriedSave(d, NOW);
}
console.log("hostile cases", hostile.length + values.length, "unexpected", bad);

// A damaged document of the current version goes to the reader: what becomes of the new fields.
const d = structuredClone(base);
d.game.camp.campfireMinutes = 0;
d.game.camp.emberMinutesLeft = 30;
d.game.camp.embersUsed = true;
d.game.camp.characters[1].dish = { item: "berrySoup", minutesLeft: 100 };
console.log("intact loads", loadSavedGame(d).ok);
d.game.foreign = 1;
const c = carriedSave(d, NOW);
console.log(c.kind, c.report.rescued, c.state.camp.emberMinutesLeft, c.state.camp.embersUsed, c.state.camp.characters[1]?.dish, JSON.stringify(c.report.lost));
