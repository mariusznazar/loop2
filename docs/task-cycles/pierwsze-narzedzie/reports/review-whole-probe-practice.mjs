// Probe of the review of the whole change: a „Zbierz — Patyk” that ends with no stick moved into the
// backpack (no stick on the tile) adds practice only with no toporek in a pocket? Run from the root of a
// checkout whose dist/ is built: node <this file> <root>. Prints ASCII only.
import { pathToFileURL } from "node:url";
const root = process.argv[2];
const load = (path) => import(pathToFileURL(`${root}/${path}`).href);
const { MAPS } = await load("dist/browser/sim/data/maps.js");
const { newMapRun, stepMinute } = await load("dist/browser/sim/run.js");
const { sameHex } = await load("dist/browser/sim/hex.js");
const { programFromRules, ruleActivity } = await load("tests/sim/program-fixture.mjs");
const forest = MAPS.forest;
const IDLE = programFromRules();
const gather = { kind: "gather", resource: "stick" };
for (const withHatchet of [false, true]) {
  const { run } = newMapRun(forest, 3, IDLE, { mapId: "forest", characterId: 1 });
  let character = run.character;
  if (withHatchet)
    character = {
      ...character,
      gear: { ...character.gear, pocket1: "stoneHatchet" },
      gearPieces: { ...character.gearPieces, pocket1: { kind: "stoneHatchet", numbers: { shortening: 4, uses: 30 }, wear: 0 } },
    };
  const ending = {
    ...run,
    character,
    tiles: run.tiles.map((tile) => (sameHex(tile.at, run.character.at) ? { ...tile, revealed: true, stock: { stick: 0 } } : tile)),
    current: { activity: ruleActivity(gather), startMinute: run.minute - 6, endMinute: run.minute + 1, stepTo: null },
  };
  const after = stepMinute(ending, forest, IDLE).run;
  console.log(`toporek in a pocket: ${withHatchet}; practice before ${JSON.stringify(run.practice)}, after ${JSON.stringify(after.practice)}`);
}
