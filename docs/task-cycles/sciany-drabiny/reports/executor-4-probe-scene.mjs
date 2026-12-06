// Probe: the effect of a gathering in a reading in which a gathering put a stick in and a drop took one out.
import { createCharacter, newGame, send } from "../../../../dist/browser/sim/game.js";
import { sceneEffect } from "../../../../dist/browser/view/scene-picture.js";

const before = send(
  createCharacter(newGame(), "Ala").state,
  { mapId: "forestEdge", characterId: 1 },
  1000,
).state;
const after = { ...before, run: { ...before.run, minute: 11 } };
const finished = (action) => ({
  kind: "activityFinished",
  minute: 10,
  activity: { kind: "rule", ruleId: 1, action },
});
const effect = sceneEffect(
  before,
  after,
  [
    finished({ kind: "gather", resource: "stick" }),
    finished({ kind: "drop", item: "stick" }),
  ],
  0,
);
console.log("effect:", effect === null ? "none" : effect.kind);
