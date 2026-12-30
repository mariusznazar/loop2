// The plan of a fight made anew from the one before it (D-830, D-831), and the limit of its flashes
// (D-317). Every step here is 400 ms long where the case does not say otherwise, a turn lasts 1000 ms at
// 1×, a fight stands at the stop of its attack where the case does
// not say otherwise, so it has no run-in, and every time is written out by hand.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  fightAt,
  flashesShown,
  planFight,
  planFightAnew,
} from "../../dist/browser/view/scene-fight-plan.js";
import { turnLooks } from "../../dist/browser/view/scene-turn-looks.js";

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

const turnOf = (steps, more = {}) => ({
  look: { steps, outcome: null },
  stepsMs: steps.map(() => 400),
  ...more,
});
const KICKED = turnOf([BITE, acts("kick", "hurt")]);
/** The same with steps of 200 ms, so that a threat stands before them also in a turn of 500 ms. */
const BRIEF = { ...KICKED, stepsMs: [200, 200] };
const DODGED = turnOf([BITE, acts("dodge", "stands")]);
const LOST_TURN = turnOf([LOST, acts("kick", "hurt")]);
/** A spell alone, which flashes 300 ms after its start. */
const SPELL = turnOf([acts("spark", "hurt")], { flashesAtMs: [300] });

const planned = (turns, leftMs, { pace = 1, now = 0, flashed } = {}) =>
  planFight({ turns, leftMs, minutes: 5, pace }, now, "attackStop", flashed);

const times = (plan) => plan.turns.map(({ begins, ends }) => [begins, ends]);
const shown = (plan) => plan.turns.map((turn) => turn.shown);
const instants = (plan, ...times) =>
  times.map((ms) => fightAt(plan, ms, false));
const stills = (plan, ...times) => times.map((ms) => fightAt(plan, ms, true));
const flashes = (plan) =>
  plan.turns.flatMap(({ steps }) => steps.map(({ flashFrom }) => flashFrom));

const threat = (turn, ms) => ({ kind: "threat", turn, ms });
const step = (turn, index, ms, losingMs = null) => ({
  kind: "step",
  turn,
  step: index,
  ms,
  losingMs,
});
const wait = (turn, ms, losingMs) => ({ kind: "wait", turn, ms, losingMs });

test("a pace changed in the threat changes only the time before the blows of that turn", () => {
  const turns = [BRIEF, BRIEF];
  const faster = planFightAnew(
    planned(turns, 4000),
    { turns, leftMs: 1900, pace: 2 },
    100,
  );
  assert.deepEqual(times(faster), [
    [0, 550],
    [550, 1050],
  ]);
  assert.deepEqual(instants(faster, 100, 149, 150, 350, 550), [
    threat(0, 100),
    threat(0, 149),
    step(0, 0, 0),
    step(0, 1, 0),
    threat(1, 0),
  ]);

  const slower = planFightAnew(
    planned(turns, 2000, { pace: 2 }),
    { turns, leftMs: 3800, pace: 1 },
    100,
  );
  assert.deepEqual(times(slower), [
    [0, 900],
    [900, 1900],
  ]);
  assert.deepEqual(instants(slower, 499, 500, 899), [
    threat(0, 499),
    step(0, 0, 0),
    step(0, 1, 199),
  ]);
});

test("a change of the pace gives the answer to a hit its time anew before the blows, and takes it as it is once they have begun", () => {
  // decision: D-831 "The time the answer needs comes first from the announcement at the start of the turn; where that is not enough the answer is shorter, and where that is not enough either, it begins together with that movement."
  const turns = [{ ...KICKED, hits: [null, { atMs: 100, answerMs: 400 }] }];
  // The threat of 100 ms, the bite to 500 and the kick, 100 ms longer for the answer, to 1000.
  const before = planned(turns, 1000);
  const kickAt = (leftMs, now) => {
    const plan = planFightAnew(before, { turns, leftMs, pace: 2 }, now);
    const { lengthMs, answersFromMs } = plan.turns[0].steps[1];
    return [plan, lengthMs, answersFromMs];
  };
  const [, ...anew] = kickAt(475, 50);
  assert.deepEqual(anew, [400, 100]);
  const [goingOn, ...kept] = kickAt(150, 700);
  assert.deepEqual(kept, [500, 100]);
  assert.deepEqual(instants(goingOn, 700, 775), [
    step(0, 1, 200),
    step(0, 1, 350),
  ]);
});

test("a blow under way when the pace grows goes on from where it is and ends with its turn", () => {
  const turns = [KICKED, KICKED];
  const plan = planFightAnew(
    planned(turns, 4000),
    { turns, leftMs: 1300, pace: 2 },
    400,
  );
  assert.deepEqual(times(plan), [
    [0, 700],
    [700, 1200],
  ]);
  assert.deepEqual(instants(plan, 400, 450, 500, 600, 700, 825), [
    step(0, 0, 200),
    step(0, 0, 300),
    step(0, 1, 0),
    step(0, 1, 200),
    step(1, 0, 0),
    step(1, 0, 200),
  ]);
});

test("a blow under way when the pace falls ends at its own length, and the threat after it runs into the next turn", () => {
  const turns = [KICKED, KICKED];
  const plan = planFightAnew(
    planned(turns, 2000, { pace: 2 }),
    { turns, leftMs: 3200, pace: 1 },
    125,
  );
  assert.deepEqual(times(plan), [
    [0, 875],
    [875, 1875],
  ]);
  assert.deepEqual(
    instants(plan, 125, 324, 325, 724, 725, 874, 875, 1074, 1075),
    [
      step(0, 0, 200),
      step(0, 0, 399),
      step(0, 1, 0),
      step(0, 1, 399),
      threat(0, 0),
      threat(0, 149),
      threat(1, 150),
      threat(1, 349),
      step(1, 0, 0),
    ],
  );
});

test("blows shortened by a fast pace go on at their own length once it falls", () => {
  // At 4× the turn has 250 ms for 800 ms of blows.
  const turns = [KICKED, KICKED];
  const plan = planFightAnew(
    planned(turns, 800, { pace: 4 }),
    { turns, leftMs: 2800, pace: 1 },
    62.5,
  );
  assert.deepEqual(instants(plan, 62.5, 262.5, 661.5, 662.5), [
    step(0, 0, 200),
    step(0, 1, 0),
    step(0, 1, 399),
    threat(0, 0),
  ]);
});

test("in the last turn the last image stands from the end of its blows to the result", () => {
  const turns = [KICKED];
  const plan = planFightAnew(
    planned(turns, 1000, { pace: 2 }),
    { turns, leftMs: 1200, pace: 1 },
    125,
  );
  assert.deepEqual(times(plan), [[0, 875]]);
  assert.deepEqual(instants(plan, 724, 725, 800, 1700), [
    step(0, 1, 399),
    step(0, 1, 400),
    step(0, 1, 400),
    step(0, 1, 400),
  ]);
});

test("a creature goes on losing its turn after the blows a slower pace left time behind", () => {
  const first = [LOST_TURN, KICKED];
  const plan = planFightAnew(
    planned(first, 2000, { pace: 2 }),
    { turns: first, leftMs: 3200, pace: 1 },
    125,
  );
  assert.deepEqual(instants(plan, 150, 725, 775, 874, 875), [
    step(0, 0, 225, 150),
    wait(0, 0, 325),
    wait(0, 50, 375),
    wait(0, 149, 74),
    threat(1, 0),
  ]);

  const only = [LOST_TURN];
  const last = planFightAnew(
    planned(only, 1000, { pace: 2 }),
    { turns: only, leftMs: 1200, pace: 1 },
    125,
  );
  assert.deepEqual(instants(last, 725, 1500), [
    step(0, 1, 400, 325),
    step(0, 1, 400, 325),
  ]);
});

test("a creature that begins to lose its turn at the spell begins it at the spell after a change of the pace too", () => {
  const spell = turnOf([acts("gale", "stands"), LOST], { stepsMs: [200, 200] });
  const turns = [spell, KICKED];
  const plan = planFightAnew(
    planned(turns, 4000),
    { turns, leftMs: 1900, pace: 2 },
    100,
  );
  assert.deepEqual(instants(plan, 149, 150, 250), [
    wait(0, 149, null),
    step(0, 0, 0, 0),
    step(0, 0, 100, 100),
  ]);
});

test("a creature whose turn a blow takes begins to lose it once the blow is over, after a change of the pace too", () => {
  const blow = {
    ...acts("strike", "hurt"),
    power: { signsBefore: [], takesTurn: true },
  };
  const turns = [turnOf([blow, LOST], { stepsMs: [200, 200] }), KICKED];
  const plan = planFightAnew(
    planned(turns, 4000),
    { turns, leftMs: 1900, pace: 2 },
    100,
  );
  assert.deepEqual(instants(plan, 149, 150, 250, 350, 450), [
    wait(0, 149, null),
    step(0, 0, 0),
    step(0, 0, 100),
    step(0, 1, 0, 0),
    step(0, 1, 100, 100),
  ]);
});

test("a pace that leaves the turns too little time passes them over, and the threat under way goes on", () => {
  const turns = [KICKED, KICKED, KICKED, KICKED];
  const plan = planFightAnew(
    planned(turns, 4000),
    { turns, leftMs: 243.75, pace: 16 },
    100,
  );
  assert.deepEqual(shown(plan), [false, false, false, false]);
  assert.deepEqual(instants(plan, 150, 200, 343, 400), [
    threat(0, 150),
    threat(1, 200),
    threat(3, 343),
    threat(3, 400),
  ]);
});

test("a blow under way ends also where its turn would now be too short to show", () => {
  const turns = [KICKED, KICKED, KICKED, KICKED];
  const plan = planFightAnew(
    planned(turns, 4000),
    { turns, leftMs: 218.75, pace: 16 },
    500,
  );
  // 300 ms of the bite have passed, and the rest of the turn has 31.25 ms for its 500.
  assert.deepEqual(shown(plan), [true, false, false, false]);
  assert.deepEqual(instants(plan, 500, 506.25, 518.75, 531.25), [
    step(0, 0, 300),
    step(0, 1, 0),
    step(0, 1, 200),
    threat(1, 0),
  ]);
});

test("a slower pace shows the turns not begun, and the turn passed over that is under way stays a threat", () => {
  // decision: D-831 "A turn too short for a player to tell its actions is passed over and never made up for"
  const turns = [KICKED, KICKED, KICKED, KICKED];
  const fast = planned(turns, 400, { pace: 16 });
  const plan = planFightAnew(fast, { turns, leftMs: 4000, pace: 1 }, 100);
  assert.deepEqual(shown(plan), [false, false, true, true]);
  assert.deepEqual(times(plan).slice(1), [
    [62.5, 500],
    [500, 1500],
    [1500, 2500],
  ]);
  assert.deepEqual(instants(plan, 400, 600, 700, 1550), [
    threat(1, 400),
    threat(2, 600),
    step(2, 0, 0),
    threat(3, 50),
  ]);

  const atTheStop = planFightAnew(fast, { turns, leftMs: 6400, pace: 1 }, 0);
  assert.deepEqual(shown(atTheStop), [true, true, true, true]);
});

test("a pace changed in the run-in shortens what is left of it from where the creature is", () => {
  const turns = [KICKED];
  const plan = planFightAnew(
    planFight({ turns, leftMs: 5000, minutes: 5, pace: 1 }, 0, "attack"),
    { turns, leftMs: 1212.5, pace: 4 },
    150,
  );
  assert.deepEqual(times(plan), [[187.5, 437.5]]);
  assert.deepEqual(instants(plan, 150, 168.75), [
    { kind: "runIn", share: 0.5 },
    { kind: "runIn", share: 0.75 },
  ]);
});

test("a pace changed again and again plays each blow once and to its end", () => {
  // decision: D-831 "A change of the pace takes back no turn and plays none twice: a movement that has begun ends at the new pace, no slower than its own length, and only the free time before the movements still to come changes."
  const turns = [KICKED, KICKED];
  let plan = planned(turns, 4000);
  plan = planFightAnew(plan, { turns, leftMs: 1300, pace: 2 }, 400);
  // 100 ms at 2× took the bite from 200 to its end.
  plan = planFightAnew(plan, { turns, leftMs: 2400, pace: 1 }, 500);
  assert.deepEqual(instants(plan, 500, 700, 899, 900, 1000), [
    step(0, 1, 0),
    step(0, 1, 200),
    step(0, 1, 399),
    threat(1, 0),
    threat(1, 100),
  ]);
});

test("under reduced motion a new pace moves the pictures still to come and takes none back", () => {
  const turns = [KICKED, KICKED];
  const plan = planFightAnew(
    planned(turns, 4000),
    { turns, leftMs: 212.5, pace: 16 },
    100,
  );
  // The first turn has 56.25 ms left: too little for its blows in motion, which had not begun.
  assert.deepEqual(stills(plan, 100, 124, 125, 156, 157), [
    step(0, 0, null),
    step(0, 0, null),
    step(0, 1, null),
    step(0, 1, null),
    threat(1, null),
  ]);
});

test("a change of the program that changes a turn already shown goes back to it and shows the rest at full length", () => {
  // decision: D-830 "When time goes on after a change of the program in a fight, the scene goes back to the first turn that changed and shows the rest from it, or goes on without going back where that turn's time has not yet begun, and it shows the turns still to come at their full length."
  const plan = planFightAnew(
    planned([KICKED, KICKED, KICKED, KICKED], 4000),
    { turns: [KICKED, DODGED, KICKED, KICKED], leftMs: 1500, pace: 1 },
    2500,
  );
  assert.deepEqual(times(plan), [
    [0, 1000],
    [2500, 3500],
    [3500, 4500],
    [4500, 5500],
  ]);
  assert.deepEqual(plan.turns[1].look, DODGED.look);
  assert.deepEqual(instants(plan, 2500, 2700, 2900, 3100), [
    threat(1, 0),
    step(1, 0, 0),
    step(1, 0, 200),
    step(1, 1, 0),
  ]);
});

test("a change of the program that changes a turn passed over goes back to it too", () => {
  const plan = planFightAnew(
    planned([KICKED, KICKED, KICKED, KICKED, KICKED], 500, { pace: 16 }),
    { turns: [KICKED, DODGED], leftMs: 280, pace: 16 },
    220,
  );
  assert.deepEqual(shown(plan), [false, false]);
  assert.deepEqual(times(plan)[1], [220, 282.5]);
  assert.deepEqual(instants(plan, 230), [threat(1, 230)]);
});

test("a change of the program that changes the turn under way starts that turn anew", () => {
  const plan = planFightAnew(
    planned([KICKED, KICKED, KICKED, KICKED], 4000),
    { turns: [KICKED, DODGED, KICKED, KICKED], leftMs: 2400, pace: 1 },
    1600,
  );
  assert.deepEqual(times(plan).slice(1), [
    [1600, 2600],
    [2600, 3600],
    [3600, 4600],
  ]);
  assert.deepEqual(instants(plan, 1600, 1800), [threat(1, 0), step(1, 0, 0)]);
});

test("a change of the program that changes a later turn lets the one under way end and lays the rest after it", () => {
  const before = planned([KICKED, KICKED, KICKED, KICKED], 4000);
  const turns = [KICKED, KICKED, KICKED, DODGED, KICKED, KICKED];
  const plan = planFightAnew(before, { turns, leftMs: 2500, pace: 1 }, 1500);
  assert.deepEqual(times(plan), [
    [0, 1000],
    [1000, 2000],
    [2000, 3000],
    [3000, 4000],
    [4000, 5000],
    [5000, 6000],
  ]);
  assert.deepEqual(instants(plan, 1500, 1999), instants(before, 1500, 1999));
});

test("a change of the pace and of a later turn at once ends the blow under way at the new pace", () => {
  const plan = planFightAnew(
    planned([KICKED, KICKED, KICKED, KICKED], 4000),
    { turns: [KICKED, KICKED, KICKED, DODGED], leftMs: 1250, pace: 2 },
    1400,
  );
  assert.deepEqual(times(plan).slice(1), [
    [1000, 1700],
    [1700, 2200],
    [2200, 2700],
  ]);
  assert.deepEqual(instants(plan, 1400, 1500), [
    step(1, 0, 200),
    step(1, 1, 0),
  ]);
});

/** The turns of a fight of three bites answered by a kick, the rule and the damage of the second given. */
const recorded = (ruleId, damage) =>
  turnLooks({
    exchanges: [3, damage, 3].map((taken, index) => ({
      creatureAction: { kind: "strike", damage: 7, characterHealth: 50 },
      characterAction: {
        ruleId: index === 1 ? ruleId : 1,
        action: { kind: "kick" },
        refill: false,
        damage: taken,
        creatureHealth: 20,
        characterHealth: 50,
        broke: false,
      },
    })),
    characterFirst: false,
    outcome: "creatureDeparted",
  }).map((look) => ({ look, stepsMs: [400, 400] }));

test("a program that gives another rule number or another damage alone leaves the plan as it is", () => {
  // decision: D-831 "A turn counts as changed by a change of the program (D-830) where what the scene shows of it has changed, and not where only the number of a rule or an amount of health has."
  const before = planned(recorded(1, 3), 3000);
  const read = { turns: recorded(4, 9), leftMs: 1500, pace: 1 };
  assert.equal(planFightAnew(before, read, 1500), before);
});

test("a map now solved first cuts the blows to the threat, and all turns are new once it is not", () => {
  // decision: D-831 "Where no blow falls because the map is solved before the fight is resolved, both sides threaten each other until then."
  const turns = [KICKED, KICKED];
  const before = planned(turns, 4000);
  const solved = planFightAnew(
    before,
    { turns: [], leftMs: 2600, pace: 1 },
    1400,
  );
  assert.deepEqual(instants(solved, 1400, 1700, 4100), [
    threat(null, 0),
    threat(null, 300),
    threat(null, 2700),
  ]);

  const faster = planFightAnew(
    solved,
    { turns: [], leftMs: 1200, pace: 2 },
    1600,
  );
  assert.deepEqual(instants(faster, 1600, 1800), [
    threat(null, 200),
    threat(null, 400),
  ]);

  const back = planFightAnew(solved, { turns, leftMs: 2000, pace: 1 }, 2000);
  assert.deepEqual(times(back), [
    [2000, 3000],
    [3000, 4000],
  ]);
  assert.deepEqual(instants(back, 2100, 2200, 3100), [
    threat(0, 700),
    step(0, 0, 0),
    threat(1, 100),
  ]);
});

test("a map solved first during the threat goes on with that threat", () => {
  const plan = planFightAnew(
    planned([KICKED, KICKED], 4000),
    { turns: [], leftMs: 3400, pace: 1 },
    100,
  );
  assert.deepEqual(instants(plan, 700), [threat(null, 700)]);
});

/** Turns of a spell alone. */
const spells = (count) => Array.from({ length: count }, () => SPELL);

test("of fifteen spells the plan keeps the flashes that at most three begin in any second, and plays every spell", () => {
  // decision: D-317 "The blows and spells of a fight flash at most three times in a second"
  // At 4× a turn takes 250 ms, so the flashes would begin 250 ms apart from 187.5 on.
  const plan = planned(spells(15), 4500, { pace: 4 });
  assert.deepEqual(flashes(plan), [
    187.5,
    437.5,
    687.5,
    null,
    null,
    1437.5,
    1687.5,
    1937.5,
    null,
    null,
    2687.5,
    2937.5,
    3187.5,
    null,
    null,
  ]);
  assert.deepEqual(instants(plan, 875), [step(3, 0, 200)]);
});

test("a flash that begins exactly a second after the third before it is left out", () => {
  // The fifth flash would begin at 1187.5, a second after the first.
  const plan = planned(spells(6), 1500, { pace: 4 });
  assert.deepEqual(flashes(plan), [187.5, 437.5, 687.5, null, null, 1437.5]);
});

test("the flashes of the fight before count against those of the next one", () => {
  const first = planned(spells(15), 4500, { pace: 4 });
  const flashed = flashesShown(first, 3500);
  assert.deepEqual(flashed, [2687.5, 2937.5, 3187.5]);
  const second = planned(spells(3), 900, { pace: 4, now: 3500, flashed });
  assert.deepEqual(flashes(second), [null, 3937.5, 4187.5]);
});

test("the flashes shown before a change of the program count, and those it takes away do not", () => {
  const plan = planFightAnew(
    planned(spells(15), 4500, { pace: 4 }),
    {
      turns: [KICKED, SPELL, SPELL, SPELL, SPELL],
      leftMs: 1500,
      pace: 4,
    },
    500,
  );
  // Of the plan before 187.5 and 437.5 were shown.
  assert.deepEqual(flashes(plan).slice(2), [937.5, null, 1437.5, 1687.5]);
  assert.deepEqual(flashesShown(plan, 1150), [187.5, 437.5, 937.5]);
});

test("a flash shown stands through a change of the pace and one still to come moves with its spell", () => {
  const turns = [SPELL];
  const slow = planned(turns, 1000);
  const after = (now, leftMs) =>
    flashes(planFightAnew(slow, { turns, leftMs, pace: 2 }, now));
  // The spell begins at 600 and flashes at 900.
  assert.deepEqual(after(700, 150), [800]);
  assert.deepEqual(after(940, 30), [900]);
});

test("a turn passed over and a spell that is half over when its plan is made have no flash", () => {
  assert.deepEqual(flashes(planned(spells(2), 200, { pace: 8 })), [null, null]);
  const met = planFight(
    { turns: spells(2), leftMs: 2625, minutes: 5, pace: 1 },
    0,
    "fightUnderWay",
  );
  // The first turn ends at 50 and its spell would have flashed at -50.
  assert.deepEqual(flashes(met), [null, 950]);
});
