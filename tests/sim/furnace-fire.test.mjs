// „Rozpal — piec” and „Dołóż do pieca” (D-994, D-560, D-380). Every number is written out by hand:
// a lighting lasts 5 game minutes, takes 2 sticks and one use of the flint and gives 60 minutes of
// burning, a stick adds 20 minutes and firewood 40, feeding lasts 5 minutes, and a burning furnace
// loses one minute in the world's step before an action that ends in that minute lands.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { BRANCHES } from "../../dist/browser/sim/data/skills.js";
import { offsetToAxial } from "../../dist/browser/sim/hex.js";
import { actionPrice } from "../../dist/browser/sim/action-price.js";
import { actionRefusal } from "../../dist/browser/sim/program.js";
import {
  newMapRun,
  pickActivity,
  stepMinute,
} from "../../dist/browser/sim/run.js";
import { programFromRules, ruleActivity } from "./program-fixture.mjs";

// The cases compose their own map with a furnace.
const withFurnace = { ...MAPS.forest, furnace: { col: 2, row: 1 } };
const furnaceAt = offsetToAxial(2, 1);
const LIGHT = { kind: "lightFurnace" };
const FEED = { kind: "feedFurnace", item: "stick" };
const IDLE = programFromRules();

/** A craftsman's trees of the campfire and of striking fire with every rank bought. */
const FULL_TREES = {};
for (const skill of ["campfireCrafting", "fireStriking"])
  FULL_TREES[skill] = {
    practice: 1000,
    ranks: Object.fromEntries(
      Object.entries(BRANCHES)
        .filter(([, branch]) => branch.skill === skill)
        .map(([id, branch]) => [id, branch.costs?.length ?? 1]),
    ),
  };

/** A piece of the flint with the given shortening and wear; it withstands 20 uses. */
const flint = (shortening = 0, wear = 0) => ({
  kind: "flint",
  numbers: { shortening, uses: 20 },
  wear,
});

/**
 * A run of a craftsman on the tile of the furnace, with the given sticks and flints in the backpack
 * and the given minutes left on the furnace.
 */
function at({
  sticks = 2,
  firewood = 0,
  flints = [flint()],
  minutesLeft = 0,
  emberMinutesLeft = 0,
  skills = {},
  here = furnaceAt,
  map = withFurnace,
} = {}) {
  const { run } = newMapRun(
    map,
    3,
    IDLE,
    { mapId: "forest", characterId: 1 },
    { skills, hasNatureEnergy: false },
  );
  const empty = Object.fromEntries(
    Object.keys(run.character.backpack).map((id) => [id, 0]),
  );
  return {
    ...run,
    furnace: run.furnace && {
      ...run.furnace,
      minutesLeft,
      emberMinutesLeft,
    },
    character: {
      ...run.character,
      at: here,
      backpack: {
        ...empty,
        stick: sticks,
        firewood,
        flint: flints.length,
      },
      backpackPieces: flints,
    },
  };
}

/** The run with `action` as its current activity, ending in the next minute. */
const endingNext = (run, action) => ({
  ...run,
  current: {
    activity: ruleActivity(action),
    startMinute: run.minute - 4,
    endMinute: run.minute + 1,
    stepTo: null,
  },
});

const step = (run) => stepMinute(run, withFurnace, IDLE);

/** `run` after it picks `action` and carries it to its end, with the minutes it lasted. */
function carriedOut(run, action) {
  const program = programFromRules({ condition: { kind: "always" }, action });
  let current = pickActivity(run, program).run;
  assert.deepEqual(current.current.activity.action, action, "precondition");
  const { startMinute, endMinute } = current.current;
  while (current.minute < endMinute)
    current = stepMinute(current, withFurnace, IDLE).run;
  return { run: current, minutes: endMinute - startMinute };
}

test("a craftsman with every rank of the trees of the campfire and of striking lights and feeds a furnace in the plain numbers", () => {
  // decision: D-994 "„Rozpal — piec” gives a furnace that does not burn 60 minutes of burning, lasts 5 game minutes and uses up 2 sticks and one use of the flint (D-560)."
  // decision: D-994 "No branch of „Krzesanie ognia” or of „Wytwarzanie ogniska” acts at a furnace"
  // decision: D-560 "No branch of „Krzesanie ognia” acts on it, and it does not grow that skill (D-479)."
  const ready = at({ sticks: 3, skills: FULL_TREES });
  const lit = carriedOut(ready, LIGHT);
  assert.equal(lit.minutes, 5);
  assert.equal(lit.run.furnace.minutesLeft, 60);
  assert.equal(lit.run.character.backpack.stick, 1);
  assert.equal(lit.run.character.backpackPieces[0].wear, 1);
  assert.equal(lit.run.flintRandom, ready.flintRandom, "no sparing draw");

  const fed = carriedOut(lit.run, FEED);
  assert.equal(fed.minutes, 5);
  // 60 minutes, less the 5 of the feeding, more the 20 of the stick.
  assert.equal(fed.run.furnace.minutesLeft, 75);
  assert.equal(fed.run.character.backpack.stick, 0);
});

test("a feeding adds the minutes of the piece with no upper bound", () => {
  // decision: D-994 "„Dołóż do pieca — {opał}” puts one piece of any fuel of „Zasil” into a burning furnace, lasts as long as „Zasil” and adds the minutes that piece adds to a campfire, with no bound on their sum."
  const run = at({ sticks: 0, firewood: 1, minutesLeft: 500 });
  const fed = step(
    endingNext(run, { kind: "feedFurnace", item: "firewood" }),
  ).run;
  assert.equal(fed.furnace.minutesLeft, 539);
  assert.equal(fed.character.backpack.firewood, 0);
});

test("the shortening of the flint shortens „Rozpal — piec”", () => {
  // decision: D-560 "„Rozpal — piec” (D-994) is a third action with the flint: it takes one use of it from the backpack, and the minutes of the flint shorten it as they shorten „Skrzesaj — ognisko”."
  assert.equal(carriedOut(at({ flints: [flint(2)] }), LIGHT).minutes, 3);
});

test("a lighting at embers leaves no embers beside the fire", () => {
  // decision: D-994 "A furnace whose minutes run out stands cold on its tile and can be lit again."
  const run = step(endingNext(at({ emberMinutesLeft: 30 }), LIGHT)).run;
  assert.equal(run.furnace.minutesLeft, 60);
  assert.equal(run.furnace.emberMinutesLeft, 0);
});

test("the last use of the flint at a furnace breaks it", () => {
  const { run, events } = step(
    endingNext(at({ flints: [flint(0, 19)] }), LIGHT),
  );
  assert.equal(run.furnace.minutesLeft, 60);
  assert.equal(run.character.backpack.flint, 0);
  assert.deepEqual(
    events.filter((event) => event.kind === "pieceBroke"),
    [{ kind: "pieceBroke", minute: 1, item: "flint" }],
  );
});

test("„Rozpal — piec” names the furnace, then its fire, then the sticks and then the flint", () => {
  // decision: D-380 "At a furnace the reasons of the furnace stand first, and „nie ma tu pieca” before every other"
  // decision: D-380 "A lack in the backpack comes after them, at „Rozpal — piec” that of the sticks before that of the flint."
  const nothing = { sticks: 0, flints: [] };
  const reason = (given) => actionRefusal(at(given), LIGHT);
  const away = offsetToAxial(1, 1);
  assert.equal(reason({ ...nothing, here: away }), "nie ma tu pieca");
  assert.equal(reason({ ...nothing, map: MAPS.forest }), "nie ma tu pieca");
  assert.equal(reason({ ...nothing, minutesLeft: 1 }), "piec już się pali");
  assert.equal(reason({ sticks: 1, flints: [] }), "brakuje 1 × patyk");
  assert.equal(reason({ flints: [] }), "brakuje 1 × krzesiwo");
  assert.equal(reason({}), null);
});

test("„Dołóż do pieca” names the furnace, then its cold and then the fuel", () => {
  // decision: D-380 "At a furnace the reasons of the furnace stand first, and „nie ma tu pieca” before every other"
  const reason = (given) => actionRefusal(at(given), FEED);
  assert.equal(
    reason({ sticks: 0, here: offsetToAxial(1, 1) }),
    "nie ma tu pieca",
  );
  assert.equal(reason({ sticks: 0 }), "piec jest zimny");
  assert.equal(reason({ sticks: 0, emberMinutesLeft: 9 }), "piec jest zimny");
  assert.equal(reason({ sticks: 0, minutesLeft: 1 }), "brakuje 1 × patyk");
  assert.equal(reason({ minutesLeft: 1 }), null);
});

test("a lighting or a feeding that cannot take hold at its end uses nothing up", () => {
  for (const [name, given, action] of [
    ["no flint", { flints: [] }, LIGHT],
    ["one stick", { sticks: 1 }, LIGHT],
    ["a burning furnace", { minutesLeft: 30 }, LIGHT],
    ["away from the furnace", { here: offsetToAxial(1, 1) }, LIGHT],
    // The fire goes out in the world's step of the minute in which the feeding ends.
    ["a furnace going out", { minutesLeft: 1 }, FEED],
  ]) {
    const before = at(given);
    const after = step(endingNext(before, action)).run;
    assert.deepEqual(after.character.backpack, before.character.backpack, name);
    assert.deepEqual(
      after.character.backpackPieces,
      before.character.backpackPieces,
      name,
    );
    assert.ok(
      after.furnace.minutesLeft <= before.furnace.minutesLeft,
      `${name}: no minute added`,
    );
  }
});

test("the price of each action of the furnace names what it uses, whatever the branches", () => {
  assert.deepEqual(actionPrice("lightFurnace", FULL_TREES), {
    pieces: [{ item: "stick", count: 2 }],
    natureEnergy: 0,
    toolUse: { item: "flint", uses: 1 },
  });
  assert.deepEqual(actionPrice("feedFurnace", FULL_TREES, "firewood"), {
    pieces: [{ item: "firewood", count: 1 }],
    natureEnergy: 0,
  });
});

test("a campfire is made, lit and fed on the tile of a burning furnace, and „Ciepły posiłek” does not work at the furnace", () => {
  // decision: D-994 "A campfire can be made, lit and fed on the tile of a furnace."
  // decision: D-58 "„Ciepły posiłek” works at a burning campfire alone and not at a furnace."
  const run = at({ sticks: 9, minutesLeft: 40 });
  const revealed = {
    ...run,
    tiles: run.tiles.map((tile) => ({ ...tile, revealed: true })),
  };
  const made = carriedOut(revealed, { kind: "craftCampfire" }).run;
  assert.deepEqual(made.campfires, [
    { at: furnaceAt, minutesLeft: 0, emberMinutesLeft: 0, embersUsed: false },
  ]);
  const mage = {
    ...made,
    character: { ...made.character, natureEnergy: 10 },
  };
  assert.equal(actionRefusal(mage, { kind: "lightCampfire" }), null);
  const lit = carriedOut(made, { kind: "flintCampfire" }).run;
  assert.deepEqual(lit.campfires, [
    { at: furnaceAt, minutesLeft: 60, emberMinutesLeft: 0, embersUsed: false },
  ]);
  const tended = carriedOut(lit, { kind: "feedCampfire", item: "stick" }).run;
  assert.deepEqual(tended.campfires, [
    { at: furnaceAt, minutesLeft: 75, emberMinutesLeft: 0, embersUsed: false },
  ]);
  const skills = {
    eating: { practice: 80, ranks: { warmMeal: 1 } },
  };
  const eating = at({ minutesLeft: 30, skills });
  const fed = step(
    endingNext(
      {
        ...eating,
        character: {
          ...eating.character,
          backpack: { ...eating.character.backpack, berry: 1 },
        },
      },
      { kind: "eat", item: "berry" },
    ),
  ).run;
  assert.equal(fed.character.backpack.berry, 0, "precondition: eaten");
  assert.equal(fed.warmMeal, null);
});
