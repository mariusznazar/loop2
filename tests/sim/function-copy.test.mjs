// The functions in the copy of a map run: made there, picked from the list, changed there, discarded and
// saved, into the program and as a new one, and what the closing of a map run and a reset leave.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  deleteFunction,
  editFunction,
  editFunctionInCopy,
  makeFunction,
  makeFunctionInCopy,
  renameFunction,
  unfoldUseInCopy,
} from "../../dist/browser/sim/function-acts.js";
import {
  saveOutcome,
  usableInCopy,
} from "../../dist/browser/sim/function-copy.js";
import {
  advanceMinutes,
  restart,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { keepCopy } from "../../dist/browser/sim/kept-copy.js";
import { ProgramCheckError } from "../../dist/browser/sim/program-check.js";
import { innerRuleId } from "../../dist/browser/sim/program-functions.js";
import {
  copyHasUnsavedChanges,
  discardCopyChanges,
  editProgram,
  programHasChangesCopyLacks,
  saveCopyAsNewProgram,
  saveCopyIntoProgram,
  switchProgram,
} from "../../dist/browser/sim/programs.js";
import { resetByScope } from "../../dist/browser/sim/reset-scope.js";
import {
  groupContent,
  withoutVariable,
  withPlainAt,
  withVariableChosen,
  withVariableRenamed,
} from "../../dist/browser/sim/variable-edits.js";
import {
  actionsOf,
  ALWAYS,
  assertLoadsBack,
  below,
  EXPLORE,
  functionOf,
  gameWith,
  listed,
  listedFunction,
  programOf,
  rule,
  saved,
  thing,
  thingVariable,
  WANDER,
  withCondition,
  withVariables,
} from "./function-fixture.mjs";
import { frozen } from "./frozen.mjs";

const HUNGRY = below("satietyBelow", 30);
const HUNGRIER = below("satietyBelow", 20);
const COLD = below("temperatureBelow", 30);
const EAT = { kind: "eat", item: "berry" };
const use = (id) => ({ use: id });

// Its first rule never holds in the first minutes, and its second explores.
const WALK = functionOf(4, "Marsz", [
  rule(1, HUNGRY, EAT),
  rule(2, ALWAYS, EXPLORE),
]);
const FOOD = functionOf(5, "Jedzenie", [rule(1, HUNGRY, EAT)]);
const SPARE = functionOf(6, "Zapas", [rule(1, HUNGRY, EAT)]);
const FUNCTIONS = [WALK, FOOD, SPARE];
const PLAYED = programOf([
  rule(1, COLD, use(5)),
  rule(2, HUNGRY, use(4)),
  rule(3, ALWAYS, use(4)),
]);
const OTHER = programOf([rule(1, ALWAYS, use(4))]);
const PLAIN = programOf([rule(1, ALWAYS, WANDER)]);
const LIST = [
  saved(1, "Las", PLAYED),
  saved(2, "Inny", OTHER),
  saved(3, "Spacer", PLAIN),
];

/** Ala 10 minutes on a map run of `programId`, each of them explored, with a beaten attack. */
function playing(programId = 1, game = gameWith(LIST, FUNCTIONS)) {
  const ids = { mapId: "forest", characterId: 1, programId };
  const { state } = advanceMinutes(send(game, ids, 1000).state, 10);
  assert.equal(state.run.streak, 10, "precondition");
  return frozen({ ...state, run: { ...state.run, defeatedAttacks: 1 } });
}

const progress = ({ run }) => [run.streak, run.defeatedAttacks];
const copyOf = (state) => state.run.copy;
const outcome = (state) =>
  saveOutcome(copyOf(state), state.programs, state.functions);
const revisions = (state) => state.programs.map((each) => each.contentRevision);
const ids = (functions) => functions.map(({ id }) => id);
const WALK_CHANGED = withCondition(WALK, 1, HUNGRIER);
const FOOD_CHANGED = withCondition(FOOD, 1, HUNGRIER);
const NOTHING_TOLD = { changes: [], unfit: [], lost: [], outside: [] };

test("a function made in the map run stands there alone and goes with „Porzuć zmiany”", () => {
  // decision: D-1142 "A function made in a map run stands in that map run alone, its pick of an action included"
  const state = playing(3);

  const { state: made, events } = makeFunctionInCopy(state, 1);

  const own = functionOf(20, "Grupa", [rule(1, ALWAYS, WANDER)]);
  assert.deepEqual(made.functions, FUNCTIONS);
  assert.equal(made.nextFunctionId, 21);
  assert.deepEqual(copyOf(made).functions, [own]);
  assert.deepEqual(copyOf(made).program.groups[0].rules, [
    rule(2, ALWAYS, use(20)),
  ]);
  assert.deepEqual(made.programs, state.programs);
  assert.deepEqual(progress(made), [0, 0]);
  assert.deepEqual(
    events.map(({ kind, streak }) => [kind, streak]),
    [["streakLost", 10]],
  );
  assert.deepEqual(made.ruleCounts, {
    [innerRuleId({ user: 2, inner: 1 })]: 0,
  });
  assert.deepEqual(
    ids(usableInCopy(copyOf(made), made.functions)),
    [20, 4, 5, 6],
  );

  const { state: back } = discardCopyChanges(made);
  assert.deepEqual(copyOf(back), copyOf(state));
  assert.deepEqual(ids(usableInCopy(copyOf(back), back.functions)), [4, 5, 6]);
  // Its number is given no more.
  assert.equal(back.nextFunctionId, 21);
});

test("a function made in the map run avoids the names of the list and of the map run", () => {
  const program = programOf(
    [rule(1, ALWAYS, WANDER)],
    [rule(2, ALWAYS, EXPLORE)],
  );
  const named = functionOf(4, "grupa", []);
  let state = playing(1, gameWith([saved(1, "Las", program)], [named]));
  state = makeFunctionInCopy(state, 1).state;
  state = makeFunctionInCopy(state, 2).state;
  assert.deepEqual(
    copyOf(state).functions.map(({ name }) => name),
    ["Grupa (2)", "Grupa (3)"],
  );
});

test("„Zapisz w programie” puts a function made in the map run on the list, renumbered in name where taken", () => {
  // decision: D-1142 "A function made in a map run stands in that map run alone, its pick of an action included; a save of the program puts it on the player's list, under the first free „(n)” where its name was taken meanwhile, and „Porzuć zmiany” removes it."
  const programs = [saved(2, "Inny", PLAIN), saved(3, "Spacer", PLAIN)];
  let state = playing(3, gameWith(programs));
  state = makeFunctionInCopy(state, 1).state;
  // Its name is taken on Programy before the save.
  state = makeFunction(state, 2, 1).state;
  assert.deepEqual(ids(state.functions), [2], "precondition");

  const { state: kept } = saveCopyIntoProgram(frozen(state));

  assert.deepEqual(
    kept.functions.map(({ id, name }) => [id, name]),
    [
      [2, "Grupa"],
      [1, "Grupa (2)"],
    ],
  );
  assert.deepEqual(listed(kept, 3).program, copyOf(state).program);
  assert.deepEqual(revisions(kept), [1, 1]);
  assert.equal(copyHasUnsavedChanges(kept), false);
  assert.deepEqual(copyOf(kept).functions, copyOf(kept).baseFunctions);
});

test("a function picked from the list enters the copy and its base in the version saved then", () => {
  // decision: D-164 "A function added to a program during a map run enters at the version saved at the moment it was added"
  let state = playing(3);
  state = editFunction(state, 5, FOOD_CHANGED).state;
  const picking = programOf([rule(1, ALWAYS, WANDER), rule(2, COLD, use(5))]);

  state = setProgram(state, picking).state;

  const entered = { ...FOOD, ...FOOD_CHANGED };
  assert.deepEqual(copyOf(state).functions, [entered]);
  assert.deepEqual(copyOf(state).baseFunctions, [entered]);
  assert.deepEqual(outcome(state), NOTHING_TOLD);

  // A use taken out and added again takes the version saved by then.
  state = editFunction(state, 5, { rules: [], nextRuleId: 2 }).state;
  assert.deepEqual(copyOf(state).functions, [entered]);
  state = setProgram(state, PLAIN).state;
  state = setProgram(state, picking).state;
  assert.deepEqual(copyOf(state).functions[0].rules, []);
  assert.equal(copyOf(state).functions.length, 1);
  assert.deepEqual(copyOf(discardCopyChanges(state).state).program, PLAIN);
});

test("a use the base has comes back in the version of the map run", () => {
  let state = playing(2);
  state = setProgram(state, PLAIN).state;
  state = editFunction(state, 4, WALK_CHANGED).state;
  state = setProgram(state, OTHER).state;
  assert.deepEqual(copyOf(state).functions, [WALK]);
  assert.equal(copyHasUnsavedChanges(state), false);
});

test("the pick of a map run holds no camp function and no deleted one", () => {
  const camp = functionOf(8, "Obóz", [rule(1, HUNGRY, EAT)], "camp");
  let state = playing(3, gameWith(LIST, [...FUNCTIONS, camp]));
  const picking = (id) =>
    programOf([rule(1, ALWAYS, WANDER), rule(2, COLD, use(id))]);
  assert.throws(() => setProgram(state, picking(8)), ProgramCheckError);
  state = setProgram(state, picking(6)).state;
  state = editFunctionInCopy(state, 6, { rules: [], nextRuleId: 2 }).state;
  state = setProgram(state, PLAIN).state;
  state = deleteFunction(state, 6).state;
  assert.deepEqual(ids(usableInCopy(copyOf(state), state.functions)), [4, 5]);
  assert.throws(() => setProgram(state, picking(6)), ProgramCheckError);
});

test("a change of a function in the map run acts in each use there and zeroes the progress", () => {
  // decision: D-131 "A change of the program rules of a function that the copy uses, its discard included, resets what a change of the rules of the copy resets (D-164)"
  const state = playing();
  const counted = innerRuleId({ user: 3, inner: 2 });
  assert.ok(state.ruleCounts[counted] > 0, "precondition");
  const changed = withCondition(WALK, 1, ALWAYS);

  const { state: edited, events } = editFunctionInCopy(state, 4, changed);

  assert.deepEqual(copyOf(edited).functions, [{ ...WALK, ...changed }, FOOD]);
  assert.deepEqual(copyOf(edited).baseFunctions, [WALK, FOOD]);
  assert.deepEqual(edited.functions, FUNCTIONS);
  assert.deepEqual(revisions(edited), [0, 0, 0]);
  assert.equal(copyHasUnsavedChanges(state), false);
  assert.equal(copyHasUnsavedChanges(edited), true);
  assert.deepEqual(progress(edited), [0, 0]);
  assert.deepEqual(events, [
    { kind: "streakLost", minute: 10, streak: 10, cause: "programChanged" },
  ]);
  assert.equal(edited.ruleCounts[counted], state.ruleCounts[counted]);

  const again = playing2(edited);
  const { state: back } = discardCopyChanges(again);
  assert.deepEqual(copyOf(back), copyOf(state));
  assert.equal(back.run.defeatedAttacks, 0);
  assert.equal(back.ruleCounts[counted], state.ruleCounts[counted]);

  const { state: same } = editFunctionInCopy(state, 4, {
    rules: WALK.rules,
    nextRuleId: 3,
  });
  assert.deepEqual(progress(same), [10, 1]);
  assert.throws(
    () => editFunctionInCopy(state, 6, FOOD_CHANGED),
    /no function 6/,
  );
});

/** `state` with a beaten attack again, for a second act to take. */
function playing2(state) {
  return frozen({ ...state, run: { ...state.run, defeatedAttacks: 1 } });
}

test("a changed rule of a function or of its use zeroes its counters alone", () => {
  // decision: D-93 "A rule with a function shows as „Wykonano {n}×” the sum of the firings of the function's rules in that use, each use counting apart, and a change of the condition of that rule starts those counts from zero."
  const at = (user, inner) => innerRuleId({ user, inner });
  const state = {
    ...playing(),
    ruleCounts: {
      [at(1, 1)]: 1,
      [at(2, 1)]: 2,
      [at(2, 2)]: 3,
      [at(3, 1)]: 4,
      [at(3, 2)]: 5,
    },
  };
  const inFunction = editFunctionInCopy(state, 4, WALK_CHANGED).state;
  assert.deepEqual(inFunction.ruleCounts, {
    [at(1, 1)]: 1,
    [at(2, 1)]: 0,
    [at(2, 2)]: 3,
    [at(3, 1)]: 0,
    [at(3, 2)]: 5,
  });

  const [first, second, third] = PLAYED.groups[0].rules;
  const using = programOf([first, { ...second, condition: COLD }, third]);
  assert.deepEqual(setProgram(state, using).state.ruleCounts, {
    ...state.ruleCounts,
    [at(2, 1)]: 0,
    [at(2, 2)]: 0,
  });

  // The other function holds the very same rule under the same number.
  const swapped = programOf([{ ...first, action: use(6) }, second, third]);
  assert.deepEqual(setProgram(state, swapped).state.ruleCounts, {
    ...state.ruleCounts,
    [at(1, 1)]: 0,
  });
});

test("a use unfolded in the map run changes that use of the copy alone", () => {
  const state = playing();
  const unfolded = unfoldUseInCopy(state, 2).state;
  assert.deepEqual(copyOf(unfolded).program.groups[0].rules, [
    rule(1, COLD, use(5)),
    rule(4, { connective: "all", parts: [HUNGRY, HUNGRY] }, EAT),
    rule(5, HUNGRY, EXPLORE),
    rule(3, ALWAYS, use(4)),
  ]);
  assert.deepEqual(copyOf(unfolded).functions, [WALK, FOOD]);
  assert.deepEqual(unfolded.programs, state.programs);
  assert.equal(unfolded.ruleCounts[5], 0);
  assert.deepEqual(progress(unfolded), [0, 0]);
});

test("„Zapisz w programie” writes the changed functions still used and raises the programs with them", () => {
  // decision: D-164 "„Zapisz w programie” saves besides the program only the functions that differ from what the map run started with or last saved, and beside it stands which other programs change too, with no sentence where none do."
  let state = editFunctionInCopy(playing(), 4, WALK_CHANGED).state;
  // The other function changes on Programy meanwhile, and the changed one gets a new name there.
  state = editFunction(state, 5, FOOD_CHANGED).state;
  state = renameFunction(state, 4, "Wędrówka").state;
  const revisionsBefore = revisions(state);
  assert.deepEqual(revisionsBefore, [1, 0, 0], "precondition");
  const food = listedFunction(state, 5);
  assert.deepEqual(outcome(state), {
    changes: [listed(state, 2)],
    unfit: [],
    lost: [],
    outside: [{ saved: food, replaced: false }],
  });

  const { state: kept, events } = saveCopyIntoProgram(playing2(state));

  assert.deepEqual(events, []);
  assert.deepEqual(kept.functions, [
    { ...WALK, ...WALK_CHANGED, name: "Wędrówka" },
    food,
    SPARE,
  ]);
  assert.deepEqual(revisions(kept), [2, 1, 0]);
  assert.deepEqual(copyOf(kept).program, copyOf(state).program);
  assert.deepEqual(copyOf(kept).functions, copyOf(state).functions);
  assert.equal(kept.run.defeatedAttacks, 1);
  assert.deepEqual(kept.ruleCounts, state.ruleCounts);
  assert.equal(copyHasUnsavedChanges(kept), false);
  // What changed outside the map run stays told, since the map run still lacks it.
  assert.deepEqual(outcome(kept), {
    ...NOTHING_TOLD,
    outside: [{ saved: food, replaced: false }],
  });
});

test("a save of the program and of its function raises its content revision by one", () => {
  let state = editFunctionInCopy(playing(), 4, WALK_CHANGED).state;
  const [first, , third] = PLAYED.groups[0].rules;
  state = setProgram(state, {
    ...PLAYED,
    groups: [{ ...PLAYED.groups[0], rules: [first, third] }],
  }).state;
  assert.deepEqual(revisions(saveCopyIntoProgram(state).state), [1, 1, 0]);
});

test("the fix of a function the program no longer uses is lost at the save", () => {
  // decision: D-164 "A function the program no longer uses keeps what it was, so the fix of it is lost at the save, and a sentence there says so."
  let state = editFunctionInCopy(playing(2), 4, WALK_CHANGED).state;
  state = setProgram(state, PLAIN).state;
  assert.deepEqual(outcome(state), {
    changes: [],
    unfit: [],
    lost: [{ ...WALK, ...WALK_CHANGED }],
    outside: [],
  });
  const { state: kept } = saveCopyIntoProgram(state);
  assert.deepEqual(kept.functions, FUNCTIONS);
  assert.deepEqual(revisions(kept), [0, 1, 0]);
  assert.ok(!("functions" in copyOf(kept)));
  assert.equal(copyHasUnsavedChanges(kept), false);
});

test("a save says it replaces the change of a function made outside only where the map run changed it too", () => {
  // decision: D-172 "While a function the copy uses holds a saved change that the copy lacks, a line like this one names the function, and it says that a save will replace that change only where the function was changed in the map run too."
  let state = editFunction(playing(), 4, { rules: [], nextRuleId: 3 }).state;
  const { program } = listed(state, 1);
  assert.deepEqual(outcome(state).outside, [
    { saved: listedFunction(state, 4), replaced: false },
  ]);
  assert.equal(copyHasUnsavedChanges(state), false);
  state = editFunctionInCopy(state, 4, WALK_CHANGED).state;
  assert.deepEqual(outcome(state).outside, [
    { saved: listedFunction(state, 4), replaced: true },
  ]);
  const { state: kept } = saveCopyIntoProgram(state);
  assert.deepEqual(listedFunction(kept, 4), { ...WALK, ...WALK_CHANGED });
  assert.deepEqual(listed(kept, 1).program, program);
  assert.deepEqual(outcome(kept), NOTHING_TOLD);
  // The same change made in both places is lacked by neither.
  const twice = editFunctionInCopy(
    editFunction(playing(), 4, WALK_CHANGED).state,
    4,
    WALK_CHANGED,
  ).state;
  assert.deepEqual(outcome(twice), NOTHING_TOLD);
  assert.deepEqual(revisions(saveCopyIntoProgram(twice).state), [1, 1, 0]);
});

test("„Zapisz jako nowy program” makes a new function of a changed one and leaves the old ones", () => {
  // decision: D-1145 "„Zapisz jako nowy program” and the keeping of a program „(z wyprawy)” (D-546) make for each function changed in the map run a new function, named as the old one with „(n)”, which the new program uses, and the old functions and programs stay as they were."
  // decision: D-171 "A change of a function made in a map run is an unsaved change of the program, which „Porzuć zmiany” undoes (D-164), and a function changed only on Programy stays shared after „Zapisz jako nowy program”, in its new version."
  let state = editFunctionInCopy(playing(), 4, WALK_CHANGED).state;
  state = editFunction(state, 5, FOOD_CHANGED).state;

  const { state: kept } = saveCopyAsNewProgram(playing2(state), "Nocny");

  const copied = { ...WALK, ...WALK_CHANGED, id: 20, name: "Marsz (2)" };
  assert.deepEqual(kept.functions, [...state.functions, copied]);
  assert.equal(kept.nextFunctionId, 21);
  assert.deepEqual(kept.programs.slice(0, 3), state.programs);
  assert.deepEqual(kept.programs[3], {
    ...saved(
      10,
      "Nocny",
      programOf([
        rule(1, COLD, use(5)),
        rule(2, HUNGRY, use(20)),
        rule(3, ALWAYS, use(20)),
      ]),
    ),
  });
  assert.deepEqual(copyOf(kept), {
    program: kept.programs[3].program,
    programId: 10,
    deletedName: null,
    base: kept.programs[3].program,
    functions: [copied, FOOD],
    baseFunctions: [copied, FOOD],
  });
  assert.deepEqual(progress(kept), progress(playing2(state)));
  assert.deepEqual(kept.ruleCounts, state.ruleCounts);
  assert.equal(copyHasUnsavedChanges(kept), false);
});

test("the closing of a map run keeps its changed functions as new ones", () => {
  // decision: D-1145 "„Zapisz jako nowy program” and the keeping of a program „(z wyprawy)” (D-546) make for each function changed in the map run a new function"
  const state = editFunctionInCopy(playing(), 4, WALK_CHANGED).state;
  const scope = {
    characters: false,
    chest: false,
    maps: true,
    discoveries: false,
    programs: false,
  };
  const copied = { ...WALK, ...WALK_CHANGED, id: 20, name: "Marsz (2)" };
  for (const closing of [scope, { ...scope, maps: false, characters: true }]) {
    const reset = resetByScope(state, closing, 2000);
    assert.equal(reset.keptName, "Las (z wyprawy)");
    assert.deepEqual(reset.state.functions, [...FUNCTIONS, copied]);
    assert.equal(reset.state.nextFunctionId, 21);
    assert.deepEqual(
      reset.state.programs
        .at(-1)
        .program.groups[0].rules.map(({ action }) => action.use),
      [5, 20, 20],
    );
    const untouched = resetByScope(playing(), closing, 2000).state;
    assert.deepEqual(untouched.functions, FUNCTIONS);
    assert.deepEqual(untouched.programs, LIST);
  }
  const list = { functions: FUNCTIONS, nextFunctionId: 20 };
  const kept = keepCopy(LIST, 10, copyOf(playing()), list);
  assert.equal(kept.name, null);
});

test("„Programy” of „Zacznij od nowa” takes the functions, and the map run goes on with its own", () => {
  // decision: D-1150 "„Programy” of „Zacznij od nowa” (D-402) removes the functions with the programs, the window says so, and the map run and the earning loops go on with their copies; „Mapy” and „Postacie” leave the functions."
  // decision: D-1145 "Where „Programy” of „Zacznij od nowa” removed the functions (D-1150), „Zapisz jako nowy program” makes every function the map run uses."
  const state = playing();
  const scope = {
    characters: false,
    chest: false,
    maps: false,
    discoveries: false,
    programs: true,
  };

  const { state: reset } = resetByScope(state, scope, 2000);

  assert.deepEqual(reset.functions, []);
  assert.equal(reset.nextFunctionId, 20);
  assert.deepEqual(copyOf(reset).functions, [WALK, FOOD]);
  assert.deepEqual(progress(reset), [10, 1]);
  const kept = saveCopyAsNewProgram(frozen(reset), "Las").state;
  assert.deepEqual(kept.functions, [
    { ...WALK, id: 20 },
    { ...FOOD, id: 21 },
  ]);
  assert.equal(kept.nextFunctionId, 22);
  assert.deepEqual(
    kept.programs.at(-1).program.groups[0].rules.map(({ action }) => action),
    [use(21), use(20), use(20)],
  );
  assert.deepEqual(kept.ruleCounts, state.ruleCounts);
});

test("a switch takes the functions of the other program as the list holds them", () => {
  const state = editFunction(playing(), 4, WALK_CHANGED).state;
  const switched = switchProgram(state, 2).state;
  const walk = { ...WALK, ...WALK_CHANGED };
  assert.deepEqual(copyOf(switched).functions, [walk]);
  assert.deepEqual(copyOf(switched).baseFunctions, [walk]);
  assert.deepEqual(switched.ruleCounts, {
    [innerRuleId({ user: 1, inner: 1 })]: 0,
    [innerRuleId({ user: 1, inner: 2 })]: 0,
  });
  assert.ok(!("functions" in copyOf(switchProgram(state, 3).state)));
});

test("a restart carries the changed functions on as unsaved changes", () => {
  const state = editFunctionInCopy(playing(), 4, WALK_CHANGED).state;
  const again = restart(state).state;
  assert.deepEqual(copyOf(again), copyOf(state));
  assert.equal(copyHasUnsavedChanges(again), true);
});

test("a program of the list takes a use of a function of its kind", () => {
  const state = gameWith(LIST, FUNCTIONS);
  const edited = editProgram(state, 3, OTHER).state;
  assert.deepEqual(listed(edited, 3).program, OTHER);
  assert.throws(
    () => editProgram(state, 3, programOf([rule(1, ALWAYS, use(9))])),
    ProgramCheckError,
  );
});

// Catches a saved function that takes the lower of the two counters and gives a number to a second rule.
test("„Zapisz w programie” keeps the counter of a function whose list has handed out more rule numbers", () => {
  let state = editFunctionInCopy(playing(), 4, WALK_CHANGED).state;
  state = editFunction(state, 4, {
    rules: [...WALK.rules, rule(3, ALWAYS, WANDER)],
    nextRuleId: 4,
  }).state;

  const { state: kept } = saveCopyIntoProgram(playing2(state));

  assert.deepEqual(listedFunction(kept, 4), {
    ...WALK,
    ...WALK_CHANGED,
    nextRuleId: 4,
  });
});

// Catches a base that loses the functions it had when another is made, which „Porzuć zmiany” gives back.
test("a function made in a map run that already uses one leaves that one to „Porzuć zmiany”", () => {
  const program = programOf(
    [rule(1, ALWAYS, use(4))],
    [rule(2, ALWAYS, WANDER)],
  );
  const state = playing(1, gameWith([saved(1, "Las", program)], [WALK]));

  const { state: made } = makeFunctionInCopy(state, 2);
  const { state: back } = discardCopyChanges(made);

  assert.deepEqual(copyOf(back).functions, [WALK]);
  assert.deepEqual(copyOf(back).program, program);
});

const eat = (item) => ({ kind: "eat", item });
const drop = (item) => ({ kind: "drop", item });
const DROP_AT = { ruleId: 2, at: "action", of: "thing" };
const EAT_AT = { ruleId: 1, at: "action", of: "thing" };
const MEAL = functionOf(4, "Posiłek", [
  rule(1, HUNGRY, eat("berry")),
  rule(2, HUNGRIER, drop("stick")),
  rule(3, ALWAYS, EXPLORE),
]);
/** `MEAL` with a variable for the thing it eats. */
const FED = {
  ...withVariables(MEAL, thingVariable(1, "berry", "jedzenie")),
  rules: [rule(1, HUNGRY, thing(1, eat("berry"))), ...MEAL.rules.slice(1)],
};
const fed = (item) => ({ use: 4, values: { 1: item } });
const FED_LIST = [
  saved(
    1,
    "Las",
    programOf([
      rule(1, HUNGRY, fed("berry")),
      rule(2, ALWAYS, fed("driedBerry")),
    ]),
  ),
  saved(2, "Inny", programOf([rule(1, ALWAYS, fed("driedBerry"))])),
  saved(3, "Jagody", programOf([rule(1, ALWAYS, fed("berry"))])),
];
const fedGame = () => gameWith(FED_LIST, [FED]);
const listedUses = (state, id) => actionsOf(listed(state, id).program);

test("a changed value of a use in the map run does there what a changed rule does, and saved it raises the program", () => {
  // decision: D-131 "A change of a value in a use of a function that a rule of that function holds resets what a change of a program rule resets."
  // decision: D-164 "A variable added to a function and a value changed in a use during a map run belong to such a change of the copy."
  const at = (user, inner) => innerRuleId({ user, inner });
  const counts = Object.fromEntries(
    [1, 2].flatMap((user) => [1, 2, 3].map((inner) => [at(user, inner), 7])),
  );
  const state = { ...playing(1, fedGame()), ruleCounts: counts };
  const [first] = copyOf(state).program.groups[0].rules;
  const program = programOf([first, rule(2, ALWAYS, fed("berry"))]);

  const { state: changed, events } = setProgram(state, program);

  assert.deepEqual(progress(changed), [0, 0]);
  assert.deepEqual(
    events.map(({ kind }) => kind),
    ["streakLost"],
  );
  assert.deepEqual(changed.ruleCounts, {
    ...counts,
    [at(2, 1)]: 0,
    [at(2, 2)]: 0,
    [at(2, 3)]: 0,
  });
  assert.deepEqual(changed.programs, FED_LIST);
  assert.deepEqual(copyOf(discardCopyChanges(changed).state), copyOf(state));
  const { state: kept } = saveCopyIntoProgram(changed);
  assert.deepEqual(revisions(kept), [1, 0, 0]);
  assertLoadsBack(kept);
});

test("a variable added in the map run is an unsaved change, saved to the list with no change of a program", () => {
  // decision: D-164 "„Zapisz w programie” gives the uses in other programs the initial value of each variable it adds to the function, or what takes its place there (D-1204)."
  // decision: D-442 "A save of a function raises none of a program whose rules, with the values of its uses written into the rules of its functions, stay as they were, and so a variable added, named or deleted raises none."
  const state = playing(1, fedGame());
  const content = withVariableChosen(FED, DROP_AT);
  const { state: added, events } = editFunctionInCopy(state, 4, content);
  assert.deepEqual(events, []);
  assert.deepEqual(progress(added), [10, 1]);
  assert.deepEqual(added.ruleCounts, state.ruleCounts);
  assert.equal(copyHasUnsavedChanges(added), true);
  assert.deepEqual(added.functions, [FED]);
  assert.deepEqual(outcome(added), NOTHING_TOLD);
  assertLoadsBack(added);

  const { state: back, events: lost } = discardCopyChanges(added);
  assert.deepEqual(copyOf(back), copyOf(state));
  assert.deepEqual(progress(back), [10, 1]);
  assert.deepEqual(lost, []);

  const { state: kept } = saveCopyIntoProgram(added);
  const { rules, nextRuleId, variables, nextVariableId } = content;
  assert.deepEqual(kept.functions, [
    { ...FED, rules, nextRuleId, variables, nextVariableId },
  ]);
  assert.deepEqual(revisions(kept), [0, 0, 0]);
  const both = (item) => ({ use: 4, values: { 1: item, 2: "stick" } });
  assert.deepEqual(listedUses(kept, 1), [both("berry"), both("driedBerry")]);
  assert.deepEqual(listedUses(kept, 2), [both("driedBerry")]);
  assert.equal(copyHasUnsavedChanges(kept), false);
  assert.deepEqual(kept.ruleCounts, state.ruleCounts);
  assertLoadsBack(kept);
});

test("a save tells the programs whose rules change with their values, and the uses a thing no longer fits", () => {
  // decision: D-1148 "In a map run the sentence beside „Zapisz w programie” that names the other programs a save changes says the same of them."
  const state = playing(1, fedGame());
  // The berry in place of the variable: the third program eats berries already.
  const plain = editFunctionInCopy(state, 4, withPlainAt(FED, EAT_AT, "berry"));
  assert.deepEqual(outcome(plain.state), {
    ...NOTHING_TOLD,
    changes: [listed(state, 2)],
  });
  assert.deepEqual(
    revisions(saveCopyIntoProgram(plain.state).state),
    [1, 1, 0],
  );

  const sticks = [
    FED_LIST[0],
    saved(2, "Patyk", programOf([rule(1, ALWAYS, fed("stick"))])),
    saved(
      3,
      "Jagody",
      programOf([rule(1, ALWAYS, EXPLORE)], [rule(2, ALWAYS, fed("berry"))]),
    ),
  ];
  const dropping = {
    ...FED,
    rules: [rule(2, HUNGRIER, thing(1, drop("berry")))],
  };
  let edited = playing(1, gameWith(sticks, [dropping]));
  const eating = {
    ...FED,
    rules: [dropping.rules[0], rule(4, ALWAYS, thing(1, eat("berry")))],
    nextRuleId: 5,
  };
  edited = editFunctionInCopy(edited, 4, eating).state;
  const { changes, unfit } = outcome(edited);
  assert.deepEqual(changes, [sticks[1], sticks[2]]);
  assert.deepEqual(unfit, [
    {
      program: sticks[1],
      groupIndex: 0,
      ruleIndex: 0,
      ruleNumber: 2,
      reason: "patyk tu nie pasuje",
    },
  ]);
});

test("a function the list already holds as the map run left it is named in no use", () => {
  const idle = {
    ...withVariables(FOOD, thingVariable(1, "berry")),
    rules: [rule(1, HUNGRY, EXPLORE)],
  };
  const eating = { ...idle, rules: [rule(1, HUNGRY, thing(1, EAT))] };
  const both = programOf([
    rule(1, COLD, { use: 5, values: { 1: "stick" } }),
    rule(2, ALWAYS, use(4)),
  ]);
  const programs = [saved(1, "Las", both), saved(2, "Inny", both)];
  let state = playing(1, gameWith(programs, [WALK, idle]));
  state = editFunction(state, 5, eating).state;
  state = editFunctionInCopy(state, 5, eating).state;
  state = editFunctionInCopy(state, 4, WALK_CHANGED).state;
  const { changes, unfit } = outcome(state);
  assert.deepEqual(changes, [listed(state, 2)]);
  assert.deepEqual(unfit, []);
});

test("a value the program lost with a variable deleted on the list is no change the copy lacks", () => {
  const plain = withoutVariable(withPlainAt(FED, EAT_AT, "berry"), 1);
  const { state } = editFunction(playing(1, fedGame()), 4, plain);
  assert.deepEqual(listedUses(state, 1)[1], { use: 4, values: {} });
  assert.equal(programHasChangesCopyLacks(state), false);
});

test("a save writes the program with the variables of a function that only the list has changed", () => {
  const state = playing(1, fedGame());
  let listedMore = editFunction(
    state,
    4,
    withVariableChosen(FED, DROP_AT),
  ).state;
  assert.equal(programHasChangesCopyLacks(listedMore), false);
  assert.equal(copyHasUnsavedChanges(listedMore), false);
  listedMore = setProgram(listedMore, {
    ...copyOf(state).program,
    ...programOf([rule(2, ALWAYS, fed("berry"))]),
  }).state;
  const both = { use: 4, values: { 1: "berry", 2: "stick" } };

  const kept = saveCopyIntoProgram(listedMore).state;
  assert.deepEqual(listedUses(kept, 1), [both]);
  assert.deepEqual(actionsOf(copyOf(kept).program), [fed("berry")]);
  assert.deepEqual(revisions(kept), [1, 0, 0]);
  assert.equal(copyHasUnsavedChanges(kept), false);
  assert.equal(programHasChangesCopyLacks(kept), false);
  assertLoadsBack(kept);
  const other = editProgram(kept, 1, programOf([rule(2, HUNGRY, both)])).state;
  assert.equal(programHasChangesCopyLacks(other), true);

  const renewed = saveCopyAsNewProgram(listedMore, "Nowy").state;
  assert.deepEqual(listedUses(renewed, 10), [both]);
  assert.deepEqual(actionsOf(copyOf(renewed).program), [fed("berry")]);
  assert.deepEqual(renewed.functions, listedMore.functions);
  assertLoadsBack(renewed);
});

test("„Zapisz jako nowy program” makes a new function with the variables added in the map run", () => {
  const content = withVariableChosen(FED, DROP_AT);
  const state = editFunctionInCopy(playing(1, fedGame()), 4, content).state;
  const { state: kept } = saveCopyAsNewProgram(state, "Nowy");
  const copied = { ...FED, ...content, id: 20, name: "Posiłek (2)" };
  assert.deepEqual(kept.functions, [FED, copied]);
  assert.deepEqual(kept.programs.slice(0, 3), FED_LIST);
  assert.deepEqual(listedUses(kept, 10), [
    { use: 20, values: { 1: "berry", 2: "stick" } },
    { use: 20, values: { 1: "driedBerry", 2: "stick" } },
  ]);
  assert.deepEqual(progress(kept), [10, 1]);
  assert.deepEqual(kept.ruleCounts, state.ruleCounts);
  assertLoadsBack(kept);
});

test("a save keeps the names given to the variables on the list, and one added gives way to them", () => {
  let state = editFunctionInCopy(
    playing(1, fedGame()),
    4,
    withVariableChosen(FED, DROP_AT),
  ).state;
  state = editFunction(state, 4, withVariableRenamed(FED, 1, "Rzecz")).state;
  assert.deepEqual(outcome(state), NOTHING_TOLD);
  const { state: kept } = saveCopyIntoProgram(state);
  assert.deepEqual(
    listedFunction(kept, 4).variables.map(({ name }) => name),
    ["Rzecz", "rzecz (2)"],
  );
  assertLoadsBack(kept);
});

test("a variable of the map run replaces one the list has given the same number meanwhile", () => {
  const start = playing(
    1,
    gameWith(
      FED_LIST.map((each, at) => ({
        ...each,
        program: programOf([rule(1, ALWAYS, { use: 4 })]),
        id: at + 1,
      })),
      [MEAL],
    ),
  );
  const onList = withVariableChosen(MEAL, EAT_AT);
  let state = editFunction(start, 4, onList).state;
  state = editProgram(
    state,
    2,
    programOf([rule(1, ALWAYS, fed("driedBerry"))]),
  ).state;
  state = editFunctionInCopy(state, 4, withVariableChosen(MEAL, DROP_AT)).state;
  assert.deepEqual(outcome(state).outside, [
    { saved: listedFunction(state, 4), replaced: true },
  ]);
  const { state: kept } = saveCopyIntoProgram(state);
  assert.deepEqual(listedUses(kept, 2), [fed("stick")]);
  assert.deepEqual(revisions(kept), [0, 2, 0]);
  assertLoadsBack(kept);

  // A change with no variable takes the list's variable away, but its number is given to no other.
  let bare = editFunction(start, 4, onList).state;
  bare = editFunctionInCopy(bare, 4, withCondition(MEAL, 2, COLD)).state;
  bare = saveCopyIntoProgram(bare).state;
  const { variables, nextVariableId } = listedFunction(bare, 4);
  assert.deepEqual([variables, nextVariableId], [[], 2]);
  assertLoadsBack(bare);
});

test("a function made in the map run with variables holds them in its use there", () => {
  const state = playing(
    3,
    gameWith(
      [
        ...LIST.slice(0, 2),
        saved(
          3,
          "Jedz",
          programOf([rule(1, HUNGRY, eat("berry")), rule(2, ALWAYS, EXPLORE)]),
        ),
      ],
      FUNCTIONS,
    ),
  );
  const plain = groupContent(copyOf(state).program.groups[0]);
  const made = makeFunctionInCopy(
    state,
    1,
    withVariableChosen(plain, EAT_AT),
  ).state;
  assert.deepEqual(actionsOf(copyOf(made).program), [
    { use: 20, values: { 1: "berry" } },
  ]);
  assert.deepEqual(copyOf(made).functions[0].variables, [
    thingVariable(1, "berry", "rzecz"),
  ]);
  assertLoadsBack(made);
});
