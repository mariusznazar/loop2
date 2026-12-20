// The view lines of the chest and of the gear for a game state above a limit of the balance data, which
// the load admits (D-386): the share of the chest's cap reads as full and the blows left of a weapon
// counted in pieces read as exhausted, never as a negative number or a value out of its type. The lines
// that already bear such a state (the chest tiles' counts) stay as they are. Expected values are written
// out here from the data and the decision, not computed by the code under test (D-73).
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  chestShare,
  chestTiles,
} from "../../dist/browser/view/chest-lines.js";
import {
  mainHandWords,
  wearWords,
} from "../../dist/browser/view/gear-lines.js";

// Catches a share above 1 for a chest over its capacity of 60, such as 61 / 60 (no clamp to the cap), and a
// share that turns NaN or negative for a counter above the limit.
test("a chest above its capacity reads as full, with a share of 1 and no more", () => {
  // decision: D-386 "The simulation keeps the limits of the balance data at the move that would pass them, not the load, and a game state above such a limit reads as full or exhausted."
  assert.equal(chestShare({ pieces: { stick: 60 } }), 1);
  assert.equal(chestShare({ pieces: { stick: 61 } }), 1);
  assert.equal(chestShare({ pieces: { stick: 70, club: 5 } }), 1);
  assert.equal(chestShare({ pieces: { stick: 1000 } }), 1);
});

// Catches a wear above the blow limit of the weapon (stick: 8 blows) turning the blows left into a negative
// number, such as „Patyk — -1/8 ciosów”, in the words of the weapon in the main hand and in the count.
test("a weapon counted in pieces worn above its blow limit reads with no blow left, never a negative number", () => {
  // decision: D-386 "The simulation keeps the limits of the balance data at the move that would pass them, not the load, and a game state above such a limit reads as full or exhausted."
  assert.equal(wearWords("stick", { stick: 9 }), "Patyk — 0/8 ciosów");
  assert.equal(wearWords("stick", { stick: 20 }), "Patyk — 0/8 ciosów");
  assert.equal(
    mainHandWords("stick", null, { stick: 9 }),
    "Patyk — 0/8 ciosów",
  );
});

// Catches a line that already bears an over-limit state changing with this change: the count of the chest
// tile above the capacity is the stored count, and the weapon at exactly its limit already reads exhausted.
test("the lines that already bear a state above a limit stay as they are: the chest tile shows the stored count, and a weapon at its limit reads 0 left", () => {
  // decision: D-386 "The simulation keeps the limits of the balance data at the move that would pass them, not the load, and a game state above such a limit reads as full or exhausted."
  assert.deepEqual(chestTiles({ pieces: { stick: 61 } }, []), [
    {
      item: "stick",
      count: 61,
      piece: null,
      title: "Patyk",
      label: "patyk: 61",
    },
  ]);
  assert.equal(wearWords("stick", { stick: 8 }), "Patyk — 0/8 ciosów");
});
