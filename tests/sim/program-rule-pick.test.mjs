// Invariant program-rule-pick: In each free game minute of a map run and immediately before the
// character's action in each combat turn, the character starts to carry out the first program rule
// whose condition and action, with the target of each, lie in the character's repertoire, whose
// condition holds and whose action the character can carry out then, taking rule groups in order
// and the program rules within each in order, passing over a group whose condition or its target
// lies outside the character's repertoire, whose condition does not hold or which holds no such
// program rule, carries out no program rule where no group offers one, and leaves every program
// rule and group it passes over in the program.
//
// The simulation is driven through its public functions of the built game: `newGame`,
// `createCharacter`, `setProgram`, `send` and `advanceMinutes` one game minute at a time. After
// every input the check records the JSON of the map run and of the program the map run carries out:
// the copy of the map run (`heldProgram` of `program-fixture.mjs`, D-164), taken from the player's
// list by the send. The new game of each sent character is one whose Understanding holds
// everything the built data modules list, as `newKnowingGame` of `understanding-fixture.mjs` gives
// it, so that the rules of the program stay what the check drives; the scenario of a rule outside
// the repertoire takes from that Understanding the actions it names.
//
// Reading of the sentence:
// - a free game minute: the minute at which the activity before it ends, and minute 0 of the map
//   run; at it the map run's `current` activity starts at that minute;
// - starts to carry out a program rule: `current.activity` is `{kind: 'rule', ruleId, action}`
//   with that rule's stable identity and copied action, starting at that minute; carries out no
//   program rule: it is `{kind: 'wait'}`;
// - a condition holds: `always` always holds; "fewer than 0 sticks here" never holds;
// - the character can carry out: exploring only on a tile not revealed (exploring-reveal); going
//   to a resource only where some revealed tile holds some of it and the character does not stand
//   on one that does (walk-feasibility); wandering on any tile of the 4 x 4 map Las, every one of
//   which has a neighbour.
//
// Scenarios on the map Las (`forest`) with the archetype `elementalMage`, sent at the real time T
// (exploring lasts 20 game minutes and waiting 1, as the data files `actions.js` and `balance.js`
// give them, written out below):
// - P_NONE_AT_20: rule 1 "fewer than 0 sticks here -> explore" (condition fails, action possible),
//   rule 2 "always -> go to berry" (condition holds; at minute 0 no tile is revealed, at minute 20
//   only the entrance is), rule 3 "always -> explore": minute 0 starts rule 3, exploring to 20; at
//   minutes 20, 21 and 22 no rule has both, so the character carries out none;
// - P_NEVER: only rule 1 above: no rule at any minute 0 to 30;
// - order: "always -> wander, always -> explore" starts rule 1 (wander) at minute 0, "always ->
//   explore, always -> wander" starts rule 1 (explore), and "fewer than 0 sticks here -> wander,
//   always -> explore" starts rule 2 (explore);
// - P_LONG, 240 game minutes on two seeds (T and T_OTHER) and two resources (berry, moss): rule 1
//   "fewer than 0 sticks here -> wander", rule 2 "always -> go to the resource", rule 3 "always ->
//   explore", rule 4 "always -> wander"; at every free minute the rule started must be 2 where
//   going is possible, else 3 where the tile is not revealed, else 4; every minute at which the
//   activity before ends must be a free minute with an activity starting at it.
//
// Controls, so the check can fail: P_LONG's runs must start each of rules 2, 3 and 4 at some free
// minute, so a pick that ignored the order or what can be carried out would show; and the
// comparison of P_LONG flags made-up records in which the rule started at a free minute is another
// one, a matching identity carries the wrong action, an activity starts in the middle of another,
// or a free minute starts nothing.
//
// Rule outside the repertoire: in a game whose Understanding lacks the action "explore", the
// program "always -> explore, always -> wander" starts rule 2 (wander) at minute 0, because the
// action of rule 1 is not one the character can carry out; the same program in a game that knows
// the action starts rule 1 (the control, so the check can fail: a pick that ignored the repertoire
// would start rule 1 in both).
//
// Condition and group outside the repertoire, with STOCK = "fewer than 5 sticks in the backpack"
// (`itemBelow`), which holds at minute 0, since a map run starts with a new backpack: in a game
// whose Understanding lacks the item "stick", the program "STOCK -> wander, always -> explore"
// starts rule 2 (explore), because the target of rule 1's condition is not in the repertoire; in a
// game whose Understanding lacks the condition "itemBelow", a program whose first group stands
// under STOCK and holds "always -> wander", followed by a group under "always" holding "always ->
// explore", starts the explore rule of the second group, because the first group's condition is
// not in the repertoire. In both, the program the map run carries out after the send, its copy, is
// the program set. Controls: in the game that knows everything, the same programs start the wander
// rule, so STOCK holds and a pick that ignored the repertoire would start it in both.
//
// Joined conditions (D-491): in the same game that lacks the item "stick", a rule whose condition
// is the list "all" of ALWAYS and STOCK is passed over, as its condition's target lies outside the
// repertoire, though ALWAYS holds, and in the game that knows it the rule is started; a group whose
// condition is the list "any" of ALWAYS and STOCK is passed over in the same game though ALWAYS
// holds, the group after it starting its rule, and in the game that knows it the group is taken.
// Each program is the program set after the send, its copy.
//
// The grouped scenario skips a false outer condition, an empty group and an infeasible group, then
// skips a false rule and chooses rule id 74 before a later feasible rule and group. Stable
// identities deliberately differ from positions. The original long scenarios use one always group.
//
// Does NOT cover: the choice immediately before the character's action in each combat turn, the
// invariant's other clause; conditions "fewer than N here" with N above 0; maps, archetypes and
// programs other than those above; real time as the way minutes pass.
import assert from "node:assert/strict";
import { test } from "node:test";
import * as game from "../../dist/browser/sim/game.js";
import { heldProgram, programWithRules } from "./program-fixture.mjs";
import { newKnowingGame, withEdgeSolved } from "./understanding-fixture.mjs";

// The map sent to, as the data files name it (D-18), and the character sent: the first one a
// new game creates, which takes the id 1.
const SENT = { mapId: "forest", characterId: 1 };
const T = 1760000000000;
const T_OTHER = 1760000123456;

const EXPLORE_MINUTES = 20; // actions.js: explore
const WAIT_MINUTES = 1; // balance.js: waitMinutes

const ALWAYS = { kind: "always" };
const NEVER = { kind: "hereBelow", resource: "stick", value: 0 };
const STOCK = { kind: "itemBelow", item: "stick", value: 5 };
const EXPLORE = { kind: "explore" };
const WANDER = { kind: "wander" };

function walkTo(resource) {
  return { kind: "walkTo", resource };
}

function rule(condition, action) {
  return { condition, action };
}

/**
 * A list of conditions with one connective (D-491): `all` is „wszystkie”, `any` is
 * „którykolwiek”.
 */
function joined(connective, parts) {
  return { connective, parts };
}

const P_NONE_AT_20 = programWithRules([
  rule(NEVER, EXPLORE),
  rule(ALWAYS, walkTo("berry")),
  rule(ALWAYS, EXPLORE),
]);
const P_NEVER = programWithRules([rule(NEVER, EXPLORE)]);
const P_WANDER_FIRST = programWithRules([
  rule(ALWAYS, WANDER),
  rule(ALWAYS, EXPLORE),
]);
const P_EXPLORE_FIRST = programWithRules([
  rule(ALWAYS, EXPLORE),
  rule(ALWAYS, WANDER),
]);
const P_FIRST_FAILS = programWithRules([
  rule(NEVER, WANDER),
  rule(ALWAYS, EXPLORE),
]);

function pLong(resource) {
  return programWithRules([
    rule(NEVER, WANDER),
    rule(ALWAYS, walkTo(resource)),
    rule(ALWAYS, EXPLORE),
    rule(ALWAYS, WANDER),
  ]);
}

const LONG_MINUTES = 240;

const EXPLORING_FROM_0_BY_3 = {
  activity: { kind: "rule", ruleId: 3, action: EXPLORE },
  startMinute: 0,
  endMinute: EXPLORE_MINUTES,
  stepTo: null,
};

function waiting(minute) {
  return {
    activity: { kind: "wait" },
    startMinute: minute,
    endMinute: minute + WAIT_MINUTES,
    stepTo: null,
  };
}

/**
 * The map run and the program after the send and after each of `minutes` game minutes, by minute.
 * The game starts knowing everything the data lists except what `lacking` names, an object of
 * lists under "actions", "conditions" and "items".
 */
function records(program, minutes, realMs = T, lacking = {}) {
  const without = (known, name) =>
    known.filter((id) => !(lacking[name] ?? []).includes(id));
  let state = withEdgeSolved(newKnowingGame());
  state = {
    ...state,
    understanding: {
      ...state.understanding,
      actions: without(state.understanding.actions, "actions"),
      conditions: without(state.understanding.conditions, "conditions"),
      items: without(state.understanding.items, "items"),
    },
  };
  state = game.createCharacter(state, "Ala").state;
  state = game.setProgram(state, program).state;
  state = game.send(state, SENT, realMs).state;
  const recorded = [];
  const record = () =>
    recorded.push({
      run: structuredClone(state.run),
      program: structuredClone(heldProgram(state)),
    });
  record();
  for (let minute = 1; minute <= minutes; minute += 1) {
    state = game.advanceMinutes(state, 1).state;
    record();
  }
  assert.deepEqual(
    recorded.map((entry) => entry.run.minute),
    recorded.map((_, index) => index),
    "the map run did not pass one game minute per input",
  );
  return recorded;
}

/** The map run after the send and after each of `minutes` game minutes, by minute. */
function drive(program, minutes, realMs = T, lacking = {}) {
  return records(program, minutes, realMs, lacking).map((entry) => entry.run);
}

function tileAt(run, at) {
  return run.tiles.find((tile) => tile.at.q === at.q && tile.at.r === at.r);
}

function holdsSome(tile, resource) {
  return tile.revealed && (tile.stock[resource] ?? 0) > 0;
}

function canGo(run, resource) {
  const here = tileAt(run, run.character.at);
  return (
    run.tiles.some((tile) => holdsSome(tile, resource)) &&
    !holdsSome(here, resource)
  );
}

/** What breaks the expected picks of pLong(resource) in the runs, minute by minute. */
function longViolations(runs, resource) {
  const found = [];
  runs.forEach((run, index) => {
    const { current, minute } = run;
    const free = index === 0 || runs[index - 1].current.endMinute === minute;
    if (!free) {
      if (JSON.stringify(current) !== JSON.stringify(runs[index - 1].current)) {
        found.push(
          `minute ${minute}: an activity starts while another goes on`,
        );
      }
      return;
    }
    if (current.startMinute !== minute) {
      found.push(`minute ${minute}: a free minute starts nothing`);
      return;
    }
    const here = tileAt(run, run.character.at);
    const expected = canGo(run, resource) ? 2 : !here.revealed ? 3 : 4;
    const expectedAction =
      expected === 2 ? walkTo(resource) : expected === 3 ? EXPLORE : WANDER;
    const { activity } = current;
    if (
      activity.kind !== "rule" ||
      activity.ruleId !== expected ||
      JSON.stringify(activity.action) !== JSON.stringify(expectedAction)
    ) {
      found.push(
        `minute ${minute}: expected rule ${expected}, started ${JSON.stringify(activity)}`,
      );
    }
  });
  return found;
}

test("groups skip a false condition, an empty group and an infeasible group, then a false rule, before the first feasible rule", () => {
  // invariant: program-rule-pick
  const program = {
    tripPlan: { take: [], bring: [] },
    nextGroupId: 6,
    nextRuleId: 90,
    groups: [
      {
        id: 1,
        name: "False",
        condition: NEVER,
        rules: [{ id: 41, ...rule(ALWAYS, WANDER) }],
      },
      { id: 2, name: "Empty", condition: ALWAYS, rules: [] },
      {
        id: 3,
        name: "Infeasible",
        condition: ALWAYS,
        rules: [{ id: 52, ...rule(ALWAYS, walkTo("berry")) }],
      },
      {
        id: 4,
        name: "First",
        condition: ALWAYS,
        rules: [
          { id: 63, ...rule(NEVER, WANDER) },
          { id: 74, ...rule(ALWAYS, EXPLORE) },
          { id: 85, ...rule(ALWAYS, WANDER) },
        ],
      },
      {
        id: 5,
        name: "Later",
        condition: ALWAYS,
        rules: [{ id: 89, ...rule(ALWAYS, WANDER) }],
      },
    ],
  };
  const activity = drive(program, 0)[0].current.activity;
  assert.deepEqual(activity, { kind: "rule", ruleId: 74, action: EXPLORE });
});

test("no rule is started where none holds and can be carried out", () => {
  // invariant: program-rule-pick
  const runs = drive(P_NONE_AT_20, 22);
  assert.deepEqual(
    runs[0].current,
    EXPLORING_FROM_0_BY_3,
    "minute 0: rules 1 and 2 lack one of the two, rule 3 has both",
  );
  for (const minute of [20, 21, 22]) {
    assert.deepEqual(
      runs[minute].current,
      waiting(minute),
      `minute ${minute}: no rule has both, yet one was started`,
    );
  }
  const never = drive(P_NEVER, 30);
  for (let minute = 0; minute <= 30; minute += 1) {
    assert.deepEqual(
      never[minute].current,
      waiting(minute),
      `minute ${minute}: the only rule's condition fails`,
    );
  }
});

test("the first rule with both a holding condition and an action that can be carried out is started", () => {
  // invariant: program-rule-pick
  assert.deepEqual(drive(P_WANDER_FIRST, 0)[0].current.activity, {
    kind: "rule",
    ruleId: 1,
    action: WANDER,
  });
  assert.deepEqual(drive(P_EXPLORE_FIRST, 0)[0].current.activity, {
    kind: "rule",
    ruleId: 1,
    action: EXPLORE,
  });
  assert.deepEqual(drive(P_FIRST_FAILS, 0)[0].current.activity, {
    kind: "rule",
    ruleId: 2,
    action: EXPLORE,
  });
});

test("a rule whose action is outside the repertoire is passed over", () => {
  // invariant: program-rule-pick
  assert.deepEqual(
    drive(P_EXPLORE_FIRST, 0)[0].current.activity,
    { kind: "rule", ruleId: 1, action: EXPLORE },
    "control: with the action known, rule 1 is started",
  );
  const lacking = drive(P_EXPLORE_FIRST, 0, T, { actions: ["explore"] })[0]
    .current.activity;
  assert.deepEqual(
    lacking,
    { kind: "rule", ruleId: 2, action: WANDER },
    "the action of rule 1 is outside the repertoire, so rule 2 is started",
  );
});

test("a rule whose condition names a target outside the repertoire is passed over", () => {
  // invariant: program-rule-pick
  const program = programWithRules([
    rule(STOCK, WANDER),
    rule(ALWAYS, EXPLORE),
  ]);
  const known = records(program, 0)[0];
  assert.deepEqual(
    known.run.current.activity,
    { kind: "rule", ruleId: 1, action: WANDER },
    "control: with the stick known, rule 1's condition holds and it is started",
  );
  const lacking = records(program, 0, T, { items: ["stick"] })[0];
  assert.deepEqual(
    lacking.run.current.activity,
    { kind: "rule", ruleId: 2, action: EXPLORE },
    "the stick rule 1's condition names is outside the repertoire, so rule 2 is started",
  );
  assert.deepEqual(
    lacking.program,
    program,
    "the passed-over rule left the program",
  );
});

test("a group whose condition lies outside the repertoire is passed over", () => {
  // invariant: program-rule-pick
  const program = {
    tripPlan: { take: [], bring: [] },
    nextGroupId: 3,
    nextRuleId: 30,
    groups: [
      {
        id: 1,
        name: "Stock",
        condition: STOCK,
        rules: [{ id: 11, ...rule(ALWAYS, WANDER) }],
      },
      {
        id: 2,
        name: "Rest",
        condition: ALWAYS,
        rules: [{ id: 22, ...rule(ALWAYS, EXPLORE) }],
      },
    ],
  };
  const known = records(program, 0)[0];
  assert.deepEqual(
    known.run.current.activity,
    { kind: "rule", ruleId: 11, action: WANDER },
    "control: with the condition known, the first group holds and is taken",
  );
  const lacking = records(program, 0, T, { conditions: ["itemBelow"] })[0];
  assert.deepEqual(
    lacking.run.current.activity,
    { kind: "rule", ruleId: 22, action: EXPLORE },
    "the first group's condition is outside the repertoire, so the second group's rule is started",
  );
  assert.deepEqual(
    lacking.program,
    program,
    "the passed-over group left the program",
  );
});

test("a rule whose joined condition has a part outside the repertoire is passed over", () => {
  // invariant: program-rule-pick
  const program = programWithRules([
    rule(joined("all", [ALWAYS, STOCK]), WANDER),
    rule(ALWAYS, EXPLORE),
  ]);
  const known = records(program, 0)[0];
  assert.deepEqual(
    known.run.current.activity,
    { kind: "rule", ruleId: 1, action: WANDER },
    "control: with the stick known, both parts of the list hold and rule 1 is started",
  );
  const lacking = records(program, 0, T, { items: ["stick"] })[0];
  assert.deepEqual(
    lacking.run.current.activity,
    { kind: "rule", ruleId: 2, action: EXPLORE },
    "the stick the second part names is outside the repertoire, so rule 1 is passed over though its first part holds, and rule 2 is started",
  );
  assert.deepEqual(
    lacking.program,
    program,
    "the passed-over rule left the program",
  );
});

test("a group whose joined condition has a part outside the repertoire is passed over", () => {
  // invariant: program-rule-pick
  const program = {
    tripPlan: { take: [], bring: [] },
    nextGroupId: 3,
    nextRuleId: 30,
    groups: [
      {
        id: 1,
        name: "Stock",
        condition: joined("any", [ALWAYS, STOCK]),
        rules: [{ id: 11, ...rule(ALWAYS, WANDER) }],
      },
      {
        id: 2,
        name: "Rest",
        condition: ALWAYS,
        rules: [{ id: 22, ...rule(ALWAYS, EXPLORE) }],
      },
    ],
  };
  const known = records(program, 0)[0];
  assert.deepEqual(
    known.run.current.activity,
    { kind: "rule", ruleId: 11, action: WANDER },
    "control: with the stick known, the first part holds and the first group is taken",
  );
  const lacking = records(program, 0, T, { items: ["stick"] })[0];
  assert.deepEqual(
    lacking.run.current.activity,
    { kind: "rule", ruleId: 22, action: EXPLORE },
    "the stick the second part names is outside the repertoire, so the first group is passed over though its first part holds, and the second group's rule is started",
  );
  assert.deepEqual(
    lacking.program,
    program,
    "the passed-over group left the program",
  );
});

test("every free minute of long runs starts the right rule, on two seeds and two resources", () => {
  // invariant: program-rule-pick
  for (const realMs of [T, T_OTHER]) {
    for (const resource of ["berry", "moss"]) {
      const runs = drive(pLong(resource), LONG_MINUTES, realMs);
      assert.deepEqual(
        longViolations(runs, resource),
        [],
        `seed ${realMs}, resource ${resource}`,
      );
      const started = new Set(
        runs
          .filter((run) => run.current.startMinute === run.minute)
          .map((run) => run.current.activity.ruleId),
      );
      assert.ok(
        [2, 3, 4].every((id) => started.has(id)),
        `seed ${realMs}, resource ${resource}: the run starts only rules ${[...started].sort()}, so a wrong pick among rules 2 to 4 could go unseen`,
      );
    }
  }
});

test("the comparison of long runs flags another rule started, a wrong action, an activity started in the middle of another and a free minute starting nothing", () => {
  // invariant: program-rule-pick
  const runs = drive(pLong("berry"), 200);
  assert.deepEqual(longViolations(runs, "berry"), []);
  const free = runs
    .map((run, index) => [run, index])
    .filter(([run]) => run.current.startMinute === run.minute)
    .map(([, index]) => index);
  const other = structuredClone(runs);
  const index = free[3];
  const { activity } = other[index].current;
  activity.ruleId = activity.ruleId !== 4 ? 4 : 3;
  assert.ok(
    longViolations(other, "berry").length > 0,
    "another rule started goes unseen",
  );
  const wrongAction = structuredClone(runs);
  wrongAction[index].current.activity.action = { kind: "eat", item: "berry" };
  assert.ok(
    longViolations(wrongAction, "berry").length > 0,
    "a matching identity with the wrong action goes unseen",
  );
  const middle = structuredClone(runs);
  const inside = runs.findIndex(
    (_, position) => position >= 1 && !free.includes(position),
  );
  middle[inside].current = { ...middle[inside].current, startMinute: inside };
  assert.ok(
    longViolations(middle, "berry").length > 0,
    "an activity starting in the middle of another goes unseen",
  );
  const nothing = structuredClone(runs);
  nothing[free[2]].current = nothing[free[2] - 1].current;
  assert.ok(
    longViolations(nothing, "berry").length > 0,
    "a free minute starting nothing goes unseen",
  );
});
