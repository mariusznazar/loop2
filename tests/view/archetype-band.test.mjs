// The text of a discovery that holds an archetype, in the band and in the chronicle's entry of it:
// „Poznano: {archetyp}.” with the word the archetype's data gives (D-122, D-345, D-541), alone, after
// „Odkryto: …” and before „W regułach można teraz sprawdzić: …” where the same game minute discovered
// other things too. The words are compared as literals, never read back from the data under test.
import assert from "node:assert/strict";
import { test } from "node:test";
import { newGame } from "../../dist/browser/sim/game.js";
import { eventEntry } from "../../dist/browser/view/chronicle-entries.js";
import { discoveryText } from "../../dist/browser/view/status-row.js";
import { completeRevelation } from "../sim/understanding-fixture.mjs";

test("a discovery of an archetype alone is the whole text „Poznano: rzemieślnik.”", () => {
  // decision: D-541 "The band of that discovery reads „Poznano: {archetyp}” (D-122)."
  // decision: D-122 "At the discovery of an archetype (D-541) the band says „Poznano: {archetyp}.”"
  assert.equal(
    discoveryText(completeRevelation({ archetypes: ["craftsman"] })),
    "Poznano: rzemieślnik.",
  );
});

test("the archetype's sentence stands after „Odkryto: …” and before „W regułach …” where the same minute discovered other things too", () => {
  // decision: D-122 "Where the same game minute discovered other things too, that sentence stands after „Odkryto: …” and before „W regułach można teraz sprawdzić: …”, each of them closed with a full stop."
  assert.equal(
    discoveryText(
      completeRevelation({
        actions: ["explore"],
        conditions: ["awayFromCampfire"],
        archetypes: ["craftsman"],
      }),
    ),
    "Odkryto: Eksploruj. Poznano: rzemieślnik. W regułach można teraz sprawdzić: Ognisko tutaj.",
  );
});

test("the chronicle's entry of the discovery of an archetype holds the same text, with the discovery's minute and role", () => {
  // decision: D-345 "The discoveries of one game minute give one entry of the chronicle holding the whole text of the band of that discovery without its buttons"
  const entry = eventEntry(
    {
      kind: "discovered",
      minute: 7,
      ...completeRevelation({ archetypes: ["craftsman"] }),
    },
    newGame(),
  );
  assert.deepEqual(entry, {
    kind: "discovery",
    minute: 7,
    text: "Poznano: rzemieślnik.",
    role: "discovery",
  });
});
