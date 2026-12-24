// What the pick of a rule offers of the new actions and of the condition a branch opens: their places
// in the groups, the targets, the prices, the notes and the reasons a cell stands greyed (D-289,
// D-290, D-306, D-363, D-774, D-775). The expected words are written out by hand.
import assert from "node:assert/strict";
import { test } from "node:test";
import { createCharacter, send } from "../../dist/browser/sim/game.js";
import {
  actionPickGroups,
  actionTargetStep,
  conditionPickGroups,
} from "../../dist/browser/view/rule-picks.js";
import {
  offeredResources,
  switchItems,
  withActionKind,
} from "../../dist/browser/view/program-editor.js";
import { actionSentence } from "../../dist/browser/view/rule-sentence.js";
import { programFromRules } from "../sim/program-fixture.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const EXPLORE = { kind: "explore" };
const ALWAYS = { kind: "always" };
const THROW = { kind: "throwWeapon", item: "club" };
const SUMMON = { kind: "summon", resource: "berry" };
const NOT_BOUGHT = "gałąź niewykupiona";
const NO_RUN = "wybierzesz w przejściu postaci, która ją kupiła";
const NO_TARGET = "nie znasz jeszcze celu";

/** `state` whose Understanding holds no items but `items`. */
function knowing(state, items) {
  return {
    ...state,
    understanding: { ...state.understanding, items },
  };
}

/** A map run of a mage on Las, whose character holds the ranks given, `{ skill: { branch: rank } }`. */
function running(ranksBySkill = {}) {
  const team = createCharacter(withEdgeSolved(newKnowingGame()), "Ola").state;
  const state = send(team, { mapId: "forest", characterId: 1 }, 0).state;
  const skills = Object.fromEntries(
    Object.entries(ranksBySkill).map(([skill, ranks]) => [
      skill,
      { practice: 0, ranks },
    ]),
  );
  return {
    ...state,
    run: { ...state.run, character: { ...state.run.character, skills } },
  };
}

const BOUGHT = {
  oneHandedCombat: { weaponThrow: 1 },
  senseSpell: { summoning: 1 },
  dodging: { vigilance: 1 },
};

const cellsOf = (groups) =>
  Object.fromEntries(
    groups.flatMap((group) => group.cells.map((cell) => [cell.value, cell])),
  );

const valuesOf = (groups, id) =>
  groups.find((group) => group.id === id).cells.map((cell) => cell.value);

/** The value that stands right after `before` among `values`. */
const after = (values, before) => values[values.indexOf(before) + 1];

const standing = (cell) => [cell.greyed, cell.reason];

test("each new action stands in its place in the groups of the pick, „Rozbierz — ognisko” last in „Ogień”", () => {
  const groups = actionPickGroups(newKnowingGame(), EXPLORE);
  assert.equal(valuesOf(groups, "fire").at(-1), "dismantleCampfire");
  const food = valuesOf(groups, "foodAndCombat");
  assert.equal(after(food, "strike"), "throwWeapon");
  assert.equal(after(food, "kick"), "kickPaw");
  const spells = valuesOf(groups, "spells");
  assert.equal(after(spells, "sense"), "summon");
  assert.equal(after(spells, "renew"), "greatRenewal");
});

test("the condition of a branch stands last in „Inne”", () => {
  const groups = conditionPickGroups(running(BOUGHT), ALWAYS);
  assert.equal(valuesOf(groups, "other").at(-1), "attackPossibleWithin");
  assert.deepEqual(standing(cellsOf(groups).attackPossibleWithin), [
    false,
    null,
  ]);
});

test("„Przywołaj” names a resource and offers only the food, with „leży na tej mapie” under a target of the map", () => {
  const step = actionTargetStep(running(BOUGHT), SUMMON);
  assert.equal(step.takesTarget, true);
  assert.equal(step.question, "Co przywołać?");
  assert.deepEqual(
    step.cells.map((cell) => [cell.value, cell.note, cell.reason]),
    [
      ["berry", "leży na tej mapie", null],
      ["mushroom", null, "nie ma go na tej mapie"],
    ],
  );
  assert.equal(actionSentence(SUMMON), "Przywołaj — Jagoda");
});

test("„Przywołaj” has its price at the action, and picking it writes a food, not the stick listed first", () => {
  const state = running(BOUGHT);
  assert.equal(
    cellsOf(actionPickGroups(state, EXPLORE)).summon.label,
    "Przywołaj (35 energii natury)",
  );
  const program = programFromRules({ condition: ALWAYS, action: EXPLORE });
  const groupId = program.groups[0].id;
  const changed = withActionKind(
    program,
    groupId,
    0,
    "summon",
    offeredResources(state),
    switchItems(state, "summon"),
  );
  assert.deepEqual(changed.groups[0].rules[0].action, SUMMON);
});

test("„Rzuć” asks „Czym rzucić?”, shows its price at the target and no note of the backpack", () => {
  const state = running(BOUGHT);
  assert.equal(
    cellsOf(actionPickGroups(state, EXPLORE)).throwWeapon.label,
    "Rzuć",
  );
  const step = actionTargetStep(state, THROW);
  assert.equal(step.question, "Czym rzucić?");
  const club = step.cells.find((cell) => cell.value === "club");
  assert.deepEqual([club.label, club.note], ["Tłuk (1 tłuk)", null]);
  assert.equal(
    step.cells.find((cell) => cell.value === "stick"),
    undefined,
  );
});

test("„Rzuć” and „Przywołaj” stand greyed with „nie znasz jeszcze celu” where no target is known, also when the stick is", () => {
  for (const items of [[], ["stick"]]) {
    const cells = cellsOf(
      actionPickGroups(knowing(running(BOUGHT), items), EXPLORE),
    );
    assert.deepEqual(
      standing(cells.throwWeapon),
      [true, NO_TARGET],
      `${items}`,
    );
    assert.deepEqual(standing(cells.summon), [true, NO_TARGET], `${items}`);
  }
});

test("the condition of a branch not bought stands greyed with „gałąź niewykupiona”", () => {
  const cells = cellsOf(conditionPickGroups(running(), ALWAYS));
  assert.deepEqual(standing(cells.attackPossibleWithin), [true, NOT_BOUGHT]);
});

test("with no map run the condition of a branch stands greyed with „wybierzesz w przejściu postaci, która ją kupiła”", () => {
  const cells = cellsOf(conditionPickGroups(newKnowingGame(), ALWAYS));
  assert.deepEqual(standing(cells.attackPossibleWithin), [true, NO_RUN]);
});
