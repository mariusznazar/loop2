// One map run at three moments, before an attack, in its minutes and after it, with a program that holds
// every kind of row the heights are measured on: a rule with the longest reason of the game, the
// actions of the data with the longest words, and two uses of a function, one of which acts. The map, the
// things and the minutes are read from the data and the run, so new content joins what is measured (D-691).
import { itemTargets } from "../../dist/browser/sim/action-targets.js";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { HINTS } from "../../dist/browser/sim/data/hints.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  advanceMinutes,
  send,
  setPaused,
} from "../../dist/browser/sim/game.js";
import { innerRuleOf } from "../../dist/browser/sim/program-functions.js";
import { nowAndNext } from "../../dist/browser/sim/run-readouts.js";
import { MOST_WALK_THINGS } from "../../dist/browser/sim/walk-things.js";
import {
  addGroup,
  addRule,
  offeredItems,
  offeredResources,
  withActionKind,
} from "../../dist/browser/view/program-editor.js";
import { actionSentence } from "../../dist/browser/view/rule-sentence.js";
import { attackedRun } from "../sim/attack-fixture.mjs";
import {
  CONTRADICTORY,
  ready,
  REAL_MS,
  SENT,
  WANDER,
} from "../sim/fault-marks-fixture.mjs";
import { ALWAYS, EXPLORE, functionOf, rule } from "../sim/function-fixture.mjs";
import { newKnowingGame } from "../sim/understanding-fixture.mjs";

const group = (id, name, rules) => ({ id, name, condition: ALWAYS, rules });
const EMPTY = { groups: [], tripPlan: { take: [], bring: [] } };

const knowing = newKnowingGame();
const resources = offeredResources(knowing);
const longestFirst = (ids) =>
  ids.toSorted((a, b) => ITEMS[b].name.length - ITEMS[a].name.length);

/** The action of `kind` as the editor makes it, with the longest name among the things it takes. */
function longestAction(kind) {
  const empty = addGroup({ ...EMPTY, nextGroupId: 1, nextRuleId: 1 });
  const { id } = empty.groups[0];
  const program = addRule(empty, id);
  // The edit gives null where the new rule holds that kind already.
  const { action } = (
    withActionKind(program, id, 0, kind, resources, offeredItems(knowing)) ??
    program
  ).groups[0].rules[0];
  return "item" in action
    ? { ...action, item: longestFirst(itemTargets(kind))[0] }
    : action;
}

const kinds = Object.keys(ACTIONS);
/** What a character fights with: a blow of its own, one with a weapon and a dodge. */
const ofFight = kinds.filter((kind) => {
  const { strikes, damage, avoids } = ACTIONS[kind].combat ?? {};
  return strikes || damage || avoids;
});
const wordsOf = (kind) => actionSentence(longestAction(kind)).length;
/** The eight work actions with the longest words; a program of all of them takes the simulation over a minute. */
const ofWork = kinds
  .filter((kind) => ACTIONS[kind].combat === undefined)
  .toSorted((a, b) => wordsOf(b) - wordsOf(a))
  .slice(0, 8);

/** As many things as a walk takes, those with the longest names, for the longest reason of the game. */
const [resource, ...others] = longestFirst(resources).slice(
  0,
  MOST_WALK_THINGS,
);
const walk = {
  kind: "walkTo",
  resource,
  besides: others.map((each) => ({ resource: each })),
};

const mapId = Object.keys(MAPS).find((id) => MAPS[id].attackers?.length > 0);
const common = MAPS[mapId].resources.toSorted(
  (a, b) => b.density - a.density,
)[0].id;

export const PLAIN_WALK = 1;
export const ACTING_USE = 2;
const IDLE_USE = 3;
const FIRST_ACTION = 4;

const rulesFrom = (first, some) =>
  some.map((kind, index) => rule(first + index, ALWAYS, longestAction(kind)));

const PROGRAM = {
  ...EMPTY,
  groups: [
    group(1, "Walka", rulesFrom(FIRST_ACTION, ofFight)),
    group(2, "Praca", [
      rule(PLAIN_WALK, ALWAYS, walk),
      rule(ACTING_USE, ALWAYS, { use: 1 }),
      rule(IDLE_USE, { kind: "satietyBelow", value: 1 }, { use: 1 }),
      ...rulesFrom(FIRST_ACTION + ofFight.length, ofWork),
    ]),
  ],
  nextGroupId: 3,
  nextRuleId: FIRST_ACTION + ofFight.length + ofWork.length,
};

const WORK = functionOf(1, "Zapasy", [
  rule(1, ALWAYS, walk),
  rule(2, ALWAYS, { kind: "gather", resource: common }),
  rule(3, ALWAYS, EXPLORE),
]);

/** `state` stopped, with every hint already shown, so no layer of the tutorial covers the rows. */
const still = (state) =>
  setPaused(
    { ...state, hints: { shown: Object.keys(HINTS), restored: false } },
    true,
  ).state;

/** The rules of the acting use that act now and next while no fight goes on; none in a fight. */
function acting(state) {
  if (state.run.activeCombat !== null) return [];
  const { now, next } = nowAndNext(state);
  const rules = [now, next].map(({ ruleId = null }) => ruleId);
  return rules.every(
    (id) => id !== null && innerRuleOf(id)?.user === ACTING_USE,
  )
    ? rules
    : [];
}

/** The first minute from `state` on that `fits`; the run is to reach one within its first day. */
function firstMinute(state, fits) {
  let at = state;
  for (let minute = 0; minute < 24 * 60 && at.run.death === null; minute += 1) {
    if (fits(at)) return at;
    at = advanceMinutes(at, 1).state;
  }
  throw new Error("the run reaches no such minute");
}

function moments() {
  const start = attackedRun(PROGRAM, { mapId, functions: [WORK] });
  const before = firstMinute(start, (state) => {
    const [now, next] = acting(state);
    return now !== next;
  });
  const fight = firstMinute(before, (state) => state.run.activeCombat !== null);
  const after = firstMinute(fight, (state) => {
    const [now, next] = acting(state);
    return now !== undefined && now === next;
  });
  return { before: still(before), fight: still(fight), after: still(after) };
}

/** The three moments by name; before the fight two rules of the function act, after it one alone. */
export const MOMENTS = moments();

export const UNMARKED = 1;
export const MARKED_FIGHT = 2;
export const MARKED_USE = 3;

/** A run with a fault on a rule of a fight and on a rule of a function (D-305). */
function markedRun() {
  const avoids = ofFight.find((kind) => ACTIONS[kind].combat.avoids);
  const program = {
    ...PROGRAM,
    groups: [
      group(1, "Walka", [
        rule(UNMARKED, ALWAYS, longestAction(ofFight[0])),
        rule(MARKED_FIGHT, CONTRADICTORY, longestAction(avoids)),
      ]),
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
