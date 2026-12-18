// The condition „Mam co najmniej” (D-376, D-121, D-290, D-423): it holds from the number of pieces
// of an item of the backpack up, unlike the conditions that take a number and hold below it. Every
// number below is written out by hand from the decisions named at each test.
import assert from "node:assert/strict";
import { test } from "node:test";
import { newGear } from "../../dist/browser/sim/character.js";
import { CONDITIONS } from "../../dist/browser/sim/data/conditions.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  createCharacter,
  newGame,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { conditionHolds } from "../../dist/browser/sim/program.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { discover } from "../../dist/browser/sim/understanding.js";
import { programFromRules, programRules } from "./program-fixture.mjs";
import { withEdgeSolved } from "./understanding-fixture.mjs";

const mapId = "forest";
const REAL_MS = 1760000000000;
const SENT = { mapId, characterId: 1 };
const EXPLORE = { kind: "explore" };
const rule = (condition, action) => ({ condition, action });
const itemAtLeast = (item, value) => ({ kind: "itemAtLeast", item, value });
const firstItem = "stick";
const secondItem = "berry";

/** A map run of Las whose backpack holds the given pieces and nothing else. */
function carrying(pieces) {
  const { run } = newMapRun(MAPS[mapId], 3, programFromRules(), {
    mapId,
    characterId: 1,
  });
  const empty = Object.fromEntries(Object.keys(ITEMS).map((id) => [id, 0]));
  return {
    ...run,
    character: { ...run.character, backpack: { ...empty, ...pieces } },
  };
}

const holds = (run, condition) => conditionHolds(run, condition);

/** The program `setProgram` holds after taking `condition` in, on the sending screen and in a run. */
function held(condition) {
  const program = programFromRules(rule(condition, EXPLORE));
  const running = send(
    createCharacter(withEdgeSolved(newGame()), "Ala").state,
    SENT,
    REAL_MS,
  ).state;
  return [newGame(), running].map((state) => {
    const after = setProgram(state, program).state;
    const held =
      after.run === null ? after.programs[0].program : after.run.copy.program;
    return programRules(held)[0].condition;
  });
}

/** The program check refuses `condition` on the sending screen and in a run. */
function refused(condition) {
  const running = send(
    createCharacter(withEdgeSolved(newGame()), "Ala").state,
    SENT,
    REAL_MS,
  ).state;
  for (const state of [newGame(), running]) {
    assert.throws(
      () => setProgram(state, programFromRules(rule(condition, EXPLORE))),
      Error,
      JSON.stringify(condition),
    );
  }
}

const DESCRIPTION_SENTENCE =
  "Spełniony, gdy w plecaku jest co najmniej tyle sztuk przedmiotu, ile podano.";

test("„Mam co najmniej” holds from the number up and not below it", () => {
  // decision: D-376 "The condition on the number of pieces of a thing in the backpack that making asks for, „mam co najmniej N sztuk”, holds while the count it reads is at the number or above it, its range and its step standing in its row of the game's data. It is „Mam co najmniej”, from 1 to 50 pieces in steps of 1, with 1 at first."
  assert.equal(
    holds(carrying({ [firstItem]: 2 }), itemAtLeast(firstItem, 3)),
    false,
  );
  assert.equal(
    holds(carrying({ [firstItem]: 3 }), itemAtLeast(firstItem, 3)),
    true,
  );
  assert.equal(
    holds(carrying({ [firstItem]: 4 }), itemAtLeast(firstItem, 3)),
    true,
  );
  assert.equal(holds(carrying({}), itemAtLeast(firstItem, 1)), false);
  assert.equal(
    holds(carrying({ [firstItem]: 1 }), itemAtLeast(firstItem, 1)),
    true,
  );
});

test("„Mam co najmniej” counts only the named item of the backpack", () => {
  // decision: D-376 "The condition on the number of pieces of a thing in the backpack that making asks for, „mam co najmniej N sztuk”, holds while the count it reads is at the number or above it, its range and its step standing in its row of the game's data. It is „Mam co najmniej”, from 1 to 50 pieces in steps of 1, with 1 at first."
  assert.equal(
    holds(carrying({ [secondItem]: 9 }), itemAtLeast(firstItem, 1)),
    false,
  );
  assert.equal(
    holds(carrying({ [firstItem]: 9 }), itemAtLeast(secondItem, 1)),
    false,
  );
});

test("the check takes 1 to 50 pieces by 1, and refuses 0, 51, a fraction and an item the data lack", () => {
  // decision: D-376 "The program check refuses a number that is no finite number, lies outside the range or off the step"
  // decision: D-376 "It is „Mam co najmniej”, from 1 to 50 pieces in steps of 1, with 1 at first."
  for (const value of [1, 2, 49, 50]) {
    for (const condition of held(itemAtLeast(firstItem, value)))
      assert.deepEqual(condition, itemAtLeast(firstItem, value));
  }
  for (const value of [0, 51, 1.5, 0.5, -1])
    refused(itemAtLeast(firstItem, value));
  for (const item of ["granite", "toString", "", 0, undefined]) {
    refused(itemAtLeast(item, 1));
  }
});

test("„Mam co najmniej” takes every item of the data", () => {
  // decision: D-376 "The condition on the number of pieces of a thing in the backpack that making asks for, „mam co najmniej N sztuk”, holds while the count it reads is at the number or above it, its range and its step standing in its row of the game's data."
  for (const item of Object.keys(ITEMS)) {
    for (const condition of held(itemAtLeast(item, 50)))
      assert.deepEqual(condition, itemAtLeast(item, 50));
  }
});

test("the data row of „Mam co najmniej” takes the place after „Zapas poniżej”, and the conditions after it one place on", () => {
  // decision: D-290 "The pick of a condition sets the conditions in four named groups: Ciało — Temperatura, Sytość, Zdrowie, Energia natury, Puste; Plecak — Zapas, Mam co najmniej; Teren — Tu leży, Zostało mniej niż — ognisko, Z dala od — ognisko; and Inne — Zawsze, Przeciwnik ma poniżej."
  // decision: D-376 "It is „Mam co najmniej”, from 1 to 50 pieces in steps of 1, with 1 at first."
  // decision: D-423 "A new condition „Mam co najmniej” starts with Patyk, beside the number 1, where the character knows Patyk, and else with the first item the character knows, in the order of the game's data."
  // decision: D-121 "The same event brings the condition „Mam co najmniej”."
  const { description, ...row } = CONDITIONS.itemAtLeast;
  assert.equal(description, DESCRIPTION_SENTENCE);
  assert.deepEqual(row, {
    label: "Mam co najmniej",
    group: "backpack",
    target: "item",
    section: "world",
    place: 2,
    revealedBy: { kind: "ingredientCollected" },
    unit: "szt.",
    defaultValue: 1,
    defaultItem: "stick",
    min: 1,
    max: 50,
    step: 1,
  });
  assert.equal(CONDITIONS.itemBelow.place, 1);
  assert.equal(CONDITIONS.hereBelow.place, 3);
  assert.equal(CONDITIONS.campfireLeftBelow.place, 4);
  assert.equal(CONDITIONS.awayFromCampfire.place, 5);
});

test("the first piece of an item a recipe uses, gathered, patrolled or looted, brings „Mam co najmniej”", () => {
  // decision: D-121 "„Wytwórz” comes with the first piece of any item that some recipe uses to enter a character's backpack, by „Zbierz”, by „Obchód” or as the loot of a beaten creature, and loot lost for want of room (D-480) brings nothing. The same event brings the condition „Mam co najmniej”."
  const understanding = {
    trees: [],
    actions: ["explore"],
    conditions: ["always"],
    items: [],
    creatures: [],
  };
  const holding = (pieces) => ({
    body: { temperature: 37, satiety: 100, health: 100 },
    character: {
      backpack: pieces,
      gear: newGear(),
      traits: { carryingCapacity: 15 },
    },
    campfires: [],
    tiles: [],
    practice: {},
    death: undefined,
  });
  const finished = (action) => [
    { kind: "activityFinished", minute: 1, activity: { kind: "rule", action } },
  ];
  const cases = [
    [
      finished({ kind: "gather", resource: "stick" }),
      holding({ stick: 0 }),
      holding({ stick: 1 }),
    ],
    [
      finished({ kind: "patrol", resource: "stone" }),
      holding({ stone: 0 }),
      holding({ stone: 1 }),
    ],
    [
      [
        {
          kind: "looted",
          minute: 1,
          creature: "wolf",
          taken: [{ item: "fiber", count: 1 }],
          lost: [],
        },
      ],
      holding({ fiber: 0 }),
      holding({ fiber: 1 }),
    ],
  ];
  for (const [events, before, after] of cases) {
    const found = discover(understanding, before, after, events);
    assert.ok(found, "the first piece of a recipe's item reveals something");
    assert.ok(found.revealed.conditions.includes("itemAtLeast"));
  }
});

test("a piece no recipe uses brings no „Mam co najmniej”", () => {
  // decision: D-121 "„Wytwórz” comes with the first piece of any item that some recipe uses to enter a character's backpack, by „Zbierz”, by „Obchód” or as the loot of a beaten creature, and loot lost for want of room (D-480) brings nothing. The same event brings the condition „Mam co najmniej”."
  const understanding = {
    trees: [],
    actions: ["explore"],
    conditions: ["always"],
    items: [],
    creatures: [],
  };
  const holding = (pieces) => ({
    body: { temperature: 37, satiety: 100, health: 100 },
    character: {
      backpack: pieces,
      gear: newGear(),
      traits: { carryingCapacity: 15 },
    },
    campfires: [],
    tiles: [],
    practice: {},
    death: undefined,
  });
  const gathered = [
    {
      kind: "activityFinished",
      minute: 1,
      activity: {
        kind: "rule",
        action: { kind: "gather", resource: "mushroom" },
      },
    },
  ];
  const found = discover(
    understanding,
    holding({ mushroom: 0 }),
    holding({ mushroom: 1 }),
    gathered,
  );
  assert.ok(
    found === null || !found.revealed.conditions.includes("itemAtLeast"),
  );
});
