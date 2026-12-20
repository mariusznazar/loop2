// Invariant restart-seed: A map run restart has the seed of the map run it replaces.
//
// The simulation is driven through its public functions of the built game `game.js`: `newGame`,
// `createCharacter`, `setProgram`, `send`, `advanceMinutes`, `passRealTime`, `setPaused`,
// `restart` and `end`. After every input the check records the seed and the minute of the map run.
// The new game of each sent character is one whose Understanding holds everything the built data
// modules list, as `newKnowingGame` of `understanding-fixture.mjs` gives it, so that the rules of
// the program stay what the check drives.
//
// Reading of the sentence:
// - a restart: the map run in the state `restart` returns; the map run it replaces: the map run of
//   the state `restart` was given;
// - has the seed: its `seed` equals the replaced map run's `seed`.
//
// Scenario (map Las, `forest`, archetype `elementalMage`; inputs written out below): a send at the
// real time T, 30 game minutes, a restart, 45 game minutes with real time passed and a pause, a
// change of the program, a restart, a restart at once, an end, a send at the real time T_OTHER,
// 20 game minutes, a restart. Each restart's seed is compared with the seed of the map run just
// before it, and its minute must be 0 while the minute before it was above 0 or the restart came
// at once, so that the restart did replace the map run.
//
// Controls, so the check can fail: the two sends give map runs of different seeds, and a send
// right after the first map run's end gives another seed again, so a restart that took a new seed
// as a send does would show.
//
// Does NOT cover: how a send's seed is chosen; restarts of map runs on other maps.
import assert from "node:assert/strict";
import { test } from "node:test";
import * as game from "../../dist/browser/sim/game.js";
import { programWithRules } from "./program-fixture.mjs";
import { newKnowingGame, withEdgeSolved } from "./understanding-fixture.mjs";

// The map sent to, as the data files name it (D-18), and the character sent: the first one a new
// game creates, which takes the id 1.
const SENT = { mapId: "forest", characterId: 1 };
const CREATE = ["createCharacter", "Ala"];
const T = 1760000000000;
const T_OTHER = 1760000123456;
const ALWAYS = { kind: "always" };
const P1 = programWithRules([
  { condition: ALWAYS, action: { kind: "explore" } },
  { condition: ALWAYS, action: { kind: "wander" } },
]);
const P2 = programWithRules([
  { condition: ALWAYS, action: { kind: "walkTo", resource: "berry" } },
  { condition: ALWAYS, action: { kind: "wander" } },
]);

const STEPS = [
  ["newGame"],
  CREATE,
  ["setProgram", P1],
  ["send", SENT, T],
  ["advanceMinutes", 30],
  ["restart"],
  ["advanceMinutes", 20],
  ["passRealTime", 15000],
  ["setPaused", true],
  ["passRealTime", 9000],
  ["setPaused", false],
  ["advanceMinutes", 10],
  ["setProgram", P2],
  ["restart"],
  ["restart"],
  ["end"],
  ["send", SENT, T_OTHER],
  ["advanceMinutes", 20],
  ["restart"],
];
const CONTROL_STEPS = [
  ["newGame"],
  CREATE,
  ["setProgram", P1],
  ["send", SENT, T],
  ["end"],
  ["send", SENT, T],
  ["end"],
  ["send", SENT, T_OTHER],
];

/** The seed and minute of the map run after each step, or null where there is none. */
function drive(steps) {
  let state;
  const records = [];
  for (const [name, ...args] of steps) {
    state =
      name === "newGame"
        ? withEdgeSolved(newKnowingGame())
        : game[name](state, ...args).state;
    records.push({
      step: name,
      run: state.run
        ? { seed: state.run.seed, minute: state.run.minute }
        : null,
    });
  }
  return records;
}

test("each restart keeps the seed of the run it replaces", () => {
  // invariant: restart-seed
  const records = drive(STEPS);
  const restarts = STEPS.flatMap((step, index) =>
    step[0] === "restart" ? [index] : [],
  );
  assert.equal(restarts.length, 4);
  for (const index of restarts) {
    const before = records[index - 1].run;
    const after = records[index].run;
    assert.notEqual(before, null, `step ${index}: no map run to restart`);
    assert.notEqual(after, null, `step ${index}: the restart left no map run`);
    assert.equal(
      after.minute,
      0,
      `step ${index}: the restart did not start anew`,
    );
    if (STEPS[index - 1][0] !== "restart") {
      assert.ok(
        before.minute > 0,
        `step ${index}: the run before the restart had not moved on`,
      );
    }
    assert.equal(
      after.seed,
      before.seed,
      `step ${index}: the restart's seed differs from the seed of the map run it replaces`,
    );
  }
});

test("control: sends take other seeds", () => {
  // invariant: restart-seed
  const records = drive(CONTROL_STEPS);
  const seeds = CONTROL_STEPS.flatMap((step, index) =>
    step[0] === "send" ? [records[index].run.seed] : [],
  );
  assert.equal(seeds.length, 3);
  assert.equal(
    new Set(seeds).size,
    3,
    `sends gave the seeds ${seeds}, so a restart taking a new seed as a send does could go unseen`,
  );
  const main = drive(STEPS);
  assert.notEqual(
    main[3].run.seed,
    main[16].run.seed,
    "the two sends of the scenario share a seed",
  );
});
