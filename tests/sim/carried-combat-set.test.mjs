// What the carrying of a game of version 27 or 28 gives of the spells „Żar” and „Szron” and of the basic set of
// combat, by the creatures the Understanding holds: a bear brings the spells, any creature brings the set
// (D-206, D-548, D-143). The documents are those of versions 27 and 28 of
// `carried-documents.mjs`, their Understanding changed for each case.
// invariant: saved-game-reader
import assert from "node:assert/strict";
import { test } from "node:test";
import { carriedSave } from "../../dist/browser/sim/carried-save.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { DOCUMENT_OF_27, DOCUMENT_OF_28 } from "./carried-documents.mjs";

/** The real moment of the carrying, after the save of both documents. */
const NOW = 1_760_000_100_000;

/** The basic set of combat (D-143) and the trees its actions grow, by list of the Understanding. */
const SET = {
  actions: ["strike", "kick", "dodge", "spark", "gust", "equip"],
  conditions: ["healthBelow", "opponentHealthBelow", "emptyPlace"],
  trees: ["oneHandedCombat", "kicking", "dodging", "sparkSpell", "gustSpell"],
};

/** The spells the bear's attack reveals and their trees, each the skill of the mage of the same name. */
const SPELLS = {
  actions: ["ember", "frost"],
  trees: ["emberSpell", "frostSpell"],
};

/**
 * The carried game of `older` holding `creatures` in its Understanding and, where `set` is false,
 * nothing of the set of combat: no entry of it and no practice in its trees, which would bring a tree
 * by itself (D-548).
 */
function carriedKnowing(older, creatures, set) {
  const document = structuredClone(older);
  const { understanding, team } = document.game;
  understanding.creatures = creatures;
  for (const [list, ids] of Object.entries(SET)) {
    const held = understanding[list].filter((id) => !ids.includes(id));
    understanding[list] = set ? [...held, ...ids] : held;
  }
  if (!set)
    for (const character of team.characters)
      for (const tree of SET.trees) delete character.skills[tree];
  const answer = carriedSave(document, NOW);
  assert.equal(answer.kind, "carried");
  assert.equal(loadSavedGame(savedGame(answer.state)).ok, true);
  return answer.state;
}

/** How often the Understanding of `state` holds each id of `entries`, list by list. */
function counts(state, entries) {
  return Object.fromEntries(
    Object.entries(entries).map(([list, ids]) => [
      list,
      ids.map((id) => state.understanding[list].filter((x) => x === id).length),
    ]),
  );
}

/** `entries` with `count` in the place of each id. */
const each = (entries, count) =>
  Object.fromEntries(
    Object.entries(entries).map(([list, ids]) => [list, ids.map(() => count)]),
  );

const mages = (state) =>
  state.team.characters.filter((c) => c.archetypeId === "elementalMage");

for (const older of [DOCUMENT_OF_27, DOCUMENT_OF_28]) {
  test(`a game of version ${older.version} that knows the bear and no wolf is carried with both spells, the whole set of combat, their trees and both new skills of each mage`, () => {
    // decision: D-548 "An attack of any creature (D-128) is such an event of an entry too, and any creature the Understanding holds proves it."
    const state = carriedKnowing(older, ["bear"], false);
    assert.deepEqual(counts(state, SPELLS), each(SPELLS, 1));
    assert.deepEqual(counts(state, SET), each(SET, 1));
    assert.equal(mages(state).length, 2);
    for (const mage of mages(state))
      for (const skill of SPELLS.trees)
        assert.deepEqual(mage.skills[skill], { practice: 0, ranks: {} }, skill);
  });

  test(`a game of version ${older.version} that knows the wolf and the set of combat is carried with the set as it was and with neither spell`, () => {
    const state = carriedKnowing(older, ["wolf"], true);
    assert.deepEqual(counts(state, SET), each(SET, 1));
    assert.deepEqual(counts(state, SPELLS), each(SPELLS, 0));
  });

  test(`a game of version ${older.version} that knows no creature is carried with neither the spells nor the set of combat`, () => {
    const state = carriedKnowing(older, [], false);
    assert.deepEqual(counts(state, SET), each(SET, 0));
    assert.deepEqual(counts(state, SPELLS), each(SPELLS, 0));
  });
}
