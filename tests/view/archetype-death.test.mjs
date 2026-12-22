// The texts of a character's death begin with the word of the character's archetype (D-334, D-344,
// D-368, D-147): the row „Teraz”, the entry of the chronicle and the title of the end-of-run window
// read „Rzemieślnik zamarzł”, „Rzemieślnik umarł z głodu” or „Rzemieślnik zginął w walce” for a craftsman,
// and „Mag …” for the mage as before. The expected words are written out by hand (D-73).
import assert from "node:assert/strict";
import { test } from "node:test";
import { createCharacter, send } from "../../dist/browser/sim/game.js";
import { archetypeWords } from "../../dist/browser/view/archetype-words.js";
import { eventEntry } from "../../dist/browser/view/chronicle-entries.js";
import { endTitle } from "../../dist/browser/view/end-window-lines.js";
import { nowRows } from "../../dist/browser/view/now-lines.js";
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

/** The map run of `archetype` after the death of `cause` at game minute 312. */
function diedOf(archetype, cause) {
  const state = runOf(archetype);
  return {
    ...state,
    run: { ...state.run, minute: 312, death: { minute: 312, cause } },
  };
}

const CAUSES = ["cold", "hunger", "combat"];

// Catches the mage's words in the row „Teraz” after a craftsman's death, or the lower-case word in place
// of the capital one at the start of the row.
test("Teraz after a craftsman's death begins with „Rzemieślnik”, for each of the three causes", () => {
  // decision: D-334 "After the end of the map run it holds no bar either: after a completion it reads the completion text D-132 gives, and after a character's death the cause of the death in the role `text`"
  const craftsman = archetypeWords("craftsman");
  const said = CAUSES.map((cause) => {
    const rows = nowRows(
      { now: { kind: "death", cause }, next: { kind: "none" } },
      diedOf("craftsman", cause).run.copy.program,
      false,
      craftsman,
    );
    assert.equal(rows.now.role, "text", cause);
    return rows.now.text;
  });
  assert.deepEqual(said, [
    "Rzemieślnik zamarzł",
    "Rzemieślnik umarł z głodu",
    "Rzemieślnik zginął w walce",
  ]);
});

// Catches a title that keeps the mage's words after a craftsman's death, or a title in another role.
test("the title of the window after a craftsman's death is „Rzemieślnik” and the cause, in text-strong", () => {
  // decision: D-368 "When a manual map run ends in a character's death or a completion, the end-of-run window opens of itself over the screen of the map run"
  const said = CAUSES.map((cause) => endTitle(diedOf("craftsman", cause)));
  assert.deepEqual(said, [
    { text: "Rzemieślnik zamarzł", role: "text-strong" },
    { text: "Rzemieślnik umarł z głodu", role: "text-strong" },
    { text: "Rzemieślnik zginął w walce", role: "text-strong" },
  ]);
});

// Catches a chronicle entry of a craftsman's death that keeps the mage's words.
test("the entry of a craftsman's death in the chronicle is „Rzemieślnik” and the cause, of the kind Świat", () => {
  // decision: D-344 "Besides the kinds D-338 gives, the chronicle holds the kind „Świat”, with a filter of its own:"
  const said = CAUSES.map((cause) =>
    eventEntry(
      { kind: "characterDied", minute: 312, cause },
      diedOf("craftsman", cause),
    ),
  );
  assert.deepEqual(said, [
    { kind: "world", minute: 312, text: "Rzemieślnik zamarzł", role: "text" },
    {
      kind: "world",
      minute: 312,
      text: "Rzemieślnik umarł z głodu",
      role: "text",
    },
    {
      kind: "world",
      minute: 312,
      text: "Rzemieślnik zginął w walce",
      role: "text",
    },
  ]);
});

// Catches a change of the mage's texts, which the expected words of the mage's tests keep.
test("after a mage's death the row, the title and the entry still say „Mag” and the cause", () => {
  // decision: D-334 "After the end of the map run it holds no bar either: after a completion it reads the completion text D-132 gives, and after a character's death the cause of the death in the role `text`"
  const mage = archetypeWords("elementalMage");
  const row = nowRows(
    { now: { kind: "death", cause: "cold" }, next: { kind: "none" } },
    diedOf("elementalMage", "cold").run.copy.program,
    false,
    mage,
  );
  assert.equal(row.now.text, "Mag zamarzł");
  assert.equal(endTitle(diedOf("elementalMage", "cold")).text, "Mag zamarzł");
  assert.equal(
    eventEntry(
      { kind: "characterDied", minute: 312, cause: "cold" },
      diedOf("elementalMage", "cold"),
    ).text,
    "Mag zamarzł",
  );
});
