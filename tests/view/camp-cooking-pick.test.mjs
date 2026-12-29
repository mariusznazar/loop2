// The pick of the cookings in a camp program (D-992, D-196): „Ugotuj w garnku” stands greyed with „gałąź
// niewykupiona” until a character of the player bought „Duży garnek”, then open whoever the characters
// are; „Ugotuj” stands open as „Wytwórz” does. A map program outside a map run keeps its own reason. The
// expected values are written out from the decisions and the data, not computed from the code under test.
import assert from "node:assert/strict";
import { test } from "node:test";
import { createCharacter } from "../../dist/browser/sim/game.js";
import { actionPickGroups } from "../../dist/browser/view/rule-picks.js";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const NOT_BOUGHT = "gałąź niewykupiona";
const WITHOUT_RUN = "wybierzesz w przejściu postaci, która ją kupiła";

/** The knowing game of the player with characters of the given archetypes, none of them having bought a branch. */
function teamOf(...archetypes) {
  let state = withEdgeSolved(newKnowingGame());
  for (const [index, archetype] of archetypes.entries())
    state = createCharacter(state, `Osoba ${index + 1}`, archetype).state;
  return state;
}

/** `state` with the character at `index` having bought „Duży garnek”; `state` stays unchanged. */
function withBigPot(state, index) {
  return withCookingRanks(state, index, { bigPot: 1 });
}

/** `state` with the character at `index` holding the cooking ranks `ranks`; `state` stays unchanged. */
function withCookingRanks(state, index, ranks) {
  const characters = state.team.characters.map((character, each) =>
    each === index
      ? {
          ...character,
          skills: {
            ...character.skills,
            cooking: { practice: 0, ranks },
          },
        }
      : character,
  );
  return { ...state, team: { ...state.team, characters } };
}

/** The cell of a kind in the pick of actions of a program of `programKind`, flat over its groups. */
function actionCell(state, kind, programKind = "camp") {
  return actionPickGroups(state, { kind: "eat" }, programKind)
    .flatMap((group) => group.cells)
    .find((cell) => cell.value === kind);
}

test("„Ugotuj w garnku” stands greyed with „gałąź niewykupiona” in a camp program while no character bought „Duży garnek”", () => {
  // decision: D-289 "In the pick of a camp program „Ugotuj w garnku”, while it may not be picked there (D-196), stands greyed with „gałąź niewykupiona” and not with „wybierzesz w przejściu postaci, która ją kupiła”."
  // decision: D-196 "In the pick of a camp program (D-992) „Ugotuj w garnku” may be picked once any character of the player has bought „Duży garnek” (D-1026), and not before."
  const cell = actionCell(teamOf("craftsman", "cook"), "cookPot");
  assert.ok(cell, "the cell of „Ugotuj w garnku” stands in the camp pick");
  assert.equal(cell.greyed, true);
  assert.equal(cell.reason, NOT_BOUGHT);
});

test("„Ugotuj w garnku” stands open in a camp program once the first character bought „Duży garnek”", () => {
  // decision: D-196 "In the pick of a camp program (D-992) „Ugotuj w garnku” may be picked once any character of the player has bought „Duży garnek” (D-1026), and not before."
  const cell = actionCell(
    withBigPot(teamOf("craftsman", "cook"), 0),
    "cookPot",
  );
  assert.equal(cell.greyed, false);
  assert.equal(cell.reason, null);
});

test("„Ugotuj w garnku” stands open in a camp program once the second character bought „Duży garnek”", () => {
  // decision: D-196 "In the pick of a camp program (D-992) „Ugotuj w garnku” may be picked once any character of the player has bought „Duży garnek” (D-1026), and not before."
  const cell = actionCell(
    withBigPot(teamOf("craftsman", "cook"), 1),
    "cookPot",
  );
  assert.equal(cell.greyed, false);
  assert.equal(cell.reason, null);
});

test("after the branches are taken, „Ugotuj w garnku” stands greyed again with „gałąź niewykupiona”", () => {
  // decision: D-196 "In the pick of a camp program (D-992) „Ugotuj w garnku” may be picked once any character of the player has bought „Duży garnek” (D-1026), and not before."
  const reset = withCookingRanks(withBigPot(teamOf("cook"), 0), 0, {});
  const cell = actionCell(reset, "cookPot");
  assert.equal(cell.greyed, true);
  assert.equal(cell.reason, NOT_BOUGHT);
});

test("„Ugotuj” stands open in a camp program whoever the characters are, as „Wytwórz” does", () => {
  // decision: D-992 "Besides the actions and conditions above, a camp program holds „Ugotuj — {potrawa}” and „Ugotuj w garnku — {potrawa}” with every dish"
  const craftsmanOnly = actionCell(teamOf("craftsman"), "cookDish");
  assert.equal(craftsmanOnly.greyed, false);
  assert.equal(craftsmanOnly.reason, null);
  const noCharacter = actionCell(teamOf(), "cookDish");
  assert.equal(noCharacter.greyed, false);
  assert.equal(noCharacter.reason, null);
  const crafting = actionCell(teamOf(), "craft");
  assert.equal(crafting.greyed, false);
});

test("in a map program outside a map run „Ugotuj w garnku” keeps the reason of the branch the character did not buy", () => {
  const cell = actionCell(teamOf("cook"), "cookPot", "map");
  assert.equal(cell.greyed, true);
  assert.equal(cell.reason, WITHOUT_RUN);
});
