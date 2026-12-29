// The reader of the programs of an old saved document (D-206, D-547, D-549) and the rules of numbers
// it reckons with: it throws for no value, and the strict load accepts the programs it gives.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  carriedPrograms,
  namesWithGone,
} from "../../dist/browser/sim/carried-programs.js";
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
import { newGame, withSaveTime } from "../../dist/browser/sim/game.js";
import {
  identity,
  loadSavedGame,
  orNothing,
  savedGame,
} from "../../dist/browser/sim/saved-game.js";

const MAX = Number.MAX_SAFE_INTEGER;
const ALWAYS = { kind: "always" };
const EXPLORE = { kind: "explore" };

const rule = (id, action = EXPLORE, condition = ALWAYS) => ({
  id,
  condition,
  action,
});

const program = ({
  rules = [rule(1)],
  condition = ALWAYS,
  take = [],
  bring = [],
} = {}) => ({
  tripPlan: { take, bring },
  groups: [{ id: 1, name: "Program", condition, rules }],
  nextGroupId: 2,
  nextRuleId: 10,
});

const entry = (id, name, content = program()) => ({
  id,
  name,
  kind: "map",
  program: content,
  contentRevision: 7,
});

/** The former names of made-up content beside today's data. */
const FORMER = {
  today: {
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
  },
  former: {
    actions: { dig: { removed: "Kop" }, chop: { became: "gather" } },
    conditions: {
      wetAbove: { removed: "Mokro powyżej" },
      stockBelow: { became: "itemBelow" },
      stockAtLeast: { became: "itemBelow", opposite: true },
    },
    connectives: { oneOf: { removed: "dokładnie jeden" } },
    gearPlaces: { neck: { removed: "szyja" } },
    items: { twig: { became: "stick" }, mace: { removed: "maczuga" } },
    skills: {},
    branches: {},
    maps: {},
    creatures: {},
    archetypes: {},
  },
};

/** The answer for a document of one program with `content`, read with the made-up former names. */
function carriedOne(content) {
  return carriedPrograms([entry(1, "Las", content)], 2, FORMER);
}

/** The action the one carried program holds where `action` stood. */
const carriedAction = (action) =>
  carriedOne(program({ rules: [rule(1, action)] })).programs[0].program
    .groups[0].rules[0].action;

/** The condition the one carried program holds where `condition` stood. */
const carriedCondition = (condition) =>
  carriedOne(program({ rules: [rule(1, EXPLORE, condition)] })).programs[0]
    .program.groups[0].rules[0].condition;

/** The strict load's answer to a new game that holds the carried programs. */
function loaded(carried) {
  const document = savedGame(withSaveTime(newGame(), 1_760_000_000_000));
  document.game.programs = carried.programs;
  document.game.nextProgramId = carried.nextProgramId;
  return loadSavedGame(document);
}

test("a rule with an action of a kind the data lack keeps its place under „{kind} — {target}” and the rest of the program stays", () => {
  // decision: D-547 "An action, a condition or a part of one, a list of conditions whose connective is gone, or an item of the trip plan that the game's data no longer hold stays in its place in a carried program as an element that does not work in this version"
  // decision: D-549 "The reader of D-206 takes an element with such a successor as that successor, following entry after entry to today's data or to a removal, names a removed one by its former name, and names one with no entry by its identifier."
  const rules = [rule(1, { kind: "fish", item: "stick" }), rule(2)];
  const carried = carriedPrograms([entry(1, "Las", program({ rules }))], 2);
  assert.deepEqual(carried.programs, [
    {
      id: 1,
      name: "Las",
      kind: "map",
      program: program({
        rules: [rule(1, { gone: "fish — Patyk" }), rule(2)],
      }),
      contentRevision: 0,
    },
  ]);
  assert.deepEqual(carried.lost, []);
  assert.deepEqual(namesWithGone(carried.programs), ["Las"]);
  assert.equal(carried.listRead, true);
});

test("an action the check refuses is named as the player reads it, by today's words and former names", () => {
  // decision: D-547 "The name is what the player read of the element — its label, its number and its target, a piece the data no longer hold by its former name (D-549) — and is not empty and at most 100 characters long."
  const cases = [
    [{ kind: "dig", resource: "stick" }, "Kop — Patyk"],
    [{ kind: "craft", item: "mace" }, "Wytwórz — Maczuga"],
    [{ kind: "craft", item: "anvil" }, "Wytwórz — anvil"],
    [{ kind: "eat", item: "stick" }, "Zjedz — Patyk"],
    [{ kind: "gather", resource: "amber" }, "Zbierz — amber"],
    [{ kind: "gather" }, "Zbierz"],
    [{ kind: "eat", item: 4 }, "Zjedz"],
  ];
  for (const [action, gone] of cases)
    assert.deepEqual(carriedAction(action), { gone });
});

test("a condition the check refuses is named with its label, its number and its target", () => {
  // decision: D-547 "The name of a condition to which the data give two directions holds the word of its direction too, after its label."
  // decision: D-547 "The name is what the player read of the element — its label, its number and its target, a piece the data no longer hold by its former name (D-549) — and is not empty and at most 100 characters long."
  const cases = [
    [
      { kind: "itemBelow", item: "mace", value: 8 },
      "Zapas poniżej 8 szt. · Maczuga",
    ],
    [{ kind: "wetAbove", value: 3 }, "Mokro powyżej 3"],
    [{ kind: "itemBelow", item: "stick", value: "8" }, "Zapas poniżej · Patyk"],
    [{ kind: "itemBelow", value: 2 }, "Zapas poniżej 2 szt."],
    [
      { kind: "emptyPlace", place: "neck" },
      "Miejsce wyposażenia puste — Szyja",
    ],
    [
      { kind: "emptyPlace", place: "neck", opposite: true },
      "Miejsce wyposażenia zajęte — Szyja",
    ],
    [{ kind: "temperatureBelow" }, "Temperatura poniżej"],
    [
      { kind: "itemBelow", item: "mace", value: 8, opposite: true },
      "Zapas co najmniej 8 szt. · Maczuga",
    ],
    [{ kind: "awayFromCampfire", opposite: "no" }, "Ognisko tutaj: nie ma"],
  ];
  for (const [condition, gone] of cases)
    assert.deepEqual(carriedCondition(condition), { gone });
});

test("an element renamed in the data, its target included, is translated and works on", () => {
  // decision: D-549 "The reader of D-206 takes an element with such a successor as that successor, following entry after entry to today's data or to a removal, names a removed one by its former name, and names one with no entry by its identifier."
  assert.deepEqual(carriedAction({ kind: "chop", resource: "twig" }), {
    kind: "gather",
    resource: "stick",
  });
  assert.deepEqual(
    carriedCondition({
      kind: "stockBelow",
      item: "twig",
      value: 8,
      note: "old",
    }),
    { kind: "itemBelow", item: "stick", value: 8 },
  );
});

test("a condition whose successor names a direction is carried in that direction, its own direction turned with it", () => {
  // decision: D-549 "A successor of a condition may name a direction beside the identifier that took its place, and the reader then takes the element as that condition in that direction."
  const held = { kind: "stockAtLeast", item: "twig", value: 8 };
  const now = { kind: "itemBelow", item: "stick", value: 8 };
  assert.deepEqual(carriedCondition(held), { ...now, opposite: true });
  assert.deepEqual(carriedCondition({ ...held, opposite: true }), now);
  // A value that is no direction stays for the check to refuse, and is not turned into one.
  assert.deepEqual(carriedCondition({ ...held, opposite: false }), {
    gone: "Zapas co najmniej 8 szt. · Patyk",
  });
  // A condition it cannot keep is named in the direction it would have been carried in.
  assert.deepEqual(
    carriedCondition({ kind: "stockAtLeast", item: "mace", value: 8 }),
    { gone: "Zapas co najmniej 8 szt. · Maczuga" },
  );
});

test("a condition with its second direction is carried with it", () => {
  const held = { kind: "healthBelow", value: 30, opposite: true };
  assert.deepEqual(carriedCondition(held), held);
});

test("a list whose connective is gone becomes one gone part, a part of a list its own, and a stored gone part passes", () => {
  // decision: D-547 "An action, a condition or a part of one, a list of conditions whose connective is gone, or an item of the trip plan that the game's data no longer hold stays in its place in a carried program as an element that does not work in this version"
  assert.deepEqual(carriedCondition({ connective: "oneOf", parts: [ALWAYS] }), {
    gone: "dokładnie jeden",
  });
  const parts = [{ gone: "Stary" }, { kind: "wetAbove" }, ALWAYS];
  assert.deepEqual(carriedCondition({ connective: "any", parts }), {
    connective: "any",
    parts: [{ gone: "Stary" }, { gone: "Mokro powyżej" }, ALWAYS],
  });
  const single = { connective: "all", parts: [{ gone: "Stary" }] };
  assert.deepEqual(carriedCondition(single), single);
});

test("a gone trip position keeps its count, and two of one name in a list become one with the counts added", () => {
  // decision: D-547 "An action, a condition or a part of one, a list of conditions whose connective is gone, or an item of the trip plan that the game's data no longer hold stays in its place in a carried program as an element that does not work in this version: it holds its former name alone, in the trip plan with its count"
  const carried = carriedOne(
    program({
      take: [
        { item: "mace", count: 2 },
        { item: "twig", count: 1 },
        { gone: "maczuga", count: 3 },
        { item: "stick", count: 4 },
      ],
      bring: [
        { item: "anvil", count: MAX },
        { item: "anvil", count: 5 },
      ],
    }),
  );
  assert.deepEqual(carried.programs[0].program.tripPlan, {
    take: [
      { gone: "maczuga", count: 5 },
      { item: "stick", count: 5 },
    ],
    bring: [{ gone: "anvil", count: MAX }],
  });
  assert.deepEqual(namesWithGone(carried.programs), ["Las"]);
  assert.equal(loaded(carried).ok, true);
});

test("a gone trip position named as an item's identifier stays apart from that item", () => {
  // decision: D-547 "An action, a condition or a part of one, a list of conditions whose connective is gone, or an item of the trip plan that the game's data no longer hold stays in its place in a carried program as an element that does not work in this version: it holds its former name alone, in the trip plan with its count"
  const take = [
    { item: "stick", count: 1 },
    { gone: "stick", count: 2 },
  ];
  const [saved] = carriedOne(program({ take })).programs;
  assert.deepEqual(saved.program.tripPlan.take, take);
});

test("a program that cannot be kept is lost by its name and the others stay", () => {
  // decision: D-547 "An element that can be given no such name, and an item of the trip plan with a count that cannot be read, cost their program, which is lost and named (D-96)."
  let deep = ALWAYS;
  for (let level = 0; level < 101; level += 1)
    deep = { connective: "all", parts: [deep, ALWAYS] };
  const broken = [
    program({ rules: [rule(1, {})] }),
    program({ rules: [rule(1, { kind: 3 })] }),
    program({ rules: [rule(1, { kind: "x".repeat(101) })] }),
    program({ rules: [rule(1, EXPLORE, "always")] }),
    program({ rules: [rule(1, EXPLORE, { connective: "all", parts: [] })] }),
    program({ rules: [rule(1, EXPLORE, deep)] }),
    program({ take: [{ item: "stick", count: 0 }] }),
    program({ bring: [{ count: 1 }] }),
    { ...program(), tripPlan: undefined },
  ];
  for (const content of broken) {
    const carried = carriedPrograms(
      [entry(1, "Zepsuty", content), entry(2, "Dobry")],
      3,
    );
    assert.deepEqual(carried.lost, ["Zepsuty"]);
    assert.deepEqual(
      carried.programs.map(({ id, name }) => [id, name]),
      [[2, "Dobry"]],
    );
  }
});

test("a list of conditions 100 deep is kept", () => {
  let deep = ALWAYS;
  for (let level = 0; level < 100; level += 1)
    deep = { connective: "all", parts: [deep, ALWAYS] };
  assert.deepEqual(carriedCondition(deep), deep);
});

test("a name taken is numbered and an unreadable one gives way to the name of a new program", () => {
  // decision: D-169 "A program's name is the typed text trimmed of the white space at its start and end, and it is not empty; the game takes no name another program bears, comparing names regardless of letter case, and sets no limit to a name's length; a program carried from a saved game state (D-206) keeps its name where no program carried before it bears it, and otherwise takes the name, a space and „(n)” for the smallest n from 2 that makes the name free"
  // decision: D-169 "Where a carried program or such a copy has no name the game can read, the name of a new program stands in for it."
  const carried = carriedPrograms(
    [
      entry(1, "Las"),
      entry(2, "las"),
      entry(3, "  "),
      { id: 4, program: program() },
      entry(5, 7, null),
    ],
    6,
  );
  assert.deepEqual(
    carried.programs.map((saved) => saved.name),
    ["Las", "las (2)", "Program 2", "Program 3"],
  );
  assert.deepEqual(carried.lost, ["Program 4"]);
});

test("a carried program starts at content revision 0", () => {
  // decision: D-442 "Each program of the player's list carries a content revision, a whole number kept with its number, its name and its content: 0 when the program is made"
  const carried = carriedPrograms([entry(1, "Las")], 2);
  assert.equal(carried.programs[0].contentRevision, 0);
});

test("an unreadable or repeated number becomes the next free one, and the counter passes every number in use", () => {
  const carried = carriedPrograms(
    [
      entry(2 ** 52 + 2, "A"),
      entry(3, "B"),
      entry(3, "C"),
      entry("5", "D"),
      entry(8, "E"),
    ],
    4,
  );
  assert.deepEqual(
    carried.programs.map(({ id }) => id),
    [9, 3, 10, 11, 8],
  );
  assert.equal(carried.nextProgramId, 12);
  assert.deepEqual([...carried.documentNumbers], [3, 8]);
});

test("a number up to 2^52 stays, and a counter above it is reckoned from the numbers in use", () => {
  const bound = 2 ** 52;
  const kept = carriedPrograms([entry(bound, "A")], bound);
  assert.equal(kept.programs[0].id, bound);
  assert.equal(kept.nextProgramId, bound + 1);
  const reckoned = carriedPrograms([entry(2, "A")], bound + 1);
  assert.equal(reckoned.nextProgramId, 3);
  assert.equal(carriedPrograms([entry(2, "A")], 40).nextProgramId, 40);
});

// Breaks: a load that names the group „Program” of an old save anew.
test("a rule group named „Program” in a saved program keeps its name", () => {
  // decision: D-91 "A rule group of a saved program keeps the name it has, „Program” included."
  const carried = carriedPrograms([entry(1, "Program")], 2);
  assert.equal(carried.programs[0].program.groups[0].name, "Program");
});

test("with no readable program the game holds one empty program, as a new game does", () => {
  const empty = {
    tripPlan: { take: [], bring: [] },
    groups: [{ id: 1, name: "Grupa 1", condition: ALWAYS, rules: [] }],
    nextGroupId: 2,
    nextRuleId: 1,
  };
  const one = [
    { id: 1, name: "Program", kind: "map", program: empty, contentRevision: 0 },
  ];
  for (const [list, listRead] of [
    [undefined, false],
    [{}, false],
    [[], true],
  ]) {
    const carried = carriedPrograms(list, undefined);
    assert.deepEqual(carried.programs, one);
    assert.equal(carried.nextProgramId, 2);
    assert.equal(carried.listRead, listRead);
  }
});

/** Every path of a document, as the list of the keys that lead to each place of it. */
function paths(value, at = []) {
  if (typeof value !== "object" || value === null) return [at];
  return [
    at,
    ...Object.keys(value).flatMap((key) => paths(value[key], [...at, key])),
  ];
}

/** A copy of `list` with `value` at `path`, the key left out where the value is undefined. */
function replaced(list, path, value) {
  if (path.length === 0) return value;
  const copy = structuredClone(list);
  const holder = path.slice(0, -1).reduce((part, key) => part[key], copy);
  if (value === undefined) delete holder[path.at(-1)];
  else holder[path.at(-1)] = value;
  return copy;
}

// invariant: saved-game-reader
test("no value at any place of a list of programs makes the reader throw, and the load accepts every game it gives", () => {
  const list = [
    entry(
      1,
      "Las",
      program({
        condition: { connective: "any", parts: [ALWAYS, { gone: "Stary" }] },
        rules: [
          rule(1, { kind: "gather", resource: "stick" }),
          rule(
            2,
            { gone: "Wytwórz — tłuk" },
            { kind: "emptyPlace", place: "head" },
          ),
        ],
        take: [{ item: "stick", count: 1 }],
        bring: [{ gone: "tłuk", count: 2 }],
      }),
    ),
  ];
  const hostile = [
    undefined,
    null,
    true,
    0,
    -1,
    1.5,
    MAX,
    "",
    "__proto__",
    "constructor",
    {},
    [],
    { toString: 1, valueOf: 1 },
    { gone: { toString: 1 } },
    { kind: { toString: 1 } },
    JSON.parse('{"__proto__": 1}'),
  ];
  for (const path of paths(list))
    for (const value of hostile) {
      const document = replaced(list, path, value);
      const at = `${path.join(".")} = ${JSON.stringify(value)}`;
      let carried;
      assert.doesNotThrow(() => {
        carried = carriedPrograms(document, value);
      }, at);
      assert.equal(loaded(carried).ok, true, at);
    }
});

// invariant: saved-game-reader
test("a condition 100000 lists deep costs its program and makes the reader throw nothing", () => {
  let deep = ALWAYS;
  for (let level = 0; level < 100_000; level += 1)
    deep = { connective: "all", parts: [deep, ALWAYS] };
  const content = program({ rules: [rule(1, EXPLORE, deep)] });
  let carried;
  assert.doesNotThrow(() => {
    carried = carriedPrograms([entry(1, "Głęboki", content)], 2);
  });
  assert.deepEqual(carried.lost, ["Głęboki"]);
  assert.equal(loaded(carried).ok, true);
});

test("a check run for a reader gives nothing where it refuses and lets every other error through", () => {
  const fault = new TypeError("a fault of the code");
  const failing = () =>
    orNothing(() => {
      throw fault;
    });
  assert.throws(failing, fault);
  assert.equal(
    orNothing(() => 5),
    5,
  );
});

test("a stored gone action passes unchanged, and two gone positions of different names stay two", () => {
  assert.deepEqual(carriedAction({ gone: "Stara" }), { gone: "Stara" });
  const carried = carriedOne(
    program({
      take: [
        { gone: "topór", count: 1 },
        { gone: "kilof", count: 2 },
      ],
    }),
  );
  assert.deepEqual(carried.programs[0].program.tripPlan.take, [
    { gone: "topór", count: 1 },
    { gone: "kilof", count: 2 },
  ]);
});

test("a removed condition with a target keeps the target in its name", () => {
  assert.deepEqual(carriedCondition({ kind: "wetAbove", item: "stick" }), {
    gone: "Mokro powyżej · Patyk",
  });
});

test("a program with no gone part is not named among those with one", () => {
  const carried = carriedPrograms([entry(1, "Las")], 2, FORMER);
  assert.deepEqual(namesWithGone(carried.programs), []);
});

test("a fault of the code while a program is read passes through the reader", () => {
  const fault = new TypeError("a fault of the code");
  const source = {
    today: FORMER.today,
    get former() {
      throw fault;
    },
  };
  assert.throws(
    () =>
      carriedPrograms(
        [entry(1, "Las", program({ rules: [rule(1, { kind: "dig" })] }))],
        2,
        source,
      ),
    (error) => error === fault,
  );
});

test("a check run for a reader gives nothing where it refuses", () => {
  assert.equal(
    orNothing(() => identity(0)),
    undefined,
  );
});
