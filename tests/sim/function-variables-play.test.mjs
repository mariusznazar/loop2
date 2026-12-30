// The variables of functions as the player meets them (D-1200): the functions the author asked for played
// on a map, the largest one saved, and what a variable and a value do to the progress of a map run, to the
// counts and to a remembered judging.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  editFunction,
  editFunctionInCopy,
  makeFunction,
} from "../../dist/browser/sim/function-acts.js";
import {
  advanceMinutes,
  createCharacter,
  send,
} from "../../dist/browser/sim/game.js";
import {
  markOfRecord,
  recordOfJudging,
} from "../../dist/browser/sim/judging-record.js";
import { innerRuleId } from "../../dist/browser/sim/program-functions.js";
import { editProgram } from "../../dist/browser/sim/programs.js";
import { savedGame } from "../../dist/browser/sim/saved-game.js";
import {
  groupContent,
  withPlainAt,
  withVariableChosen,
} from "../../dist/browser/sim/variable-edits.js";
import {
  actionsOf,
  all,
  ALWAYS,
  any,
  assertLoadsBack,
  below,
  EXPLORE,
  functionOf,
  gameWith,
  listed,
  number,
  numberVariable,
  programOf,
  rule,
  saved,
  thing,
  thingVariable,
  WANDER,
  withVariables,
} from "./function-fixture.mjs";
import { frozen } from "./frozen.mjs";
import { assertSameCourse, course, twinNumbers } from "./program-course.mjs";
import {
  completedByAll,
  newKnowingGame,
  withEdgeSolved,
} from "./understanding-fixture.mjs";

const HUNGRY = below("satietyBelow", 30);
const eat = (item) => ({ kind: "eat", item });
const gather = (resource) => ({ kind: "gather", resource });
const walkTo = (resource) => ({ kind: "walkTo", resource });
const sense = (resource) => ({ kind: "sense", resource });
const craft = (item) => ({ kind: "craft", item });
const stock = (item, value) => ({ kind: "itemBelow", item, value });
const enough = (item, value) => ({ ...stock(item, value), opposite: true });
const FOREST = { mapId: "forest", characterId: 1, programId: 1 };

// Its first rule never holds in the first minutes, and its second explores.
const WALK = functionOf(4, "Marsz", [
  rule(1, HUNGRY, eat("berry")),
  rule(2, ALWAYS, EXPLORE),
]);
const TWICE = programOf([
  rule(1, HUNGRY, { use: 4 }),
  rule(2, ALWAYS, { use: 4 }),
]);
/** The content of `WALK` with a variable in the place of the berry. */
const WITH_FOOD = {
  rules: [rule(1, HUNGRY, thing(1, eat("berry"))), WALK.rules[1]],
  nextRuleId: 3,
  variables: [thingVariable(1, "berry")],
  nextVariableId: 2,
};

/** Ala 10 minutes on a map run of the program 1, with a beaten attack. */
function playing(game = gameWith([saved(1, "Las", TWICE)], [WALK])) {
  const { state } = advanceMinutes(send(game, FOREST, 1000).state, 10);
  assert.equal(state.run.streak, 10, "precondition");
  return frozen({ ...state, run: { ...state.run, defeatedAttacks: 1 } });
}

const at = (user, inner) => innerRuleId({ user, inner });

test("a variable added to a function leaves the streak, the counts and the content revision", () => {
  // decision: D-131 "A change of a function after which the copy's rules, with the values of its uses written into the rules of its functions, stay as they were resets nothing, and so the adding, naming and deleting of a variable (D-1204) resets nothing."
  // decision: D-442 "A save of a function raises none of a program whose rules, with the values of its uses written into the rules of its functions, stay as they were, and so a variable added, named or deleted raises none."
  const state = playing();
  assert.ok(state.ruleCounts[at(2, 2)] > 0, "precondition");

  const { state: edited, events } = editFunctionInCopy(state, 4, WITH_FOOD);

  assert.deepEqual(events, []);
  assert.deepEqual([edited.run.streak, edited.run.defeatedAttacks], [10, 1]);
  assert.deepEqual(edited.ruleCounts, state.ruleCounts);
  const withValue = { use: 4, values: { 1: "berry" } };
  assert.deepEqual(actionsOf(edited.run.copy.program), [withValue, withValue]);

  const onList = editFunction(state, 4, WITH_FOOD).state;
  assert.equal(listed(onList, 1).contentRevision, 0);
  assert.deepEqual(actionsOf(listed(onList, 1).program), [
    withValue,
    withValue,
  ]);
});

test("a remembered judging stands at a variable added and goes at a value changed", () => {
  // decision: D-440 "A save after which a program's rules, values written in, stay as they were, as with a new variable, erases none, and otherwise a saved change of a value in a use erases those of its program."
  const ids = { mapId: "forest", characterId: 1, programId: 1 };
  const state = completedByAll(gameWith([saved(1, "Las", TWICE)], [WALK]));
  const judging = {
    results: Array.from({ length: 12 }, () => ({ kind: "solved" })),
    equipment: [],
  };
  const record = recordOfJudging(state, ids, judging);
  assert.equal(markOfRecord(state, ids, record)?.solved, 12, "precondition");
  const added = editFunction(state, 4, WITH_FOOD).state;
  assert.equal(markOfRecord(added, ids, record)?.solved, 12);

  const dried = { use: 4, values: { 1: "driedBerry" } };
  const [first] = listed(added, 1).program.groups[0].rules;
  const changed = programOf([first, rule(2, ALWAYS, dried)]);
  const edited = editProgram(added, 1, changed).state;
  assert.equal(markOfRecord(edited, ids, record), null);
  const { state: rewritten } = editFunction(
    added,
    4,
    withPlainAt(
      WITH_FOOD,
      { ruleId: 1, at: "action", of: "thing" },
      "mushroom",
    ),
  );
  assert.equal(markOfRecord(rewritten, ids, record), null);
});

/** Fails where `program` with `functions` does not play as `twin`, whose rules `twins` name. */
function assertPlaysAs(program, functions, twin, twins, minutes = 240) {
  for (const seedMs of [1000, 2000]) {
    const asked = { mapId: "forest", seedMs, minutes };
    const plain = course(gameWith([saved(1, "Las", twin)]), asked);
    const used = course(gameWith([saved(1, "Las", program)], functions), {
      ...asked,
      named: twinNumbers(twins),
    });
    assertSameCourse(used, plain, String(seedMs));
  }
}

// It gathers what it is made of up to the number, walking to where it lies or sensing it, and makes the thing.
const MAKE_OF = withVariables(
  functionOf(1, "Przerób", [
    rule(
      1,
      thing(1, number(2, enough("berry", 3))),
      thing(3, craft("driedBerry")),
    ),
    rule(2, thing(1, number(2, stock("berry", 3))), thing(1, gather("berry"))),
    rule(3, ALWAYS, thing(1, walkTo("berry"))),
    rule(4, ALWAYS, thing(1, sense("berry"))),
  ]),
  thingVariable(1, "berry"),
  numberVariable(2, "itemBelow", 3),
  thingVariable(3, "driedBerry"),
);

test("„Przerób” used for berries and for sticks plays as two rule groups of those things", () => {
  // decision: D-1141 "Each use holds values of its own, also beside another use in the same program, and one use may hold the same thing in two variables."
  const use = (material, least, made) => ({
    use: 1,
    values: { 1: material, 2: least, 3: made },
  });
  const group = (from, material, least, made) => [
    rule(from, enough(material, least), craft(made)),
    rule(from + 1, stock(material, least), gather(material)),
    rule(from + 2, ALWAYS, walkTo(material)),
    rule(from + 3, ALWAYS, sense(material)),
  ];
  // Each use stands under the condition of the group its rules stand in.
  const [few, wood] = [stock("driedBerry", 2), stock("firewood", 3)];
  const meal = rule(9, below("satietyBelow", 90), eat("driedBerry"));
  const under = (condition, held, at) => ({
    ...held,
    groups: held.groups.map((each, index) =>
      index === at ? { ...each, condition } : each,
    ),
  });
  const last = rule(10, ALWAYS, EXPLORE);
  const twin = under(
    few,
    under(
      wood,
      programOf(
        group(1, "stick", 2, "firewood"),
        [meal],
        group(5, "berry", 3, "driedBerry"),
        [last],
      ),
      0,
    ),
    2,
  );
  const program = programOf(
    [rule(1, wood, use("stick", 2, "firewood"))],
    [meal],
    [rule(2, few, use("berry", 3, "driedBerry"))],
    [last],
  );
  const played = course(gameWith([saved(1, "Las", twin)]), {
    mapId: "forest",
    seedMs: 1000,
    minutes: 240,
  });
  for (const made of ["driedBerry", "firewood"])
    assert.ok(
      played.some(({ run }) => run.character.backpack[made] > 0),
      `precondition: ${made}`,
    );
  assert.ok(played.at(-1).run.minutesByAction.sense > 0, "precondition: sense");
  assertPlaysAs(program, [MAKE_OF], twin, {
    "1/1": 1,
    "1/2": 2,
    "1/3": 3,
    "1/4": 4,
    "2/1": 5,
    "2/2": 6,
    "2/3": 7,
    "2/4": 8,
    9: 9,
    10: 10,
  });
});

test("„Zdobądź” used twice before „Wytwórz — Latarenka” gathers what the lantern takes, and it is made", () => {
  const LACKING = thing(1, number(2, stock("moss", 1)));
  const fetch = withVariables(
    functionOf(1, "Zdobądź", [
      rule(1, LACKING, thing(1, gather("moss"))),
      rule(2, LACKING, thing(1, walkTo("moss"))),
    ]),
    thingVariable(1, "moss"),
    numberVariable(2, "itemBelow", 1),
  );
  const get = (item, count) => ({ use: 1, values: { 1: item, 2: count } });
  const program = programOf(
    [
      rule(1, stock("lantern", 1), get("stick", 6)),
      rule(2, stock("lantern", 1), get("fiber", 2)),
      rule(3, stock("lantern", 1), craft("lantern")),
    ],
    [rule(4, ALWAYS, EXPLORE)],
  );
  const mage = createCharacter(
    withEdgeSolved(newKnowingGame()),
    "Ala",
    "elementalMage",
  ).state;
  const game = frozen({
    ...mage,
    programs: [saved(1, "Las", program)],
    functions: [fetch],
    nextFunctionId: 2,
  });
  // The random draws of this start lay the fiber within reach.
  let { state } = send(game, FOREST, 8000);
  assert.ok(state.run.natureEnergy >= 40, "precondition");
  for (let minute = 0; minute < 600; minute += 1) {
    state = advanceMinutes(state, 1).state;
    if (state.run.character.backpack.lantern > 0) break;
  }
  assert.equal(state.run.character.backpack.lantern, 1);
});

test("„Znajdź miejsce” walks on until a tile holds three things, or one of them", () => {
  // decision: D-1141 "Each use holds values of its own, also beside another use in the same program, and one use may hold the same thing in two variables."
  const here = (resource) => ({ kind: "hereBelow", resource, value: 1 });
  const marked = [1, 2, 3].map((id) => thing(id, here("stick")));
  const find = (id, join) =>
    withVariables(
      functionOf(id, `Znajdź miejsce ${id}`, [
        rule(1, join(...marked), WANDER),
      ]),
      thingVariable(1, "stick"),
      thingVariable(2, "stick"),
      thingVariable(3, "stick"),
    );
  // A tile lacks one of the three: walk on until all lie there; a tile lacks each of them: until one does.
  const functions = [find(1, any), find(2, all)];
  const twin = (join, things) =>
    programOf([
      rule(1, join(...[...new Set(things)].map(here)), WANDER),
      rule(2, ALWAYS, gather("stick")),
    ]);
  for (const [id, join] of [
    [1, any],
    [2, all],
  ])
    for (const things of [
      ["stick", "berry", "moss"],
      ["berry", "berry", "fiber"],
    ]) {
      const [one, two, three] = things;
      const use = { use: id, values: { 1: one, 2: two, 3: three } };
      const program = programOf([
        rule(1, ALWAYS, use),
        rule(2, ALWAYS, gather("stick")),
      ]);
      assertPlaysAs(program, functions, twin(join, things), {
        "1/1": 1,
        2: 2,
      });
    }
});

test("„Ubierz” with nine things chosen is made, filled and used, and the saved game stays within 64 KiB", () => {
  // decision: D-1200 "A function may have at most ten variables, each with a name, and a variable is a thing or a number: a thing stands where a condition or an action takes a thing, and a number where a condition takes a number."
  const worn = [
    "club",
    "hideShield",
    "fiberCap",
    "fiberTunic",
    "fiberLeggings",
    "stoneHatchet",
    "bandage",
    "bandage",
    "hideCarrier",
  ];
  const equip = (item) => ({ kind: "equip", item });
  const program = programOf(
    worn.map((item, at) => rule(at + 1, ALWAYS, equip(item))),
  );
  let content = groupContent(program.groups[0]);
  // The two pockets hold one thing, so choosing it makes one variable of both.
  for (const { id } of content.rules)
    if (id !== 8)
      content = withVariableChosen(content, {
        ruleId: id,
        at: "action",
        of: "thing",
      });
  content = {
    ...content,
    rules: content.rules.map((each) =>
      each.id === 8
        ? { ...each, action: { ...each.action, thingVariable: 9 } }
        : each,
    ),
    variables: [...content.variables, thingVariable(9, "bandage")],
    nextVariableId: 10,
  };
  const made = makeFunction(
    gameWith([saved(1, "Las", program)]),
    1,
    1,
    content,
  ).state;
  const [use] = actionsOf(listed(made, 1).program);
  assert.deepEqual(Object.values(use.values), [
    "club",
    "hideShield",
    "fiberCap",
    "fiberTunic",
    "fiberLeggings",
    "stoneHatchet",
    "bandage",
    "hideCarrier",
    "bandage",
  ]);

  const other = {
    ...use,
    values: { ...use.values, 1: "stick", 9: "poultice" },
  };
  const filled = programOf([rule(1, HUNGRY, use), rule(2, ALWAYS, other)]);
  const edited = editProgram(made, 1, filled).state;
  const sent = send(edited, FOREST, 1000).state;
  const { character } = sent.run;
  const carried = { stick: 1, bandage: 1, poultice: 1, hideCarrier: 1 };
  const { state } = advanceMinutes(
    {
      ...sent,
      run: {
        ...sent.run,
        character: {
          ...character,
          backpack: { ...character.backpack, ...carried },
        },
      },
    },
    30,
  );
  const { mainHand, pocket1, pocket2, back } = state.run.character.gear;
  assert.deepEqual(
    [mainHand, pocket1, pocket2, back],
    ["stick", "bandage", "poultice", "hideCarrier"],
  );
  assertLoadsBack(state);

  // Twenty such functions in twenty programs of two such uses each.
  const numbers = Array.from({ length: 20 }, (_, at) => at + 1);
  const full = {
    ...state,
    functions: numbers.map((id) => ({
      ...made.functions[0],
      id,
      name: `Ubierz ${id}`,
    })),
    nextFunctionId: 21,
    programs: numbers.map((id) =>
      saved(
        id,
        `Program ${id}`,
        programOf([
          rule(1, HUNGRY, { ...use, use: id }),
          rule(2, ALWAYS, { ...other, use: id }),
        ]),
      ),
    ),
    nextProgramId: 21,
  };
  assertLoadsBack(full);
  const bytes = Buffer.byteLength(JSON.stringify(savedGame(full)));
  assert.ok(bytes <= 65_536, `${bytes} bytes`);
});
