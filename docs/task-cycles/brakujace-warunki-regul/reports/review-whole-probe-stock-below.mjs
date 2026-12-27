// Probe of the whole-change review: shows that no test holds the direction read in `lacksOf` of
// src/browser/sim/rule-faults.ts:251. Copy it as tests/sim/zz-probe.test.mjs into a worktree with a
// build in `dist/`, run `node --test tests/sim/zz-probe.test.mjs`; then take ` && isOpposite(condition)`
// out of `lacksOf` in dist/browser/sim/rule-faults.js and run it again.
// Head: {} . Without the direction: rule 2 gets a false threshold (needed 8, below 4), while
// fault-marks, fault-marks-kept, rule-faults, rule-faults-reference, condition-contradictions,
// extraction and saved-game.test.mjs all still pass.
import { test } from "node:test";
import { newGear } from "../../dist/browser/sim/character.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { ruleFaults } from "../../dist/browser/sim/rule-faults.js";
import { reachOf } from "../../dist/browser/sim/understanding.js";
import { programOf, rule, sent, withSticks } from "./fault-marks-fixture.mjs";
const below = (value) => ({ kind: "itemBelow", item: "stick", value });
test("„Zapas poniżej 8” under a gathering of „Zapas poniżej 4” gets no mark", () => {
  const program = programOf(
    rule(1, { kind: "gather", resource: "stick" }, below(4)),
    rule(2, { kind: "explore" }, below(8)),
  );
  const state = sent(program);
  const backpack = Object.fromEntries(Object.keys(ITEMS).map((i) => [i, 0]));
  const { mapId } = withSticks(state, 4).run;
  const inputs = { program, reach: reachOf(state), skills: {}, mapId, backpack, gear: newGear() };
  console.log(JSON.stringify(ruleFaults(inputs)));
});
