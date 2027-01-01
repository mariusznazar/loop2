// The reset of a saved game by scope (D-402): the whole game, what each field takes, and every
// combination of the five fields over a game with a run going on, loops, a chest and discoveries.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  createCharacter,
  end,
  newGame,
  passRealTime,
  send,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { startJourney } from "../../dist/browser/sim/journey.js";
import { startLoop } from "../../dist/browser/sim/loop.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { resetByScope } from "../../dist/browser/sim/reset-scope.js";
import { newUnderstanding } from "../../dist/browser/sim/understanding.js";
import { completedByAll, newKnowingGame } from "./understanding-fixture.mjs";

/** A real moment of the browser's clock, in ms. */
const T0 = 1_760_000_000_000;
/** A later real moment, at which the reset is made. */
const T1 = 1_760_100_000_000;
/** The renewal of one spent use of the resurrection, 240 real minutes in ms (D-190). */
const RENEWAL_MS = 14_400_000;
const FIELDS = ["characters", "chest", "maps", "discoveries", "programs"];
const NONE = Object.fromEntries(FIELDS.map((field) => [field, false]));
const ALL = Object.fromEntries(FIELDS.map((field) => [field, true]));
const only = (...fields) =>
  Object.fromEntries(FIELDS.map((field) => [field, fields.includes(field)]));

/**
 * Ala (1) on a manual map run of the forest and Ola (2) in an earning loop of it, both having
 * completed the forest; the chest holds berries, one resurrection use is spent.
 */
function outings() {
  let state = newKnowingGame();
  state = createCharacter(state, "Ala").state;
  state = createCharacter(state, "Ola").state;
  state = completedByAll({
    ...state,
    solvedMaps: ["forestEdge", "forest"],
    team: {
      ...state.team,
      chest: { pieces: { berry: 58 } },
      resurrectionUsesSpent: 1,
      resurrectionNextReturnAtMs: T0 + RENEWAL_MS,
    },
  });
  state = send(state, { mapId: "forest", characterId: 1 }, T0).state;
  return startLoop(state, { mapId: "forest", characterId: 2 }, T0).state;
}

/** `outings` with Ela (3) on a journey, its character holding what `held` gives. */
function withJourney(held = {}, journey = {}) {
  let state = createCharacter(outings(), "Ela").state;
  // „Las — głębiej” opens the journeys. It goes once Ela has set off, since a game with it solved keeps
  // „Idź — obóz” through a reset of „Odkrycia” (D-118), and this file compares that reset with a new game.
  const open = { ...state, solvedMaps: [...state.solvedMaps, "forestDeep"] };
  const gone = startJourney(open, { characterId: 3 }, T0).state;
  assert.ok(gone.journey, "precondition: Ela set off");
  state = { ...gone, solvedMaps: state.solvedMaps };
  const { character } = state.journey;
  return {
    ...state,
    journey: {
      ...state.journey,
      ...journey,
      character: {
        ...character,
        ...held,
        backpack: { ...character.backpack, ...held.backpack },
      },
    },
  };
}

/** The journey ended in its first minute by its return, its satiety and energy apart from the camp's. */
const RETURNED = {
  completion: { minute: 0 },
  deposited: [],
  current: null,
  body: { temperature: 36, satiety: 52.5, health: 100 },
  natureEnergy: 12.5,
};

/**
 * The same game at the moments a run holds more than its minute: part of a second since the last
 * game minute, and stopped at a discovery.
 */
function outingsAtMoments() {
  const going = outings();
  return {
    "a whole minute": going,
    "a journey going on": withJourney(),
    "a journey that returned": withJourney({}, RETURNED),
    "a part of a second carried": passRealTime(going, 437).state,
    "stopped at a discovery": {
      ...going,
      paused: true,
      discovery: {
        trees: [],
        actions: ["gather"],
        conditions: [],
        items: [],
        creatures: [],
        archetypes: [],
      },
    },
  };
}

/** The state after the strict load of its saved document; the load must take it. */
function loads(state) {
  const loaded = loadSavedGame(savedGame(withSaveTime(state, T1)));
  assert.ok(loaded.ok, "the strict load takes the state");
  return loaded.state;
}

// decision: D-1451 "„Wszystko” gives a new game with no journey."
test("the whole game is a new game made at the moment of the reset", () => {
  const next = resetByScope(outings(), ALL, T1).state;
  assert.deepEqual(next, newGame(T1));
});

test("a scope with nothing ticked throws, since the window cannot confirm it", () => {
  assert.throws(() => resetByScope(outings(), NONE, T1), /no field/);
});

test("Skrzynka alone empties the chest and leaves the run and the loops as they were", () => {
  const state = outings();
  assert.deepEqual(state.team.chest, { pieces: { berry: 58 } });
  const next = resetByScope(state, only("chest"), T1).state;
  assert.deepEqual(next.team.chest, { pieces: {} });
  assert.deepEqual(next.team.chestPieces, []);
  assert.deepEqual(next.run, state.run);
  assert.deepEqual(next.loops, state.loops);
  assert.deepEqual(next.team.characters, state.team.characters);
  loads(next);
});

test("Odkrycia ticks Postacie with it, and the Understanding goes back to that of a new game", () => {
  const state = outings();
  const next = resetByScope(state, only("discoveries"), T1).state;
  assert.deepEqual(next.team.characters, []);
  assert.equal(next.run, null);
  assert.deepEqual(next.loops, {});
  assert.deepEqual(next.understanding, newUnderstanding());
  loads(next);
});

// decision: D-1451 "„Mapy” of a reset (D-402) closes a journey as D-546 gives, „Postacie” takes it with its character and backpack, and „Skrzynka” and „Programy” alone leave it going on, after „Programy” with its own copy of the program."
// decision: D-402 "„Mapy” acts before „Skrzynka”, so with both the backpacks are lost, and with „Mapy” alone what does not fit in the chest is, and the window says so."
test("every combination of the five fields gives a game that loads, where a character can be made and sent to a map", () => {
  const moments = outingsAtMoments();
  // Preconditions: a part of a second is held, and each moment loads as it stands.
  assert.equal(moments["a part of a second carried"].realMsCarry, 437);
  for (const state of Object.values(moments)) loads(state);
  const masks = Array.from({ length: 2 ** FIELDS.length - 1 }, (_, i) => i + 1);
  for (const [moment, state, mask] of Object.entries(moments).flatMap(
    ([name, held]) => masks.map((bits) => [name, held, bits]),
  )) {
    const scope = Object.fromEntries(
      FIELDS.map((field, bit) => [field, Boolean(mask & (1 << bit))]),
    );
    const label = `${FIELDS.filter((field) => scope[field]).join(" + ")}, ${moment}`;
    const reset = resetByScope(state, scope, T1).state;
    const next = loads(reset);
    if (scope.chest) assert.deepEqual(next.team.chest, { pieces: {} }, label);
    if (scope.characters || scope.discoveries) {
      assert.deepEqual(next.team.characters, [], label);
      assert.equal(next.team.resurrectionUsesSpent, 0, label);
    }
    if (scope.maps || scope.characters) {
      assert.equal(next.run, null, label);
      assert.equal("journey" in next, false, label);
      assert.deepEqual(next.loops, {}, label);
      assert.deepEqual(next.stoppedLoops, {}, label);
      assert.deepEqual(next.awayReport, [], label);
    }
    // „Skrzynka” and „Programy” leave the journey, whose copy then belongs to no program.
    else if (state.journey && !scope.discoveries) {
      const { copy, ...journey } = loads(state).journey;
      const { copy: left, ...rest } = next.journey;
      assert.deepEqual(rest, journey, label);
      assert.deepEqual(left.program, copy.program, label);
      assert.equal(left.programId, scope.programs ? null : 1, label);
    }
    if (scope.maps) {
      assert.deepEqual(next.solvedMaps, [], label);
      assert.ok(
        next.team.characters.every((c) => c.completedMaps.length === 0),
        label,
      );
    }
    if (scope.discoveries)
      assert.deepEqual(next.understanding, newUnderstanding(), label);
    // „Odkrycia” ticks „Postacie”, so with the other four ticked the five are all ticked: the whole
    // game, a new game whose first program is number 1.
    const whole = FIELDS.every(
      (field) => scope[field] || (field === "characters" && scope.discoveries),
    );
    if (whole) assert.deepEqual(reset, newGame(T1), label);
    if (scope.programs && !whole) {
      assert.equal(next.programs.length, 1, label);
      assert.equal(next.programs[0].id, 2, label);
    }
    // A character is made where none is left, and then sent to a map once no run goes on, since a
    // run that stays is ended first; both states load.
    const idle = next.run ? end(next).state : next;
    const made =
      idle.team.characters.length > 0
        ? idle
        : createCharacter(idle, "Ada").state;
    const sent = send(
      made,
      { mapId: "forestEdge", characterId: made.team.characters[0].id },
      T1,
    ).state;
    loads(sent);
  }
});

test("Programy alone leaves one empty program under the next number and the run going on with its copy, which then belongs to no program", () => {
  const state = outings();
  const next = resetByScope(state, only("programs"), T1).state;
  assert.equal(next.programs.length, 1);
  assert.equal(next.programs[0].id, 2);
  assert.equal(next.programs[0].contentRevision, 0);
  assert.equal(next.programs[0].program.groups[0].rules.length, 0);
  assert.deepEqual(next.run, {
    ...state.run,
    copy: { ...state.run.copy, programId: null, deletedName: "Program" },
  });
  assert.deepEqual(next.loops, state.loops);
  assert.deepEqual(next.mapPrograms, {});
  assert.deepEqual(next.campPrograms, {});
  assert.equal(next.lastEnteredProgram, null);
  assert.deepEqual(next.ruleCounts, state.ruleCounts);
  loads(next);
});

// decision: D-173 "A map run that the game closes at the carrying of a saved game state (D-206) or at a reset (D-402) asks no such question: what becomes of the unsaved changes of its copy, D-546 gives."
test("the unsaved changes of a closed run's copy are kept as a program at the end of the list, unless the programs go too", () => {
  // decision: D-546 "Where the copy of the closed manual map run holds unsaved changes by the game's own measure (D-171, D-168), the game keeps it as a new program at the end of the list, named as D-169 gives, at the content revision 0; its program stays untouched, it is assigned to no character"
  // decision: D-546 "A reset with „Mapy” or „Postacie” keeps such a copy too, unless „Programy” goes with it, which takes the copy with the programs, and the window of the reset says which of the two happens where there are unsaved changes."
  const state = outings();
  const copy = state.run.copy;
  const edited = {
    ...state,
    run: {
      ...state.run,
      copy: {
        ...copy,
        program: { ...copy.program, nextRuleId: copy.program.nextRuleId + 1 },
      },
    },
  };
  for (const field of ["maps", "characters"]) {
    const kept = resetByScope(edited, only(field), T1);
    assert.equal(kept.keptName, "Program (z wyprawy)", field);
    assert.deepEqual(
      kept.state.programs.map((saved) => saved.name),
      ["Program", "Program (z wyprawy)"],
      field,
    );
    const [, program] = kept.state.programs;
    assert.deepEqual(program.program, edited.run.copy.program, field);
    // Program 1 stays assigned to both characters while they stand, and the kept one to none.
    assert.deepEqual(
      [kept.state.mapPrograms, kept.state.campPrograms],
      [field === "maps" ? { 1: 1, 2: 1 } : {}, {}],
      field,
    );
    assert.equal(kept.state.run, null, field);
    loads(kept.state);
  }

  const dropped = resetByScope(edited, only("maps", "programs"), T1);
  assert.equal(dropped.keptName, null);
  assert.equal(dropped.state.programs.length, 1);
});

test("Mapy opens the maps of a new game, makes the characters forget the maps they completed, and ends the outings", () => {
  const state = outings();
  assert.ok(state.team.characters[0].completedMaps.includes("forest"));
  const next = resetByScope(state, only("maps"), T1).state;
  assert.deepEqual(next.solvedMaps, []);
  assert.ok(next.team.characters.every((c) => c.completedMaps.length === 0));
  assert.equal(next.run, null);
  assert.deepEqual(next.loops, {});
  assert.deepEqual(next.stoppedLoops, {});
  assert.deepEqual(next.awayReport, []);
  assert.equal(next.team.characters.length, state.team.characters.length);
  loads(next);
});

// decision: D-1010 "A carried game ends a journey that goes on as such a return, while a reset leaves the character with those it left the camp with unless the journey had returned."
// decision: D-1451 "„Mapy” of a reset (D-402) closes a journey as D-546 gives"
test("Mapy closes a journey that goes on: the gear stays on the character, the backpack goes to the chest, and the camp keeps what it held before", () => {
  const gone = withJourney(
    {
      backpack: { moss: 1, fiber: 5 },
      gear: { ...withJourney().journey.character.gear, mainHand: "stick" },
    },
    { bringPlan: [], body: RETURNED.body, natureEnergy: 12.5 },
  );
  const entry = {
    ...camped().camp.characters[1],
    satiety: 88,
    natureEnergy: 33,
  };
  const state = {
    ...gone,
    camp: { ...gone.camp, characters: { ...gone.camp.characters, 3: entry } },
  };
  const { state: next, lost } = resetByScope(state, only("maps"), T1);
  // 58 berries lay there, so 2 of the 6 things enter.
  assert.equal(
    Object.values(next.team.chest.pieces).reduce((sum, n) => sum + n, 0),
    60,
  );
  assert.equal(
    Object.values(lost).reduce((sum, n) => sum + n, 0),
    4,
  );
  const ela = next.team.characters.find(({ id }) => id === 3);
  assert.equal(ela.gear.mainHand, "stick");
  assert.deepEqual(
    [next.camp.characters[3].satiety, next.camp.characters[3].natureEnergy],
    [88, 33],
  );
  loads(next);
});

// decision: D-1530 "A reset (D-402) closes a journey as it closes a manual map run, with no practice and no record of a return."
// decision: D-1531 "Both records stay with the character when its saved game state is carried to a new version (D-206), and a reset of „Mapy” alone leaves both (D-402)."
test("Mapy closes a journey that goes on with no practice and no record of a return, and „Najdalej” stays as it rose", () => {
  const gone = withJourney({}, { farthest: 7, practice: { exploration: 3 } });
  const elaOf = ({ team }) => team.characters.find(({ id }) => id === 3);
  const state = {
    ...gone,
    team: {
      ...gone.team,
      characters: gone.team.characters.map((character) =>
        character.id === 3
          ? { ...character, farthest: 7, farthestReturn: 2 }
          : character,
      ),
    },
  };
  const { state: next } = resetByScope(state, only("maps"), T1);
  assert.deepEqual(elaOf(next).skills, elaOf(state).skills);
  assert.equal(elaOf(next).farthest, 7);
  assert.equal(elaOf(next).farthestReturn, 2);
  loads(next);
});

// decision: D-1010 "A carried game ends a journey that goes on as such a return, while a reset leaves the character with those it left the camp with unless the journey had returned."
test("Mapy closes a journey that returned with the satiety and the energy it came with, and gives nothing twice", () => {
  const state = withJourney({ backpack: { moss: 1 } }, RETURNED);
  const { state: next, lost } = resetByScope(state, only("maps"), T1);
  assert.equal(next.camp.characters[3].satiety, 52.5);
  assert.equal(next.camp.characters[3].natureEnergy, 12.5);
  assert.deepEqual(next.team.chest.pieces, state.team.chest.pieces);
  assert.deepEqual(lost, {});
  loads(next);
});

test("the unsaved changes of a closed run and of a closed journey are kept as two programs, each named after its outing, unless the programs go too", () => {
  // decision: D-546 "A reset with „Mapy” or „Postacie” keeps such a copy too, unless „Programy” goes with it"
  const state = withJourney();
  const changedCopy = ({ copy }, more) => ({
    ...copy,
    program: { ...copy.program, nextRuleId: copy.program.nextRuleId + more },
  });
  const edited = {
    ...state,
    run: { ...state.run, copy: changedCopy(state.run, 1) },
    journey: { ...state.journey, copy: changedCopy(state.journey, 2) },
  };
  for (const field of ["maps", "characters"]) {
    const kept = resetByScope(edited, only(field), T1);
    assert.equal(kept.keptName, "Program (z wyprawy)", field);
    assert.equal(kept.keptJourneyName, "Program (z podróży)", field);
    assert.deepEqual(
      kept.state.programs.map(({ id, name }) => [id, name]),
      [
        [1, "Program"],
        [2, "Program (z wyprawy)"],
        [3, "Program (z podróży)"],
      ],
      field,
    );
    assert.deepEqual(
      kept.state.programs[2].program,
      edited.journey.copy.program,
      field,
    );
    loads(kept.state);
  }
  const dropped = resetByScope(edited, only("maps", "programs"), T1);
  assert.equal(dropped.keptJourneyName, null);
  assert.equal(dropped.state.programs.length, 1);
  const left = resetByScope(edited, only("programs"), T1);
  assert.equal(left.keptJourneyName, null);
  assert.deepEqual(left.state.journey.copy, {
    ...edited.journey.copy,
    programId: null,
    deletedName: "Program",
  });
});

/** The outings game with a camp: a campfire burning, numbers to leave, an entry and a report line. */
function camped() {
  const state = outings();
  return {
    ...state,
    camp: {
      campfireMinutes: 95,
      emberMinutesLeft: 0,
      embersUsed: false,
      leaveAtLeast: { berry: 10 },
      characters: {
        1: {
          satiety: 41.5,
          natureEnergy: 30,
          seed: 1,
          pieceRandom: 2,
          flintRandom: 3,
          cookingRandom: 4,
          dressingRandom: 5,
          dish: null,
          current: null,
          stop: null,
        },
      },
      report: [
        {
          characterId: 1,
          minutes: 30,
          made: { rope: 2 },
          practice: {},
          stops: [],
        },
      ],
    },
  };
}

// Catches a field of the camp a reset misses, or one it takes with a part it does not belong to.
test("a reset of a part takes from the camp only what belongs to its part, and the campfire burns on", () => {
  // decision: D-1011 "Of the camp, „Skrzynka” of a reset (D-402) takes every „Zostaw co najmniej” (D-1008), „Postacie” the work of the characters there with its report (D-1009), and „Mapy” that report alone."
  // decision: D-1011 "The campfire of the camp burns on through every scope but „Wszystko”."
  const state = camped();
  const { leaveAtLeast, characters, report } = state.camp;
  loads(state);
  for (const [field, expected] of Object.entries({
    chest: { leaveAtLeast: {}, characters, report },
    characters: { leaveAtLeast, characters: {}, report: [] },
    discoveries: { leaveAtLeast, characters: {}, report: [] },
    maps: { leaveAtLeast, characters, report: [] },
    programs: { leaveAtLeast, characters, report },
  })) {
    const next = resetByScope(state, only(field), T1).state;
    assert.deepEqual(
      next.camp,
      {
        campfireMinutes: 95,
        emberMinutesLeft: 0,
        embersUsed: false,
        ...expected,
      },
      `the reset of ${field}`,
    );
    loads(next);
  }
});

// Catches a loss named where the chest is emptied anyway, which would name a part of what went.
test("what does not fit in the chest is named with „Mapy” alone, and nothing with „Skrzynka” beside it", () => {
  // decision: D-546 "The chest takes first the gear that finds no place on a character, then the backpack of the manual map run, then that of a journey, then those of the loops in the order of the characters; what does not fit is lost and named"
  const state = outings();
  const full = {
    ...state,
    team: { ...state.team, chest: { pieces: { berry: 60 } } },
    run: {
      ...state.run,
      character: { ...state.run.character, backpack: { stick: 9 } },
    },
    loops: {},
  };
  assert.deepEqual(resetByScope(full, only("maps"), T1).lost, { stick: 9 });
  assert.deepEqual(resetByScope(full, only("maps", "chest"), T1).lost, {});
});
