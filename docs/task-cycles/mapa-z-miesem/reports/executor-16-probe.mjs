import { DOCUMENT } from "../../tests/sim/saved-game-fixture.mjs";
import { backpackCap } from "../../dist/browser/sim/character.js";
import { placesTaken } from "../../dist/browser/sim/places.js";
const result = structuredClone(DOCUMENT.game.run.lastCombat.result);
const { character } = DOCUMENT.game.run;
for (const stick of [12, 13])
  console.log("stick", stick, "taken", placesTaken({ ...result.backpack, stick }), "cap", backpackCap({ ...character, gear: result.gear }, []));
