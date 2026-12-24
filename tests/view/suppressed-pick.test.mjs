// What the rule panel gives in a map run on a map that suppresses skills (D-120, D-289): the actions of
// those skills stand greyed in the pick of actions, and the minutes and prices are the ones the
// character has there, without the branches of those skills. Martwa strefa suppresses every spell tree
// of the mage; Las — jar, which opens it, suppresses none. Importing the module must not touch the DOM.
// Every number below is written out by hand from the data of the actions and the branches.
import assert from "node:assert/strict";
import { test } from "node:test";
import { createCharacter, send } from "../../dist/browser/sim/game.js";
import {
  actionPriceText,
  actionTime,
} from "../../dist/browser/view/program-editor.js";
import { actionPickGroups } from "../../dist/browser/view/rule-picks.js";
import { newKnowingGame } from "../sim/understanding-fixture.mjs";

const REAL_MS = 1760000000000;
const DEAD_ZONE = "deadZone";
const RAVINE = "forestRavine";
const EXPLORE = { kind: "explore" };
const SUPPRESSED = "wygaszone na tej mapie";
const NOT_BOUGHT = "gałąź niewykupiona";
const NO_RUN = "wybierzesz w przejściu postaci, która ją kupiła";
const NO_TARGET = "nie znasz jeszcze celu";
/** The actions of the spell trees the mage has without a bought branch. */
const SPELLS = [
  "lightCampfire",
  "lightItem",
  "wrap",
  "spark",
  "gust",
  "sense",
  "renew",
  "enchantFlame",
  "enchantWarmth",
];
/** The ranks that open „Zaklnij żarem” and „Zaklnij szronem”, the branch actions of the enchanting. */
const ENCHANTING_BOUGHT = { enchanting: { weaponEmber: 1, weaponFrost: 1 } };
/** The four actions „Zaklnij” of the skill „Zaklinanie przedmiotów”. */
const ENCHANTINGS = [
  "enchantFlame",
  "enchantEmber",
  "enchantFrost",
  "enchantWarmth",
];

/** A game of one character, whose Understanding holds everything, with the maps that open both runs solved. */
function ready() {
  const state = {
    ...newKnowingGame(),
    solvedMaps: ["forestPack", RAVINE],
  };
  return createCharacter(state, "Ala").state;
}

/** The game in a map run on `mapId` whose character holds exactly the ranks given, `{ skill: { branch: rank } }`. */
function running(mapId, ranksBySkill = {}) {
  const state = send(ready(), { mapId, characterId: 1 }, REAL_MS).state;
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

/** Every cell of the pick of actions, flat, by its value. */
function actionCells(state) {
  return Object.fromEntries(
    actionPickGroups(state, EXPLORE).flatMap((group) =>
      group.cells.map((cell) => [cell.value, cell]),
    ),
  );
}

/** Whether a cell of an action stands greyed, and its reason. */
const standing = (cells, kind) => [cells[kind].greyed, cells[kind].reason];

// Catches an action of a suppressed skill open to a pick, left out of it, or greyed as a branch not
// bought, and a greyed action of a skill the map does not suppress.
test("in a map run on Martwa strefa the actions of the suppressed spells stand greyed „wygaszone na tej mapie”, and the other actions stay open", () => {
  // decision: D-289 "The pick of the rule panel holds nothing undiscovered, and what is discovered but may not be picked stands greyed with its reason: a branch action the character of the map run has not bought, „gałąź niewykupiona”; such an action while the game holds no map run, „wybierzesz w przejściu postaci, która ją kupiła”; „Idź”, „Zbierz”, „Obchód”, „Tu leży mniej niż” and „Zapas poniżej” with no target to point at, „nie znasz jeszcze celu”; a discovered target absent from the map of the map run, „nie ma go na tej mapie”; and an action of a character skill that the map of the map run suppresses (D-120), „wygaszone na tej mapie”, or „gałąź niewykupiona” where it is also a branch action the character of the map run has not bought."
  const cells = actionCells(running(DEAD_ZONE));

  for (const kind of SPELLS) {
    assert.deepEqual(standing(cells, kind), [true, SUPPRESSED], kind);
  }
  assert.deepEqual(standing(cells, "explore"), [false, null]);
  assert.deepEqual(standing(cells, "kick"), [false, null]);
});

// Catches one of the four „Zaklnij” left open on a map that suppresses the enchanting, or greyed on one
// that does not.
test("with their branches bought the four „Zaklnij” stand greyed „wygaszone na tej mapie” on Martwa strefa and open on Las — jar", () => {
  // decision: D-289 "The pick of the rule panel holds nothing undiscovered, and what is discovered but may not be picked stands greyed with its reason"
  const dead = actionCells(running(DEAD_ZONE, ENCHANTING_BOUGHT));
  const ravine = actionCells(running(RAVINE, ENCHANTING_BOUGHT));

  for (const kind of ENCHANTINGS) {
    assert.deepEqual(standing(dead, kind), [true, SUPPRESSED], kind);
    assert.deepEqual(standing(ravine, kind), [false, null], kind);
  }
});

// Catches the reason of the map standing before the reason of the branch, and a bought branch action of
// a suppressed skill read as not bought or left open.
test("on Martwa strefa „Zawierucha” reads „gałąź niewykupiona” while its branch is not bought, and „wygaszone na tej mapie” once it is", () => {
  // decision: D-289 "The pick of the rule panel holds nothing undiscovered, and what is discovered but may not be picked stands greyed with its reason: a branch action the character of the map run has not bought, „gałąź niewykupiona”; such an action while the game holds no map run, „wybierzesz w przejściu postaci, która ją kupiła”; „Idź”, „Zbierz”, „Obchód”, „Tu leży mniej niż” and „Zapas poniżej” with no target to point at, „nie znasz jeszcze celu”; a discovered target absent from the map of the map run, „nie ma go na tej mapie”; and an action of a character skill that the map of the map run suppresses (D-120), „wygaszone na tej mapie”, or „gałąź niewykupiona” where it is also a branch action the character of the map run has not bought."
  const unbought = actionCells(running(DEAD_ZONE));
  const bought = actionCells(
    running(DEAD_ZONE, { gustSpell: { galeOpening: 1 } }),
  );

  assert.deepEqual(standing(unbought, "gale"), [true, NOT_BOUGHT]);
  assert.deepEqual(standing(bought, "gale"), [true, SUPPRESSED]);
});

// Catches the reason of the map standing before the reason of a missing target, which would hide from the
// player that nothing is known to point at.
test("on Martwa strefa „Wyczuj” with no resource known reads „nie znasz jeszcze celu”, and „Otul”, which takes no target, „wygaszone na tej mapie”", () => {
  // decision: D-289 "An action of a character skill that the map of the map run suppresses and that has no target to point at stands greyed with „nie znasz jeszcze celu”, not with „wygaszone na tej mapie”."
  const state = running(DEAD_ZONE);
  const cells = actionCells({
    ...state,
    understanding: { ...state.understanding, items: [] },
  });

  assert.deepEqual(standing(cells, "sense"), [true, NO_TARGET]);
  assert.deepEqual(standing(cells, "wrap"), [true, SUPPRESSED]);
});

// Catches the reason of the map read outside a map run or on a map that suppresses nothing.
test("outside a map run and on Las — jar the spells stand open, and „Zawierucha” keeps the reason of its branch", () => {
  // decision: D-289 "While the game holds no map run every discovered target may be picked, the actions of combat may be picked outside combat too"
  const outside = actionCells(ready());
  const ravine = actionCells(running(RAVINE));

  for (const kind of SPELLS) {
    assert.deepEqual(standing(outside, kind), [false, null], kind);
    assert.deepEqual(standing(ravine, kind), [false, null], kind);
  }
  assert.deepEqual(standing(outside, "gale"), [true, NO_RUN]);
  assert.deepEqual(standing(ravine, "gale"), [true, NOT_BOUGHT]);
});

// Catches the minutes or the price of an action lessened by a bought branch of a skill the map
// suppresses, beside the action and in its cell of the pick, and a branch lost on a map that
// suppresses nothing.
test("on Martwa strefa the minutes and prices of the spells are those without the bought branches of their trees, while on Las — jar the branches count", () => {
  // decision: D-120 "On a map whose data list a character skill as suppressed, a character in a map run there uses neither the actions of that skill nor its branches, though it has them, as if the skill did not stand among the predispositions of its archetype, and a program rule with such an action is passed over as a rule outside the repertoire (D-126)."
  const ranks = {
    flameSpell: { quickHand: 2, cleanFlame: 1 },
    wrapSpell: { cheaperWrap: 2 },
  };
  const shown = (state) => ({
    lightCampfireTime: actionTime(state, "lightCampfire"),
    lightItemTime: actionTime(state, "lightItem"),
    lightCampfirePrice: actionPriceText(state, "lightCampfire"),
    wrapPrice: actionPriceText(state, "wrap"),
    lightCampfireCell: actionCells(state).lightCampfire.label,
  });

  assert.deepEqual(shown(running(DEAD_ZONE, ranks)), {
    lightCampfireTime: "5 min",
    lightItemTime: "5 min",
    lightCampfirePrice: "2 patyki, 10 energii natury",
    wrapPrice: "25 energii natury",
    lightCampfireCell: "Zapal — ognisko (2 patyki, 10 energii natury)",
  });
  assert.deepEqual(shown(running(RAVINE, ranks)), {
    lightCampfireTime: "3 min",
    lightItemTime: "3 min",
    lightCampfirePrice: "10 energii natury",
    wrapPrice: "15 energii natury",
    lightCampfireCell: "Zapal — ognisko (10 energii natury)",
  });
});
