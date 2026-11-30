import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { newBackpack, newGear, newGearPieces } from "../../dist/browser/sim/character.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { newWear } from "../../dist/browser/sim/wear.js";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";

const map = MAPS.forest;
const always = { kind: "always" };
for (const [label, action, hand] of [
  ["wrap", { kind: "wrap" }, null],
  ["sense", { kind: "sense", resource: "moss" }, null],
  ["renew", { kind: "renew", item: "club" }, "club"],
]) {
  const program = programFromRules({ condition: always, action });
  const gear = { ...newGear(), mainHand: hand };
  const gp = { ...newGearPieces(), mainHand: hand ? { ...pieceOfKind("club"), wear: 3 } : null };
  let run = newMapRun(map, 3, program, { mapId: "forest", characterId: 1 }, undefined, {}, newBackpack(), gear, newWear(), [], gp).run;
  const start = run;
  const end = run.current.endMinute;
  const minutes = [];
  while (run.minute < end + 1) {
    run = stepMinute(run, map, program).run;
    minutes.push(run.current && run.current.activity.kind === "rule" ? run.current.activity.action.kind : "wait");
  }
  console.log(label, "ends", end, "energy", start.natureEnergy, "->", run.natureEnergy,
    "revealed", start.tiles.filter(t => t.revealed).length, "->", run.tiles.filter(t => t.revealed).length,
    "practice", JSON.stringify(run.practice), "wrap", JSON.stringify(run.wrap),
    "handwear", run.character.gearPieces.mainHand && run.character.gearPieces.mainHand.wear,
    "activities", minutes.join(","));
}
