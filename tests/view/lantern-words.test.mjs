// The words of a lantern (D-467, D-340, D-1016): its name and details in the chest, where each lantern
// has a tile of its own, the uses it has left in them, the facts of its page in Wiedza with its uses
// and its price, and the entry of the chronicle when a lighting takes its last use. The pieces and the
// data are written out by hand, so each case states the words it expects (D-73).
import assert from "node:assert/strict";
import { test } from "node:test";
import { chestTiles } from "../../dist/browser/view/chest-lines.js";
import { eventEntry } from "../../dist/browser/view/chronicle-entries.js";
import {
  pieceNumbers,
  pieceWords,
} from "../../dist/browser/view/gear-lines.js";
import {
  itemBaseValues,
  itemOrigins,
} from "../../dist/browser/view/knowledge-facts.js";

/** A lantern of the chest or of the backpack that has borne `wear` of its 20 uses (D-1016). */
const lantern = (wear) => ({
  kind: "lantern",
  numbers: { uses: 20 },
  wear,
});

test("a lantern reads „Latarenka — {n}/20 użyć” from the uses it has left", () => {
  // decision: D-467 "A lantern gives „Latarenka — {n}/20 użyć” where a flint gives its uses"
  assert.equal(pieceWords(lantern(0)), "Latarenka — 20/20 użyć");
  assert.equal(pieceWords(lantern(6)), "Latarenka — 14/20 użyć");
});

test("the numbers of a lantern give its uses alone, with no damage and no shortening", () => {
  // decision: D-467 "A lantern gives „Latarenka — {n}/20 użyć” where a flint gives its uses"
  assert.equal(pieceNumbers(lantern(6)), "14/20 użyć");
});

test("a lantern that has borne more than its uses reads 0 left, never a negative count", () => {
  // A piece worn past its limit, which a loaded document may hold (D-386), reads 0.
  // decision: D-467 "A lantern gives „Latarenka — {n}/20 użyć”"
  assert.equal(pieceWords(lantern(25)), "Latarenka — 0/20 użyć");
});

test("the chest gives each lantern a tile of its own, named with its uses", () => {
  // Each lantern has a tile of its own, named with its uses (D-467).
  // decision: D-467 "A lantern gives „Latarenka — {n}/20 użyć” where a flint gives its uses"
  const tiles = chestTiles({ pieces: {} }, [lantern(0), lantern(6)]);
  assert.deepEqual(
    tiles.map(({ label, title, count }) => ({ label, title, count })),
    [
      {
        label: "Latarenka — 20/20 użyć",
        title: "Latarenka — 20/20 użyć",
        count: null,
      },
      {
        label: "Latarenka — 14/20 użyć",
        title: "Latarenka — 14/20 użyć",
        count: null,
      },
    ],
  );
});

test("the page of the lantern in Wiedza says its uses among its facts", () => {
  // decision: D-1016 "Its uses are fixed: neither chance nor the level of the mage nor a branch changes them."
  assert.match(itemBaseValues("lantern"), /wytrzymuje 20\u00a0użyć/);
});

test("the page of the lantern in Wiedza holds its price of 40 energii natury", () => {
  // The price of the lantern is its recipe's nature energy, which a making takes (D-1004).
  // decision: D-1004 "A thing whose recipe takes nature energy, as the lantern does, is begun only by a character that has that energy"
  const origins = itemOrigins("lantern");
  assert.ok(
    origins.some((line) => line.includes("40 energii natury")),
    `no origin line with the price of 40 energii natury: ${JSON.stringify(origins)}`,
  );
});

test("the break of a lantern is an entry in the words of a broken flint: „Latarenka pękła”", () => {
  // decision: D-340 "That of a lantern (D-1016) reads „Latarenka pękła” likewise."
  const entry = eventEntry(
    { kind: "pieceBroke", minute: 61, item: "lantern" },
    null,
  );
  assert.equal(entry.text, "Latarenka pękła");
  assert.equal(entry.minute, 61);
});
