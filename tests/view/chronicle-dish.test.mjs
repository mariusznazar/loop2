// The entry of a dish that another dish replaced while it still worked (D-344, D-1022): the event
// the simulation gives is turned into the words of the chronicle's kind „Świat”, with the verb in the
// gender of the dish's name in the data. The dish names are the data's, so each case states the words
// it expects by hand (D-73).
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  eventEntries,
  eventEntry,
} from "../../dist/browser/view/chronicle-entries.js";

const replaced = (item, minute = 12) => ({
  kind: "dishReplaced",
  minute,
  item,
});

// Catches an entry missing for a replaced dish, or one in the wrong kind or role, or one at the wrong
// minute.
test("a feminine dish replaced while it works gives „Zupa jagodowa przestała działać” in the kind „Świat” and the role text", () => {
  // decision: D-344 "„Zupa jagodowa przestała działać” or „Gorący wywar z mchu przestał działać” stands there too, in `text`, when another dish takes the place of one still working (D-1022)"
  assert.deepEqual(eventEntry(replaced("berrySoup"), null), {
    kind: "world",
    minute: 12,
    text: "Zupa jagodowa przestała działać",
    role: "text",
  });
});

// Catches the feminine verb „przestała” given to the masculine name „wywar”, a gender mistake.
test("a masculine dish replaced while it works gives „Gorący wywar z mchu przestał działać”", () => {
  // decision: D-344 "„Zupa jagodowa przestała działać” or „Gorący wywar z mchu przestał działać” stands there too, in `text`, when another dish takes the place of one still working (D-1022)"
  assert.deepEqual(eventEntry(replaced("mossBrew", 40), null), {
    kind: "world",
    minute: 40,
    text: "Gorący wywar z mchu przestał działać",
    role: "text",
  });
});

// Catches an entry given twice, or none, when the chronicle reads the event through `eventEntries`.
test("the chronicle gives one entry for a replaced dish, in the same words", () => {
  // decision: D-344 "„Zupa jagodowa przestała działać” or „Gorący wywar z mchu przestał działać” stands there too, in `text`, when another dish takes the place of one still working (D-1022)"
  assert.deepEqual(eventEntries(replaced("berrySoup"), null), [
    {
      kind: "world",
      minute: 12,
      text: "Zupa jagodowa przestała działać",
      role: "text",
    },
  ]);
});
