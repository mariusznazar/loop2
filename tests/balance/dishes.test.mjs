import assert from "node:assert/strict";
import { test } from "node:test";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  existsOnMap,
  isCraftsmanThing,
  isWorkOfAnother,
  makeFromStock,
  rawListOf,
} from "../../balance/craftwork.mjs";
import {
  namedList,
  rawNamedList,
  standingThings,
  withThings,
  wornFromStock,
} from "../../balance/character.mjs";
import { makeState } from "../../balance/engine.mjs";
import { needsOf } from "../../balance/program-needs.mjs";
import {
  REFERENCE_PROGRAMS,
  REFERENCE_PROGRAM_ARCHETYPES,
  program,
} from "../sim/reference-programs.mjs";

// The dishes of the game (D-1023, D-1025) in the balance instrument. A dish holds the property `dish`
// and no `recipe`, so it is no craftsman's thing, but the instrument cooks one that a list „Zabierz”
// names from the ingredients the maps before gave, on the maps after the one where the cook is met
// (D-1292). That map is Las — głębiej, whose row places the cook's figure.

const DISHES = Object.keys(ITEMS).filter(
  (item) => ITEMS[item].dish !== undefined,
);

// Every string of a value, at any depth, so that an item named anywhere in a program counts.
function stringsOf(value, found = []) {
  if (typeof value === "string") found.push(value);
  else if (value !== null && typeof value === "object")
    for (const each of Object.values(value)) stringsOf(each, found);
  return found;
}

test("the game has its six dishes, each with the property dish and no recipe", () => {
  // Precondition: the six dishes of the cook (D-1023) are the items the rest of the test reads.
  assert.deepEqual(DISHES.sort(), [
    "berrySoup",
    "herbBroth",
    "mossBrew",
    "mushroomsWithBerries",
    "pemmican",
    "stew",
  ]);
  for (const dish of DISHES) assert.equal(ITEMS[dish].recipe, undefined, dish);
});

test("a dish is a craftsman's thing for no archetype, and no archetype makes it another's work", () => {
  for (const dish of DISHES) {
    assert.equal(isCraftsmanThing(dish), false, dish);
    for (const archetype of Object.keys(ARCHETYPES))
      assert.equal(
        isWorkOfAnother(dish, archetype),
        false,
        `${dish} for ${archetype}`,
      );
  }
});

const MAGE = "elementalMage";
const CRAFTSMAN = "craftsman";
const COOK = "cook";
const MEETING = "forestDeep";
const AFTER = "forestSaplings";
const SOUPS = [{ item: "berrySoup", count: 4 }];

test("a dish is opened into what its portions are cooked of, and one ingredient of two dishes is added up", () => {
  assert.deepEqual(rawListOf(SOUPS), [{ item: "berry", count: 12 }]);
  assert.deepEqual(
    rawListOf([
      { item: "berrySoup", count: 2 },
      { item: "mushroomsWithBerries", count: 1 },
      { item: "stick", count: 10 },
    ]),
    [
      { item: "berry", count: 7 },
      { item: "mushroom", count: 2 },
      { item: "stick", count: 10 },
    ],
  );
});

test("a stock gives one portion for each three berries, and what is short of a portion stays", () => {
  // decision: D-1292 "A dish that the list „Zabierz” of a program names (D-1023) is cooked by the balance instrument from its ingredients, which the stock brings out of the maps before in its place (D-477): one portion for each whole set of them, with no branch, no chance and no campfire, and none where an ingredient lacks."
  const stock = { chest: { berry: 10, stick: 2 }, chestPieces: [] };
  assert.deepEqual(makeFromStock(stock, SOUPS), {
    chest: { berry: 1, stick: 2, berrySoup: 3 },
    chestPieces: [],
  });
  assert.deepEqual(stock.chest, { berry: 10, stick: 2 });
});

test("a stock of one ingredient of two gives no portion", () => {
  const stock = { chest: { mushroom: 9 }, chestPieces: [] };
  assert.deepEqual(
    makeFromStock(stock, [{ item: "mushroomsWithBerries", count: 1 }]),
    stock,
  );
});

test("a dish stands on every map after the one that meets the cook for every archetype, and up to it for the cook alone", () => {
  // decision: D-1292 "It is cooked only for the maps that stand, in the order of the game maps' data, after the map where the player meets the cook; on that map and on those before it a dish leaves the list of a program of the mage or of the craftsman, and stays, uncooked, on that of the cook."
  const order = Object.keys(MAPS);
  for (const dish of DISHES)
    for (const mapId of order)
      for (const archetype of [MAGE, CRAFTSMAN, COOK])
        assert.equal(
          existsOnMap(dish, mapId, archetype),
          archetype === COOK || order.indexOf(mapId) > order.indexOf(MEETING),
          `${dish} on ${mapId} for ${archetype}`,
        );
});

// Catches a border written as a map's name.
test("moving the cook's figure moves the border from which a dish is made", () => {
  const moved = {
    ...MAPS,
    forestEdge: { ...MAPS.forestEdge, figure: MAPS[MEETING].figure },
    [MEETING]: { ...MAPS[MEETING], figure: undefined },
  };
  assert.equal(existsOnMap("berrySoup", "forest", MAGE), false);
  assert.equal(existsOnMap("berrySoup", "forest", MAGE, moved), true);
  assert.equal(existsOnMap("berrySoup", "forestEdge", MAGE, moved), false);
});

/** What a character of `archetype` starts on the map with, from a stock of `chest`, the four soups on its list. */
const chestOn = (mapId, archetype, chest) =>
  wornFromStock(
    { chest, chestPieces: [] },
    {
      list: namedList(SOUPS, [], mapId, archetype),
      gear: [],
      mapId,
      archetype,
    },
    {},
  ).chest;

test("after the map that meets the cook the stock is asked for berries and the character goes with the soups made of them", () => {
  // decision: D-1292 "The list of items a map keeps out (D-187) holds for the entry alone, so the ingredients of a dish are brought out and used also for a map that lets none of them in."
  assert.ok(MAPS[AFTER].keepsOut.includes("berry"), "precondition: no berry");
  for (const archetype of [MAGE, CRAFTSMAN]) {
    assert.deepEqual(rawNamedList(SOUPS, [], AFTER, {}, archetype), [
      { item: "berry", count: 12 },
    ]);
    assert.deepEqual(chestOn(AFTER, archetype, { berry: 13 }), {
      berry: 1,
      berrySoup: 4,
    });
  }
});

test("on the map that meets the cook the soups leave the list of the mage and the craftsman and stay uncooked on the cook's", () => {
  const berries = { berry: 12 };
  for (const archetype of [MAGE, CRAFTSMAN]) {
    assert.deepEqual(rawNamedList(SOUPS, [], MEETING, {}, archetype), []);
    assert.equal(chestOn(MEETING, archetype, berries).berrySoup, undefined);
    assert.equal(chestOn(MEETING, archetype, berries).berry, 12);
  }
  assert.deepEqual(rawNamedList(SOUPS, [], MEETING, {}, COOK), SOUPS);
  assert.equal(chestOn(MEETING, COOK, berries).berrySoup, undefined);
  assert.equal(chestOn(MEETING, COOK, berries).berry, 12);
});

// Catches the runs of a fed attempt that go without the soups their own program names.
test("a map run of the fed attempts goes with the soups cooked from what its chest holds, and only where they are made", () => {
  const candidate = {
    program: program({ take: [["berrySoup", 4]], groups: [] }),
    gear: [],
    archetype: CRAFTSMAN,
  };
  const state = makeState({
    chest: { berry: 8 },
    chestPieces: [],
    archetype: CRAFTSMAN,
  });
  const goesOn = (mapId) =>
    withThings(state, {
      ...candidate,
      standing: standingThings({ ...candidate, mapId }),
    }).team.chest.pieces;
  assert.deepEqual(goesOn(AFTER), { berry: 2, berrySoup: 2 });
  assert.deepEqual(goesOn(MEETING), { berry: 8 });
  assert.deepEqual(
    standingThings({ ...candidate, mapId: MEETING, archetype: COOK }),
    [],
  );
});

/** The dishes among the strings of `values`, in the order of `DISHES`. */
function dishesIn(...values) {
  const named = values.flatMap((value) => stringsOf(value));
  return DISHES.filter((dish) => named.includes(dish));
}

// The dishes each reference program holds in its trip plan, its gear or its rules; every other holds none.
const DISHES_HELD = {
  forestDeepSoup: ["berrySoup"],
  forestPackCook: ["berrySoup"],
  forestCrossroadsSoups: ["berrySoup"],
  forestUprootedMeat: ["berrySoup"],
  slopeHutTwoDishes: ["berrySoup", "mushroomsWithBerries"],
  wastelandWreckPemmican: ["pemmican"],
  forestSaplingsSoups: ["berrySoup"],
  slopeAlpSoups: ["berrySoup"],
};
// The dishes each asks the stock for, which are on its list „Zabierz”; every other asks for none.
const DISHES_ASKED = {
  wastelandWreckPemmican: ["pemmican"],
  forestSaplingsSoups: ["berrySoup"],
  slopeAlpSoups: ["berrySoup"],
};

test("beside the cook's programs only one written for Las — młodnik and one for Zbocze — hala hold a dish, and with the cook's one for Pustkowie — rozbity wóz they alone ask the stock for one", () => {
  // Catches a dish in the trip plan, the gear or the rules of another program, and a program that lost
  // its dish.
  const takesSoups = ["forestSaplingsSoups", "slopeAlpSoups"];
  for (const [id, each] of Object.entries(REFERENCE_PROGRAMS)) {
    assert.equal(
      Object.hasOwn(DISHES_HELD, id),
      REFERENCE_PROGRAM_ARCHETYPES[id] === COOK || takesSoups.includes(id),
      id,
    );
    assert.deepEqual(
      dishesIn(each, needsOf(id)).sort(),
      DISHES_HELD[id] ?? [],
      id,
    );
    assert.deepEqual(
      dishesIn(each.tripPlan.take, needsOf(id)).sort(),
      DISHES_ASKED[id] ?? [],
      id,
    );
  }
});
