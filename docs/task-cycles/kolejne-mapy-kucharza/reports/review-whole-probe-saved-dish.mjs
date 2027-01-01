// Crafted saves of the current version: each answer printed, none may throw.
import { pathToFileURL } from "node:url";
const root = process.argv[2];
const at = (p) => import(pathToFileURL(`${root}/${p}`).href);
const { loadSavedGame } = await at("dist/browser/sim/saved-game.js");
const { carriedGame, readOlderSave } = await at("dist/browser/sim/carried-save.js");
const { DOCUMENT } = await at("tests/sim/saved-game-fixture.mjs");
console.log(Object.keys(await at("dist/browser/sim/carried-save.js")));
const bad = {
  "dish 0": { item: "pemmican", minutesLeft: 0 },
  "dish -1": { item: "herbBroth", minutesLeft: -1 },
  "dish 1.5": { item: "herbBroth", minutesLeft: 1.5 },
  "dish NaN": { item: "herbBroth", minutesLeft: NaN },
  "no dish": { item: "herb", minutesLeft: 10 },
  proto: { item: "__proto__", minutesLeft: 10 },
  extra: { item: "pemmican", minutesLeft: 10, x: 1 },
  "huge ok": { item: "pemmican", minutesLeft: 1e9 },
};
for (const [n, dish] of Object.entries(bad)) {
  const d = structuredClone(DOCUMENT);
  d.game.run.dish = dish;
  const r = loadSavedGame(d);
  console.log(n, r.ok, r.reason ?? "");
}
for (const [n, f] of Object.entries({
  "backpack lacks pemmican": (g) => delete g.run.character.backpack.pemmican,
  "negative broth": (g) => (g.run.character.backpack.herbBroth = -1),
  "unknown solved map": (g) => g.solvedMaps.push("slopeHutX"),
  "map swapped to hut": (g) => (g.run.mapId = "slopeHut"),
  "chest text": (g) => ((g.team.chest.pieces ?? g.team.chest).pemmican = "2"),
})) {
  const d = structuredClone(DOCUMENT);
  f(d.game);
  const r = loadSavedGame(d);
  console.log(n, r.ok, r.reason ?? "");
}
