import { test } from "node:test";
import { unusableRules } from "../../dist/browser/sim/unusable-rules.js";
import { fullUnderstanding } from "./understanding-fixture.mjs";
import { createCharacter, newGame } from "../../dist/browser/sim/game.js";
test("PROBE two groups of one name", () => {
  const c = createCharacter({ ...newGame(), understanding: fullUnderstanding() }, "Ala").state.team.characters[0];
  const g = (id) => ({ id, name: "Walka", condition: { kind: "attackPossibleWithin", value: 40 }, rules: [{ id, condition: { kind: "always" }, action: { kind: "explore" } }] });
  console.log(JSON.stringify(unusableRules(fullUnderstanding(), c, { tripPlan: { take: [], bring: [] }, groups: [g(1), g(2)], nextGroupId: 3, nextRuleId: 3 }, "forest"), null, 1));
});
