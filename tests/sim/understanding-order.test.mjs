// The order of the six lists of the Understanding (D-531, invariant understanding-order): each of
// trees, actions, conditions, items, creatures and archetypes grows only by a discovery, which adds
// things after the last thing of its kind, and the other functions that carry a game state through a
// game, listed in the case below, leave each list as they found it. The Understandings below are laid
// out by hand in an order that is no order of the data, so a list the code sorts, a thing it puts
// before the last of its kind or one it drops shows as a difference from the hand-written list.
import assert from "node:assert/strict";
import { test } from "node:test";
import { BALANCE } from "../../dist/browser/sim/data/balance.js";
import {
  advanceMinutes,
  createCharacter,
  end,
  newGame,
  passRealTime,
  restart,
  send,
  setPace,
  setPaused,
  setProgram,
  settleCompletion,
  settleDeath,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import {
  advanceLoopRun,
  catchUp,
  endLoopRun,
  passLoops,
  startLoop,
  stopLoop,
} from "../../dist/browser/sim/loop.js";
import { enterKnowledge } from "../../dist/browser/sim/knowledge-seen.js";
import { nextRandom } from "../../dist/browser/sim/random.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { discover } from "../../dist/browser/sim/understanding.js";
import { programFromRules } from "./program-fixture.mjs";
import {
  completedByAll,
  completeUnderstanding,
  fullUnderstanding,
  withEdgeSolved,
} from "./understanding-fixture.mjs";

const KINDS = [
  "trees",
  "actions",
  "conditions",
  "items",
  "creatures",
  "archetypes",
];
const T0 = 1_760_000_000_000;

// Each list but the archetypes, of which the data hold two, holds two things the discoveries below do not reveal, in the reverse of the order of
// the data (exploration before sparkSpell, explore before renew, always before emptyPlace, berry
// before moss, wolf-less creatures fox before bear are the data's order turned round by hand). The mage stands
// alone among the archetypes, so that the meeting of the craftsman adds to their list.
const HELD = completeUnderstanding({
  trees: ["sparkSpell", "exploration"],
  actions: ["renew", "explore"],
  conditions: ["emptyPlace", "always"],
  items: ["moss", "berry"],
  creatures: ["fox", "bear"],
  archetypes: ["elementalMage"],
});

/** Every list of the full Understanding of the data turned round: no list is in the order of the data. */
function reversedFull() {
  const full = fullUnderstanding();
  return Object.fromEntries(
    KINDS.map((kind) => [kind, [...full[kind]].reverse()]),
  );
}

/** A state frozen at every depth, so a function that writes to what it was given throws. */
function frozen(value) {
  if (value !== null && typeof value === "object") {
    Object.values(value).forEach(frozen);
    Object.freeze(value);
  }
  return value;
}

/** Each list of `after` starts with the whole of the same list of `before`, in its order. */
function assertOnlyAppended(before, after, message = "") {
  for (const kind of KINDS) {
    assert.deepEqual(
      after[kind].slice(0, before[kind].length),
      before[kind],
      `${message} ${kind} keeps the things before and their order`,
    );
  }
}

/** The lists of `after` are those of `before`, thing by thing. */
function assertUnchanged(before, after, message = "") {
  for (const kind of KINDS) {
    assert.deepEqual(after[kind], before[kind], `${message} ${kind}`);
  }
}

/** The state of a new game with one character, the first map solved and `understanding` held. */
function holding(understanding) {
  const state = createCharacter(withEdgeSolved(newGame()), "Ala").state;
  return { ...state, understanding };
}

function sentOn(state, mapId, realMs = T0) {
  return send(state, { mapId, characterId: 1 }, realMs).state;
}

/** The activity `action`, ending in the next game minute. */
function ending(run, action) {
  return {
    activity: { kind: "rule", ruleId: 1, action },
    startMinute: run.minute,
    endMinute: run.minute + 1,
    stepTo: null,
  };
}

// A state of the generator whose next draw is a hit of a gathering.
function gatherHit() {
  for (let state = 1; ; state += 1) {
    if (nextRandom(state).value < BALANCE.gatherChance) return state;
  }
}

/**
 * The map run `run` of a game on Las with the stick gathered in the next minute and the body so cold
 * that the same minute chills it: a minute that reveals four kinds at once, through `found`.
 */
function gatheringInTheCold(state) {
  const sent = sentOn(
    { ...state, solvedMaps: ["forestEdge", "forest"] },
    "forest",
  );
  const { run } = sent;
  return {
    ...sent,
    run: {
      ...run,
      tiles: run.tiles.map((tile) =>
        tile.at.q === run.character.at.q && tile.at.r === run.character.at.r
          ? { ...tile, revealed: true, stock: { stick: 5 } }
          : tile,
      ),
      gatherRandom: gatherHit(),
      body: { temperature: 34.9, satiety: 100, health: 50 },
      current: ending(run, { kind: "gather", resource: "stick" }),
    },
  };
}

test("discover adds each thing it reveals after the last thing of its kind, in all six lists, and keeps the order before", () => {
  // invariant: understanding-order
  // decision: D-531 "A discovery adds a thing after the last thing of its kind in the Understanding, and nothing else changes the order of the things of a kind there"
  const state = holding(frozen(structuredClone(HELD)));
  const sent = sentOn(
    { ...state, solvedMaps: ["forestEdge", "forest"] },
    "forest",
  );
  const { at } = sent.run.character;
  const before = { ...sent.run, figure: { archetype: "craftsman", at } };
  const after = {
    ...before,
    body: { ...before.body, temperature: 30 },
    tiles: before.tiles.map((tile) =>
      tile.at.q === at.q && tile.at.r === at.r
        ? { ...tile, revealed: true, stock: { stick: 5 } }
        : tile,
    ),
  };
  const found = discover(sent.understanding, before, after, [
    {
      kind: "activityFinished",
      minute: before.minute + 1,
      activity: ending(before, { kind: "explore" }).activity,
    },
    { kind: "tileRevealed", minute: before.minute + 1, at },
    { kind: "attacked", minute: before.minute + 1, creature: "wolf" },
  ]);
  assert.notEqual(found, null, "precondition: the minute reveals something");
  assertOnlyAppended(HELD, found.understanding);
  for (const kind of KINDS) {
    assert.ok(
      found.understanding[kind].length > HELD[kind].length,
      `precondition: the minute reveals a thing of ${kind}`,
    );
    const added = found.understanding[kind].slice(HELD[kind].length);
    assert.deepEqual(
      added,
      found.revealed[kind],
      `${kind} added are the revealed`,
    );
    assert.equal(
      new Set(found.understanding[kind]).size,
      found.understanding[kind].length,
      `${kind} holds no thing twice`,
    );
  }
  // Written out from the rows of the data: the wolf's attack brings the wolf, which a fox and a
  // bear held before it do not hold.
  assert.deepEqual(found.understanding.creatures, ["fox", "bear", "wolf"]);
  assert.deepEqual(
    sent.understanding,
    HELD,
    "the Understanding given is unchanged",
  );
});

test("a game minute that reveals four kinds at once leaves each list holding its things in their order, with the new ones after them", () => {
  // invariant: understanding-order
  // decision: D-531 "A discovery adds a thing after the last thing of its kind in the Understanding, and nothing else changes the order of the things of a kind there"
  const state = gatheringInTheCold(holding(structuredClone(HELD)));
  const result = advanceMinutes(frozen(state), 1);
  assert.ok(
    result.events.some((event) => event.kind === "discovered"),
    "precondition: the minute discovers",
  );
  assertOnlyAppended(HELD, result.state.understanding);
  for (const kind of ["trees", "actions", "conditions", "items"]) {
    assert.ok(
      result.state.understanding[kind].length > HELD[kind].length,
      `precondition: the minute brings a thing of ${kind}`,
    );
  }
  assert.deepEqual(result.state.understanding.creatures, HELD.creatures);
  // The first gathered stick brings the campfire after the items of the data (D-121).
  assert.deepEqual(result.state.understanding.items.slice(HELD.items.length), [
    "firewood",
    "campfire",
  ]);
});

test("a game minute of an attack and a chill, which the game collects once at its end, adds the wolf and the rest after the last thing of each kind", () => {
  // invariant: understanding-order
  // decision: D-531 "A discovery adds a thing after the last thing of its kind in the Understanding, and nothing else changes the order of the things of a kind there"
  const kick = programFromRules({
    condition: { kind: "always" },
    action: { kind: "kick" },
  });
  const state = setProgram(
    createCharacter(
      { ...withEdgeSolved(newGame()), solvedMaps: ["forestEdge", "forest"] },
      "Ala",
    ).state,
    kick,
  ).state;
  const sent = sentOn(
    { ...state, understanding: structuredClone(HELD) },
    "forestDeep",
    1000,
  );
  // This real generator state draws below the map's chance of an attack in the next minute.
  const attacking = {
    ...sent,
    run: {
      ...sent.run,
      minute: 180,
      attackRandom: 35,
      body: { temperature: 34.9, satiety: 100, health: 100 },
      current: {
        activity: { kind: "rule", ruleId: 1, action: { kind: "explore" } },
        startMinute: 175,
        endMinute: 195,
        stepTo: null,
      },
    },
  };
  const result = advanceMinutes(frozen(attacking), 1);
  assert.ok(
    result.events.some((event) => event.kind === "attacked"),
    "precondition: the minute holds the attack",
  );
  assert.ok(
    result.events.some((event) => event.kind === "discovered"),
    "precondition: the minute discovers",
  );
  assertOnlyAppended(HELD, result.state.understanding);
  assert.deepEqual(result.state.understanding.creatures, [
    "fox",
    "bear",
    "wolf",
  ]);
  for (const kind of ["trees", "actions", "conditions"]) {
    assert.ok(
      result.state.understanding[kind].length > HELD[kind].length,
      `precondition: the minute brings a thing of ${kind}`,
    );
  }
});

test("a span of minutes through every discovery of a manual map run only ever appends to each list", () => {
  // invariant: understanding-order
  // decision: D-531 "A discovery adds a thing after the last thing of its kind in the Understanding, and nothing else changes the order of the things of a kind there"
  let state = sentOn(holding(structuredClone(HELD)), "forest");
  let seen = structuredClone(HELD);
  let discoveries = 0;
  for (let calls = 0; !state.run.death && calls < 100; calls += 1) {
    const result = advanceMinutes(state, 200);
    if (result.events.some((event) => event.kind === "discovered"))
      discoveries += 1;
    assertOnlyAppended(seen, result.state.understanding, `call ${calls}:`);
    seen = structuredClone(result.state.understanding);
    state = result.state;
  }
  assert.ok(
    discoveries >= 2,
    "precondition: a manual map run of Las discovers more than once",
  );
});

test("each of the listed functions that carry a game state through a game leaves the six lists as it found them", () => {
  // invariant: understanding-order
  // decision: D-531 "A discovery adds a thing after the last thing of its kind in the Understanding, and nothing else changes the order of the things of a kind there"
  // Everything the data lists is held, so nothing is left to discover: the lists stand turned round
  // from the order of the data, and a function that put them in the order of the data would show.
  const held = reversedFull();
  const checked = [];
  const check = (name, result) => {
    const next = result.state ?? result;
    assertUnchanged(held, next.understanding, name);
    checked.push(name);
    return next;
  };
  let state = frozen({
    ...completedByAll({
      ...createCharacter(withEdgeSolved(newGame()), "Ala").state,
      solvedMaps: ["forestEdge", "forest"],
    }),
    understanding: structuredClone(held),
  });
  state = check("setProgram", setProgram(state, programFromRules()));
  state = check("setPace", setPace(state, 16));
  state = check("withSaveTime", withSaveTime(state, T0));
  state = check("enterKnowledge", enterKnowledge(state));
  state = check("send", send(state, { mapId: "forest", characterId: 1 }, T0));
  state = check("setPaused", setPaused(state, true));
  state = check("setPaused again", setPaused(state, false));
  state = check("advanceMinutes", advanceMinutes(state, 100));
  state = check("passRealTime", passRealTime(state, 60_000));
  state = check("settleDeath", settleDeath(state, T0));
  state = check("settleCompletion", settleCompletion(state, T0));
  state = check("restart", restart(state));
  state = check("end", end(state));
  state = check(
    "send again",
    send(state, { mapId: "forest", characterId: 1 }, T0),
  );
  state = check("end again", end(state));
  const loaded = loadSavedGame(savedGame(state));
  assert.equal(loaded.ok, true, "precondition: the saved game loads");
  check("loadSavedGame", loaded.state);
  assert.ok(checked.length >= 15);
});

test("an earning loop's map run, through the minute of the first chill, its end and its stop, leaves the six lists as it found them, the things a manual map run would add included", () => {
  // invariant: understanding-order
  // invariant: loop-run-knowledge
  // decision: D-531 "A discovery adds a thing after the last thing of its kind in the Understanding, and nothing else changes the order of the things of a kind there"
  const state = completedByAll({
    ...createCharacter(withEdgeSolved(newGame()), "Ala").state,
    solvedMaps: ["forestEdge", "forest"],
    understanding: structuredClone(HELD),
  });
  const withProgram = setProgram(state, programFromRules()).state;
  // The same minutes of a manual map run discover, which the loop's run leaves undone.
  const manual = advanceMinutes(sentOn(withProgram, "forest"), 100);
  assert.ok(
    manual.state.understanding.actions.length > HELD.actions.length,
    "precondition: a manual map run discovers within these minutes",
  );
  const ids = { mapId: "forest", characterId: 1 };
  const started = startLoop(withProgram, ids, T0).state;
  assertUnchanged(HELD, started.understanding, "startLoop");
  const passed = advanceLoopRun(started, 1, 100).state;
  assertUnchanged(HELD, passed.understanding, "advanceLoopRun");
  const next = endLoopRun(advanceLoopRun(passed, 1, 1000).state, 1, T0).state;
  assertUnchanged(HELD, next.understanding, "endLoopRun");
  const lapsed = passLoops(withSaveTime(next, T0), T0, T0 + 3_600_000).state;
  assertUnchanged(HELD, lapsed.understanding, "passLoops");
  const caught = catchUp(withSaveTime(next, T0), T0 + 3_600_000).state;
  assertUnchanged(HELD, caught.understanding, "catchUp");
  const stopped = stopLoop(next, 1).state;
  assertUnchanged(HELD, stopped.understanding, "stopLoop");
});
