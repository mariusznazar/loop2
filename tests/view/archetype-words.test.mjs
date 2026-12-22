// The word of an archetype in the game's sentences, read from the data and given in both letter
// cases: the word of the mage is „mag”, the word of the craftsman „rzemieślnik”, and the word of a map
// run's character is the word of the archetype the team's character of that run holds. The expected
// words are written out by hand from the data, so each case states the words it expects (D-73).
import assert from "node:assert/strict";
import { test } from "node:test";
import { createCharacter, send } from "../../dist/browser/sim/game.js";
import {
  archetypeWords,
  runnerWords,
} from "../../dist/browser/view/archetype-words.js";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

/** A map run of Las for the character „Ola” of `archetype`, sent from a game that knows everything. */
function runOf(archetype) {
  const team = createCharacter(
    withEdgeSolved(newKnowingGame()),
    "Ola",
    archetype,
  ).state;
  return send(team, { mapId: "forest", characterId: 1 }, 0).state;
}

test("the mage's word is „mag” in lower case and „Mag” with a capital first letter", () => {
  assert.deepEqual(archetypeWords("elementalMage"), {
    lower: "mag",
    capital: "Mag",
  });
});

test("the craftsman's word is „rzemieślnik” in lower case and „Rzemieślnik” with a capital first letter", () => {
  assert.deepEqual(archetypeWords("craftsman"), {
    lower: "rzemieślnik",
    capital: "Rzemieślnik",
  });
});

test("the words of a map run's character are those of the archetype of the team's character it is", () => {
  assert.deepEqual(runnerWords(runOf("craftsman")), {
    lower: "rzemieślnik",
    capital: "Rzemieślnik",
  });
  assert.deepEqual(runnerWords(runOf("elementalMage")), {
    lower: "mag",
    capital: "Mag",
  });
});
