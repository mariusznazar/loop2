// „Idź — obóz” (`camp-walk.ts`): the steps it takes on a journey, why it does not start on the camp tile
// and on a map, and that no player knows it yet.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { CAMP_ACTIONS } from "../../dist/browser/sim/data/camp-programs.js";
import { advanceMinutes, send } from "../../dist/browser/sim/game.js";
import { advanceJourney } from "../../dist/browser/sim/journey.js";
import { isRevealed } from "../../dist/browser/sim/journey-world.js";
import { judgeProgram } from "../../dist/browser/sim/program.js";
import { ruleSigns } from "../../dist/browser/sim/run-readouts.js";
import { newUnderstanding } from "../../dist/browser/sim/understanding.js";
import {
  aboutToEnter,
  always,
  atCamp,
  rule,
  setOff,
  T,
  tripProgram,
  withJourney,
} from "./journey-fixture.mjs";

const CAMP = { q: 0, r: 0 };
const TO_CAMP = { kind: "walkToCamp" };
const PROGRAM = tripProgram({}, always(TO_CAMP), always({ kind: "wander" }));

/** A journey whose character enters the tile `at` in the next minute. */
const entering = (at, state = atCamp(PROGRAM)) =>
  aboutToEnter(setOff(state), 1, { q: at.q + 1, r: at.r }, at);

test("„Idź — obóz” goes step by step to the camp over tiles not yet revealed", () => {
  // decision: D-443 "The camp a journey starts from is no item of the data either, so „Idź — obóz” keeps a kind of its own."
  let state = advanceJourney(entering({ q: 3, r: -1 }), 1).state;
  const steps = [];
  while (!state.journey.completion) {
    const { current, world, minute } = state.journey;
    assert.deepEqual(current.activity.action, TO_CAMP);
    assert.equal(current.endMinute - minute, 5);
    if (current.stepTo.q !== 0 || current.stepTo.r !== 0)
      assert.equal(isRevealed(world, current.stepTo), false);
    steps.push(current.stepTo);
    state = advanceJourney(state, 5).state;
  }
  assert.equal(steps.length, 3);
  assert.deepEqual(steps.at(-1), CAMP);
  assert.equal(state.journey.minutesByAction.walkToCamp, 15);
});

test("„Długi krok” shortens the step to the camp", () => {
  const { state } = advanceJourney(entering({ q: 3, r: -1 }), 0);
  const { character } = state.journey;
  const ranked = withJourney(state, {
    character: {
      ...character,
      skills: {
        ...character.skills,
        exploration: { practice: 50, ranks: { longStep: 1 } },
      },
    },
  });
  const { current, minute } = advanceJourney(ranked, 1).state.journey;
  assert.deepEqual(current.activity.action, TO_CAMP);
  assert.equal(current.endMinute - minute, 3);
});

test("on the camp tile „Idź — obóz” is passed over with „już w obozie”", () => {
  const { journey } = setOff(atCamp(PROGRAM));
  assert.equal(journey.current.activity.action.kind, "wander");
  assert.deepEqual(judgeProgram(journey, PROGRAM).rules[1], {
    bar: "blocked",
    reason: "już w obozie",
  });
});

test("on a map „Idź — obóz” is passed over with „nie ma tu obozu” and gets no sign of a rule that never fires", () => {
  // decision: D-1575 "On a game map „Idź” to the camp is not feasible"
  // Control: fewer than 4 sticks and at least 6 at once, which no backpack fulfils.
  const never = {
    connective: "all",
    parts: [
      { kind: "itemBelow", item: "stick", value: 4 },
      { kind: "itemBelow", item: "stick", value: 6, opposite: true },
    ],
  };
  const program = tripProgram(
    {},
    always(TO_CAMP),
    rule(never, { kind: "explore" }),
    always({ kind: "wander" }),
  );
  let state = send(
    atCamp(program),
    { mapId: "forest", characterId: 1 },
    T,
  ).state;
  state = advanceMinutes(state, 45).state;
  assert.equal(state.ruleCounts[1], 0);
  assert.ok(state.ruleCounts[3] > 0);
  assert.deepEqual(ruleSigns(state).judgement.rules[1], {
    bar: "blocked",
    reason: "nie ma tu obozu",
  });
  // The second rule, which never fires anywhere, has the sign; the first has none.
  assert.deepEqual(Object.keys(state.ruleFaults.rules), ["2"]);
});

test("no player knows „Idź — obóz” yet, so a rule with it is passed over on a journey too", () => {
  // decision: D-128 "An action or a condition that no event reveals and the journeys teach has none there either: it stands on the list of what the journeys teach, and the Understanding of a new game does not hold it."
  // decision: D-126 "The simulation passes over a program rule whose condition, action or the target of either lies outside the character's repertoire to the next program rule"
  assert.ok(!newUnderstanding().actions.includes("walkToCamp"));
  const knowing = atCamp(PROGRAM);
  const actions = knowing.understanding.actions.filter(
    (kind) => kind !== "walkToCamp",
  );
  const state = {
    ...knowing,
    understanding: { ...knowing.understanding, actions },
  };
  const after = advanceJourney(entering({ q: 3, r: -1 }, state), 1).state;
  assert.equal(after.journey.current.activity.action.kind, "wander");
});

test("„Idź — obóz” says what it does, and no camp program holds it", () => {
  const { label, status, description, icon } = ACTIONS.walkToCamp;
  assert.deepEqual(
    [label, status, description, icon],
    [
      "Idź — obóz",
      "Idzie do obozu",
      "Idzie do obozu, z którego postać wyruszyła w podróż.",
      ACTIONS.walkTo.icon,
    ],
  );
  assert.ok(!Object.keys(CAMP_ACTIONS).includes("walkToCamp"));
});
