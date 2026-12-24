// The orders the tests lay on a map that the data do not hold yet, and a map run written by hand for
// the tests of what counts on an order. It loads no page, so tests of the simulation and of the view
// both import it.
import { newMapRun } from "../../dist/browser/sim/run.js";
import { programFromRules } from "./program-fixture.mjs";

/** The order of `count` stone hatchets, as the solving condition of a map holds it. */
export const hatchets = (count) => ({
  madeHere: { items: [{ item: "stoneHatchet", count }] },
});

/** The order of the kit of three clothes of fiber, one of each. */
export const KIT = {
  madeHere: {
    items: ["fiberCap", "fiberTunic", "fiberLeggings"].map((item) => ({
      item,
      count: 1,
    })),
    kit: { name: "komplet", many: "ubrań z włókna" },
  },
};

const IDLE = programFromRules();

/**
 * A map run of `map`, as Las, at minute 0 whose backpack holds the pieces of `backpackPieces` and the
 * counted `items`, whose gear holds `gearPieces` in the slots named, whose counts of made pieces are
 * `counts`, and with `fields` over the run.
 */
export function laidRun({
  map,
  program = IDLE,
  items = {},
  backpackPieces = [],
  gearPieces = {},
  counts = {},
  fields = {},
}) {
  const { run } = newMapRun(map, 3, program, {
    mapId: "forest",
    characterId: 1,
  });
  const backpack = Object.fromEntries(
    Object.keys(run.character.backpack).map((id) => [id, 0]),
  );
  for (const piece of backpackPieces) backpack[piece.kind] += 1;
  const gear = { ...run.character.gear };
  for (const [slot, piece] of Object.entries(gearPieces))
    gear[slot] = piece.kind;
  return {
    ...run,
    madeHereCounts: counts,
    ...fields,
    character: {
      ...run.character,
      backpack: { ...backpack, ...items },
      backpackPieces,
      gear,
      gearPieces: { ...run.character.gearPieces, ...gearPieces },
    },
  };
}
