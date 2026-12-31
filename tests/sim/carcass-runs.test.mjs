// One seed plays alike in the three ways a map program runs: the judging, the earning loop and the
// manual map run (D-439, D-22). A program that asks for a carcass on „Wynieś” and dresses it takes
// the same course in all three, and a program that asks for none gives what it gave before carcasses
// came into the game.
import assert from "node:assert/strict";
import { test } from "node:test";
import { BALANCE } from "../../dist/browser/sim/data/balance.js";
import {
  advanceMinutes,
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { judgeOnSeeds } from "../../dist/browser/sim/judging.js";
import { advanceLoopRun, startLoop } from "../../dist/browser/sim/loop.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { mapRunEnded } from "../../dist/browser/sim/run-end.js";
import * as write from "./reference-programs.mjs";
import { completedByAll, newKnowingGame } from "./understanding-fixture.mjs";

const IDS = { mapId: "forestPack", characterId: 1 };
const FIRST_REAL_MS = 1760000000000;
const MOMENT_STEP_MS = 104729;
/** Past the death of every map run of these programs, which the cold brings before minute 400. */
const CAP_MINUTES = 4000;

/**
 * A cook's program of Las — wataha, which beats a wolf or two before the cold takes it. With
 * `carcass` it asks for one wolf carcass on „Wynieś”, dresses it, dries the meat and eats it.
 */
function cookProgram({ carcass }) {
  const bring = [
    ["stick", 15],
    ["berry", 15],
  ];
  const dressing = [
    [
      write.itemAtLeast("wolfCarcass", 1),
      { kind: "dress", item: "wolfCarcass" },
    ],
    [write.itemAtLeast("meat", 1), write.craft("driedMeat")],
    [write.satietyBelow(50), write.eatItem("driedMeat")],
  ];
  return write.program({
    take: [
      ["club", 1],
      ["berry", 3],
    ],
    bring: carcass ? [["wolfCarcass", 1], ...bring] : bring,
    groups: [
      {
        name: "Walka",
        rules: [
          [write.healthBelow(40), write.dodge],
          [write.always, write.strikeWith("club")],
          [write.always, write.kick],
        ],
      },
      {
        name: "Reszta",
        rules: [
          ...(carcass ? dressing : []),
          [write.satietyBelow(50), write.eat],
          [write.temperatureBelow(36), write.lightFire],
          [write.temperatureBelow(36.5), write.feedFire],
          [write.temperatureBelow(35.2), write.walkToFire],
          [write.fireLeftBelow(1), write.craftFire],
          [write.itemBelow("berry", 3), write.gather("berry")],
          [write.itemBelow("berry", 3), write.walkTo("berry")],
          [write.itemBelow("stick", 4), write.gather("stick")],
          [write.itemBelow("stick", 4), write.walkTo("stick")],
          [write.always, write.explore],
          [write.always, write.wander],
        ],
      },
    ],
  });
}

/** A team of one cook who has completed Las — wataha, with a club and three berries in the chest. */
function readyGame(program) {
  let state = setProgram(newKnowingGame(), program).state;
  state = createCharacter(state, "Ala", "cook").state;
  state = completedByAll({
    ...state,
    solvedMaps: ["forestEdge", "forest", "forestDeep", "forestPack"],
  });
  return {
    ...state,
    team: {
      ...state.team,
      chest: { pieces: { club: 1, berry: 3 } },
      chestPieces: [pieceOfKind("club")],
    },
  };
}

/** What the game holds of a map run after one of its minutes. */
function moment(run) {
  return {
    minute: run.minute,
    action: run.current?.activity.action ?? null,
    at: run.character.at,
    health: run.body.health,
    backpack: run.character.backpack,
    death: run.death,
  };
}

/** The seed and the minute-by-minute course of the manual map run sent at the real moment. */
function manualCourse(ready, realMs) {
  let state = send(ready, IDS, realMs).state;
  const course = [moment(state.run)];
  while (!mapRunEnded(state.run) && state.run.minute < CAP_MINUTES) {
    state = advanceMinutes(state, 1).state;
    course.push(moment(state.run));
  }
  return { seed: state.run.seed, course, end: state.run };
}

/** The same of the earning loop started at the real moment. */
function loopCourse(ready, realMs) {
  let state = startLoop(ready, IDS, realMs).state;
  const run = () => state.loops[IDS.characterId].run;
  const course = [moment(run())];
  while (!mapRunEnded(run()) && run().minute < CAP_MINUTES) {
    state = advanceLoopRun(state, IDS.characterId, 1).state;
    course.push(moment(run()));
  }
  return { seed: run().seed, course, end: run() };
}

/** The judging of the program on `seeds` in place of the twelve of the game's data. */
function judgedOn(ready, seeds) {
  const { judgingSeeds } = BALANCE;
  BALANCE.judgingSeeds = seeds;
  try {
    return judgeOnSeeds(ready, { ...IDS, programId: 1 });
  } finally {
    BALANCE.judgingSeeds = judgingSeeds;
  }
}

const deathOf = ({ death }) => ({
  kind: "death",
  cause: death.cause,
  minute: death.minute,
});

test("a program with a carcass on „Wynieś” and a rule „Opraw” takes one course from a seed in the manual map run, the earning loop and the judging", () => {
  // decision: D-439 "The list „Wynieś” of the program is read alike in a judging, in an earning loop and in a manual map run, as it stands at the start of the run (D-179), so that a carcass comes into the backpack in each of them by the same rule (D-480)."
  const ready = readyGame(cookProgram({ carcass: true }));
  const without = readyGame(cookProgram({ carcass: false }));
  const moments = Array.from(
    { length: 12 },
    (_, index) => FIRST_REAL_MS + index * MOMENT_STEP_MS,
  );
  const manual = moments.map((realMs) => manualCourse(ready, realMs));

  for (const [index, realMs] of moments.entries()) {
    const loop = loopCourse(ready, realMs);
    assert.equal(loop.seed, manual[index].seed);
    assert.deepEqual(loop.course, manual[index].course, `seed ${loop.seed}`);
  }
  const judged = judgedOn(
    ready,
    manual.map(({ seed }) => seed),
  );

  assert.ok(
    manual.some(({ course }) =>
      course.some(({ action }) => action?.kind === "dress"),
    ),
    "precondition: a carcass is dressed",
  );
  assert.ok(
    moments.some(
      (realMs, index) =>
        manualCourse(without, realMs).end.death.minute !==
        manual[index].end.death.minute,
    ),
    "precondition: on some seed the carcass changes when the character dies",
  );
  assert.deepEqual(
    judged.results,
    manual.map(({ end }) => deathOf(end)),
  );
});

// What the tree before carcasses gave for the program that asks for none: the judging on the twelve
// seeds of the game's data, and the ends of the map runs sent at six real moments.
const JUDGED_BEFORE = [
  ["cold", 246],
  ["cold", 253],
  ["cold", 338],
  ["cold", 331],
  ["cold", 293],
  ["cold", 344],
  ["cold", 286],
  ["cold", 326],
  ["cold", 269],
  ["combat", 292],
  ["cold", 338],
  ["cold", 333],
];
const skinsAndFangs = (count) => ({ wolfHide: count, wolfFang: count });
const ENDS_BEFORE = [
  [204219582, 338, 2, { stick: 4, berry: 2, ...skinsAndFangs(2) }],
  [1040405998, 253, 1, { stick: 4, berry: 3, ...skinsAndFangs(1) }],
  [1927442461, 298, 2, { stick: 4, berry: 3, ...skinsAndFangs(2) }],
  [284284121, 339, 0, { stick: 4, berry: 3, club: 1 }],
  [1578170877, 309, 2, { stick: 4, berry: 2, ...skinsAndFangs(2) }],
  [1431555193, 333, 1, { stick: 4, berry: 3, ...skinsAndFangs(1) }],
];

test("a program with no carcass on „Wynieś” gives in the judging, the earning loop and the manual map run what it gave before carcasses", () => {
  const ready = readyGame(cookProgram({ carcass: false }));

  const judged = judgeOnSeeds(ready, { ...IDS, programId: 1 });

  assert.deepEqual(
    judged.results,
    JUDGED_BEFORE.map(([cause, minute]) => ({ kind: "death", cause, minute })),
  );
  // On every seed one fight took the whole 24 health of a wolf.
  assert.deepEqual(judged.creatureDamage, Array(12).fill(24));
  for (const [
    index,
    [seed, minute, beaten, backpack],
  ] of ENDS_BEFORE.entries()) {
    const realMs = FIRST_REAL_MS + index * MOMENT_STEP_MS;
    for (const way of [manualCourse, loopCourse]) {
      const { end, seed: drawn } = way(ready, realMs);
      const held = Object.fromEntries(
        Object.entries(end.character.backpack).filter(([, count]) => count),
      );
      assert.deepEqual(
        [drawn, end.death.minute, end.defeatedAttacks, held],
        [seed, minute, beaten, backpack],
        `${way.name}, seed ${seed}`,
      );
    }
  }
});
