// The tiles of the chest, its share of the cap, and the facts of an item's details (D-503, D-475, D-474,
// D-184, D-416, D-487): pure functions of the chest, its pieces and the data. The expected values are
// written out here from the data and the decisions, not computed by the code under test (D-73). The facts
// are compared with the lines the screen Wiedza writes (knowledge-facts.ts), which the code under test
// does not compute.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import {
  chestShare,
  chestTiles,
  itemFacts,
} from "../../dist/browser/view/chest-lines.js";
import {
  itemBaseValues,
  itemOrigins,
} from "../../dist/browser/view/knowledge-facts.js";

/** A club of the data as the chest keeps it: its damage, its blows and the wear the blows it has borne. */
const club = (wear, numbers = { damage: 12, blows: 20 }) => ({
  kind: "club",
  numbers,
  wear,
});

// Catches a counted item listed in the order its keys were written in the chest instead of the order of
// the data (stick before berry in the data, berry written first here), a piece missing its own tile, and
// the pieces of one kind taken in another order than the one they came into the chest.
test("the tiles give each counted item once with its count in the order of the data, and each piece on its own in the order the pieces came in", () => {
  // decision: D-474 "The chest and the backpack keep the pieces of a kind kept piece by piece in the order they came into them"
  const first = club(6);
  const second = club(2, { damage: 14, blows: 22 });
  assert.deepEqual(
    chestTiles({ pieces: { berry: 2, stick: 4 } }, [first, second]),
    [
      {
        item: "stick",
        count: 4,
        piece: null,
        title: "Patyk",
        label: "patyk: 4",
      },
      {
        item: "berry",
        count: 2,
        piece: null,
        title: "Jagoda",
        label: "jagoda: 2",
      },
      {
        item: "club",
        count: null,
        piece: first,
        title: "Tłuk — 14/20 ciosów, 12 obrażeń",
        label: "Tłuk — 14/20 ciosów, 12 obrażeń",
      },
      {
        item: "club",
        count: null,
        piece: second,
        title: "Tłuk — 20/22 ciosów, 14 obrażeń",
        label: "Tłuk — 20/22 ciosów, 14 obrażeń",
      },
    ],
  );
});

// Catches a tile for an item the chest holds none of, and a line that appears for an empty chest.
test("a chest holding nothing gives no tile, and an item counted at zero gives none", () => {
  assert.deepEqual(chestTiles({ pieces: {} }, []), []);
  assert.deepEqual(chestTiles({ pieces: { stick: 0 } }, []), []);
});

// Catches a share that counts the pieces of the kinds kept piece by piece twice: the counts of the chest
// already hold one for each piece of such a kind (two clubs make `club: 2`), so a chest of 4 sticks and two
// clubs holds 6 pieces of its cap of 60, the number the counter under the name of the tab reads, and not 8.
test("the share of the chest is the pieces of all items together over its cap of 60, the pieces of the kinds kept piece by piece counted once", () => {
  // decision: D-184 "Siedziba shows the chest's capacity as the counter „{pieces} / {cap}” under the name of the tab „Skrzynka”"
  assert.equal(chestShare({ pieces: { stick: 4, club: 2 } }), 6 / 60);
  assert.equal(chestShare({ pieces: { stick: 12 } }), 12 / 60);
  assert.equal(chestShare({ pieces: {} }), 0);
});

// Catches the facts cut at the wrong colon, a name joined back with a different separator, and a word of
// the screen Wiedza lost on the way to the pair. The expected pairs are written out from the data: a stick
// is gathered from the tiles of maps, and as fuel, a thing to light and a weapon it gives the numbers below.
test("the facts of a stick are where it comes from and its base values, each split at its first colon", () => {
  // decision: D-416 "The card holds the icon, the name and the description from the game's data and the facts its data hold, computed from those data: for an action its minutes, „Czas”, and what it uses, „Zużywa”; for an item and for the campfire where it comes from (D-487), „Skąd”"
  assert.deepEqual(itemFacts("stick"), [
    { name: "Skąd", value: "Zbierz z kafelków mapy" },
    {
      name: "Bazowo, bez wprawy i umiejętności",
      value:
        "w ognisku +20 min palenia · po zapaleniu pali się 3 min · grzeje 0,15 °C na minutę · 6 obrażeń na cios · wytrzymuje 8 ciosów",
    },
  ]);
});

// Catches a pair built from a line of the screen Wiedza that is dropped, split twice, or added where the
// screen writes none. The lines are those the screen Wiedza writes for each item, and no item is left out.
test("for each item the pairs are the lines the screen Wiedza writes, split at the first colon, none lost and none added", () => {
  // decision: D-487 "The line of where a thing comes from names the actions, items and creatures the data give"
  // decision: D-503 "The details hold the icon and the name of the item, how many of it the chest holds, its description, where it comes from and its base values as the screen Wiedza gives them for that item (D-416)"
  for (const id of Object.keys(ITEMS)) {
    const lines = [...itemOrigins(id), itemBaseValues(id)].filter(
      (line) => line !== null,
    );
    assert.deepEqual(
      itemFacts(id).map(({ name, value }) => `${name}: ${value}`),
      lines,
      `the facts of ${id}`,
    );
  }
});
