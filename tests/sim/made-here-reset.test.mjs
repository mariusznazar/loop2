// What ends the count of pieces made on a map run (D-131, D-136 in foundations/decisions.md): a change
// of the program rules or groups of the copy, a discard of such changes and every switch of program
// take the mark off the pieces in the backpack and the gear and empty the counts, the pieces staying;
// a change of the trip plan alone, a save of the copy, an edit of a saved program, cold, hunger and an
// ended run leave them. The cases depend on no order map of the data: they write the marks and counts
// into the map run by hand, and the one case that makes a piece stands a made-up order in place of Las.
import assert from "node:assert/strict";
import { test } from "node:test";
import * as game from "../../dist/browser/sim/game.js";
import { countMadeHere } from "../../dist/browser/sim/made-here.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import * as programs from "../../dist/browser/sim/programs.js";
import { withLaidMap } from "./laid-map.mjs";
import {
  addRule,
  editedProgram,
  programFromRules,
  renameFirstGroup,
} from "./program-fixture.mjs";
import { newKnowingGame, withEdgeSolved } from "./understanding-fixture.mjs";

const BASE = programFromRules({
  condition: { kind: "always" },
  action: { kind: "explore" },
});
const T = 1760000000000;

const hatchet = { ...pieceOfKind("stoneHatchet"), madeHere: true };
const cap = { ...pieceOfKind("fiberCap"), madeHere: true };

function freeze(value) {
  if (value && typeof value === "object") {
    for (const child of Object.values(value)) freeze(child);
    Object.freeze(value);
  }
  return value;
}

/** A map run of Las under BASE; program 2 holds other rules and program 3 the rules of BASE. */
function sent() {
  let state = game.createCharacter(
    withEdgeSolved(newKnowingGame()),
    "Ala",
  ).state;
  state = game.setProgram(state, structuredClone(BASE)).state;
  state = programs.createProgram(state).state;
  state = programs.createProgram(state).state;
  state = programs.editProgram(state, 3, structuredClone(BASE)).state;
  return game.send(state, { mapId: "forest", characterId: 1, programId: 1 }, T)
    .state;
}

/** `state` whose map run holds a made hatchet in the backpack, a made cap worn and two made cords. */
function withMade(state) {
  const { character } = state.run;
  return {
    ...state,
    run: {
      ...state.run,
      madeHereCounts: { rope: 2 },
      character: {
        ...character,
        backpack: { ...character.backpack, stoneHatchet: 1, rope: 2 },
        backpackPieces: [hatchet],
        gear: { ...character.gear, head: "fiberCap" },
        gearPieces: { ...character.gearPieces, head: cap },
      },
    },
  };
}

const counted = (state) =>
  ["stoneHatchet", "fiberCap", "rope"].map((item) =>
    countMadeHere(state.run.character, state.run.madeHereCounts, item),
  );

/** Nothing counts, and the hatchet, the cap and the two cords are still with the character. */
function assertReset(state, name) {
  assert.deepEqual(counted(state), [0, 0, 0], name);
  assert.deepEqual(state.run.madeHereCounts, {}, name);
  const { backpack, backpackPieces, gearPieces } = state.run.character;
  assert.deepEqual(backpackPieces, [pieceOfKind("stoneHatchet")], name);
  assert.deepEqual(gearPieces.head, pieceOfKind("fiberCap"), name);
  assert.equal(backpack.rope, 2, name);
  assert.equal(backpack.stoneHatchet, 1, name);
}

const changedRules = editedProgram(BASE, addRule);
const renamed = editedProgram(BASE, renameFirstGroup);

/** `state` after a change of the copy's rules, holding made pieces anew, ready for a discard. */
function changedWithMade(state) {
  return withMade(game.setProgram(state, structuredClone(changedRules)).state);
}

test("precondition: the hatchet, the cap and the two cords count before any step", () => {
  assert.deepEqual(counted(withMade(sent())), [1, 1, 2]);
});

test("a change of rules or groups, a discard of it and every switch end the count, the pieces staying", () => {
  // decision: D-131 "Each such edit, discard and switch, the switch to a program that holds the same rules included, sets to zero also the count of the pieces made or extracted on the map (D-136)"
  // decision: D-136 "Of the pieces of an item made there, and of a material extracted there, it counts those the character still has at the completion, in the backpack or in the gear, so that a piece used up, broken or thrown away counts no more; and every change or switch of the program that sets the streak to zero sets the count of these pieces to zero too, the pieces made or extracted before it staying with the character and counting nothing."
  const steps = {
    "a rule added": [
      withMade,
      (state) => game.setProgram(state, structuredClone(changedRules)),
    ],
    "a group renamed": [
      withMade,
      (state) => game.setProgram(state, structuredClone(renamed)),
    ],
    "a discard": [
      changedWithMade,
      (state) => programs.discardCopyChanges(state),
    ],
    "a switch to other rules": [
      withMade,
      (state) => programs.switchProgram(state, 2),
    ],
    "a switch to the same rules": [
      withMade,
      (state) => programs.switchProgram(state, 3),
    ],
  };
  for (const [name, [prepare, step]] of Object.entries(steps)) {
    const state = freeze(prepare(sent()));
    assertReset(step(state).state, name);
  }
});

test("a change of the trip plan alone, a save of the copy and an edit of a saved program leave the count", () => {
  // decision: D-131 "Each such edit, discard and switch, the switch to a program that holds the same rules included, sets to zero also the count of the pieces made or extracted on the map (D-136)"
  const changed = changedWithMade(sent());
  const steps = {
    "the trip plan": game.setProgram(withMade(sent()), {
      ...structuredClone(BASE),
      tripPlan: { take: [], bring: [{ item: "moss", count: 1 }] },
    }),
    "a save into the program": programs.saveCopyIntoProgram(changed),
    "a save as a new program": programs.saveCopyAsNewProgram(changed, "Nowy"),
    "an edit of a saved program": programs.editProgram(
      withMade(sent()),
      2,
      structuredClone(changedRules),
    ),
  };
  for (const [name, { state }] of Object.entries(steps))
    assert.deepEqual(counted(state), [1, 1, 2], name);
});

test("a game minute of loss to cold or hunger leaves the count", () => {
  const cold = { temperature: 34, satiety: 50, health: 80 };
  const hungry = { temperature: 37, satiety: 0, health: 80 };
  for (const body of [cold, hungry]) {
    const state = withMade(sent());
    const before = { ...state, run: { ...state.run, body } };
    const after = game.advanceMinutes(before, 1).state;
    assert.ok(after.run.body.health < 80, "precondition: health was lost");
    assert.deepEqual(counted(after), [1, 1, 2]);
  }
});

test("a map run that has ended keeps its count through a discard", () => {
  const state = changedWithMade(sent());
  const ended = {
    ...state,
    run: { ...state.run, death: { minute: 0, cause: "cold" } },
  };
  assert.deepEqual(
    counted(programs.discardCopyChanges(ended).state),
    [1, 1, 2],
  );
});

test("a making under way at a change of the program counts when it finishes", () => {
  // decision: D-136 "Of the pieces of an item made there, and of a material extracted there, it counts those the character still has at the completion, in the backpack or in the gear, so that a piece used up, broken or thrown away counts no more; and every change or switch of the program that sets the streak to zero sets the count of these pieces to zero too, the pieces made or extracted before it staying with the character and counting nothing."
  const solving = {
    streak: 100000,
    madeHere: { items: [{ item: "stoneHatchet", count: 3 }] },
  };
  withLaidMap("forest", { solving }, () => {
    let state = sent();
    const { character } = state.run;
    state = {
      ...state,
      run: {
        ...state.run,
        character: {
          ...character,
          backpack: { ...character.backpack, stone: 1, stick: 1, rope: 1 },
        },
        current: {
          activity: {
            kind: "rule",
            ruleId: 1,
            action: { kind: "craft", item: "stoneHatchet" },
          },
          startMinute: 0,
          endMinute: 2,
          stepTo: null,
        },
      },
    };
    state = game.setProgram(state, structuredClone(changedRules)).state;
    state = game.advanceMinutes(state, 2).state;
    assert.equal(
      countMadeHere(
        state.run.character,
        state.run.madeHereCounts,
        "stoneHatchet",
      ),
      1,
    );
  });
});
