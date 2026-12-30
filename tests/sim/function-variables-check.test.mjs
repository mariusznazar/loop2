// The program check over the variables of functions and the values of their uses (D-1200): what it takes
// from a function, from a program and from an edit of either, and what it refuses.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  checkFunctionContent,
  checkProgram,
  checkStoredFunctionContent,
  checkStoredProgram,
  ProgramCheckError,
} from "../../dist/browser/sim/program-check.js";
import {
  ALWAYS,
  EXPLORE,
  functionOf,
  programOf,
  rule,
} from "./function-fixture.mjs";

const stock = (item, value) => ({ kind: "itemBelow", item, value });
const here = (resource, value) => ({ kind: "hereBelow", resource, value });
const eat = (item) => ({ kind: "eat", item });
const gather = (resource) => ({ kind: "gather", resource });
const thing = (id, part) => ({ ...part, thingVariable: id });
const number = (id, part) => ({ ...part, numberVariable: id });
const thingVariable = (id, initial, name = `rzecz (${id})`) => ({
  id,
  name,
  kind: "thing",
  initial,
});
const numberVariable = (id, condition, initial, name = `liczba (${id})`) => ({
  id,
  name,
  kind: "number",
  condition,
  initial,
});

/** The content of a function: its rules from 1 on and its variables, numbered below the counter. */
function content(rules, variables, nextVariableId = 20) {
  const numbered = rules.map((each, at) => ({ ...each, id: at + 1 }));
  return {
    rules: numbered,
    nextRuleId: rules.length + 1,
    ...(variables && { variables, nextVariableId }),
  };
}

const edited = (value, kind = "map", previous = null, run = null) =>
  checkFunctionContent(value, run, previous, kind);
const stored = (value, kind = "map") => checkStoredFunctionContent(value, kind);
const CHECKS = [edited, stored];

function refused(check, name) {
  assert.throws(check, ProgramCheckError, name);
}

const GATHERING = content(
  [rule(0, thing(1, number(2, stock("moss", 1))), thing(1, gather("moss")))],
  [thingVariable(1, "moss"), numberVariable(2, "itemBelow", 8)],
);

test("a function with a thing and a number comes out of both checks as it stands", () => {
  // decision: D-1140 "Its rules may hold variables in place of things and numbers (D-1200)."
  for (const check of CHECKS)
    assert.deepEqual(check(GATHERING, "map"), GATHERING);
  // A function that has lost its last variable keeps the counter of their numbers.
  const emptied = content([rule(0, ALWAYS, EXPLORE)], []);
  for (const check of CHECKS) assert.deepEqual(check(emptied, "map"), emptied);
});

test("a number of „Wytrzymałość” may be a variable beside „Przeciwnik szykuje”, which takes none", () => {
  // decision: D-1200 "A function may have at most ten variables, each with a name, and a variable is a thing or a number: a thing stands where a condition or an action takes a thing, and a number where a condition takes a number."
  const prepares = { kind: "opponentPrepares", move: "guard" };
  const stamina = { kind: "staminaBelow", value: 50, opposite: true };
  const dodging = (first, second) =>
    content(
      [
        rule(
          0,
          { connective: "all", parts: [first, second] },
          { kind: "dodge" },
        ),
      ],
      [numberVariable(1, "staminaBelow", 50), thingVariable(2, "moss")],
    );
  const held = dodging(prepares, number(1, stamina));
  for (const check of CHECKS) {
    assert.deepEqual(check(held, "map"), held);
    refused(() => check(dodging(number(1, prepares), stamina), "map"));
    refused(() => check(dodging(thing(2, prepares), stamina), "map"));
    refused(() => check(content([], held.variables), "camp"));
  }
});

const things = (count) =>
  Array.from({ length: count }, (_, at) => thingVariable(at + 1, "moss"));

test("the check of a function refuses variables it cannot hold", () => {
  // decision: D-1200 "A function may have at most ten variables, each with a name, and a variable is a thing or a number"
  // decision: D-1200 "The name of a variable is not empty and repeats no other of the same function, letter case ignored, and nothing limits its length."
  const one = thingVariable(1, "moss");
  for (const check of CHECKS) {
    assert.ok(check(content([], things(10)), "map"));
    const long = thingVariable(1, "moss", "a".repeat(10_000));
    assert.ok(check(content([], [long]), "map"));
    const cases = {
      eleven: content([], things(11)),
      "an empty name": content([], [{ ...one, name: "" }]),
      "a blank name": content([], [{ ...one, name: "   " }]),
      "a name with space around it": content([], [{ ...one, name: " a" }]),
      "a name that is no text": content([], [{ ...one, name: 5 }]),
      "a name repeated in another case": content(
        [],
        [thingVariable(1, "moss", "Łup"), thingVariable(2, "moss", "łUP")],
      ),
      "two of one number": content([], [one, { ...one, name: "inna" }]),
      "a number at the counter": content([], [one], 1),
      "a number that is none": content([], [{ ...one, id: "1" }]),
      "no counter": { ...content([], [one]), nextVariableId: undefined },
      "a counter and no list": { ...content([]), nextVariableId: 2 },
      "a list that is none": content([], { 0: one, length: 1 }),
      "a list with a hole": content([], new Array(1)),
      "a variable that is none": content([], [null]),
      "an unknown key": content([], [{ ...one, more: 1 }]),
      "a key too few": content([], [{ id: 1, name: "a", kind: "thing" }]),
      "a kind that is none": content([], [{ ...one, kind: "spell" }]),
      "a thing that is no item": content([], [{ ...one, initial: "toString" }]),
      "a number for a thing": content([], [{ ...one, initial: 3 }]),
      "a thing for a number": content(
        [],
        [numberVariable(1, "itemBelow", "moss")],
      ),
      "a gone part for a number": content(
        [],
        [numberVariable(1, "itemBelow", { gone: "Bukłak" })],
      ),
      "a number that is not finite": content(
        [],
        [numberVariable(1, "itemBelow", Infinity)],
      ),
      "a condition with no number": content(
        [],
        [numberVariable(1, "always", 1)],
      ),
      "a condition that is none": content(
        [],
        [numberVariable(1, "toString", 1)],
      ),
      "a condition that is no text": content(
        [],
        [numberVariable(1, { toString: null }, 1)],
      ),
    };
    for (const [name, value] of Object.entries(cases))
      refused(() => check(value, "map"), name);
  }
});

test("a mark names a variable of the function that fits its place, and stands in no program", () => {
  // decision: D-1205 "A variable that is a number belongs to one kind of condition, such as „Zapas”, and has the unit, the range and the step of that kind (D-376); it stands in no condition of another kind."
  const variables = [
    thingVariable(1, "moss"),
    numberVariable(2, "itemBelow", 8),
  ];
  const marked = {
    "of no variable": rule(0, ALWAYS, thing(3, eat("berry"))),
    "that is no number": rule(0, ALWAYS, thing("1", eat("berry"))),
    "of a number where a thing stands": rule(0, ALWAYS, thing(2, eat("berry"))),
    "of a thing where a number stands": rule(
      0,
      number(1, stock("moss", 1)),
      EXPLORE,
    ),
    "of a number of another condition": rule(
      0,
      number(2, here("moss", 1)),
      EXPLORE,
    ),
    "on a place of the gear": rule(
      0,
      thing(1, { kind: "emptyPlace", place: "body" }),
      EXPLORE,
    ),
    "on an action with no thing": rule(0, ALWAYS, thing(1, EXPLORE)),
    "of a number on an action": rule(0, ALWAYS, number(2, eat("berry"))),
  };
  for (const check of CHECKS)
    for (const [name, held] of Object.entries(marked))
      refused(() => check(content([held], variables), "map"), name);

  const inRule = programOf([rule(1, ALWAYS, thing(1, eat("berry")))]);
  const inCondition = programOf([
    rule(1, number(1, stock("moss", 1)), EXPLORE),
  ]);
  const inGroup = {
    ...programOf([]),
    groups: [
      {
        id: 1,
        name: "",
        condition: thing(1, stock("moss", 1)),
        rules: [],
      },
    ],
  };
  for (const program of [inRule, inCondition, inGroup]) {
    refused(() => checkProgram(program, null));
    refused(() => checkStoredProgram(program));
  }
});

test("an initial number meets the range and the step of its condition, read as stored where held", () => {
  // decision: D-376 "The program check refuses a number that is no finite number, lies outside the range or off the step"
  const holding = (value) =>
    content([], [numberVariable(1, "itemBelow", value)]);
  for (const value of [51, -1, 1.5]) {
    refused(() => edited(holding(value)), `${value}`);
    assert.deepEqual(stored(holding(value)), holding(value));
    assert.deepEqual(
      edited(holding(value), "map", holding(value)),
      holding(value),
    );
  }
  refused(() => edited(holding(51), "map", holding(60)), "a changed number");
  // A number held by a variable stays when the edit writes it into a condition of its kind.
  const written = content([rule(0, stock("moss", 60), EXPLORE)], []);
  assert.deepEqual(edited(written, "map", holding(60)), written);
});

test("a camp function takes only the things and numbers of a camp program", () => {
  // decision: D-992 "Its variables (D-1200) take only the things and numbers that these take in a camp program."
  const holding = (condition, value) =>
    content([], [numberVariable(1, condition, value)]);
  for (const check of CHECKS) {
    assert.ok(check(holding("itemBelow", 8), "camp"));
    for (const condition of ["healthBelow", "hereBelow"])
      refused(() => check(holding(condition, 1), "camp"), condition);
  }
  assert.ok(edited(holding("itemBelow", 60), "camp"), "the chest holds 60");
  refused(() => edited(holding("itemBelow", 61), "camp"));
  refused(() => edited(holding("itemBelow", 60), "map"));
  assert.ok(edited(holding("campfireLeftBelow", 1440), "camp"));
  // No furnace at the camp makes the sword: the rule is passed over in play, and the check keeps it.
  const crafting = content(
    [rule(0, ALWAYS, thing(1, { kind: "craft", item: "rope" }))],
    [thingVariable(1, "sword")],
  );
  for (const check of CHECKS)
    assert.deepEqual(check(crafting, "camp"), crafting);
});

// A thing that stands where a resource of the map is named, one that stands in the stock alone, and a
// number of the stock.
const HELD = {
  ...functionOf(1, "Funkcja", [
    rule(1, number(3, stock("moss", 1)), thing(1, gather("moss"))),
    rule(2, thing(2, stock("rope", 1)), EXPLORE),
  ]),
  variables: [
    thingVariable(1, "moss"),
    thingVariable(2, "rope"),
    numberVariable(3, "itemBelow", 8),
  ],
  nextVariableId: 4,
};
const VALUES = { 1: "berry", 2: "stick", 3: 2 };
const using = (values, id = 1) =>
  programOf([rule(id, ALWAYS, { use: 1, ...(values && { values }) })]);
const checked = (program, previous = null, functions = [HELD], run = null) =>
  checkProgram(program, run, previous, "map", functions);
const read = (program, functions = [HELD]) =>
  checkStoredProgram(program, "map", functions);

test("a use holds a value of the right kind for exactly the variables of its function", () => {
  const program = using(VALUES);
  assert.deepEqual(checked(program), program);
  assert.deepEqual(read(program), program);
  // A thing that fits no rule is kept (D-1202).
  const misfit = using({ ...VALUES, 1: "sword" });
  assert.deepEqual(checked(misfit), misfit);

  const bare = functionOf(1, "Funkcja", [rule(1, ALWAYS, EXPLORE)]);
  const emptied = { ...bare, variables: [], nextVariableId: 2 };
  for (const held of [bare, emptied]) {
    assert.deepEqual(checked(using(), null, [held]), using());
    refused(() => checked(using({ 1: "berry" }), null, [held]), "one too many");
  }
  assert.deepEqual(checked(using({}), null, [bare]), using());

  const cases = {
    "no values": using(),
    "one missing": using({ 1: "berry", 2: "stick" }),
    "one too many": using({ ...VALUES, 4: "stick" }),
    "a key that is no number": using({ 1: "berry", 2: "stick", more: 2 }),
    "values that are a list": using([undefined, "berry", "stick", 2]),
    "values that are none": programOf([
      rule(1, ALWAYS, { use: 1, values: null }),
    ]),
    "a number for a thing": using({ ...VALUES, 1: 3 }),
    "a thing for a number": using({ ...VALUES, 3: "moss" }),
    "a thing that is no item": using({ ...VALUES, 1: "toString" }),
    "a number that is not finite": using({ ...VALUES, 3: NaN }),
    "a gone part with no name": using({ ...VALUES, 1: { gone: "" } }),
  };
  for (const [name, value] of Object.entries(cases)) {
    refused(() => checked(value), name);
    refused(() => read(value), `stored: ${name}`);
  }
});

test("a number of a use meets the range and the step, read as stored where the program held it", () => {
  for (const number of [51, 1.5]) {
    const program = using({ ...VALUES, 3: number });
    refused(() => checked(program), `${number}`);
    assert.deepEqual(read(program), program);
    assert.deepEqual(checked(program, program), program);
  }
  // The initial value of a variable is taken as it stands, a new use beginning with it (D-1201).
  const wide = {
    ...HELD,
    variables: [
      ...HELD.variables.slice(0, 2),
      numberVariable(3, "itemBelow", 60),
    ],
  };
  const begun = using({ ...VALUES, 3: 60 });
  assert.deepEqual(checked(begun, null, [wide]), begun);
});

const GONE = { gone: "Bukłak" };

test("an edit keeps a gone value the program held and adds, doubles and renames none", () => {
  // decision: D-547 "The player replaces it with an element of today or deletes it, and an edit of another place leaves it as it is, moving its rule or its row included, while the check of a program refuses an edit that adds one, doubles one or changes its name"
  const held = using({ ...VALUES, 1: GONE });
  assert.deepEqual(read(held), held);
  assert.deepEqual(checked(held, held), held);
  refused(() => checked(held), "added to a new program");
  refused(() => checked(held, using(VALUES)), "added to a use");
  const doubled = programOf([
    ...held.groups[0].rules,
    { ...held.groups[0].rules[0], id: 2 },
  ]);
  refused(() => checked(doubled, held), "doubled");
  refused(
    () => checked(using({ ...VALUES, 1: { gone: "Czara" } }), held),
    "renamed",
  );
  // A new use of a function whose initial thing is gone begins with it (D-1201).
  const lost = {
    ...HELD,
    variables: [thingVariable(1, GONE), ...HELD.variables.slice(1)],
  };
  assert.deepEqual(checked(held, null, [lost]), held);
});

test("a gone initial value begins a variable in each place that is new, and a value changed to it is refused", () => {
  // decision: D-547 "As an exception, the check of a program takes such an element that is the initial value of its variable where an edit puts it into a use newly, as in a new rule that uses the function (D-1201), and does not tell such a rule from a doubled one."
  // decision: D-1201 "A second new use of the function in a program begins in the same way, and the check of a program does not tell it from a doubled rule (D-547)."
  // decision: D-547 "The player replaces it with an element of today or deletes it, and an edit of another place leaves it as it is, moving its rule or its row included, while the check of a program refuses an edit that adds one, doubles one or changes its name"
  const lost = {
    ...HELD,
    variables: [thingVariable(1, GONE), ...HELD.variables.slice(1)],
  };
  const begun = { ...VALUES, 1: GONE };
  const plain = using(VALUES);
  assert.throws(
    () => checked(using(begun), plain, [lost]),
    ProgramCheckError,
    "changed to it",
  );
  // A variable the function has only just got.
  const without = using({ 2: "stick", 3: 2 });
  assert.deepEqual(checked(using(begun), without, [lost]), using(begun));
  // Another rule that uses the function.
  const second = programOf([
    ...plain.groups[0].rules,
    rule(2, ALWAYS, { use: 1, values: begun }),
  ]);
  assert.deepEqual(checked(second, plain, [lost]), second);
  // Another function in the same rule.
  const other = { ...lost, id: 2, name: "Inna" };
  const exchanged = programOf([rule(1, ALWAYS, { use: 2, values: begun })]);
  assert.deepEqual(checked(exchanged, plain, [HELD, other]), exchanged);
  // A value is read with the variables of the function its own rule uses.
  const added = programOf([
    rule(1, ALWAYS, { use: 2, values: { ...VALUES, 2: GONE } }),
  ]);
  const bare = functionOf(1, "Funkcja", [rule(1, ALWAYS, EXPLORE)]);
  refused(() => checked(added, null, [bare, other]), "added to the second");
});

test("an edit of a function keeps a gone initial value and adds none", () => {
  const holding = (initial) => content([], [thingVariable(1, initial)]);
  for (const check of [stored, (value) => edited(value, "map", value)])
    assert.deepEqual(check(holding(GONE)), holding(GONE));
  refused(() => edited(holding(GONE)), "added to a new function");
  refused(() => edited(holding(GONE), "map", holding("moss")), "added");
  refused(
    () => edited(holding({ gone: "Czara" }), "map", holding(GONE)),
    "renamed",
  );
});

test("in a map run a value the map lacks is taken where the use has it or begins with it", () => {
  // decision: D-990 "A value of a use (D-1200) that names a resource the map lacks is taken where that use already holds it or where a new use or a new variable begins with it (D-1201, D-1204), and refused where the edit puts it in anew."
  const run = { mapId: "forest" };
  // „Zbierz” asks the map for its resource; the forest has no herbs.
  const lacking = using({ ...VALUES, 1: "herb" });
  const inRun = (program, previous, functions) =>
    checked(program, previous, functions, run);
  assert.deepEqual(checked(lacking), lacking, "no map run");
  assert.deepEqual(inRun(lacking, lacking), lacking);
  refused(() => inRun(lacking, using(VALUES)), "put in anew");
  refused(() => inRun(lacking, null), "in a new use");
  // A copy of the rule holds what the original holds.
  const copied = programOf([
    ...lacking.groups[0].rules,
    { ...lacking.groups[0].rules[0], id: 2 },
  ]);
  assert.deepEqual(inRun(copied, lacking), copied);
  // Another use that holds the value opens it to no rule the program already has.
  const two = (first, second) =>
    programOf([
      rule(1, ALWAYS, { use: 1, values: { ...VALUES, 1: first } }),
      second,
    ]);
  const moss = { use: 1, values: { ...VALUES, 1: "moss" } };
  const herb = { use: 1, values: { ...VALUES, 1: "herb" } };
  const spread = two("herb", rule(2, ALWAYS, herb));
  refused(
    () => inRun(spread, two("herb", rule(2, ALWAYS, moss))),
    "into another use",
  );
  refused(
    () => inRun(spread, two("herb", rule(2, ALWAYS, EXPLORE))),
    "into a rule that used no function",
  );

  const herbs = {
    ...HELD,
    variables: [thingVariable(1, "herb"), ...HELD.variables.slice(1)],
  };
  assert.deepEqual(inRun(lacking, null, [herbs]), lacking);
  refused(() => inRun(lacking, using(VALUES), [herbs]), "changed to it");
  // The stock asks the map for nothing.
  const stocked = using({ ...VALUES, 2: "herb" });
  assert.deepEqual(inRun(stocked, using(VALUES)), stocked);
});
