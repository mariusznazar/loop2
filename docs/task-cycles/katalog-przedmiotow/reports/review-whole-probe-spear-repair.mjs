// Probe of the review of the whole change: „Napraw — Włócznia” refused below 10 lost blows of the
// spear in the main hand, in the words of the club's repair, and carried out at 10 (task point 6, D-145,
// D-380). Built as the case „„Napraw — Tłuk” is refused for the hand, then the wear, then the lack of
// the rope” of tests/sim/actions.test.mjs builds its run. Run: node probe-spear-repair.mjs
import { ITEMS } from "./head/dist/browser/sim/data/items.js";
import { MAPS } from "./head/dist/browser/sim/data/maps.js";
import { actionRefusal } from "./head/dist/browser/sim/program.js";
import { pieceOfKind } from "./head/dist/browser/sim/pieces.js";
import { newMapRun } from "./head/dist/browser/sim/run.js";

const REPAIR = { kind: "repair", item: "spear" };
const NO_PIECES = Object.fromEntries(Object.keys(ITEMS).map((id) => [id, 0]));
const GEAR = ["mainHand", "secondHand", "head", "torso", "legs", "pocket1", "pocket2", "pocket3"];
const EMPTY = Object.fromEntries(GEAR.map((slot) => [slot, null]));
const REPAIRING = { toolmaking: { practice: 35, ranks: { repair: 1 } } };
const program = {
  groups: [
    {
      name: "Program",
      condition: { kind: "always" },
      rules: [{ condition: { kind: "always" }, action: REPAIR }],
    },
  ],
};

function spearRun(wear, rope) {
  const spear = { ...pieceOfKind("spear"), wear };
  return newMapRun(
    MAPS.forestEdge,
    1,
    program,
    { mapId: "forestEdge", characterId: 1 },
    undefined,
    REPAIRING,
    { ...NO_PIECES, rope },
    { ...EMPTY, mainHand: "spear" },
    { stick: 0 },
    [],
    { ...EMPTY, mainHand: spear },
  ).run;
}

for (const [wear, rope] of [
  [9, 1],
  [9, 0],
  [10, 0],
  [10, 1],
]) {
  let reason;
  try {
    reason = actionRefusal(spearRun(wear, rope), REPAIR);
  } catch (error) {
    reason = `threw: ${error.message}`;
  }
  console.log(`spear worn ${wear}, ropes ${rope}: ${JSON.stringify(reason)}`);
}
