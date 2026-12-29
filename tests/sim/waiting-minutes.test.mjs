// The minutes an earning loop waits for its whole set (D-179): when the character sets off, who of
// several takes a thing they all wait for, and the absence against the open game.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  createCharacter,
  setProgram,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { putOnPiece, takeOffPiece } from "../../dist/browser/sim/gear.js";
import {
  catchUp,
  catchUpPart,
  passLoops,
  startLoop,
} from "../../dist/browser/sim/loop.js";
import { campEntry, campProgramsOf, rule, under } from "./camp-fixture.mjs";
import { shortOfCompletion } from "./completion-fixture.mjs";
import { frozen } from "./frozen.mjs";
import { programFromRules } from "./program-fixture.mjs";
import { completedByAll, newKnowingGame } from "./understanding-fixture.mjs";

const MIN = 60_000;
const S = 1_760_000_800_000;

const ROPE = { kind: "craft", item: "rope" };
const EAT = { kind: "eat", item: "berry" };
const entry = (item, count) => ({ item, count });
const ONE_ROPE = [entry("rope", 1)];

const trip = (take, bring = [], waitForAll = false) => ({
  ...programFromRules(),
  tripPlan: { take, bring, ...(waitForAll && { waitForAll }) },
});

/** A character that waits for all of `take`. */
const waiter = (take, rest = {}) => ({
  ...rest,
  loop: { program: trip(take, [], true) },
});

/** A character that ends the making of a rope in the game minute `minute`. */
const maker = (minute) => ({ current: under(ROPE, 10, minute) });

/** A character that completes its map run in the game minute `minute`, carrying `backpack`. */
const carrier = (minute, program, backpack = {}) => ({
  loop: { program, change: shortOfCompletion(minute), backpack },
});

const practised = (character) => ({
  ...character,
  skills: Object.fromEntries(
    Object.entries(character.skills).map(([id, skill]) => [
      id,
      { ...skill, practice: 1 },
    ]),
  ),
});

/**
 * A saved game with one craftsman for each of `people`, numbered from 1, who completed Las and has a
 * practice of 1 in every skill: `rules` make its camp program, `loop` puts it in an earning loop on
 * Las, and the rest stands in its camp entry. The campfire of the camp burns through every test.
 */
function game(people, pieces) {
  let state = setProgram(newKnowingGame(), programFromRules()).state;
  for (let made = 0; made < people.length; made += 1)
    state = createCharacter(state, "Ala", "craftsman").state;
  state = completedByAll({ ...state, solvedMaps: ["forestEdge", "forest"] });
  const { programs, campPrograms } = campProgramsOf(people);
  const entries = people.map(({ satiety, current = null }, index) => [
    index + 1,
    campEntry({ satiety, current, seed: index + 1 }),
  ]);
  state = {
    ...state,
    programs: [...state.programs, ...programs],
    campPrograms,
    camp: {
      ...state.camp,
      campfireMinutes: 9999,
      characters: Object.fromEntries(entries),
    },
    team: {
      ...state.team,
      characters: state.team.characters.map(practised),
      chest: { pieces },
    },
  };
  for (const [index, { loop }] of people.entries())
    if (loop) state = withLoop(state, index + 1, loop);
  return withSaveTime(state, S);
}

/** `state` with the character in an earning loop by `program`, its map run, if any, changed. */
function withLoop(state, id, { program, change = {}, backpack = {} }) {
  const [first, ...rest] = state.programs;
  const started = startLoop(
    { ...state, programs: [{ ...first, program }, ...rest] },
    { mapId: "forest", characterId: id, programId: first.id },
    S,
  ).state;
  const loop = started.loops[id];
  if (loop.run === null) return started;
  const { character } = loop.run;
  const run = {
    ...loop.run,
    ...change,
    character: {
      ...character,
      backpack: { ...character.backpack, ...backpack },
    },
  };
  return { ...started, loops: { ...started.loops, [id]: { ...loop, run } } };
}

/** The open game over `minutes` minutes from `fromMs`, one reading for each. */
function openGame(state, minutes, fromMs = S) {
  let current = state;
  const events = [];
  for (let minute = 0; minute < minutes; minute += 1) {
    const at = fromMs + minute * MIN;
    const passed = passLoops(current, at, at + MIN);
    current = passed.state;
    events.push(...passed.events);
  }
  return { state: current, events };
}

/** An absence over `minutes` minutes, made up in parts of `size` of them. */
function inParts(state, minutes, size) {
  const now = S + minutes * MIN;
  let current = state;
  const events = [];
  for (let clockMs = S; clockMs < now;) {
    const part = catchUpPart(current, clockMs, now, size);
    current = part.state;
    clockMs = part.clockMs;
    events.push(...part.events);
  }
  return { state: current, events };
}

/** The open game over `closed` minutes, then the game kept in memory and made up to `minutes`. */
function closedAfter(state, closed, minutes) {
  const before = openGame(state, closed);
  const saved = withSaveTime(before.state, S + closed * MIN);
  const kept = JSON.parse(JSON.stringify(saved));
  const back = catchUp(kept, S + minutes * MIN);
  return {
    state: withSaveTime(back.state, S),
    events: [...before.events, ...back.events],
  };
}

/** What passed, without the reports, which only an absence writes. */
const unreported = ({ state, events }) => ({
  state: { ...state, awayReport: [], camp: { ...state.camp, report: [] } },
  events,
});

/**
 * The state after `minutes` minutes of the open game, once every other way of passing them has given
 * the same state and events. The game is closed after each of the first minutes in turn.
 */
function after(state, minutes) {
  const open = unreported(openGame(state, minutes));
  const now = S + minutes * MIN;
  const ways = [
    ["one reading", passLoops(state, S, now)],
    ["an absence", catchUp(state, now)],
    ["parts of 1", inParts(state, minutes, 1)],
    ["parts of 7", inParts(state, minutes, 7)],
  ];
  for (let closed = 1; closed < Math.min(minutes, 14); closed += 1)
    ways.push([
      `closed after minute ${closed}`,
      closedAfter(state, closed, minutes),
    ]);
  for (const [way, passed] of ways)
    assert.deepEqual(unreported(passed), open, `${minutes} minutes: ${way}`);
  return open.state;
}

const waits = (state, id) => state.loops[id].run === null;

/** What the chest holds, with no key at zero. */
const held = ({ team }) =>
  Object.fromEntries(
    Object.entries(team.chest.pieces).filter(([, count]) => count > 0),
  );

// Catches a loop that never looks again, one that takes a part of its set, and a map run that takes
// its first minute from the minute of the check.
test("once the third thing is in the chest the character sets off with all three, its map run counting from the next minute", () => {
  // decision: D-179 "The trip plan holds a switch: with „Wchodź z tym, co jest”, which a new program has, a map run starts with what the chest gives, and with „Czekaj na komplet” only once the chest holds everything of the list „Zabierz” that the map lets in and the backpack holds."
  const set = [entry("stick", 2), entry("moss", 3), entry("rope", 1)];
  const pieces = { stick: 2, moss: 4, fiber: 3 };
  const state = game([waiter(set, { satiety: 55 }), maker(2)], pieces);
  const { seed } = state.loops[1].waiting;

  // The rope comes in minute 2 after the turn of the character that waits.
  const made = after(state, 2);
  assert.ok(waits(made, 1));
  assert.deepEqual(held(made), { stick: 2, moss: 4, rope: 1 });

  const off = after(state, 3);
  assert.ok(!waits(off, 1), "it sets off in minute 3");
  const { run, runNumber } = off.loops[1];
  assert.ok(!("waiting" in off.loops[1]));
  assert.equal(run.minute, 0);
  assert.equal(run.seed, seed);
  assert.equal(runNumber, 1);
  assert.deepEqual(run.body, { temperature: 37, satiety: 100, health: 100 });
  const { stick, moss, rope } = run.character.backpack;
  assert.deepEqual({ stick, moss, rope }, { stick: 2, moss: 3, rope: 1 });
  assert.deepEqual(held(off), { moss: 1 });
  // Three minutes at the camp, 0.6 satiety each.
  assert.equal(off.camp.characters[1].satiety, 53.2);
  assert.deepEqual(openGame(state, 3).events, [
    { kind: "loopSetOff", characterId: 1 },
  ]);

  const gone = after(state, 4);
  assert.equal(gone.loops[1].run.minute, 1);
  assert.equal(gone.camp.characters[1].satiety, 53.2);
});

test("of two characters waiting for the rope a third makes the first whose turn comes takes it, and the other waits on", () => {
  // decision: D-179 "Nobody reserves a thing of a whole set: within one game minute the characters check theirs in the team's order, and the first whose set is whole takes all of it."
  const one = waiter(ONE_ROPE);
  for (const [people, minute, first, other] of [
    [[one, one, maker(2)], 3, 1, 2],
    [[one, maker(2), one], 2, 3, 1],
    [[maker(2), one, one], 2, 2, 3],
  ]) {
    const state = game(people, { fiber: 3 });
    const before = after(state, minute - 1);
    assert.ok(waits(before, first) && waits(before, other));
    const off = after(state, minute);
    assert.equal(off.loops[first].run?.character.backpack.rope, 1);
    assert.deepEqual(held(off), {});
    assert.ok(waits(after(state, minute + 5), other));
  }
});

test("of two characters waiting for the rope a third brings the first whose turn comes takes it, unless the third takes it back at once", () => {
  const one = waiter(ONE_ROPE);
  const brings = carrier(2, trip([], ONE_ROPE), { rope: 1 });
  for (const [people, minute, first, other] of [
    [[one, one, brings], 3, 1, 2],
    [[brings, one, one], 2, 2, 3],
  ]) {
    const state = game(people, {});
    assert.ok(waits(after(state, minute - 1), first));
    const off = after(state, minute);
    assert.equal(off.loops[first].run?.character.backpack.rope, 1);
    assert.ok(waits(off, other));
  }

  const keeps = carrier(2, trip(ONE_ROPE, ONE_ROPE), { rope: 1 });
  const kept = after(game([keeps, one], {}), 6);
  assert.equal(kept.loops[1].runNumber, 2, "precondition: it came back");
  assert.equal(kept.loops[1].run.character.backpack.rope, 1);
  assert.ok(waits(kept, 2));
});

/** Waits for a rope, eats a berry to the end of minute 4 and makes rope next. */
const eating = waiter(ONE_ROPE, {
  satiety: 50,
  current: under(EAT, 5, 4),
  rules: [rule(ROPE)],
});

test("a set that comes during an action and stays whole sends the character off as that action ends, before it begins another", () => {
  // decision: D-239 "A waiting character ends the action under way before it sets off: its whole set (D-179) is checked anew in the game minute in which that action ends, and in each game minute where the character does nothing, always before a next action starts."
  const state = game([maker(2), eating], { fiber: 9, berry: 1 });
  const during = after(state, 3);
  assert.equal(during.team.chest.pieces.rope, 1);
  assert.ok(waits(during, 2));
  assert.deepEqual(during.camp.characters[2].current, under(EAT, 5, 1));

  const off = after(state, 4);
  assert.equal(off.loops[2].run?.character.backpack.rope, 1);
  assert.deepEqual(held(off), { fiber: 6 });
  assert.equal(off.camp.characters[2].current, null);
  // The meal took hold: 50, less four minutes of 0.6, and 25 for the berry.
  assert.equal(off.camp.characters[2].satiety, 72.6);
  assert.equal(off.team.characters[1].skills.eating.practice, 2);
});

test("a set whole during an action and short at its end leaves the character waiting, and it begins its next action", () => {
  // decision: D-239 "The game does not keep that the set was whole before."
  const taker = carrier(3, trip(ONE_ROPE));
  const state = game([maker(2), eating, taker], { fiber: 9, berry: 1 });
  assert.equal(after(state, 2).team.chest.pieces.rope, 1);
  const taken = after(state, 3);
  assert.equal(taken.loops[3].run.character.backpack.rope, 1);

  const on = after(state, 4);
  assert.ok(waits(on, 2));
  assert.deepEqual(on.camp.characters[2].current, under(ROPE, 10, 10));
  // A rope of its own making is whole as well, once that making ends.
  assert.ok(waits(after(state, 13), 2));
  assert.equal(after(state, 14).loops[2].run?.character.backpack.rope, 1);
});

test("the whole set is what the backpack of the minute holds, so taking off a carrier can send the character off", () => {
  // decision: D-453 "While that earning loop waits for the things of its list „Zabierz” (D-179), no map run goes on and the change acts at once, as at the camp."
  // With hideCarrier 20 places ask for 1 moss and 19 sticks, without it 15 places for 1 and 14.
  const set = [entry("moss", 1), entry("stick", 20)];
  const put = putOnPiece(
    game([waiter(set)], { stick: 15, hideCarrier: 1 }),
    1,
    "back",
    "hideCarrier",
  );
  assert.equal(put.refusal, null, "precondition: the carrier is worn");
  const chest = { pieces: { stick: 15, moss: 1 } };
  const worn = { ...put.state, team: { ...put.state.team, chest } };
  const waiting = after(worn, 3);
  assert.ok(waits(waiting, 1));

  const bare = takeOffPiece(waiting, 1, "back");
  assert.equal(bare.refusal, null, "precondition: the carrier is off");
  const off = after(bare.state, 1);
  assert.equal(off.loops[1].run?.character.backpack.stick, 14);
  assert.deepEqual(held(off), { stick: 1, hideCarrier: 1 });
});

test("a character that set off after waiting and dies in its first map run comes back with what it set off with", () => {
  // decision: D-1010 "Of an earning loop only the map runs completed since the character last left the camp count here, so a character that waited there for the things of its list „Zabierz” (D-179) and has completed none since comes back with what it last left the camp with."
  const people = [waiter(ONE_ROPE, { satiety: 40 }), maker(1)];
  const off = openGame(game(people, { fiber: 3 }), 2).state;
  assert.ok(!waits(off, 1), "precondition: it set off");
  const loop = off.loops[1];
  const body = { temperature: 30, satiety: 90, health: 0.1 };
  const dying = {
    ...off,
    loops: { 1: { ...loop, run: { ...loop.run, body } } },
  };
  const back = openGame(dying, 1, S + 2 * MIN).state;
  assert.equal(back.team.resurrectionUsesSpent, 1, "precondition: it died");
  assert.ok(waits(back, 1));
  // 40, less the two minutes of 0.6 before it set off.
  assert.equal(back.camp.characters[1].satiety, 38.8);
});

test("the report of an absence counts the minute of setting off as no stop of the work, and the things taken as gone from the chest", () => {
  const set = [entry("stick", 2), entry("rope", 1)];
  const idle = waiter(set, { rules: [rule(EAT)] });
  const state = game([maker(3), idle], { stick: 3, fiber: 3 });
  const { awayReport, camp } = catchUp(state, S + 9 * MIN).state;
  assert.deepEqual(camp.report, [
    {
      characterId: 2,
      minutes: 3,
      made: {},
      practice: {},
      stops: [{ stop: { kind: "missing", item: "berry" }, minutes: 2 }],
    },
  ]);
  assert.deepEqual(awayReport[0].chest, { stick: -2, rope: -1 });
});

/**
 * Two characters that wait for ropes and berries, the second working meanwhile, one that makes rope
 * and eats, and a loop that brings berries and fiber and takes a rope for each map run.
 */
const crowd = () =>
  game(
    [
      waiter([entry("rope", 2), entry("berry", 3)], { satiety: 45 }),
      { rules: [rule(EAT, { kind: "satietyBelow", value: 40 }), rule(ROPE)] },
      carrier(15, trip(ONE_ROPE, [entry("berry", 9), entry("fiber", 6)]), {
        berry: 9,
        fiber: 6,
      }),
      waiter([entry("rope", 1), entry("berry", 2)], { rules: [rule(ROPE)] }),
    ],
    { fiber: 30, berry: 1 },
  );

// Catches an absence in which a character looks at its set in other minutes than in the open game.
test("characters that wait for the same things end an absence as the open game does, however it is cut", () => {
  // invariant: catch-up-state
  const state = crowd();
  for (const minutes of [16, 60, 400]) after(state, minutes);
  const { events } = openGame(state, 400);
  const happened = (kind, id) =>
    events.some((event) => event.kind === kind && event.characterId === id);
  assert.ok(happened("loopSetOff", 1), "precondition: 1 set off");
  assert.ok(happened("loopSetOff", 4), "precondition: 4 set off");
  assert.ok(happened("loopRunEnded", 4), "precondition: 4 came back");
});

test("a wait that ends in a passing of minutes writes to nothing given", () => {
  // invariant: simulation-inputs
  const state = frozen(crowd());
  assert.doesNotThrow(() => passLoops(state, S, S + 60 * MIN));
});
