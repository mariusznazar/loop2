// What the screen Wiedza writes under the name of each thing of the Understanding (D-416, D-487): its
// description from the data, and for an item and the campfire where it comes from and its base values,
// computed from the data. Every expected line is written out here from the data the case names, not
// computed by the code under test.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { CAMPFIRE } from "../../dist/browser/sim/data/campfire.js";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { RESOURCES } from "../../dist/browser/sim/data/resources.js";
import { knownGroups } from "../../dist/browser/view/knowledge-lines.js";

/** An Understanding of the lists given, the others empty. */
const understanding = (lists = {}) => ({
  trees: [],
  actions: [],
  conditions: [],
  items: [],
  creatures: [],
  ...lists,
});

/** The thing keyed `key` among the groups of the left area of `held`. */
function thingOf(held, key) {
  const things = knownGroups(held).flatMap((group) => group.things);
  const found = things.find((thing) => thing.key === key);
  assert.ok(found !== undefined, `${key} stands on the screen`);
  return found;
}

const BASE = "Bazowo, bez wprawy i umiejętności: ";

// Catches a thing that shows its name again, or another thing's words, in place of its description,
// and an item that is a resource reading a description of its item row instead of its resource row.
test("each thing shows the description of its own row: an action, an item, a resource, the campfire and a creature", () => {
  // decision: D-416 "Under the name of each thing of the left area stands, always and with no click, its description from the game's data, and under the description of an item and of the campfire stands where it comes from (D-487)."
  const held = understanding({
    actions: ["explore"],
    items: ["campfire", "berry", "bandage"],
    creatures: ["wolf"],
  });
  assert.equal(
    thingOf(held, "explore").description,
    ACTIONS.explore.description,
  );
  assert.equal(thingOf(held, "berry").description, RESOURCES.berry.description);
  assert.equal(thingOf(held, "bandage").description, ITEMS.bandage.description);
  assert.equal(thingOf(held, "campfire").description, CAMPFIRE.description);
  assert.equal(thingOf(held, "wolf").description, CREATURES.wolf.description);
});

// Catches a way of coming that the line leaves out — the tiles of a map, the recipe, the loot of a
// creature — a count of the recipe in the wrong form, and an action or a creature given such a line.
test("an item says where it comes from by each way the data give, and the campfire by „Wytwórz — ognisko” with its price", () => {
  // decision: D-487 "Where an item comes from — gathered from the tiles of maps by „Zbierz”, made by „Wytwórz” from the pieces of its recipe, left as the loot of a beaten attack by a creature — and what the campfire is made of by „Wytwórz — ognisko”, the game computes from the game's data, never from the text of a description."
  const held = understanding({
    actions: ["explore", "gather", "craft"],
    items: ["berry", "driedBerry", "club", "wolfHide", "campfire"],
    creatures: ["wolf"],
  });
  const cases = [
    ["berry", ["Skąd: Zbierz z kafelków mapy"]],
    ["driedBerry", ["Skąd: Wytwórz (3 jagody)"]],
    ["club", ["Skąd: Wytwórz (1 kamień, 1 patyk, 1 sznur)"]],
    ["wolfHide", ["Skąd: łup po pokonanym ataku — wilk"]],
    ["campfire", ["Skąd: Wytwórz — ognisko (6 patyków)"]],
    ["explore", []],
    ["wolf", []],
  ];
  for (const [key, origins] of cases)
    assert.deepEqual(thingOf(held, key).origins, origins, key);
});

// Catches a line of where an item comes from that is written once and not read from the data: a
// recipe changed in the data changes the line with it.
test("a recipe changed in the data changes the line of where its item comes from", () => {
  // decision: D-487 "Where an item comes from — gathered from the tiles of maps by „Zbierz”, made by „Wytwórz” from the pieces of its recipe, left as the loot of a beaten attack by a creature — and what the campfire is made of by „Wytwórz — ognisko”, the game computes from the game's data, never from the text of a description."
  const held = understanding({ items: ["driedBerry"] });
  const recipe = ITEMS.driedBerry.recipe;
  ITEMS.driedBerry.recipe = {
    uses: [
      { item: "berry", count: 5 },
      { item: "herb", count: 1 },
    ],
    minutes: 5,
  };
  try {
    assert.deepEqual(thingOf(held, "driedBerry").origins, [
      "Skąd: Wytwórz (5 jagód, 1 zioło)",
    ]);
  } finally {
    ITEMS.driedBerry.recipe = recipe;
  }
});

// Catches a line that hides the name of an action, an item or a creature the player has not discovered,
// or a screen that brings them into the Understanding by naming them.
test("the line of where a thing comes from names an action, an item and a creature the player has not discovered, and changes no Understanding", () => {
  // decision: D-487 "The line of where a thing comes from names the actions, items and creatures the data give whether or not the player has discovered them, and the Understanding does not change by it, as the card of a map does not change it (D-328)."
  const held = understanding({ items: ["driedBerry", "wolfHide", "club"] });
  const before = structuredClone(held);
  assert.deepEqual(thingOf(held, "driedBerry").origins, [
    "Skąd: Wytwórz (3 jagody)",
  ]);
  assert.deepEqual(thingOf(held, "wolfHide").origins, [
    "Skąd: łup po pokonanym ataku — wilk",
  ]);
  assert.deepEqual(thingOf(held, "club").origins, [
    "Skąd: Wytwórz (1 kamień, 1 patyk, 1 sznur)",
  ]);
  assert.deepEqual(held, before);
});

// Catches a number of the data left out of the line or another field read in its place, a value that
// takes in a bought branch, a decimal point in place of a comma, a count in the wrong form, and a line
// for an item whose data hold no number the player feels.
test("an item and the campfire give their base values from the data, saying they are base, and an item with none gives no line", () => {
  // decision: D-416 "Under that an item and the campfire show their base values: each number the game's data hold for the thing that the player feels in the game, computed from those data, with no practice or skill counted in, which the line says."
  // decision: D-387 "These numbers are requirements of the game, held in its data (D-18), that tests of the simulation may expect"
  const held = understanding({
    items: [
      "berry",
      "driedBerry",
      "stick",
      "campfire",
      "moss",
      "bandage",
      "club",
      "fiberCap",
      "hideShield",
      "stoneHatchet",
      "hideCarrier",
    ],
  });
  const cases = [
    ["berry", `${BASE}+25 % sytości · jedzenie 5 min`],
    ["driedBerry", `${BASE}+75 % sytości · jedzenie 5 min · wytwarzanie 5 min`],
    [
      "stick",
      `${BASE}w ognisku +20 min palenia · po zapaleniu pali się 3 min · grzeje 0,15 °C na minutę · 6 obrażeń na cios · wytrzymuje 8 ciosów`,
    ],
    [
      "campfire",
      `${BASE}pali się 60 min · grzeje 0,5 °C na minutę na swoim kafelku · zapalenie zużywa 2 patyki`,
    ],
    ["moss", null],
    ["bandage", `${BASE}+25 zdrowia · wytwarzanie 10 min`],
    [
      "club",
      `${BASE}12 obrażeń na cios · wytrzymuje 20 ciosów · Napraw oddaje 10 ciosów · wytwarzanie 15 min`,
    ],
    [
      "fiberCap",
      `${BASE}−8 % chłodu · wytrzymuje 480 min noszenia · wytwarzanie 10 min`,
    ],
    [
      "hideShield",
      `${BASE}zdejmuje 2 obrażenia z ciosu · wytrzymuje 20 ciosów · wytwarzanie 15 min`,
    ],
    [
      "stoneHatchet",
      `${BASE}Zbierz — Patyk o 4 min szybciej · wytrzymuje 30 użyć · wytwarzanie 15 min`,
    ],
    ["hideCarrier", `${BASE}+5 miejsc w plecaku · wytwarzanie 20 min`],
  ];
  for (const [key, values] of cases)
    assert.equal(thingOf(held, key).values, values, key);
});

// Catches a base value given to an action or a creature, which have none on the screen.
test("an action and a creature give no line of where they come from and no base values", () => {
  const held = understanding({ actions: ["eat"], creatures: ["bear"] });
  for (const key of ["eat", "bear"]) {
    assert.deepEqual(thingOf(held, key).origins, [], key);
    assert.equal(thingOf(held, key).values, null, key);
  }
});
