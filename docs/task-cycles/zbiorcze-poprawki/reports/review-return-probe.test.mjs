import { test } from "node:test";
import assert from "node:assert/strict";
import { advanceMinutes } from "../../dist/browser/sim/game.js";
import { attackedRun, shieldedWithCap } from "../../tests/sim/attack-fixture.mjs";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";
test("probe", () => {
  const kick = programFromRules({ condition: { kind: "always" }, action: { kind: "kick" } });
  const cap = { kind: "fiberCap", numbers: { insulation: 8, minutes: 480 }, wear: 0 };
  const shield = { kind: "hideShield", numbers: { reduction: 2, blows: 3 }, wear: 0 };
  const run = attackedRun(kick, { mapId: "forestDeep", change: (c) => ({ ...shieldedWithCap(c, shield, cap), skills: {} }) });
  const { state, events } = advanceMinutes(run, 5);
  console.log("PROBE", state.run.character.gear.secondHand, events.map((e) => e.kind).join());
  assert.equal(state.run.character.gear.secondHand, null);
});
