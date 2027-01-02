// The purchases of branch ranks during a journey (D-200, D-492): a rank bought while the journey of a
// character goes on, paused or not, acts from the next game minute of that journey; a take-back waits
// for the end of the journey; a manual map run refuses every purchase; and „Restart” and the save take
// the ranks the character holds.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  buyBranch,
  takeBackBranch,
} from "../../dist/browser/sim/branch-ranks.js";
import { send, withSaveTime } from "../../dist/browser/sim/game.js";
import {
  advanceJourney,
  endJourney,
  restartJourney,
  setJourneyPaused,
} from "../../dist/browser/sim/journey.js";
import { actionMinutes } from "../../dist/browser/sim/skills.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import {
  aboutToEnter,
  always,
  atCamp,
  practised,
  setOff,
  T,
  tripProgram,
} from "./journey-fixture.mjs";

const CAMP = { q: 0, r: 0 };
const WANDERER = tripProgram(
  {},
  always({ kind: "explore" }),
  always({ kind: "wander" }),
);

/** The journey ended by a step from beside the camp onto its tile. */
const returned = (state) =>
  advanceJourney(aboutToEnter(state, 1, { q: 1, r: 0 }, CAMP), 1).state;

const rankOf = (skills) => skills.exploration.ranks.longStep ?? 0;

// decision: D-200 "A character on a journey gets a branch rank bought at any moment of the journey, paused or not, and after its end, save while a manual map run goes on, for the points it already has, the rank acting in a journey going on from its next game minute and otherwise from the next start of a journey or a map run."
test("a rank bought in a going journey acts from its next game minute", () => {
  const gone = setOff(practised(atCamp(WANDERER)));
  const bought = buyBranch(gone, 1, "longStep").state;
  assert.equal(rankOf(bought.journey.character.skills), 1);
  assert.equal(rankOf(bought.team.characters[0].skills), 1);
  assert.equal(
    actionMinutes(5, "walkTo", gone.journey.character.skills),
    5,
    "precondition: a step of five minutes before the rank",
  );
  assert.equal(
    actionMinutes(5, "walkTo", bought.journey.character.skills),
    3,
    "the rank shortens the next step by its two minutes (longStep)",
  );
  const passed = advanceJourney(bought, 1).state;
  assert.equal(rankOf(passed.journey.character.skills), 1);
});

// decision: D-200 "A character on a journey gets a branch rank bought at any moment of the journey, paused or not, and after its end, save while a manual map run goes on, for the points it already has, the rank acting in a journey going on from its next game minute and otherwise from the next start of a journey or a map run."
test("a rank is bought in a paused going journey too", () => {
  const paused = setJourneyPaused(
    setOff(practised(atCamp(WANDERER))),
    true,
  ).state;
  const bought = buyBranch(paused, 1, "longStep").state;
  assert.equal(rankOf(bought.journey.character.skills), 1);
  assert.equal(bought.journey.paused, true, "the pause stays");
});

// decision: D-492 "While a journey of the character goes on, paused or not, the game takes back none of its ranks, though a rank can be bought then (D-200)."
test("a take-back is refused while the journey goes on, paused or not, and taken after its end", () => {
  const bought = buyBranch(practised(atCamp(WANDERER)), 1, "longStep").state;
  const gone = setOff(bought);
  assert.equal(takeBackBranch(gone, 1, "longStep").state, gone);
  const paused = setJourneyPaused(gone, true).state;
  assert.equal(takeBackBranch(paused, 1, "longStep").state, paused);
  const ended = endJourney(returned(gone)).state;
  const taken = takeBackBranch(ended, 1, "longStep").state;
  assert.equal(rankOf(taken.team.characters[0].skills), 0);
});

// decision: D-200 "A journey of one character does not close the purchases of another."
test("a purchase for a character at the camp beside a journey goes through", () => {
  const gone = setOff(practised(atCamp(WANDERER)));
  const bought = buyBranch(gone, 2, "longStep").state;
  assert.equal(rankOf(bought.team.characters[1].skills), 1);
  assert.deepEqual(
    bought.journey,
    gone.journey,
    "the journey keeps its skills",
  );
});

// decision: D-200 "The player buys so also while a manual map run waits in a pause, or has ended and waits for „Restart” or „Zakończ”, and „Restart” then starts with the skills of the map run it replaces, or, after a death that took the character's practice and ranks, with what the character was left with, so not with a rank bought in that wait; while a manual map run goes on, neither paused nor ended, the game refuses a purchase."
test("a manual map run going on refuses a purchase for every character", () => {
  const running = send(
    practised(atCamp(WANDERER)),
    { mapId: "forest", characterId: 1 },
    T,
  ).state;
  assert.equal(buyBranch(running, 1, "longStep").state, running);
  assert.equal(buyBranch(running, 2, "longStep").state, running);
});

// decision: D-200 "„Restart” of a journey takes the skills the character has at that moment, the ranks bought on the way included."
test("„Restart” after a return takes the ranks bought on the way", () => {
  const bought = buyBranch(
    setOff(practised(atCamp(WANDERER))),
    1,
    "longStep",
  ).state;
  const back = returned(bought);
  assert.ok(back.journey.completion, "precondition: the return");
  const restarted = restartJourney(back, T + 1).state;
  assert.equal(rankOf(restarted.journey.character.skills), 1);
  assert.equal(rankOf(restarted.team.characters[0].skills), 1);
});

// decision: D-200 "„Restart” of a journey takes the skills the character has at that moment, the ranks bought on the way included."
test("„Restart” in the middle of a journey takes the ranks bought on the way", () => {
  const bought = buyBranch(
    setOff(practised(atCamp(WANDERER))),
    1,
    "longStep",
  ).state;
  const restarted = restartJourney(bought, T + 1).state;
  assert.equal(rankOf(restarted.journey.character.skills), 1);
});

// decision: D-200 "„Restart” of a journey takes the skills the character has at that moment, the ranks bought on the way included."
test("a journey with a rank bought on the way is saved and loads with it", () => {
  const bought = buyBranch(
    setOff(practised(atCamp(WANDERER))),
    1,
    "longStep",
  ).state;
  const saved = withSaveTime(bought, T);
  const loaded = loadSavedGame(JSON.parse(JSON.stringify(savedGame(saved))));
  assert.equal(loaded.ok, true);
  assert.equal(rankOf(loaded.state.journey.character.skills), 1);
  assert.equal(rankOf(loaded.state.team.characters[0].skills), 1);
});
