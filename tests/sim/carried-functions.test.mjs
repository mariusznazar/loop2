// The player's functions in the reader of saved game states (D-206, D-547): what of them a carried game
// keeps, what stands in a rule whose function cannot be read, and what the program kept from a closed
// map run takes with it (D-546, D-1145).
// invariant: saved-game-reader
import assert from "node:assert/strict";
import { test } from "node:test";
import { carriedSave } from "../../dist/browser/sim/carried-save.js";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import {
  CONDITIONS,
  CONNECTIVES,
} from "../../dist/browser/sim/data/conditions.js";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { GEAR_PLACES } from "../../dist/browser/sim/data/gear.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { BRANCHES, SKILLS } from "../../dist/browser/sim/data/skills.js";
import { DOCUMENT } from "./saved-game-fixture.mjs";

/** The real moment of the carrying, after the save of the document. */
const NOW = 1_760_000_100_000;
const ALWAYS = { kind: "always" };
const EXPLORE = { kind: "explore" };
const EAT = { kind: "eat", item: "berry" };
/** The loss that names the list of functions as a part nobody could read. */
const UNREAD = [{ kind: "part", name: "Funkcje", count: 1 }];
/** The loss of one function that could not be read. */
const lostFunction = (name) => ({ kind: "function", name, count: 1 });

const rule = (id, action, condition = ALWAYS) => ({ id, condition, action });

const program = (...rules) => ({
  tripPlan: { take: [], bring: [] },
  groups: [{ id: 1, name: "Grupa 1", condition: ALWAYS, rules }],
  nextGroupId: 2,
  nextRuleId: 10,
});

const fn = (id, name, rules = [rule(1, EAT)], kind = "map") => ({
  id,
  name,
  kind,
  rules,
  nextRuleId: 10,
});

const saved = (id, name, content, kind = "map") => ({
  id,
  name,
  kind,
  program: content,
  contentRevision: 0,
});

/** The full document with only `programs` and `functions` on its lists and its map run on `copy`. */
function documentOf({ programs, functions, copy, nextFunctionId = 20 }) {
  const document = structuredClone(DOCUMENT);
  const { game } = document;
  Object.assign(game, {
    programs,
    nextProgramId: 9,
    functions,
    nextFunctionId,
    ruleCounts: {},
  });
  // The run took its functions as the list holds them, where the case says nothing else of them.
  const used = programs[0].program.groups[0].rules.map(
    ({ action }) => action.use,
  );
  const taken = Array.isArray(functions)
    ? functions.filter(({ id }) => used.includes(id))
    : [];
  game.run.copy = {
    program: programs[0].program,
    base: programs[0].program,
    programId: programs[0].id,
    deletedName: null,
    ...(taken.length > 0 && { functions: taken, baseFunctions: taken }),
    ...copy,
  };
  return structuredClone(document);
}

/** Former names made up beside today's data: `rows` name the identifiers gone, by catalogue. */
function formerly(rows) {
  const today = {
    actions: ACTIONS,
    conditions: CONDITIONS,
    connectives: CONNECTIVES,
    gearPlaces: GEAR_PLACES,
    items: ITEMS,
    skills: SKILLS,
    branches: BRANCHES,
    maps: MAPS,
    creatures: CREATURES,
    archetypes: ARCHETYPES,
  };
  const none = Object.fromEntries(
    Object.keys(today).map((catalogue) => [catalogue, {}]),
  );
  return { today, former: { ...none, ...rows } };
}

function carried(document, source) {
  const answer = carriedSave(document, NOW, source);
  assert.equal(answer.kind, "carried");
  return answer;
}

/** The rules of the first group of the program named `name`; none where the list lacks it. */
const rulesOf = (state, name) =>
  state.programs.find((each) => each.name === name)?.program.groups[0].rules;
const actionsOf = (state, name) =>
  rulesOf(state, name)?.map(({ action }) => action);

test("the functions of a save, their numbers and the rules that use them come back as they stood", () => {
  // decision: D-206 "Carried with the programs are the player's functions (D-1140), a rule inside one read as a rule of a program, and a saved game state from before the functions gives none."
  const functions = [
    fn(2, "Jedzenie", [rule(1, EAT, { kind: "satietyBelow", value: 30 })]),
    fn(
      5,
      "Ognisko",
      [rule(3, { kind: "feedCampfire", item: "firewood" })],
      "camp",
    ),
    fn(6, "Pusta", []),
  ];
  const { state, report } = carried(
    documentOf({
      programs: [
        saved(1, "Las", program(rule(1, { use: 2 }), rule(2, EXPLORE))),
        saved(3, "Obóz", program(rule(1, { use: 5 })), "camp"),
      ],
      functions,
    }),
  );
  assert.deepEqual(state.functions, functions);
  assert.equal(state.nextFunctionId, 20);
  assert.deepEqual(actionsOf(state, "Las"), [{ use: 2 }, EXPLORE]);
  assert.deepEqual(actionsOf(state, "Obóz"), [{ use: 5 }]);
  assert.deepEqual(report.lost, []);
  assert.deepEqual(report.programsWithGone, []);
  assert.equal(report.keptProgram, null);
});

test("a function that cannot be read goes from the list and leaves its name in each rule that used it, the rest of the programs staying", () => {
  // decision: D-547 "A function (D-1140) that the reader of D-206 cannot read goes from the player's functions, and in each program rule that used it, in the copy of a map run and its base too, such an element under the function's name stands in place of the use."
  const using = program(
    rule(1, { use: 2 }, { kind: "satietyBelow", value: 30 }),
    rule(2, EXPLORE),
    rule(3, { use: 4 }),
  );
  const broken = { ...fn(2, "Jedzenie"), rules: 5 };
  const sound = fn(4, "Zwiad", [rule(1, EXPLORE)]);
  const { state, report } = carried(
    documentOf({
      programs: [
        saved(1, "Las", using),
        saved(3, "Bór", program(rule(1, { use: 2 }))),
      ],
      functions: [broken, sound],
      copy: { program: { ...using, nextRuleId: 11 } },
    }),
  );
  assert.deepEqual(state.functions, [sound]);
  const left = [
    rule(1, { gone: "Jedzenie" }, { kind: "satietyBelow", value: 30 }),
    rule(2, EXPLORE),
    rule(3, { use: 4 }),
  ];
  assert.deepEqual(rulesOf(state, "Las"), left);
  assert.deepEqual(rulesOf(state, "Las (z wyprawy)"), left);
  assert.deepEqual(actionsOf(state, "Bór"), [{ gone: "Jedzenie" }]);
  assert.deepEqual(report.lost, [lostFunction("Jedzenie")]);
  assert.deepEqual(report.programsWithGone, ["Las", "Bór", "Las (z wyprawy)"]);
});

test("a function unreadable in the copy and in its base alike makes no difference of the two", () => {
  const { state, report } = carried(
    documentOf({
      programs: [saved(1, "Las", program(rule(1, { use: 2 })))],
      functions: [{ ...fn(2, "Jedzenie"), nextRuleId: null }],
    }),
  );
  assert.deepEqual(actionsOf(state, "Las"), [{ gone: "Jedzenie" }]);
  assert.equal(report.keptProgram, null);
  assert.deepEqual(report.lost, [lostFunction("Jedzenie")]);
});

test("each function that cannot be read is named as lost, one no program uses too, and the list of the others as no lost part", () => {
  // decision: D-96 "After it stand, in this order, only those sentences that are true:"
  const { state, report } = carried(
    documentOf({
      programs: [saved(1, "Las", program(rule(1, { use: 2 })))],
      functions: [
        fn(2, "Jedzenie"),
        { ...fn(3, "Ognisko nocą"), rules: null },
        fn(4, "Zwiad", [rule(1, EXPLORE)]),
      ],
    }),
  );
  assert.deepEqual(
    state.functions.map(({ name }) => name),
    ["Jedzenie", "Zwiad"],
  );
  assert.deepEqual(report.lost, [lostFunction("Ognisko nocą")]);
  assert.deepEqual(report.programsWithGone, []);
});

test("a gone element inside a function stays there under its name, and the programs that use the function are named", () => {
  // decision: D-547 "An element inside a function that can be read stays there as in a program, and a program that uses such a function counts as one that holds the element."
  // decision: D-547 "An action, a condition or a part of one, a list of conditions whose connective is gone, or an item of the trip plan that the game's data no longer hold stays in its place in a carried program as an element that does not work in this version"
  const { state, report } = carried(
    documentOf({
      programs: [
        saved(1, "Las", program(rule(1, { use: 2 }))),
        saved(3, "Bór", program(rule(1, EXPLORE))),
      ],
      functions: [
        fn(2, "Łowy", [rule(1, { kind: "fish" }), rule(2, EXPLORE)]),
        fn(3, "Nieużyta", [rule(1, { gone: "Kop" })]),
      ],
    }),
  );
  assert.deepEqual(state.functions, [
    fn(2, "Łowy", [rule(1, { gone: "fish" }), rule(2, EXPLORE)]),
    fn(3, "Nieużyta", [rule(1, { gone: "Kop" })]),
  ]);
  assert.deepEqual(actionsOf(state, "Las"), [{ use: 2 }]);
  assert.deepEqual(report.programsWithGone, ["Las"]);
  assert.deepEqual(report.lost, []);
});

test("a gone element in the condition of a rule that uses an empty function still names the program", () => {
  const { report } = carried(
    documentOf({
      programs: [
        saved(1, "Las", program(rule(1, { use: 2 }, { gone: "Mokro" }))),
      ],
      functions: [fn(2, "Pusta", [])],
    }),
  );
  assert.deepEqual(report.programsWithGone, ["Las"]);
  assert.deepEqual(report.lost, []);
});

test("a former name of an action, a thing or a condition is changed in the rules of a function too", () => {
  // decision: D-549 "The reader of D-206 takes an element with such a successor as that successor, following entry after entry to today's data or to a removal, names a removed one by its former name, and names one with no entry by its identifier."
  const source = formerly({
    actions: { devour: { became: "eat" } },
    conditions: { hungerBelow: { became: "satietyBelow" } },
    items: { redBerry: { became: "berry" } },
  });
  const { state } = carried(
    documentOf({
      programs: [saved(1, "Las", program(rule(1, { use: 2 })))],
      functions: [
        fn(2, "Jedzenie", [
          rule(
            1,
            { kind: "devour", item: "redBerry" },
            { kind: "hungerBelow", value: 30 },
          ),
        ]),
      ],
    }),
    source,
  );
  assert.deepEqual(state.functions?.[0].rules, [
    rule(1, EAT, { kind: "satietyBelow", value: 30 }),
  ]);
});

test("the program kept from a closed map run takes a changed function as a new one, and the old function and program stay", () => {
  // decision: D-1145 "„Zapisz jako nowy program” and the keeping of a program „(z wyprawy)” (D-546) make for each function changed in the map run a new function, named as the old one with „(n)”, which the new program uses, and the old functions and programs stay as they were."
  const old = fn(2, "Jedzenie");
  const second = fn(3, "jedzenie (2)", []);
  const shared = fn(4, "Zwiad", [rule(1, EXPLORE)]);
  const changedRules = [rule(1, EAT, { kind: "satietyBelow", value: 20 })];
  const { state, report } = carried(
    documentOf({
      programs: [
        saved(1, "Las", program(rule(1, { use: 2 }), rule(2, { use: 4 }))),
      ],
      functions: [old, second, shared],
      copy: { functions: [{ ...old, rules: changedRules }, shared] },
    }),
  );
  assert.equal(report.keptProgram, "Las (z wyprawy)");
  assert.deepEqual(state.functions, [
    old,
    second,
    shared,
    { ...old, id: 20, name: "Jedzenie (3)", rules: changedRules },
  ]);
  assert.equal(state.nextFunctionId, 21);
  assert.deepEqual(actionsOf(state, "Las"), [{ use: 2 }, { use: 4 }]);
  assert.deepEqual(actionsOf(state, "Las (z wyprawy)"), [
    { use: 20 },
    { use: 4 },
  ]);
});

test("the program kept from a closed map run brings every function it uses that the list lacks, and no other", () => {
  // decision: D-546 "A program so kept brings with it, as new functions, those the map run changed and those it uses that the player's list no longer holds, and the functions and programs of the list stay as they were (D-1145)."
  const eating = fn(2, "Jedzenie");
  const made = fn(7, "Zwiad", [rule(1, EXPLORE)]);
  const { state, report } = carried(
    documentOf({
      programs: [saved(1, "Las", program(rule(1, EXPLORE)))],
      functions: [],
      copy: {
        program: program(rule(1, { use: 2 }), rule(2, { use: 7 })),
        base: program(rule(1, { use: 2 })),
        functions: [eating, made, fn(8, "Nieużyta")],
        baseFunctions: [eating],
      },
    }),
  );
  assert.equal(report.keptProgram, "Las (z wyprawy)");
  assert.deepEqual(state.functions, [
    { ...eating, id: 20 },
    { ...made, id: 21 },
  ]);
  assert.equal(state.nextFunctionId, 22);
  assert.deepEqual(actionsOf(state, "Las (z wyprawy)"), [
    { use: 20 },
    { use: 21 },
  ]);
});

test("a copy whose base cannot be read is kept with its changed function as a new one", () => {
  const old = fn(2, "Jedzenie");
  const changed = { ...old, rules: [rule(1, EXPLORE)] };
  const { state, report } = carried(
    documentOf({
      programs: [saved(1, "Las", program(rule(1, { use: 2 })))],
      functions: [old],
      copy: { base: 5, functions: [changed] },
    }),
  );
  assert.equal(report.keptProgram, "Las (z wyprawy)");
  assert.deepEqual(state.functions, [
    old,
    { ...changed, id: 20, name: "Jedzenie (2)" },
  ]);
});

test("a use of a function nobody can name reads „Funkcja”, and a name too long for a gone element is cut", () => {
  // decision: D-547 "Where that name cannot be read, „Funkcja” stands for it, and a name over the limit above is cut to it, so that a function costs no program."
  const { state, report } = carried(
    documentOf({
      programs: [
        saved(
          1,
          "Las",
          program(
            rule(1, { use: 2 }),
            rule(2, { use: 3 }),
            rule(3, { use: 9 }),
            rule(4, { use: null }),
            rule(5, { use: 4 }),
          ),
        ),
      ],
      functions: [
        { ...fn(2, "   "), rules: null },
        { ...fn(3, "ż".repeat(150)), rules: null },
        // The cut falls between the two halves of a character, which goes whole.
        { ...fn(4, `${"ż".repeat(98)}${"𝄞".repeat(5)}`), rules: null },
      ],
    }),
  );
  assert.deepEqual(actionsOf(state, "Las"), [
    { gone: "Funkcja" },
    { gone: `${"ż".repeat(99)}…` },
    { gone: "Funkcja" },
    { gone: "Funkcja" },
    { gone: `${"ż".repeat(98)}…` },
  ]);
  assert.deepEqual(report.lost, [
    lostFunction("Funkcja"),
    lostFunction("ż".repeat(150)),
    lostFunction(`${"ż".repeat(98)}${"𝄞".repeat(5)}`),
  ]);
});

test("a function of the other kind, or one that itself uses a function, costs no program", () => {
  const { state } = carried(
    documentOf({
      programs: [
        saved(1, "Las", program(rule(1, { use: 2 }), rule(2, { use: 3 }))),
      ],
      functions: [
        fn(2, "Ognisko", [], "camp"),
        fn(3, "Zewnętrzna", [rule(1, { use: 2 }), rule(2, EXPLORE)]),
      ],
    }),
  );
  assert.deepEqual(actionsOf(state, "Las"), [{ gone: "Ognisko" }, { use: 3 }]);
  assert.deepEqual(state.functions[1].rules, [
    rule(1, { gone: "Funkcja" }),
    rule(2, EXPLORE),
  ]);
});

test("a function whose number cannot stay takes a new one with every use of it, and a taken or unreadable name gives way", () => {
  const { state } = carried(
    documentOf({
      programs: [
        saved(
          1,
          "Las",
          program(rule(1, { use: 2 ** 53 - 1 }), rule(2, { use: 4 })),
        ),
      ],
      functions: [
        fn(4, "Jedzenie", []),
        fn(2 ** 53 - 1, "jedzenie"),
        fn(4, "Druga czwórka"),
        { ...fn(6, "x", []), name: 5 },
      ],
      nextFunctionId: null,
    }),
  );
  assert.deepEqual(
    state.functions?.map(({ id, name }) => [id, name]),
    [
      [4, "Jedzenie"],
      [7, "jedzenie (2)"],
      [8, "Druga czwórka"],
      [6, "Funkcja"],
    ],
  );
  assert.equal(state.nextFunctionId, 9);
  assert.deepEqual(actionsOf(state, "Las"), [{ use: 7 }, { use: 4 }]);
});

/** The marked rules of the function that the cases of variables use: a thing twice and a number once. */
const MARKED = [
  rule(
    1,
    { ...EAT, thingVariable: 1 },
    { kind: "satietyBelow", value: 30, numberVariable: 2 },
  ),
  rule(2, { ...EAT, thingVariable: 1 }),
  rule(3, EXPLORE),
];
const THING = { id: 1, name: "rzecz", kind: "thing", initial: "berry" };
const NUMBER = {
  id: 2,
  name: "liczba",
  kind: "number",
  condition: "satietyBelow",
  initial: 30,
};
const withVariables = (id, name, variables, rules = MARKED) => ({
  ...fn(id, name, rules),
  variables,
  nextVariableId: 5,
});

/** A document of one program, whose rules use the function 2 with each of `values`. */
const usedWith = (
  values,
  held = withVariables(2, "Jedzenie", [THING, NUMBER]),
) =>
  documentOf({
    programs: [
      saved(
        1,
        "Las",
        program(
          ...values.map((each, at) => rule(at + 1, { use: 2, values: each })),
        ),
      ),
    ],
    functions: [held],
  });

/** The values of each use in the program „Las” of the game carried from `document`. */
const valuesOf = (state) => actionsOf(state, "Las").map(({ values }) => values);

test("a value of a use that cannot be read, is missing or is out of its range gives way to the initial one, and one of no variable goes", () => {
  // decision: D-1209 "A thing the game no longer has stays as an element that does not work in this version (D-547), a value that is missing or cannot be read gives way to the initial value, and a variable that cannot be read goes alone, the rules that held it keeping a plain thing or number."
  // decision: D-1204 "A use holds exactly the variables its function has, so the value of a variable that is gone goes with it."
  const initial = { 1: "berry", 2: 30 };
  const { state, report } = carried(
    usedWith([
      { 1: "firewood", 2: 45 },
      { 1: "firewood", 2: "x" },
      { 1: 5, 2: 45 },
      { 1: { gone: " " }, 2: -1 },
      { 1: { gone: "ż".repeat(101) }, 2: 1_000_000 },
      { 1: "firewood", 2: 45, 3: "berry", x: 1 },
      {},
      null,
      [1, 2],
    ]),
  );
  assert.deepEqual(valuesOf(state), [
    { 1: "firewood", 2: 45 },
    { 1: "firewood", 2: 30 },
    { 1: "berry", 2: 45 },
    initial,
    initial,
    { 1: "firewood", 2: 45 },
    initial,
    initial,
    initial,
  ]);
  // The entry of a trip list, which no version wrote as a value.
  const entry = carried(usedWith([{ 1: { item: "firewood" }, 2: 45 }]));
  assert.deepEqual(valuesOf(entry.state), [{ 1: "berry", 2: 45 }]);
  assert.deepEqual(state.functions, [
    withVariables(2, "Jedzenie", [THING, NUMBER]),
  ]);
  assert.deepEqual(report.lost, []);
  assert.deepEqual(report.programsWithGone, []);
});

test("a use of a function that never had a variable loses its values, and one whose variables are all gone holds none", () => {
  const never = carried(usedWith([{ 1: "berry" }], fn(2, "Jedzenie"))).state;
  assert.deepEqual(actionsOf(never, "Las"), [{ use: 2 }]);
  const emptied = withVariables(2, "Jedzenie", [], [rule(1, EAT)]);
  const { state } = carried(usedWith([{ 1: "berry" }], emptied));
  assert.deepEqual(actionsOf(state, "Las"), [{ use: 2, values: {} }]);
  assert.deepEqual(state.functions, [emptied]);
});

test("a thing with a former name is today's in a value, and one the game no longer has stands there and as an initial value under its name", () => {
  // decision: D-547 "A thing that a use of a function holds as a value (D-1200), and that the game no longer has, stands in the use as such an element, „nie działa w tej wersji: {name}”, until the player picks another."
  // decision: D-549 "The reader of D-206 takes an element with such a successor as that successor, following entry after entry to today's data or to a removal, names a removed one by its former name, and names one with no entry by its identifier."
  const source = formerly({
    items: { redBerry: { became: "berry" }, tallow: { removed: "Tłuk" } },
    conditions: { hungerBelow: { became: "satietyBelow" } },
  });
  const held = withVariables(2, "Jedzenie", [
    { ...THING, initial: "redBerry" },
    { ...NUMBER, condition: "hungerBelow" },
    { ...THING, id: 3, name: "druga", initial: "tallow" },
  ]);
  const { state, report } = carried(
    usedWith(
      [
        { 1: "redBerry", 2: 45, 3: "berry" },
        { 1: "tallow", 2: 45, 3: { gone: "Osełka" } },
      ],
      held,
    ),
    source,
  );
  assert.deepEqual(state.functions[0].variables, [
    THING,
    NUMBER,
    { ...THING, id: 3, name: "druga", initial: { gone: "Tłuk" } },
  ]);
  assert.deepEqual(state.functions[0].rules, MARKED);
  assert.deepEqual(valuesOf(state), [
    { 1: "berry", 2: 45, 3: "berry" },
    { 1: { gone: "Tłuk" }, 2: 45, 3: { gone: "Osełka" } },
  ]);
  assert.deepEqual(report.lost, []);
  assert.deepEqual(report.programsWithGone, ["Las"]);
});

test("a program is named for a gone value also where no rule of the function holds its variable", () => {
  const held = withVariables(2, "Jedzenie", [THING], [rule(1, EXPLORE)]);
  const named = (value) =>
    carried(usedWith([{ 1: value }], held)).report.programsWithGone;
  assert.deepEqual(named({ gone: "Tłuk" }), ["Las"]);
  assert.deepEqual(named("berry"), []);
});

// Catches a rule turned whole into a gone element for the thing under its mark, which no use would mend.
test("a marked rule whose own thing the game no longer has, or whose own number cannot be read, stays marked with one the rule takes", () => {
  // decision: D-547 "In that use only the rules of the function in which the thing stands are passed over, not the rule that uses the function."
  const rules = [
    rule(
      1,
      { kind: "eat", item: "tallow", thingVariable: 1 },
      { kind: "satietyBelow", value: null, numberVariable: 2 },
    ),
    rule(2, { kind: "eat", item: "tallow", thingVariable: 3 }),
    rule(3, { kind: "eat", item: "tallow" }),
    rule(
      4,
      { kind: "gather", resource: "tallow", thingVariable: 3 },
      { kind: "hereBelow", resource: "tallow", value: 2, thingVariable: 3 },
    ),
  ];
  const { state } = carried(
    usedWith(
      [{ 1: "berry", 2: 45, 3: "berry" }],
      withVariables(
        2,
        "Jedzenie",
        [THING, NUMBER, { ...THING, id: 3, name: "druga", initial: "tallow" }],
        rules,
      ),
    ),
  );
  const [first, second, third, fourth] = state.functions[0].rules;
  assert.deepEqual(first, MARKED[0]);
  assert.equal(second.action.kind, "eat");
  assert.equal(second.action.thingVariable, 3);
  assert.ok("gone" in third.action);
  const { condition, action } = fourth;
  assert.deepEqual([condition.kind, condition.thingVariable], ["hereBelow", 3]);
  assert.deepEqual([action.kind, action.thingVariable], ["gather", 3]);
});

test("a mark that cannot be read or may not stand in its place goes, and its rule keeps its thing and its number", () => {
  // decision: D-1209 "A thing the game no longer has stays as an element that does not work in this version (D-547), a value that is missing or cannot be read gives way to the initial value, and a variable that cannot be read goes alone, the rules that held it keeping a plain thing or number."
  const eating = (thingVariable, numberVariable) =>
    rule(
      1,
      { ...EAT, thingVariable },
      { kind: "satietyBelow", value: 30, numberVariable },
    );
  const plain = rule(1, EAT, { kind: "satietyBelow", value: 30 });
  for (const [name, held] of [
    ["of no variable", eating(4, 9)],
    ["of the other kind", eating(2, 1)],
    ["of no number", eating("1", { toString: 1 })],
    ["empty", eating(null, null)],
  ]) {
    const { state } = carried(
      usedWith([{}], withVariables(2, "Jedzenie", [THING, NUMBER], [held])),
    );
    assert.deepEqual(state.functions?.[0]?.rules, [plain], name);
  }
  const elsewhere = [
    rule(
      1,
      { ...EXPLORE, item: "berry", thingVariable: 1 },
      { kind: "temperatureBelow", value: 36, numberVariable: 2 },
    ),
  ];
  const { state } = carried(
    usedWith([{}], withVariables(2, "Jedzenie", [THING, NUMBER], elsewhere)),
  );
  assert.deepEqual(state.functions[0].rules, [
    rule(1, EXPLORE, { kind: "temperatureBelow", value: 36 }),
  ]);
});

test("a mark in a rule of a program goes, since only a function has variables", () => {
  const { state } = carried(
    documentOf({
      programs: [
        saved(1, "Las", program(rule(1, { ...EAT, thingVariable: 1 }))),
      ],
      functions: [withVariables(2, "Jedzenie", [THING, NUMBER])],
    }),
  );
  assert.deepEqual(actionsOf(state, "Las"), [EAT]);
});

test("a variable that cannot be read goes with its marks and its values, and the function with the others stays", () => {
  // decision: D-1209 "A thing the game no longer has stays as an element that does not work in this version (D-547), a value that is missing or cannot be read gives way to the initial value, and a variable that cannot be read goes alone, the rules that held it keeping a plain thing or number."
  const plainThing = [
    rule(1, EAT, { kind: "satietyBelow", value: 30, numberVariable: 2 }),
    rule(2, EAT),
    rule(3, EXPLORE),
  ];
  for (const broken of [
    5,
    null,
    { ...THING, kind: "spell" },
    { ...THING, initial: undefined },
    { ...THING, initial: 7 },
    { ...THING, initial: { gone: "" } },
    { ...THING, kind: "number", initial: 7 },
    { ...NUMBER, id: 1, condition: "always" },
    { ...NUMBER, id: 1, condition: "nothing" },
    { ...NUMBER, id: 1, initial: "7" },
  ]) {
    const { state, report } = carried(
      usedWith(
        [{ 1: "firewood", 2: 45 }],
        withVariables(2, "Jedzenie", [broken, NUMBER]),
      ),
    );
    const name = JSON.stringify(broken);
    assert.deepEqual(
      state.functions,
      [withVariables(2, "Jedzenie", [NUMBER], plainThing)],
      name,
    );
    assert.deepEqual(valuesOf(state), [{ 2: 45 }], name);
    assert.deepEqual(report.lost, [], name);
  }
});

test("a list of variables nobody can read leaves the function with its plain rules", () => {
  const { state } = carried(
    usedWith([{ 1: "firewood", 2: 45 }], withVariables(2, "Jedzenie", "x")),
  );
  assert.deepEqual(state.functions, [
    withVariables(
      2,
      "Jedzenie",
      [],
      [
        rule(1, EAT, { kind: "satietyBelow", value: 30 }),
        rule(2, EAT),
        rule(3, EXPLORE),
      ],
    ),
  ]);
  assert.deepEqual(valuesOf(state), [{}]);
});

test("a camp function keeps no number of a condition the camp does not ask for", () => {
  // decision: D-1205 "A variable that is a number belongs to one kind of condition, such as „Zapas”, and has the unit, the range and the step of that kind (D-376); it stands in no condition of another kind."
  const variables = [
    { ...NUMBER, condition: "opponentHealthBelow" },
    { ...NUMBER, id: 3, name: "żar", condition: "campfireLeftBelow" },
  ];
  const { state } = carried(
    documentOf({
      programs: [
        saved(1, "Las", program(rule(1, EXPLORE))),
        saved(
          3,
          "Obóz",
          program(rule(1, { use: 2, values: { 2: 5, 3: 60 } })),
          "camp",
        ),
      ],
      functions: [
        { ...withVariables(2, "Ognisko", variables, []), kind: "camp" },
      ],
    }),
  );
  assert.deepEqual(state.functions[0].variables, [variables[1]]);
  assert.deepEqual(actionsOf(state, "Obóz"), [{ use: 2, values: { 3: 60 } }]);
});

test("a variable whose number cannot stay takes a new one with its marks and its values, and a taken or unreadable name gives way", () => {
  // decision: D-1200 "The game suggests „rzecz” or „liczba”, with the first free „(n)” where the name is taken, and the player may change it."
  const far = 2 ** 53 - 1;
  const held = withVariables(
    2,
    "Jedzenie",
    [
      THING,
      { ...THING, id: far, name: "RZECZ", initial: "firewood" },
      { ...THING, id: 1, name: "  " },
      { ...NUMBER, id: "2", name: 5 },
    ],
    [
      rule(1, { ...EAT, thingVariable: far }),
      rule(2, { ...EAT, thingVariable: 1 }),
    ],
  );
  const { state } = carried(
    usedWith([{ 1: "stick", [far]: "rope", 2: 45 }], {
      ...held,
      nextVariableId: null,
    }),
  );
  const [{ variables, nextVariableId, rules }] = state.functions;
  assert.deepEqual(
    variables.map(({ id, name }) => [id, name]),
    [
      [1, "rzecz"],
      [2, "RZECZ (2)"],
      [3, "rzecz (3)"],
      [4, "liczba"],
    ],
  );
  assert.equal(nextVariableId, 5);
  assert.deepEqual(
    rules.map(({ action }) => action.thingVariable),
    [2, 1],
  );
  assert.deepEqual(valuesOf(state), [
    { 1: "stick", 2: "rope", 3: "berry", 4: 30 },
  ]);
});

test("of more than ten variables the first ten stay", () => {
  // decision: D-1200 "A function may have at most ten variables, each with a name, and a variable is a thing or a number"
  const variables = Array.from({ length: 12 }, (_, at) => ({
    ...THING,
    id: at + 1,
    name: `rzecz ${at}`,
  }));
  const held = {
    ...withVariables(2, "Jedzenie", variables, [
      rule(1, { ...EAT, thingVariable: 10 }),
      rule(2, { ...EAT, thingVariable: 11 }),
    ]),
    nextVariableId: 13,
  };
  const { state } = carried(usedWith([{ 10: "stick", 11: "stick" }], held));
  assert.deepEqual(state.functions[0].variables, variables.slice(0, 10));
  assert.deepEqual(state.functions[0].rules, [
    rule(1, { ...EAT, thingVariable: 10 }),
    rule(2, EAT),
  ]);
  const [values] = valuesOf(state);
  assert.equal(values[10], "stick");
  assert.equal(Object.keys(values).length, 10);
});

test("a use follows its function to a new number with its values", () => {
  const far = 2 ** 53 - 1;
  const held = withVariables(far, "Jedzenie", [THING, NUMBER]);
  const { state } = carried(
    documentOf({
      programs: [
        saved(
          1,
          "Las",
          program(rule(1, { use: far, values: { 1: "firewood", 2: 45 } })),
        ),
      ],
      functions: [held],
    }),
  );
  assert.deepEqual(actionsOf(state, "Las"), [
    { use: 20, values: { 1: "firewood", 2: 45 } },
  ]);
});

// Catches the kept program holding the values of the copy's variables, for which the load refuses the game.
test("the program kept from a closed map run holds the values of the variables its function has on the list", () => {
  // decision: D-1204 "A use holds exactly the variables its function has, so the value of a variable that is gone goes with it."
  const inRun = withVariables(2, "Jedzenie", [THING, NUMBER]);
  const third = { ...THING, id: 3, name: "druga", initial: "firewood" };
  const using = rule(1, { use: 2, values: { 1: "stick", 2: 45 } });
  const { state, report } = carried(
    documentOf({
      programs: [
        saved(
          1,
          "Las",
          program(rule(1, { use: 2, values: { 1: "stick", 3: "rope" } })),
        ),
      ],
      functions: [withVariables(2, "Jedzenie", [THING, third], [])],
      copy: {
        program: program(using, rule(2, EXPLORE)),
        base: program(using),
        functions: [inRun],
        baseFunctions: [inRun],
      },
    }),
  );
  assert.equal(report.keptProgram, "Las (z wyprawy)");
  assert.deepEqual(actionsOf(state, "Las (z wyprawy)"), [
    { use: 2, values: { 1: "stick", 3: "firewood" } },
    EXPLORE,
  ]);
});

// Catches the kept map program using a camp function of the list, for which the load refuses the game.
test("a use in the program kept from a closed map run is a gone element where the list's function under its number is of the other kind", () => {
  const inRun = fn(2, "Zwiad", [rule(1, EXPLORE)]);
  const listed = fn(2, "Zwiad", [rule(1, EXPLORE)], "camp");
  const { state, report } = carried(
    documentOf({
      programs: [saved(1, "Las", program(rule(1, EXPLORE)))],
      functions: [listed],
      copy: {
        program: program(rule(1, { use: 2 })),
        functions: [inRun],
        baseFunctions: [inRun],
      },
    }),
  );
  assert.equal(report.keptProgram, "Las (z wyprawy)");
  assert.deepEqual(actionsOf(state, "Las (z wyprawy)"), [{ gone: "Zwiad" }]);
  assert.deepEqual(report.programsWithGone, ["Las (z wyprawy)"]);
});

test("a list of functions nobody can read is named, and a save of a game that never had one gets none", () => {
  // decision: D-206 "Carried with the programs are the player's functions (D-1140), a rule inside one read as a rule of a program, and a saved game state from before the functions gives none."
  const unread = carried(
    documentOf({
      programs: [saved(1, "Las", program(rule(1, { use: 2 })))],
      functions: "x",
    }),
  );
  assert.deepEqual(unread.state.functions, []);
  assert.deepEqual(unread.report.lost, UNREAD);
  assert.deepEqual(actionsOf(unread.state, "Las"), [{ gone: "Funkcja" }]);

  const never = documentOf({
    programs: [saved(1, "Las", program(rule(1, EXPLORE)))],
  });
  delete never.game.functions;
  delete never.game.nextFunctionId;
  const { state, report } = carried(never);
  assert.equal("functions" in state, false);
  assert.equal("nextFunctionId" in state, false);
  assert.deepEqual(report.lost, []);
});

// Catches a number of the copy renumbered to one the list holds, so that the kept program uses that one.
test("a function of the copy whose number cannot stay takes none that the list handed out", () => {
  const listed = fn(1, "Zwiad", [rule(1, EXPLORE)]);
  const own = fn(2 ** 52 + 1, "Jedzenie");
  const { state, report } = carried(
    documentOf({
      programs: [saved(1, "Las", program(rule(1, EXPLORE)))],
      functions: [listed],
      nextFunctionId: 2,
      copy: {
        program: program(rule(1, { use: own.id }), rule(2, EXPLORE)),
        base: program(rule(1, { use: own.id })),
        functions: [own],
        baseFunctions: [own],
      },
    }),
  );
  assert.equal(report.keptProgram, "Las (z wyprawy)");
  assert.deepEqual(state.functions, [listed, { ...own, id: 2 }]);
  assert.deepEqual(actionsOf(state, "Las (z wyprawy)"), [{ use: 2 }, EXPLORE]);
});
