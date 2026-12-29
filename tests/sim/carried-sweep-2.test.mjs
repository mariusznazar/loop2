import { test } from "node:test";
import { sweepShareOf } from "./carried-sweep-fixture.mjs";

// invariant: saved-game-reader
// Fault: a value nobody thought of makes the reader throw, or give a game its last gate refuses, and
// the player cannot open the game until a fix.
test("no value a document can hold, at any place of share 2, throws out of the carrying, and the load takes each game it gives", () => {
  sweepShareOf(import.meta.url);
});
