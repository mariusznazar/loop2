// One map run at three moments, before an attack, in its minutes and after it, with a program that holds
// every kind of row the heights are measured on: a rule with the longest reason of the game, rules of both
// turns of a fight, and two uses of a function, one of which acts. The first attack of the run is the one
// `attackedRun` sets up; the moment before the second one stands as the one before an attack.
import { HINTS } from "../../dist/browser/sim/data/hints.js";
import {
  advanceMinutes,
  send,
  setPaused,
} from "../../dist/browser/sim/game.js";
import { attackedRun } from "../sim/attack-fixture.mjs";
import {
  CONTRADICTORY,
  ready,
  REAL_MS,
  SENT,
  WANDER,
} from "../sim/fault-marks-fixture.mjs";
import { ALWAYS, EXPLORE, functionOf, rule } from "../sim/function-fixture.mjs";

const group = (id, name, rules) => ({ id, name, condition: ALWAYS, rules });

const strike = { kind: "strike", item: "stick" };
/** Three things with the longest names among those the map holds none of in reach. */
const walk = {
  kind: "walkTo",
  resource: "berry",
  besides: [{ resource: "fiber" }, { resource: "stone" }],
};

export const PLAIN_WALK = 4;
export const ACTING_USE = 5;

const PROGRAM = {
  tripPlan: { take: [], bring: [] },
  groups: [
    group(1, "Walka", [
      rule(1, { kind: "opponentHealthBelow", value: 100 }, strike),
      rule(2, ALWAYS, { kind: "dodge" }),
      rule(3, ALWAYS, { kind: "kick" }),
    ]),
    group(2, "Praca", [
      rule(PLAIN_WALK, ALWAYS, walk),
      rule(ACTING_USE, { kind: "satietyBelow", value: 100 }, { use: 1 }),
      rule(6, { kind: "satietyBelow", value: 1 }, { use: 1 }),
      rule(7, ALWAYS, { kind: "wander" }),
    ]),
  ],
  nextGroupId: 3,
  nextRuleId: 8,
};

const WORK = functionOf(1, "Zapasy", [
  rule(1, ALWAYS, walk),
  rule(2, ALWAYS, { kind: "gather", resource: "stick" }),
  rule(3, ALWAYS, EXPLORE),
]);

/** `state` stopped, with every hint already shown, so no layer of the tutorial covers the rows. */
const still = (state) =>
  setPaused(
    { ...state, hints: { shown: Object.keys(HINTS), restored: false } },
    true,
  ).state;

const moment = (minutes) =>
  still(
    advanceMinutes(attackedRun(PROGRAM, { functions: [WORK] }), minutes).state,
  );

/** The three moments by name; before the fight two rules of the function act, after it one alone. */
export const MOMENTS = {
  before: moment(9),
  fight: moment(79),
  after: moment(86),
};

export const MARKED_FIGHT = 2;
export const MARKED_USE = 3;

/** A run with a fault on a rule of a fight and on a rule of a function (D-305). */
function markedRun() {
  const fight = [
    rule(1, ALWAYS, { kind: "kick" }),
    rule(MARKED_FIGHT, CONTRADICTORY, { kind: "dodge" }),
  ];
  const program = {
    ...PROGRAM,
    groups: [
      group(1, "Walka", fight),
      group(2, "Praca", [rule(MARKED_USE, ALWAYS, { use: 1 })]),
    ],
    nextRuleId: 4,
  };
  const held = functionOf(1, "Zapasy", [
    rule(1, ALWAYS, WANDER),
    rule(2, ALWAYS, EXPLORE),
  ]);
  const team = { ...ready(program), functions: [held], nextFunctionId: 2 };
  return still(advanceMinutes(send(team, SENT, REAL_MS).state, 60).state);
}

export const MARKED = markedRun();
