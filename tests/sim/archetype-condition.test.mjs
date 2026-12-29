// An action the data keep for archetypes with no nature energy (D-120): the mage cannot do it though it
// has the skill the action grows, in a map run, at the camp and in what the whole team knows. No action
// of the game is needed for it: each case marks an action whose skill every archetype has, and puts the
// data back.
import assert from "node:assert/strict";
import { test } from "node:test";
import { campCharacter } from "./camp-fixture.mjs";
import { programWithRules } from "./program-fixture.mjs";
import {
  fullUnderstanding,
  newKnowingGame,
  withEdgeSolved,
} from "./understanding-fixture.mjs";
import { campProgramFor } from "../../dist/browser/sim/camp-pick.js";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  createCharacter,
  newGame,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { ruleSigns } from "../../dist/browser/sim/run-readouts.js";
import {
  actionInRepertoire,
  actionOutsideReason,
  cellTaughtElsewhere,
  editorRepertoire,
} from "../../dist/browser/sim/understanding.js";

const REAL_MS = 1760000000000;
const ALWAYS = { kind: "always" };
const EXPLORE = { kind: "explore" };
const WANDER = { kind: "wander" };
const EAT_BERRY = { kind: "eat", item: "berry" };

const doing = (...actions) =>
  programWithRules(actions.map((action) => ({ condition: ALWAYS, action })));
const actionsOf = (program) =>
  program.groups.flatMap((group) => group.rules.map((rule) => rule.action));

/** Runs `check` with the fields of `changes` laid over the row `row` of the data, then puts the row back. */
function withRow(row, changes, check) {
  const before = { ...row };
  Object.assign(row, changes);
  try {
    check();
  } finally {
    for (const field of Object.keys(changes)) delete row[field];
    Object.assign(row, before);
  }
}

/** Runs `check` with the action `kind` kept for archetypes with no nature energy. */
const withKept = (kind, check) =>
  withRow(ACTIONS[kind], { onlyWithoutNatureEnergy: true }, check);

/** The predispositions of `archetype` in the data, less `skill`. */
const lacking = (archetype, skill) => ({
  predispositions: ARCHETYPES[archetype].predispositions.filter(
    (each) => each !== skill,
  ),
});

/** The game sent to Las with a character of `archetype` and a rule under „Zawsze” for each action. */
function sentAs(archetype, ...actions) {
  let state = withEdgeSolved({
    ...newGame(),
    understanding: fullUnderstanding(),
  });
  state = setProgram(state, doing(...actions)).state;
  state = createCharacter(state, "Ala", archetype).state;
  return send(state, { mapId: "forest", characterId: 1 }, REAL_MS).state;
}

/** Whether the editor offers `action` outside a map run where the player knows `archetypes`. */
function offeredTo(archetypes, action) {
  const state = {
    ...newGame(),
    understanding: { ...fullUnderstanding(), archetypes },
  };
  return actionInRepertoire(editorRepertoire(state), action);
}

test("precondition: every archetype has the skills of the actions kept here, and the mage alone has nature energy", () => {
  for (const id of ["elementalMage", "cook", "craftsman"]) {
    for (const skill of ["exploration", "eating"])
      assert.ok(ARCHETYPES[id].predispositions.includes(skill));
    assert.equal(ARCHETYPES[id].hasNatureEnergy, id === "elementalMage");
  }
});

// Catches the map run's program cut by the skill alone, which lets the mage carry the action out.
test("in a map run the mage passes over a kept action to the next rule, and the others carry it out", () => {
  // decision: D-120 "Such an action is open to a character by the rule above only where its archetype has no nature energy, and for any other character it is an action its archetype does not teach, outside the repertoire (D-126, D-310)."
  withKept("explore", () => {
    const mage = sentAs("elementalMage", EXPLORE, WANDER);
    assert.equal(mage.run.current.activity.action.kind, "wander");
    assert.deepEqual(actionsOf(mage.run.copy.program), [EXPLORE, WANDER]);
    for (const archetype of ["cook", "craftsman"])
      assert.equal(
        sentAs(archetype, EXPLORE, WANDER).run.current.activity.action.kind,
        "explore",
        archetype,
      );
  });
});

// Catches a reason, a cell or a target judged apart from the repertoire.
test("the mage's rule, target and cell of a kept action read „robi to kucharz”, and no other's do", () => {
  // decision: D-120 "Such an action is open to a character by the rule above only where its archetype has no nature energy, and for any other character it is an action its archetype does not teach, outside the repertoire (D-126, D-310)."
  withKept("eat", () => {
    const reasons = (archetype) => {
      const state = sentAs(archetype, EAT_BERRY);
      const [{ id }] = state.run.copy.program.groups[0].rules;
      return {
        rule: ruleSigns(state).judgement.rules[id].reason,
        target: actionOutsideReason(state, EAT_BERRY),
        cell: cellTaughtElsewhere(state, "eat", [EAT_BERRY]),
      };
    };
    const byCook = "robi to kucharz";
    assert.deepEqual(reasons("elementalMage"), {
      rule: byCook,
      target: byCook,
      cell: byCook,
    });
    for (const archetype of ["cook", "craftsman"]) {
      const { rule, target, cell } = reasons(archetype);
      assert.doesNotMatch(rule ?? "", /^robi to /, archetype);
      assert.deepEqual({ target, cell }, { target: null, cell: null });
    }
  });
});

// Catches a teacher or a condition that names an archetype in place of reading its row.
test("who does a kept action follows the archetypes' data: their nature energy and their skills", () => {
  withKept("eat", () => {
    const reasonFor = (archetype) =>
      actionOutsideReason(sentAs(archetype, EXPLORE), EAT_BERRY);
    for (const changes of [
      { hasNatureEnergy: true },
      lacking("cook", "eating"),
    ])
      withRow(ARCHETYPES.cook, changes, () => {
        assert.equal(reasonFor("cook"), "robi to rzemieślnik");
        assert.equal(reasonFor("elementalMage"), "robi to rzemieślnik");
      });
    withRow(ARCHETYPES.elementalMage, { hasNatureEnergy: false }, () =>
      assert.equal(reasonFor("elementalMage"), null),
    );
  });
});

// Catches the skill of one known archetype joined with the missing nature energy of another.
test("in what the team knows, one archetype with no nature energy that has the skill opens a kept action", () => {
  for (const [action, skill] of [
    [EXPLORE, "exploration"],
    [EAT_BERRY, "eating"],
  ])
    withKept(action.kind, () => {
      assert.equal(offeredTo(["elementalMage"], action), false);
      assert.equal(offeredTo(["elementalMage", "cook"], action), true);
      assert.equal(offeredTo(["craftsman"], action), true);
      withRow(ARCHETYPES.cook, lacking("cook", skill), () => {
        assert.equal(offeredTo(["elementalMage", "cook"], action), false);
        assert.equal(
          offeredTo(["elementalMage", "cook", "craftsman"], action),
          true,
        );
      });
    });
});

// Catches the camp's own cut, which adds the skills of „Zasil”, left without the condition or losing the rule.
test("at the camp the mage's program leaves a kept action out, and the others' keep it", () => {
  // decision: D-120 "Such an action is open to a character by the rule above only where its archetype has no nature energy, and for any other character it is an action its archetype does not teach, outside the repertoire (D-126, D-310)."
  const FEED = { kind: "feedCampfire", item: "stick" };
  const cutFor = (archetype) => {
    const who = campCharacter(archetype);
    const game = newKnowingGame();
    const program = doing(EAT_BERRY, FEED);
    const state = {
      ...game,
      programs: [
        ...game.programs,
        { id: 9, name: "Obóz", kind: "camp", program, contentRevision: 1 },
      ],
      campPrograms: { [who.id]: 9 },
    };
    return actionsOf(campProgramFor(state, who));
  };
  withKept("eat", () => {
    assert.deepEqual(cutFor("elementalMage"), [FEED]);
    assert.deepEqual(cutFor("cook"), [EAT_BERRY, FEED]);
    assert.deepEqual(cutFor("craftsman"), [EAT_BERRY, FEED]);
  });
});

// Catches the skills of the archetypes with no nature energy kept whole on a map that suppresses one.
test("a map that suppresses the skill of a kept action closes it to the cook too, as „wygaszone na tej mapie”", () => {
  // decision: D-120 "On a map whose data list a character skill as suppressed, a character in a map run there uses neither the actions of that skill nor its branches, though it has them, as if the skill did not stand among the predispositions of its archetype, and a program rule with such an action is passed over as a rule outside the repertoire (D-126)."
  withKept("eat", () =>
    withRow(MAPS.forest, { suppresses: ["eating"] }, () => {
      assert.equal(
        actionOutsideReason(sentAs("cook", EXPLORE), EAT_BERRY),
        "wygaszone na tej mapie",
      );
      assert.equal(
        actionOutsideReason(sentAs("elementalMage", EXPLORE), EAT_BERRY),
        "robi to kucharz",
      );
    }),
  );
});

// Catches the condition asked only of an action that some skill grows.
test("a kept action that no skill grows is closed to the mage and open to the others", () => {
  withKept("wander", () => {
    const reasonFor = (archetype) =>
      actionOutsideReason(sentAs(archetype, EXPLORE), WANDER);
    assert.equal(reasonFor("elementalMage"), "robi to kucharz");
    assert.equal(reasonFor("cook"), null);
    assert.equal(reasonFor("craftsman"), null);
  });
});
