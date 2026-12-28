// The words of a lantern (D-467, D-344, D-1016): its name and details in the chest, where each lantern
// has a tile of its own, the minutes it has left in them, the facts of its page in Wiedza with its
// minutes and its price, and the entry of the chronicle when a lantern of the backpack goes out. The
// pieces and the data are written out by hand, so each case states the words it expects (D-73).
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

/** A lantern of the chest or of the backpack with `minutes` left out of its 360 (D-1016). */
const lantern = (wear) => ({
  kind: "lantern",
  numbers: { minutes: 360 },
  wear,
});

test("a lantern reads „Latarenka — {n}/360 min” from the minutes it has left", () => {
  // decision: D-467 "A lantern gives „Latarenka — {n}/360 min” where a flint gives its uses"
  assert.equal(pieceWords(lantern(0)), "Latarenka — 360/360 min");
  assert.equal(pieceWords(lantern(60)), "Latarenka — 300/360 min");
});

test("the numbers of a lantern give its minutes alone, with no damage and no shortening", () => {
  // decision: D-467 "A lantern gives „Latarenka — {n}/360 min” where a flint gives its uses"
  assert.equal(pieceNumbers(lantern(60)), "300/360 min");
});

test("a lantern that has burned all its minutes reads 0 left, never a negative count", () => {
  // A piece worn past its limit, which a loaded document may hold (D-386), reads 0.
  // decision: D-467 "A lantern gives „Latarenka — {n}/360 min”"
  assert.equal(pieceWords(lantern(400)), "Latarenka — 0/360 min");
});

test("the chest gives each lantern a tile of its own, named with its minutes", () => {
  // Each lantern has a tile of its own, named with its minutes (D-467).
  // decision: D-1016 "It starts with 360 minutes, of which each game minute of a map run that carries it takes one."
  const tiles = chestTiles({ pieces: {} }, [lantern(0), lantern(60)]);
  assert.deepEqual(
    tiles.map(({ label, title, count }) => ({ label, title, count })),
    [
      {
        label: "Latarenka — 360/360 min",
        title: "Latarenka — 360/360 min",
        count: null,
      },
      {
        label: "Latarenka — 300/360 min",
        title: "Latarenka — 300/360 min",
        count: null,
      },
    ],
  );
});

test("the page of the lantern in Wiedza says its minutes among its facts", () => {
  // The page of the lantern in Wiedza states its minutes among its facts (D-1016).
  // decision: D-1016 "It starts with 360 minutes, of which each game minute of a map run that carries it takes one."
  assert.match(itemBaseValues("lantern"), /pali się 360\u00a0min/);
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

test("a lantern of the backpack that goes out is an entry of the kind „Świat”: „Latarenka zgasła”, in text", () => {
  // decision: D-344 "„Latarenka zgasła” stands there too, in `text`, when a lantern in the backpack of a map run has no minutes left (D-1016)."
  assert.deepEqual(
    eventEntry({ kind: "lanternWentOut", minute: 61, item: "lantern" }, null),
    { kind: "world", minute: 61, text: "Latarenka zgasła", role: "text" },
  );
});
