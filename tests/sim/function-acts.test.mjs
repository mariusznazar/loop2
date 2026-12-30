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
import { startLoop } from "../../dist/browser/sim/loop.js";
import {
  checkProgram,
  ProgramCheckError,
} from "../../dist/browser/sim/program-check.js";
import { innerRuleId } from "../../dist/browser/sim/program-functions.js";
import { deleteProgram, programName } from "../../dist/browser/sim/programs.js";
import {
  all,
  ALWAYS,
  any,
  below,
  EXPLORE,
  functionOf,
  gameWith,
  listed,
  listedFunction,
  programOf,
  rule,
  saved,
  WANDER,
  withCondition,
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
