// What the player reads of the signposts of a journey: the picks of „Wędruj” and of the three
// conditions, the words of a rule, of the window of a discovery and of the sign at two lands.
// Importing the module must not touch the DOM.
import assert from "node:assert/strict";
import { test } from "node:test";
import { CONDITIONS } from "../../dist/browser/sim/data/conditions.js";
import { newUnderstanding } from "../../dist/browser/sim/understanding.js";
import { suggestedBy } from "../../dist/browser/view/action-suggestion.js";
import { ruleFaultWords } from "../../dist/browser/view/rule-fault-words.js";
import {
  actionTargetStep,
  conditionPickGroups,
  conditionTargetPick,
} from "../../dist/browser/view/rule-picks.js";
import {
  actionSentence,
  conditionSentence,
} from "../../dist/browser/view/rule-sentence.js";
import { discoveryText } from "../../dist/browser/view/status-row.js";
import { newKnowingGame } from "../sim/understanding-fixture.mjs";

const AWAY = { kind: "wander", away: true };
const WANDER = { kind: "wander" };
const opened = () => ({ ...newKnowingGame(), solvedMaps: ["forestDeep"] });
const chosen = (cells) => cells.filter((c) => c.chosen).map((c) => c.value);

test("step 2 of „Wędruj” asks where to wander once the journeys are open, and not before", () => {
  // decision: D-443 "A rule with „Wędruj” names no thing and says where it goes, „Gdziekolwiek” or „Dalej od obozu” (D-375), which step 2 of its pick asks for under „Dokąd wędrować?” once the journeys are open (D-1471)."
  for (const held of [WANDER, AWAY]) {
    const step = actionTargetStep(opened(), held);
    assert.equal(step.question, "Dokąd wędrować?");
    assert.deepEqual(
      step.cells.map((cell) => cell.label),
      ["Gdziekolwiek", "Dalej od obozu"],
    );
    assert.deepEqual(chosen(step.cells), [held.away ? "away" : "anywhere"]);
  }
  const closed = actionTargetStep(newKnowingGame(), WANDER);
  assert.equal(closed.takesTarget, false);
  // decision: D-443 "A rule that holds „Dalej od obozu” is asked it also where a reset closed the journeys, so that the player can turn it back."
  const held = actionTargetStep(newKnowingGame(), AWAY);
  assert.deepEqual(chosen(held.cells), ["away"]);
});

test("the rule writes „Gdziekolwiek” as „Wędruj” alone and the other direction after it", () => {
  // decision: D-443 "The rule, the chronicle and „Teraz” write the first as „Wędruj” alone and the second as „Wędruj — dalej od obozu”."
  assert.equal(actionSentence(WANDER), "Wędruj");
  assert.equal(actionSentence(AWAY), "Wędruj — dalej od obozu");
});

test("the three conditions of a journey close the group „Teren” and read as the editor writes them", () => {
  // decision: D-290 "„Odległość od obozu”, „Najdalej w tej podróży” and „Jestem w” stand in this order right after „Piec tutaj” at the end of Teren."
  const groups = conditionPickGroups(opened(), { kind: "always" });
  const terrain = groups.find((group) => group.id === "terrain");
  assert.deepEqual(
    terrain.cells.slice(-3).map((cell) => cell.value),
    ["campDistanceBelow", "farthestBelow", "inLand"],
  );
  assert.equal(
    conditionSentence({
      kind: "campDistanceBelow",
      value: 12,
      opposite: true,
    }),
    "Odległość od obozu co najmniej 12",
  );
  assert.equal(
    conditionSentence({ kind: "farthestBelow", value: 12, opposite: true }),
    "Najdalej w tej podróży co najmniej 12",
  );
  assert.equal(
    conditionSentence({ kind: "inLand", land: "wasteland" }),
    "Jestem w: Pustkowie",
  );
  assert.equal(CONDITIONS.inLand.directions, undefined);
  assert.deepEqual(
    conditionTargetPick(opened(), { kind: "inLand", land: "forest" }).map(
      (cell) => [cell.label, cell.chosen, cell.greyed],
    ),
    [
      ["Las", true, false],
      ["Pustkowie", false, false],
      ["Martwa strefa", false, false],
    ],
  );
});

test("„Odległość od obozu” opens the actions of moving and „Jestem w” suggests nothing", () => {
  // decision: D-988 "„Odległość od obozu” and „Najdalej w tej podróży” open the group „Ruch” of the pick of an action in either direction, and „Jestem w” suggests nothing."
  const below = { kind: "campDistanceBelow", value: 10 };
  const reached = { kind: "farthestBelow", value: 10 };
  for (const condition of [
    below,
    { ...below, opposite: true },
    reached,
    { ...reached, opposite: true },
  ])
    assert.deepEqual(suggestedBy(opened(), condition), { open: "move" });
  assert.equal(suggestedBy(opened(), { kind: "inLand", land: "forest" }), null);
});

test("the window of the solving names the new direction and the three conditions", () => {
  // decision: D-118 "The whole of „Wędruj” and the conditions „Odległość od obozu”, „Najdalej w tej podróży” and „Jestem w” enter and stay as „Idź — obóz” does."
  const sentence =
    "Odkryto: Wędruj — dalej od obozu, Idź — obóz. W regułach można teraz sprawdzić: Odległość od obozu, Najdalej w tej podróży, Jestem w.";
  const learned = (actions) => ({
    ...newUnderstanding(),
    actions,
    conditions: ["campDistanceBelow", "farthestBelow", "inLand"],
    archetypes: [],
  });
  assert.equal(discoveryText(learned(["walkToCamp"])), sentence);
  assert.equal(discoveryText(learned(["wander", "walkToCamp"])), sentence);
});

test("the sign at two lands names them, and says of a group and a rule what it says today", () => {
  // decision: D-1577 "The explanation says „Ta reguła nigdy nie ruszy. Postać nie może być naraz w dwóch krainach: Las i Pustkowie.”"
  const at = (land, place) => ({ condition: { kind: "inLand", land }, place });
  const words = (one, other) =>
    ruleFaultWords(
      { kind: "contradictory", lands: [one, other] },
      { name: "Ala", action: WANDER },
    );
  assert.equal(
    words(at("forest", "rule"), at("wasteland", "rule")),
    "Ta reguła nigdy nie ruszy. Postać nie może być naraz w dwóch krainach: Las i Pustkowie.",
  );
  assert.equal(
    words(at("forest", "group"), at("wasteland", "group")),
    "Ta reguła nigdy nie ruszy. W warunku jej grupy postać nie może być naraz w dwóch krainach: Las i Pustkowie.",
  );
  assert.equal(
    words(at("forest", "group"), at("wasteland", "rule")),
    "Ta reguła nigdy nie ruszy. Jej grupa działa przy warunku „Jestem w: Las”, a reguła przy warunku „Jestem w: Pustkowie”.",
  );
});
