// What a map run holds of the pieces made on its map (D-136, D-469): the mark on a piece kept piece by
// piece and the number of made pieces of a counted item. The strict load admits both on a map run
// alone, and the reader of older and damaged documents passes over both (D-206, D-213). The pieces and
// numbers are written out by hand.
import assert from "node:assert/strict";
import { test } from "node:test";
import { carriedSave } from "../../dist/browser/sim/carried-save.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { DOCUMENT } from "./saved-game-fixture.mjs";

/** The real moment of the carrying, after the save of the document. */
const NOW = 1_760_000_100_000;

const club = (damage) => ({
  kind: "club",
  numbers: { damage, blows: 24 },
  wear: 0,
});
const tunic = () => ({
  kind: "leatherTunic",
  numbers: { insulation: 27, minutes: 910 },
  wear: 3,
});
const marked = (piece) => ({ ...piece, madeHere: true });

/**
 * `DOCUMENT` with a made piece in the backpack and in the gear of the manual run and of Ola's loop,
 * the same two in the results of their last combats, and two made cords in the backpack of each.
 */
function madeDocument() {
  const document = structuredClone(DOCUMENT);
  const { run } = document.game;
  const loop = document.game.loops[2].run;
  for (const [mapRun, damage] of [
    [run, 31],
    [loop, 37],
  ]) {
    const { character } = mapRun;
    const { result } = mapRun.lastCombat;
    for (const holder of [character, result]) {
      holder.backpack.rope = 2;
      holder.backpack.club = 1;
      holder.backpackPieces = [marked(club(damage))];
      holder.gear.torso = "leatherTunic";
      holder.gearPieces.torso = marked(tunic());
    }
    mapRun.madeHereCounts = { rope: 2 };
  }
  // The stone hatchet and the lantern leave with the pieces replaced above.
  run.character.backpack.stoneHatchet = 0;
  run.character.backpack.lantern = 0;
  return document;
}

/** The two map runs of a document's game, the manual one and Ola's loop. */
const bothRuns = (game) => [game.run, game.loops[2].run];

const load = (document) => loadSavedGame(structuredClone(document));
const SHAPE = { ok: false, reason: "shape" };

test("a marked and counted manual run and loop load and save back as they stand", () => {
  // decision: D-213 "The load refuses a document only where it is badly formed"
  const document = madeDocument();
  const loaded = load(document);
  assert.equal(loaded.ok, true);
  assert.deepEqual(savedGame(loaded.state), document);
});

test("a map run loads with no mark and no made piece", () => {
  const document = madeDocument();
  for (const mapRun of bothRuns(document.game)) {
    for (const holder of [mapRun.character, mapRun.lastCombat.result]) {
      delete holder.backpackPieces[0].madeHere;
      delete holder.gearPieces.torso.madeHere;
    }
    mapRun.madeHereCounts = {};
  }
  const loaded = load(document);
  assert.equal(loaded.ok, true);
  assert.deepEqual(savedGame(loaded.state), document);
});

/** The four places of a map run that hold pieces which may carry the mark. */
const MARKED_PLACES = {
  "the backpack": (mapRun) => mapRun.character.backpackPieces[0],
  "the gear": (mapRun) => mapRun.character.gearPieces.torso,
  "the backpack of the last combat": (mapRun) =>
    mapRun.lastCombat.result.backpackPieces[0],
  "the gear of the last combat": (mapRun) =>
    mapRun.lastCombat.result.gearPieces.torso,
};

test("a mark that is not true is refused at every place of a map run that may hold one", () => {
  // invariant: save-version
  for (const mark of [false, 1, "true", null])
    for (const [place, pieceAt] of Object.entries(MARKED_PLACES))
      for (const at of [0, 1]) {
        const document = madeDocument();
        pieceAt(bothRuns(document.game)[at]).madeHere = mark;
        assert.deepEqual(load(document), SHAPE, `${place} of run ${at}`);
      }
});

test("a mark on a piece of the chest or of a character's gear is a foreign key", () => {
  // invariant: save-version
  const inChest = madeDocument();
  inChest.game.team.chestPieces[0].madeHere = true;
  assert.deepEqual(load(inChest), SHAPE);

  const worn = madeDocument();
  const [ala] = worn.game.team.characters;
  ala.gear.torso = "leatherTunic";
  ala.gearPieces.torso = tunic();
  assert.equal(load(worn).ok, true, "precondition: the gear holds a piece");
  ala.gearPieces.torso.madeHere = true;
  assert.deepEqual(load(worn), SHAPE);
});

/** What each run may not hold in `madeHereCounts`, with two cords in its backpack. */
const REFUSED_COUNTS = {
  "more than the backpack holds": { rope: 3 },
  "a number of 0": { rope: 0 },
  "a fraction": { rope: 1.5 },
  "a number as text": { rope: "1" },
  "a kind kept piece by piece": { club: 1 },
  "an item the data do not hold": { goldBar: 1 },
  "an item the backpack holds none of": { fiber: 1 },
  "a list": [],
  none: null,
};

test("a number of made pieces that the run cannot hold is refused", () => {
  // invariant: save-version
  for (const [label, counts] of Object.entries(REFUSED_COUNTS))
    for (const at of [0, 1]) {
      const document = madeDocument();
      bothRuns(document.game)[at].madeHereCounts = counts;
      assert.deepEqual(load(document), SHAPE, `${label} in run ${at}`);
    }
});

test("a map run with no key of made pieces is refused", () => {
  // invariant: save-version
  for (const at of [0, 1]) {
    const document = madeDocument();
    delete bothRuns(document.game)[at].madeHereCounts;
    assert.deepEqual(load(document), SHAPE, `run ${at}`);
  }
});

const CARRIED = {
  "a document of version 26": (document) => (document.version = 26),
  "a damaged document of the current version": (document) =>
    (document.game.hints = 5),
};

for (const [kind, age] of Object.entries(CARRIED))
  test(`${kind} ends both runs with the ready pieces in the chest without the mark`, () => {
    // invariant: saved-game-reader
    const document = madeDocument();
    age(document);
    const answer = carriedSave(document, NOW);
    assert.equal(answer.kind, "carried");
    const { state } = answer;
    assert.equal(state.run, null);
    assert.deepEqual(state.loops, {});
    const { chestPieces } = state.team;
    for (const damage of [31, 37])
      assert.deepEqual(
        chestPieces.filter((piece) => piece.numbers.damage === damage),
        [club(damage)],
      );
    assert.ok(chestPieces.every((piece) => !("madeHere" in piece)));
    assert.equal(loadSavedGame(savedGame(state)).ok, true);
  });
