// The time of the turns of a fight (D-831): when each begins and ends, whether it is shown, and where
// its threat and its steps stand. Every step here is 400 ms long where the case does not say otherwise,
// a fight lasts five seconds at 1×, and every time is written out by hand.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  fightAt,
  planFight,
} from "../../dist/browser/view/scene-fight-plan.js";

const BITE = {
  side: "creature",
  action: "strike",
  tookHealth: true,
  answer: "hitTaken",
  signs: [],
};
const LOST = {
  side: "creature",
  action: "lost",
  tookHealth: false,
  answer: "readiness",
  signs: ["stun"],
};
const acts = (action, answer) => ({
  side: "character",
  action,
  thing: null,
  tookHealth: answer === "hurt",
  broke: false,
  answer,
  signs: [],
});
const KICK = acts("kick", "hurt");
const FALL = { side: "fall", signs: [] };

/** A turn of the steps given, each 400 ms long or as long as `stepsMs` says. */
const turnOf = (steps, stepsMs = steps.map(() => 400)) => ({
  look: { steps, outcome: null },
  stepsMs,
});
const TURN = turnOf([BITE, KICK]);

/** The plan of a fight of five game minutes. */
const planned = (turns, { leftMs, pace = 1, now = 0, madeAt = "attack" }) =>
  planFight({ turns, leftMs, minutes: 5, pace }, now, madeAt);

const times = (plan) => plan.turns.map(({ begins, ends }) => [begins, ends]);
const shown = (plan) => plan.turns.map((turn) => turn.shown);
const at = (plan, ms) => fightAt(plan, ms, false);
const stillAt = (plan, ms) => fightAt(plan, ms, true);

const threat = (turn, ms) => ({ kind: "threat", turn, ms });
const step = (turn, index, ms, losingMs = null) => ({
  kind: "step",
  turn,
  step: index,
  ms,
  losingMs,
});
const wait = (turn, ms, losingMs) => ({ kind: "wait", turn, ms, losingMs });
const STANDS = { kind: "stands" };

test("one turn at 1× follows the run-in, threatens first and ends with its steps at their own length", () => {
  // decision: D-831 "A turn longer than its movements begins with the threat of both sides"
  const plan = planned([TURN], { leftMs: 5000, now: 1000 });
  assert.deepEqual(times(plan), [[1300, 6000]]);
  assert.deepEqual(
    [1000, 1150, 1300, 1301, 5199, 5200, 5599, 5600, 5999].map((ms) =>
      at(plan, ms),
    ),
    [
      { kind: "runIn", share: 0 },
      { kind: "runIn", share: 0.5 },
      STANDS,
      threat(0, 1),
      threat(0, 3899),
      step(0, 0, 0),
      step(0, 0, 399),
      step(0, 1, 0),
      step(0, 1, 399),
    ],
  );
});

test("turns of one fight divide the time after the run-in equally, each with a threat of its own", () => {
  // decision: D-830 "The turns divide the time of the fight among them"
  const plan = planned([TURN, TURN, TURN, TURN], { leftMs: 5000 });
  assert.deepEqual(times(plan), [
    [300, 1475],
    [1475, 2650],
    [2650, 3825],
    [3825, 5000],
  ]);
  assert.deepEqual(
    [1474, 1475, 1849, 1850, 2250, 4999].map((ms) => at(plan, ms)),
    [
      step(0, 1, 399),
      threat(1, 0),
      threat(1, 374),
      step(1, 0, 0),
      step(1, 1, 0),
      step(3, 1, 399),
    ],
  );
});

test("a turn shorter than its steps at 4× has no threat and plays both at one share of their lengths", () => {
  // decision: D-831 "A turn longer than its movements begins with the threat of both sides, the creature swaying with its head down and its teeth bared and the character standing ready, and ends with the movements; in a shorter one all the movements go faster by one share and no threat stands before them."
  const plan = planned(
    [turnOf([BITE, KICK], [300, 500]), turnOf([BITE, KICK], [300, 500])],
    { leftMs: 875, pace: 4 },
  );
  // The run-in takes 75 ms and each turn 400, half of its steps' 800.
  assert.deepEqual(times(plan), [
    [75, 475],
    [475, 875],
  ]);
  assert.deepEqual(
    [76, 175, 225, 350, 475, 625, 750].map((ms) => at(plan, ms)),
    [
      step(0, 0, 2),
      step(0, 0, 200),
      step(0, 1, 0),
      step(0, 1, 250),
      step(1, 0, 0),
      step(1, 1, 0),
      step(1, 1, 250),
    ],
  );
});

/** The own length of each step of the one turn of a plan and from when in it the creature answers a hit. */
const answers = (plan) =>
  plan.turns[0].steps.map(({ lengthMs, answersFromMs }) => [
    lengthMs,
    answersFromMs,
  ]);
/** A turn in which the kick hits 100 ms after its start and the answer to it is 400 ms long. */
const HIT = { ...TURN, hits: [null, { atMs: 100, answerMs: 400 }] };

test("the time of an answer that begins at the hit comes from the threat, and the turn stays as long", () => {
  // decision: D-831 "The time the answer needs comes first from the threat at the start of the turn; where that is not enough the answer is shorter, and where that is not enough either, it begins together with that movement."
  const plan = planned([HIT], { leftMs: 5000 });
  assert.deepEqual(times(plan), times(planned([TURN], { leftMs: 5000 })));
  assert.deepEqual(answers(plan), [
    [400, null],
    [500, 100],
  ]);
  assert.deepEqual(
    [4099, 4100, 4500, 4999].map((ms) => at(plan, ms)),
    [threat(0, 3799), step(0, 0, 0), step(0, 1, 0), step(0, 1, 499)],
  );
});

test("an answer to a hit is shorter where the threat leaves it too little, and begins with the movement where it could not be told", () => {
  // decision: D-831 "The time the answer needs comes first from the threat at the start of the turn; where that is not enough the answer is shorter, and where that is not enough either, it begins together with that movement."
  const inTurn = (turn, leftMs) =>
    planned([turn], { leftMs, madeAt: "attackStop" });
  // 60 of the 100 ms it lacks; then no free time, at a half and at a quarter of the steps' lengths, where
  // 300 ms of the kick are left for the answer: 150 and 75 ms of real time, of which 100 can be told.
  for (const [leftMs, kick] of [
    [860, [460, 100]],
    [400, [400, 100]],
    [200, [400, null]],
  ])
    assert.deepEqual(answers(inTurn(HIT, leftMs)), [[400, null], kick], leftMs);
  // A throw of 450 ms whose weapon comes after 350: the 100 ms left are just enough.
  const thrown = {
    ...turnOf([BITE, KICK], [400, 450]),
    hits: [null, { atMs: 350, answerMs: 400 }],
  };
  assert.deepEqual(answers(inTurn(thrown, 850))[1], [450, 350]);
  assert.deepEqual(answers(inTurn(thrown, 849))[1], [450, null]);
});

test("a shortened turn whose length is no whole number begins with its first step and no flash of the threat", () => {
  const plan = planned([TURN, TURN, TURN, TURN, TURN, TURN, TURN], {
    leftMs: 5000,
    madeAt: "attackStop",
    now: 123.456,
  });
  assert.deepEqual(
    plan.turns.slice(1).map(({ begins }) => at(plan, begins)),
    [1, 2, 3, 4, 5, 6].map((turn) => step(turn, 0, 0)),
  );
});

test("at 16× a fight of one turn shows it and one of two turns is a threat that never starts again", () => {
  const one = planned([TURN], { leftMs: 312.5, pace: 16 });
  assert.deepEqual(times(one), [[18.75, 312.5]]);
  assert.deepEqual(at(one, 165.625), step(0, 1, 0));

  const two = planned([TURN, TURN], { leftMs: 312.5, pace: 16 });
  assert.deepEqual(times(two), [
    [18.75, 165.625],
    [165.625, 312.5],
  ]);
  assert.deepEqual(shown(two), [false, false]);
  assert.deepEqual(
    [19.75, 165.75, 312.75].map((ms) => at(two, ms)),
    [threat(0, 1), threat(1, 147), threat(1, 294)],
  );
});

test("a reading 200 ms late leaves the scene 200 ms at 16×, enough for one turn, and what is left at 4×", () => {
  const fast = planned([TURN], { leftMs: 112.5, pace: 16, now: 1000 });
  assert.deepEqual(times(fast), [[1018.75, 1200]]);
  assert.deepEqual(shown(fast), [true]);

  const slower = planned([TURN, TURN], { leftMs: 1050, pace: 4, now: 1000 });
  assert.deepEqual(times(slower), [
    [1075, 1562.5],
    [1562.5, 2050],
  ]);
});

test("a fight read with less time left than the run-in takes has no turn to show", () => {
  const plan = planned([TURN], { leftMs: 50 });
  assert.deepEqual(at(plan, 100), { kind: "runIn", share: 0.5 });
  assert.deepEqual(at(plan, 201), threat(0, 1));
});

test("a turn of 160 ms is shown and one just under it is passed over, whatever its steps", () => {
  // decision: D-831 "A turn too short for a player to tell its actions is passed over and never made up for"
  const stop = (turns, leftMs) =>
    shown(planned(turns, { leftMs, madeAt: "attackStop" }));
  const fall = turnOf([BITE, KICK, FALL]);
  const single = turnOf([BITE]);
  assert.deepEqual(stop([TURN, single, fall], 480), [true, true, true]);
  assert.deepEqual(stop([TURN, single, fall], 479), [false, false, false]);
});

test("after the last turn its last image stands", () => {
  // decision: D-831 "After the last turn its last image stands until the outcome of the fight comes."
  const plan = planned([turnOf([BITE, KICK, FALL], [400, 400, 350])], {
    leftMs: 5000,
  });
  assert.deepEqual(at(plan, 5000), step(0, 2, 350));
  assert.deepEqual(at(plan, 5150), step(0, 2, 350));
  assert.deepEqual(stillAt(plan, 5150), step(0, 2, null));
});

test("the creature loses its turn from its beginning to its end, over and over, and never threatens", () => {
  // decision: D-831 "A creature that loses its turn does not threaten in it"
  // The run-in ends at 300, so the turn of the loss is the second, from 1300 to 2300.
  const plan = planned([TURN, turnOf([LOST, KICK])], { leftMs: 2300 });
  assert.deepEqual(
    [1300, 1499, 1500, 1899, 1900, 2150, 2300, 2400].map((ms) => at(plan, ms)),
    [
      wait(1, 0, 0),
      wait(1, 199, 199),
      step(1, 0, 0, 200),
      step(1, 0, 399, 199),
      step(1, 1, 0, 200),
      step(1, 1, 250, 50),
      step(1, 1, 400, 200),
      step(1, 1, 400, 200),
    ],
  );
});

test("a lost turn that ends with a whole movement of the loss stands on its last image", () => {
  const plan = planned([turnOf([LOST])], { leftMs: 800, madeAt: "attackStop" });
  assert.deepEqual(at(plan, 799), step(0, 0, 399, 399));
  assert.deepEqual(at(plan, 900), step(0, 0, 400, 400));
});

test("a lost turn shorter than the movement of the loss plays all of it", () => {
  const plan = planned([turnOf([LOST, KICK])], {
    leftMs: 200,
    madeAt: "attackStop",
  });
  assert.deepEqual(at(plan, 50), step(0, 0, 200, 100));
  assert.deepEqual(at(plan, 150), step(0, 1, 200, 300));
});

test("a creature whose turn the character's spell takes in the same turn stands still until the spell", () => {
  const plan = planned([turnOf([acts("gale", "stands"), LOST])], {
    leftMs: 1000,
    madeAt: "attackStop",
  });
  assert.deepEqual(
    [100, 200, 599, 600, 800].map((ms) => at(plan, ms)),
    [
      wait(0, 100, null),
      step(0, 0, 0, 0),
      step(0, 0, 399, 399),
      step(0, 1, 0, 0),
      step(0, 1, 200, 200),
    ],
  );
});

test("a creature that goes on losing its turn loses it from the beginning where the character acts first", () => {
  const plan = planned([turnOf([acts("kick", "losingTurn"), LOST])], {
    leftMs: 1000,
    madeAt: "attackStop",
  });
  assert.deepEqual(at(plan, 100), wait(0, 100, 100));
  assert.deepEqual(at(plan, 300), step(0, 0, 100, 300));
});

test("a lost turn too short to show is a threat as any other", () => {
  const plan = planned([TURN, turnOf([LOST, KICK])], {
    leftMs: 300,
    madeAt: "attackStop",
  });
  assert.deepEqual(at(plan, 200), threat(1, 200));
});

test("at the stop of a discovery in the attack both sides stand, and the turns take all the time after it", () => {
  const plan = planned([TURN, TURN], {
    leftMs: 5000,
    now: 700,
    madeAt: "attackStop",
  });
  assert.deepEqual(times(plan), [
    [700, 3200],
    [3200, 5700],
  ]);
  assert.deepEqual(at(plan, 700), STANDS);
  assert.deepEqual(at(plan, 701), threat(0, 1));
});

test("a fight met in its middle divides its whole time after the run-in's share, with the creature standing", () => {
  // decision: D-830 "After a load in a fight, or a return to the screen of the map run, the turns divide its whole time as usual."
  const turns = [TURN, TURN];
  const middle = planned(turns, {
    leftMs: 2000,
    now: 100,
    madeAt: "fightUnderWay",
  });
  // The fight began at -2900.
  assert.deepEqual(times(middle), [
    [-2600, -250],
    [-250, 2100],
  ]);
  assert.deepEqual(at(middle, 100), threat(1, 350));
  assert.deepEqual(at(middle, 1300), step(1, 0, 0));

  const beginning = planned(turns, {
    leftMs: 1200,
    pace: 4,
    madeAt: "fightUnderWay",
  });
  assert.deepEqual(times(beginning), [
    [25, 612.5],
    [612.5, 1200],
  ]);
  assert.deepEqual(at(beginning, 10), STANDS);
});

test("of a longer fight met in its middle the turns take the last five minutes alone", () => {
  const plan = planFight(
    { turns: [TURN], leftMs: 1000, minutes: 60, pace: 1 },
    0,
    "fightUnderWay",
  );
  assert.deepEqual(times(plan), [[-3700, 1000]]);
});

test("where the map is solved first both sides threaten from the run-in on", () => {
  const plan = planned([], { leftMs: 5000 });
  assert.deepEqual(at(plan, 150), { kind: "runIn", share: 0.5 });
  assert.deepEqual(at(plan, 4300), threat(null, 4000));
  assert.deepEqual(at(plan, 5100), threat(null, 4800));
});

test("where the turns are not counted yet both sides threaten, also far from the end of the fight", () => {
  const plan = planFight(
    { turns: [], leftMs: 50000, minutes: 60, pace: 1 },
    0,
    "fightUnderWay",
  );
  // The fight began 10 s before and its run-in took 300 ms.
  assert.deepEqual(at(plan, 0), threat(null, 9700));
});

test("under reduced motion the steps divide the turn equally, with no run-in and no threat before them", () => {
  const plan = planned([turnOf([BITE, KICK, FALL], [400, 500, 350])], {
    leftMs: 5100,
  });
  assert.deepEqual(
    [100, 301, 1899, 1900, 3499, 3500, 5099].map((ms) => stillAt(plan, ms)),
    [
      STANDS,
      step(0, 0, null),
      step(0, 0, null),
      step(0, 1, null),
      step(0, 1, null),
      step(0, 2, null),
      step(0, 2, null),
    ],
  );
});

test("under reduced motion a lost turn is divided as any other, and a turn passed over is the still threat", () => {
  const lost = planned([turnOf([LOST, KICK])], {
    leftMs: 1000,
    madeAt: "attackStop",
  });
  assert.deepEqual(stillAt(lost, 1), step(0, 0, null));
  assert.deepEqual(stillAt(lost, 500), step(0, 1, null));
  const passed = planned([TURN, TURN], { leftMs: 200, madeAt: "attackStop" });
  assert.deepEqual(stillAt(passed, 150), threat(1, null));
});
