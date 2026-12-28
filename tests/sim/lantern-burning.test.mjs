// A lantern in the backpack of a map run burns a minute with each game minute, and goes out at its
// last (D-1016). The numbers are written out by hand: a lantern holds 360 minutes.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { createCharacter, setProgram } from "../../dist/browser/sim/game.js";
import { offsetToAxial, sameHex } from "../../dist/browser/sim/hex.js";
import { burnedLanterns } from "../../dist/browser/sim/burning-pieces.js";
import { advanceLoopRun, startLoop } from "../../dist/browser/sim/loop.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { programFromRules, ruleActivity } from "./program-fixture.mjs";
import { completedByAll, newKnowingGame } from "./understanding-fixture.mjs";

const mapId = "forest";
const forest = MAPS[mapId];
const entrance = offsetToAxial(forest.entrance.col, forest.entrance.row);
const IDLE = programFromRules();
const ALA = 1;

/** A lantern that has burnt `wear` of its 360 minutes. */
const lantern = (wear = 0) => ({
  kind: "lantern",
  numbers: { minutes: 360 },
  wear,
});

/** A run at minute 0 at the entrance with the pieces and the counts given in the backpack. */
function at(pieces, counts = {}, program = IDLE) {
  const { run } = newMapRun(forest, 3, program, { mapId, characterId: ALA });
  const backpack = { ...run.character.backpack, ...counts };
  for (const piece of pieces) backpack[piece.kind] += 1;
  return {
    ...run,
    tiles: run.tiles.map((tile) =>
      sameHex(tile.at, entrance) ? { ...tile, revealed: true } : tile,
    ),
    character: { ...run.character, backpack, backpackPieces: pieces },
  };
}

const step = (run) => stepMinute(run, forest, IDLE);
const kinds = (events) => events.map((event) => event.kind);
const wears = (run) => run.character.backpackPieces.map((piece) => piece.wear);

test("each lantern of the backpack loses a minute, and the one at its last leaves it with its own event", () => {
  // decision: D-1016 "It starts with 360 minutes, of which each game minute of a map run that carries it takes one."
  const run = at([lantern(359), lantern(), lantern(359)]);
  const before = structuredClone(run);
  const after = step(run);
  assert.equal(after.run.character.backpack.lantern, 1);
  assert.deepEqual(after.run.character.backpackPieces, [lantern(1)]);
  assert.deepEqual(
    after.events.filter((event) => event.kind === "lanternWentOut"),
    [
      { kind: "lanternWentOut", minute: 1, item: "lantern" },
      { kind: "lanternWentOut", minute: 1, item: "lantern" },
    ],
  );
  assert.ok(!kinds(after.events).includes("pieceBroke"));
  assert.deepEqual(run, before);
});

test("a lantern of 360 minutes is there after 359 game minutes and gone after the 360th", () => {
  // decision: D-1016 "It starts with 360 minutes, of which each game minute of a map run that carries it takes one."
  let run = at([lantern()]);
  // The body is kept as it started, or cold and hunger would end the map run first.
  const { body } = run;
  for (let minute = 1; minute < 360; minute += 1)
    run = step({ ...run, body }).run;
  assert.deepEqual(wears(run), [359]);
  assert.equal(step(run).run.character.backpack.lantern, 0);
});

test("it burns in the minutes of a fight, the last one included", () => {
  // decision: D-71 "A lantern in the backpack of a map run (D-1016) loses its minute in every game minute, those of combat and that of death included, before the ending action takes effect."
  // decision: D-1016 "It starts with 360 minutes, of which each game minute of a map run that carries it takes one."
  const fighting = {
    ...at([lantern(359), lantern(10)]),
    current: null,
    activeCombat: { creatureId: "wolf", attackMinute: 0, resolveMinute: 5 },
  };
  const first = step(fighting);
  assert.deepEqual(wears(first.run), [11]);
  assert.ok(kinds(first.events).includes("lanternWentOut"));
  let run = first.run;
  for (let minute = 2; minute <= 5; minute += 1) run = step(run).run;
  assert.equal(run.activeCombat, null, "precondition: the fight ended");
  assert.deepEqual(wears(run), [15]);
});

test("it burns in the game minute in which the character dies", () => {
  // decision: D-71 "A lantern in the backpack of a map run (D-1016) loses its minute in every game minute, those of combat and that of death included, before the ending action takes effect."
  // decision: D-1016 "It starts with 360 minutes, of which each game minute of a map run that carries it takes one."
  const run = at([lantern(10)]);
  const dying = {
    ...run,
    body: { temperature: 30, satiety: 100, health: 0.1 },
  };
  const after = step(dying).run;
  assert.ok(after.death, "precondition: the character died");
  assert.deepEqual(wears(after), [11]);
});

test("a lantern made in the run burns from the minute after", () => {
  // decision: D-71 "A lantern in the backpack of a map run (D-1016) loses its minute in every game minute, those of combat and that of death included, before the ending action takes effect."
  const run = at([], { stick: 6, fiber: 2 });
  const made = step({
    ...run,
    natureEnergy: 100,
    current: {
      activity: ruleActivity({ kind: "craft", item: "lantern" }),
      startMinute: -9,
      endMinute: 1,
      stepTo: null,
    },
  }).run;
  assert.deepEqual(wears(made), [0]);
  assert.deepEqual(wears(step(made).run), [1]);
});

test("a lantern warms nothing", () => {
  const cold = step(at([])).run.body;
  assert.deepEqual(step(at([lantern()])).run.body, cold);
});

test("a backpack with no lantern comes back the very one it was", () => {
  const { character } = at([], { stick: 2 });
  const burnt = burnedLanterns(character);
  assert.equal(burnt.character, character);
  assert.equal(burnt.character.backpack, character.backpack);
  assert.deepEqual(burnt.wentOut, []);
});

test("a lantern burns down in the map run of an earning loop", () => {
  let state = setProgram(newKnowingGame(), IDLE).state;
  state = createCharacter(state, "Ala").state;
  state = completedByAll({
    ...state,
    solvedMaps: ["forestEdge", "forest"],
  });
  const looping = startLoop(state, { mapId, characterId: ALA }, 0).state;
  const loop = looping.loops[ALA];
  const carried = {
    ...loop.run.character,
    backpack: { ...loop.run.character.backpack, lantern: 1 },
    backpackPieces: [lantern(359)],
  };
  const passed = advanceLoopRun(
    {
      ...looping,
      loops: {
        ...looping.loops,
        [ALA]: { ...loop, run: { ...loop.run, character: carried } },
      },
    },
    ALA,
    1,
  ).state;
  assert.equal(passed.loops[ALA].run.character.backpack.lantern, 0);
});
