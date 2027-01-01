// The unsaved changes of a copy kept as a new program (D-546, D-169). Expectations are written out
// here from the decisions in foundations/decisions.md, not from the code under test.
import assert from "node:assert/strict";
import { test } from "node:test";
import { keepCopy } from "../../dist/browser/sim/kept-copy.js";
import { programFromRules } from "./program-fixture.mjs";

const ALWAYS = { kind: "always" };
const rule = (condition, action) => ({ condition, action });
const EXPLORING = programFromRules(rule(ALWAYS, { kind: "explore" }));
const WANDERING = programFromRules(rule(ALWAYS, { kind: "wander" }));

const saved = (id, name, program) => ({
  id,
  name,
  kind: "map",
  program,
  contentRevision: 0,
});
const LIST = [saved(1, "Program", WANDERING), saved(2, "Las", WANDERING)];

test("a copy that differs from its base is kept at the end of the list as „Las (z wyprawy)”, under the next number, at content revision 0", () => {
  // decision: D-169 "A program kept from the copy of a map run that the game closes (D-546) is named „{name} (z wyprawy)”, {name} being the name of the copy's program or the name that program had when it was deleted, and, where that name is taken, the whole name, a space and „(n)” as above."
  // decision: D-546 "Where the copy of the closed manual map run holds unsaved changes by the game's own measure (D-171, D-168), the game keeps it as a new program at the end of the list, named as D-169 gives, at the content revision 0; its program stays untouched, it is assigned to no character, and the notice or the sentence above the game names it."
  const copy = {
    program: EXPLORING,
    programId: 2,
    deletedName: null,
    base: WANDERING,
  };
  const kept = keepCopy(LIST, 3, copy, "run");
  assert.equal(kept.name, "Las (z wyprawy)");
  assert.deepEqual(kept.programs, [
    ...LIST,
    saved(3, "Las (z wyprawy)", EXPLORING),
  ]);
  assert.equal(kept.nextProgramId, 4);
});

test("the copy kept leaves its source program on the list as it was", () => {
  // decision: D-546 "Where the copy of the closed manual map run holds unsaved changes by the game's own measure (D-171, D-168), the game keeps it as a new program at the end of the list, named as D-169 gives, at the content revision 0; its program stays untouched, it is assigned to no character, and the notice or the sentence above the game names it."
  const copy = {
    program: EXPLORING,
    programId: 2,
    deletedName: null,
    base: WANDERING,
  };
  const kept = keepCopy(LIST, 3, copy, "run");
  assert.deepEqual(kept.programs[1], saved(2, "Las", WANDERING));
  assert.deepEqual(LIST, [
    saved(1, "Program", WANDERING),
    saved(2, "Las", WANDERING),
  ]);
});

test("a copy equal to its base, with its program on the list, adds nothing", () => {
  // decision: D-546 "Where the copy of the closed manual map run holds unsaved changes by the game's own measure (D-171, D-168), the game keeps it as a new program at the end of the list, named as D-169 gives, at the content revision 0; its program stays untouched, it is assigned to no character, and the notice or the sentence above the game names it."
  const copy = {
    program: WANDERING,
    programId: 2,
    deletedName: null,
    base: WANDERING,
  };
  const kept = keepCopy(LIST, 3, copy, "run");
  assert.equal(kept.name, null);
  assert.deepEqual(kept.programs, LIST);
  assert.equal(kept.nextProgramId, 3);
});

test("a copy whose program was deleted is kept under the name that program had, even where it equals its base", () => {
  // decision: D-169 "A program kept from the copy of a map run that the game closes (D-546) is named „{name} (z wyprawy)”, {name} being the name of the copy's program or the name that program had when it was deleted, and, where that name is taken, the whole name, a space and „(n)” as above."
  const copy = {
    program: EXPLORING,
    programId: null,
    deletedName: "Las",
    base: EXPLORING,
  };
  const kept = keepCopy([saved(1, "Program", WANDERING)], 2, copy, "run");
  assert.equal(kept.name, "Las (z wyprawy)");
  assert.deepEqual(kept.programs, [
    saved(1, "Program", WANDERING),
    saved(2, "Las (z wyprawy)", EXPLORING),
  ]);
  assert.equal(kept.nextProgramId, 3);
});

test("a taken name is numbered with a space and „(n)” for the smallest free n from 2", () => {
  // decision: D-169 "A program kept from the copy of a map run that the game closes (D-546) is named „{name} (z wyprawy)”, {name} being the name of the copy's program or the name that program had when it was deleted, and, where that name is taken, the whole name, a space and „(n)” as above."
  const listed = [...LIST, saved(3, "Las (z wyprawy)", WANDERING)];
  const copy = {
    program: EXPLORING,
    programId: 2,
    deletedName: null,
    base: WANDERING,
  };
  const kept = keepCopy(listed, 4, copy, "run");
  assert.equal(kept.name, "Las (z wyprawy) (2)");
  assert.deepEqual(
    kept.programs.at(-1),
    saved(4, "Las (z wyprawy) (2)", EXPLORING),
  );
  assert.equal(kept.nextProgramId, 5);
});

test("a copy with no name the game can read takes the name of a new program in its place", () => {
  // decision: D-169 "Where a carried program or such a copy has no name the game can read, the name of a new program stands in for it."
  const copy = {
    program: EXPLORING,
    programId: null,
    deletedName: null,
    base: WANDERING,
  };
  const kept = keepCopy([saved(1, "Program", WANDERING)], 2, copy, "run");
  assert.equal(kept.name, "Program 2 (z wyprawy)");
  assert.deepEqual(
    kept.programs.at(-1),
    saved(2, "Program 2 (z wyprawy)", EXPLORING),
  );
});

// decision: D-169 "One kept from the copy of a journey is named by the same rule with „(z podróży)” in place of „(z wyprawy)”."
test("the copy of a journey is kept as „Las (z podróży)”, and where that name is taken as „Las (z podróży) (2)”", () => {
  const copy = {
    program: EXPLORING,
    programId: 2,
    deletedName: null,
    base: WANDERING,
  };
  const kept = keepCopy(LIST, 3, copy, "journey");
  assert.equal(kept.name, "Las (z podróży)");
  assert.deepEqual(
    kept.programs.at(-1),
    saved(3, "Las (z podróży)", EXPLORING),
  );
  const again = keepCopy(kept.programs, 4, copy, "journey");
  assert.equal(again.name, "Las (z podróży) (2)");
});
