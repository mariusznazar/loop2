// The moments of the hints of the tutorial that the game state holds (D-482): the band of a discovery
// and the band that names the campfire, the chill, the copy changed, a program rule that cannot start
// and the copy holding two program rules, each lasting only in a manual map run that goes on. The
// states are made by the simulation from programs written out here; the expected rules and answers
// come from D-482, D-527, D-308, D-168 and the bound of a chill in the game's data.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  advanceMinutes,
  createCharacter,
  send,
  setPaused,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { deleteProgram } from "../../dist/browser/sim/programs.js";
import {
  amberRules,
  mapRunGoesOn,
  rulesInCopy,
  stateMomentLasts,
} from "../../dist/browser/view/tutorial-moments.js";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const SENT = { mapId: "forest", characterId: 1 };
const ALWAYS = { kind: "always" };
// No stick lies below 0, so this condition never holds.
const NEVER = { kind: "hereBelow", resource: "stick", value: 0 };
const EXPLORE = { kind: "explore" };
// „Obchód” is of a branch the character did not buy, so a rule with it lies outside the repertoire.
const PATROL = { kind: "patrol", resource: "stick" };
const EAT = { kind: "eat", item: "berry" };

const rule = (id, condition, action) => ({ id, condition, action });
const group = (id, condition, rules) => ({
  id,
  name: `Grupa ${id}`,
  condition,
  rules,
});
const program = (...groups) => ({
  tripPlan: { take: [], bring: [] },
  groups,
  nextGroupId: 100,
  nextRuleId: 1000,
});

/** A map run in Las at minute 0 of a program of `groups`, the Understanding holding everything. */
function runningWith(...groups) {
  const team = createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state;
  return send(setProgram(team, program(...groups)).state, SENT, 0).state;
}

/** `state` with its copy changed to `groups`, as the player's edit of the copy changes it. */
const copyOf = (state, ...groups) =>
  setProgram(state, program(...groups)).state;

const DISCOVERED_NOTHING = {
  archetypes: [],
  trees: [],
  actions: [],
  conditions: [],
  items: [],
  creatures: [],
};

/** `state` with the band of a discovery standing, its discovery holding `items`. */
const withBand = (state, items) => ({
  ...state,
  discovery: { ...DISCOVERED_NOTHING, items },
});

/** `state` with the body of its map run at `temperature`. */
const atTemperature = (state, temperature) => ({
  ...state,
  run: { ...state.run, body: { ...state.run.body, temperature } },
});

/** A map run that has ended in a death of cold, on the screen until „Restart” or „Zakończ”. */
function ended() {
  const dying = {
    ...runningWith(group(1, ALWAYS, [rule(1, ALWAYS, EXPLORE)])),
  };
  const fallen = advanceMinutes(
    {
      ...dying,
      run: {
        ...dying.run,
        body: { temperature: 34, satiety: 100, health: 0.1 },
      },
    },
    1,
  ).state;
  assert.equal(fallen.run.death?.cause, "cold", "precondition: the run ended");
  return fallen;
}

const BAND = { kind: "discoveryBand" };
const CAMPFIRE_NAMED = { kind: "discoveryNames", item: "campfire" };
const CHILLED = { kind: "chilled" };
const COPY_CHANGED = { kind: "copyChanged" };
const CANNOT_START = { kind: "ruleCannotStart" };
const TWO_RULES = { kind: "copyTwoRules" };

test("the amber bars are the rules judged unable to start, from the top, without the rule being carried out and the rules of a group whose condition does not hold", () => {
  // decision: D-527 "A program rule whose action is being carried out while another rule wins starts no moment of a program rule that cannot start (D-482): the step of that moment stands only at an amber bar (D-308), and such a rule starts the moment once its action ends and its bar turns amber."
  // Rule 7 explores at minute 0, then the copy makes it „Obchód” under rule 8, which wins: its bar
  // stands in `running`. Rule 9 lies outside the repertoire in a group that does not hold; rule 10
  // lies outside it with its own condition not holding; rule 11 holds and has no berry to eat.
  const started = runningWith(group(1, ALWAYS, [rule(7, ALWAYS, EXPLORE)]));
  const state = copyOf(
    started,
    group(1, ALWAYS, [rule(8, ALWAYS, EXPLORE), rule(7, ALWAYS, PATROL)]),
    group(2, NEVER, [rule(9, ALWAYS, PATROL)]),
    group(3, ALWAYS, [rule(10, NEVER, PATROL), rule(11, ALWAYS, EAT)]),
  );
  assert.equal(
    state.run.current.activity.ruleId,
    7,
    "precondition: rule 7 goes on",
  );
  assert.deepEqual(amberRules(state), [10, 11]);
  assert.equal(stateMomentLasts(CANNOT_START, state), true);
});

test("a rule whose action goes on starts the moment of a rule that cannot start only once its action ends", () => {
  // decision: D-527 "A program rule whose action is being carried out while another rule wins starts no moment of a program rule that cannot start (D-482): the step of that moment stands only at an amber bar (D-308), and such a rule starts the moment once its action ends and its bar turns amber."
  const started = runningWith(group(1, ALWAYS, [rule(7, ALWAYS, EXPLORE)]));
  let state = copyOf(
    started,
    group(1, ALWAYS, [rule(8, ALWAYS, EXPLORE), rule(7, ALWAYS, PATROL)]),
  );
  assert.equal(stateMomentLasts(CANNOT_START, state), false);
  while (state.run.current.activity.ruleId === 7)
    state = advanceMinutes(setPaused(state, false).state, 1).state;
  assert.ok(amberRules(state).includes(7), "its bar turned amber");
  assert.equal(stateMomentLasts(CANNOT_START, state), true);
});

test("the moment of a rule that cannot start lasts while any bar is amber, and with none it does not", () => {
  // decision: D-527 "The step of that moment stands at the highest amber bar on the screen and stays at it while that bar is amber; when that bar stops being amber, the step moves to the highest other amber bar on the screen, and the moment lasts while any bar is amber."
  const one = runningWith(group(1, ALWAYS, [rule(1, ALWAYS, EXPLORE)]));
  assert.deepEqual(amberRules(one), []);
  assert.equal(stateMomentLasts(CANNOT_START, one), false);
  const lowest = copyOf(
    one,
    group(1, ALWAYS, [rule(1, ALWAYS, EXPLORE), rule(2, ALWAYS, EAT)]),
  );
  assert.deepEqual(amberRules(lowest), [2]);
  assert.equal(stateMomentLasts(CANNOT_START, lowest), true);
});

test("the band of a discovery holds its moment, and the band that names the campfire that moment too", () => {
  // decision: D-482 "At the first visit of Siedziba, Postać and Mapy and at the first map run of the game, steps lead over the screen one after another, each lighting up one element on the dimmed screen, with the number of the step, a button that goes on and one that skips the steps of that screen; a window stands in the middle of the screen before the steps of the first map run, at the first bracket of a condition, for an archetype met on a map (D-1019) and when a part of the game first opens, such as the skills, with a button that leads into that part; at a later moment, such as a discovery, a chill, the campfire, a change of the copy or a program rule that cannot start, one step stands at the element it speaks of."
  const running = runningWith(group(1, ALWAYS, [rule(1, ALWAYS, EXPLORE)]));
  assert.equal(stateMomentLasts(BAND, running), false);
  assert.equal(stateMomentLasts(CAMPFIRE_NAMED, running), false);
  const stick = withBand(running, ["stick"]);
  assert.equal(stateMomentLasts(BAND, stick), true);
  assert.equal(stateMomentLasts(CAMPFIRE_NAMED, stick), false);
  const campfire = withBand(running, ["stick", "campfire"]);
  assert.equal(stateMomentLasts(BAND, campfire), true);
  assert.equal(stateMomentLasts(CAMPFIRE_NAMED, campfire), true);
});

test("a body below 35 °C is chilled, and one at 35 °C is not", () => {
  // decision: D-482 "At the first visit of Siedziba, Postać and Mapy and at the first map run of the game, steps lead over the screen one after another, each lighting up one element on the dimmed screen, with the number of the step, a button that goes on and one that skips the steps of that screen; a window stands in the middle of the screen before the steps of the first map run, at the first bracket of a condition, for an archetype met on a map (D-1019) and when a part of the game first opens, such as the skills, with a button that leads into that part; at a later moment, such as a discovery, a chill, the campfire, a change of the copy or a program rule that cannot start, one step stands at the element it speaks of."
  const running = runningWith(group(1, ALWAYS, [rule(1, ALWAYS, EXPLORE)]));
  assert.equal(stateMomentLasts(CHILLED, atTemperature(running, 34.9)), true);
  assert.equal(stateMomentLasts(CHILLED, atTemperature(running, 35)), false);
});

test("a copy changed by the player holds its moment while its program is on the list, and not once that program is gone", () => {
  // decision: D-168 "Deleting the program the copy of the map run belongs to leaves the map run going on with the copy, whose heading keeps the name the program had."
  const base = createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state;
  const two = {
    ...base,
    programs: [
      ...base.programs,
      { ...base.programs[0], id: 2, name: "Drugi", contentRevision: 0 },
    ],
    nextProgramId: 3,
  };
  const started = send(two, { ...SENT, programId: 2 }, 0).state;
  assert.equal(stateMomentLasts(COPY_CHANGED, started), false);
  const changed = copyOf(started, group(1, ALWAYS, [rule(1, ALWAYS, EXPLORE)]));
  assert.equal(stateMomentLasts(COPY_CHANGED, changed), true);
  const gone = deleteProgram(changed, 2).state;
  assert.equal(gone.programs.length, 1, "precondition: its program is gone");
  assert.equal(stateMomentLasts(COPY_CHANGED, gone), false);
});

test("the copy holds two program rules once two stand in it, in one rule group or in two", () => {
  const one = runningWith(group(1, ALWAYS, [rule(1, ALWAYS, EXPLORE)]));
  assert.equal(rulesInCopy(one), 1);
  assert.equal(stateMomentLasts(TWO_RULES, one), false);
  const apart = copyOf(
    one,
    group(1, ALWAYS, [rule(1, ALWAYS, EXPLORE)]),
    group(2, NEVER, [rule(2, ALWAYS, EAT)]),
  );
  assert.equal(rulesInCopy(apart), 2);
  assert.equal(stateMomentLasts(TWO_RULES, apart), true);
});

test("no moment the game state holds lasts on a map run that has ended, nor without a map run", () => {
  const over = withBand(atTemperature(ended(), 30), ["campfire"]);
  assert.equal(mapRunGoesOn(over), false);
  for (const moment of [
    BAND,
    CAMPFIRE_NAMED,
    CHILLED,
    CANNOT_START,
    TWO_RULES,
    COPY_CHANGED,
  ])
    assert.equal(stateMomentLasts(moment, over), false, moment.kind);
  const none = createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state;
  assert.equal(mapRunGoesOn(none), false);
  assert.equal(rulesInCopy(none), 0);
  assert.deepEqual(amberRules(none), []);
  assert.equal(stateMomentLasts(BAND, withBand(none, ["stick"])), false);
});

test("the moments of a visit, the first map run, the entry to the skills and a bracket are none of the game state's", () => {
  const running = runningWith(group(1, ALWAYS, [rule(1, ALWAYS, EXPLORE)]));
  for (const moment of [
    { kind: "visit", screen: "headquarters" },
    { kind: "firstMapRun" },
    { kind: "skillsTab" },
    { kind: "firstBracket" },
  ])
    assert.equal(stateMomentLasts(moment, running), null, moment.kind);
});
