// A journey beside the rest of the game: what the character on it cannot do until „Zakończ”, what the
// player can, and that neither the journey nor the manual map run and the earning loop of another
// character change each other.
import assert from "node:assert/strict";
import { test } from "node:test";
import { buyBranch } from "../../dist/browser/sim/branch-ranks.js";
import {
  advanceMinutes,
  end,
  passRealTime,
  send,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import {
  gearPick,
  putOnPiece,
  takeOffPiece,
} from "../../dist/browser/sim/gear.js";
import {
  advanceJourney,
  endJourney,
  passJourneyTime,
  restartJourney,
  setJourneyPaused,
  startJourney,
} from "../../dist/browser/sim/journey.js";
import { passLoops, startLoop } from "../../dist/browser/sim/loop.js";
import { isAtCamp } from "../../dist/browser/sim/loop-state.js";
import { deleteProgram } from "../../dist/browser/sim/programs.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { newUnderstanding } from "../../dist/browser/sim/understanding.js";
import { programWithRules } from "./program-fixture.mjs";
import {
  aboutToEnter,
  always,
  atCamp,
  practised,
  setOff,
  T,
  tripProgram,
  withJourney,
} from "./journey-fixture.mjs";

const MIN = 60_000;
const CAMP = { q: 0, r: 0 };
const WANDERER = tripProgram(
  {},
  always({ kind: "explore" }),
  always({ kind: "wander" }),
);

/** The game with a second map program, by which Ola goes, beside that of the journeys. */
function withSecondProgram(state) {
  const other = tripProgram(
    {},
    always({ kind: "explore" }),
    always({ kind: "gather", resource: "stick" }),
    always({ kind: "wander" }),
  );
  return {
    ...state,
    programs: [
      ...state.programs,
      { ...state.programs[0], id: 50, name: "Ola", program: other },
    ],
    nextProgramId: 51,
  };
}

const onMap = (state) =>
  send(state, { mapId: "forest", characterId: 2, programId: 50 }, T).state;

/** The journey ended by a step from beside the camp onto its tile. */
const returned = (state) =>
  advanceJourney(aboutToEnter(state, 1, { q: 1, r: 0 }, CAMP), 1).state;

test("a character on a journey, going on or ended, is not at the camp until „Zakończ”", () => {
  const state = atCamp(WANDERER);
  const gone = setOff(state);
  const back = returned(gone);
  assert.ok(back.journey.completion, "precondition: the return");
  assert.equal(isAtCamp(state, 1), true);
  for (const held of [gone, setJourneyPaused(gone, true).state, back]) {
    assert.equal(isAtCamp(held, 1), false);
    assert.equal(isAtCamp(held, 2), true, "another character stays there");
    assert.throws(
      () => send(held, { mapId: "forest", characterId: 1 }, T),
      /on a journey/,
    );
    assert.equal(
      startLoop(held, { mapId: "forest", characterId: 1 }, T).state,
      held,
    );
    assert.throws(
      () => startJourney(held, { characterId: 2 }, T),
      /a journey is in progress/,
      "one journey goes on at a time",
    );
  }
  assert.equal(isAtCamp(endJourney(back).state, 1), true);
});

test("a character in a manual map run, ended or not, or in an earning loop does not set off", () => {
  const state = withSecondProgram(atCamp(WANDERER));
  const run = onMap(state);
  const dead = {
    ...run,
    run: { ...run.run, death: { minute: 0, cause: "cold" } },
  };
  const looped = startLoop(state, { mapId: "forest", characterId: 2 }, T).state;
  assert.ok(looped.loops[2], "precondition: the loop goes on");
  for (const held of [run, dead, looped])
    assert.throws(
      () => startJourney(held, { characterId: 2 }, T),
      /in a map run or an earning loop/,
    );
  assert.throws(
    () => startJourney(state, { characterId: 9 }, T),
    /no character/,
  );
  assert.throws(() => restartJourney(state, T), /there is no journey/);
  assert.throws(() => endJourney(state), /there is no journey/);
});

test("setting off clears the note of a stopped earning loop of that character alone", () => {
  // The note of a stopped loop holds the practice it paid.
  const stoppedLoops = { 1: { exploration: 9 }, 2: { exploration: 4 } };
  const gone = setOff({ ...atCamp(WANDERER), stoppedLoops });
  assert.deepEqual(gone.stoppedLoops, { 2: { exploration: 4 } });
});

test("the camp neither feeds nor works a character on a journey, and goes on with the others", () => {
  const FEED = { kind: "feedCampfire", item: "stick" };
  const state = atCamp(WANDERER, { stick: 50 });
  const working = {
    ...state,
    programs: [
      ...state.programs,
      {
        id: 20,
        name: "Obóz",
        kind: "camp",
        program: programWithRules([always(FEED)]),
        contentRevision: 1,
      },
    ],
    nextProgramId: 21,
    campPrograms: { 1: 20 },
    camp: { ...state.camp, campfireMinutes: 9999 },
  };
  const timed = withSaveTime(working, T);
  const sticks = (from) =>
    passLoops(from, T, T + 60 * MIN).state.team.chest.pieces.stick;
  assert.ok(sticks(timed) < 50, "precondition: at the camp the work goes on");
  const gone = setOff(timed);
  assert.equal(sticks(gone), 50);
  assert.ok(sticks({ ...gone, campPrograms: { 2: 20 } }) < 50);
  const passed = passLoops(gone, T, T + 60 * MIN).state;
  assert.deepEqual(passed.journey, gone.journey);
});

test("the gear of a character on a journey does not change until „Zakończ”", () => {
  // decision: D-453 "The gear of a character on a journey cannot be changed until „Zakończ”."
  const state = atCamp(WANDERER, { stick: 3 });
  const gone = setOff(state);
  for (const held of [
    gone,
    setJourneyPaused(gone, true).state,
    returned(gone),
  ]) {
    const put = putOnPiece(held, 1, "mainHand", "stick");
    assert.equal(put.refusal, "journey");
    assert.equal(put.state, held);
    assert.equal(takeOffPiece(held, 1, "mainHand").refusal, "journey");
    assert.equal(
      gearPick(held, 1, "mainHand").takeOff.refusal ??
        gearPick(held, 1, "mainHand").takeOff,
      "journey",
    );
    assert.equal(
      putOnPiece(held, 2, "mainHand", "stick").state.team.characters[1].gear
        .mainHand,
      "stick",
    );
  }
  const home = endJourney(gone).state;
  assert.equal(
    putOnPiece(home, 1, "mainHand", "stick").state.team.characters[0].gear
      .mainHand,
    "stick",
  );
});

test("a rank is bought in a journey going on, paused or ended, and acts from the next start", () => {
  // decision: D-200 "A character on a journey gets a branch rank bought at any moment of the journey, paused or not, and after its end, save while a manual map run goes on, for the points it already has, the rank acting in a journey going on from its next game minute and otherwise from the next start of a journey or a map run."
  // decision: D-200 "A journey of one character does not close the purchases of another."
  const gone = setOff(practised(atCamp(WANDERER)));
  const buy = (state, id = 1) => buyBranch(state, id, "longStep").state;
  const rankOf = (state, id = 1) =>
    state.team.characters[id - 1].skills.exploration.ranks.longStep ?? 0;
  assert.equal(rankOf(buy(gone, 2), 2), 1);
  const going = buy(gone);
  assert.equal(
    going.journey.character.skills.exploration.ranks.longStep,
    1,
    "the journey going on acts with the rank at once",
  );
  assert.equal(rankOf(going), 1);
  for (const held of [returned(gone)]) {
    const bought = buy(held);
    assert.equal(rankOf(bought), 1);
    assert.deepEqual(bought.journey, held.journey, "not in this journey");
    const next = setOff(endJourney(bought).state, T + 1);
    assert.equal(next.journey.character.skills.exploration.ranks.longStep, 1);
    const sent = send(
      endJourney(bought).state,
      { mapId: "forest", characterId: 1 },
      T + 1,
    ).state;
    assert.equal(sent.run.character.skills.exploration.ranks.longStep, 1);
  }
});

test("a journey and the manual map run of another character do not touch each other", () => {
  const state = withSecondProgram(atCamp(WANDERER));
  const alone = advanceMinutes(onMap(state), 60).state;
  const journeyAlone = advanceJourney(
    startJourney(state, { characterId: 1 }, T).state,
    40,
  ).state;

  let both = onMap(state);
  both = startJourney(both, { characterId: 1, programId: 1 }, T).state;
  const { seed } = both.journey;
  assert.notEqual(seed, both.run.seed);
  // The two go on by turns.
  for (let turn = 0; turn < 20; turn += 1) {
    both = advanceMinutes(both, 3).state;
    both = advanceJourney(both, 2).state;
  }
  assert.ok(
    Object.values(alone.ruleCounts).some((count) => count > 1),
    "precondition: counts of the map run",
  );
  for (const key of [
    "run",
    "ruleCounts",
    "countsProgram",
    "ruleFaults",
    "paused",
    "realMsCarry",
  ])
    assert.deepEqual(both[key], alone[key], key);
  assert.equal(both.journey.minute, journeyAlone.journey.minute);
  const total = (counts) => Object.values(counts).reduce((a, b) => a + b, 0);
  assert.ok(total(both.journey.ruleCounts) > 1);

  // „Zakończ” of the one leaves the other, and the real time of the map run is not the journey's.
  const { journey } = both;
  assert.deepEqual(end(both).state.journey, journey);
  assert.deepEqual(endJourney(both).state.run, both.run);
  assert.deepEqual(passRealTime(both, 5000).state.journey, journey);
  assert.deepEqual(passJourneyTime(both, 5000).state.run, both.run);
});

test("the seed of a journey is drawn the same with another character's map run going on", () => {
  const state = withSecondProgram(atCamp(WANDERER));
  const run = onMap(state);
  const beside = startJourney(
    { ...run, lastSeed: state.lastSeed },
    { characterId: 1, programId: 1 },
    T,
  ).state;
  const alone = startJourney(state, { characterId: 1, programId: 1 }, T).state;
  assert.deepEqual(
    advanceJourney(beside, 90).state.journey,
    advanceJourney(alone, 90).state.journey,
  );
});

test("a journey and the earning loop of another character do not touch each other", () => {
  const state = withSaveTime(withSecondProgram(atCamp(WANDERER)), T);
  const looped = startLoop(
    state,
    { mapId: "forest", characterId: 2, programId: 50 },
    T,
  ).state;
  assert.ok(looped.loops[2], "precondition: the loop goes on");
  const alone = passLoops(looped, T, T + 100 * MIN).state;
  const gone = startJourney(looped, { characterId: 1, programId: 1 }, T).state;
  const moved = advanceJourney(gone, 70).state;
  assert.deepEqual(moved.loops, looped.loops);
  const both = passLoops(moved, T, T + 100 * MIN).state;
  assert.deepEqual(both.loops, alone.loops);
  assert.deepEqual(both.journey, moved.journey);
});

// Catches the counts of the map run left on the old rules when the first chill of a journey writes its
// rule into the program they count.
test("the rule that the first chill of a journey writes into the program of a map run gets a count there", () => {
  const knowing = atCamp(tripProgram({}, always({ kind: "wander" })));
  const state = { ...knowing, understanding: newUnderstanding() };
  const run = send(state, { mapId: "forest", characterId: 2 }, T).state;
  const ended = end(advanceMinutes(run, 5).state).state;
  assert.equal(ended.countsProgram, 1, "precondition: counts beside it");
  const chilled = withJourney(setOff(ended), {
    body: { temperature: 35, satiety: 90, health: 100 },
  });
  const { state: after } = advanceJourney(chilled, 1);
  const rules = after.programs[0].program.groups.flatMap(
    (group) => group.rules,
  );
  assert.ok(rules.length > 1, "precondition: a rule was written");
  assert.deepEqual(
    Object.keys(after.ruleCounts).sort(),
    rules.map(({ id }) => String(id)).sort(),
  );
  assert.deepEqual(
    Object.keys(after.journey.ruleCounts).sort(),
    after.journey.copy.program.groups
      .flatMap((group) => group.rules)
      .map(({ id }) => String(id))
      .sort(),
  );
});

test("the deletion of the program of a journey leaves its copy with the name of the deleted one", () => {
  const gone = setOff(withSecondProgram(atCamp(WANDERER)));
  const [program] = gone.programs;
  const { copy } = deleteProgram(gone, program.id).state.journey;
  assert.equal(copy.programId, null);
  assert.equal(copy.deletedName, program.name);
  assert.deepEqual(copy.program, gone.journey.copy.program);
});

test("the saved document holds the journey beside the rest of the game, and the load gives both back with the journey paused", () => {
  // invariant: save-version
  const gone = withSaveTime(setOff(atCamp(WANDERER)), T);
  const loaded = loadSavedGame(JSON.parse(JSON.stringify(savedGame(gone))));
  assert.equal(loaded.ok, true);
  const { journey, ...rest } = loaded.state;
  const { journey: saved, ...without } = gone;
  assert.deepEqual(journey, { ...saved, paused: true });
  assert.deepEqual(rest, JSON.parse(JSON.stringify(without)));
});
