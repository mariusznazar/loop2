// A condition of several: a list with one connective, whose parts are conditions of the closed list or
// further lists (D-491). Here stand the program check of such a condition, whether it holds and
// whether it lies in the repertoire (D-126, D-127). Every input is frozen, so a function that wrote
// into a value passed to it would throw. The depths of the lists are written out: 100 and 101.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  joinedConditionHolds,
  conditionHolds,
} from "../../dist/browser/sim/program.js";
import {
  checkJoinedCondition,
  ProgramCheckError,
} from "../../dist/browser/sim/program-check.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import {
  joinedConditionInRepertoire,
  repertoireOf,
  undiscoveredConditionPart,
} from "../../dist/browser/sim/understanding.js";
import { programFromRules } from "./program-fixture.mjs";

const ALWAYS = { kind: "always" };
const itemBelow = (item, value) => ({ kind: "itemBelow", item, value });
const itemAtLeast = (item, value) => ({ kind: "itemAtLeast", item, value });
const hereBelow = (resource, value) => ({
  kind: "hereBelow",
  resource,
  value,
});
const temperatureBelow = (value) => ({ kind: "temperatureBelow", value });
const satietyBelow = (value) => ({ kind: "satietyBelow", value });
const natureEnergyBelow = (value) => ({ kind: "natureEnergyBelow", value });
const all = (...parts) => ({ connective: "all", parts });
const any = (...parts) => ({ connective: "any", parts });

function frozen(value) {
  if (typeof value === "object" && value !== null) {
    Object.values(value).forEach(frozen);
    Object.freeze(value);
  }
  return value;
}

/** `depth` lists, one within another, the innermost holding one condition. */
function nested(depth) {
  let list = any(ALWAYS);
  for (let level = 1; level < depth; level += 1) list = all(list);
  return list;
}

const checked = (value, run = null) => checkJoinedCondition(frozen(value), run);

const forest = { mapId: "forest", characterId: 1 };
const lasRun = () => newMapRun(MAPS.forest, 3, programFromRules(), forest).run;

test("a condition of the closed list and a list with brackets come back as they are", () => {
  // decision: D-491 "A condition of several is a list with one connective, „wszystkie” for AND or „którykolwiek” for OR, each part of which is a condition of the closed list or another such list."
  // decision: D-491 "A list within a list is a bracket, to any depth, and AND and OR do not mix at one level."
  const accepted = {
    "one condition": itemAtLeast("stick", 5),
    "two parts": all(itemAtLeast("stick", 5), temperatureBelow(36.5)),
    "a bracket in a list": any(
      all(itemBelow("berry", 2), hereBelow("moss", 1)),
      satietyBelow(40),
    ),
    "a bracket of the same connective": all(ALWAYS, all(ALWAYS, ALWAYS)),
    "a bracket of one part": all(ALWAYS, any(satietyBelow(40))),
    "one part that is a list": any(all(ALWAYS, satietyBelow(40))),
    "one part that is a list of one part": all(any(ALWAYS)),
    "a repeated condition": any(satietyBelow(40), satietyBelow(40)),
    "conditions that cannot hold together": all(
      itemBelow("stick", 3),
      itemAtLeast("stick", 3),
    ),
  };
  for (const [name, condition] of Object.entries(accepted))
    assert.deepEqual(
      checked(structuredClone(condition)),
      structuredClone(condition),
      name,
    );
});

test("the check gives a list its two keys in one order, at every level", () => {
  const given = {
    parts: [ALWAYS, { parts: [ALWAYS], connective: "any" }],
    connective: "all",
  };

  assert.equal(
    JSON.stringify(checked(given)),
    '{"connective":"all","parts":[{"kind":"always"},{"connective":"any","parts":[{"kind":"always"}]}]}',
  );
});

test("the check refuses what is no condition of the closed list and no list of them", () => {
  // decision: D-491 "A condition of several is a list with one connective, „wszystkie” for AND or „którykolwiek” for OR, each part of which is a condition of the closed list or another such list."
  // decision: D-491 "Conditions are chosen from a closed list, never written as expressions."
  const holed = [ALWAYS];
  holed[2] = ALWAYS;
  const refused = {
    nothing: null,
    "no value": undefined,
    "a text": "zawsze",
    "an empty object": {},
    "a list of conditions with no connective of its own": [ALWAYS, ALWAYS],
    "an empty list": all(),
    "an empty bracket": all(ALWAYS, any()),
    "one condition of the closed list in a list at the top": all(ALWAYS),
    "a connective outside the data": {
      connective: "xor",
      parts: [ALWAYS, ALWAYS],
    },
    "a connective of an object's own": {
      connective: "toString",
      parts: [ALWAYS, ALWAYS],
    },
    "no connective": { parts: [ALWAYS, ALWAYS] },
    "a bracket with a connective outside the data": all(ALWAYS, {
      connective: "i",
      parts: [ALWAYS],
    }),
    "no parts": { connective: "all" },
    "parts that are no list": { connective: "all", parts: ALWAYS },
    "parts with a hole": { connective: "all", parts: holed },
    "a part that is nothing": all(ALWAYS, null),
    "a kind the data do not list, nested": all(ALWAYS, any({ kind: "never" })),
    "a connective as a kind": { kind: "all", parts: [ALWAYS, ALWAYS] },
    "an item the data lack, nested": all(
      ALWAYS,
      any(itemBelow("gold", 1), ALWAYS),
    ),
    "a number off its step, nested": all(ALWAYS, any(satietyBelow(40.5))),
  };
  for (const [name, value] of Object.entries(refused))
    assert.throws(() => checked(value), ProgramCheckError, name);
});

test("the check takes a resource of the run's map alone, in a bracket as well", () => {
  const condition = all(ALWAYS, any(hereBelow("mushroom", 1)));

  assert.deepEqual(checked(structuredClone(condition)), condition);
  assert.throws(
    () => checked(structuredClone(condition), lasRun()),
    ProgramCheckError,
  );
});

test("lists 100 deep are taken and lists 101 deep are refused", () => {
  // decision: D-491 "A condition nested so deep that the game does not read it is refused by the program check, as any faulty program is, and the editor makes no such condition."
  assert.deepEqual(checked(nested(100)), nested(100));
  assert.throws(() => checked(nested(101)), ProgramCheckError);
  // The depth is that of the deepest branch, wherever it stands.
  assert.throws(() => checked(any(ALWAYS, nested(100))), ProgramCheckError);
});

test("many brackets side by side are no deeper than one", () => {
  const brackets = Array.from({ length: 150 }, () => any(ALWAYS));

  assert.deepEqual(checked(all(...brackets)), all(...brackets));
});

test("lists far deeper than the bound, and a list holding itself, are refused as any faulty program", () => {
  // decision: D-491 "A condition nested so deep that the game does not read it is refused by the program check, as any faulty program is, and the editor makes no such condition."
  // Built level by level and never frozen: freezing it would itself go as deep.
  assert.throws(
    () => checkJoinedCondition(nested(200000), null),
    ProgramCheckError,
  );
  const itself = all(ALWAYS);
  itself.parts.push(itself);
  assert.throws(() => checkJoinedCondition(itself, null), ProgramCheckError);
});

/** A run of Las with 5 sticks and 2 berries, no moss, a body at 36 °C and 80 % of satiety. */
function stockedRun() {
  const run = lasRun();
  const empty = Object.fromEntries(
    Object.keys(run.character.backpack).map((id) => [id, 0]),
  );
  return frozen({
    ...run,
    body: { temperature: 36, satiety: 80, health: 100 },
    character: {
      ...run.character,
      backpack: { ...empty, stick: 5, berry: 2 },
    },
  });
}

const YES = itemAtLeast("stick", 5);
const NO = itemAtLeast("moss", 1);

test("a list „wszystkie” holds where every part holds, „którykolwiek” where some part does", () => {
  // decision: D-491 "A condition of several is a list with one connective, „wszystkie” for AND or „którykolwiek” for OR, each part of which is a condition of the closed list or another such list."
  // decision: D-491 "A list within a list is a bracket, to any depth, and AND and OR do not mix at one level."
  const cases = {
    "all of two that hold": [all(YES, YES), true],
    "all with one that does not": [all(YES, NO), false],
    "all with the first that does not": [all(NO, YES), false],
    "any with one that holds": [any(NO, YES), true],
    "any of two that do not": [any(NO, NO), false],
    // With the first part false and the third true, the two ways of bracketing differ.
    "(A and B) or C": [any(all(NO, YES), YES), true],
    "A and (B or C)": [all(NO, any(YES, YES)), false],
    "a bracket three deep": [all(YES, any(NO, all(YES, any(NO, YES)))), true],
    "a bracket of one part that holds": [all(YES, any(YES)), true],
    "a bracket of one part that does not": [all(YES, any(NO)), false],
    "a condition of the closed list holding": [YES, true],
    "a condition of the closed list not holding": [NO, false],
  };
  const run = stockedRun();
  for (const [name, [condition, holds]] of Object.entries(cases))
    assert.equal(joinedConditionHolds(run, frozen(condition)), holds, name);
});

test("each part of a list reads the health of the side that picks and of its opponent", () => {
  const run = stockedRun();
  const condition = frozen(
    all(
      { kind: "healthBelow", value: 50 },
      any({ kind: "opponentHealthBelow", value: 10 }),
    ),
  );

  // Preconditions: without a context the body's health is full and there is no opponent.
  assert.equal(conditionHolds(run, condition.parts[0]), false);
  assert.equal(
    joinedConditionHolds(run, condition, { health: 40, opponentHealth: 5 }),
    true,
  );
  assert.equal(
    joinedConditionHolds(run, condition, { health: 40, opponentHealth: 15 }),
    false,
  );
});

/** What knows „Zawsze”, the temperature, the stock and the pieces, and of the items „patyk” alone. */
const repertoire = () =>
  frozen(
    repertoireOf(
      {
        actions: [],
        conditions: [
          "always",
          "temperatureBelow",
          "hereBelow",
          "itemBelow",
          "itemAtLeast",
        ],
        items: ["stick"],
        creatures: [],
        trees: [],
      },
      [],
    ),
  );

test("a condition of several lies in the repertoire where every part of it does", () => {
  const condition = frozen(
    all(
      ALWAYS,
      any(itemBelow("stick", 3), all(hereBelow("stick", 1))),
      temperatureBelow(36),
    ),
  );

  assert.equal(joinedConditionInRepertoire(repertoire(), condition), true);
  assert.equal(undiscoveredConditionPart(repertoire(), condition), null);
});

test("one part outside the repertoire puts the whole condition outside it, also under „którykolwiek”", () => {
  // decision: D-126 "A program rule of which any part of the condition, or the target of that part, lies outside the character's repertoire is passed over whole, as one whose condition lies outside it."
  // decision: D-127 "A rule group of which any part of the condition, or the target of that part, lies outside the character's repertoire is passed over with every program rule it holds, as one whose condition lies outside it."
  const outside = {
    "a kind not held": [
      any(ALWAYS, natureEnergyBelow(30)),
      "Energia natury poniżej",
    ],
    "an item not held": [any(ALWAYS, itemBelow("berry", 1)), "jagoda"],
    "an item not held of „Mam co najmniej”": [
      all(ALWAYS, any(ALWAYS, itemAtLeast("moss", 1))),
      "mech",
    ],
    "a resource not held": [any(ALWAYS, hereBelow("berry", 1)), "jagoda"],
    "a kind and its target not held": [
      any(ALWAYS, { kind: "campfireLeftBelow", value: 1 }),
      "Zostało mniej niż — ognisko",
    ],
    "a condition of the closed list": [satietyBelow(40), "Sytość poniżej"],
  };
  for (const [name, [condition, part]] of Object.entries(outside)) {
    frozen(condition);
    assert.equal(
      joinedConditionInRepertoire(repertoire(), condition),
      false,
      name,
    );
    assert.equal(
      undiscoveredConditionPart(repertoire(), condition),
      part,
      name,
    );
  }
});

test("the part named is the first outside the repertoire as the row reads, into brackets", () => {
  const condition = frozen(
    all(
      ALWAYS,
      any(itemBelow("stick", 1), all(itemBelow("moss", 1))),
      satietyBelow(40),
      itemBelow("berry", 1),
    ),
  );

  assert.equal(undiscoveredConditionPart(repertoire(), condition), "mech");
});

// Breaks: a condition whose kind is not held named by its target, as a held kind with a target not
// held is, so that „Zapas poniżej 8 szt. · Patyk” of an undiscovered kind reads „patyk”.
test("a kind with a target that is not held is named by its kind, whether its target is held or not", () => {
  const knowing = frozen(
    repertoireOf(
      {
        actions: [],
        conditions: ["always"],
        items: ["stick"],
        creatures: [],
        trees: [],
      },
      [],
    ),
  );
  const outside = {
    "„Zapas poniżej” of an item held": [itemBelow("stick", 8), "Zapas poniżej"],
    "„Zapas poniżej” of an item not held": [
      itemBelow("berry", 1),
      "Zapas poniżej",
    ],
    "„Mam co najmniej” of an item held": [
      itemAtLeast("stick", 5),
      "Mam co najmniej",
    ],
    "„Mam co najmniej” of an item not held": [
      itemAtLeast("berry", 1),
      "Mam co najmniej",
    ],
    "„Tu leży mniej niż” of a resource not held": [
      hereBelow("berry", 1),
      "Tu leży mniej niż",
    ],
  };
  for (const [name, [part, named]] of Object.entries(outside))
    assert.equal(
      undiscoveredConditionPart(knowing, frozen(any(ALWAYS, part))),
      named,
      name,
    );
});
