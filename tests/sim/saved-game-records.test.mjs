// The records of a character's journeys in the game state and the saved game (D-1531): how „Najdalej”
// follows a journey, what a journey binds at its start, and what the strict load refuses (D-213).
import assert from "node:assert/strict";
import { test } from "node:test";
import { createCharacter } from "../../dist/browser/sim/game.js";
import {
  advanceJourney,
  endJourney,
  restartJourney,
  setJourneyPaused,
  settleJourneyDeath,
} from "../../dist/browser/sim/journey.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import {
  always,
  atCamp,
  nobodyAttacks,
  practised,
  rule,
  setOff,
  T,
  toItsEnd,
  tripProgram,
} from "./journey-fixture.mjs";
import { newKnowingGame } from "./understanding-fixture.mjs";

const WANDERING = tripProgram({}, always({ kind: "wander" }));

/** Gathers moss and berries on the way, eats, and goes back to the camp with three pieces of moss. */
const THERE_AND_BACK = tripProgram(
  { bring: [{ item: "moss", count: 9 }] },
  rule(
    { kind: "itemBelow", item: "moss", value: 3, opposite: true },
    { kind: "walkToCamp" },
  ),
  always({ kind: "explore" }),
  rule({ kind: "satietyBelow", value: 60 }, { kind: "eat", item: "berry" }),
  rule(
    { kind: "itemBelow", item: "moss", value: 3 },
    { kind: "gather", resource: "moss" },
  ),
  rule(
    { kind: "itemBelow", item: "berry", value: 6 },
    { kind: "gather", resource: "berry" },
  ),
  always({ kind: "wander" }),
);

/** The steps between the camp and a tile of the hex grid, in axial coordinates. */
const fromCamp = ({ q, r }) =>
  Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r));

const ala = (state) => state.team.characters.find(({ id }) => id === 1);

/** `state` with the character of number `id` holding the records given. */
const withRecords = (state, id, records) => ({
  ...state,
  team: {
    ...state.team,
    characters: state.team.characters.map((character) =>
      character.id === id ? { ...character, ...records } : character,
    ),
  },
});

/** The journey `minutes` game minutes on, going on after each pause of a discovery. */
function passed(state, minutes) {
  let next = state;
  for (let minute = 0; minute < minutes; minute += 1)
    next = advanceJourney(setJourneyPaused(next, false).state, 1).state;
  return next;
}

/** The numbers of the records and of the journey, as a state holds them. */
const numbers = (state) => ({
  characters: state.team.characters.map(({ farthest, farthestReturn }) => [
    farthest,
    farthestReturn,
  ]),
  journey: state.journey && {
    farthest: state.journey.farthest,
    practiceFrom: state.journey.practiceFrom,
    farthestBefore: state.journey.farthestBefore,
  },
});

const documentOf = (state) =>
  JSON.parse(JSON.stringify(savedGame({ ...state, saveTimeMs: T })));

function savesAndLoads(state, label) {
  const loaded = loadSavedGame(documentOf(state));
  assert.equal(loaded.ok, true, label);
  assert.deepEqual(numbers(loaded.state), numbers(state), label);
}

test("a new character has 0 and 0, and a journey started by it binds 0 and 0", () => {
  const state = createCharacter(newKnowingGame(), "Ala", "elementalMage").state;
  assert.equal(ala(state).farthest, 0);
  assert.equal(ala(state).farthestReturn, 0);
  savesAndLoads(state, "at creation");
  const going = setOff(atCamp(WANDERING));
  assert.equal(going.journey.practiceFrom, 0);
  assert.equal(going.journey.farthestBefore, 0);
  savesAndLoads(going, "at the start");
});

test("„Najdalej” of the character follows the journey at once, and stays after „Zakończ”", () => {
  // decision: D-1531 "Each character keeps two distances from the camp, each the fewest steps between a tile and the camp and never the steps the character made"
  // decision: D-1531 "„Najdalej” rises as the character goes and stays after every end of a journey"
  let state = setOff(atCamp(WANDERING));
  let farthestStood = 0;
  for (let minute = 0; minute < 60; minute += 1) {
    state = passed(state, 1);
    farthestStood = Math.max(
      farthestStood,
      fromCamp(state.journey.character.at),
    );
    assert.equal(ala(state).farthest, farthestStood, `minute ${minute + 1}`);
  }
  assert.ok(farthestStood > 1, "precondition: the character left the camp");
  savesAndLoads(state, "paused or going");
  savesAndLoads(setJourneyPaused(state, true).state, "paused");
  const ended = endJourney(state).state;
  assert.equal(ala(ended).farthest, farthestStood);
  assert.equal(ala(ended).farthestReturn, 0);
  savesAndLoads(ended, "after „Zakończ”");
});

test("a span of many minutes raises „Najdalej” to the farthest of the journey", (t) => {
  nobodyAttacks(t);
  let state = setOff(atCamp(WANDERING));
  for (let span = 0; span < 10; span += 1) {
    state = advanceJourney(setJourneyPaused(state, false).state, 60).state;
    assert.equal(ala(state).farthest, state.journey.farthest, `span ${span}`);
  }
  assert.ok(state.journey.farthest > 0, "precondition: the journey went out");
});

test("a journey binds the records of its start, keeps them, and a record above it stays", () => {
  const start = withRecords(atCamp(WANDERING), 1, {
    farthest: 500,
    farthestReturn: 3,
  });
  const going = passed(setOff(start), 30);
  assert.equal(going.journey.practiceFrom, 3);
  assert.equal(going.journey.farthestBefore, 500);
  assert.equal(ala(going).farthest, 500);
  const changed = passed(withRecords(going, 1, { farthestReturn: 1 }), 5);
  assert.equal(changed.journey.practiceFrom, 3);
  assert.equal(changed.journey.farthestBefore, 500);
});

test("„Najdalej” stays after „Restart”, and the new journey binds it", () => {
  // decision: D-1531 "„Najdalej” rises as the character goes and stays after every end of a journey, also after „Zakończ”, „Restart” and a reset that keeps the character."
  const going = passed(setOff(atCamp(WANDERING)), 60);
  const reached = going.journey.farthest;
  assert.ok(reached > 0, "precondition: the journey went out");
  const again = restartJourney(going, T + 1000).state;
  assert.equal(ala(again).farthest, reached);
  assert.equal(again.journey.farthest, 0);
  assert.equal(again.journey.farthestBefore, reached);
  savesAndLoads(again, "after „Restart”");
});

test("„Najdalej” stays after a death, and the saved game keeps it", () => {
  // decision: D-1531 "Each character keeps two distances from the camp, each the fewest steps between a tile and the camp and never the steps the character made"
  // decision: D-1531 "„Najdalej” rises as the character goes and stays after every end of a journey"
  const { last } = toItsEnd(setOff(practised(atCamp(WANDERING))));
  assert.ok(last.journey.death, "precondition: the journey ends in a death");
  const dead = settleJourneyDeath(last, T).state;
  assert.equal(ala(dead).farthest, last.journey.farthest);
  assert.ok(ala(dead).farthest > 0);
  savesAndLoads(dead, "after a death");
  assert.equal(ala(endJourney(dead).state).farthest, last.journey.farthest);
});

test("a journey that returned to the camp leaves „Najdalej” and saves with it", (t) => {
  nobodyAttacks(t);
  const { last } = toItsEnd(
    setOff(atCamp(THERE_AND_BACK, { moss: 1 }), T + 120_000),
  );
  assert.ok(last.journey.completion, "precondition: the journey returned");
  assert.ok(last.journey.farthest > 0);
  assert.equal(ala(last).farthest, last.journey.farthest);
  savesAndLoads(last, "after the return");
});

/** `document`, checked to load, so that a refusal of a changed one comes of the change. */
function loading(document) {
  assert.equal(loadSavedGame(document).ok, true, "precondition: it loads");
  return document;
}

/** A document with a journey that holds a record of 9 and 6 at its start. */
const held = () =>
  loading(
    documentOf(
      passed(
        setOff(
          withRecords(atCamp(WANDERING), 1, { farthest: 9, farthestReturn: 6 }),
        ),
        3,
      ),
    ),
  );

/** A document with a journey that went farther than the character had been before it. */
const raised = () => loading(documentOf(passed(setOff(atCamp(WANDERING)), 60)));

const NUMBERS = [
  ["farthest of a character", ({ team }) => team.characters[1], "farthest"],
  [
    "farthestReturn of a character",
    ({ team }) => team.characters[1],
    "farthestReturn",
  ],
  ["practiceFrom", ({ journey }) => journey, "practiceFrom"],
  ["farthestBefore", ({ journey }) => journey, "farthestBefore"],
];

function refused(document, label) {
  assert.deepEqual(
    loadSavedGame(document),
    { ok: false, reason: "shape" },
    label,
  );
}

test("the load refuses a number of the records left out or not a whole number from 0", () => {
  // invariant: save-version
  for (const [name, holder, key] of NUMBERS) {
    const left = held();
    delete holder(left.game)[key];
    refused(left, `${name} left out`);
    for (const value of [-1, 6.5, 2 ** 53, "1", null]) {
      const wrong = held();
      holder(wrong.game)[key] = value;
      refused(wrong, `${name} ${JSON.stringify(value)}`);
    }
  }
});

test("the load refuses „Najdalej z powrotem” above „Najdalej”", () => {
  // invariant: save-version
  const document = held();
  document.game.team.characters[1].farthestReturn = 1;
  refused(document, "a character of no journey with 0 and 1");
});

test("the load refuses a journey whose threshold of practice is above the record of its start", () => {
  // invariant: save-version
  const document = held();
  document.game.journey.practiceFrom = 10;
  refused(document, "practiceFrom 10 with farthestBefore 9");
});

test("the load refuses a character of a journey whose „Najdalej” is below that of its start", () => {
  // invariant: save-version
  const document = held();
  assert.ok(document.game.journey.farthest <= 8, "precondition: near");
  document.game.team.characters[0].farthest = 8;
  refused(document, "„Najdalej” 8 below 9 of the start");
});

test("the load refuses a character of a journey whose „Najdalej” is below the journey's", () => {
  // invariant: save-version
  const document = raised();
  const { farthest } = document.game.journey;
  assert.ok(farthest > 0, "precondition: the journey went out");
  document.game.team.characters[0].farthest = farthest - 1;
  refused(document, "„Najdalej” below the journey's");
});

test("the load takes a threshold of practice above the present „Najdalej z powrotem”, and the largest number", () => {
  const died = held();
  died.game.team.characters[0].farthestReturn = 0;
  assert.equal(loadSavedGame(died).ok, true, "a death set it to 0");
  const largest = held();
  largest.game.team.characters[1].farthest = Number.MAX_SAFE_INTEGER;
  largest.game.team.characters[1].farthestReturn = Number.MAX_SAFE_INTEGER;
  assert.equal(loadSavedGame(largest).ok, true, "the largest safe integer");
});
