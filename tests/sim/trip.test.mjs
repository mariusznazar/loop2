import assert from "node:assert/strict";
import test from "node:test";
import {
  createCharacter,
  newGame,
  send,
  restart,
  end,
  setProgram,
  advanceMinutes,
} from "../../dist/browser/sim/game.js";
import {
  emptyProgram,
  editProgram,
  discardCopyChanges,
  copyHasUnsavedChanges,
  createProgram,
  switchProgram,
  saveCopyIntoProgram,
  saveCopyAsNewProgram,
  programHasChangesCopyLacks,
} from "../../dist/browser/sim/programs.js";
import { checkProgram } from "../../dist/browser/sim/program-check.js";
import { programFromRules } from "./program-fixture.mjs";
import {
  fullUnderstanding,
  withEdgeSolved,
  completedByAll,
} from "./understanding-fixture.mjs";
import { backpackCount } from "../../dist/browser/sim/character.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { startLoop } from "../../dist/browser/sim/loop.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { buyBranch } from "../../dist/browser/sim/branch-ranks.js";
import {
  clipTrip,
  takeTrip,
  tripLoot,
  tripEntryCut,
  sendTake,
} from "../../dist/browser/sim/trip.js";
import { frozen as freeze } from "./frozen.mjs";

const entry = (item, count) => ({ item, count });

/** A backpack of the pieces given and none of any other item of the data. */
const backpackOf = (pieces) => ({
  ...Object.fromEntries(Object.keys(ITEMS).map((id) => [id, 0])),
  ...pieces,
});

function equipped() {
  let state = createCharacter(withEdgeSolved(newGame()), "Tester").state;
  state = {
    ...state,
    team: {
      ...state.team,
      chest: { pieces: { stick: 10, berry: 10, moss: 2 } },
    },
  };
  const program = {
    ...emptyProgram(),
    tripPlan: {
      take: [entry("stick", 8), entry("berry", 9)],
      bring: [entry("berry", 9), entry("stick", 8)],
    },
  };
  return editProgram(state, 1, program).state;
}
function sent(state = equipped()) {
  return send(state, { mapId: "forest", characterId: 1 }, 23).state;
}

// Catches a merge losing the skill snapshot, equipment, or either completion payment.
test("a bought branch acts on entry equipment and completion pays practice and loot once", () => {
  // decision: D-489 "A map opens for the whole account at its first completion by any of the account's characters, and a manual map run pays its practice to its character at that character's first completion of that map, once for each character and each map."
  // decision: D-214 "A map run restart after the completion by which its character first completed the map is a run of a map its character has completed: it takes its equipment from the chest and pays no practice."
  // decision: D-189 "Every run pays loot only on completion, an earning-loop run included; a run that ends in death pays neither loot nor practice."
  // decision: D-189 "A manual map run of a map already solved takes its equipment from the chest and brings its loot out to it as every other map run does (D-179)."
  // decision: D-194 "A manual map run holds the practice it gathers separately by character skill and pays all of it once to the character making the run in the game minute of that character's first completion of its map (D-489), while a manual run of a map that character has already completed keeps its practice with the run"
  // decision: D-200 "The player buys a branch rank with „Kup” on the screen Postać, at a character in an earning loop too, and the rank acts from that character's next map run, the next map run of that earning loop included, while the map run going on keeps the skills of its start"
  // decision: D-379 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order"
  let state = equipped();
  state = {
    ...state,
    understanding: fullUnderstanding(),
    team: {
      ...state.team,
      characters: state.team.characters.map((character) => ({
        ...character,
        skills: {
          ...character.skills,
          eating: { practice: 15, ranks: {} },
        },
      })),
    },
  };
  state = buyBranch(state, 1, "quickMeal").state;
  state = editProgram(state, 1, {
    ...programFromRules({
      condition: { kind: "always" },
      action: { kind: "eat", item: "berry" },
    }),
    tripPlan: { take: [entry("berry", 3)], bring: [entry("berry", 3)] },
  }).state;
  const started = sent(state);
  assert.equal(started.run.current.endMinute, 4);
  assert.equal(started.run.character.backpack.berry, 3);
  assert.equal(started.team.chest.pieces.berry, 7);
  const completed = advanceMinutes(
    {
      ...started,
      run: { ...started.run, streak: 476 },
    },
    4,
  ).state;
  assert.ok(completed.run.completion);
  assert.deepEqual(completed.run.practice, { eating: 1 });
  assert.equal(completed.team.characters[0].skills.eating.practice, 16);
  assert.equal(completed.run.character.skills.eating.practice, 15);
  assert.deepEqual(completed.run.deposited, [entry("berry", 2)]);
  assert.equal(completed.team.chest.pieces.berry, 9);
  assert.deepEqual(advanceMinutes(completed, 10).state, completed);
  // The completion solved the map, so the restart is a manual run of a solved map (D-214): it
  // takes its three berries from the chest, which holds 9, and leaves it at 6; it pays no practice.
  const restarted = restart(completed).state;
  assert.deepEqual(restarted.run.practice, {});
  assert.equal(restarted.run.character.skills.eating.practice, 15);
  assert.equal(restarted.team.characters[0].skills.eating.practice, 16);
  assert.equal(restarted.run.current.endMinute, 4);
  assert.equal(restarted.run.character.backpack.berry, 3);
  assert.equal(restarted.team.chest.pieces.berry, 6);
  assert.deepEqual(restarted.run.bringPlan, [entry("berry", 3)]);
});
// Each expected clipping is hand-counted from the rules of D-179 and D-187.
test("entry spends one budget in order, shortages leave room and partial rows fit", () => {
  // decision: D-64 "The backpack's cap counts the places that all its items take together, and its height is the character's carrying capacity"
  // invariant: trip-transfer
  assert.deepEqual(
    clipTrip(
      [entry("moss", 10), entry("stick", 10), entry("berry", 10)],
      { moss: 2, stick: 10, berry: 10 },
      7,
    ),
    [entry("moss", 2), entry("stick", 5)],
  );
  const state = sent();
  assert.deepEqual(
    state.run.character.backpack,
    backpackOf({ stick: 8, berry: 7 }),
  );
  assert.deepEqual(state.team.chest.pieces, { stick: 2, berry: 3, moss: 2 });
  assert.equal(state.run.minute, 0);
});
test("editing or discarding only a trip plan preserves solving progress and rule counts", () => {
  // invariant: trip-plan-progress
  // decision: D-179 "The trip plan is a field of the program"
  let state = sent();
  state = setProgram(state, {
    ...programFromRules({
      condition: { kind: "always" },
      action: { kind: "explore" },
    }),
    tripPlan: state.run.copy.program.tripPlan,
  }).state;
  state = saveCopyIntoProgram(state).state;
  // A made hatchet in the backpack and two made cords, which the trip plan leaves counted (D-131).
  const hatchet = { ...pieceOfKind("stoneHatchet"), madeHere: true };
  state = {
    ...state,
    run: {
      ...state.run,
      streak: 123,
      defeatedAttacks: 2,
      madeHereCounts: { rope: 2 },
      character: { ...state.run.character, backpackPieces: [hatchet] },
    },
    ruleCounts: { 1: 4 },
  };
  const changed = setProgram(state, {
    ...state.run.copy.program,
    tripPlan: { take: [], bring: [entry("moss", 4)] },
  }).state;
  assert.equal(changed.run.streak, 123);
  assert.equal(changed.run.defeatedAttacks, 2);
  assert.deepEqual(changed.ruleCounts, { 1: 4 });
  assert.deepEqual(changed.run.madeHereCounts, { rope: 2 });
  assert.deepEqual(changed.run.character.backpackPieces, [hatchet]);
  assert.equal(copyHasUnsavedChanges(changed), true);
  assert.deepEqual(changed.run.bringPlan, [
    entry("berry", 9),
    entry("stick", 8),
  ]);
  const discarded = discardCopyChanges(changed).state;
  assert.equal(discarded.run.streak, 123);
  assert.equal(discarded.run.defeatedAttacks, 2);
  assert.deepEqual(discarded.ruleCounts, { 1: 4 });
  assert.deepEqual(discarded.run.madeHereCounts, { rope: 2 });
  assert.deepEqual(discarded.run.character.backpackPieces, [hatchet]);
  assert.equal(copyHasUnsavedChanges(discarded), false);
});
test("completion deposits the frozen list once, and end never deposits again", () => {
  // invariant: trip-transfer
  let state = sent();
  state = { ...state, run: { ...state.run, streak: 479 } };
  state = setProgram(state, {
    ...state.run.copy.program,
    tripPlan: { take: [], bring: [entry("moss", 2)] },
  }).state;
  const finished = advanceMinutes(state, 1).state;
  assert.ok(finished.run.completion);
  assert.deepEqual(finished.run.deposited, [
    entry("berry", 7),
    entry("stick", 8),
  ]);
  assert.deepEqual(finished.team.chest.pieces, {
    stick: 10,
    berry: 10,
    moss: 2,
  });
  assert.deepEqual(
    advanceMinutes(finished, 10).state.team.chest,
    finished.team.chest,
  );
  assert.deepEqual(end(finished).state.team.chest, finished.team.chest);
});

// Catches skipping a map cap, charging a shortage against the shared budget, or mutating stock.
test("entry caps, including zero, affect equipment independently of exit caps", () => {
  // decision: D-18 "The game's content — game maps, items, creatures, character skills and their numbers — stands in data files"
  // decision: D-179 "The backpack is the cap on both sides, a map may add a stricter cap of its own down to zero, and a trip plan over the map's cap does not keep the character from entering the map: it goes in cut, and the player is told so beforehand"
  // decision: D-187 "A map's data can set two independent caps, each a whole number of places (D-64) from zero up, one for entry and one for exit, each optionally unset"
  const plan = { take: [entry("moss", 9), entry("berry", 9)], bring: [] };
  const chest = { pieces: { berry: 20 } };
  const before = structuredClone(chest);
  assert.deepEqual(
    takeTrip(plan, chest, 15, { ...MAPS.forest, carryIn: 4, carryOut: 0 }),
    {
      chest: { pieces: { berry: 16 } },
      backpack: backpackOf({ berry: 4 }),
      // The trip moves the pieces of the kinds kept piece by piece beside the counts (D-179); none here.
      chestPieces: [],
      backpackPieces: [],
    },
  );
  assert.equal(
    takeTrip(plan, chest, 15, { ...MAPS.forest, carryIn: 0 }).backpack.berry,
    0,
  );
  assert.equal(takeTrip(plan, chest, 3, MAPS.forest).backpack.berry, 3);
  assert.deepEqual(chest, before);
});

test("exit spends chest room and map capacity in snapshot order, with partial rows", () => {
  // decision: D-18 "The game's content — game maps, items, creatures, character skills and their numbers — stands in data files"
  // decision: D-179 "The backpack is the cap on both sides, a map may add a stricter cap of its own down to zero, and a trip plan over the map's cap does not keep the character from entering the map: it goes in cut, and the player is told so beforehand"
  // decision: D-186 "During a map run, below the backpack, „Wyniesie: {item} {count}, …” in `text-secondary` gives what completion in that game minute would put in the chest from the frozen bring list, clipped by the backpack, free chest room and the map's exit cap"
  // decision: D-187 "A map's data can set two independent caps, each a whole number of places (D-64) from zero up, one for entry and one for exit, each optionally unset"
  const run = sent().run;
  assert.deepEqual(tripLoot(run, { pieces: { moss: 55 } }, MAPS.forest), [
    entry("berry", 5),
  ]);
  assert.deepEqual(
    tripLoot(run, { pieces: {} }, { ...MAPS.forest, carryOut: 9, carryIn: 0 }),
    [entry("berry", 7), entry("stick", 2)],
  );
  assert.deepEqual(tripLoot(run, { pieces: { moss: 60 } }, MAPS.forest), []);
  assert.deepEqual(
    tripLoot(run, { pieces: {} }, { ...MAPS.forest, carryOut: 0 }),
    [],
  );
  const small = {
    ...run,
    character: {
      ...run.character,
      traits: { ...run.character.traits, carryingCapacity: 2 },
    },
  };
  assert.deepEqual(tripLoot(small, { pieces: {} }, MAPS.forest), [
    entry("berry", 2),
  ]);
  assert.deepEqual(
    tripLoot(
      { ...run, bringPlan: [entry("fiber", 20), entry("stick", 10)] },
      { pieces: {} },
      MAPS.forest,
    ),
    [entry("stick", 8)],
  );
});

test("warnings compare desired pieces and the height of the backpack to the map, ignoring stock", () => {
  // decision: D-18 "The game's content — game maps, items, creatures, character skills and their numbers — stands in data files"
  // decision: D-188 "On the page of a map, in the card „Wyślij na wyprawę” for the picked character (D-329), „Plan wyprawy wejdzie przycięty: mapa wpuszcza najwyżej {n} miejsc.” in `warning`, „miejsc” taking the form its number asks for, stands when its entry cap is below the smaller of the places that the things of the take list of that character's chosen program take together, without the items the map's list keeps out (D-187), and the height of the character's backpack (D-64). The same line stands on the screen of a map run beside „Restart” for the current copy and map; when the backpack's height itself clips the plan and the map does not, this line is absent."
  const plan = equipped().programs[0].program.tripPlan;
  assert.equal(tripEntryCut(plan, 15, MAPS.forest), false);
  assert.equal(tripEntryCut(plan, 15, { ...MAPS.forest, carryIn: 15 }), false);
  assert.equal(tripEntryCut(plan, 15, { ...MAPS.forest, carryIn: 14 }), true);
  assert.equal(
    tripEntryCut({ take: [], bring: [] }, 15, { ...MAPS.forest, carryIn: 0 }),
    false,
  );
  assert.equal(
    tripEntryCut({ take: [entry("stick", 4)], bring: [] }, 15, {
      ...MAPS.forest,
      carryIn: 4,
    }),
    false,
  );
});

test("restart uses the unsaved copy and current stock; unfinished end and death return nothing", () => {
  // invariant: trip-run-end
  // decision: D-164 "Programs belong to the player, as one list shared by all characters; a character enters a map with the map program assigned to it (D-170), and a manual map run or an earning loop carries out a copy taken at its start, except that a map run restart carries on the copy of the map run it replaces as it is, its unsaved changes included"
  let state = sent();
  const chestAfterEntry = structuredClone(state.team.chest);
  assert.deepEqual(end(state).state.team.chest, chestAfterEntry);
  const dying = {
    ...state,
    run: { ...state.run, body: { temperature: 34, satiety: 50, health: 0.1 } },
  };
  const dead = advanceMinutes(dying, 1).state;
  assert.ok(dead.run.death);
  assert.deepEqual(dead.team.chest, chestAfterEntry);
  assert.equal(dead.run.deposited, null);
  assert.deepEqual(dead.run.character.backpack, state.run.character.backpack);
  state = setProgram(state, {
    ...state.run.copy.program,
    tripPlan: { take: [entry("berry", 8)], bring: [entry("stick", 4)] },
  }).state;
  const restarted = restart(state).state;
  assert.deepEqual(restarted.run.character.backpack, backpackOf({ berry: 3 }));
  assert.deepEqual(restarted.team.chest.pieces, {
    stick: 2,
    berry: 0,
    moss: 2,
  });
  assert.deepEqual(restarted.run.bringPlan, [entry("stick", 4)]);
  assert.equal(copyHasUnsavedChanges(restarted), true);
  assert.equal(restarted.run.seed, state.run.seed);
});

test("saved plan edits stay out of the copy; saves and overwrite detection include both lists", () => {
  // decision: D-164 "A change made during a map run goes into the copy and reaches the program only when the player saves it there or as a new program, or is dropped when the player discards it or switches the character to another program"
  // decision: D-171 "While the copy's program is on the player's list and the copy differs from it as the copy was taken from it or last saved into it, the line „Niezapisane zmiany.” stands under the heading in the role `warning` and „Zapisz w programie”, „Zapisz jako nowy program” and „Porzuć zmiany” are active, and while it is the same, the line is gone and the three buttons are inactive"
  // decision: D-172 "While the program the copy belongs to holds changes made since the copy was taken from it or last saved into it, a line in the role `warning` beside the save buttons reads „Zapisany program {name} ma zmiany, których nie ma w tym przejściu.” where the copy holds no unsaved changes and „Zapisany program {name} ma zmiany, których nie ma w tym przejściu — zapis w programie je zastąpi.” where it holds some; „Zapisz w programie” then saves at once, in one click, and after the save the line is gone"
  // decision: D-179 "The trip plan is a field of the program"
  let state = sent();
  const original = structuredClone(state.run.copy.program);
  state = editProgram(state, 1, {
    ...original,
    tripPlan: { take: [], bring: [] },
  }).state;
  assert.deepEqual(state.run.copy.program, original);
  assert.equal(programHasChangesCopyLacks(state), true);
  state = setProgram(state, {
    ...original,
    tripPlan: { take: [entry("moss", 2)], bring: [] },
  }).state;
  const saved = saveCopyIntoProgram(state).state;
  assert.deepEqual(saved.programs[0].program.tripPlan, {
    take: [entry("moss", 2)],
    bring: [],
  });
  assert.equal(copyHasUnsavedChanges(saved), false);
  assert.equal(programHasChangesCopyLacks(saved), false);
  const asNew = saveCopyAsNewProgram(state, "Wyjście").state;
  assert.deepEqual(
    asNew.programs.at(-1).program.tripPlan,
    state.run.copy.program.tripPlan,
  );
});

test("switching programs retains the entry snapshot, including on solved-map runs", () => {
  // invariant: trip-transfer
  // decision: D-189 "A manual map run of a map already solved takes its equipment from the chest and brings its loot out to it as every other map run does (D-179)."
  let state = equipped();
  state = { ...state, solvedMaps: ["forestEdge", "forest"] };
  state = createProgram(state).state;
  state = send(
    state,
    { mapId: "forest", characterId: 1, programId: 1 },
    23,
  ).state;
  // A run of a solved map takes from the chest like any run (D-189): the chest keeps its two sticks.
  assert.equal(state.team.chest.pieces.stick, 2);
  assert.equal(state.run.character.backpack.stick, 8);
  const switched = switchProgram(state, 2).state;
  assert.deepEqual(switched.run.copy.program.tripPlan, { take: [], bring: [] });
  assert.deepEqual(switched.run.bringPlan, [
    entry("berry", 9),
    entry("stick", 8),
  ]);
  const finished = advanceMinutes(
    { ...switched, run: { ...switched.run, streak: 479 } },
    1,
  ).state;
  assert.ok(finished.run.completion);
  // The marked run deposits its bring list as any completion does (D-189): berry 7 and stick 8 out of
  // its backpack, so the chest's sticks go from 2 to 10.
  assert.deepEqual(finished.run.deposited, [
    entry("berry", 7),
    entry("stick", 8),
  ]);
  assert.equal(finished.team.chest.pieces.stick, 10);
});

test("unlisted and clipped contents of a completed backpack cannot fund a subsequent run that takes from the chest", () => {
  // invariant: trip-run-end
  let state = equipped();
  const original = state.programs[0].program;
  state = editProgram(state, 1, {
    ...original,
    tripPlan: { ...original.tripPlan, bring: [entry("stick", 2)] },
  }).state;
  state = sent(state);
  const finished = advanceMinutes(
    { ...state, run: { ...state.run, streak: 479 } },
    1,
  ).state;
  assert.deepEqual(finished.team.chest.pieces, { stick: 4, berry: 3, moss: 2 });
  // A later run that takes from the chest starts on the still unsolved forestDeep: its backpack
  // holds the chest's four sticks and three berries, none of the leftovers of the completed run.
  const next = send(
    end(finished).state,
    { mapId: "forestDeep", characterId: 1 },
    23,
  ).state;
  assert.equal(next.run.solvedMapRun, false);
  assert.deepEqual(
    next.run.character.backpack,
    backpackOf({ stick: 4, berry: 3 }),
  );
  assert.deepEqual(next.team.chest.pieces, { stick: 0, berry: 0, moss: 2 });
});

// Weakest point: no live map currently sets these caps, so test the real lifecycle with test data.
test("zero map entry cap still allows gathering, and completion clips that minute's gathered loot", () => {
  // decision: D-18 "The game's content — game maps, items, creatures, character skills and their numbers — stands in data files"
  // invariant: trip-transfer
  // decision: D-179 "The backpack is the cap on both sides, a map may add a stricter cap of its own down to zero, and a trip plan over the map's cap does not keep the character from entering the map: it goes in cut, and the player is told so beforehand"
  // decision: D-187 "A map's data can set two independent caps, each a whole number of places (D-64) from zero up, one for entry and one for exit, each optionally unset"
  // decision: D-187 "The entry cap clips the trip plan when the character enters and the exit cap at completion; gathering during the run is bounded by the backpack's height (D-64), which the map's caps leave unchanged."
  const original = MAPS.forest;
  MAPS.forest = { ...original, carryIn: 0, carryOut: 1 };
  try {
    let state = equipped();
    state = { ...state, understanding: fullUnderstanding() };
    state = sent(state);
    assert.equal(state.run.character.backpack.stick, 0);
    assert.equal(state.team.chest.pieces.stick, 10);
    const at = state.run.character.at;
    state = {
      ...state,
      run: {
        ...state.run,
        character: {
          ...state.run.character,
          backpack: { ...state.run.character.backpack, stick: 2 },
        },
        gatherRandom: 1,
        tiles: state.run.tiles.map((tile) =>
          tile.at.q === at.q && tile.at.r === at.r
            ? { ...tile, revealed: true, stock: { ...tile.stock, stick: 10 } }
            : tile,
        ),
        current: {
          activity: {
            kind: "rule",
            ruleId: 1,
            action: { kind: "gather", resource: "stick" },
          },
          startMinute: 0,
          endMinute: 1,
          stepTo: null,
        },
        streak: 479,
      },
    };
    const result = advanceMinutes(state, 1).state;
    assert.ok(result.run.completion);
    assert.equal(
      result.run.character.backpack.stick,
      3,
      "gathering uses the backpack's height, not either map cap",
    );
    assert.deepEqual(result.run.deposited, [entry("stick", 1)]);
    assert.equal(result.team.chest.pieces.stick, 11);
  } finally {
    MAPS.forest = original;
  }
});

// Catches rejecting the initial count supplied by the editor's Add item operation.
test("editing a program accepts one piece on each trip list", () => {
  // decision: D-181 "The game accepts an item once on each trip list, and the same item can stand on both lists"
  // decision: D-181 "A position's count is a safe integer from 1 up — at most 9007199254740991, the largest integer a saved game state holds exactly — and below that bound its upper range is left to reality's clipping of the plan"
  const state = newGame();
  const program = {
    ...state.programs[0].program,
    tripPlan: { take: [entry("stick", 1)], bring: [entry("stick", 1)] },
  };
  assert.doesNotThrow(() => {
    const edited = editProgram(state, state.programs[0].id, program).state;
    assert.deepEqual(edited.programs[0].program.tripPlan, {
      take: [entry("stick", 1)],
      bring: [entry("stick", 1)],
    });
  });
});

test("program validation rejects duplicate items and bad counts, permits independent lists and large counts", () => {
  // decision: D-181 "The game accepts an item once on each trip list, and the same item can stand on both lists"
  // decision: D-181 "A position's count is a safe integer from 1 up — at most 9007199254740991, the largest integer a saved game state holds exactly — and below that bound its upper range is left to reality's clipping of the plan"
  // decision: D-182 "The program of a new game and a newly created map program have both trip lists empty"
  const program = emptyProgram();
  assert.deepEqual(program.tripPlan, { take: [], bring: [] });
  assert.deepEqual(
    createProgram(newGame()).state.programs.at(-1).program.tripPlan,
    program.tripPlan,
  );
  // 2 ** 53 and 1e20 are integers beyond the safe integers, which a saved game cannot hold (D-181).
  for (const count of [0, -1, 0.5, NaN, Infinity, "2", null, 2 ** 53, 1e20]) {
    assert.throws(() =>
      checkProgram(
        { ...program, tripPlan: { take: [entry("stick", count)], bring: [] } },
        null,
      ),
    );
  }
  for (const take of [
    [entry("stick", 1), entry("stick", 2)],
    [entry("campfire", 1)],
    [entry("unknown", 1)],
    null,
  ]) {
    assert.throws(() =>
      checkProgram({ ...program, tripPlan: { take, bring: [] } }, null),
    );
  }
  const valid = {
    ...program,
    tripPlan: { take: [entry("stick", 1e12)], bring: [entry("stick", 3)] },
  };
  assert.deepEqual(checkProgram(valid, null), valid);
  const largest = {
    ...program,
    tripPlan: { take: [entry("stick", Number.MAX_SAFE_INTEGER)], bring: [] },
  };
  assert.deepEqual(checkProgram(largest, null), largest);
  assert.notEqual(
    checkProgram(valid, null).tripPlan.take[0],
    valid.tripPlan.take[0],
  );
});

test("the first action already sees entry equipment and transfers preserve their input state", () => {
  let state = equipped();
  const program = {
    ...programFromRules(
      {
        condition: { kind: "itemBelow", item: "berry", value: 1 },
        action: { kind: "explore" },
      },
      { condition: { kind: "always" }, action: { kind: "eat", item: "berry" } },
    ),
    tripPlan: { take: [entry("berry", 15)], bring: [entry("berry", 15)] },
  };
  state = editProgram(
    { ...state, understanding: fullUnderstanding() },
    1,
    program,
  ).state;
  const before = structuredClone(state);
  freeze(state);
  const started = sent(state);
  assert.equal(started.run.current.activity.action.kind, "eat");
  assert.equal(started.run.character.backpack.berry, 10);
  assert.deepEqual(state, before);
  assert.notEqual(started.run.bringPlan, program.tripPlan.bring);
  assert.notEqual(started.run.bringPlan[0], program.tripPlan.bring[0]);
  const ready = { ...started, run: { ...started.run, streak: 479 } };
  const readyBefore = structuredClone(ready);
  const result = advanceMinutes(freeze(ready), 1).state;
  assert.deepEqual(ready, readyBefore);
  assert.deepEqual(result.run.deposited, [entry("berry", 10)]);
});

// Each expected value below is hand-counted from the rules of D-189, D-190 and D-214.
function solvedForest(state = equipped()) {
  return completedByAll({ ...state, solvedMaps: ["forestEdge", "forest"] });
}
function aboutToComplete(state) {
  return { ...state, run: { ...state.run, streak: 479 } };
}

test("a manual run of a solved map takes its take list from the chest, cut by its stock and the height of its backpack, as any run does", () => {
  // decision: D-64 "The backpack's cap counts the places that all its items take together, and its height is the character's carrying capacity"
  // decision: D-189 "A manual map run of a map already solved takes its equipment from the chest and brings its loot out to it as every other map run does (D-179)."
  // The chest of `equipped` holds stick 10, berry 10, moss 2; the take list asks stick 8 and berry 9,
  // so the chest keeps stick 2 and berry 3, as in the unsolved case above.
  const started = sent(solvedForest());
  assert.deepEqual(
    started.run.character.backpack,
    backpackOf({ stick: 8, berry: 7 }),
  );
  assert.deepEqual(started.team.chest.pieces, {
    stick: 2,
    berry: 3,
    moss: 2,
  });
  // The chest holds no stick, so a take of 5 sticks gets none and leaves the other stock alone.
  const scarce = solvedForest();
  const absent = editProgram(
    { ...scarce, team: { ...scarce.team, chest: { pieces: { berry: 1 } } } },
    1,
    { ...emptyProgram(), tripPlan: { take: [entry("stick", 5)], bring: [] } },
  ).state;
  const fromChest = sent(absent);
  assert.equal(fromChest.run.character.backpack.stick, 0);
  assert.deepEqual(fromChest.team.chest.pieces, { berry: 1 });
  // The chest holds 10 berries, fewer than the height of 15 that the take of 40 is cut by.
  const greedy = editProgram(solvedForest(), 1, {
    ...emptyProgram(),
    tripPlan: { take: [entry("berry", 40)], bring: [] },
  }).state;
  assert.equal(sent(greedy).run.character.backpack.berry, 10);
  assert.equal(sent(greedy).team.chest.pieces.berry, 0);
});

test("a run records at its start whether its map was solved and whether its character had completed it, and a restart after that completion records both anew", () => {
  // invariant: solved-map-manual-run
  // decision: D-214 "A map run restart after the completion by which its character first completed the map is a run of a map its character has completed: it takes its equipment from the chest and pays no practice."
  const unsolved = sent();
  assert.equal(unsolved.run.solvedMapRun, false);
  assert.equal(unsolved.run.characterCompletedMap, false);
  assert.equal(sent(solvedForest()).run.solvedMapRun, true);
  assert.equal(sent(solvedForest()).run.characterCompletedMap, true);
  const byAnother = { ...equipped(), solvedMaps: ["forestEdge", "forest"] };
  assert.equal(sent(byAnother).run.solvedMapRun, true);
  assert.equal(sent(byAnother).run.characterCompletedMap, false);
  const completed = advanceMinutes(aboutToComplete(unsolved), 1).state;
  assert.ok(completed.run.completion);
  assert.deepEqual(completed.solvedMaps, ["forestEdge", "forest"]);
  assert.equal(completed.run.solvedMapRun, false, "the mark holds to the end");
  assert.equal(completed.run.characterCompletedMap, false);
  const restarted = restart(completed).state;
  assert.equal(restarted.run.solvedMapRun, true);
  assert.equal(restarted.run.characterCompletedMap, true);
  // The restart takes from the chest as it stands after the completion, which holds stick 10,
  // berry 10, moss 2. The take asks 8 sticks and 9 berries; height 15 leaves room for 7 berries,
  // so 8 sticks and 7 berries go out.
  assert.deepEqual(restarted.team.chest.pieces, {
    stick: 2,
    berry: 3,
    moss: 2,
  });
});

test("completing a manual run of a map its character has completed pays no practice and deposits its bring list, and the practice stays with the run", () => {
  // invariant: solved-map-manual-run
  // decision: D-194 "A manual map run holds the practice it gathers separately by character skill and pays all of it once to the character making the run in the game minute of that character's first completion of its map (D-489), while a manual run of a map that character has already completed keeps its practice with the run"
  const started = sent(solvedForest());
  const fixture = aboutToComplete({
    ...started,
    run: {
      ...started.run,
      practice: { smallItemGathering: 7 },
      character: {
        ...started.run.character,
        backpack: { ...started.run.character.backpack, moss: 3 },
      },
    },
  });
  const before = structuredClone(fixture);
  const completed = advanceMinutes(fixture, 1).state;
  assert.ok(completed.run.completion);
  // The bring list goes to the chest as at any completion (D-189): berry 7 and stick 8 out of the
  // backpack, the moss in it not on the list. The chest then holds stick 10, berry 10, moss 2.
  assert.deepEqual(completed.run.deposited, [
    entry("berry", 7),
    entry("stick", 8),
  ]);
  assert.deepEqual(completed.team.chest.pieces, {
    stick: 10,
    berry: 10,
    moss: 2,
  });
  assert.deepEqual(completed.team.characters, fixture.team.characters);
  assert.deepEqual(completed.run.practice, { smallItemGathering: 7 });
  assert.deepEqual(completed.solvedMaps, ["forestEdge", "forest"]);
  assert.equal(completed.run.characterCompletedMap, true);
  assert.deepEqual(fixture, before);
  assert.equal(advanceMinutes(completed, 10).state, completed);
});

test("a run of a map that only another character completed, during the run, still pays practice and deposits at its completion", () => {
  // decision: D-489 "A manual map run of a map its character has already completed pays no practice, whichever character completed the map first."
  // decision: D-194 "A manual map run holds the practice it gathers separately by character skill and pays all of it once to the character making the run in the game minute of that character's first completion of its map (D-489), while a manual run of a map that character has already completed keeps its practice with the run"
  const started = sent();
  const fixture = aboutToComplete({
    ...started,
    solvedMaps: ["forest"],
    run: { ...started.run, practice: { smallItemGathering: 7 } },
  });
  const completed = advanceMinutes(fixture, 1).state;
  assert.ok(completed.run.completion);
  assert.deepEqual(completed.run.deposited, [
    entry("berry", 7),
    entry("stick", 8),
  ]);
  assert.deepEqual(completed.team.chest.pieces, {
    stick: 10,
    berry: 10,
    moss: 2,
  });
  assert.equal(
    completed.team.characters[0].skills.smallItemGathering.practice,
    fixture.team.characters[0].skills.smallItemGathering.practice + 7,
  );
});

test("the preview of a marked run is its bring list clipped as of any run, whatever the chest holds", () => {
  // invariant: trip-transfer
  // decision: D-186 "During a map run, below the backpack, „Wyniesie: {item} {count}, …” in `text-secondary` gives what completion in that game minute would put in the chest from the frozen bring list, clipped by the backpack, free chest room and the map's exit cap"
  // The backpack holds stick 8 and berry 7; the bring list asks berry 9 and stick 8, so berry 7 and stick 8 leave it.
  const run = sent(solvedForest()).run;
  assert.deepEqual(tripLoot(run, { pieces: {} }, MAPS.forest), [
    entry("berry", 7),
    entry("stick", 8),
  ]);
  // A chest with no room left (60 pieces, the chest's cap, D-184) clips the whole list.
  assert.deepEqual(tripLoot(run, { pieces: { moss: 60 } }, MAPS.forest), []);
});

test("a death on a manual run of a solved map takes what the character carried and pays nothing", () => {
  // invariant: trip-run-end
  // D-61, D-190: a death costs as on any run and pays nothing.
  const started = sent(solvedForest());
  const dying = {
    ...started,
    run: {
      ...started.run,
      practice: { smallItemGathering: 7 },
      body: { temperature: 34, satiety: 50, health: 0.1 },
    },
  };
  const dead = advanceMinutes(dying, 1).state;
  assert.ok(dead.run.death);
  assert.equal(dead.run.deposited, null);
  assert.deepEqual(dead.team.chest, started.team.chest);
  assert.deepEqual(dead.team.characters, started.team.characters);
  assert.deepEqual(dead.solvedMaps, ["forestEdge", "forest"]);
  assert.deepEqual(dead.run.character.backpack, started.run.character.backpack);
});

// What a send takes is one function (D-189): every start, a solved map's included, passes the chest.
// The expected entries below are worked out by hand from the chest, the height of the backpack and the
// map's entry cap, in list order.

test("sendTake at an unsolved map takes each entry cut by the chest's stock, then by the height of the backpack", () => {
  // Chest stick 5, berry 10; height 15, no entry cap. Stick: min(8, 5, 15) = 5, room 10 left.
  // Berry: min(9, 10, 10) = 9.
  const chest = { pieces: { stick: 5, berry: 10 } };
  const plan = { take: [entry("stick", 8), entry("berry", 9)], bring: [] };
  assert.deepEqual(sendTake(plan, chest, 15, MAPS.forest), [
    entry("stick", 5),
    entry("berry", 9),
  ]);
});

test("sendTake at an unsolved map shares one height of 12 down the list, a partial row included", () => {
  // Chest stick 10, berry 10; height 12. Stick: min(8, 10, 12) = 8, room 4 left. Berry:
  // min(9, 10, 4) = 4.
  const chest = { pieces: { stick: 10, berry: 10 } };
  const plan = { take: [entry("stick", 8), entry("berry", 9)], bring: [] };
  assert.deepEqual(sendTake(plan, chest, 12, MAPS.forest), [
    entry("stick", 8),
    entry("berry", 4),
  ]);
});

test("sendTake at an unsolved map is cut by the map's entry cap of 4 before the chest's stock", () => {
  // decision: D-18 "The game's content — game maps, items, creatures, character skills and their numbers — stands in data files"
  // Entry cap 4 under height 15 gives a budget of 4: stick min(8, 10, 4) = 4, room 0 left.
  const chest = { pieces: { stick: 10, berry: 10 } };
  const plan = { take: [entry("stick", 8), entry("berry", 9)], bring: [] };
  assert.deepEqual(sendTake(plan, chest, 15, { ...MAPS.forest, carryIn: 4 }), [
    entry("stick", 4),
  ]);
});

/**
 * A game whose team's only character, Tester, has the chest's 40 berries to take and a trip plan taking
 * 40 of them; `wornOnBack` puts the item of „Plecy” on the character's gear before any map run starts.
 */
function carryingBerries(wornOnBack) {
  let state = createCharacter(withEdgeSolved(newGame()), "Tester").state;
  state = {
    ...state,
    team: {
      ...state.team,
      chest: { pieces: { berry: 40 } },
      characters: state.team.characters.map((character) => ({
        ...character,
        gear: wornOnBack
          ? { ...character.gear, back: "hideCarrier" }
          : character.gear,
      })),
    },
  };
  return editProgram(state, 1, {
    ...emptyProgram(),
    tripPlan: { take: [entry("berry", 40)], bring: [] },
  }).state;
}

// The height of the backpack is the carrying capacity raised by the item worn on „Plecy” (D-64); the
// send and the start of an earning loop take in up to it and the completion brings out up to it (the
// invariant trip-transfer).
test("a send takes in up to the height of the backpack the item worn on „Plecy” raises, and no more", () => {
  // decision: D-64 "The backpack's cap counts the places that all its items take together, and its height is the character's carrying capacity, raised by the item worn on „Plecy” where one is worn."
  // decision: D-64 "The carrying capacity of a new character is 15 places"
  // decision: D-187 "The entry cap clips the trip plan when the character enters and the exit cap at completion; gathering during the run is bounded by the backpack's height (D-64), which the map's caps leave unchanged."
  const raise = ITEMS.hideCarrier?.carries?.pieces;
  assert.ok(Number.isInteger(raise) && raise > 0, `the raise ${raise}`);
  const bare = sent(carryingBerries(false)).run.character;
  assert.equal(bare.backpack.berry, 15);
  const worn = sent(carryingBerries(true)).run.character;
  assert.equal(worn.traits.carryingCapacity, 15);
  assert.equal(worn.backpack.berry, 15 + raise);
  assert.equal(
    backpackCount(worn.backpack),
    15 + raise,
    "no other piece in the backpack",
  );
});

test("the first map run of an earning loop takes in up to the height of the backpack the item worn on „Plecy” raises, and no more", () => {
  // invariant: trip-transfer
  // decision: D-64 "The backpack's cap counts the places that all its items take together, and its height is the character's carrying capacity, raised by the item worn on „Plecy” where one is worn."
  // decision: D-64 "The carrying capacity of a new character is 15 places"
  const raise = ITEMS.hideCarrier?.carries?.pieces;
  assert.ok(Number.isInteger(raise) && raise > 0, `the raise ${raise}`);
  const looping = startLoop(
    solvedForest(carryingBerries(true)),
    { mapId: "forest", characterId: 1 },
    23,
  ).state;
  assert.deepEqual(
    looping.loops[1].run.character.backpack,
    backpackOf({ berry: 15 + raise }),
  );
  assert.deepEqual(looping.team.chest.pieces, { berry: 40 - (15 + raise) });
});

test("a completion brings out up to the height of the backpack the item worn on „Plecy” raises", () => {
  // decision: D-64 "The backpack's cap counts the places that all its items take together, and its height is the character's carrying capacity, raised by the item worn on „Plecy” where one is worn."
  const raise = ITEMS.hideCarrier?.carries?.pieces;
  assert.ok(Number.isInteger(raise) && raise > 0, `the raise ${raise}`);
  const run = sent(carryingBerries(true)).run;
  assert.deepEqual(
    tripLoot(
      { ...run, bringPlan: [entry("berry", 40)] },
      { pieces: {} },
      MAPS.forest,
    ),
    [entry("berry", 15 + raise)],
  );
  const bare = sent(carryingBerries(false)).run;
  assert.deepEqual(
    tripLoot(
      { ...bare, bringPlan: [entry("berry", 40)] },
      { pieces: {} },
      MAPS.forest,
    ),
    [entry("berry", 15)],
  );
});
