import assert from "node:assert/strict";
import { isDeepStrictEqual } from "node:util";
import * as before from "./old-fixture.mjs";
import * as after from "../../tests/sim/saved-game-fixture.mjs";

assert.deepEqual(Object.keys(after), Object.keys(before));
for (const name of Object.keys(before))
  if (typeof before[name] !== "function" && !isDeepStrictEqual(before[name], after[name]))
    console.log("differs:", name);

// Undo the two moves on the old document: nothing else may differ.
const moved = structuredClone(before.DOCUMENT);
const program = moved.game.programs.find((p) => p.name === "Trzy czasowniki");
const { rules } = program.program.groups[0];
rules.push(...rules.splice(rules.findIndex((r) => r.id === 15), 2));
const { items } = moved.game.understanding;
items.splice(items.indexOf("stone"), 0, ...items.splice(items.indexOf("stew"), 1));
assert.deepEqual(after.DOCUMENT, moved);
console.log("DOCUMENT equals the old one with the two moves, nothing else");
