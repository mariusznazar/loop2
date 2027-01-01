// Invariant simulation-inputs: No function that a file of the simulation exports changes a value
// passed to it.
//
// This test imports every module under `dist/browser/sim/` and calls every function each one
// exports, through one checker: before a call it takes a deep snapshot of every argument — every
// own key, its value, `undefined`, `NaN`, `-0`, array lengths and the identity of functions
// included — and after the call, whether it returned or threw, it takes the snapshot again; any
// difference is a change of a value passed.
//
// Reading of the sentence:
// - a value passed to it: every argument and everything reachable from it through own keys;
// - changes: a key added, removed or given another value, at any depth.
//
// Inputs (written out below, or reached by driving `game.js` from them):
// - game states: a new game, the game after `setProgram` on it, the fully knowing game (as
//   `newKnowingGame` of `understanding-fixture.mjs` gives it, with Skraj lasu solved, from which the rest of the scenario
//   goes on), the game after `setProgram`, after a character created, after a send of that
//   character to the map `forest`, at every game minute of 240 minutes of a program using every
//   condition kind and every action kind (sent at the real time T, on which it gathers, eats,
//   builds a campfire and lights it within those minutes, and stays alive), paused, after real
//   time, after a restart and after an end;
// - for the functions of `game.js`: each of those states with names typed for a new character,
//   programs, sends, real times, minutes and pause flags written out below;
// - for the functions of `journey.js`: a journey from the fully knowing game at every tenth of its
//   first 300 game minutes, one dead and one back at the camp;
// - for `canSendMap`: solved-map lists with a map that has no prerequisite and one whose
//   prerequisite is either absent or present;
// - for the functions taking a map run: the map runs of those states, a successful combat
//   resolution, a selected combat rule, and a completed combat minute, plus copies of some runs
//   with a stick burning on the character's tile, with a body one game minute from death and with
//   the character dead; the map `forest` as the data module `maps.js` gives it; conditions of
//   every kind of the closed list (`always`, "fewer than N here" for each resource and N in 0, 1,
//   7, 50, the body's, the backpack's for each item, the campfire's), actions of every kind
//   (explore, wander, go to and gather each resource, every action on the campfire and the
//   backpack), and the programs below;
// - for the functions of the body, the backpack, the world and the program's helpers: the bodies,
//   backpacks, characters and campfires of those map runs, warmths, satieties, minutes and the
//   kinds of condition;
// - for the hex functions: the tiles of the runs, their coordinates, predicates, sizes;
// - for the random functions: seeds, real times and every stream: layout, wander and gathering;
// - every exported function the table below does not name (a later one, for one) is called with
//   every combination, up to 400 per function, of a pool of the values above, as many as its
//   declared arity; errors it throws are allowed, changes are not.
//
// Controls, so the check can fail: the same checker, given made-up functions that change a
// top-level key of a state, push onto a program's rules, lower a tile's stock, delete a key, add a
// key set to `undefined` and set a number to `NaN`, reports each; the made-up state has the shape
// of the game state, a list of programs and a map run carrying the copy of its program (D-164),
// and a push onto the rules of a program of the list and a push onto the rules of the copy are
// each reported; a made-up function that builds a new state from its input without changing it is
// not reported. The run must also make more than 1000 calls and call every function of the table
// at least once.
//
// Does NOT cover: a change made later, after the function returned, through an object it kept;
// inputs other than those above; values passed through `this` or closures.
import assert from "node:assert/strict";
import { readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { test } from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";
import { programFromRules, programWithRules } from "./program-fixture.mjs";
import { newKnowingGame, withEdgeSolved } from "./understanding-fixture.mjs";

const SIM_DIRECTORY = fileURLToPath(
  new URL("../../dist/browser/sim", import.meta.url),
);

// Every exported function this check calls with inputs chosen for it, by module.
const TABLE = {
  "game.js": [
    "newGame",
    "characterName",
    "createCharacter",
    "setProgram",
    "send",
    "canSendMap",
    "restart",
    "end",
    "setPaused",
    "passRealTime",
    "advanceMinutes",
  ],
  "journey.js": [
    "startJourney",
    "restartJourney",
    "endJourney",
    "setJourneyPaused",
    "passJourneyTime",
    "advanceJourney",
    "settleJourneyDeath",
    "journeyRestartShortage",
  ],
  "hex.js": [
    "offsetToAxial",
    "sameHex",
    "hexDistance",
    "tileAt",
    "neighbours",
    "nearestTile",
    "hexCenter",
    "hexCorners",
    "tileLabel",
  ],
  "layout.js": ["drawLayout"],
  "program.js": [
    "conditionHolds",
    "actionFeasible",
    "chooseActivity",
    "chooseCombatRule",
    "conditionNumber",
    "onStep",
  ],
  "walk-targets.js": ["walkTarget", "campfireTarget"],
  "random.js": ["nextRandom", "streamState", "mixSeed"],
  "run.js": ["newMapRun", "stepMinute", "finishMinute"],
  "combat.js": ["resolveCombat"],
  "body.js": ["startingBody", "eatenBody", "bodyMinute"],
  "character.js": ["newTraits", "newBackpack", "backpackCount", "backpackCap"],
  "world.js": ["warmthAt", "worldMinute"],
};

const RESOURCES = ["stick", "berry", "moss", "fiber"];
const ITEMS = RESOURCES; // the items of the backpack are the resources of Las
const ALWAYS = { kind: "always" };
const AWAY = { kind: "awayFromCampfire" };

const hereBelow = (resource, value) => ({ kind: "hereBelow", resource, value });
const below = (kind, value) => ({ kind, value });
const itemBelow = (item, value) => ({ kind: "itemBelow", item, value });
const itemFrom = (item, value) => ({
  ...itemBelow(item, value),
  opposite: true,
});
const rule = (condition, action) => ({ condition, action });
const gather = (resource) => ({ kind: "gather", resource });
const walkTo = (resource) => ({ kind: "walkTo", resource });

const CAMPFIRE_ACTIONS = [
  { kind: "walkToCampfire" },
  { kind: "craftCampfire" },
  { kind: "lightCampfire" },
  { kind: "lightItem", item: "stick" },
  { kind: "feedCampfire", item: "stick" },
  { kind: "eat", item: "berry" },
];
const ACTIONS = [
  { kind: "explore" },
  { kind: "wander" },
  ...RESOURCES.map(walkTo),
  ...RESOURCES.map(gather),
  ...CAMPFIRE_ACTIONS,
];
const CONDITIONS = [
  ALWAYS,
  ...RESOURCES.flatMap((r) => [0, 1, 7, 50].map((v) => hereBelow(r, v))),
  ...[30, 35.2, 36.5, 37].map((v) => below("temperatureBelow", v)),
  ...[0, 30, 50, 100].map((v) => below("satietyBelow", v)),
  ...[0, 30, 100].map((v) => below("natureEnergyBelow", v)),
  ...ITEMS.flatMap((i) => [0, 1, 8].map((v) => itemBelow(i, v))),
  ...ITEMS.flatMap((i) => [1, 8, 50].map((v) => itemFrom(i, v))),
  ...[0, 1, 20, 120].map((v) => below("campfireLeftBelow", v)),
  AWAY,
];
const CONDITION_KINDS = [
  "always",
  "hereBelow",
  "temperatureBelow",
  "satietyBelow",
  "natureEnergyBelow",
  "itemBelow",
  "campfireLeftBelow",
  "awayFromCampfire",
];
const PROGRAMS = [
  programWithRules([]),
  // Every condition kind and every action kind: the acceptance program of
  // tests/sim/acceptance.test.mjs, with a rule of „Zapas co najmniej” before its rules.
  programFromRules(
    // Judged at every pick and never holding, the backpack having no room for 50 pieces.
    rule(itemFrom("berry", 50), { kind: "wander" }),
    rule(below("satietyBelow", 35), { kind: "eat", item: "berry" }),
    rule(below("temperatureBelow", 36), { kind: "lightCampfire" }),
    rule(below("temperatureBelow", 36.5), {
      kind: "feedCampfire",
      item: "stick",
    }),
    rule(below("temperatureBelow", 35.2), { kind: "walkToCampfire" }),
    rule(below("campfireLeftBelow", 1), { kind: "craftCampfire" }),
    rule(itemBelow("berry", 1), gather("berry")),
    rule(itemBelow("berry", 1), walkTo("berry")),
    rule(hereBelow("berry", 1), { kind: "explore" }),
    rule(itemBelow("berry", 1), { kind: "wander" }),
    rule(itemBelow("stick", 8), gather("stick")),
    rule(itemBelow("stick", 8), walkTo("stick")),
    rule(below("temperatureBelow", 36), { kind: "lightItem", item: "stick" }),
    rule(ALWAYS, { kind: "explore" }),
    rule(AWAY, { kind: "walkToCampfire" }),
    rule(ALWAYS, gather("stick")),
    rule(ALWAYS, gather("berry")),
    rule(ALWAYS, { kind: "wander" }),
  ),
  programFromRules(rule(ALWAYS, { kind: "wander" })),
];
// The map sent to, as the data files name it (D-18), and the character sent: the first one a new
// game creates, which takes the id 1.
const SENT = { mapId: "forest", characterId: 1 };
// Names typed for a new character: plain, with white space around it, and empty once trimmed.
const NAMES = ["Ala", "  Ola ", "", "   "];
// On this real time the program above builds its campfire by game minute 140 and lights it by 190.
const T = 1760000800000;
const T_OTHER = 1760000123456;
const MINUTES = 240;
const SEEDS = [0, 1, 204219582, 4294967295];
const STREAMS = ["layout", "wander", "gather"];
const REAL_MS = [0, 999, 1000, 61000];
const ADVANCE = [0, 1, 25];
const SIZES = [1, 24];
const OFFSETS = [
  [0, 0],
  [1, 1],
  [3, 2],
  [-1, 5],
];
const WARMTHS = [0, 0.15, 0.5, 0.65];
const SATIETIES = [0, 25];
const RENEWAL_MINUTES = [1, 119, 120];

const clone = (value) => JSON.parse(JSON.stringify(value));

// A deep snapshot: every own key and value, with undefined, NaN, -0 and functions told apart.
const functions = new Map();
function snapshot(value, seen = new Set()) {
  if (value === undefined) return ["undefined"];
  if (value === null) return ["null"];
  if (typeof value === "number") {
    if (Number.isNaN(value)) return ["NaN"];
    if (Object.is(value, -0)) return ["-0"];
    return ["number", value];
  }
  if (typeof value === "function") {
    if (!functions.has(value)) functions.set(value, functions.size);
    return ["function", functions.get(value)];
  }
  if (typeof value !== "object") return [typeof value, String(value)];
  if (seen.has(value)) return ["cycle"];
  seen.add(value);
  const keys = Reflect.ownKeys(value).map(String).sort();
  const out = [
    Array.isArray(value) ? "array" : "object",
    Object.isFrozen(value),
  ];
  for (const key of keys) {
    const descriptor = Object.getOwnPropertyDescriptor(value, key);
    out.push(
      key,
      "value" in descriptor ? snapshot(descriptor.value, seen) : ["accessor"],
    );
  }
  seen.delete(value);
  return out;
}

const report = {
  calls: {},
  changes: [],
  controls: {},
  successes: {},
  errors: {},
  total: 0,
};

/** Calls `fn` with `args` and tells whether any argument differs after the call. */
function check(label, fn, args) {
  const before = args.map((a) => JSON.stringify(snapshot(a)));
  let threw = null;
  try {
    fn(...args);
  } catch (error) {
    threw = error;
  }
  const after = args.map((a) => JSON.stringify(snapshot(a)));
  report.calls[label] = (report.calls[label] || 0) + 1;
  if (!threw) report.successes[label] = (report.successes[label] || 0) + 1;
  else report.errors[label] = String(threw.message ?? threw);
  report.total += 1;
  const changed = [];
  for (let i = 0; i < args.length; i += 1)
    if (before[i] !== after[i]) changed.push(i);
  if (changed.length && report.changes.length < 50) {
    report.changes.push({
      label,
      changed,
      args: JSON.stringify(args).slice(0, 400),
    });
  }
  return changed.length > 0;
}

// --- controls of the checker (not passed to the product) ---
// A made-up state of the shape of the game state: the player's list of programs and a map run
// carrying its copy (D-164).
const makeProgram = () => ({
  groups: [
    {
      id: 1,
      name: "Program",
      condition: { kind: "always" },
      rules: [
        { id: 1, condition: { kind: "always" }, action: { kind: "wander" } },
      ],
    },
  ],
  nextGroupId: 2,
  nextRuleId: 2,
});
const makeState = () => ({
  programs: [{ id: 1, name: "Program", kind: "map", program: makeProgram() }],
  run: {
    tiles: [{ at: { q: 0, r: 0 }, stock: { stick: 3 } }],
    minute: 1,
    copy: {
      program: makeProgram(),
      programId: 1,
      deletedName: null,
      base: makeProgram(),
    },
  },
  paused: false,
  lastSeed: 1,
});
const CONTROLS = {
  topLevel: (s) => {
    s.paused = !s.paused;
    return s;
  },
  pushRule: (s) => {
    s.programs[0].program.groups[0].rules.push(
      s.programs[0].program.groups[0].rules[0],
    );
  },
  pushCopyRule: (s) => {
    s.run.copy.program.groups[0].rules.push(
      s.run.copy.program.groups[0].rules[0],
    );
  },
  lowerStock: (s) => {
    s.run.tiles[0].stock.stick -= 1;
  },
  deleteKey: (s) => {
    delete s.lastSeed;
  },
  addUndefined: (s) => {
    s.extra = undefined;
  },
  setNaN: (s) => {
    s.run.minute = NaN;
  },
  pure: (s) => ({
    ...s,
    paused: !s.paused,
    run: { ...s.run, minute: s.run.minute + 1 },
  }),
};
for (const [name, fn] of Object.entries(CONTROLS)) {
  const saved = report.changes.length;
  report.controls[name] = check(`control ${name}`, fn, [makeState()]);
  report.changes.length = saved;
  delete report.calls[`control ${name}`];
  report.total -= 1;
}

// --- the modules ---
const modules = {};
function walk(directory) {
  for (const name of readdirSync(directory).sort()) {
    const path = join(directory, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (/\.m?js$/.test(name)) {
      modules[relative(SIM_DIRECTORY, path).replace(/\\/g, "/")] = path;
    }
  }
}
walk(SIM_DIRECTORY);
const ns = {};
for (const [name, path] of Object.entries(modules))
  ns[name] = await import(pathToFileURL(path).href);
const exported = {};
for (const [name, m] of Object.entries(ns)) {
  exported[name] = Object.keys(m)
    .filter((k) => typeof m[k] === "function")
    .sort();
}

const g = ns["game.js"];
const MAP = ns["data/maps.js"].MAPS.forest;
const call = (module, name, args) =>
  check(`${module} ${name}`, ns[module][name], args);

// Game states along a scenario, each kept as its own object.
const states = [];
const freshGame = g.newGame();
states.push(freshGame);
states.push(g.setProgram(freshGame, clone(PROGRAMS[1])).state);
// The scenario goes on from the game that knows everything, beside the new game above.
let state = withEdgeSolved(newKnowingGame());
states.push(state);
state = g.setProgram(state, clone(PROGRAMS[1])).state;
states.push(state);
state = g.createCharacter(state, NAMES[0]).state;
states.push(state);
state = g.send(state, clone(SENT), T).state;
states.push(state);
for (let m = 0; m < MINUTES; m += 1) {
  state = g.advanceMinutes(state, 1).state;
  states.push(state);
}
state = g.passRealTime(state, 6000).state;
states.push(state);
state = g.setPaused(state, true).state;
states.push(state);
state = g.passRealTime(state, 5000).state;
states.push(state);
state = g.setPaused(state, false).state;
states.push(state);
state = g.restart(state).state;
states.push(state);
state = g.advanceMinutes(state, 40).state;
states.push(state);
const ended = g.end(state).state;
states.push(ended);
const runs = states.filter((s) => s.run).map((s) => s.run);
// Copies of runs reaching what the scenario does not: a stick burning on the character's tile, a
// body one game minute from death, a dead character.
const withCampfire = runs.filter((run) => run.campfires.length > 0);
for (const run of [runs[5], withCampfire[withCampfire.length - 1]]) {
  const at = clone(run.character.at);
  runs.push({
    ...clone(run),
    burningItems: [
      { item: "stick", at, minutesLeft: 1 },
      { item: "stick", at, minutesLeft: 3 },
    ],
  });
  runs.push({
    ...clone(run),
    body: { temperature: 34.9, satiety: 29.5, health: 0.5 },
  });
  runs.push({ ...clone(run), death: { minute: run.minute, cause: "cold" } });
}
const sample = (list, count) =>
  list.filter((_, i) => i % Math.max(1, Math.floor(list.length / count)) === 0);

// game.js
call("game.js", "newGame", []);
for (const name of NAMES) call("game.js", "characterName", [name]);
for (const s of sample(states, 40)) {
  for (const name of NAMES) call("game.js", "createCharacter", [s, name]);
  for (const p of PROGRAMS) call("game.js", "setProgram", [s, clone(p)]);
  call("game.js", "send", [s, clone(SENT), T]);
  call("game.js", "send", [s, clone(SENT), T_OTHER]);
  call("game.js", "restart", [s]);
  call("game.js", "end", [s]);
  call("game.js", "setPaused", [s, true]);
  call("game.js", "setPaused", [s, false]);
  for (const ms of REAL_MS) call("game.js", "passRealTime", [s, ms]);
  for (const minutes of ADVANCE)
    call("game.js", "advanceMinutes", [s, minutes]);
}
call("game.js", "canSendMap", [[], "forest"]);
call("game.js", "canSendMap", [[], "forestDeep"]);
call("game.js", "canSendMap", [["forest"], "forestDeep"]);
// journey.js: a journey from the game that knows everything, at every tenth of its first 300 game
// minutes, ended by the walk back to the camp and by a death.
const journeys = [];
{
  const set = g.setProgram(
    withEdgeSolved(newKnowingGame()),
    clone(PROGRAMS[1]),
  );
  const created = g.createCharacter(set.state, NAMES[0]).state;
  // „Las — głębiej” solved, which opens the journeys.
  const team = {
    ...created,
    solvedMaps: [...created.solvedMaps, "forestDeep"],
  };
  call("journey.js", "startJourney", [team, { characterId: 1 }, T]);
  let going = ns["journey.js"].startJourney(team, { characterId: 1 }, T).state;
  journeys.push(going);
  for (let passed = 0; passed < 300; passed += 10) {
    going = ns["journey.js"].advanceJourney(going, 10).state;
    journeys.push(going);
  }
  const { journey } = journeys[0];
  const nearDeath = { temperature: 30, satiety: 20, health: 0.1 };
  journeys.push(
    ns["journey.js"].advanceJourney(
      { ...journeys[0], journey: { ...journey, body: nearDeath } },
      1,
    ).state,
  );
  const step = { q: 1, r: 0 };
  const entering = {
    ...journey,
    character: { ...journey.character, at: step },
    current: {
      activity: { kind: "rule", ruleId: 1, action: { kind: "wander" } },
      startMinute: 0,
      endMinute: 1,
      stepTo: { q: 0, r: 0 },
    },
  };
  journeys.push(
    ns["journey.js"].advanceJourney({ ...journeys[0], journey: entering }, 1)
      .state,
  );
}
assert.ok(journeys.at(-1).journey.completion, "a journey ended by the return");
assert.ok(journeys.at(-2).journey.death, "a journey ended by a death");
for (const s of journeys) {
  call("journey.js", "restartJourney", [s, T_OTHER]);
  call("journey.js", "journeyRestartShortage", [s, s.journey]);
  call("journey.js", "endJourney", [s]);
  call("journey.js", "setJourneyPaused", [s, true]);
  call("journey.js", "setJourneyPaused", [s, false]);
  call("journey.js", "settleJourneyDeath", [s, T]);
  for (const ms of REAL_MS) call("journey.js", "passJourneyTime", [s, ms]);
  for (const minutes of ADVANCE)
    call("journey.js", "advanceJourney", [s, minutes]);
}
// hex.js
for (const [col, row] of OFFSETS) call("hex.js", "offsetToAxial", [col, row]);
const predicates = [
  (t) => t.revealed,
  () => true,
  () => false,
  (t) => (t.stock.berry || 0) > 0,
];
for (const run of sample(runs, 30)) {
  const tiles = run.tiles;
  const from = run.character.at;
  for (const tile of tiles) {
    call("hex.js", "sameHex", [from, tile.at]);
    call("hex.js", "hexDistance", [from, tile.at]);
    call("hex.js", "tileAt", [tiles, tile.at]);
    call("hex.js", "neighbours", [tiles, tile.at]);
    call("hex.js", "tileLabel", [tile]);
    for (const size of SIZES) call("hex.js", "hexCenter", [tile.at, size]);
  }
  for (const p of predicates) call("hex.js", "nearestTile", [tiles, from, p]);
}
for (const size of SIZES) call("hex.js", "hexCorners", [size]);
// layout.js, random.js, run.js
for (const seed of SEEDS) {
  call("layout.js", "drawLayout", [MAP, seed]);
  call("random.js", "nextRandom", [seed]);
  for (const stream of STREAMS)
    call("random.js", "streamState", [seed, stream]);
  for (const ms of [T, T_OTHER]) call("random.js", "mixSeed", [seed, ms]);
  for (const p of PROGRAMS)
    call("run.js", "newMapRun", [MAP, seed, clone(p), clone(SENT)]);
}
// Successful frozen-input calls exercise the public combat operations beyond rejected input.
const combatProgram = {
  tripPlan: { take: [], bring: [] },
  groups: [
    {
      condition: { kind: "always" },
      rules: [
        { id: 701, condition: { kind: "always" }, action: { kind: "kick" } },
      ],
    },
  ],
};
const combatMap = ns["data/maps.js"].MAPS.forestDeep;
const combatRun = {
  ...ns["run.js"].newMapRun(combatMap, 17, combatProgram, {
    mapId: "forestDeep",
    characterId: 1,
  }).run,
  minute: 5,
  current: null,
  activeCombat: { creatureId: "wolf", attackMinute: 1, resolveMinute: 5 },
};
call("combat.js", "resolveCombat", [combatRun, "wolf", clone(combatProgram)]);
call("program.js", "chooseCombatRule", [
  combatRun,
  clone(combatProgram),
  100,
  20,
]);
call("run.js", "finishMinute", [
  { run: combatRun, events: [], picks: false },
  combatMap,
  clone(combatProgram),
]);
for (const run of sample(runs, 60)) {
  for (const p of PROGRAMS) {
    call("run.js", "stepMinute", [run, MAP, clone(p)]);
    call("program.js", "chooseActivity", [run, clone(p)]);
  }
  for (const c of CONDITIONS)
    call("program.js", "conditionHolds", [run, clone(c)]);
  for (const a of ACTIONS)
    call("program.js", "actionFeasible", [run, clone(a)]);
  for (const r of RESOURCES) call("walk-targets.js", "walkTarget", [run, r]);
}
// body.js, character.js, world.js and the program's helpers
call("body.js", "startingBody", []);
call("character.js", "newTraits", []);
call("character.js", "newBackpack", []);
for (const run of sample(runs, 60).concat(runs.slice(-6))) {
  for (const satiety of SATIETIES)
    call("body.js", "eatenBody", [run.body, satiety]);
  for (const warmth of WARMTHS)
    call("body.js", "bodyMinute", [run.body, warmth, MAP]);
  call("character.js", "backpackCount", [run.character.backpack]);
  call("character.js", "backpackCap", [run.character]);
  call("world.js", "warmthAt", [run, run.character.at]);
  for (const campfire of run.campfires)
    call("world.js", "warmthAt", [run, campfire.at]);
  for (const minute of RENEWAL_MINUTES)
    call("world.js", "worldMinute", [run, MAP, minute]);
  call("world.js", "worldMinute", [run, MAP, run.minute + 1]);
  call("walk-targets.js", "campfireTarget", [run]);
}
for (const kind of CONDITION_KINDS) {
  call("program.js", "conditionNumber", [kind]);
  const number = ns["program.js"].conditionNumber(kind);
  if (number) {
    for (const value of [number.min, number.defaultValue, 36.55]) {
      call("program.js", "onStep", [value, number]);
    }
  }
}
// The program and the map kept across calls: pass the same objects many times.
const shared = clone(PROGRAMS[1]);
for (const run of sample(runs, 20))
  call("run.js", "stepMinute", [run, MAP, shared]);

// Every exported function not named in the table: a pool of values, combined.
const pool = [
  states[0],
  states[2],
  states[states.length - 2],
  ended,
  runs[0],
  runs[runs.length - 1],
  MAP,
  clone(PROGRAMS[1]),
  clone(SENT),
  runs[0].tiles,
  runs[0].character.at,
  clone(CONDITIONS[1]),
  clone(ACTIONS[2]),
  "berry",
  "wander",
  0,
  1,
  T,
  true,
  (t) => t.revealed,
];
for (const [module, names] of Object.entries(exported)) {
  for (const name of names) {
    if ((TABLE[module] || []).includes(name)) continue;
    const arity = Math.min(ns[module][name].length, 4);
    let made = 0;
    const combine = (prefix) => {
      if (made >= 400) return;
      if (prefix.length === arity) {
        made += 1;
        call(module, name, prefix);
        return;
      }
      for (const value of pool) combine([...prefix, value]);
    };
    combine([]);
  }
}

test("no exported function changes its arguments", () => {
  // invariant: simulation-inputs
  assert.deepEqual(
    report.changes,
    [],
    "an exported function of the simulation changed a value passed to it",
  );
  for (const [module, names] of Object.entries(TABLE)) {
    for (const name of names) {
      assert.ok(
        (report.calls[`${module} ${name}`] ?? 0) > 0,
        `${module} ${name} was never called`,
      );
    }
  }
  for (const label of [
    "combat.js resolveCombat",
    "program.js chooseCombatRule",
    "run.js finishMinute",
  ]) {
    assert.ok(
      (report.successes[label] ?? 0) > 0,
      `${label} had no successful frozen-input call: ${report.errors[label]}`,
    );
  }
  assert.ok(report.total > 1000, "the run made too few calls to mean much");
});

test("control: the checker sees each kind of change", () => {
  // invariant: simulation-inputs
  for (const name of [
    "topLevel",
    "pushRule",
    "pushCopyRule",
    "lowerStock",
    "deleteKey",
    "addUndefined",
    "setNaN",
  ]) {
    assert.equal(
      report.controls[name],
      true,
      `the checker misses the change the made-up function ${name} makes`,
    );
  }
  assert.equal(
    report.controls.pure,
    false,
    "the checker reports a made-up function that changes nothing",
  );
});
