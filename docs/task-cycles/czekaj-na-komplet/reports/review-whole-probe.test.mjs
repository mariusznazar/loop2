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


import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
test("random crowds: the strict load admits every state, and saving at any minute changes nothing", () => {
  let x = 12345; const r = (n) => { x = (x * 1103515245 + 12345) % 2147483648; return Math.floor((x / 2147483648) * n); };
  const items = ["rope", "berry", "fiber", "stick", "moss"];
  const list = () => items.filter(() => r(3) === 0).map((i) => entry(i, 1 + r(3)));
  let off = 0, back = 0, waitsSeen = 0, stoppedSeen = 0;
  for (let round = 0; round < 60; round += 1) {
    const people = [];
    for (let i = 0; i < 2 + r(4); i += 1) {
      const rules = [rule(ROPE), rule(EAT, { kind: "satietyBelow", value: 60 })].filter(() => r(2));
      const kind = r(3);
      people.push(kind === 0 ? { rules } : kind === 1 ? { ...waiter(list().concat([])), rules }
        : { ...carrier(1 + r(30), trip(list(), items.map((i) => entry(i, 3)), r(2) === 1), {}), rules });
    }
    let state;
    try { state = game(people, Object.fromEntries(items.map((i) => [i, r(12)]))); } finally {}
    if (r(3) === 0) state = { ...state, team: { ...state.team, resurrectionUsesSpent: 3, resurrectionNextReturnAtMs: S + 9e9 } };
    state = { ...state, nextProgramId: Math.max(...state.programs.map((p) => p.id)) + 1 };
    const T = 700, cut = 40 + r(T - 41);
    const reload = (st) => { const l = loadSavedGame(JSON.parse(JSON.stringify(savedGame(st)))); assert.equal(l.ok, true, `round ${round} ${JSON.stringify(l)}`); return l.state; };
    const whole = catchUp(state, S + T * MIN);
    const first = reload(withSaveTime(catchUp(state, S + cut * MIN).state, S + cut * MIN));
    const two = reload(withSaveTime(catchUp(first, S + T * MIN).state, S));
    assert.deepEqual(two, reload(withSaveTime(whole.state, S)), `round ${round} cut ${cut}`);
    const open = openGame(state, T);
    assert.deepEqual(unreported(open).state, unreported(whole).state);
    for (const e of open.events) { if (e.kind === "loopSetOff") off += 1; if (e.kind === "loopRunEnded") back += 1; }
    waitsSeen += Object.values(whole.state.loops).filter((l) => l.run === null).length;
    stoppedSeen += whole.state.awayReport.filter((l) => l.stop).length;
  }
  console.log({ off, back, waitsSeen, stoppedSeen });
});
