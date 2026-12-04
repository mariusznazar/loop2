// Expectations: D-387, D-374 and D-379 in foundations/decisions.md.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { newMapRun, pickActivity } from "../../dist/browser/sim/run.js";
import { programFromRules } from "./program-fixture.mjs";

const ids = { mapId: "forest", characterId: 1 };
const forest = MAPS.forest;
const EAT = { kind: "eat", item: "berry" };
const LIGHT_ITEM = { kind: "lightItem", item: "stick" };
const program = (action) =>
  programFromRules({ condition: { kind: "always" }, action });
const ranks = (skill, purchased, practice = 1000) => ({
  [skill]: { practice, ranks: purchased },
});

/**
 * The game minutes an action takes when it starts in a map run at minute 0, the character holding
 * the given pieces and having the given skills. The run must choose that action, or the test stops.
 */
function startedMinutes(action, { backpack = {}, skills = {} } = {}) {
  const { run } = newMapRun(
    forest,
    1,
    programFromRules(),
    ids,
    undefined,
    skills,
  );
  const holding = {
    ...run,
    tiles: run.tiles.map((tile) => ({ ...tile, revealed: true })),
    character: {
      ...run.character,
      backpack: { ...run.character.backpack, ...backpack },
    },
  };
  const { run: started } = pickActivity(holding, program(action));
  assert.equal(started.current.activity.kind, "rule");
  assert.deepEqual(started.current.activity.action, action);
  return started.current.endMinute - started.current.startMinute;
}

test("eating a berry lasts 5 game minutes, the minutes of the berry's row", () => {
  // decision: D-387 "Making a campfire lasts 20 game minutes and uses 6 sticks; lighting it lasts 5 game minutes, uses 2 sticks (besides the nature energy of D-63) and gives it 60 minutes of burning; feeding it with a stick lasts 5 game minutes, uses the stick and adds 20 minutes of burning; a burning campfire warms the character on its tile by 0.5 °C a game minute; lighting a stick lasts 5 game minutes and uses the stick, which burns 3 minutes and warms the character on its tile by 0.15 °C a game minute; eating a berry lasts 5 game minutes, uses the berry and gives 25 satiety"
  assert.equal(ITEMS.berry.food.minutes, 5);
  assert.equal(startedMinutes(EAT, { backpack: { berry: 1 } }), 5);
});

test("eating lasts the minutes its food's row holds, so a changed row changes the eating", () => {
  // decision: D-387 "Making a campfire lasts 20 game minutes and uses 6 sticks; lighting it lasts 5 game minutes, uses 2 sticks (besides the nature energy of D-63) and gives it 60 minutes of burning; feeding it with a stick lasts 5 game minutes, uses the stick and adds 20 minutes of burning; a burning campfire warms the character on its tile by 0.5 °C a game minute; lighting a stick lasts 5 game minutes and uses the stick, which burns 3 minutes and warms the character on its tile by 0.15 °C a game minute; eating a berry lasts 5 game minutes, uses the berry and gives 25 satiety"
  const row = ITEMS.berry.food;
  const kept = row.minutes;
  row.minutes = 9;
  try {
    assert.equal(startedMinutes(EAT, { backpack: { berry: 1 } }), 9);
  } finally {
    row.minutes = kept;
  }
  assert.equal(startedMinutes(EAT, { backpack: { berry: 1 } }), 5);
});

test("„Szybki posiłek” shortens eating by one minute a rank: 5 minutes give 4, 3 and 2", () => {
  // decision: D-379 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order: „Wprawne oko” +5 percentage points of the chance of a gathering, prices 1, 1, 1; „Pełna garść” 2 pieces in place of 1 from a successful gathering, price 3; „Obchód” 40 minutes and 12 pieces, price 3; „Oszczędne dorzucanie” +5 minutes of burning from a piece fed to a campfire, prices 1, 1, 2; „Zgrabna konstrukcja” −5 minutes of making a campfire, prices 1, 2, 2; „Szybka ręka” −1 minute of „Zapal — ognisko” and of every „Zapal — {rzecz}”, prices 1, 1, 1; „Czysty płomień”, price 3; „Wprawny krok” −3 minutes of exploring, prices 1, 1, 1; „Długi krok” −2 minutes of each step between tiles, prices 1, 1, 2; „Zwiad”, price 3; „Mocniejszy cios” +2 damage of a blow with any weapon, prices 1, 1, 1, 1; „Cięższy kop” +1 damage of a kick, prices 1, 1; „Zwinny odskok” 1 more taken from a blow by a dodge, prices 1, 1; „Szybki posiłek” −1 minute of „Zjedz” with every food, prices 1, 1, 1"
  for (const [rank, minutes] of [
    [1, 4],
    [2, 3],
    [3, 2],
  ])
    assert.equal(
      startedMinutes(EAT, {
        backpack: { berry: 1 },
        skills: ranks("eating", { quickMeal: rank }),
      }),
      minutes,
      `rank ${rank}`,
    );
});

test("„Szybki posiłek” never shortens eating below one game minute", () => {
  // decision: D-374 "An action shortened by bought branches or by a tool lasts at least one game minute."
  // decision: D-379 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order: „Wprawne oko” +5 percentage points of the chance of a gathering, prices 1, 1, 1; „Pełna garść” 2 pieces in place of 1 from a successful gathering, price 3; „Obchód” 40 minutes and 12 pieces, price 3; „Oszczędne dorzucanie” +5 minutes of burning from a piece fed to a campfire, prices 1, 1, 2; „Zgrabna konstrukcja” −5 minutes of making a campfire, prices 1, 2, 2; „Szybka ręka” −1 minute of „Zapal — ognisko” and of every „Zapal — {rzecz}”, prices 1, 1, 1; „Czysty płomień”, price 3; „Wprawny krok” −3 minutes of exploring, prices 1, 1, 1; „Długi krok” −2 minutes of each step between tiles, prices 1, 1, 2; „Zwiad”, price 3; „Mocniejszy cios” +2 damage of a blow with any weapon, prices 1, 1, 1, 1; „Cięższy kop” +1 damage of a kick, prices 1, 1; „Zwinny odskok” 1 more taken from a blow by a dodge, prices 1, 1; „Szybki posiłek” −1 minute of „Zjedz” with every food, prices 1, 1, 1"
  const row = ITEMS.berry.food;
  const kept = row.minutes;
  row.minutes = 2;
  try {
    assert.equal(
      startedMinutes(EAT, {
        backpack: { berry: 1 },
        skills: ranks("eating", { quickMeal: 3 }),
      }),
      1,
    );
  } finally {
    row.minutes = kept;
  }
});

test("lighting a thing keeps its own 5 game minutes, not the minutes of any food", () => {
  // decision: D-387 "Making a campfire lasts 20 game minutes and uses 6 sticks; lighting it lasts 5 game minutes, uses 2 sticks (besides the nature energy of D-63) and gives it 60 minutes of burning; feeding it with a stick lasts 5 game minutes, uses the stick and adds 20 minutes of burning; a burning campfire warms the character on its tile by 0.5 °C a game minute; lighting a stick lasts 5 game minutes and uses the stick, which burns 3 minutes and warms the character on its tile by 0.15 °C a game minute; eating a berry lasts 5 game minutes, uses the berry and gives 25 satiety"
  assert.equal(startedMinutes(LIGHT_ITEM, { backpack: { stick: 1 } }), 5);
});
