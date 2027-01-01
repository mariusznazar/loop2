// Holds the tiles, the stocks and the entrance that every map of the game's data drew before a
// resource could be kept off the tile of those fed, so that a change of the draw shows on every map
// it moves. A deliberate change of a map's size, resources or entrance rewrites that map's digest.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { drawLayout } from "../../dist/browser/sim/layout.js";

const DIGESTS = {
  forestEdge: "44918aec535a619a",
  forest: "fa4791f41c6ab7ab",
  forestDeep: "31c9374a3851ca78",
  forestPack: "236b65e1279ea0da",
  forestDeep2: "31c9374a3851ca78",
  forestDeep3: "31c9374a3851ca78",
  forestDeep4: "31c9374a3851ca78",
  forestClearcut: "10446c9c766e4f16",
  forestClearcut2: "10446c9c766e4f16",
  wasteland: "a5c806f2dced1c88",
  wastelandDen: "a5c806f2dced1c88",
  wastelandDen2: "a5c806f2dced1c88",
  wasteland2: "a5c806f2dced1c88",
  wasteland3: "a5c806f2dced1c88",
  slope: "c8ca829805607ae2",
  slopeRidge: "5a614417572ff98a",
  slopeRidge2: "5a614417572ff98a",
  slopeRidge3: "5a614417572ff98a",
  slope2: "c8ca829805607ae2",
  slope3: "c8ca829805607ae2",
  forestCrossroads: "2c6c47d00f6ad73b",
  forestGlade: "9ae752ecbeb8c152",
  forestGlade2: "9ae752ecbeb8c152",
  forestSaplings: "19becd9816eb1dd4",
  slopeScree: "09c402e765795674",
  slopeScree2: "09c402e765795674",
  slopePass: "9ae752ecbeb8c152",
  slopePass2: "9ae752ecbeb8c152",
  forestWolfTrail: "9ae752ecbeb8c152",
  forestWolfTrail2: "9ae752ecbeb8c152",
  slopeGully: "e07e63de6ade01d8",
  slopeGully2: "e07e63de6ade01d8",
  slopeAlp: "72f3222f3b938b99",
  slopeFurnace: "3d506cd17b5b2144",
  slopeLong: "1d23e83f3dbbb6c0",
  slopeForge: "81191a086a4ae74e",
  forestLair: "db81fa397265b936",
  forestRavine: "236b65e1279ea0da",
  deadZone: "10446c9c766e4f16",
  deadZone2: "10446c9c766e4f16",
  deadZone3: "10446c9c766e4f16",
  forestRavine2: "236b65e1279ea0da",
  forestRavine3: "236b65e1279ea0da",
  forestPack2: "236b65e1279ea0da",
  forestPack3: "236b65e1279ea0da",
  forestUprooted: "31c9374a3851ca78",
  forestHunt: "10446c9c766e4f16",
  forestThreeBears: "db81fa397265b936",
  wastelandHush: "a5c806f2dced1c88",
  forestHides: "10446c9c766e4f16",
  slopeBlizzard: "8e48405a262fd576",
};

/** The entrance and, tile by tile, the place and the stocks of the seeds 1 to 20, as one digest. */
function digestOf(map) {
  const hash = createHash("sha256");
  for (let seed = 1; seed <= 20; seed += 1) {
    const { tiles, entrance } = drawLayout(map, seed);
    hash.update(
      JSON.stringify([
        [entrance.q, entrance.r],
        tiles.map((tile) => [tile.col, tile.row, Object.entries(tile.stock)]),
      ]),
    );
  }
  return hash.digest("hex").slice(0, 16);
}

test("the maps draw the same tiles, stocks and entrance from the seeds 1 to 20 as before", () => {
  // decision: D-22 "Every random draw of a map run comes from generators seeded by the seed saved in the map run's state, one generator for each kind of draw — attacks, gathering, the map's layout and wandering among them — and the map run draws its map's layout at its start, before the first game minute, in a fixed order"
  const drawn = Object.fromEntries(
    Object.keys(DIGESTS).map((id) => [id, digestOf(MAPS[id])]),
  );
  assert.deepEqual(drawn, DIGESTS);
});
