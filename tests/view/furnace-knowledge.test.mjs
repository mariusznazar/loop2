// What the screen Wiedza and the end window tell of the furnace (D-992, D-487, D-368): the card of the
// furnace, where a thing of the furnace comes from, and the walk to the furnace among the minutes on the
// way. Every expected value is written out here from the data the case names, not computed by the code
// under test. The card is drawn on jsdom through tests/view/page-document.mjs (D-264).
import { assert, inAct, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { MINUTE_KINDS } from "../../dist/browser/sim/run-record.js";
import {
  timeShares,
  tripRows,
} from "../../dist/browser/view/end-window-lines.js";
import { KnowledgeCard } from "../../dist/browser/view/knowledge-card.js";
import { itemOrigins } from "../../dist/browser/view/knowledge-facts.js";

/** `text` with each „_” a no-break space, the one that joins a number to its unit or noun. */
const joined = (text) => text.replaceAll("_", "\u00a0");

// Catches a card of the furnace with no facts, with a number other than the data's (2 sticks, 60 minutes,
// 0.5 degrees a minute), or with a „Skąd”: the furnace is made of nothing.
// decision: D-487 "The furnace holds such a description in its own row too, and its lighting, its minutes and its warmth the game computes from the data as well (D-992)."
test("the card of the furnace shows the minutes it burns, how much it warms and what its lighting uses up", async () => {
  // decision: D-416 "The furnace stands among the items with base values alone."
  await withPage(async ({ document }) => {
    const host = document.createElement("div");
    document.body.append(host);
    const root = createRoot(host);
    await inAct(() =>
      root.render(
        createElement(KnowledgeCard, {
          thing: { kind: "furnace" },
          solvedMaps: [],
        }),
      ),
    );
    const text = (selector) =>
      [...host.querySelectorAll(selector)].map((node) => node.textContent);
    assert.deepEqual(text(".item-details-name"), ["Piec"]);
    assert.deepEqual(text(".item-details-facts dt"), [
      "Bazowo, bez wprawy i umiejętności",
    ]);
    assert.deepEqual(text(".item-details-facts dd"), [
      joined(
        "pali się 60_min · grzeje 0,5_°C na minutę na swoim kafelku · zapalenie zużywa 2_patyki",
      ),
    ]);
    assert.deepEqual(text(".item-details-closing"), []);
    await inAct(() => root.unmount());
  });
});

// Catches a thing of the furnace told as made anywhere, and a thing of no workplace told as made at the
// furnace.
test("a sword is told to be made at a burning furnace, and a rope is not", () => {
  assert.deepEqual(itemOrigins("sword"), [
    "Skąd: Wytwórz (6 rud, 1 sznur) przy płonącym piecu",
  ]);
  assert.deepEqual(itemOrigins("rope"), ["Skąd: Wytwórz (3 włókna)"]);
});

// Catches the walk to the furnace left out of „W drodze”, in the bar of time and in the line of the trip.
test("the minutes of the walk to the furnace count as the way, „W drodze”", () => {
  // decision: D-368 "Each section of why stands only where it has content"
  const run = {
    enteredWith: [],
    tiles: [],
    minutesByAction: {
      ...Object.fromEntries(MINUTE_KINDS.map((kind) => [kind, 0])),
      walkToFurnace: 3,
      walkTo: 1,
    },
  };
  assert.deepEqual(timeShares(run), [{ label: "W drodze", percent: 100 }]);
  assert.equal(tripRows(run).at(-1), "w drodze 4 min");
});
