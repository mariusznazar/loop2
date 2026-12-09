import { MAPS } from "../../../../dist/browser/sim/data/maps.js";
import { ACTIONS } from "../../../../dist/browser/sim/data/actions.js";
import { newMapRun, stepMinute } from "../../../../dist/browser/sim/run.js";
import { discover } from "../../../../dist/browser/sim/understanding.js";
import { programFromRules } from "../../../../tests/sim/program-fixture.mjs";
const kick = programFromRules({ condition: { kind: "always" }, action: { kind: "kick" } });
const START = { actions: ["explore"], conditions: ["always"], items: [], trees: [], creatures: [] };
function wolf(backpack) {
  const { run } = newMapRun(MAPS.forest, 1, kick, { mapId: "forest", characterId: 1 });
  const before = { ...run, character: { ...run.character, backpack: { ...run.character.backpack, ...backpack } }, activeCombat: { creatureId: "wolf", attackMinute: 0, resolveMinute: 1 } };
  const { run: after, events } = stepMinute(before, MAPS.forest, kick);
  return discover(START, before, after, events);
}
for (const label of ["now", "base"]) {
  if (label === "base") ACTIONS.craft.revealedBy = { kind: "gathered", item: "moss" };
  const r = wolf({});
  console.log(label, "wolf with room: actions", r.revealed.actions, "trees", r.revealed.trees);
}
