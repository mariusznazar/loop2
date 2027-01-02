// The practice of a journey and the records it moves (D-1530, D-1531): practice is what the character did
// farther from the camp than its „Najdalej z powrotem” stood at the start, paid at the return alone, and
// a death that takes all practice zeroes that record. The tests count the expected practice from the
// events of the minutes and from the tiles those events say the character stood on.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  advanceMinutes,
  send,
  setProgram,
  settleDeath,
} from "../../dist/browser/sim/game.js";
import {
  advanceJourney,
  endJourney,
  restartJourney,
  setJourneyPaused,
  settleJourneyDeath,
} from "../../dist/browser/sim/journey.js";
import {
  advanceLoopRun,
  endLoopRun,
  startLoop,
} from "../../dist/browser/sim/loop.js";
import { inJourney } from "../../dist/browser/sim/outing.js";
import { switchProgram } from "../../dist/browser/sim/programs.js";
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
  withJourney,
} from "./journey-fixture.mjs";

const EXPLORE = { kind: "explore" };
const WANDER = { kind: "wander" };
const EAT = { kind: "eat", item: "berry" };
const fewer = (item, value) => ({ kind: "itemBelow", item, value });
const gather = (resource) => ({ kind: "gather", resource });

/** Gathers moss and berries on the way, eats, and goes back to the camp with three pieces of moss. */
const THERE_AND_BACK = tripProgram(
  { bring: [{ item: "moss", count: 9 }] },
  rule({ ...fewer("moss", 3), opposite: true }, { kind: "walkToCamp" }),
  always(EXPLORE),
  rule({ kind: "satietyBelow", value: 60 }, { kind: "eat", item: "berry" }),
  rule(fewer("moss", 3), gather("moss")),
  rule(fewer("berry", 6), gather("berry")),
  always(WANDER),
);
/** Never turns back, so its journey ends in a death unless the player ends it. */
const AWAY = tripProgram({}, always(EXPLORE), always(WANDER));
const OVER_THE_BORDER = T + 120_000;

const steps = ({ q, r }) => (Math.abs(q) + Math.abs(r) + Math.abs(q + r)) / 2;

/** `state` with the character `id` changed by `change`. */
const changed = (state, change, id = 1) => ({
  ...state,
  team: {
    ...state.team,
    characters: state.team.characters.map((character) =>
      character.id === id ? { ...character, ...change } : character,
    ),
  },
});
const ala = (state) => state.team.characters[0];
const practiceOf = (state) =>
  Object.fromEntries(
    Object.entries(ala(state).skills).map(([id, { practice }]) => [
      id,
      practice,
    ]),
  );

/** The camp game with a practised team, whose Ala came back from `threshold` tiles away. */
const game = (program, threshold = 0) =>
  changed(practised(atCamp(program)), {
    farthest: threshold,
    farthestReturn: threshold,
  });

/** The skill the effect of the minute grows, read from its events and the backpack; else null. */
function effectOf(before, after, events) {
  if (events.some(({ kind }) => kind === "tileRevealed")) return "exploration";
  const finished = events.find(({ kind }) => kind === "activityFinished");
  const action = finished?.activity.action;
  const held = (journey, item) => journey.character.backpack[item];
  if (action?.kind === "gather")
    return held(after, action.resource) > held(before, action.resource)
      ? "smallItemGathering"
      : null;
  if (action?.kind === "eat")
    return held(after, action.item) < held(before, action.item)
      ? "eating"
      : null;
  return null;
}

/**
 * The journey of `start` minute by minute while `going` holds: its last state, the practice counted
 * from the minutes beyond `threshold`, which every state must hold, and the count of the effects nearer.
 */
function walked(start, threshold, going = () => true) {
  let state = start;
  let at = { q: 0, r: 0 };
  const expected = {};
  let nearer = 0;
  let farthest = 0;
  for (let i = 0; i < 3000; i += 1) {
    const { journey } = state;
    if (journey.death || journey.completion || !going(journey, farthest)) break;
    const passed = advanceJourney(setJourneyPaused(state, false).state, 1);
    const moved = passed.events.find(({ kind }) => kind === "moved");
    if (moved) at = moved.to;
    farthest = Math.max(farthest, steps(at));
    const skill = effectOf(journey, passed.state.journey, passed.events);
    if (skill && steps(at) > threshold)
      expected[skill] = (expected[skill] ?? 0) + 1;
    else if (skill) nearer += 1;
    state = passed.state;
    assert.deepEqual(state.journey.practice, expected, `minute ${String(i)}`);
  }
  return { state, expected, nearer, farthest };
}

const paid = (before, practice) =>
  Object.fromEntries(
    Object.entries(before).map(([id, held]) => [
      id,
      held + (practice[id] ?? 0),
    ]),
  );

// invariant: journey-practice
test("a return pays the practice of the actions farther from the camp than the threshold, once", (t) => {
  nobodyAttacks(t);
  // decision: D-1530 "A return pays practice only for what the character did farther from the camp than its „Najdalej z powrotem” stood at the start of the journey, on the way out and back."
  for (const threshold of [0, 2]) {
    const start = game(THERE_AND_BACK, threshold);
    const gone = setOff(start, OVER_THE_BORDER);
    assert.equal(gone.journey.practiceFrom, threshold);
    const { state, expected, nearer, farthest } = walked(gone, threshold);
    assert.ok(state.journey.completion, "precondition: the return");
    assert.ok(Object.keys(expected).length > 1, "precondition: practice");
    assert.ok(threshold === 0 || nearer > 0, "precondition: nearer effects");
    assert.deepEqual(practiceOf(state), paid(practiceOf(start), expected));
    assert.equal(ala(state).farthestReturn, Math.max(threshold, farthest));
    assert.equal(ala(state).farthest, Math.max(threshold, farthest));
    assert.deepEqual(state.team.characters[1], start.team.characters[1]);

    assert.equal(advanceJourney(state, 5).state, state);
    assert.deepEqual(endJourney(state).state.team, state.team);
    assert.deepEqual(state.journey.practice, expected, "kept for the screen");
  }
});

// invariant: journey-practice
test("a death, „Zakończ” and „Restart” before the return pay nothing", () => {
  // decision: D-1530 "A death on a journey costs what a death on a game map costs (D-190), a use of the resurrection included."
  const start = game(AWAY);
  const gone = setOff(start);

  const died = walked(gone, 0);
  assert.ok(died.state.journey.death, "precondition: a death");
  assert.ok(died.expected.exploration > 0, "precondition: practice");
  const settled = settleJourneyDeath(died.state, T + 5).state;
  assert.deepEqual(practiceOf(settled), practiceOf(start));
  assert.equal(ala(settled).farthestReturn, 0);
  assert.equal(ala(settled).farthest, died.farthest);
  assert.deepEqual(settled.journey.practice, died.expected);

  const midway = walked(gone, 0, (journey) => journey.minute < 60);
  assert.ok(midway.expected.exploration > 0, "precondition: practice");
  for (const state of [
    endJourney(midway.state).state,
    restartJourney(midway.state, T + 1).state,
  ]) {
    assert.deepEqual(practiceOf(state), practiceOf(start));
    assert.equal(ala(state).farthestReturn, 0);
  }
});

/** Ala's journey one game minute before she has eaten a berry on the tile `at`. */
function eatingAt(threshold, at) {
  const gone = setOff(game(AWAY, threshold));
  const { minute, character } = gone.journey;
  const backpack = { ...character.backpack, berry: 1 };
  return withJourney(gone, {
    character: { ...character, at, backpack },
    current: {
      activity: { kind: "rule", ruleId: 1, action: EAT },
      startMinute: minute - 4,
      endMinute: minute + 1,
      stepTo: null,
    },
  });
}

test("a tile counts only farther than the threshold: the camp tile never, and one at the threshold not", () => {
  for (const [threshold, at, practice] of [
    [0, { q: 0, r: 0 }, {}],
    [0, { q: 1, r: 0 }, { eating: 1 }],
    [2, { q: 1, r: 0 }, {}],
    [2, { q: 2, r: -2 }, {}],
    [2, { q: 2, r: 1 }, { eating: 1 }],
  ]) {
    const { state } = advanceJourney(eatingAt(threshold, at), 1);
    assert.equal(state.journey.character.backpack.berry, 0, "precondition");
    assert.deepEqual(
      state.journey.practice,
      practice,
      `${String(threshold)} ${JSON.stringify(at)}`,
    );
  }
});

test("a blow of a fight counts by the same rule", () => {
  const fight = (threshold) => {
    const gone = setOff(
      game(tripProgram({}, always({ kind: "kick" })), threshold),
    );
    const { minute, character } = gone.journey;
    const combat = {
      creatureId: "wolf",
      attackMinute: minute,
      resolveMinute: minute + 1,
      // The tile the character fights on, `at` below.
      tilesToCamp: 2,
    };
    return advanceJourney(
      withJourney(gone, {
        character: { ...character, at: { q: 2, r: 0 } },
        current: null,
        activeCombat: combat,
        lastCombat: { ...combat, result: null },
      }),
      1,
    );
  };
  const blows = ({ events }) =>
    events.filter(
      ({ kind, exchange }) =>
        kind === "combatExchange" && exchange.characterAction?.damage > 0,
    ).length;
  const beyond = fight(1);
  assert.ok(blows(beyond) > 0, "precondition: a blow that lands");
  assert.equal(beyond.state.journey.practice.kicking, blows(beyond));
  const at = fight(2);
  assert.equal(blows(at), blows(beyond));
  assert.deepEqual(at.state.journey.practice, {});
});

test("the next journey takes its threshold from the record the return raised, „Restart” included", (t) => {
  nobodyAttacks(t);
  const first = walked(setOff(game(THERE_AND_BACK), OVER_THE_BORDER), 0);
  assert.ok(first.state.journey.completion, "precondition: the return");
  const again = restartJourney(first.state, T + 1).state;
  assert.equal(again.journey.practiceFrom, first.farthest);
  const next = setOff(endJourney(first.state).state, T + 2);
  assert.equal(next.journey.practiceFrom, first.farthest);
});

test("a change of the program on the way changes neither the records, the practice nor the loot", (t) => {
  // decision: D-1532 "The player may change the program during a journey, and the change alters neither the records nor the practice nor the loot of the journey."
  nobodyAttacks(t);
  const start = setOff(game(THERE_AND_BACK, 2), OVER_THE_BORDER);
  const carried = ({ character }) =>
    Object.values(character.backpack).some((count) => count > 0);
  const midway = walked(
    start,
    2,
    (journey) => !carried(journey) || !Object.keys(journey.practice).length,
  ).state;
  assert.ok(carried(midway.journey), "precondition: loot");
  assert.ok(Object.keys(midway.journey.practice).length, "precondition");
  assert.ok(ala(midway).farthest > 0, "precondition: „Najdalej”");
  assert.ok(ala(midway).farthestReturn > 0, "precondition: „z powrotem”");

  const kept = ({ team, journey }) => ({
    characters: team.characters,
    practice: journey.practice,
    practiceFrom: journey.practiceFrom,
    farthest: journey.farthest,
    farthestBefore: journey.farthestBefore,
    backpack: journey.character.backpack,
    backpackPieces: journey.character.backpackPieces,
  });
  const { program } = midway.journey.copy;
  const edited = inJourney(midway, (shown) =>
    setProgram(shown, {
      ...program,
      groups: [
        { ...program.groups[0], rules: program.groups[0].rules.slice(1) },
        ...program.groups.slice(1),
      ],
    }),
  ).state;
  assert.notDeepEqual(edited.journey.copy.program, program, "precondition");
  assert.deepEqual(kept(edited), kept(midway), "after an edit");

  // A second map program on the player's list, to switch the journey to.
  const id = edited.nextProgramId;
  const second = {
    ...edited,
    programs: [
      ...edited.programs,
      { ...edited.programs[0], id, name: "Dalej", program: AWAY },
    ],
    nextProgramId: id + 1,
  };
  const switched = inJourney(second, (shown) => switchProgram(shown, id)).state;
  assert.equal(switched.journey.copy.programId, id, "precondition");
  assert.deepEqual(kept(switched), kept(midway), "after a switch");
});

test("one span pays as the same span minute by minute", (t) => {
  nobodyAttacks(t);
  const start = game(THERE_AND_BACK, 2);
  const { last } = toItsEnd(setOff(start, OVER_THE_BORDER));
  assert.ok(last.journey.completion, "precondition: the return");
  const whole = advanceJourney(
    setOff(start, OVER_THE_BORDER),
    last.journey.minute + 50,
  );
  assert.deepEqual(whole.state, last);
});

const RECORDS = { farthest: 5, farthestReturn: 3 };
const records = (state) => {
  const { farthest, farthestReturn } = ala(state);
  return { farthest, farthestReturn };
};
const noneLeft = (state) => ({
  ...state,
  team: {
    ...state.team,
    resurrectionUsesSpent: 3,
    resurrectionNextReturnAtMs: T + 9_000_000,
  },
});
const DYING = { temperature: 30, satiety: 100, health: 0.1 };

/** The deaths of Ala by the three that settle one: a journey, a map run and an earning loop. */
const DEATHS = {
  journey: (state) => {
    const dying = withJourney(setOff(state), { body: DYING });
    return settleJourneyDeath(advanceJourney(dying, 1).state, T).state;
  },
  "map run": (state) => {
    const sent = send(state, { mapId: "forest", characterId: 1 }, T).state;
    const dying = { ...sent, run: { ...sent.run, body: DYING } };
    return settleDeath(advanceMinutes(dying, 1).state, T).state;
  },
  loop: (state) => {
    const ids = { mapId: "forest", characterId: 1 };
    const started = startLoop(state, ids, T).state;
    const held = started.loops[1];
    const dying = {
      ...started,
      loops: { 1: { ...held, run: { ...held.run, body: DYING } } },
    };
    return endLoopRun(advanceLoopRun(dying, 1, 1).state, 1, T).state;
  },
};

for (const [name, dies] of Object.entries(DEATHS))
  test(`a death of a ${name} that takes all practice zeroes „Najdalej z powrotem” alone`, () => {
    // decision: D-1531 "A death that takes all the practice of the character sets „Najdalej z powrotem” to zero and leaves „Najdalej”."
    // decision: D-190 "A death that takes all the practice of the character also sets its „Najdalej z powrotem” to zero and leaves its „Najdalej” (D-1531)."
    const trained = changed(practised(atCamp(AWAY)), RECORDS);
    const lost = dies(noneLeft(trained));
    assert.equal(ala(lost).generation, 2, "precondition: all is lost");
    assert.deepEqual(records(lost), { farthest: 5, farthestReturn: 0 });
    const kept = dies(trained);
    assert.equal(kept.team.resurrectionUsesSpent, 1, "precondition");
    assert.deepEqual(records(kept), RECORDS);
    const untrained = changed(atCamp(AWAY), RECORDS);
    assert.deepEqual(records(dies(noneLeft(untrained))), RECORDS);
  });
