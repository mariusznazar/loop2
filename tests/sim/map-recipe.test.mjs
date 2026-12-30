// The recipe a map gives (D-1006): a manual completion of a map whose data name a dish brings the dish,
// and nothing else, into an Understanding that lacks it. Each
// case patches Las for its own length.
import assert from "node:assert/strict";
import { test } from "node:test";
import { composeMaps, MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  advanceMinutes,
  createCharacter,
  end,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import {
  advanceLoopRun,
  endLoopRun,
  startLoop,
} from "../../dist/browser/sim/loop.js";
import { resetByScope } from "../../dist/browser/sim/reset-scope.js";
import { programFromRules } from "./program-fixture.mjs";
import {
  completeRevelation,
  completedByAll,
  newKnowingGame,
  withEdgeSolved,
} from "./understanding-fixture.mjs";

const DISH = "mushroomsWithBerries";
const REAL_MS = 1_760_000_000_000;
const FOREST = { mapId: "forest", characterId: 1 };
const HEALTHY = { temperature: 37, satiety: 100, health: 100 };
const EXPLORING = programFromRules({
  condition: { kind: "always" },
  action: { kind: "explore" },
});

/** Las gives the recipe of the dish for the length of the test `t`. */
function teaching(t) {
  const original = MAPS.forest;
  MAPS.forest = { ...original, teaches: DISH };
  t.after(() => {
    MAPS.forest = original;
  });
}

/** A game that knows everything but the dish, with Ala in the team and Las open to her. */
function unlearned() {
  const game = withEdgeSolved(newKnowingGame());
  const items = game.understanding.items.filter((item) => item !== DISH);
  return createCharacter(
    setProgram(
      { ...game, understanding: { ...game.understanding, items } },
      EXPLORING,
    ).state,
    "Ala",
  ).state;
}

/** The fields of a map run one game minute from the 480 of the streak of Las. */
const oneShort = (run) => ({
  ...run,
  body: { ...HEALTHY },
  streak: 479,
  current: {
    activity: { kind: "rule", ruleId: 1, action: { kind: "explore" } },
    startMinute: run.minute,
    endMinute: run.minute + 1,
    stepTo: null,
  },
});

/** `game` with Ala sent to Las by hand, one game minute from the completion. */
function sentOneShort(game) {
  const { id } = game.team.characters[0];
  const state = send(game, { ...FOREST, characterId: id }, REAL_MS).state;
  return { ...state, run: oneShort(state.run) };
}

const discovered = (events) =>
  events.filter((event) => event.kind === "discovered");

test("a manual completion of a map that gives a recipe brings the dish and nothing else into the Understanding and the discoveries of its minute", (t) => {
  // decision: D-118 "The condition „Zawsze”, the action „Eksploruj” and the archetype of the mage are in the Understanding from the start of a new game; every other action, item, condition, creature, archetype and branch enters the Understanding only when discovered in play, each by the need, action, item, encounter or revealed tile that reveals it, by the first entry onto a map with a furnace (D-998) or with somebody to feed (D-1093), or by the completion of a map that gives a recipe (D-1006)."
  // decision: D-1006 "The first completion of a map of the cook brings the recipe that the map's data name into the Understanding"
  teaching(t);
  const before = sentOneShort(unlearned());
  const result = advanceMinutes(before, 1);
  assert.deepEqual(result.state.run.completion, { minute: 1 });
  assert.deepEqual(result.state.understanding, {
    ...before.understanding,
    items: [...before.understanding.items, DISH],
  });
  assert.deepEqual(
    result.state.discovery,
    completeRevelation({ items: [DISH] }),
  );
  assert.deepEqual(discovered(result.events), [
    { kind: "discovered", minute: 1, ...completeRevelation({ items: [DISH] }) },
  ]);
  const kinds = result.events.map((event) => event.kind);
  assert.ok(kinds.indexOf("discovered") < kinds.indexOf("mapRunCompleted"));
  assert.equal(result.state.paused, false);
});

test("the recipe stands with what else the minute revealed, in one discovery, in the order of the data", (t) => {
  teaching(t);
  const game = unlearned();
  const items = game.understanding.items.filter((item) => item !== "stick");
  const before = sentOneShort({
    ...game,
    understanding: { ...game.understanding, items },
  });
  const result = advanceMinutes(
    {
      ...before,
      run: { ...before.run, tiles: withStickUnrevealed(before.run) },
    },
    1,
  );
  assert.equal(discovered(result.events).length, 1);
  assert.deepEqual(result.state.discovery.items, ["stick", DISH]);
  assert.deepEqual(discovered(result.events)[0].items, ["stick", DISH]);
  assert.deepEqual(result.state.understanding.items.slice(-2), ["stick", DISH]);
});

/** The tiles of `run` with sticks on the character's tile, not yet revealed, so exploring finds them. */
function withStickUnrevealed(run) {
  const { q, r } = run.character.at;
  return run.tiles.map((tile) =>
    tile.at.q === q && tile.at.r === r
      ? { ...tile, revealed: false, stock: { ...tile.stock, stick: 1 } }
      : tile,
  );
}

test("a second completion adds nothing", (t) => {
  teaching(t);
  const first = advanceMinutes(sentOneShort(unlearned()), 1).state;
  const second = advanceMinutes(sentOneShort(end(first).state), 1);
  assert.deepEqual(second.state.run.completion, { minute: 1 });
  assert.equal(second.state.discovery, null);
  assert.deepEqual(discovered(second.events), []);
  assert.deepEqual(second.state.understanding, first.understanding);
});

test("after the discoveries were reset with the solved maps kept, the next completion gives the recipe again", (t) => {
  // decision: D-1006 "A later completion by hand brings it too where the Understanding lacks it"
  teaching(t);
  const first = advanceMinutes(sentOneShort(unlearned()), 1).state;
  const reset = resetByScope(
    end(first).state,
    {
      characters: false,
      chest: false,
      maps: false,
      discoveries: true,
      programs: false,
    },
    REAL_MS,
  ).state;
  assert.ok(reset.solvedMaps.includes("forest"), "precondition: still solved");
  assert.ok(!reset.understanding.items.includes(DISH), "precondition");
  const again = advanceMinutes(
    sentOneShort(createCharacter(reset, "Ola").state),
    1,
  ).state;
  assert.ok(again.understanding.items.includes(DISH));
  assert.ok(again.discovery.items.includes(DISH));
});

test("an earning loop's completion gives no recipe", (t) => {
  teaching(t);
  const game = unlearned();
  const looping = startLoop(
    completedByAll({ ...game, solvedMaps: ["forestEdge", "forest"] }),
    FOREST,
    REAL_MS,
  ).state;
  const loop = looping.loops[1];
  const short = {
    ...looping,
    loops: { 1: { ...loop, run: oneShort(loop.run) } },
  };
  const passed = advanceLoopRun(short, 1, 1).state;
  assert.deepEqual(passed.loops[1].run.completion, { minute: 1 });
  const taken = endLoopRun(passed, 1, REAL_MS).state;
  assert.deepEqual(taken.understanding, game.understanding);
  assert.equal(taken.discovery, null);
});

test("a manual map run that ends unsolved gives no recipe", (t) => {
  teaching(t);
  const before = sentOneShort(unlearned());
  const unsolved = advanceMinutes(
    { ...before, run: { ...before.run, streak: 100 } },
    1,
  ).state;
  assert.equal(unsolved.run.completion, null);
  assert.ok(!end(unsolved).state.understanding.items.includes(DISH));
});

test("a map that names no dish, or one that something else reveals, is refused", () => {
  const naming = (teaches) => () =>
    composeMaps({ trial: { ...MAPS.forest, teaches } });
  // No dish at all.
  assert.throws(naming("berry"), /no dish/);
  // A dish that the meeting of the cook reveals already.
  assert.throws(naming("berrySoup"), /recipe/);
  assert.doesNotThrow(naming(DISH));
});
