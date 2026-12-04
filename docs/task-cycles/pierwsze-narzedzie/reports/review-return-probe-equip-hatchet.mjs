// Probe: does "Zaloz - Toporek" put the toporek's piece from the backpack into the first empty pocket?
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";

const forest = MAPS.forest;
const IDLE = programFromRules();
const EQUIP = { kind: "equip", item: "stoneHatchet" };
const { run } = newMapRun(forest, 3, IDLE, { mapId: "forest", characterId: 1 });
const piece = { kind: "stoneHatchet", numbers: { shortening: 5, uses: 31 }, wear: 3 };
const start = {
  ...run,
  character: {
    ...run.character,
    backpack: { ...run.character.backpack, stoneHatchet: 1 },
    backpackPieces: [...run.character.backpackPieces, piece],
    gear: { ...run.character.gear, pocket1: "bandage" },
  },
  current: {
    activity: { kind: "rule", ruleId: 1, action: EQUIP },
    startMinute: run.minute - 1,
    endMinute: run.minute + 1,
    stepTo: null,
  },
};
const done = stepMinute(start, forest, IDLE).run.character;
console.log(JSON.stringify({
  gear: done.gear,
  pocket2: done.gearPieces.pocket2,
  backpackHatchet: done.backpack.stoneHatchet,
  backpackPieces: done.backpackPieces,
}));
