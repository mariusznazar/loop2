// A program whose rules and rule groups hold conditions of several (D-491): `setProgram` takes or
// refuses it, the pick and the combat pick judge the whole condition, a part outside the repertoire
// passes over the whole rule or group (D-126, D-127), and the signs of the copy say so (D-308).
import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import {
  createCharacter,
  send,
  setProgram,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { ruleSigns } from "../../dist/browser/sim/run-readouts.js";
import {
  chooseCombatRule,
  judgeProgram,
} from "../../dist/browser/sim/program.js";
import { ProgramCheckError } from "../../dist/browser/sim/program-check.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { chillRuleGroupName } from "../../dist/browser/sim/understanding.js";
import { all, any } from "./reference-programs.mjs";
import {
  fullUnderstanding,
  newKnowingGame,
  withEdgeSolved,
} from "./understanding-fixture.mjs";
// The fox of this file, 24 health and bites of 3 and 8, is the one the fixture lays.
import "./small-fox-fixture.mjs";

const T0 = 1_760_000_000_000;
const SENT = { mapId: "forest", characterId: 1 };

const ALWAYS = { kind: "always" };
const EXPLORE = { kind: "explore" };
const WANDER = { kind: "wander" };
const KICK = { kind: "kick" };
const DODGE = { kind: "dodge" };
// A map run starts with an empty backpack, so of the first two one holds and one does not.
const YES = { kind: "itemBelow", item: "stick", value: 5 };
const NO = { kind: "itemBelow", item: "stick", value: 1, opposite: true };
const COLD_ENERGY = { kind: "natureEnergyBelow", value: 30 };

const rule = (id, condition, action) => ({ id, condition, action });
const group = (id, condition, rules) => ({
  id,
  name: `Grupa ${id}`,
  condition,
  rules,
});
const program = (...groups) => ({
  tripPlan: { take: [], bring: [] },
  groups,
  nextGroupId: 100,
  nextRuleId: 1000,
});

/** A game with one character, whose Understanding is `understanding`. */
function createdKnowing(understanding = fullUnderstanding()) {
  return createCharacter(
    { ...withEdgeSolved(newKnowingGame()), understanding },
    "Ala",
  ).state;
}

/** The state at minute 0 of a map run of the forest, the character sent with `groups`. */
function sentWith(groups, understanding) {
  const set = setProgram(
    createdKnowing(understanding),
    program(...groups),
  ).state;
  return send(set, SENT, T0).state;
}

/** The full Understanding less the condition „Energia natury” and the item „mech”. */
function withoutEnergyAndMoss() {
  const full = fullUnderstanding();
  return {
    ...full,
    conditions: full.conditions.filter((kind) => kind !== "natureEnergyBelow"),
    items: full.items.filter((item) => item !== "moss"),
  };
}

const JOINED = program(
  group(1, any(all(YES, any(ALWAYS)), NO), [
    rule(11, all(YES, NO, any(NO)), EXPLORE),
    rule(12, any(all(ALWAYS, ALWAYS)), WANDER),
  ]),
  group(2, all(YES, any(NO, all(ALWAYS, COLD_ENERGY))), []),
);

test("the program takes a rule and a group with a condition of several as offered, without a map run and in one", () => {
  // decision: D-491 "The condition of a program rule and of a rule group is one condition of the closed list, or several conditions of the closed list joined by AND and OR, with brackets to any depth."
  const saved = setProgram(createdKnowing(), structuredClone(JOINED)).state;
  assert.deepEqual(saved.programs[0].program, JOINED);

  const sent = send(createdKnowing(), SENT, T0).state;
  const copied = setProgram(sent, structuredClone(JOINED)).state;
  assert.deepEqual(copied.run.copy.program, JOINED);
});

test("the program refuses a condition that is no condition of the closed list and no list of them, at a rule and at a group", () => {
  // decision: D-491 "A condition of several is a list with one connective, „wszystkie” for AND or „którykolwiek” for OR, each part of which is a condition of the closed list or another such list."
  // decision: D-491 "A condition nested so deep that the game does not read it is refused by the program check, as any faulty program is, and the editor makes no such condition."
  let deep = any(ALWAYS);
  for (let level = 1; level < 101; level += 1) deep = all(deep);
  const refused = {
    "an empty list": all(),
    "an empty bracket": all(ALWAYS, any()),
    "one condition of the closed list in a list at the top": all(ALWAYS),
    "a connective outside the data": {
      connective: "xor",
      parts: [ALWAYS, ALWAYS],
    },
    "lists 101 deep": deep,
    "a kind the data do not list, in a list": all(ALWAYS, { kind: "never" }),
  };
  const state = createdKnowing();
  for (const [name, condition] of Object.entries(refused)) {
    const atRule = program(group(1, ALWAYS, [rule(11, condition, EXPLORE)]));
    const atGroup = program(group(1, condition, [rule(11, ALWAYS, EXPLORE)]));
    assert.throws(() => setProgram(state, atRule), ProgramCheckError, name);
    assert.throws(() => setProgram(state, atGroup), ProgramCheckError, name);
  }
});

// Each row: a condition that does not hold at minute 0 and one that does, by the same connectives.
const HOLDING = {
  "a list „wszystkie”": [all(YES, NO), all(YES, ALWAYS)],
  "a list „którykolwiek”": [any(NO, NO), any(NO, YES)],
  "a bracket in „wszystkie”": [all(NO, any(YES, YES)), all(YES, any(NO, YES))],
  "a bracket in „którykolwiek”": [
    any(all(NO, YES), NO),
    any(all(NO, YES), YES),
  ],
};

test("in a free minute the character takes a rule only where its whole condition holds", () => {
  for (const [name, [fails, holds]] of Object.entries(HOLDING)) {
    const state = sentWith([
      group(1, ALWAYS, [rule(11, fails, WANDER), rule(12, holds, EXPLORE)]),
    ]);
    assert.equal(state.run.current.activity.ruleId, 12, name);
    const { judgement } = ruleSigns(state);
    assert.deepEqual(judgement.rules[11], { bar: "unmet", reason: null }, name);
  }
});

test("in a free minute the character takes a rule group only where its whole condition holds", () => {
  for (const [name, [fails, holds]] of Object.entries(HOLDING)) {
    const state = sentWith([
      group(1, fails, [rule(11, ALWAYS, WANDER)]),
      group(2, holds, [rule(21, ALWAYS, EXPLORE)]),
    ]);
    assert.equal(state.run.current.activity.ruleId, 21, name);
    const { judgement } = ruleSigns(state);
    assert.equal(judgement.groups[1], "unmet", name);
    assert.equal(judgement.groups[2], "go", name);
  }
});

const hurt = { kind: "healthBelow", value: 50 };
const weakFoe = { kind: "opponentHealthBelow", value: 10 };

test("in a combat turn the character takes a rule only where its whole condition holds, reading its own health and the opponent's", () => {
  const rules = program(
    group(1, all(ALWAYS, any(hurt, weakFoe)), [
      rule(11, all(hurt, weakFoe), KICK),
      rule(12, any(NO, all(YES, weakFoe)), KICK),
      rule(13, all(YES, any(NO, hurt)), KICK),
    ]),
    group(2, ALWAYS, [rule(21, all(YES, any(NO, ALWAYS)), KICK)]),
  );
  const { run } = sentWith([]);
  const cases = [
    ["both hurt and the foe weak", 40, 5, 11],
    ["the foe weak alone", 90, 5, 12],
    ["the character hurt alone", 40, 20, 13],
    ["neither, so the first group does not hold", 90, 20, 21],
  ];
  for (const [name, health, opponentHealth, id] of cases)
    assert.equal(
      chooseCombatRule(run, rules, health, opponentHealth)?.id,
      id,
      name,
    );
});

test("an encounter carries out the rule whose whole condition holds, turn by turn", () => {
  const { run } = sentWith([]);
  // The fox has no defence: eight kicks of 3 take its 24 health.
  const result = resolveCombat(
    run,
    "fox",
    program(
      group(1, ALWAYS, [
        rule(11, all(ALWAYS, NO), DODGE),
        rule(12, any(NO, all(YES, ALWAYS)), KICK),
      ]),
    ),
  );

  assert.equal(result.outcome, "creatureDefeated");
  assert.deepEqual(result.ruleStarts, { 12: 8 });
});

test("a part outside the repertoire passes over the whole rule, although the rest of the condition holds", () => {
  // decision: D-126 "A program rule of which any part of the condition, or the target of that part, lies outside the character's repertoire is passed over whole, as one whose condition lies outside it."
  const outside = {
    "a kind under „którykolwiek”": any(ALWAYS, COLD_ENERGY),
    "a target in a bracket": all(
      ALWAYS,
      any(ALWAYS, { kind: "itemBelow", item: "moss", value: 1 }),
    ),
  };
  for (const [name, condition] of Object.entries(outside)) {
    const groups = [
      group(1, ALWAYS, [
        rule(11, condition, WANDER),
        rule(12, ALWAYS, EXPLORE),
      ]),
    ];
    assert.equal(
      sentWith(groups).run.current.activity.ruleId,
      11,
      `precondition, ${name}: the rule is taken where all of it is known`,
    );
    assert.equal(
      sentWith(groups, withoutEnergyAndMoss()).run.current.activity.ruleId,
      12,
      name,
    );
  }
});

test("a part outside the repertoire passes over the whole rule group with its rules", () => {
  // decision: D-127 "A rule group of which any part of the condition, or the target of that part, lies outside the character's repertoire is passed over with every program rule it holds, as one whose condition lies outside it."
  const groups = [
    group(1, any(ALWAYS, all(COLD_ENERGY)), [rule(11, ALWAYS, WANDER)]),
    group(2, ALWAYS, [rule(21, ALWAYS, EXPLORE)]),
  ];
  assert.equal(
    sentWith(groups).run.current.activity.ruleId,
    11,
    "precondition: the group is taken where all of it is known",
  );
  assert.equal(
    sentWith(groups, withoutEnergyAndMoss()).run.current.activity.ruleId,
    21,
  );
});

test("a rule with a part outside the repertoire shows amber with the first such part as the row reads, whether or not its condition holds", () => {
  // decision: D-308 "A rule outside the character's repertoire shows amber with that reason whether or not its condition holds, unless the condition of its rule group does not hold"
  // decision: D-310 "The reason names the thing refused as the game writes it, in lower case and without a dot before the name"
  const moss = { kind: "itemBelow", item: "moss", value: 1 };
  const state = sentWith(
    [
      group(1, any(NO, YES), [
        rule(11, any(ALWAYS, COLD_ENERGY), EXPLORE),
        rule(12, all(NO, any(ALWAYS, all(moss)), COLD_ENERGY), EXPLORE),
        rule(13, ALWAYS, EXPLORE),
      ]),
    ],
    withoutEnergyAndMoss(),
  );
  const { judgement } = ruleSigns(state);

  assert.deepEqual(judgement.rules[11], {
    bar: "blocked",
    reason: "jeszcze nieodkryte: Energia natury",
  });
  assert.deepEqual(judgement.rules[12], {
    bar: "blocked",
    reason: "jeszcze nieodkryte: mech",
  });
  assert.deepEqual(judgement.rules[13], { bar: "go", reason: null });
});

test("a rule group with a part outside the repertoire shows dark with its rules dark and no reason", () => {
  // decision: D-308 "A rule outside the character's repertoire shows amber with that reason whether or not its condition holds, unless the condition of its rule group does not hold"
  const state = sentWith(
    [
      group(1, any(ALWAYS, COLD_ENERGY), [
        rule(11, ALWAYS, EXPLORE),
        rule(12, any(ALWAYS, COLD_ENERGY), EXPLORE),
      ]),
      group(2, ALWAYS, [rule(21, ALWAYS, WANDER)]),
    ],
    withoutEnergyAndMoss(),
  );
  assert.equal(
    judgeProgram(state.run, state.run.copy.program).groups[1],
    "go",
    "precondition: without the repertoire the group goes",
  );
  const { judgement } = ruleSigns(state);

  assert.equal(judgement.groups[1], "unmet");
  assert.deepEqual(judgement.rules[11], { bar: "unmet", reason: null });
  assert.deepEqual(judgement.rules[12], { bar: "unmet", reason: null });
  assert.equal(judgement.winner?.id, 21);
});

test("the group of the rule the game wrote at the first chill is not one that explores under a condition of several", () => {
  // decision: D-312 "Where a band names the discovery at which the game wrote a program rule"
  const sent = sentWith([
    group(1, ALWAYS, [rule(11, all(ALWAYS, ALWAYS), EXPLORE)]),
    group(2, ALWAYS, [rule(21, ALWAYS, EXPLORE)]),
  ]);
  const chilled = {
    ...sent,
    discovery: {
      trees: [],
      actions: [],
      conditions: ["temperatureBelow"],
      items: [],
      creatures: [],
    },
  };

  assert.equal(chillRuleGroupName(chilled), "Grupa 2");
});

test("a saved game state with conditions of several loads back as it was saved", () => {
  const state = sentWith(structuredClone(JOINED).groups);
  const document = savedGame(withSaveTime(state, T0));
  const loaded = loadSavedGame(JSON.parse(JSON.stringify(document)));

  assert.equal(loaded.ok, true);
  assert.deepEqual(loaded.state.programs[0].program, JOINED);
  assert.deepEqual(loaded.state.run.copy.program, JOINED);
});
