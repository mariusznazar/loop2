// The direction „co najmniej” of the condition „Zapas” (D-376, D-121, D-290, D-423): it holds from
// the number of pieces of an item of the backpack up. Every number below is written out by hand from
// the decisions named at each test.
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
import {
  completeUnderstanding,
  withEdgeSolved,
} from "./understanding-fixture.mjs";

const mapId = "forest";
const REAL_MS = 1760000000000;
const SENT = { mapId, characterId: 1 };
const EXPLORE = { kind: "explore" };
const rule = (condition, action) => ({ condition, action });
const stockFrom = (item, value) => ({
  kind: "itemBelow",
  item,
  value,
  opposite: true,
});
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
  "Porównuje liczbę sztuk przedmiotu w plecaku z liczbą.";

test("„Zapas co najmniej” holds from the number up and not below it", () => {
  // decision: D-376 "A condition that takes a number accepts it from a minimum to a maximum, both included, on a step counted from the minimum, and holds while the value it reads is below the number and not at it: „Temperatura” from 30.0 to 37.0 °C in steps of 0.1, with 36.5 at first; „Sytość” from 0 to 100 %, with 50; „Zapas” and „Tu leży” from 0 to 50 pieces, with 8 and 1; „Czas palenia ogniska” from 0 to 120 minutes, with 20; „Energia natury” from 0 to 100 points, with 30; „Wolne miejsca w plecaku” from 0 to 50 places, with 1; each of these but the first in steps of 1; holding below is the direction „poniżej”, „mniej niż” at „Tu leży”, and in „co najmniej” each condition with a number holds from the number up, with the same range, step and first number."
  assert.equal(
    holds(carrying({ [firstItem]: 2 }), stockFrom(firstItem, 3)),
    false,
  );
  assert.equal(
    holds(carrying({ [firstItem]: 3 }), stockFrom(firstItem, 3)),
    true,
  );
  assert.equal(
    holds(carrying({ [firstItem]: 4 }), stockFrom(firstItem, 3)),
    true,
  );
  assert.equal(holds(carrying({}), stockFrom(firstItem, 0)), true);
  assert.equal(holds(carrying({}), stockFrom(firstItem, 1)), false);
  assert.equal(
    holds(carrying({ [firstItem]: 1 }), stockFrom(firstItem, 1)),
    true,
  );
});

test("„Zapas co najmniej” counts only the named item of the backpack", () => {
  // decision: D-376 "A condition that takes a number accepts it from a minimum to a maximum, both included, on a step counted from the minimum, and holds while the value it reads is below the number and not at it: „Temperatura” from 30.0 to 37.0 °C in steps of 0.1, with 36.5 at first; „Sytość” from 0 to 100 %, with 50; „Zapas” and „Tu leży” from 0 to 50 pieces, with 8 and 1; „Czas palenia ogniska” from 0 to 120 minutes, with 20; „Energia natury” from 0 to 100 points, with 30; „Wolne miejsca w plecaku” from 0 to 50 places, with 1; each of these but the first in steps of 1; holding below is the direction „poniżej”, „mniej niż” at „Tu leży”, and in „co najmniej” each condition with a number holds from the number up, with the same range, step and first number."
  assert.equal(
    holds(carrying({ [secondItem]: 9 }), stockFrom(firstItem, 1)),
    false,
  );
  assert.equal(
    holds(carrying({ [firstItem]: 9 }), stockFrom(secondItem, 1)),
    false,
  );
});

test("the check takes 0 to 50 pieces by 1, and refuses 51, a fraction, a negative number and an item the data lack", () => {
  // decision: D-376 "The program check refuses a number that is no finite number, lies outside the range or off the step"
  // decision: D-376 "A condition that takes a number accepts it from a minimum to a maximum, both included, on a step counted from the minimum, and holds while the value it reads is below the number and not at it: „Temperatura” from 30.0 to 37.0 °C in steps of 0.1, with 36.5 at first; „Sytość” from 0 to 100 %, with 50; „Zapas” and „Tu leży” from 0 to 50 pieces, with 8 and 1"
  for (const value of [0, 1, 2, 49, 50]) {
    for (const condition of held(stockFrom(firstItem, value)))
      assert.deepEqual(condition, stockFrom(firstItem, value));
  }
  for (const value of [51, 1.5, 0.5, -1]) refused(stockFrom(firstItem, value));
  for (const item of ["granite", "toString", "", 0, undefined]) {
    refused(stockFrom(item, 1));
  }
});

test("„Zapas co najmniej” takes every item of the data", () => {
  // decision: D-376 "A condition that takes a number accepts it from a minimum to a maximum, both included, on a step counted from the minimum, and holds while the value it reads is below the number and not at it: „Temperatura” from 30.0 to 37.0 °C in steps of 0.1, with 36.5 at first; „Sytość” from 0 to 100 %, with 50; „Zapas” and „Tu leży” from 0 to 50 pieces, with 8 and 1; „Czas palenia ogniska” from 0 to 120 minutes, with 20; „Energia natury” from 0 to 100 points, with 30; „Wolne miejsca w plecaku” from 0 to 50 places, with 1; each of these but the first in steps of 1; holding below is the direction „poniżej”, „mniej niż” at „Tu leży”, and in „co najmniej” each condition with a number holds from the number up, with the same range, step and first number."
  for (const item of Object.keys(ITEMS)) {
    for (const condition of held(stockFrom(item, 50)))
      assert.deepEqual(condition, stockFrom(item, 50));
  }
});

test("the data row of „Zapas”, one for both directions, takes the first place of „Plecak”, and the conditions after it one place on", () => {
  // decision: D-290 "The pick of a condition sets the conditions in four named groups: Ciało — Temperatura, Sytość, Zdrowie, Energia natury, Miejsce wyposażenia; Plecak — Zapas, Wolne miejsca w plecaku; Teren — Tu leży, Czas palenia ogniska, Ognisko tutaj; and Inne — Zawsze, Zdrowie przeciwnika."
  // decision: D-376 "A condition that takes a number accepts it from a minimum to a maximum, both included, on a step counted from the minimum, and holds while the value it reads is below the number and not at it: „Temperatura” from 30.0 to 37.0 °C in steps of 0.1, with 36.5 at first; „Sytość” from 0 to 100 %, with 50; „Zapas” and „Tu leży” from 0 to 50 pieces, with 8 and 1"
  // decision: D-423 "„Zapas” is one condition with the directions „poniżej” and „co najmniej”, known from the first finished exploration (D-121), and it starts with the number 8 in both."
  // decision: D-423 "A new condition „Zapas” starts with the item the game's data names as its default, Patyk, beside its default number 8, where the character knows that item."
  // What the condition suggests, `suggests`, is pinned in data.test.mjs with that of every condition.
  const { description, suggests, ...row } = CONDITIONS.itemBelow;
  assert.equal(description, DESCRIPTION_SENTENCE);
  assert.ok(suggests, "both directions stand in the one row");
  assert.deepEqual(row, {
    label: "Zapas",
    directions: { plain: "poniżej", opposite: "co najmniej", first: "plain" },
    group: "backpack",
    target: "item",
    place: 1,
    revealedBy: { kind: "explored" },
    unit: "szt.",
    defaultValue: 8,
    defaultItem: "stick",
    min: 0,
    max: 50,
    step: 1,
  });
  assert.equal(CONDITIONS.backpackRoomBelow.place, 2);
  assert.equal(CONDITIONS.hereBelow.place, 3);
  assert.equal(CONDITIONS.campfireLeftBelow.place, 4);
  assert.equal(CONDITIONS.awayFromCampfire.place, 5);
});

test("the first piece of an item a recipe uses, gathered, patrolled or looted, brings „Wytwórz” with no condition", () => {
  // decision: D-121 "„Wytwórz” comes with the first piece of any item that some recipe uses to enter a character's backpack, by „Zbierz”, by „Obchód” or as the loot of a beaten creature, and loot lost for want of room (D-480) brings nothing."
  const understanding = completeUnderstanding({
    actions: ["explore"],
    conditions: ["always"],
  });
  const holding = (pieces) => ({
    body: { temperature: 37, satiety: 100, health: 100 },
    character: {
      backpack: pieces,
      gear: newGear(),
      traits: { carryingCapacity: 15 },
      skills: {},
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
    assert.ok(found.revealed.actions.includes("craft"));
    assert.deepEqual(found.revealed.conditions, []);
  }
});

test("a piece no recipe uses brings no „Wytwórz” and no condition", () => {
  // decision: D-121 "„Wytwórz” comes with the first piece of any item that some recipe uses to enter a character's backpack, by „Zbierz”, by „Obchód” or as the loot of a beaten creature, and loot lost for want of room (D-480) brings nothing."
  const understanding = completeUnderstanding({
    actions: ["explore"],
    conditions: ["always"],
  });
  const holding = (pieces) => ({
    body: { temperature: 37, satiety: 100, health: 100 },
    character: {
      backpack: pieces,
      gear: newGear(),
      traits: { carryingCapacity: 15 },
      skills: {},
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
  assert.ok(found === null || !found.revealed.actions.includes("craft"));
  assert.deepEqual(found?.revealed.conditions ?? [], []);
});
