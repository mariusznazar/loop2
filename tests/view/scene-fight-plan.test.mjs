// The time of the turns of a fight (D-831): when each begins and ends, whether it is shown, and where
// its threat and its steps stand. Every step here is 400 ms long where the case does not say otherwise,
// a turn lasts 1000 ms at 1×, a fight five seconds of game time, and every time is written out by hand.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  ATTACK_SHOWN,
  clockRate,
  needMs,
  turnAdvanced,
  turnEntered,
} from "../../dist/browser/view/fight-time.js";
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
  // decision: D-831 "A turn longer than its movements begins with the creature in the pose of the move it announces and the character standing ready, and ends with the movements"
  const plan = planned([TURN], { leftMs: 5000, now: 1000 });
  assert.deepEqual(times(plan), [[1300, 2300]]);
  assert.deepEqual(
    [1000, 1150, 1300, 1301, 1499, 1500, 1899, 1900, 2299].map((ms) =>
      at(plan, ms),
    ),
    [
      { kind: "runIn", share: 0 },
      { kind: "runIn", share: 0.5 },
      STANDS,
      threat(0, 1),
      threat(0, 199),
      step(0, 0, 0),
      step(0, 0, 399),
      step(0, 1, 0),
      step(0, 1, 399),
    ],
  );
});

test("every turn takes 1000 ms at 1×, also where the turns need more than the time left", () => {
  // decision: D-830 "A turn lasts 1 second at the pace 1× and as many times less as the pace is faster, two turns a round"
  const plan = planned([TURN, TURN, TURN, TURN], { leftMs: 5000 });
  assert.deepEqual(times(plan), [
    [300, 1300],
    [1300, 2300],
    [2300, 3300],
    [3300, 4300],
  ]);
  assert.deepEqual(
    [1299, 1300, 1499, 1500, 1900, 4299].map((ms) => at(plan, ms)),
    [
      step(0, 1, 399),
      threat(1, 0),
      threat(1, 199),
      step(1, 0, 0),
      step(1, 1, 0),
      step(3, 1, 399),
    ],
  );
  const long = planned(
    Array.from({ length: 8 }, () => TURN),
    { leftMs: 5000 },
  );
  assert.deepEqual(times(long).at(-1), [7300, 8300]);
});

test("a turn shorter than its steps at 4× has no threat and plays both at one share of their lengths", () => {
  // decision: D-831 "A turn longer than its movements begins with the creature in the pose of the move it announces and the character standing ready, and ends with the movements; in a shorter one all the movements go faster by one share and no free time stands before them."
  const plan = planned(
    [turnOf([BITE, KICK], [300, 500]), turnOf([BITE, KICK], [300, 500])],
    { leftMs: 875, pace: 4 },
  );
  // The run-in takes 75 ms and each turn 250, of which the steps of 800 take 93.75 and 156.25.
  assert.deepEqual(times(plan), [
    [75, 325],
    [325, 575],
  ]);
  assert.deepEqual(
    [106.25, 168.75, 246.875, 325, 418.75, 496.875].map((ms) => at(plan, ms)),
    [
      step(0, 0, 100),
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
  // decision: D-831 "The time the answer needs comes first from the announcement at the start of the turn; where that is not enough the answer is shorter, and where that is not enough either, it begins together with that movement."
  const plan = planned([HIT], { leftMs: 5000 });
  assert.deepEqual(times(plan), times(planned([TURN], { leftMs: 5000 })));
  assert.deepEqual(answers(plan), [
    [400, null],
    [500, 100],
  ]);
  assert.deepEqual(
    [399, 400, 800, 1299].map((ms) => at(plan, ms)),
    [threat(0, 99), step(0, 0, 0), step(0, 1, 0), step(0, 1, 499)],
  );
});

test("an answer to a hit is shorter where the threat leaves it too little, and begins with the movement where it could not be told", () => {
  // decision: D-831 "The time the answer needs comes first from the announcement at the start of the turn; where that is not enough the answer is shorter, and where that is not enough either, it begins together with that movement."
  const inTurn = (turn, pace = 1) =>
    planned([turn], { leftMs: 5000, pace, madeAt: "attackStop" });
  const hit = (stepsMs) => ({ ...HIT, stepsMs });
  // 60 of the 100 ms it lacks; then no free time, at the pace 1, 2 and 4, where 300 ms of the kick are
  // left for the answer: 150 and 75 ms of real time at 2 and 4, of which 100 can be told.
  for (const [stepsMs, pace, kick] of [
    [[540, 400], 1, [460, 100]],
    [[600, 400], 2, [400, 100]],
    [[600, 400], 4, [400, null]],
  ])
    assert.deepEqual(
      answers(inTurn(hit(stepsMs), pace)),
      [[stepsMs[0], null], kick],
      `${stepsMs} ${pace}`,
    );
  // A throw of 450 ms whose weapon comes after 350: the 100 ms left are just enough.
  const thrown = (bite) => ({
    ...turnOf([BITE, KICK], [bite, 450]),
    hits: [null, { atMs: 350, answerMs: 400 }],
  });
  assert.deepEqual(answers(inTurn(thrown(550)))[1], [450, 350]);
  assert.deepEqual(answers(inTurn(thrown(551)))[1], [450, null]);
});

test("a shortened turn whose length is no whole number begins with its first step and no flash of the threat", () => {
  const plan = planned([TURN, TURN, TURN, TURN, TURN, TURN, TURN], {
    leftMs: 5000,
    pace: 3,
    madeAt: "attackStop",
    now: 123.456,
  });
  assert.deepEqual(
    plan.turns.slice(1).map(({ begins }) => at(plan, begins)),
    [1, 2, 3, 4, 5, 6].map((turn) => step(turn, 0, 0)),
  );
});

test("at 16× no turn can be told, and the fight is a threat that never starts again", () => {
  const two = planned([TURN, TURN], { leftMs: 312.5, pace: 16 });
  assert.deepEqual(times(two), [
    [18.75, 81.25],
    [81.25, 143.75],
  ]);
  assert.deepEqual(shown(two), [false, false]);
  assert.deepEqual(
    [19.75, 82, 200].map((ms) => at(two, ms)),
    [threat(0, 1), threat(1, 63.25), threat(1, 181.25)],
  );
});

test("the run-in and the turns keep their own length whatever time is left", () => {
  const late = planned([TURN, TURN], { leftMs: 112.5, pace: 4, now: 1000 });
  assert.deepEqual(times(late), [
    [1075, 1325],
    [1325, 1575],
  ]);
  const short = planned([TURN], { leftMs: 50 });
  assert.deepEqual(times(short), [[300, 1300]]);
  assert.deepEqual(at(short, 150), { kind: "runIn", share: 0.5 });
});

test("a turn of 160 ms is shown and one just under it is passed over, whatever its steps", () => {
  // decision: D-831 "A turn too short for a player to tell its actions is passed over and never made up for"
  const stop = (turns, pace) =>
    shown(planned(turns, { leftMs: 5000, pace, madeAt: "attackStop" }));
  const fall = turnOf([BITE, KICK, FALL]);
  const single = turnOf([BITE]);
  assert.deepEqual(stop([TURN, single, fall], 6.25), [true, true, true]);
  assert.deepEqual(stop([TURN, single, fall], 6.3), [false, false, false]);
});

test("where the turns need less than the time left, the last image of the last turn stands", () => {
  // decision: D-831 "After the last turn its last image stands until the outcome of the fight comes."
  const plan = planned([turnOf([BITE, KICK, FALL], [400, 400, 350])], {
    leftMs: 5000,
  });
  assert.deepEqual(at(plan, 1300), step(0, 2, 350));
  assert.deepEqual(at(plan, 5000), step(0, 2, 350));
  assert.deepEqual(stillAt(plan, 5000), step(0, 2, null));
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
  const plan = planned([turnOf([LOST], [500])], {
    leftMs: 5000,
    madeAt: "attackStop",
  });
  assert.deepEqual(at(plan, 999), step(0, 0, 499, 499));
  assert.deepEqual(at(plan, 1100), step(0, 0, 500, 500));
});

test("a lost turn shorter than the movement of the loss plays all of it", () => {
  const plan = planned([turnOf([LOST, KICK])], {
    leftMs: 5000,
    pace: 5,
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
    leftMs: 5000,
    pace: 8,
    madeAt: "attackStop",
  });
  assert.deepEqual(at(plan, 200), threat(1, 200));
});

test("at the stop of a discovery in the attack both sides stand, and the turns follow with no run-in", () => {
  const plan = planned([TURN, TURN], {
    leftMs: 5000,
    now: 700,
    madeAt: "attackStop",
  });
  assert.deepEqual(times(plan), [
    [700, 1700],
    [1700, 2700],
  ]);
  assert.deepEqual(at(plan, 700), STANDS);
  assert.deepEqual(at(plan, 701), threat(0, 1));
});

test("a fight met in its middle enters the turn that matches the part passed, with the creature standing", () => {
  // decision: D-830 "After a load in a fight, or a return to the screen of the map run, it enters the turn that answers to the part of the fight that has passed."
  const turns = [TURN, TURN];
  // 3 of the 5 seconds have passed: the turn 1.2 of two, so 200 ms of the second one.
  const middle = planned(turns, {
    leftMs: 2000,
    now: 100,
    madeAt: "fightUnderWay",
  });
  assert.deepEqual(times(middle), [
    [-1100, -100],
    [-100, 900],
  ]);
  assert.deepEqual(at(middle, 100), step(1, 0, 0));

  const beginning = planned(turns, {
    leftMs: 1250,
    pace: 4,
    madeAt: "fightUnderWay",
  });
  assert.deepEqual(times(beginning), [
    [0, 250],
    [250, 500],
  ]);
  assert.deepEqual(at(beginning, 0), STANDS);
  const half = planned(turns, {
    leftMs: 625,
    pace: 4,
    madeAt: "fightUnderWay",
  });
  assert.deepEqual(times(half), [
    [-250, 0],
    [0, 250],
  ]);
});

test("of a longer fight met in its middle the last five minutes alone count", () => {
  const plan = planFight(
    { turns: [TURN], leftMs: 1000, minutes: 60, pace: 1 },
    0,
    "fightUnderWay",
  );
  assert.deepEqual(times(plan), [[-800, 200]]);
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
    leftMs: 5000,
  });
  assert.deepEqual(
    [100, 301, 633, 634, 966, 967, 5000].map((ms) => stillAt(plan, ms)),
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
  const passed = planned([TURN, TURN], {
    leftMs: 200,
    pace: 8,
    madeAt: "attackStop",
  });
  assert.deepEqual(stillAt(passed, 150), threat(1, null));
});

test("a fight needs 1000 ms for each turn still to be shown, the run-in with them, divided by the pace", () => {
  // decision: D-830 "The clock on the screen slows where the turns need more time than the minutes of the fight give, and goes at its ordinary pace where they need less."
  assert.equal(needMs(ATTACK_SHOWN, 4, 1), 4300);
  assert.equal(needMs(ATTACK_SHOWN, 4, 4), 1075);
  assert.equal(needMs({ turn: 1, share: 0.25 }, 4, 1), 2750);
  assert.equal(needMs({ turn: 3, share: 1 }, 4, 1), 0);
  assert.equal(clockRate(2000, 4000), 0.5);
  assert.equal(clockRate(5000, 4300), 1);
  assert.equal(clockRate(0, 0), 1);
});

test("the turn shown goes on with the time of a reading, at the pace of that reading, to the end of the last one", () => {
  // decision: D-831 "A change of the pace takes back no turn and plays none twice"
  const on = (shown, elapsedMs, { pace = 1, turns = 4, changed = null } = {}) =>
    turnAdvanced(shown, { elapsedMs, pace, turns, changed });
  assert.deepEqual(on(ATTACK_SHOWN, 800), { turn: 0, share: 0.5 });
  assert.deepEqual(on({ turn: 0, share: 0 }, 1250), { turn: 1, share: 0.25 });
  assert.deepEqual(on({ turn: 1, share: 0.25 }, 125, { pace: 4 }), {
    turn: 1,
    share: 0.75,
  });
  assert.deepEqual(on({ turn: 3, share: 0.5 }, 2000), { turn: 3, share: 1 });
});

test("after a change of the program the turn shown goes back to the first changed one whose time has begun", () => {
  // decision: D-830 "When time goes on after a change of the program in a fight, the scene goes back to the first turn that changed and shows the rest from it, or goes on without going back where that turn's time has not yet begun"
  const changed = (shown, turn, turns = 4) =>
    turnAdvanced(shown, { elapsedMs: 0, pace: 1, turns, changed: turn });
  const shown = { turn: 2, share: 0.5 };
  assert.deepEqual(changed(shown, 1), { turn: 1, share: 0 });
  assert.deepEqual(changed(shown, 2), { turn: 2, share: 0 });
  assert.deepEqual(changed(shown, 3), shown);
  // Turns added once the last one had ended begin from their start.
  assert.deepEqual(
    turnAdvanced(
      { turn: 3, share: 1 },
      { elapsedMs: 200, pace: 1, turns: 6, changed: 4 },
    ),
    { turn: 4, share: 0 },
  );
});

test("a fight entered after a load stands at the turn that matches the part of it that has passed", () => {
  // decision: D-830 "After a load in a fight, or a return to the screen of the map run, it enters the turn that answers to the part of the fight that has passed."
  assert.deepEqual(turnEntered(0.5, 10), { turn: 5, share: 0 });
  assert.deepEqual(turnEntered(0.625, 4), { turn: 2, share: 0.5 });
  assert.deepEqual(turnEntered(1, 4), { turn: 3, share: 1 });
  assert.deepEqual(turnEntered(-2, 4), { turn: 0, share: 0 });
});
