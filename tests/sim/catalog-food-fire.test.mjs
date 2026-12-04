// The six items of the catalog for food, fire, healing and herbs: dried berries, mushrooms, firewood, a
// torch, herbs and a poultice. Each gives a gain over what the game gave in its role without it
// (D-478, Foundation entries row 9), and each does what its row says in a map run. Expectations come
// from D-478, D-121, D-456 and D-387 in foundations/decisions.md, from the rows of the berry, the stick
// and the bandage, and from the arithmetic of a minute: satiety falls by 0.6 a minute, a burning
// campfire loses one minute of its burning in the minute it runs. Every expected value is written out.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  newMapRun,
  pickActivity,
  stepMinute,
} from "../../dist/browser/sim/run.js";
import { programFromRules, ruleActivity } from "./program-fixture.mjs";

const ids = { mapId: "forest", characterId: 1 };
const forest = MAPS.forest;
const program = (action) =>
  programFromRules({ condition: { kind: "always" }, action });

/** Equal up to the rounding of binary fractions, so that 0.6 of a minute's fall is written as it is. */
const closeTo = (actual, expected, why) =>
  assert.ok(
    Math.abs(actual - expected) < 1e-9,
    `${why}: ${actual} is not ${expected}`,
  );

/**
 * The game minutes an action takes when it starts in a map run at minute 0, the character holding the
 * given pieces alone. The run must choose that action, or the test stops.
 */
function startedMinutes(action, backpack) {
  const { run } = newMapRun(forest, 1, programFromRules(), ids);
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

/**
 * The map run of Las in the game minute after `action` ends: the backpack holds `pieces` and nothing
 * else, the body is `body`, the nature energy stands at 50 and a campfire with 30 minutes left stands on
 * the character's tile.
 */
function endedRun(
  action,
  pieces,
  body = { temperature: 36, satiety: 10, health: 50 },
) {
  const { run } = newMapRun(forest, 3, programFromRules(), ids);
  const empty = Object.fromEntries(
    Object.keys(run.character.backpack).map((id) => [id, 0]),
  );
  const before = {
    ...run,
    character: { ...run.character, backpack: { ...empty, ...pieces } },
    body,
    natureEnergy: 50,
    campfires: [{ at: { ...run.character.at }, minutesLeft: 30 }],
    current: {
      activity: ruleActivity(action),
      startMinute: run.minute - 4,
      endMinute: run.minute + 1,
      stepTo: null,
    },
  };
  return stepMinute(before, forest, programFromRules()).run;
}

// The gains of the six rows, each read from its row against the row of the thing it is measured against.

test("a dried berry gives three berries' satiety for its one place in the backpack", () => {
  // decision: D-478 "Each of these items gives a gain over what the game gives in its role without it: the dried berry more satiety for a piece of the backpack than the berry"
  // decision: D-121 "The mushroom and the herb come with each revealed tile that holds them; the first gathered berry brings the dried berry"
  assert.equal(ITEMS.driedBerry.food.satiety, 75);
  assert.ok(ITEMS.driedBerry.food.satiety > ITEMS.berry.food.satiety);
  assert.deepEqual(ITEMS.driedBerry.recipe.uses, [{ item: "berry", count: 3 }]);
});

test("a mushroom gives less satiety than a berry and is eaten in fewer minutes than a berry's 5", () => {
  // decision: D-478 "Each of these items gives a gain over what the game gives in its role without it: the dried berry more satiety for a piece of the backpack than the berry, the mushroom fewer minutes of eating than the berry"
  assert.ok(ITEMS.mushroom.food.minutes < ITEMS.berry.food.minutes);
  assert.equal(ITEMS.berry.food.minutes, 5);
  assert.equal(ITEMS.mushroom.food.minutes, 3);
  assert.ok(ITEMS.mushroom.food.satiety < ITEMS.berry.food.satiety);
});

test("a piece of firewood burns longer than a stick, and is made from sticks", () => {
  // decision: D-478 "Each of these items gives a gain over what the game gives in its role without it: the dried berry more satiety for a piece of the backpack than the berry, the mushroom fewer minutes of eating than the berry, the firewood more minutes of burning for a piece of the backpack than the stick"
  // decision: D-121 "The mushroom and the herb come with each revealed tile that holds them; the first gathered berry brings the dried berry, the first gathered stick the firewood"
  assert.ok(ITEMS.firewood.fuel.burnMinutes > ITEMS.stick.fuel.burnMinutes);
  assert.equal(ITEMS.stick.fuel.burnMinutes, 20);
  assert.equal(ITEMS.firewood.fuel.burnMinutes, 40);
  assert.deepEqual(ITEMS.firewood.recipe.uses, [{ item: "stick", count: 2 }]);
});

test("the torch burns longer than a stick and warms more, and is made from a stick and a fibre", () => {
  // decision: D-478 "Each of these items gives a gain over what the game gives in its role without it: the dried berry more satiety for a piece of the backpack than the berry, the mushroom fewer minutes of eating than the berry, the firewood more minutes of burning for a piece of the backpack than the stick, the torch more minutes of burning and more warmth than the stick"
  // decision: D-121 "The mushroom and the herb come with each revealed tile that holds them; the first gathered berry brings the dried berry, the first gathered stick the firewood, the first gathered fibre the torch"
  assert.ok(
    ITEMS.torch.lightable.burnMinutes > ITEMS.stick.lightable.burnMinutes,
  );
  assert.ok(ITEMS.torch.lightable.warmth > ITEMS.stick.lightable.warmth);
  assert.equal(ITEMS.stick.lightable.burnMinutes, 3);
  assert.equal(ITEMS.stick.lightable.warmth, 0.15);
  assert.equal(ITEMS.torch.lightable.burnMinutes, 6);
  assert.equal(ITEMS.torch.lightable.warmth, 0.2);
  assert.deepEqual(ITEMS.torch.recipe.uses, [
    { item: "stick", count: 1 },
    { item: "fiber", count: 1 },
  ]);
});

test("the herb has no use of its own: no property of the data gives an action a target from it", () => {
  // decision: D-121 "The mushroom and the herb come with each revealed tile that holds them"
  // decision: D-456 "The data of each item name the place it fits: the stick, the club, the stone knife, the spear and the fang knife fit the main hand, the bandage and the poultice a pocket, the fibre cap the head, the fibre tunic, the leather tunic and the fur tunic the torso, the fibre leggings the legs and the hide shield the second hand, while the stone, the rope, the dried berry, the mushroom, the firewood, the torch, the herb, the wolf's skin and fang and the bear's fur fit no slot"
  for (const property of [
    "food",
    "fuel",
    "lightable",
    "recipe",
    "healing",
    "fits",
    "weapon",
    "repair",
  ])
    assert.equal(ITEMS.herb[property], undefined, property);
});

test("a poultice heals more than a bandage, takes longer to make, and fits a pocket", () => {
  // decision: D-478 "Each of these items gives a gain over what the game gives in its role without it: the dried berry more satiety for a piece of the backpack than the berry, the mushroom fewer minutes of eating than the berry, the firewood more minutes of burning for a piece of the backpack than the stick, the torch more minutes of burning and more warmth than the stick, and the poultice more healing than the bandage"
  // decision: D-456 "The data of each item name the place it fits: the stick, the club, the stone knife, the spear and the fang knife fit the main hand, the bandage and the poultice a pocket, the fibre cap the head, the fibre tunic, the leather tunic and the fur tunic the torso, the fibre leggings the legs and the hide shield the second hand, while the stone, the rope, the dried berry, the mushroom, the firewood, the torch, the herb, the wolf's skin and fang and the bear's fur fit no slot"
  assert.ok(ITEMS.poultice.healing.health > ITEMS.bandage.healing.health);
  assert.equal(ITEMS.bandage.healing.health, 25);
  assert.equal(ITEMS.poultice.healing.health, 40);
  assert.ok(ITEMS.poultice.recipe.minutes > ITEMS.bandage.recipe.minutes);
  assert.equal(ITEMS.bandage.recipe.minutes, 10);
  assert.deepEqual(ITEMS.poultice.recipe.uses, [{ item: "herb", count: 2 }]);
  assert.equal(ITEMS.poultice.fits, "pocket");
});

// The effects of the six in a map run: what each does when its action ends or is eaten.

test("a dried berry eaten raises satiety by its row's 75, less the 0.6 that falls in the minute", () => {
  // decision: D-387 "Making a campfire lasts 20 game minutes and uses 6 sticks; lighting it lasts 5 game minutes, uses 2 sticks (besides the nature energy of D-63) and gives it 60 minutes of burning; feeding it with a stick lasts 5 game minutes, uses the stick and adds 20 minutes of burning; a burning campfire warms the character on its tile by 0.5 °C a game minute; lighting a stick lasts 5 game minutes and uses the stick, which burns 3 minutes and warms the character on its tile by 0.15 °C a game minute; eating a berry lasts 5 game minutes, uses the berry and gives 25 satiety"
  // decision: D-478 "Each of these items gives a gain over what the game gives in its role without it: the dried berry more satiety for a piece of the backpack than the berry"
  const after = endedRun(
    { kind: "eat", item: "driedBerry" },
    { driedBerry: 1 },
  );
  closeTo(
    after.body.satiety,
    10 + 75 - 0.6,
    "satiety after eating a dried berry",
  );
  assert.equal(after.character.backpack.driedBerry, 0);
});

test("a mushroom is eaten in its row's minutes, and raises satiety by its row's 15", () => {
  // decision: D-478 "Each of these items gives a gain over what the game gives in its role without it: the dried berry more satiety for a piece of the backpack than the berry, the mushroom fewer minutes of eating than the berry"
  assert.equal(
    startedMinutes({ kind: "eat", item: "mushroom" }, { mushroom: 1 }),
    ITEMS.mushroom.food.minutes,
  );
  const after = endedRun({ kind: "eat", item: "mushroom" }, { mushroom: 1 });
  closeTo(after.body.satiety, 10 + 15 - 0.6, "satiety after eating a mushroom");
});

test("firewood fed adds its row's 40 minutes to a campfire that burns 29 minutes after the minute", () => {
  // decision: D-478 "Each of these items gives a gain over what the game gives in its role without it: the dried berry more satiety for a piece of the backpack than the berry, the mushroom fewer minutes of eating than the berry, the firewood more minutes of burning for a piece of the backpack than the stick"
  const after = endedRun(
    { kind: "feedCampfire", item: "firewood" },
    { firewood: 1 },
  );
  assert.equal(
    after.campfires[0].minutesLeft,
    29 + ITEMS.firewood.fuel.burnMinutes,
  );
  assert.equal(after.character.backpack.firewood, 0);
});

test("a torch lit burns its row's 6 minutes, and its lighting keeps the 10 nature energy of any thing lit", () => {
  // decision: D-478 "Each of these items gives a gain over what the game gives in its role without it: the dried berry more satiety for a piece of the backpack than the berry, the mushroom fewer minutes of eating than the berry, the firewood more minutes of burning for a piece of the backpack than the stick, the torch more minutes of burning and more warmth than the stick"
  const after = endedRun({ kind: "lightItem", item: "torch" }, { torch: 1 });
  assert.deepEqual(
    after.burningItems.map(({ item, minutesLeft }) => ({ item, minutesLeft })),
    [{ item: "torch", minutesLeft: ITEMS.torch.lightable.burnMinutes }],
  );
  assert.equal(after.natureEnergy, 40);
});

test("a poultice applied heals its row's 40 health more than the same minute without it", () => {
  // decision: D-478 "Each of these items gives a gain over what the game gives in its role without it: the dried berry more satiety for a piece of the backpack than the berry, the mushroom fewer minutes of eating than the berry, the firewood more minutes of burning for a piece of the backpack than the stick, the torch more minutes of burning and more warmth than the stick, and the poultice more healing than the bandage"
  // decision: D-121 "The mushroom and the herb come with each revealed tile that holds them; the first gathered berry brings the dried berry, the first gathered stick the firewood, the first gathered fibre the torch, the fibre cap, the fibre tunic and the fibre leggings, the first gathered herb the poultice"
  // The body is fed and not chilled, so the minute only adds its regain, the same with or without the
  // poultice; the difference between the two minutes is the healing the poultice gives.
  const fed = { temperature: 36, satiety: 50, health: 50 };
  const applied = endedRun(
    { kind: "tend", item: "poultice" },
    { poultice: 1 },
    fed,
  );
  const untouched = endedRun({ kind: "tend", item: "poultice" }, {}, fed);
  closeTo(
    applied.body.health - untouched.body.health,
    ITEMS.poultice.healing.health,
    "health the poultice adds",
  );
  assert.equal(applied.character.backpack.poultice, 0);
});
