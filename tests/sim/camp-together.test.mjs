// The minutes of the camp and of the earning loops passed together (D-240, D-242, D-993): who meets
// what at the chest and at the campfire, the open game against the catch-up, and the catch-up in parts.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  advanceMinutes,
  createCharacter,
  end,
  passRealTime,
  send,
  setProgram,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import {
  catchUp,
  catchUpPart,
  closeAwayReport,
  passLoops,
  startLoop,
} from "../../dist/browser/sim/loop.js";
import { mapRunEnded } from "../../dist/browser/sim/run-end.js";
import { programFromRules, programWithRules } from "./program-fixture.mjs";
import { completedByAll, newKnowingGame } from "./understanding-fixture.mjs";

const MIN = 60_000;
/** A map run started at this moment with the empty program dies of cold in game minute 243. */
const S = 1_760_000_800_000;
const FAR = S + 100_000 * MIN;

const ALWAYS = { kind: "always" };
const EXPLORE = { kind: "explore" };
const LIGHT = { kind: "lightCampfire" };
const FEED = { kind: "feedCampfire", item: "stick" };
const EAT_BERRY = { kind: "eat", item: "berry" };
const craft = (item) => ({ kind: "craft", item });
const ROPE = craft("rope");
const NO_FIBER = { kind: "missing", item: "fiber" };

const rule = (action, condition = ALWAYS) => ({ condition, action });
const under = (action, minutes, minutesLeft) => ({
  action,
  minutes,
  minutesLeft,
});
const trip = (take, bring) => ({
  ...programFromRules(),
  tripPlan: { take, bring },
});

/**
 * A saved game with one character for each of `people`, numbered from 1 and with a practice of 1 in
 * every skill: `rules` make its camp program, `loop` puts it in an earning loop whose map run is
 * changed by `loop.run` and goes by `loop.program`, and the rest stands in its camp entry.
 */
function game(
  people,
  { pieces = {}, fire = 0, leave = {}, usesSpent = 0 } = {},
) {
  let state = setProgram(newKnowingGame(), programFromRules()).state;
  for (const { archetype = "craftsman" } of people)
    state = createCharacter(state, "Ala", archetype).state;
  state = completedByAll({ ...state, solvedMaps: ["forestEdge", "forest"] });
  const practised = (character) => ({
    ...character,
    skills: Object.fromEntries(
      Object.entries(character.skills).map(([skill, held]) => [
        skill,
        { ...held, practice: 1 },
      ]),
    ),
  });
  const programs = [...state.programs];
  const campPrograms = {};
  const characters = {};
  for (const [index, person] of people.entries()) {
    const { rules, satiety = 100, natureEnergy = 100, current = null } = person;
    const id = index + 1;
    if (rules) {
      programs.push({
        id: 20 + id,
        name: `Obóz ${id}`,
        kind: "camp",
        program: programWithRules(rules),
        contentRevision: 1,
      });
      campPrograms[id] = 20 + id;
    }
    characters[id] = {
      satiety,
      natureEnergy,
      seed: id,
      pieceRandom: 11 * id,
      flintRandom: 13 * id,
      current,
      stop: null,
    };
  }
  state = {
    ...state,
    programs,
    nextProgramId: 40,
    campPrograms,
    camp: {
      campfireMinutes: fire,
      leaveAtLeast: leave,
      characters,
      report: [],
    },
    team: {
      ...state.team,
      characters: state.team.characters.map(practised),
      resurrectionUsesSpent: usesSpent,
      resurrectionNextReturnAtMs: usesSpent > 0 ? FAR : null,
    },
  };
  for (const [index, { loop }] of people.entries())
    if (loop) state = withLoop(state, index + 1, loop);
  return withSaveTime(
    { ...state, team: { ...state.team, chest: { pieces } } },
    S,
  );
}

/** `state` with the character in an earning loop on Las, its map run changed by `change`. */
function withLoop(state, id, { change = {}, backpack = {}, program }) {
  const started = startLoop(state, { mapId: "forest", characterId: id }, S);
  const loop = started.state.loops[id];
  const { character } = loop.run;
  return {
    ...started.state,
    loops: {
      ...started.state.loops,
      [id]: {
        ...loop,
        program: program ?? loop.program,
        run: {
          ...loop.run,
          ...change,
          character: {
            ...character,
            backpack: { ...character.backpack, ...backpack },
          },
        },
      },
    },
  };
}

/** A map run that completes Las, 480 minutes survived in a row, in game minute `minutes`. */
const completingIn = (minutes) => ({
  body: { temperature: 37, satiety: 100, health: 100 },
  streak: 480 - minutes,
  current: {
    activity: { kind: "rule", ruleId: 1, action: EXPLORE },
    startMinute: 0,
    endMinute: 1,
    stepTo: null,
  },
});
/** A map run that dies of cold in its next game minute. */
const DYING = { body: { temperature: 30, satiety: 100, health: 0.1 } };

/** The open game over `minutes` minutes from the save time, one reading for each. */
function openGame(state, minutes) {
  let current = state;
  let clockMs = S;
  const events = [];
  for (let minute = 0; minute < minutes; minute += 1) {
    const passed = passLoops(current, clockMs, clockMs + MIN);
    current = passed.state;
    clockMs = passed.clockMs;
    events.push(...passed.events);
  }
  return { state: current, clockMs, events };
}

/** The state after `minutes` minutes by each way the game passes them, by name. */
const eachWay = (state, minutes) => [
  ["the open game", openGame(state, minutes).state],
  [
    "one reading of the open game",
    passLoops(state, S, S + minutes * MIN).state,
  ],
  ["the catch-up", catchUp(state, S + minutes * MIN).state],
];

// Catches the characters at the camp passed before or after all the earning loops of a minute.
test("a character at the camp finds in the same minute what an earning loop before it on the list left, and one after it a minute later", () => {
  // decision: D-240 "Each character finds in the chest and at the campfire of the camp what the game minutes before and the characters earlier on the list left there"
  const bringing = {
    loop: {
      change: completingIn(2),
      backpack: { fiber: 3 },
      program: trip([], [{ item: "fiber", count: 3 }]),
    },
  };
  const maker = { rules: [rule(ROPE)] };
  for (const [people, id, minute] of [
    [[bringing, maker], 2, 2],
    [[maker, bringing], 1, 3],
  ]) {
    const state = game(people, { fire: 99 });
    for (const [way, before] of eachWay(state, minute - 1)) {
      assert.equal(before.camp.characters[id].current, null, way);
      assert.deepEqual(before.camp.characters[id].stop, NO_FIBER, way);
    }
    for (const [way, after] of eachWay(state, minute))
      assert.deepEqual(
        after.camp.characters[id].current,
        under(ROPE, 10, 10),
        way,
      );
  }
});

// Catches an earning loop that takes from a chest without the work of the camp of its own minute.
test("an earning loop takes for its next map run what a character before it on the list made at the camp in that minute", () => {
  // decision: D-240 "Each character finds in the chest and at the campfire of the camp what the game minutes before and the characters earlier on the list left there"
  const maker = { current: under(ROPE, 10, 2) };
  const taking = {
    loop: {
      change: completingIn(2),
      program: trip([{ item: "rope", count: 1 }], []),
    },
  };
  const shared = { pieces: { fiber: 3 }, fire: 99 };
  for (const [way, after] of eachWay(game([maker, taking], shared), 2)) {
    assert.equal(after.team.chest.pieces.rope ?? 0, 0, way);
    assert.equal(after.loops[2].run.character.backpack.rope, 1, way);
  }
  for (const [way, after] of eachWay(game([taking, maker], shared), 2)) {
    assert.deepEqual(after.team.chest.pieces, { rope: 1 }, way);
    assert.equal(after.loops[1].run.character.backpack.rope ?? 0, 0, way);
  }
});

// Catches a campfire of its own for each character, or one seen as the absence began.
test("a character feeds the campfire from the minute in which one before it on the list lit it", () => {
  // decision: D-240 "Each character finds in the chest and at the campfire of the camp what the game minutes before and the characters earlier on the list left there"
  const mage = { archetype: "elementalMage", current: under(LIGHT, 5, 2) };
  const feeder = { rules: [rule(FEED)] };
  const shared = { pieces: { stick: 3 } };
  for (const [people, id, minute] of [
    [[mage, feeder], 2, 2],
    [[feeder, mage], 1, 3],
  ]) {
    const state = game(people, shared);
    for (const [way, before] of eachWay(state, minute - 1))
      assert.equal(before.camp.characters[id].current, null, way);
    for (const [way, after] of eachWay(state, minute))
      assert.deepEqual(after.camp.characters[id].current?.action, FEED, way);
  }
});

// Catches the camp standing while nobody is in an earning loop, and a camp hurried by the pace.
test("with no earning loop the camp passes a game minute in each real one, whatever the pace of a manual map run", () => {
  // decision: D-242 "The loop clock runs also while no character is in an earning loop."
  // decision: D-993 "At the camp one game minute passes in one real minute, as in an earning loop (D-239), also while the game is closed, and the pace the player picks for a manual map run does not reach it."
  const idle = game([{}, {}], { fire: 9 });
  for (const [way, after] of eachWay(idle, 3)) {
    assert.equal(after.camp.characters[1].satiety, 98.2, way);
    assert.equal(after.camp.campfireMinutes, 6, way);
  }
  const reading = passLoops(idle, S, S + 3 * MIN + 31_000);
  assert.equal(reading.clockMs, S + 3 * MIN);
  assert.equal(catchUp(idle, S + 3 * MIN + 31_000).clockMs, S + 3 * MIN);

  const sent = send(idle, { mapId: "forest", characterId: 1 }, S).state;
  const hurried = passRealTime({ ...sent, pace: 16 }, 2000).state;
  assert.equal(hurried.run.minute, 32, "precondition: the pace of the map run");
  assert.deepEqual(hurried.camp, idle.camp);
  const minute = passLoops(hurried, S, S + MIN).state;
  assert.equal(minute.camp.characters[2].satiety, 99.4);
  assert.equal(minute.camp.campfireMinutes, 8);
});

// Catches a character of a manual map run that works at the camp too, going, paused or ended.
test("the character of a manual map run does nothing at the camp until the player ends the run, and the catch-up leaves the run as it stands", () => {
  const maker = { rules: [rule(ROPE)] };
  const state = game([maker, maker], { pieces: { fiber: 9 }, fire: 999 });
  const going = advanceMinutes(
    send(state, { mapId: "forest", characterId: 1 }, S).state,
    1,
  ).state;
  const ended = advanceMinutes({ ...going, paused: false }, 243).state;
  assert.equal(mapRunEnded(going.run), false, "precondition: going");
  assert.equal(mapRunEnded(ended.run), true, "precondition: ended");
  for (const run of [going, { ...going, paused: true }, ended])
    for (const [way, after] of eachWay(run, 3)) {
      assert.deepEqual(after.camp.characters[1], state.camp.characters[1], way);
      assert.deepEqual(
        after.camp.characters[2].current,
        under(ROPE, 10, 8),
        way,
      );
      assert.equal(after.run, run.run, way);
    }
  const back = passLoops(end(going).state, S, S + MIN).state;
  assert.deepEqual(back.camp.characters[1].current, under(ROPE, 10, 10));
});

// Catches a minute passed twice, on the map and at the camp, and one lost after the stop.
test("a character whose earning loop stops works at the camp from the next minute, in the absence too", () => {
  const people = [{ loop: { change: DYING }, rules: [rule(ROPE)] }];
  const state = game(people, {
    pieces: { fiber: 3 },
    fire: 99,
    usesSpent: 3,
  });
  for (const [way, after] of eachWay(state, 1)) {
    assert.equal(after.loops[1], undefined, way);
    assert.deepEqual(after.camp.characters[1], state.camp.characters[1], way);
  }
  for (const [way, after] of eachWay(state, 2)) {
    assert.deepEqual(
      after.camp.characters[1].current,
      under(ROPE, 10, 10),
      way,
    );
    assert.equal(after.camp.characters[1].satiety, 99.4, way);
  }
  const caught = catchUp(state, S + 5 * MIN).state;
  assert.equal(caught.awayReport[0].minutes, 1);
  assert.deepEqual(
    caught.camp.report.map(({ characterId, minutes }) => [
      characterId,
      minutes,
    ]),
    [[1, 4]],
  );
});

// Catches the open game's work told as done away, and a line begun anew at a further return.
test("the work of an absence enters one line of the report, a further return adds to it, and the open game's does not", () => {
  const state = game([{ rules: [rule(ROPE)] }, {}], {
    pieces: { fiber: 3 },
    fire: 99,
  });
  assert.deepEqual(openGame(state, 20).state.camp.report, []);
  const first = catchUp(state, S + 12 * MIN).state;
  const again = catchUp(withSaveTime(first, S + 12 * MIN), S + 20 * MIN).state;
  assert.deepEqual(again.camp.report, [
    {
      characterId: 1,
      minutes: 20,
      made: { rope: 1 },
      practice: { toolCrafting: 1 },
      stops: [{ stop: NO_FIBER, minutes: 10 }],
    },
  ]);
  assert.deepEqual(passLoops(again, S, S + MIN).state.camp.report, [
    ...again.camp.report,
  ]);
});

/** The team of `people` with every seed of the camp and of the loops moved by `seed`. */
function seeded(state, seed) {
  const moved = (number) => number + 1009 * seed;
  const characters = Object.fromEntries(
    Object.entries(state.camp.characters).map(([id, entry]) => [
      id,
      {
        ...entry,
        seed: moved(entry.seed),
        pieceRandom: moved(entry.pieceRandom),
        flintRandom: moved(entry.flintRandom),
      },
    ]),
  );
  const loops = Object.fromEntries(
    Object.entries(state.loops).map(([id, loop]) => [
      id,
      { ...loop, run: { ...loop.run, seed: moved(loop.run.seed) } },
    ]),
  );
  return { ...state, loops, camp: { ...state.camp, characters } };
}

/**
 * Seven characters that meet at the chest, at the campfire and at the resurrection: three workers,
 * two of them after the same rope, and an idle one at the camp, a loop that brings and takes, one
 * that dies in the first minute with no use of the resurrection left and works at the camp from then
 * on, and one that dies of cold later. `seed` moves every seed; `sticks` are those of the chest and
 * those the first loop brings.
 */
const crowd = (seed = 0, sticks = { held: 9, brought: 6 }) =>
  seeded(crowdOf(sticks), seed);

const crowdOf = ({ held, brought }) =>
  game(
    [
      {
        archetype: "elementalMage",
        satiety: 70,
        natureEnergy: 4,
        rules: [
          rule(EAT_BERRY, { kind: "satietyBelow", value: 62 }),
          rule(LIGHT, { kind: "campfireLeftBelow", value: 1 }),
          rule(FEED, { kind: "campfireLeftBelow", value: 30 }),
        ],
      },
      {
        loop: {
          change: completingIn(7),
          backpack: { stick: brought, berry: 5 },
          program: trip(
            [{ item: "rope", count: 1 }],
            [
              { item: "stick", count: 6 },
              { item: "berry", count: 5 },
            ],
          ),
        },
      },
      {
        rules: [
          rule(EAT_BERRY, { kind: "satietyBelow", value: 30 }),
          rule(ROPE, { kind: "itemBelow", item: "rope", value: 2 }),
          rule(craft("club")),
        ],
      },
      {
        loop: { change: DYING },
        rules: [
          rule(EAT_BERRY, { kind: "satietyBelow", value: 40 }),
          rule(FEED),
        ],
      },
      { satiety: 45 },
      { loop: {}, rules: [rule(ROPE)] },
      { satiety: 60, rules: [rule(ROPE)] },
    ],
    {
      pieces: { berry: 12, fiber: 24, stick: held, stone: 6 },
      leave: { stick: 1 },
      fire: 20,
      usesSpent: 3,
    },
  );

// Catches any place where an absence made up at once and the open game go apart.
test("the camp and the earning loops end a catch-up as the open game does, and in one reading as minute by minute", () => {
  // invariant: catch-up-state
  const state = crowd();
  for (const minutes of [1, 8, 60, 700]) {
    const open = openGame(state, minutes);
    const whole = passLoops(state, S, S + minutes * MIN);
    assert.deepEqual(whole, open, `${minutes}: one reading`);
    const caught = catchUp(state, S + minutes * MIN);
    // The reports alone differ: the open game's work is told in none.
    const { awayReport, camp } = caught.state;
    assert.deepEqual(
      {
        ...caught.state,
        awayReport: open.state.awayReport,
        camp: { ...camp, report: [] },
      },
      open.state,
      `${minutes}: the state`,
    );
    assert.deepEqual(caught.events, open.events, `${minutes}: events`);
    assert.equal(caught.clockMs, open.clockMs);
    assert.ok(awayReport.length > 0 && camp.report.length > 0);
  }
  // Preconditions: the span holds deaths that stop loops, ends that do not, a fire and work.
  const { state: last, events } = openGame(state, 700);
  assert.ok(Object.keys(last.loops).length < 3);
  assert.ok(events.length >= 3);
  assert.ok(last.team.characters[2].skills.toolCrafting.practice > 1);
  assert.ok(last.team.characters[0].skills.eating.practice > 1);
});

// Catches an absence that goes apart from the open game, or a report that depends on the cuts, where
// other seeds give other deaths, pieces and spared uses.
test("on several seeds a catch-up over a fire gone out and hunger ends as the open game does, and as one-minute parts do", () => {
  // invariant: catch-up-state
  const minutes = 900;
  const now = S + minutes * MIN;
  for (const seed of [0, 1, 2, 3]) {
    // One stick above the one left in the chest, so the fire cannot be kept up.
    const state = crowd(seed, { held: 2, brought: 0 });
    const open = openGame(state, minutes).state;
    const caught = catchUp(state, now).state;
    for (const [name, of] of [
      ["the chest", (game) => [game.team.chest, game.team.chestPieces]],
      ["the campfire", (game) => game.camp.campfireMinutes],
      ["the camp's characters", (game) => game.camp.characters],
      ["the characters and their practice", (game) => game.team.characters],
      [
        "the resurrection",
        (game) => [
          game.team.resurrectionUsesSpent,
          game.team.resurrectionNextReturnAtMs,
        ],
      ],
      ["the earning loops", (game) => game.loops],
    ])
      assert.deepEqual(of(caught), of(open), `seed ${seed}: ${name}`);

    let parts = state;
    let clockMs = S;
    for (let minute = 0; minute < minutes; minute += 1) {
      const part = catchUpPart(parts, clockMs, now, 1);
      parts = part.state;
      clockMs = part.clockMs;
    }
    assert.deepEqual(parts, caught, `seed ${seed}: one-minute parts`);

    assert.equal(open.camp.campfireMinutes, 0, "precondition: the fire is out");
    assert.ok(
      Object.values(open.camp.characters).some((one) => one.satiety < 30),
      "precondition: hunger came",
    );
    assert.ok(Object.keys(open.loops).length < 3, "precondition: a loop ended");
  }
});

// Catches a report, an order or a clock that depends on where a long catch-up is cut.
test("parts of a catch-up one after another give the state, the reports and the clock of one whole catch-up", () => {
  const state = crowd();
  const now = S + 700 * MIN + 31_000;
  const whole = catchUp(state, now);
  for (const sizes of [
    [1, 699],
    [7, 1, 235, 1, 456],
    [100, 100, 100, 100, 100, 100, 1000],
    [Infinity],
  ]) {
    let current = state;
    let clockMs = S;
    const events = [];
    for (const size of sizes) {
      const part = catchUpPart(current, clockMs, now, size);
      current = part.state;
      clockMs = part.clockMs;
      events.push(...part.events);
    }
    assert.deepEqual({ state: current, events, clockMs }, whole, `${sizes}`);
  }
});

// Catches a limit read as a least, and a clock that runs past the minutes passed.
test("a part of a catch-up passes at most its minutes and gives the clock it reached", () => {
  const state = game([{}]);
  const now = S + 5 * MIN + 20_000;
  const satiety = ({ state: after }) => after.camp.characters[1].satiety;
  const three = catchUpPart(state, S, now, 3);
  assert.equal(three.clockMs, S + 3 * MIN);
  assert.equal(satiety(three), 98.2);
  const rest = catchUpPart(three.state, three.clockMs, now, 3);
  assert.equal(rest.clockMs, S + 5 * MIN);
  assert.equal(satiety(rest), 97);
  for (const [name, nowMs, minutes, clockMs] of [
    ["no minutes", now, 0, S],
    ["no whole minute", S + MIN - 1, 3, S],
    ["a clock turned back", S - 5, 3, S - 5],
  ]) {
    const none = catchUpPart(state, S, nowMs, minutes);
    assert.equal(none.state, state, name);
    assert.deepEqual(none.events, [], name);
    assert.equal(none.clockMs, clockMs, name);
  }
  for (const bad of [-1, 1.5, NaN, "3", undefined])
    assert.throws(() => catchUpPart(state, S, now, bad), RangeError);
});

// Catches minutes passed for nobody, and a clock left behind for the first character created.
test("with no character in the team nothing passes and the clock goes to the reading", () => {
  const empty = withSaveTime(newKnowingGame(), S);
  const now = S + 90_000;
  for (const passed of [
    passLoops(empty, S, now),
    catchUp(empty, now),
    catchUpPart(empty, S, now, 1),
  ]) {
    assert.equal(passed.state, empty);
    assert.equal(passed.clockMs, now);
  }
});

// Catches a report of the camp that „Zamknij” leaves, and one kept shut by empty lines of the loops.
test("closing the report closes the part of the earning loops and that of the camp at once", () => {
  const both = catchUp(crowd(), S + 9 * MIN).state;
  const { awayReport, camp } = both;
  assert.ok(awayReport.length > 0 && camp.report.length > 0, "precondition");
  const campOnly = { ...both, awayReport: [] };
  const loopsOnly = { ...both, camp: { ...camp, report: [] } };
  const closed = { ...both, awayReport: [], camp: { ...camp, report: [] } };
  for (const state of [both, campOnly, loopsOnly])
    assert.deepEqual(closeAwayReport(state).state, closed);
  assert.equal(closeAwayReport(closed).state, closed);
});

// Catches a write into the state given where an earning loop's end meets the camp.
test("passing the minutes of the camp and the earning loops writes to nothing given", () => {
  // invariant: simulation-inputs
  const frozen = (value) => {
    if (
      typeof value === "object" &&
      value !== null &&
      !Object.isFrozen(value)
    ) {
      Object.freeze(value);
      Object.values(value).forEach(frozen);
    }
    return value;
  };
  const state = frozen(crowd());
  assert.doesNotThrow(() => passLoops(state, S, S + 300 * MIN));
  const caught = frozen(catchUp(state, S + 300 * MIN).state);
  assert.doesNotThrow(() => closeAwayReport(caught));
});
