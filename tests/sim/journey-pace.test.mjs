// The pace of a journey, which is its own and never that of the maps, and how far from the camp the
// character of a journey went.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  newGame,
  passRealTime,
  send,
  setPace,
} from "../../dist/browser/sim/game.js";
import {
  advanceJourney,
  endJourney,
  passJourneyTime,
  restartJourney,
  setJourneyPace,
} from "../../dist/browser/sim/journey.js";
import { inJourney, journeyShown } from "../../dist/browser/sim/outing.js";
import { frozen } from "./frozen.mjs";
import {
  aboutToEnter,
  always,
  atCamp,
  setOff,
  T,
  toItsEnd,
  tripProgram,
} from "./journey-fixture.mjs";

const WANDER = { kind: "wander" };
const wandering = () => atCamp(tripProgram({}, always(WANDER)));
const minutes = (state, realMs) =>
  passJourneyTime(state, realMs).state.journey.minute;

test("a journey passes at its own pace, 1× in a new game, and never at the pace of the maps", () => {
  // decision: D-1550 "A journey goes at one game minute per real second, which the player may only double, by a setting of its own apart from the pace of a game map."
  assert.equal(newGame().journeyPace, 1);
  const gone = setPace(setOff(wandering()), 16).state;
  assert.equal(minutes(gone, 6000), 6);
  const faster = setJourneyPace(frozen(gone), 2).state;
  assert.equal(minutes(faster, 6000), 12);
  assert.equal(faster.pace, 16);
});

test("the pace of a journey does not reach the map run of another character", () => {
  const sent = send(
    wandering(),
    { mapId: "forest", characterId: 2, programId: 1 },
    T,
  ).state;
  const faster = setJourneyPace(setOff(sent), 2).state;
  assert.equal(passRealTime(faster, 6000).state.run.minute, 6);
});

test("the pace of a journey is 1× or 2× alone", () => {
  const gone = setOff(wandering());
  for (const pace of [0, 4, 16, 1.5, "2", undefined])
    assert.throws(() => setJourneyPace(gone, pace), String(pace));
});

test("the pace of a journey is picked without one too, and stays for the next", () => {
  const picked = setJourneyPace(wandering(), 2).state;
  const gone = setOff(picked);
  assert.equal(minutes(gone, 6000), 12);
  for (const state of [
    restartJourney(gone, T + 1).state,
    endJourney(gone).state,
  ])
    assert.equal(state.journeyPace, 2);
});

test("a journey is shown at its pace, and an act in it leaves the pace of the maps", () => {
  const gone = setPace(setJourneyPace(setOff(wandering()), 2).state, 8).state;
  assert.equal(journeyShown(gone).pace, 2);
  const after = inJourney(frozen(gone), (shown) =>
    setJourneyPace(shown, 1),
  ).state;
  assert.equal(after.pace, 8);
  assert.equal(after.journeyPace, 1);
});

/** Tiles of the hex grid from the camp, at the middle of the grid. */
const fromCamp = ({ q, r }) =>
  Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r));

test("a journey starts 0 tiles far and keeps the farthest tile its character stood on", () => {
  const gone = setOff(wandering());
  assert.equal(gone.journey.farthest, 0);
  const out = advanceJourney(
    aboutToEnter(gone, 1, { q: 3, r: 0 }, { q: 4, r: 0 }),
    1,
  ).state;
  assert.equal(out.journey.farthest, 4);
  const back = advanceJourney(
    aboutToEnter(out, 1, { q: 3, r: 0 }, { q: 2, r: 0 }),
    1,
  ).state;
  assert.deepEqual(back.journey.character.at, { q: 2, r: 0 });
  assert.equal(back.journey.farthest, 4);
});

// Catches the distance read only where a span of minutes ends.
test("the farthest tile counts after every step of a span of many minutes", () => {
  const gone = setOff(wandering());
  const { states } = toItsEnd(gone, 400);
  const walked = states.map(({ journey }) => fromCamp(journey.character.at));
  const farthest = Math.max(...walked);
  assert.ok(farthest > walked.at(-1), "precondition: back from the farthest");
  assert.equal(advanceJourney(gone, 400).state.journey.farthest, farthest);
});
