// Invariant program-world-reference: A program the simulation holds names a thing of the world
// only by its kind, never by a number or a position of its own.
//
// The simulation is driven through its public functions of the built game: `newGame`,
// `createCharacter`, `setProgram`, `send` and `advanceMinutes`. The new game of each game with a
// map run is one whose Understanding holds everything the built data modules list, as
// `newKnowingGame` of `understanding-fixture.mjs` gives it, so that the rules of the program stay
// what the check drives.
//
// Reading of the sentence:
// - a program the simulation holds: every program of the game state (`heldPrograms` of
//   `program-fixture.mjs`) -- the programs of the player's list and, during a map run, the copy the
//   map run carries out (D-164) -- after `setProgram` took one in, and as they stand after a send
//   and after 30 game minutes of a map run; the program `setProgram` edits (`heldProgram`: the copy
//   during a map run, outside a map run the list's program the team goes with) must hold the offer
//   as offered;
// - a thing of the world: a tile, or a resource lying on one, or an item; its kind: the identifier
//   of a resource as the data files give it -- `stick`, `berry`, `moss`, `fiber` -- or of an item,
//   which adds the bandage, `bandage`, written out below;
// - a number or a position of its own: an index, a coordinate or a number given to one tile or one
//   thing. A number a condition compares a quantity with names no thing: the `value` of a
//   `hereBelow` condition (a stock on the tile), of a `temperatureBelow` condition (the
//   character's temperature) and of an `itemBelow` condition (the pieces of an item in the
//   backpack), the kinds of condition that the programs of this check hold, written out in
//   COMPARES_QUANTITY below. An item of an `itemBelow` condition is named by its kind, like a
//   resource: the identifier of an item as the data files give it, written out below. So is the
//   item of the two actions that take one, „Wytwórz” (`craft`) and „Opatrz” (`tend`). Read from
//   the held program's JSON, a thing is named by a number or a position where:
//   - a number stands outside that `value` or the structural metadata below (a coordinate pair,
//     an index, a tile's number, a resource or an item given by its index);
//   - a string outside a group name holds a digit (such as `1,1` or `(1, 1)`);
//   - a `resource` or an `item` field holds anything but one of the identifiers written out.
//   Structural metadata of a grouped program (D-90) is not a world reference: positive integer
//   `nextGroupId` and `nextRuleId` at the program root, `id` on a direct group or its direct rule,
//   and the group's string `name`. Only these exact locations are exempt; condition/action content
//   and unexpected fields are still visited. The `value` exemption applies only to a direct rule
//   or group condition. Flat fixtures remain readable until the production switch;
// - a program offered with a tile named by its number or position is either refused (`setProgram`
//   throws, or the state keeps the program it had) or held without it -- which the reading above
//   checks of every program held.
//
// Offers, each made outside a map run and during a map run of Las (`forest`) of a character
// created in a new game, of the archetype `elementalMage`, sent at the real time T, after the
// program BASE: the valid programs in LEGIT, among them programs holding the conditions
// `temperatureBelow` and `itemBelow`, on rules and on groups, with the lowest and the highest
// number each takes, and programs holding `craft` and `tend` with the bandage; and programs in
// NAMING, each of which names a tile or a resource by a number or a position -- a `walkTo` with a
// coordinate pair, a tile's number, a column and row, an index of a tile, a number of its own, a
// resource given by its index or as a tile's label; a `hereBelow`, a `temperatureBelow` or an
// `itemBelow` with a coordinate pair or a tile's number; an `itemBelow` with an item given by its
// index or as a tile's label; a `craft` or a `tend` with an item given by its index, as a tile's
// label or as a text that is no identifier, and with a coordinate pair, a tile's number or a number
// of its own; a rule and a program carrying a position of their own.
//
// Controls, so the check can fail: every program of LEGIT is taken in and held as offered (the
// offers reach the program the simulation holds); and the reading flags made-up held programs
// holding, in turn, a coordinate pair, a tile's number, a column and row, a resource given by its
// index, a tile's label as text, an item given by its index or as a tile's label, and a number at a
// rule's level, while a held program with `hereBelow` values from 0 to 50, `temperatureBelow`
// values from 30 to 37 and `itemBelow` values from 0 to 50 passes. Hand-written grouped programs
// with identity metadata, numbered group names and group conditions also pass; numbers hidden in
// action ids, rule tiles, coordinates, resource labels or unexpected metadata containers still
// fail.
//
// Does NOT cover: programs held by anything other than the simulation (the program editor's
// draft); a position written in words.
import assert from "node:assert/strict";
import { test } from "node:test";
import * as game from "../../dist/browser/sim/game.js";
import {
  heldProgram,
  heldPrograms,
  programRules,
  programWithRules,
} from "./program-fixture.mjs";
import { newKnowingGame, withEdgeSolved } from "./understanding-fixture.mjs";

// The map sent to, as the data files name it (D-18), and the character sent: the first one a
// new game creates, which takes the id 1.
const SENT = { mapId: "forest", characterId: 1 };
const T = 1760000000000;
const RESOURCE_IDS = ["stick", "berry", "moss", "fiber"];
// The identifiers written out for the checks below: a subset of the items of the data (`items.ts`),
// the stick, the berry, the moss, the fiber and the bandage, which lies on no map. The items the
// data add are in no check until this list names them.
const ITEM_IDS = ["stick", "berry", "moss", "fiber", "bandage"];
// The kinds of condition whose `value` is a number compared with a quantity: a stock on the tile,
// the character's temperature, the pieces of an item in the backpack.
const COMPARES_QUANTITY = ["hereBelow", "temperatureBelow", "itemBelow"];
const ADVANCE = 30;

const ALWAYS = { kind: "always" };

function rule(condition, action) {
  return { condition, action };
}

function walk(resource, extra = {}) {
  return { kind: "walkTo", resource, ...extra };
}

function below(resource, value, extra = {}) {
  return { kind: "hereBelow", resource, value, ...extra };
}

function colderThan(value, extra = {}) {
  return { kind: "temperatureBelow", value, ...extra };
}

function stockBelow(item, value, extra = {}) {
  return { kind: "itemBelow", item, value, ...extra };
}

function make(kind, item, extra = {}) {
  return { kind, item, ...extra };
}

/**
 * A program of the [condition, rules] groups given, numbered as `programWithRules` numbers one
 * group: groups from 1, rules from 1 over all groups.
 */
function programFromGroups(groups) {
  let ruleId = 0;
  const built = groups.map(([condition, rules], index) => ({
    id: index + 1,
    name: `Group ${index + 1}`,
    condition,
    rules: rules.map((each) => {
      ruleId += 1;
      return { ...each, id: ruleId };
    }),
  }));
  return {
    groups: built,
    tripPlan: { take: [], bring: [] },
    nextGroupId: groups.length + 1,
    nextRuleId: ruleId + 1,
  };
}

const BASE = programWithRules([rule(ALWAYS, { kind: "wander" })]);

const LEGIT = [
  programWithRules([
    rule(ALWAYS, walk("stick")),
    rule(ALWAYS, { kind: "explore" }),
  ]),
  programWithRules([
    rule(below("berry", 0), walk("moss")),
    rule(below("fiber", 50), walk("berry")),
    rule(below("stick", 7), { kind: "wander" }),
    rule(ALWAYS, walk("fiber")),
  ]),
  programWithRules([]),
  programWithRules([
    rule(colderThan(36.5), walk("moss")),
    rule(colderThan(30), { kind: "explore" }),
    rule(colderThan(37), { kind: "wander" }),
  ]),
  programWithRules([
    rule(stockBelow("berry", 8), walk("berry")),
    rule(stockBelow("stick", 0), { kind: "explore" }),
    rule(stockBelow("fiber", 50), walk("fiber")),
    rule(stockBelow("moss", 3), { kind: "wander" }),
  ]),
  programFromGroups([
    [colderThan(35.5), [rule(ALWAYS, walk("stick"))]],
    [stockBelow("moss", 5), [rule(below("berry", 2), walk("berry"))]],
  ]),
  programWithRules([
    rule(stockBelow("moss", 4), make("craft", "bandage")),
    rule(ALWAYS, make("tend", "bandage")),
    rule(stockBelow("bandage", 2), make("craft", "bandage")),
  ]),
  programFromGroups([
    [stockBelow("bandage", 1), [rule(ALWAYS, make("craft", "bandage"))]],
    [ALWAYS, [rule(colderThan(30), make("tend", "bandage"))]],
  ]),
];

const NAMING = [
  [
    "walkTo with a coordinate pair",
    programWithRules([rule(ALWAYS, walk("stick", { at: { q: 1, r: 1 } }))]),
  ],
  [
    "walkTo with a tile's number",
    programWithRules([rule(ALWAYS, walk("stick", { tile: 5 }))]),
  ],
  [
    "walkTo with a column and row",
    programWithRules([rule(ALWAYS, walk("berry", { col: 1, row: 2 }))]),
  ],
  [
    "walkTo with a target position",
    programWithRules([
      rule(ALWAYS, walk("berry", { target: { col: 2, row: 2 } })),
    ]),
  ],
  [
    "walkTo with an index of a tile",
    programWithRules([rule(ALWAYS, walk("moss", { tileIndex: 3 }))]),
  ],
  [
    "walkTo with a number of its own",
    programWithRules([rule(ALWAYS, walk("moss", { id: 7 }))]),
  ],
  [
    "walkTo with a resource by its index",
    programWithRules([rule(ALWAYS, walk(0))]),
  ],
  [
    "walkTo with a resource as a tile's label",
    programWithRules([rule(ALWAYS, walk("(1, 1)"))]),
  ],
  [
    "walkTo with a resource as a tile's key",
    programWithRules([rule(ALWAYS, walk("1,1"))]),
  ],
  [
    "walkTo with the tile alone",
    programWithRules([rule(ALWAYS, { kind: "walkTo", at: { q: 2, r: 0 } })]),
  ],
  [
    "hereBelow with a coordinate pair",
    programWithRules([
      rule(below("stick", 3, { at: { q: 0, r: 0 } }), { kind: "explore" }),
    ]),
  ],
  [
    "hereBelow with a tile's number",
    programWithRules([
      rule(below("fiber", 3, { tile: 2 }), { kind: "wander" }),
    ]),
  ],
  [
    "temperatureBelow with a coordinate pair",
    programWithRules([
      rule(colderThan(36.5, { at: { q: 0, r: 1 } }), { kind: "explore" }),
    ]),
  ],
  [
    "temperatureBelow with a tile's number",
    programWithRules([rule(colderThan(33.5, { tile: 4 }), { kind: "wander" })]),
  ],
  [
    "itemBelow with a coordinate pair",
    programWithRules([
      rule(stockBelow("stick", 3, { at: { q: 2, r: 1 } }), {
        kind: "explore",
      }),
    ]),
  ],
  [
    "itemBelow with a tile's number",
    programWithRules([
      rule(stockBelow("berry", 3, { tile: 2 }), { kind: "wander" }),
    ]),
  ],
  [
    "itemBelow with an item by its index",
    programWithRules([rule(stockBelow(0, 3), { kind: "explore" })]),
  ],
  [
    "itemBelow with an item as a tile's label",
    programWithRules([rule(stockBelow("(1, 1)", 3), { kind: "explore" })]),
  ],
  [
    "craft with an item by its index",
    programWithRules([rule(ALWAYS, make("craft", 0))]),
  ],
  [
    "tend with an item by its index",
    programWithRules([rule(ALWAYS, make("tend", 1))]),
  ],
  [
    "craft with an item as a tile's label",
    programWithRules([rule(ALWAYS, make("craft", "(1, 1)"))]),
  ],
  [
    "tend with an item as a tile's key",
    programWithRules([rule(ALWAYS, make("tend", "1,1"))]),
  ],
  [
    "craft with an item that is no identifier",
    programWithRules([rule(ALWAYS, make("craft", "tile"))]),
  ],
  [
    "tend with the tile alone",
    programWithRules([rule(ALWAYS, { kind: "tend", at: { q: 2, r: 0 } })]),
  ],
  [
    "craft with a coordinate pair",
    programWithRules([
      rule(ALWAYS, make("craft", "bandage", { at: { q: 1, r: 1 } })),
    ]),
  ],
  [
    "tend with a tile's number",
    programWithRules([rule(ALWAYS, make("tend", "bandage", { tile: 5 }))]),
  ],
  [
    "craft with a number of its own",
    programWithRules([rule(ALWAYS, make("craft", "bandage", { id: 7 }))]),
  ],
  [
    "a group under temperatureBelow with a position",
    programFromGroups([
      [
        colderThan(36.5, { target: { col: 1, row: 2 } }),
        [rule(ALWAYS, walk("stick"))],
      ],
    ]),
  ],
  [
    "a group under itemBelow with a tile's number",
    programFromGroups([
      [stockBelow("moss", 5, { tile: 1 }), [rule(ALWAYS, walk("stick"))]],
    ]),
  ],
  [
    "a rule with a position",
    programWithRules([{ ...rule(ALWAYS, walk("stick")), at: { q: 1, r: 0 } }]),
  ],
  [
    "a program with a position",
    {
      ...programWithRules([rule(ALWAYS, walk("stick"))]),
      target: { q: 3, r: 1 },
    },
  ],
];

/** [result without a map run, result with one] of `program` offered to `setProgram`. */
function offered(program) {
  return [false, true].map((withRun) => {
    let state = game.setProgram(
      withEdgeSolved(newKnowingGame()),
      structuredClone(BASE),
    ).state;
    state = game.createCharacter(state, "Ala").state;
    if (withRun) state = game.send(state, SENT, T).state;
    const held = [];
    let threw = null;
    try {
      state = game.setProgram(state, structuredClone(program)).state;
    } catch (error) {
      threw = String(error?.message ?? error);
    }
    const record = () =>
      held.push({
        program: structuredClone(heldProgram(state)),
        all: structuredClone(heldPrograms(state)),
      });
    record();
    if (!withRun) state = game.send(state, SENT, T).state;
    record();
    state = game.advanceMinutes(state, ADVANCE).state;
    record();
    return { withRun, threw, held };
  });
}

// Locations, not field names alone, distinguish structural metadata from world references.
// Flat fixtures remain readable until the grouped production contract replaces them.
const CHILDREN = new Map([
  ["program/tripPlan", "trip-plan"],
  ["trip-plan/take", "trip-list"],
  ["trip-plan/bring", "trip-list"],
  ["program/groups", "groups"],
  ["program/rules", "flat-rules"],
  ["group/rules", "rules"],
  ["group/condition", "condition"],
  ["rule/condition", "condition"],
  ["flat-rule/condition", "condition"],
]);
const MEMBERS = new Map([
  ["groups", "group"],
  ["rules", "rule"],
  ["flat-rules", "flat-rule"],
  ["trip-list", "trip-entry"],
]);

function isPlainObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

/** Where a held program names a thing by a number or a position: [path: what]. */
function naming(program) {
  const found = [];

  function visit(value, path, position) {
    if (typeof value === "boolean" || value === null) return;
    if (typeof value === "number") {
      found.push(`${path}: the number ${value}`);
      return;
    }
    if (typeof value === "string") {
      if (/\d/u.test(value)) {
        found.push(`${path}: the text ${JSON.stringify(value)} holds a number`);
      } else if (path.endsWith(".resource") && !RESOURCE_IDS.includes(value)) {
        found.push(
          `${path}: ${JSON.stringify(value)} is no resource identifier`,
        );
      } else if (path.endsWith(".item") && !ITEM_IDS.includes(value)) {
        found.push(`${path}: ${JSON.stringify(value)} is no item identifier`);
      }
      return;
    }
    if (Array.isArray(value)) {
      value.forEach((item, index) =>
        visit(item, `${path}[${index}]`, MEMBERS.get(position)),
      );
      return;
    }
    if (isPlainObject(value)) {
      for (const [name, item] of Object.entries(value)) {
        const identity =
          (position === "program" &&
            (name === "nextGroupId" || name === "nextRuleId")) ||
          ((position === "group" || position === "rule") && name === "id");
        if (identity && Number.isInteger(item) && item > 0) continue;
        if (
          position === "trip-entry" &&
          name === "count" &&
          Number.isInteger(item) &&
          item > 0
        ) {
          continue;
        }
        if (
          position === "group" &&
          name === "name" &&
          typeof item === "string"
        ) {
          continue;
        }
        const compares =
          position === "condition" &&
          name === "value" &&
          COMPARES_QUANTITY.includes(value.kind);
        if (compares && typeof item === "number") continue;
        if (
          (name === "resource" || name === "item") &&
          typeof item !== "string"
        ) {
          found.push(
            `${path}.${name}: ${JSON.stringify(item)} is no ${name} identifier`,
          );
          continue;
        }
        visit(item, `${path}.${name}`, CHILDREN.get(`${position}/${name}`));
      }
      return;
    }
    found.push(`${path}: a value of no JSON kind read here: ${String(value)}`);
  }

  visit(program, "program", "program");
  return found;
}

function findings(label, pair) {
  const found = [];
  for (const result of pair) {
    const where = result.withRun ? "during a map run" : "outside a map run";
    const moments = ["taken in", "after a send", `after ${ADVANCE} minutes`];
    result.held.forEach((held, momentIndex) => {
      held.all.forEach((program, index) => {
        for (const item of naming(program)) {
          found.push(
            `${label} (${where}), ${moments[momentIndex]}, program ${index}: ${item}`,
          );
        }
      });
    });
  }
  return found;
}

test("held programs name things only by kind, and valid offers are held as offered", () => {
  // invariant: program-world-reference
  const found = [];
  for (const program of LEGIT) {
    const pair = offered(program);
    for (const result of pair) {
      assert.equal(
        result.threw,
        null,
        `a valid program was refused: ${JSON.stringify(program)}`,
      );
      assert.deepEqual(
        result.held[0].program,
        program,
        "a valid program is not held as offered, so the offers do not reach the program the simulation holds",
      );
    }
    found.push(...findings(JSON.stringify(program), pair));
  }
  for (const [label, program] of NAMING) {
    found.push(...findings(label, offered(program)));
  }
  assert.deepEqual(found, []);
});

test("grouped metadata is not a world reference, and the same spelling elsewhere is", () => {
  // invariant: program-world-reference
  // Ids identify groups and rules; a group name is player text.
  const grouped = {
    nextGroupId: 9,
    nextRuleId: 15,
    groups: [
      {
        id: 2,
        name: "Grupa 2",
        condition: { kind: "always" },
        rules: [
          {
            id: 4,
            condition: { kind: "hereBelow", resource: "stick", value: 0 },
            action: { kind: "walkTo", resource: "moss" },
          },
        ],
      },
      {
        id: 8,
        name: "Route 1,2",
        condition: { kind: "hereBelow", resource: "berry", value: 50 },
        rules: [
          {
            id: 14,
            condition: { kind: "always" },
            action: { kind: "explore" },
          },
        ],
      },
    ],
  };
  assert.deepEqual(naming(grouped), []);
  grouped.tripPlan = {
    take: [{ item: "stick", count: 5 }],
    bring: [{ item: "berry", count: 10 }],
  };
  assert.deepEqual(naming(grouped), []);
  // The same spelling in an action, condition or unexpected container is not metadata.
  const intrusions = [
    ["action id", ["groups", 0, "rules", 0, "action"], "id", 7],
    ["trip coordinates", ["tripPlan", "take", 0], "at", { q: 1, r: 2 }],
    ["trip count container", ["tripPlan"], "count", 5],
    ["rule tile", ["groups", 0, "rules", 0], "tile", 3],
    [
      "action coordinates",
      ["groups", 0, "rules", 0, "action"],
      "at",
      { q: 1, r: 2 },
    ],
    [
      "numbered resource",
      ["groups", 0, "rules", 0, "action"],
      "resource",
      "stick 2",
    ],
    ["action name", ["groups", 0, "rules", 0, "action"], "name", "tile 2"],
    ["group coordinates", ["groups", 1], "at", { q: 1, r: 2 }],
    ["group condition id", ["groups", 1, "condition"], "id", 3],
    ["nested group", ["groups", 0], "groups", [{ id: 3, name: "Grupa 3" }]],
    ["root id", [], "id", 7],
    ["rule name", ["groups", 0, "rules", 0], "name", "tile 7"],
    ["group next id", ["groups", 0], "nextGroupId", 9],
    ["unexpected metadata container", [], "extra", { nextRuleId: 15 }],
    ["structured group name", ["groups", 0], "name", { q: 1, r: 2 }],
    ["structured rule id", ["groups", 0, "rules", 0], "id", { q: 1, r: 2 }],
    ["fake condition", ["groups", 0], "extra", { kind: "hereBelow", value: 3 }],
  ];
  for (const [label, path, field, value] of intrusions) {
    const held = structuredClone(grouped);
    let target = held;
    for (const part of path) target = target[part];
    target[field] = value;
    assert.ok(naming(held).length > 0, `${label} goes unseen`);
  }
});

test("the reading passes quantities and kinds and flags numbers and positions", () => {
  // invariant: program-world-reference
  assert.deepEqual(
    naming({
      rules: [
        rule(below("stick", 0), walk("moss")),
        rule(below("berry", 50), walk("fiber")),
        rule(ALWAYS, { kind: "explore" }),
      ],
    }),
    [],
  );
  assert.deepEqual(
    naming({
      rules: [
        rule(colderThan(30), walk("moss")),
        rule(colderThan(36.5), walk("fiber")),
        rule(colderThan(37), { kind: "explore" }),
      ],
    }),
    [],
  );
  assert.deepEqual(
    naming({
      rules: [
        rule(stockBelow("stick", 0), walk("moss")),
        rule(stockBelow("berry", 8), walk("fiber")),
        rule(stockBelow("fiber", 50), { kind: "explore" }),
      ],
    }),
    [],
  );
  assert.deepEqual(
    naming({
      rules: [
        rule(stockBelow("bandage", 2), make("craft", "bandage")),
        rule(ALWAYS, make("tend", "bandage")),
      ],
    }),
    [],
  );
  const actionId = structuredClone(BASE);
  programRules(actionId)[0].action.id = 7;
  const held = {
    "a coordinate pair": {
      rules: [rule(ALWAYS, walk("stick", { at: { q: 1, r: 1 } }))],
    },
    "a tile's number": { rules: [rule(ALWAYS, walk("stick", { tile: 5 }))] },
    "a column and row": {
      rules: [rule(ALWAYS, walk("berry", { col: 1, row: 2 }))],
    },
    "a resource by its index": { rules: [rule(ALWAYS, walk(0))] },
    "a tile's label": { rules: [rule(ALWAYS, walk("(1, 1)"))] },
    "a number at a rule's level": {
      rules: [{ ...rule(ALWAYS, walk("moss")), tile: 3 }],
    },
    "a compared number on a position": {
      rules: [rule(below("stick", 3, { at: { q: 0, r: 0 } }), walk("moss"))],
    },
    "a value of a condition that compares no quantity": {
      rules: [rule({ kind: "always", value: 4 }, walk("moss"))],
    },
    "a temperature on a position": {
      rules: [rule(colderThan(36.5, { at: { q: 0, r: 0 } }), walk("moss"))],
    },
    "a temperature on a tile's number": {
      rules: [rule(colderThan(36.5, { tile: 3 }), walk("moss"))],
    },
    "an item stock on a position": {
      rules: [
        rule(stockBelow("stick", 3, { at: { q: 0, r: 0 } }), walk("moss")),
      ],
    },
    "an item by its index": {
      rules: [rule(stockBelow(0, 3), walk("moss"))],
    },
    "an item as a tile's label": {
      rules: [rule(stockBelow("(1, 1)", 3), walk("moss"))],
    },
    "an item that is no identifier": {
      rules: [rule(stockBelow("tile", 3), walk("moss"))],
    },
    "an item of a verb by its index": {
      rules: [rule(ALWAYS, make("craft", 0))],
    },
    "an item of a verb as a tile's label": {
      rules: [rule(ALWAYS, make("tend", "(1, 1)"))],
    },
    "an item of a verb that is no identifier": {
      rules: [rule(ALWAYS, make("tend", "tile"))],
    },
    "a verb with an item on a position": {
      rules: [rule(ALWAYS, make("craft", "bandage", { at: { q: 0, r: 0 } }))],
    },
    "a number on an action": actionId,
  };
  for (const [label, program] of Object.entries(held)) {
    assert.ok(
      naming(structuredClone(program)).length > 0,
      `${label} goes unseen`,
    );
  }
});
