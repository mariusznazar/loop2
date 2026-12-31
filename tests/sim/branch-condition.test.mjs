// „Czujność” (D-772) opens the condition „Czas do możliwej napaści” (D-119, D-120): without the
// branch, and on a map that suppresses its skill, a rule or a rule group that holds the condition is
// passed over, gives its reason (D-310) and marks the condition ✗ (D-300). The run below is at minute
// 142 of forestDeep, 39 minutes before the first minute of a draw, so the condition with 40 holds for
// whoever may use it. Every reason is written out by hand.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { BRANCHES, SKILLS } from "../../dist/browser/sim/data/skills.js";
import { programOf } from "../../dist/browser/sim/game.js";
import {
  chooseActivity,
  judgeProgram,
} from "../../dist/browser/sim/program.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import {
  discover,
  newUnderstanding,
  reachOf,
} from "../../dist/browser/sim/understanding.js";
import { suppressedOn } from "../../dist/browser/sim/surroundings.js";
import { programFromRules } from "./program-fixture.mjs";
import { newKnowingGame } from "./understanding-fixture.mjs";

const ALWAYS = { kind: "always" };
const WITHIN = { kind: "attackPossibleWithin", value: 40 };
const WANDER = { kind: "wander" };
const EXPLORE = { kind: "explore" };
// This real generator state draws 0.0074537..., below the chance of an attack on forestDeep.
const HIT = 35;

const WITHOUT = { dodging: { practice: 35, ranks: {} } };
const BOUGHT = { dodging: { practice: 35, ranks: { vigilance: 1 } } };

const PROGRAM = programFromRules(
  { condition: WITHIN, action: WANDER },
  { condition: ALWAYS, action: EXPLORE },
);

function runWith(skills, program) {
  const { run } = newMapRun(
    MAPS.forestDeep,
    3,
    program,
    { mapId: "forestDeep", characterId: 1 },
    { skills },
  );
  return { ...run, minute: 142 };
}

/** What the program editor judges in the map run, and what the character carries out in it. */
function carriedOut(skills, program = PROGRAM) {
  const knowing = newKnowingGame();
  const run = runWith(skills, program);
  const judged = judgeProgram(run, program, {
    reach: reachOf({ ...knowing, run }),
  });
  const reduced = programOf(
    knowing,
    program,
    1,
    skills,
    suppressedOn("forestDeep"),
  );
  return { judged, activity: chooseActivity(run, reduced) };
}

/** Runs `body` while forestDeep suppresses `skill`, as no map of the data suppresses „Unik”. */
function suppressing(skill, body) {
  const kept = MAPS.forestDeep.suppresses;
  MAPS.forestDeep.suppresses = [skill];
  try {
    body();
  } finally {
    MAPS.forestDeep.suppresses = kept;
  }
}

test("without „Czujność” the rule with its condition is passed over for the next one", () => {
  // decision: D-119 "A condition that a branch opens is open only to the character that bought the branch, as such an action is."
  // decision: D-300 "Beside the condition of a branch that the character of the map run has not bought, the sign is always ✗, whether or not what the condition asks holds."
  // decision: D-120 "A branch may open a condition of the program. For a character that has not bought the branch, and on a map that suppresses its skill, a program rule or a rule group that holds the condition, also as a part of a joined one, behaves and shows as one with an action of such a branch: it is passed over and stays in the program (D-126, D-127), its reason is the one D-310 gives, and the sign beside the condition is ✗ (D-300)."
  const { judged, activity } = carriedOut(WITHOUT);
  assert.deepEqual(judged.rules[1], {
    bar: "blocked",
    reason: "gałąź niewykupiona",
  });
  assert.equal(judged.marks.rules[1], false, "the attack is possible, yet ✗");
  assert.equal(judged.winner.id, 2);
  assert.equal(activity.ruleId, 2);
});

test("with „Czujność” the rule with its condition is taken", () => {
  const { judged, activity } = carriedOut(BOUGHT);
  assert.equal(judged.marks.rules[1], true);
  assert.equal(judged.winner.id, 1);
  assert.equal(activity.ruleId, 1);
});

test("a joined condition that holds the condition is passed over whole", () => {
  const program = programFromRules(
    {
      condition: { connective: "any", parts: [WITHIN, ALWAYS] },
      action: WANDER,
    },
    { condition: ALWAYS, action: EXPLORE },
  );
  const without = carriedOut(WITHOUT, program);
  assert.equal(without.judged.rules[1].reason, "gałąź niewykupiona");
  assert.deepEqual(without.judged.marks.rules[1], { parts: [false, true] });
  assert.equal(without.activity.ruleId, 2);
  assert.equal(carriedOut(BOUGHT, program).activity.ruleId, 1);
});

test("a rule group under the condition is passed over without „Czujność”", () => {
  const rule = (id, action) => ({ id, condition: ALWAYS, action });
  const program = {
    tripPlan: { take: [], bring: [] },
    nextGroupId: 3,
    nextRuleId: 3,
    groups: [
      { id: 1, name: "Czujnie", condition: WITHIN, rules: [rule(1, WANDER)] },
      { id: 2, name: "Reszta", condition: ALWAYS, rules: [rule(2, EXPLORE)] },
    ],
  };
  const without = carriedOut(WITHOUT, program);
  assert.equal(without.judged.groups[1], "unmet");
  assert.equal(without.judged.marks.groups[1], false);
  assert.equal(without.activity.ruleId, 2);
  const bought = carriedOut(BOUGHT, program);
  assert.equal(bought.judged.marks.groups[1], true);
  assert.equal(bought.activity.ruleId, 1);
});

test("on a map that suppresses the skill the bought condition reads „wygaszone na tej mapie”", () => {
  suppressing("dodging", () => {
    const bought = carriedOut(BOUGHT);
    assert.equal(bought.judged.rules[1].reason, "wygaszone na tej mapie");
    assert.equal(bought.judged.marks.rules[1], false);
    assert.equal(bought.activity.ruleId, 2);
    // The branch not bought comes before the suppression (D-310).
    assert.equal(
      carriedOut(WITHOUT).judged.rules[1].reason,
      "gałąź niewykupiona",
    );
  });
});

test("the reason of the branch stands after the archetype and before the suppression of the action", () => {
  // decision: D-310 "A condition that a branch opens gives its rule the same reasons as such an action does, „gałąź niewykupiona” and „wygaszone na tej mapie” (D-120)."
  const rules = (action) => programFromRules({ condition: WITHIN, action });
  suppressing("kicking", () => {
    const kick = rules({ kind: "kick" });
    assert.equal(
      carriedOut(WITHOUT, kick).judged.rules[1].reason,
      "gałąź niewykupiona",
    );
    assert.equal(
      carriedOut(BOUGHT, kick).judged.rules[1].reason,
      "wygaszone na tej mapie",
    );
  });
  const craft = rules({ kind: "craft", item: "club" });
  assert.equal(
    carriedOut(WITHOUT, craft).judged.rules[1].reason,
    "robi to rzemieślnik",
  );
});

test("the first attack brings the condition into the Understanding with the tree of „Unik”", () => {
  // decision: D-195 "A condition that a branch of a tree opens enters the Understanding with the tree, as such an action does."
  const before = {
    ...runWith(WITHOUT, programFromRules()),
    minute: 180,
    attackRandom: HIT,
  };
  const { run, events } = stepMinute(before, MAPS.forestDeep, PROGRAM);
  assert.ok(
    events.some((event) => event.kind === "attacked"),
    "precondition: an attack came",
  );
  const { revealed, understanding } = discover(
    newUnderstanding(),
    before,
    run,
    events,
  );
  assert.ok(revealed.trees.includes("dodging"));
  assert.ok(revealed.conditions.includes("attackPossibleWithin"));
  // Once held, it is not revealed again.
  const again = discover(understanding, before, run, events);
  assert.equal(again, null);
});

test("„Czujność” is tier 4 of „Unik przed ciosem” for 3 points and opens the condition", () => {
  // decision: D-496 "Each of the six branches of D-772 stands in the tier of level 4 of its skill"
  // decision: D-772 "Each branch below is no number, has one rank at the price of 3 points and gives what follows its name"
  const branch = BRANCHES.vigilance;
  assert.equal(branch.skill, "dodging");
  assert.equal(branch.tier, 4);
  assert.deepEqual(branch.costs, [3]);
  assert.deepEqual(branch.effect, {
    kind: "condition",
    condition: "attackPossibleWithin",
  });
  assert.deepEqual(SKILLS.dodging.thresholds.slice(-2), [110, 175]);
});
