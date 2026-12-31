// The tiles of the chest and its share of the cap (D-503, D-475, D-474, D-184): pure functions of the chest,
// its pieces and the data. The expected values are written out here from the data and the decisions, not
// computed by the code under test (D-73).
import assert from "node:assert/strict";
import { test } from "node:test";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { chestShare, chestTiles } from "../../dist/browser/view/chest-lines.js";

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
// clubs takes 6 places of its cap of 60, the number the counter under the name of the tab reads, and not 8.
test("the share of the chest is the places all items take together over its cap of 60, the pieces of the kinds kept piece by piece counted once", () => {
  // decision: D-184 "Siedziba shows the chest's capacity as the counter „{places} / {cap}” under the name of the tab „Skrzynka”"
  assert.equal(chestShare({ pieces: { stick: 4, club: 2 } }), 6 / 60);
  assert.equal(chestShare({ pieces: { stick: 12 } }), 12 / 60);
  assert.equal(chestShare({ pieces: {} }), 0);
});

// Catches a bar filled by the pieces of the chest where its things take places: one thing of 5 places and
// 2 berries take 7 places of the 60, not 3.
test("the share of the chest counts the places its things take, a thing of 5 places as 5", (t) => {
  // decision: D-184 "Siedziba shows the chest's capacity as the counter „{places} / {cap}” under the name of the tab „Skrzynka”, such as „12 / 60”, {places} being the places its things take together, and at the top of that tab as a bar of how full the chest is"
  ITEMS.wolfHide.places = 5;
  t.after(() => delete ITEMS.wolfHide.places);
  assert.equal(chestShare({ pieces: { wolfHide: 1, berry: 2 } }), 7 / 60);
});
