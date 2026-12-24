import { bodyExplanation } from "../../dist/browser/view/body-row.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { newMapRun, minuteBeforePick } from "../../dist/browser/sim/run.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";
const p = programFromRules({ condition: { kind: "always" }, action: { kind: "kick" } });
let n = 0, bad = 0;
for (const [mapId, map] of Object.entries(MAPS)) for (const ins of [0, 26, 40, 65, 68, 69, 70, 80]) {
  const { run } = newMapRun(map, 1, p, { mapId, characterId: 1 }, {});
  const piece = { ...pieceOfKind("furTunic"), numbers: { insulation: ins, minutes: 500 } };
  const character = ins ? { ...run.character, gear: { ...run.character.gear, torso: "furTunic" }, gearPieces: { ...run.character.gearPieces, torso: piece } } : run.character;
  const at = (warmMeal) => { const x = { ...run, character, warmMeal }; return { t: minuteBeforePick(x, map).run.body.temperature, w: bodyExplanation("temperature", map, character, x) }; };
  const a = at(null), b = at({ minutesLeft: 30 });
  const slows = b.t > a.t, says = /Po ciepłym posiłku/.test(b.w); n++;
  if (slows !== says) { bad++; console.log(mapId, ins, a.t, b.t, says); }
}
console.log({ n, bad });
