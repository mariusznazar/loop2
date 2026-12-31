// The room things take (D-64): a thing of several places goes in whole or not at all, in the backpack,
// in the chest and on the lists of a trip, and „Zapas” goes on counting pieces. Only the carcasses of
// the data take more than one place, so each case lays 5 places on a thing through the data of the test.
// Every number below is written out by hand: a new character carries 15 places and the chest holds 60.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  dismantled,
  dismantleRefusal,
  summonRefusal,
} from "../../dist/browser/sim/branch-actions.js";
import {
  chestRefusal,
  materialsRefusal,
} from "../../dist/browser/sim/camp-pick.js";
import { backpackCount } from "../../dist/browser/sim/character.js";
import { cookingLanded } from "../../dist/browser/sim/cooking.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  extractionRefusal,
  finishExtraction,
} from "../../dist/browser/sim/extraction.js";
import { finishGathering } from "../../dist/browser/sim/gathering.js";
import { sameHex } from "../../dist/browser/sim/hex.js";
import { lootBeaten } from "../../dist/browser/sim/loot.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import {
  actionFeasible,
  conditionHolds,
} from "../../dist/browser/sim/program.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import {
  chestRoom,
  sendTake,
  tripEntryCut,
  tripKomplet,
  tripLoot,
  tripMissing,
} from "../../dist/browser/sim/trip.js";
import { suppressedOn } from "../../dist/browser/sim/surroundings.js";
import { programFromRules } from "./program-fixture.mjs";

const mapId = "forest";
const entry = (item, count) => ({ item, count });

/** Lays `places` places on `item` for the case of `t`, and takes them off after it. */
function heavy(t, ...items) {
  for (const item of items) {
    ITEMS[item].places = 5;
    t.after(() => delete ITEMS[item].places);
  }
}

/** A map run of Las whose backpack holds `items` alone. */
function carrying(items = {}) {
  const { run } = newMapRun(MAPS[mapId], 3, programFromRules(), {
    mapId,
    characterId: 1,
  });
  const empty = Object.fromEntries(Object.keys(ITEMS).map((id) => [id, 0]));
  return {
    ...run,
    character: { ...run.character, backpack: { ...empty, ...items } },
  };
}

/** The run on a revealed tile that holds `stock` alone. */
function onTile(run, stock) {
  return {
    ...run,
    tiles: run.tiles.map((tile) =>
      sameHex(tile.at, run.character.at)
        ? { ...tile, revealed: true, stock }
        : tile,
    ),
  };
}

const loot = (items) =>
  lootBeaten(carrying(items).character, "wolf", 1, suppressedOn(mapId), [])
    .event;

test("a thing of 5 places goes in at 5 free places and not at 4, and the loot after it still goes in", (t) => {
  // decision: D-64 "The backpack's cap counts the places that all its items take together, and its height is the character's carrying capacity"
  // decision: D-64 "A piece takes the places its item's data give"
  heavy(t, "wolfHide");
  const atFive = loot({ stick: 10 });
  assert.deepEqual(atFive.taken, [entry("wolfHide", 1)]);
  assert.deepEqual(atFive.lost, [entry("wolfFang", 1)]);
  const atFour = loot({ stick: 11 });
  assert.deepEqual(atFour.taken, [entry("wolfFang", 1)]);
  assert.deepEqual(atFour.lost, [entry("wolfHide", 1)]);
});

test("the places of the backpack are the pieces times what each takes", (t) => {
  // decision: D-64 "The backpack's cap counts the places that all its items take together, and its height is the character's carrying capacity"
  heavy(t, "wolfHide");
  assert.equal(backpackCount({ wolfHide: 2, stick: 3 }), 13);
});

test("a list „Wynieś” goes on after a thing that does not fit", (t) => {
  // decision: D-179 "Reality cuts the trip plan down and never up"
  // decision: D-187 "The entry cap clips the trip plan when the character enters and the exit cap at completion"
  heavy(t, "wolfHide");
  const run = carrying({ wolfHide: 1, berry: 4 });
  const bringPlan = [entry("wolfHide", 1), entry("berry", 4)];
  const map = { ...MAPS[mapId], carryOut: 4 };
  assert.deepEqual(tripLoot({ ...run, bringPlan }, { pieces: {} }, map), [
    entry("berry", 4),
  ]);
});

test("an entry cap of 4 keeps out a thing of 5 places and takes what follows it", (t) => {
  // decision: D-187 "A map's data can set two independent caps, each a whole number of places (D-64) from zero up, one for entry and one for exit, each optionally unset"
  heavy(t, "wolfHide");
  const plan = { take: [entry("wolfHide", 1)], bring: [] };
  const map = { ...MAPS[mapId], carryIn: 4 };
  assert.equal(tripEntryCut(plan, 15, map), true);
  assert.equal(tripEntryCut(plan, 15, { ...map, carryIn: 5 }), false);
  const take = [entry("wolfHide", 1), entry("berry", 9)];
  assert.deepEqual(
    sendTake(
      { take, bring: [] },
      { pieces: { wolfHide: 1, berry: 9 } },
      15,
      map,
    ),
    [entry("berry", 4)],
  );
});

test("a chest with 4 free places takes in no thing of 5 places and 4 other pieces", (t) => {
  // decision: D-50 "The chest belongs to a team and has a cap on the places that all its things take together"
  heavy(t, "wolfHide");
  const chest = { pieces: { wolfHide: 2, stick: 46 } };
  assert.equal(chestRoom(chest), 4);
  const run = carrying({ wolfHide: 1, berry: 4 });
  const bringPlan = [entry("wolfHide", 1), entry("berry", 4)];
  assert.deepEqual(tripLoot({ ...run, bringPlan }, chest, MAPS[mapId]), [
    entry("berry", 4),
  ]);
});

test("„Czekaj na komplet” waits for the set cut in places", (t) => {
  // decision: D-179 "The whole set waited for is the list „Zabierz” as it would go in if the chest held everything"
  heavy(t, "wolfHide");
  const plan = {
    take: [entry("wolfHide", 2), entry("stick", 9)],
    bring: [],
    waitForAll: true,
  };
  assert.deepEqual(tripKomplet(plan, 15, MAPS[mapId]), [
    entry("wolfHide", 2),
    entry("stick", 5),
  ]);
  assert.deepEqual(
    tripMissing(plan, { pieces: { wolfHide: 1, stick: 9 } }, 15, MAPS[mapId]),
    [entry("wolfHide", 1)],
  );
});

test("„Zapas” counts pieces while „Wolne miejsca w plecaku” counts places", (t) => {
  // decision: D-376 "„Wolne miejsca w plecaku” reads the free places of the backpack under its cap, which what the character wears on the back raises (D-64), and never reads below 0. „Zapas” counts pieces."
  heavy(t, "wolfHide");
  const run = carrying({ wolfHide: 1 });
  const stock = (value) => ({ kind: "itemBelow", item: "wolfHide", value });
  const room = (value) => ({ kind: "backpackRoomBelow", value });
  assert.equal(conditionHolds(run, stock(2)), true);
  assert.equal(conditionHolds(run, stock(1)), false);
  assert.equal(conditionHolds(run, room(11)), true);
  assert.equal(conditionHolds(run, room(10)), false);
});

test("a gathering brings a thing of 5 places whole or not at all, and a full backpack passes it over", (t) => {
  // decision: D-65 "A character carries out a gathering while its backpack has a free place under its cap"
  heavy(t, "stick", "wolfHide");
  const gathered = (items) =>
    finishGathering(onTile(carrying(items), { stick: 3 }), "stick", true, {})
      .character.backpack.stick;
  assert.equal(gathered({ berry: 10 }), 1);
  assert.equal(gathered({ berry: 11 }), 0);
  const full = onTile(carrying({ wolfHide: 3 }), { stick: 3 });
  assert.equal(
    actionFeasible(full, { kind: "gather", resource: "stick" }),
    false,
  );
});

test("„Rozbierz — ognisko” and „Przywołaj” ask for room in places", (t) => {
  // decision: D-64 "The backpack's cap counts the places that all its items take together, and its height is the character's carrying capacity"
  heavy(t, "stick");
  const at = (berry) => {
    const run = carrying({ berry });
    const campfire = { at: run.character.at, minutesLeft: 0 };
    return onTile({ ...run, campfires: [campfire] }, { stick: 3 });
  };
  assert.equal(dismantleRefusal(at(11)), "plecak pełny");
  assert.equal(summonRefusal(at(11), "stick", 1), "plecak pełny");
  assert.equal(summonRefusal(at(10), "stick", 1), null);
  assert.equal(dismantled(at(5)).character.backpack.stick, 2);
});

test("an extraction asks for room for whole pieces of its material", (t) => {
  // decision: D-64 "The backpack's cap counts the places that all its items take together, and its height is the character's carrying capacity"
  heavy(t, "ore");
  const holding = (berry) => {
    const run = carrying({ berry });
    return {
      ...run.character,
      gear: { ...run.character.gear, mainHand: "ironPickaxe" },
      gearPieces: {
        ...run.character.gearPieces,
        mainHand: pieceOfKind("ironPickaxe"),
      },
    };
  };
  const split = { kind: "split", resource: "ore" };
  assert.equal(
    extractionRefusal(holding(11), suppressedOn(mapId), 9, {
      ...split,
      kind: "chip",
    }),
    "plecak pełny",
  );
  assert.equal(
    extractionRefusal(holding(6), suppressedOn(mapId), 9, split),
    "za mało miejsca w plecaku: 1 z 2",
  );
  const run = onTile(carrying(), { ore: 9 });
  const state = {
    ...run,
    character: holding(5),
    madeHereCounts: {},
    extractionRandom: 1,
  };
  assert.equal(
    finishExtraction(state, split, {}, []).state.character.backpack.ore,
    2,
  );
});

test("a portion that does not fit whole is lost", (t) => {
  // decision: D-64 "A piece takes the places its item's data give"
  heavy(t, "mushroomsWithBerries");
  const run = carrying({ mushroom: 6, berry: 3 });
  const action = { kind: "cookPot", item: "mushroomsWithBerries" };
  const cooked = (free) =>
    cookingLanded(run, action, {}, () => free).character.backpack
      .mushroomsWithBerries;
  assert.equal(cooked(14), 2);
  assert.equal(cooked(4), 0);
});

test("the chest of the camp takes what is made or cooked only where all its places fit", (t) => {
  // decision: D-50 "The chest belongs to a team and has a cap on the places that all its things take together"
  heavy(t, "driedBerry");
  const store = (stick) => ({
    chest: { pieces: { berry: 3, stick } },
    leaveAtLeast: {},
  });
  const uses = [{ item: "berry", count: 3 }];
  assert.equal(chestRefusal(store(55), uses, { driedBerry: 1 }), null);
  assert.deepEqual(chestRefusal(store(56), uses, { driedBerry: 1 }), {
    kind: "full",
  });
  assert.equal(chestRefusal(store(45), uses, { driedBerry: 3 }), null);
  assert.deepEqual(chestRefusal(store(46), uses, { driedBerry: 3 }), {
    kind: "full",
  });
  const action = { kind: "craft", item: "driedBerry" };
  const camp = { natureEnergy: 100 };
  const character = { skills: {} };
  assert.deepEqual(materialsRefusal(store(56), character, camp, action), {
    kind: "full",
  });
});
