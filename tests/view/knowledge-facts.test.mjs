// What the screen Wiedza writes under the name of an item and of the campfire (D-416, D-487): where each
// comes from and its base values, computed from the data. Every expected line is written out here from
// the data the case names, not computed by the code under test.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { actionFacts } from "../../dist/browser/view/knowledge-card-facts.js";
import {
  campfireBaseValues,
  campfireOrigins,
  itemBaseValues,
  itemOrigins,
} from "../../dist/browser/view/knowledge-facts.js";

const BASE = "Bazowo, bez wprawy i umiejętności: ";

/** `text` with each „_” a no-break space, the one that joins a number to its unit or noun. */
const joined = (text) => text.replaceAll("_", "\u00a0");

// Catches a way of coming that the line leaves out — the tiles of a map, the recipe, the loot of a
// creature — and a count of the recipe in the wrong form.
test("an item says where it comes from by each way the data give, and the campfire by „Wytwórz — ognisko” with its price", () => {
  // decision: D-487 "Where an item comes from — gathered from the tiles of maps by „Zbierz”, or taken from them by „Odłup” and „Rozłup” where it is a material of extraction alone (D-953), made by „Wytwórz” from the pieces of its recipe, left as the loot of a beaten attack by a creature — and what the campfire is made of by „Wytwórz — ognisko”, the game computes from the game's data, never from the text of a description."
  const cases = [
    ["berry", ["Skąd: Zbierz z kafelków mapy"]],
    ["driedBerry", ["Skąd: Wytwórz (3 jagody)"]],
    ["club", ["Skąd: Wytwórz (1 kamień, 1 patyk, 1 sznur)"]],
    ["wolfHide", ["Skąd: łup po pokonanym ataku — wilk"]],
  ];
  for (const [id, origins] of cases)
    assert.deepEqual(itemOrigins(id), origins, id);
  assert.deepEqual(campfireOrigins(), ["Skąd: Wytwórz — ognisko (6 patyków)"]);
});

// Catches a line of where an item comes from that is written once and not read from the data: a
// recipe changed in the data changes the line with it.
test("a recipe changed in the data changes the line of where its item comes from", () => {
  // decision: D-487 "Where an item comes from — gathered from the tiles of maps by „Zbierz”, or taken from them by „Odłup” and „Rozłup” where it is a material of extraction alone (D-953), made by „Wytwórz” from the pieces of its recipe, left as the loot of a beaten attack by a creature — and what the campfire is made of by „Wytwórz — ognisko”, the game computes from the game's data, never from the text of a description."
  const recipe = ITEMS.driedBerry.recipe;
  ITEMS.driedBerry.recipe = {
    uses: [
      { item: "berry", count: 5 },
      { item: "herb", count: 1 },
    ],
    minutes: 5,
  };
  try {
    assert.deepEqual(itemOrigins("driedBerry"), [
      "Skąd: Wytwórz (5 jagód, 1 zioło)",
    ]);
  } finally {
    ITEMS.driedBerry.recipe = recipe;
  }
});

// Catches a tool that shortens nothing written with „o 0 min szybciej” and the served action's name before
// it, a card that gives a zero the player does not feel, and a uses count left out with the minutes.
test("a tool that shortens nothing gives its uses and its making in its base values, with no minutes of shortening", () => {
  // decision: D-416 "The card holds the icon, the name and the description from the game's data and the facts its data hold, computed from those data: for an action its minutes, „Czas”, and what it uses, „Zużywa”; for an item and for the campfire where it comes from (D-487), „Skąd”, and its base values, each number the game's data hold for the thing that the player feels in the game; and for a creature the open maps it attacks on, „Skąd”, and what it leaves when beaten, „Łup”; each number with no practice or skill counted in, which the card says."
  const tool = ITEMS.stoneHatchet.tool;
  ITEMS.stoneHatchet.tool = { ...tool, shortening: 0 };
  try {
    assert.equal(
      itemBaseValues("stoneHatchet"),
      joined(
        `${BASE}wytrzymuje 30_użyć · Naostrz oddaje 10_użyć · wytwarzanie 15_min`,
      ),
    );
  } finally {
    ITEMS.stoneHatchet.tool = tool;
  }
});

// Catches a made-up tool whose data leave the shortening out, read as a missing number: its line must give
// its uses and its making, and the served action's name must not come before a minute that is not there.
test("a made-up tool whose data leave the shortening out gives its uses and its making, with no minutes", () => {
  // decision: D-416 "The card holds the icon, the name and the description from the game's data and the facts its data hold, computed from those data: for an action its minutes, „Czas”, and what it uses, „Zużywa”; for an item and for the campfire where it comes from (D-487), „Skąd”, and its base values, each number the game's data hold for the thing that the player feels in the game"
  ITEMS.madeUpTool = {
    ...ITEMS.stoneHatchet,
    tool: { uses: 27 },
  };
  try {
    assert.equal(
      itemBaseValues("madeUpTool"),
      joined(
        `${BASE}wytrzymuje 27_użyć · Naostrz oddaje 10_użyć · wytwarzanie 15_min`,
      ),
    );
  } finally {
    delete ITEMS.madeUpTool;
  }
});

// Catches a line that hides the name of an item the player has not discovered: the lines name the
// data's items whatever the Understanding holds, since they take no Understanding at all (D-487).
test("the line of where an item comes from names an item the player has not discovered", () => {
  // decision: D-487 "The line of where a thing comes from names the actions, items and creatures the data give whether or not the player has discovered them, and the Understanding does not change by it, as the page of a map does not change it (D-328)."
  assert.deepEqual(itemOrigins("driedBerry"), ["Skąd: Wytwórz (3 jagody)"]);
  assert.deepEqual(itemOrigins("wolfHide"), [
    "Skąd: łup po pokonanym ataku — wilk",
  ]);
  assert.deepEqual(itemOrigins("club"), [
    "Skąd: Wytwórz (1 kamień, 1 patyk, 1 sznur)",
  ]);
});

// Catches a number of the data left out of the line or another field read in its place, a value that
// takes in a bought branch, a decimal point in place of a comma, a count in the wrong form, a number
// parted from its unit or noun by a space a line may break at, the minutes of making the campfire left
// out, and a line for an item whose data hold no number the player feels.
test("an item and the campfire give their base values from the data, saying they are base, and an item with none gives no line", () => {
  // decision: D-416 "The card holds the icon, the name and the description from the game's data and the facts its data hold, computed from those data: for an action its minutes, „Czas”, and what it uses, „Zużywa”; for an item and for the campfire where it comes from (D-487), „Skąd”, and its base values, each number the game's data hold for the thing that the player feels in the game; and for a creature the open maps it attacks on, „Skąd”, and what it leaves when beaten, „Łup”; each number with no practice or skill counted in, which the card says"
  // decision: D-387 "These numbers are requirements of the game, held in its data (D-18), that tests of the simulation may expect"
  const cases = [
    ["berry", joined(`${BASE}+25_% sytości · jedzenie 5_min`)],
    [
      "driedBerry",
      joined(`${BASE}+75_% sytości · jedzenie 5_min · wytwarzanie 5_min`),
    ],
    [
      "stick",
      joined(
        `${BASE}w ognisku +20_min palenia · po zapaleniu pali się 3_min · grzeje 0,15_°C na minutę · 6_obrażeń na cios · wytrzymuje 8_ciosów`,
      ),
    ],
    ["moss", null],
    ["bandage", joined(`${BASE}+25_zdrowia · wytwarzanie 10_min`)],
    [
      "club",
      joined(
        `${BASE}12_obrażeń na cios · wytrzymuje 20_ciosów · Napraw oddaje 10_ciosów · wytwarzanie 15_min`,
      ),
    ],
    [
      "fiberCap",
      joined(
        `${BASE}−8_% chłodu · wytrzymuje 480_min noszenia · Załataj oddaje 120_min · wytwarzanie 10_min`,
      ),
    ],
    [
      "hideShield",
      joined(
        `${BASE}zdejmuje 2_obrażenia z ciosu · wytrzymuje 20_ciosów · wytwarzanie 15_min`,
      ),
    ],
    [
      "breastplate",
      joined(
        `${BASE}zdejmuje 2_obrażenia z ciosu · −10_% chłodu · wytrzymuje 40_ciosów · wytwarzanie 40_min`,
      ),
    ],
    [
      "stoneHatchet",
      joined(
        `${BASE}Zbierz — Patyk o 4_min szybciej · wytrzymuje 30_użyć · Naostrz oddaje 10_użyć · wytwarzanie 15_min`,
      ),
    ],
    ["hideCarrier", joined(`${BASE}+5_miejsc w plecaku · wytwarzanie 20_min`)],
  ];
  for (const [id, values] of cases)
    assert.equal(itemBaseValues(id), values, id);
  assert.equal(
    campfireBaseValues(),
    joined(
      `${BASE}pali się 60_min · grzeje 0,5_°C na minutę na swoim kafelku · zapalenie zużywa 2_patyki · wytwarzanie 20_min`,
    ),
  );
});

// Catches a dish whose line of where it comes from leaves out the cooking at a burning campfire or its pieces,
// and a dish whose base values leave out how long it works or by how much it slows the need it slows.
test("a dish says it is cooked of its pieces at a burning campfire, and its base values give how long it works and by how much it slows", () => {
  // decision: D-487 "A dish comes from „Ugotuj” on a burning campfire too, with the pieces of its dish (D-1023), and the game computes this from the game's data as well."
  // decision: D-1023 "Only the dish a character ate last works on it, from the moment it finishes eating it"
  // decision: D-1023 "„Zupa jagodowa” is cooked of 3 berries, gives 50 satiety, and for 180 game minutes satiety falls 50 % slower."
  assert.deepEqual(itemOrigins("berrySoup"), [
    "Skąd: Ugotuj (3 jagody) przy płonącym ognisku",
  ]);
  assert.deepEqual(itemOrigins("mossBrew"), [
    "Skąd: Ugotuj (3 mchy) przy płonącym ognisku",
  ]);
  assert.equal(
    itemBaseValues("berrySoup"),
    joined(
      `${BASE}+50_% sytości · jedzenie 5_min · działa 180_min · zwalnia spadek sytości o 50_%`,
    ),
  );
  assert.equal(
    itemBaseValues("mossBrew"),
    joined(
      `${BASE}+10_% sytości · jedzenie 5_min · działa 240_min · zwalnia stygnięcie ciała o 25_%`,
    ),
  );
});

// Catches meat whose card leaves out one of the carcasses it is dressed from, or writes both on one line.
test("meat says on a line of its own for each carcass that it comes from „Opraw”", () => {
  // decision: D-487 "Meat comes from „Opraw”, with a line of its own for each carcass that gives it, as „Skąd: Opraw (1 tusza wilka)”, and the game computes this from the game's data as well."
  assert.deepEqual(itemOrigins("meat"), [
    "Skąd: Opraw (1 tusza wilka)",
    "Skąd: Opraw (1 tusza niedźwiedzia)",
  ]);
});

// Catches a carcass whose card leaves out the places it takes in the backpack and the chest.
test("a carcass says how many places it takes", () => {
  // decision: D-416 "The card holds the icon, the name and the description from the game's data and the facts its data hold, computed from those data: for an action its minutes, „Czas”, and what it uses, „Zużywa”; for an item and for the campfire where it comes from (D-487), „Skąd”, and its base values, each number the game's data hold for the thing that the player feels in the game"
  for (const id of ["wolfCarcass", "bearCarcass"])
    assert.equal(itemBaseValues(id), joined(`${BASE}zajmuje 5_miejsc`), id);
});

// Catches a flint whose card gives a shortening it does not have, or drops its uses or its minutes of making.
test("the flint gives its uses and its minutes of making, with no minutes of shortening", () => {
  // decision: D-416 "The card holds the icon, the name and the description from the game's data and the facts its data hold, computed from those data: for an action its minutes, „Czas”, and what it uses, „Zużywa”; for an item and for the campfire where it comes from (D-487), „Skąd”, and its base values, each number the game's data hold for the thing that the player feels in the game"
  assert.equal(
    itemBaseValues("flint"),
    joined(`${BASE}wytrzymuje 20_użyć · wytwarzanie 10_min`),
  );
});

// Catches the price of „Skrzesaj — ognisko” missing from the card beside that of „Zapal — ognisko”, or written
// with a different count of its flint than the data give.
test("the card of each way of lighting the campfire gives its price in Zużywa, „Skrzesaj” beside „Zapal”", () => {
  // decision: D-363 "The rule panel shows beside an action what it costs, read from the game's data"
  // decision: D-416 "The card holds the icon, the name and the description from the game's data and the facts its data hold, computed from those data: for an action its minutes, „Czas”, and what it uses, „Zużywa”"
  assert.deepEqual(actionFacts("lightCampfire").facts[1], {
    name: "Zużywa",
    value: joined("2_patyki, 10_energii natury"),
  });
  assert.deepEqual(actionFacts("flintCampfire").facts[1], {
    name: "Zużywa",
    value: joined("2_patyki, 1_użycie krzesiwa"),
  });
});
