// The condition „Wolne miejsca w plecaku” (D-376, D-64, D-121): how many more pieces the backpack
// takes, in both directions, what the program check refuses of it and the minute that brings it.
// Every number below is written out by hand: a new character carries 15 pieces, and the hide carrier
// worn on „Plecy” adds 5.
import assert from "node:assert/strict";
import { test } from "node:test";
import { BALANCE } from "../../dist/browser/sim/data/balance.js";
import { CONDITIONS } from "../../dist/browser/sim/data/conditions.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  advanceMinutes,
  createCharacter,
  newGame,
  send,
} from "../../dist/browser/sim/game.js";
import { sameHex } from "../../dist/browser/sim/hex.js";
import { conditionHolds } from "../../dist/browser/sim/program.js";
import {
  checkJoinedCondition,
  ProgramCheckError,
} from "../../dist/browser/sim/program-check.js";
import { nextRandom } from "../../dist/browser/sim/random.js";
import { conditionAlternatives } from "../../dist/browser/sim/rule-conditions.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { programFromRules } from "./program-fixture.mjs";
import { fullUnderstanding, withEdgeSolved } from "./understanding-fixture.mjs";

const mapId = "forest";

const below = (value) => ({ kind: "backpackRoomBelow", value });
const atLeast = (value) => ({ ...below(value), opposite: true });

/** A map run of Las whose backpack holds `sticks` sticks alone, with `back` worn on „Plecy”. */
function carrying(sticks, back = null) {
  const { run } = newMapRun(MAPS[mapId], 3, programFromRules(), {
    mapId,
    characterId: 1,
  });
  const empty = Object.fromEntries(Object.keys(ITEMS).map((id) => [id, 0]));
  return {
    ...run,
    character: {
      ...run.character,
      backpack: { ...empty, stick: sticks },
      gear: { ...run.character.gear, back },
    },
  };
}

/** [„poniżej `value`”, „co najmniej `value`”] as each holds in `run`. */
const bothAt = (run, value) => [
  conditionHolds(run, below(value)),
  conditionHolds(run, atLeast(value)),
];

test("„Wolne miejsca w plecaku” compares the pieces the backpack still takes with the number, below it and from it up", () => {
  // decision: D-376 "„Wolne miejsca w plecaku” reads how many more pieces the backpack takes under its cap, which what the character wears on the back raises (D-64), and never reads below 0."
  const run = carrying(12);
  assert.deepEqual(bothAt(run, 4), [true, false], "3 places, below 4");
  assert.deepEqual(bothAt(run, 3), [false, true], "3 places, at 3");
  assert.deepEqual(bothAt(run, 2), [false, true], "3 places, above 2");
});

test("the hide carrier worn on „Plecy” adds its places to the free ones", () => {
  // decision: D-376 "„Wolne miejsca w plecaku” reads how many more pieces the backpack takes under its cap, which what the character wears on the back raises (D-64), and never reads below 0."
  const run = carrying(12, "hideCarrier");
  assert.deepEqual(bothAt(run, 9), [true, false]);
  assert.deepEqual(bothAt(run, 8), [false, true]);
});

test("a backpack over its height has 0 free places, and „poniżej 1” is how a full one is written", () => {
  // decision: D-376 "A full backpack is written as „Wolne miejsca w plecaku poniżej 1”, and no condition asks for a full backpack alone."
  for (const sticks of [15, 18]) {
    const run = carrying(sticks);
    assert.deepEqual(bothAt(run, 1), [true, false], `${sticks} sticks`);
    assert.deepEqual(bothAt(run, 0), [false, true], `${sticks} sticks`);
  }
  assert.deepEqual(bothAt(carrying(14), 1), [false, true], "one place left");
});

test("the row of „Wolne miejsca w plecaku” stands in „Plecak” right after „Zapas”, with no target and no unit", () => {
  // decision: D-121 "The first beaten attack of a wolf (D-128) brings the hide carrier too, and the first game minute in which a character's backpack is full brings „Wyrzuć” and the condition „Wolne miejsca w plecaku”."
  assert.deepEqual(CONDITIONS.backpackRoomBelow, {
    label: "Wolne miejsca w plecaku",
    directions: { plain: "poniżej", opposite: "co najmniej", first: "plain" },
    suggests: {
      plain: { opens: [{ group: "gather" }] },
      opposite: { opens: [{ group: "gather" }] },
    },
    group: "backpack",
    target: "none",
    description:
      "Porównuje liczbę wolnych miejsc w plecaku z liczbą, a poniżej 1 znaczy, że plecak jest pełny.",
    place: 2,
    revealedBy: { kind: "backpackFull" },
    defaultValue: 1,
    min: 0,
    max: 50,
    step: 1,
  });
  const backpack = Object.keys(CONDITIONS)
    .filter((kind) => CONDITIONS[kind].group === "backpack")
    .sort((one, other) => CONDITIONS[one].place - CONDITIONS[other].place);
  assert.deepEqual(backpack.slice(0, 2), ["itemBelow", "backpackRoomBelow"]);
});

test("the program check takes „Wolne miejsca w plecaku” from 0 to 50 in both directions", () => {
  for (const value of [0, 1, 50])
    for (const condition of [below(value), atLeast(value)])
      assert.deepEqual(checkJoinedCondition(condition, null), condition);
});

test("the program check refuses a number of free places outside 0 to 50 or off a whole step, and another direction", () => {
  // decision: D-376 "The program check refuses a number that is no finite number, lies outside the range or off the step"
  const refused = [
    ...[-1, 51, 1.5, "1", NaN, Infinity, undefined].map(below),
    atLeast(51),
    { ...below(1), opposite: false },
  ];
  for (const condition of refused)
    assert.throws(
      () => checkJoinedCondition(condition, null),
      ProgramCheckError,
      String(condition.value),
    );
});

test("no value of free places fulfils „poniżej 0”, and one does „poniżej 1”", () => {
  const always = { kind: "always" };
  assert.deepEqual(conditionAlternatives(always, below(0)), []);
  assert.equal(conditionAlternatives(always, below(1)).length, 1);
});

/** A state of the generator whose next draw is a hit of a gathering. */
function hittingGather() {
  for (let state = 1; ; state += 1)
    if (nextRandom(state).value < BALANCE.gatherChance) return state;
}

/**
 * A sent game that knows everything but „Wyrzuć” and „Wolne miejsca w plecaku”, whose backpack
 * holds `sticks` sticks before one more is gathered in the next minute.
 */
function gatheringWith(sticks) {
  const created = createCharacter(withEdgeSolved(newGame()), "Ala").state;
  const sent = send(created, { mapId, characterId: 1 }, 1760000000000).state;
  const known = fullUnderstanding();
  const understanding = {
    ...known,
    actions: known.actions.filter((id) => id !== "drop"),
    conditions: known.conditions.filter((id) => id !== "backpackRoomBelow"),
  };
  const { run } = sent;
  return {
    ...sent,
    understanding,
    run: {
      ...run,
      character: {
        ...run.character,
        backpack: { ...run.character.backpack, stick: sticks },
      },
      tiles: run.tiles.map((tile) =>
        sameHex(tile.at, run.character.at)
          ? { ...tile, revealed: true, stock: { stick: 5 } }
          : tile,
      ),
      gatherRandom: hittingGather(),
      body: { temperature: 37, satiety: 100, health: 100 },
      current: {
        activity: {
          kind: "rule",
          ruleId: 1,
          action: { kind: "gather", resource: "stick" },
        },
        startMinute: run.minute,
        endMinute: run.minute + 1,
        stepTo: null,
      },
    },
  };
}

const discovered = (events) =>
  events
    .filter((event) => event.kind === "discovered")
    .map(({ actions, conditions }) => ({ actions, conditions }));

test("the first full backpack brings „Wolne miejsca w plecaku” with „Wyrzuć”, and one below its height brings neither", () => {
  // decision: D-121 "The first beaten attack of a wolf (D-128) brings the hide carrier too, and the first game minute in which a character's backpack is full brings „Wyrzuć” and the condition „Wolne miejsca w plecaku”."
  const full = advanceMinutes(gatheringWith(14), 1);
  assert.equal(full.state.run.character.backpack.stick, 15, "precondition");
  assert.deepEqual(discovered(full.events), [
    { actions: ["drop"], conditions: ["backpackRoomBelow"] },
  ]);
  assert.ok(full.state.understanding.conditions.includes("backpackRoomBelow"));

  const room = advanceMinutes(gatheringWith(13), 1);
  assert.equal(room.state.run.character.backpack.stick, 14, "precondition");
  assert.deepEqual(discovered(room.events), []);
});
