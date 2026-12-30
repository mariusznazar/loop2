// The acts of the player on a function of the list (D-1140): made of a rule group, unfolded into plain
// rules, changed, renamed, told by its users and deleted.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  deleteFunction,
  deleteRefusal,
  editFunction,
  functionUsers,
  makeFunction,
  makeRefusal,
  renameFunction,
  unfoldRefusal,
  unfoldUse,
} from "../../dist/browser/sim/function-acts.js";
import {
  advanceMinutes,
  end,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { groupHoldsGone } from "../../dist/browser/sim/gone-parts.js";
import { startLoop } from "../../dist/browser/sim/loop.js";
import {
  checkProgram,
  ProgramCheckError,
} from "../../dist/browser/sim/program-check.js";
import { innerRuleId } from "../../dist/browser/sim/program-functions.js";
import {
  deleteProgram,
  editProgram,
  programName,
} from "../../dist/browser/sim/programs.js";
import {
  groupContent,
  withChoiceTakenBack,
  withoutVariable,
  withPlainAt,
  withVariableAt,
  withVariableChosen,
  withVariableRenamed,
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
  listedFunction,
  number,
  numberVariable,
  programOf,
  rule,
  saved,
  thing,
  thingVariable,
  WANDER,
  withCondition,
  withVariables,
} from "./function-fixture.mjs";
import { completedByAll } from "./understanding-fixture.mjs";
import { frozen } from "./frozen.mjs";

const COLD = below("temperatureBelow", 40);
const HUNGRY = below("satietyBelow", 30);
const FULL = below("backpackRoomBelow", 3);
const FOREST = { mapId: "forest", characterId: 1, programId: 1 };
const FEED = { kind: "feedCampfire", item: "stick" };
const LIGHT = { kind: "lightCampfire" };
const GONE = { gone: "Dawna rzecz" };

/** A program with a rule, and the group „Ogień” under COLD holding `rules`. */
function withFireGroup(...rules) {
  const program = programOf([rule(1, ALWAYS, EXPLORE)], rules);
  program.groups[1] = { ...program.groups[1], name: "Ogień", condition: COLD };
  return { ...program, nextRuleId: 9 };
}

test("„Zrób z tego funkcję” moves the rules of the group into a function the group then uses under its old condition", () => {
  // decision: D-90 "A function (D-1140) holds program rules too, outside every rule group"
  // decision: D-1142 "The group stays in the program under its name with the condition „Zawsze” and one rule, the group's former condition → the function, and the counts „Wykonano” of the moved rules start from zero."
  const program = withFireGroup(rule(5, HUNGRY, LIGHT), rule(3, ALWAYS, FEED));
  const state = gameWith([saved(1, "Las", program), saved(2, "Inny", program)]);

  const made = makeFunction(state, 1, 2).state;

  assert.deepEqual(made.functions, [
    functionOf(1, "Ogień", [rule(1, HUNGRY, LIGHT), rule(2, ALWAYS, FEED)]),
  ]);
  assert.equal(made.nextFunctionId, 2);
  assert.deepEqual(listed(made, 1), {
    ...saved(1, "Las", {
      ...program,
      groups: [
        program.groups[0],
        {
          id: 2,
          name: "Ogień",
          condition: ALWAYS,
          rules: [rule(9, COLD, { use: 1 })],
        },
      ],
      nextRuleId: 10,
    }),
    contentRevision: 1,
  });
  assert.deepEqual(listed(made, 2), listed(state, 2));
});

test("a function made of a group takes the first free name and the kind of the program", () => {
  // decision: D-1142 "„Zrób z tego funkcję”, in the editing of a rule group on Programy and on the screen of a map run, makes a function of the group's program rules under the group's name, or, where a function bears it, that name with the first free „(n)”."
  // decision: D-1146 "A function is of the kind „na mapę” or „obóz”, that of the program from whose rule group it was made, and never changes it."
  const camp = saved(4, "Obóz", withFireGroup(rule(2, ALWAYS, FEED)), "camp");
  const functions = [
    functionOf(7, "ogień", []),
    functionOf(8, "OGIEŃ (2)", []),
  ];
  const made = makeFunction(gameWith([camp], functions), 4, 2).state;
  assert.equal(made.functions.length, 3);
  const { id, name, kind } = made.functions[2];
  assert.deepEqual([id, name, kind], [20, "Ogień (3)", "camp"]);
  assert.equal(made.nextFunctionId, 21);

  const nameless = structuredClone(camp);
  nameless.program.groups[1].name = "  ";
  const [named] = makeFunction(gameWith([nameless]), 4, 2).state.functions;
  assert.notEqual(named.name.trim(), "");
});

test("a group that is empty, uses a function or holds a gone element makes no function", () => {
  // decision: D-1142 "The button stands off, with a sentence why, where the group is empty, where it holds a use of a function and where it has an element that does not work in this version (D-547)."
  const underGone = withFireGroup(rule(2, ALWAYS, FEED));
  underGone.groups[1].condition = GONE;
  const cases = [
    ["empty", withFireGroup()],
    ["usesFunction", withFireGroup(rule(2, ALWAYS, { use: 7 }))],
    [
      "usesFunction",
      withFireGroup(rule(2, ALWAYS, FEED), rule(4, ALWAYS, { use: 7 })),
    ],
    ["goneElement", withFireGroup(rule(2, ALWAYS, GONE))],
    ["goneElement", withFireGroup(rule(2, all(HUNGRY, GONE), FEED))],
    ["goneElement", underGone],
  ];
  for (const [reason, program] of cases) {
    assert.equal(makeRefusal(program.groups[1]), reason);
    const state = gameWith(
      [saved(1, "Las", program)],
      [functionOf(7, "F", [])],
    );
    assert.throws(() => makeFunction(state, 1, 2), reason);
  }
  const good = withFireGroup(rule(2, ALWAYS, FEED));
  assert.equal(makeRefusal(good.groups[1]), null);
  const high = gameWith([saved(1, "Las", { ...good, nextRuleId: 2 ** 26 })]);
  assert.throws(() => makeFunction(high, 1, 2), ProgramCheckError);
});

test("„Rozwiń na reguły” puts plain rules under both conditions in place of the one use", () => {
  // decision: D-1143 "„Rozwiń na reguły”, in the editing of a rule with a function on Programy and on the screen of a map run, puts in place of that one use plain program rules, one for each rule of the function, each with the condition of the old rule joined by „i” with its own, a „którykolwiek” condition going into the joint in a bracket and „Zawsze” left out only where it is a whole condition."
  // decision: D-1143 "The function and its other uses stay as they are, and the counts of the new rules start from zero."
  const helper = functionOf(7, "F", [
    rule(4, all(FULL, COLD), LIGHT),
    rule(2, ALWAYS, FEED),
    rule(1, any(FULL, COLD), WANDER),
  ]);
  const program = programOf([
    rule(1, HUNGRY, { use: 7 }),
    rule(2, any(HUNGRY, COLD), { use: 7 }),
    rule(3, ALWAYS, EXPLORE),
  ]);
  const state = gameWith([saved(1, "Las", program)], [helper]);

  const unfolded = unfoldUse(state, 1, 2).state;

  const now = listed(unfolded, 1);
  assert.deepEqual(now.program.groups[0].rules, [
    rule(1, HUNGRY, { use: 7 }),
    rule(4, all(any(HUNGRY, COLD), FULL, COLD), LIGHT),
    rule(5, any(HUNGRY, COLD), FEED),
    rule(6, all(any(HUNGRY, COLD), any(FULL, COLD)), WANDER),
    rule(3, ALWAYS, EXPLORE),
  ]);
  assert.equal(now.program.nextRuleId, 7);
  assert.equal(now.contentRevision, 1);
  assert.deepEqual(unfolded.functions, [helper]);
  assert.throws(() => unfoldUse(state, 1, 3), "a rule with no use");
});

test("the use of an empty function unfolds into no rule", () => {
  const program = programOf([
    rule(1, HUNGRY, { use: 7 }),
    rule(2, ALWAYS, EXPLORE),
  ]);
  const state = gameWith([saved(1, "Las", program)], [functionOf(7, "F", [])]);
  assert.deepEqual(
    listed(unfoldUse(state, 1, 1).state, 1).program.groups[0].rules,
    [rule(2, ALWAYS, EXPLORE)],
  );
});

test("a use with a gone element, or whose joined condition is too deep, does not unfold", () => {
  // decision: D-1143 "The button stands off, with a sentence why, where the condition of the rule or the function has an element that does not work in this version (D-547), and where a joined condition would be deeper than the check of a program takes."
  const nested = (depth) => {
    let condition = any(HUNGRY, FULL);
    for (let at = 1; at < depth; at += 1) condition = any(condition, COLD);
    return condition;
  };
  // The check takes lists 100 deep, and the joint adds one round „którykolwiek”.
  const cases = [
    ["goneCondition", all(HUNGRY, GONE), ALWAYS, FEED],
    ["goneFunction", HUNGRY, GONE, FEED],
    ["goneFunction", HUNGRY, ALWAYS, GONE],
    ["tooDeep", nested(100), COLD, FEED],
    ["tooDeep", COLD, nested(100), FEED],
    [null, nested(99), COLD, FEED],
    [null, nested(100), ALWAYS, FEED],
  ];
  for (const [reason, using, own, action] of cases) {
    const functions = [functionOf(7, "F", [rule(1, own, action)])];
    const program = programOf([rule(1, using, { use: 7 })]);
    assert.equal(unfoldRefusal(program, 1, functions), reason);
    const state = gameWith([saved(1, "Las", program)], functions);
    if (reason !== null) {
      assert.throws(() => unfoldUse(state, 1, 1), reason);
      continue;
    }
    const unfolded = listed(unfoldUse(state, 1, 1).state, 1).program;
    assert.deepEqual(checkProgram(unfolded, null, unfolded), unfolded);
  }
});

const FIRE = functionOf(7, "Ogień", [
  rule(1, COLD, LIGHT),
  rule(2, ALWAYS, FEED),
]);
const FOOD = functionOf(8, "Jedzenie", [
  rule(1, HUNGRY, { kind: "eat", item: "berry" }),
]);
const using = (...ids) =>
  programOf(ids.map((use, at) => rule(at + 1, ALWAYS, { use })));
const plain = programOf([rule(1, ALWAYS, WANDER)]);
const LIST = [
  saved(1, "Podstawowy", using(7, 7)),
  saved(2, "Eksperymenty", using(8, 7)),
  saved(3, "Spacer", plain),
];
const revisions = (state) => state.programs.map((each) => each.contentRevision);

test("a saved change of the rules of a function raises each program that uses it once, a new name none", () => {
  // decision: D-442 "A save after which the program rules of a function differ from what they were raises the content revision of every program that uses it, and a save that changes its name alone raises none."
  const state = gameWith(LIST, [FIRE, FOOD]);
  const content = withCondition(FIRE, 1, below("temperatureBelow", 35));

  const edited = editFunction(state, 7, content).state;

  assert.deepEqual(edited.functions, [{ ...FIRE, ...content }, FOOD]);
  assert.deepEqual(revisions(edited), [1, 1, 0]);
  const same = editFunction(state, 7, { rules: FIRE.rules, nextRuleId: 4 });
  assert.deepEqual(revisions(same.state), [0, 0, 0]);
  const renamed = renameFunction(state, 7, " Ognisko ").state;
  assert.deepEqual(renamed.functions, [{ ...FIRE, name: "Ognisko" }, FOOD]);
  assert.deepEqual(revisions(renamed), [0, 0, 0]);
  const emptied = editFunction(state, 8, { rules: [], nextRuleId: 2 }).state;
  assert.deepEqual(listedFunction(emptied, 8).rules, []);
});

test("a function takes no content its kind, its shape or its numbers refuse", () => {
  const camp = functionOf(9, "Obóz", [rule(1, ALWAYS, FEED)], "camp");
  const state = gameWith(LIST, [FIRE, camp]);
  const content = (...rules) => {
    const { nextRuleId } = functionOf(1, "", rules);
    return { rules, nextRuleId };
  };
  for (const [id, refused] of [
    [7, content(rule(1, ALWAYS, { use: 9 }))],
    [7, content(rule(1, ALWAYS, GONE))],
    [7, content(rule(2 ** 26, ALWAYS, FEED))],
    [9, content(rule(1, ALWAYS, WANDER))],
  ])
    assert.throws(() => editFunction(state, id, refused), ProgramCheckError);
  const highest = content(rule(2 ** 26 - 1, ALWAYS, FEED));
  assert.deepEqual(
    listedFunction(editFunction(state, 7, highest).state, 7).rules,
    highest.rules,
  );
  assert.throws(() => editFunction(state, 5, highest), "no such function");
});

test("a function takes no empty name and none another function bears", () => {
  // decision: D-169 "The game takes for a function no name another function bears, by the same rules as among programs."
  const state = gameWith(LIST, [FIRE, FOOD]);
  assert.throws(() => renameFunction(state, 7, "  "), "empty");
  assert.throws(() => renameFunction(state, 7, "jedzenie "), "taken");
  // The name of a program is free for a function.
  assert.deepEqual(programName(state.functions, "Spacer", 7), {
    ok: true,
    name: "Spacer",
  });
  assert.equal(
    listedFunction(renameFunction(state, 7, "OGIEŃ").state, 7).name,
    "OGIEŃ",
  );
});

test("the users of a function are the programs of the list with the places of the using rules", () => {
  const program = programOf(
    [rule(1, ALWAYS, WANDER)],
    [rule(2, ALWAYS, { use: 8 }), rule(3, ALWAYS, { use: 7 })],
    [rule(4, ALWAYS, { use: 7 })],
  );
  const programs = [saved(5, "Las", program), saved(3, "Spacer", plain)];
  assert.deepEqual(functionUsers(programs, 7), [
    {
      program: programs[0],
      places: [
        { groupIndex: 1, ruleIndex: 1 },
        { groupIndex: 2, ruleIndex: 0 },
      ],
    },
  ]);
  assert.deepEqual(functionUsers(programs, 9), []);
});

test("a change of a function on the list touches no map run going on and no earning loop", () => {
  // decision: D-131 "A change of the program rules of a function that the copy uses, its discard included, resets what a change of the rules of the copy resets (D-164), and a change of a function saved outside the map run leaves the streak and the counts as they stand."
  const game = completedByAll({
    ...gameWith([saved(1, "Las", using(7, 8))], [FIRE, FOOD]),
    solvedMaps: ["forestEdge", "forest"],
  });
  const looped = startLoop(game, FOREST, 1000).state;
  const running = advanceMinutes(send(game, FOREST, 1000).state, 10).state;
  assert.ok(running.run.streak > 0, "precondition");
  for (const state of [looped, running]) {
    const { state: edited, events } = editFunction(frozen(state), 7, {
      rules: [],
      nextRuleId: 3,
    });
    assert.deepEqual(events, []);
    for (const field of ["run", "loops", "ruleCounts", "ruleFaults"])
      assert.deepEqual(edited[field], state[field], field);
    assert.deepEqual(listedFunction(edited, 7).rules, []);
  }
});

test("the counts beside the program after „Zakończ” start anew for the rules a list act changes", () => {
  const walk = functionOf(7, "Spacer", [
    rule(1, below("backpackRoomBelow", 1), FEED),
    rule(2, ALWAYS, WANDER),
  ]);
  const game = gameWith([saved(1, "Las", using(7))], [walk]);
  const ended = end(
    advanceMinutes(send(game, FOREST, 1000).state, 20).state,
  ).state;
  const wandering = innerRuleId({ user: 1, inner: 2 });
  assert.ok(ended.ruleCounts[wandering] > 0, "precondition");

  const other = withCondition(walk, 1, HUNGRY);
  assert.deepEqual(
    editFunction(ended, 7, other).state.ruleCounts,
    ended.ruleCounts,
  );
  const changed = editFunction(ended, 7, withCondition(walk, 2, HUNGRY)).state;
  assert.equal(changed.ruleCounts[wandering], 0);
  assert.deepEqual(unfoldUse(ended, 1, 1).state.ruleCounts, { 2: 0, 3: 0 });
});

test("a function a saved program or the map run uses is not deleted", () => {
  // decision: D-1144 "A map run that ended holds the function until „Zakończ”, since „Restart” starts a map run with the same copy"
  const game = gameWith(LIST, [FIRE, FOOD, functionOf(9, "Wolna", [])]);
  assert.deepEqual(deleteRefusal(game, 7), { kind: "programs", count: 2 });
  assert.throws(() => deleteFunction(game, 7), "used by programs");
  assert.equal(deleteRefusal(game, 9), null);
  const left = deleteFunction(game, 9).state;
  assert.deepEqual(left.functions, [FIRE, FOOD]);
  assert.equal(left.nextFunctionId, 20);

  // The map run goes with program 2, the only one that uses the function 8.
  const sent = send(game, { ...FOREST, programId: 2 }, 1000).state;
  assert.deepEqual(deleteRefusal(sent, 8), { kind: "programs", count: 1 });
  assert.deepEqual(deleteRefusal(sent, 7), { kind: "programs", count: 2 });
  const alone = deleteProgram(sent, 2).state;
  assert.deepEqual(deleteRefusal(alone, 8), { kind: "programs", count: 1 });
  assert.deepEqual(deleteRefusal(alone, 7), { kind: "programs", count: 2 });

  // The copy uses it no more, but „Porzuć zmiany” would give the use back.
  const dropped = setProgram(sent, plain).state;
  const off = { ...dropped, programs: [LIST[0], saved(2, "Inny", plain)] };
  assert.deepEqual(deleteRefusal(off, 8), { kind: "programs", count: 1 });

  const dead = {
    ...alone,
    run: { ...alone.run, death: { minute: 3, cause: "cold" } },
  };
  assert.deepEqual(deleteRefusal(dead, 8), { kind: "endedRun" });
  assert.deepEqual(deleteRefusal(dead, 7), { kind: "programs", count: 1 });
  assert.throws(() => deleteFunction(dead, 8), "used by the ended map run");
});

test("an earning loop holds no function back", () => {
  // decision: D-1144 "An earning loop holds no function back, since it plays its own copy, and a function that nothing uses can be deleted."
  const game = completedByAll({
    ...gameWith(LIST, [FIRE, FOOD]),
    solvedMaps: ["forestEdge", "forest"],
  });
  const looped = startLoop(game, { ...FOREST, programId: 2 }, 1000).state;
  const alone = deleteProgram(looped, 2).state;
  assert.equal(deleteRefusal(alone, 8), null);
  const { state } = deleteFunction(alone, 8);
  assert.deepEqual(state.functions, [FIRE]);
  assert.deepEqual(state.loops, looped.loops);
});

const eat = (item) => ({ kind: "eat", item });
const gather = (resource) => ({ kind: "gather", resource });
const stock = (item, value) => ({ kind: "itemBelow", item, value });
const place = (ruleId, at, of = "thing") => ({ ruleId, at, of });
const valued = (values) => ({ use: 7, values });

test("a function is made with the variables chosen on the rules of the group, and its use holds what stood there", () => {
  // decision: D-1201 "A use of a function just picked in a rule holds at once in each variable its initial value, the thing or the number that stood in the rules when the variable was made."
  // decision: D-1142 "Before the function is made, the player chooses its variables (D-1207) on the rules of the group, in the place of the editing of the group, and then makes the function, with no variable too, or gives up, which leaves the group as it was."
  const program = withFireGroup(
    rule(5, stock("berry", 3), gather("berry")),
    rule(3, HUNGRY, eat("berry")),
  );
  const state = gameWith([saved(1, "Las", program)]);
  const plain = groupContent(program.groups[1]);
  const berry = withVariableChosen(plain, place(1, "action"));
  const chosen = withVariableRenamed(
    withVariableChosen(berry, place(1, [], "number")),
    1,
    "jedzenie",
  );

  const made = makeFunction(state, 1, 2, chosen).state;

  assert.deepEqual(made.functions, [
    withVariables(
      functionOf(1, "Ogień", [
        rule(
          1,
          thing(1, number(2, stock("berry", 3))),
          thing(1, gather("berry")),
        ),
        rule(2, HUNGRY, thing(1, eat("berry"))),
      ]),
      thingVariable(1, "berry", "jedzenie"),
      numberVariable(2, "itemBelow", 3, "liczba"),
    ),
  ]);
  assert.deepEqual(listed(made, 1).program.groups[1].rules, [
    rule(9, COLD, { use: 1, values: { 1: "berry", 2: 3 } }),
  ]);
  assertLoadsBack(made);

  // Every choice taken back makes the function of today.
  const none = withChoiceTakenBack(berry, 1, plain);
  assert.deepEqual(
    makeFunction(state, 1, 2, none).state,
    makeFunction(state, 1, 2).state,
  );
  const emptied = { ...plain, variables: [], nextVariableId: 4 };
  assert.deepEqual(
    makeFunction(state, 1, 2, emptied).state,
    makeFunction(state, 1, 2).state,
  );
  const other = withPlainAt(chosen, place(2, "action"), "driedBerry");
  assert.throws(
    () => makeFunction(state, 1, 2, other),
    /not that of the group/,
  );
});

// Its rules: gather while there is less of the thing than the number, and eat it.
const FETCH = withVariables(
  functionOf(7, "Zdobądź", [
    rule(1, thing(1, number(2, stock("moss", 1))), thing(1, gather("moss"))),
    rule(2, HUNGRY, thing(3, eat("berry"))),
  ]),
  thingVariable(1, "moss"),
  numberVariable(2, "itemBelow", 1),
  thingVariable(3, "berry"),
);
const STICKS = valued({ 1: "stick", 2: 6, 3: "driedBerry" });
const BERRIES = valued({ 1: "berry", 2: 4, 3: "berry" });

test("„Rozwiń na reguły” writes the values of that use as plain things and numbers", () => {
  // decision: D-1143 "The new rules hold the values of that use in the places of the variables, as things and numbers of their own, and no variable."
  const program = programOf([rule(1, COLD, STICKS), rule(2, ALWAYS, BERRIES)]);
  const state = gameWith([saved(1, "Las", program)], [FETCH]);
  const unfolded = unfoldUse(state, 1, 1).state;
  assert.deepEqual(listed(unfolded, 1).program.groups[0].rules, [
    rule(3, all(COLD, stock("stick", 6)), gather("stick")),
    rule(4, all(COLD, HUNGRY), eat("driedBerry")),
    rule(2, ALWAYS, BERRIES),
  ]);
  assert.deepEqual(unfolded.functions, [FETCH]);
  assertLoadsBack(unfolded);
});

test("a use whose value is gone or does not fit does not unfold, each with a reason of its own", () => {
  // decision: D-1143 "The button stands off, with a sentence why, also where a value of the use does not work in this version (D-547) or does not fit a rule of the function (D-1202)."
  const idle = withVariables(
    { ...FETCH, rules: [...FETCH.rules] },
    ...FETCH.variables,
    thingVariable(4, "moss"),
  );
  const values = { 1: "stick", 2: 6, 3: "berry", 4: "moss" };
  const cases = [
    [null, values],
    ["goneValue", { ...values, 1: GONE }],
    ["goneValue", { ...values, 4: GONE }],
    ["goneValue", { ...values, 1: GONE, 3: "stick" }],
    ["unfitValue", { ...values, 3: "stick" }],
    [null, { ...values, 4: "bandage" }],
  ];
  for (const [reason, held] of cases) {
    const program = programOf([rule(1, HUNGRY, valued(held))]);
    assert.equal(unfoldRefusal(program, 1, [idle]), reason);
    const state = gameWith([saved(1, "Las", program)], [idle]);
    if (reason !== null) assert.throws(() => unfoldUse(state, 1, 1), reason);
  }
  const broken = { ...idle, rules: [rule(1, GONE, EXPLORE)] };
  const program = programOf([rule(1, HUNGRY, valued({ ...values, 1: GONE }))]);
  assert.equal(unfoldRefusal(program, 1, [broken]), "goneFunction");
});

const TWO = [
  saved(1, "Patyki", programOf([rule(1, ALWAYS, STICKS)])),
  saved(2, "Jagody", programOf([rule(1, ALWAYS, BERRIES)])),
];
const firstUse = (state, id) => actionsOf(listed(state, id).program)[0];

test("a value stays at a change of the function where the variable is the same, and is the initial one otherwise", () => {
  // decision: D-1204 "At a change of its function a use keeps the value of a variable of the same number, kind, kind of condition and initial value, and in every other variable it begins as a new use does (D-1201), except that a save from a map run passes by no thing for the map."
  // decision: D-1204 "A use holds exactly the variables its function has, so the value of a variable that is gone goes with it."
  const state = gameWith(TWO, [FETCH]);
  const [first, second, third] = FETCH.variables;
  const edited = (change) => {
    const next = editFunction(state, 7, { ...FETCH, ...change }).state;
    assertLoadsBack(next);
    return firstUse(next, 1).values;
  };
  assert.deepEqual(
    edited({ variables: [third, { ...first, name: "inna" }, second] }),
    STICKS.values,
  );
  assert.deepEqual(
    edited({ variables: [{ ...first, initial: "fiber" }, second, third] }),
    {
      ...STICKS.values,
      1: "fiber",
    },
  );
  // The number belongs to another kind of condition now, with the same initial value.
  assert.deepEqual(
    edited({
      rules: [
        rule(
          1,
          {
            kind: "hereBelow",
            resource: "moss",
            value: 1,
            thingVariable: 1,
            numberVariable: 2,
          },
          EXPLORE,
        ),
        FETCH.rules[1],
      ],
      variables: [first, { ...second, condition: "hereBelow" }, third],
    }),
    { ...STICKS.values, 2: 1 },
  );
  assert.deepEqual(
    edited({ rules: [FETCH.rules[0]], variables: [first, second] }),
    { 1: "stick", 2: 6 },
  );
  assert.deepEqual(edited({ rules: [], variables: [] }), {});
  // A new variable whose thing does not fit begins with the first fitting thing discovered.
  const berryFirst = state.understanding.items.find((item) =>
    ["berry", "driedBerry"].includes(item),
  );
  assert.equal(berryFirst, "berry", "precondition");
  assert.deepEqual(
    edited({
      rules: [...FETCH.rules, rule(3, ALWAYS, thing(4, eat("berry")))],
      nextRuleId: 4,
      variables: [...FETCH.variables, thingVariable(4, "stick")],
      nextVariableId: 5,
    }),
    { ...STICKS.values, 4: "berry" },
  );
});

test("a change of a function raises only the programs whose rules differ with the values written in", () => {
  // decision: D-442 "A save after which a value in a use that a rule of the function holds differs raises the content revision of its program."
  const state = gameWith(TWO, [FETCH]);
  const after = (content) => revisions(editFunction(state, 7, content).state);
  assert.deepEqual(after(withVariableRenamed(FETCH, 1, "surowiec")), [0, 0]);
  // The berry in place of the variable is what the second program ate already.
  const plain = withPlainAt(FETCH, place(2, "action"), "berry");
  assert.deepEqual(after(plain), [1, 0]);
  assert.deepEqual(after(withoutVariable(plain, 3)), [1, 0]);
  assert.deepEqual(after(withVariableAt(FETCH, place(2, "action"), 1)), [1, 0]);

  const value = (item) =>
    programOf([rule(1, ALWAYS, valued({ ...STICKS.values, 3: item }))]);
  const changed = editProgram(state, 1, value("berry")).state;
  assert.deepEqual(revisions(changed), [1, 0]);
  const same = editProgram(state, 1, value("driedBerry")).state;
  assert.deepEqual(revisions(same), [0, 0]);
});

test("content that names no variables leaves those of the function", () => {
  const state = gameWith(TWO, [FETCH]);
  const content = withCondition(FETCH, 2, below("satietyBelow", 20));
  assert.ok(!("variables" in content), "precondition");
  const edited = editFunction(state, 7, content).state;
  assert.deepEqual(edited.functions, [{ ...FETCH, ...content }]);
  assert.deepEqual(firstUse(edited, 1), STICKS);
});

test("the counts beside the program after „Zakończ” stay at a variable and go at a value of that use", () => {
  // decision: D-93 "So does a change of a value in that use that a rule of the function holds, for that use alone, while a change of the function after which its rules with the values of that use written in stay as they were, such as a variable added, named or deleted, leaves the counts of that use as they stand."
  const program = programOf([
    rule(1, ALWAYS, STICKS),
    rule(2, ALWAYS, BERRIES),
  ]);
  const at = (user, inner) => innerRuleId({ user, inner });
  const state = {
    ...gameWith([saved(1, "Las", program)], [FETCH]),
    countsProgram: 1,
    ruleCounts: { [at(1, 1)]: 5, [at(1, 2)]: 4, [at(2, 1)]: 3, [at(2, 2)]: 2 },
  };
  const added = editFunction(state, 7, {
    ...FETCH,
    variables: [...FETCH.variables, thingVariable(4, "moss")],
    nextVariableId: 5,
  }).state;
  assert.deepEqual(added.ruleCounts, state.ruleCounts);
  // The thing of the first rule alone: the whole of that use starts anew.
  const fiber = valued({ ...STICKS.values, 1: "fiber" });
  const changed = editProgram(
    state,
    1,
    programOf([rule(1, ALWAYS, fiber), rule(2, ALWAYS, BERRIES)]),
  ).state;
  assert.deepEqual(changed.ruleCounts, {
    ...state.ruleCounts,
    [at(1, 1)]: 0,
    [at(1, 2)]: 0,
  });
  // The rule of the function changes in the first use alone, and its other rule stays there.
  const plain = withPlainAt(FETCH, place(2, "action"), "berry");
  assert.deepEqual(editFunction(state, 7, plain).state.ruleCounts, {
    ...state.ruleCounts,
    [at(1, 2)]: 0,
  });
});

test("a group with a gone thing in a value of a use holds a gone element", () => {
  const group = (values) =>
    programOf([rule(1, ALWAYS, valued(values))]).groups[0];
  assert.equal(groupHoldsGone(group({ 1: GONE })), true);
  assert.equal(groupHoldsGone(group({ 1: "stick", 2: 3 })), false);
});
