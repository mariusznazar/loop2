// The sign of the announced move at the condition „Przeciwnik szykuje” (D-1243) on jsdom through
// tests/view/page-document.mjs (D-264): in the rows of the list of rules and the header of a group, in
// the rows of the editing of a condition, in the choice of the variables of a function and in the lines
// of a folded use of a function. The size, the colours and the line break are the browser check's (D-88).
import { assert, inAct, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { send } from "../../dist/browser/sim/game.js";
import { groupContent } from "../../dist/browser/sim/variable-edits.js";
import { RuleListView } from "../../dist/browser/view/rule-list.js";
import { RulePanelView } from "../../dist/browser/view/rule-panel.js";
import { VariableChoice } from "../../dist/browser/view/variable-choice.js";
import {
  ALWAYS,
  EXPLORE,
  all,
  any,
  functionOf,
  gameWith,
  programOf,
  rule,
  saved,
} from "../sim/function-fixture.mjs";
import { newKnowingGame } from "../sim/understanding-fixture.mjs";
import { wired } from "./function-panel.mjs";

const prepares = (move) => ({ kind: "opponentPrepares", move });

const PROGRAM = programOf([
  rule(1, prepares("blow"), EXPLORE),
  rule(2, all(prepares("strongBlow"), prepares("guard")), EXPLORE),
  rule(3, ALWAYS, EXPLORE),
]);
PROGRAM.groups[0].condition = prepares("guard");

/**
 * The signs of `element`, each as its file, its classes, whether a reader of the screen skips it, and
 * the words of the element that holds it together with them.
 */
const signsOf = (element) =>
  [...element.querySelectorAll(".announced-sign")].map((sign) => [
    /icons\/(.*)\.svg/.exec(sign.getAttribute("style"))[1],
    sign.getAttribute("class"),
    sign.getAttribute("aria-hidden"),
    sign.parentElement.textContent,
    sign.parentElement.firstChild === sign,
  ]);

const sign = (file, words) => [
  file,
  "game-icon announced-sign",
  "true",
  words,
  true,
];
const BLOW = sign("blow-sign", "zwykły cios");
const STRONG = sign("strong-blow-sign", "mocny cios");
const GUARD = sign("guard-sign", "obronę");

async function drawn({ root }, component, props) {
  const element = root.ownerDocument.createElement("div");
  root.append(element);
  const react = createRoot(element);
  await inAct(() =>
    flushSync(() => react.render(createElement(component, props))),
  );
  return element;
}

const ignore = () => {};

// Breaks: a sign missing from a row or a header, the sign of another kind, a plate under it, a sign
// read out, a sign apart from its words or after them, and words of the sentence lost or repeated.
test("the row of a rule and the header of a group draw the sign of each announced move before its words", async () => {
  // decision: D-1243 "Each kind of move has a coloured sign of its own, and the same sign stands at the condition"
  await withPage(async (page) => {
    const element = await drawn(page, RuleListView, {
      state: newKnowingGame(),
      program: PROGRAM,
      counts: null,
      folded: [],
      open: null,
      onCommit: ignore,
      onOpen: ignore,
      onFoldedChange: ignore,
    });
    const condition = (id) =>
      element.querySelector(`[data-rule="${id}"] .rule-condition`);
    assert.deepEqual(signsOf(condition(1)), [BLOW]);
    assert.equal(condition(1).textContent, "Przeciwnik szykuje: zwykły cios");
    assert.deepEqual(signsOf(condition(2)), [STRONG, GUARD]);
    assert.equal(
      condition(2).textContent,
      "Przeciwnik szykuje: mocny cios i Przeciwnik szykuje: obronę",
    );
    assert.deepEqual(signsOf(condition(3)), []);
    assert.deepEqual(signsOf(element.querySelector(".rule-list-condition")), [
      GUARD,
    ]);
  });
});

// Breaks: the rows of the editing of a condition drawn without the sign.
test("each row of the editing of a condition draws the sign of its move", async () => {
  // decision: D-1243 "Each kind of move has a coloured sign of its own, and the same sign stands at the condition"
  await withPage(async (page) => {
    const element = await drawn(page, RulePanelView, {
      state: newKnowingGame(),
      program: PROGRAM,
      open: { groupId: 1, ruleId: 2 },
      copy: false,
      onCommit: ignore,
      onClose: ignore,
    });
    const rows = [...element.querySelectorAll(".condition-row-place")].filter(
      (each) => each.classList.contains("condition-body"),
    );
    assert.deepEqual(rows.map(signsOf), [[STRONG], [GUARD]]);
  });
});

// Breaks: a sentence of the choice of variables that draws the words of the move with no sign.
test("the rules on which variables are chosen draw the sign of the move", async () => {
  // decision: D-1243 "Each kind of move has a coloured sign of its own, and the same sign stands at the condition"
  await withPage(async (page) => {
    const content = groupContent(
      programOf([
        rule(1, all(prepares("strongBlow"), prepares("blow")), EXPLORE),
      ]).groups[0],
    );
    const element = await drawn(page, VariableChoice, {
      before: content,
      back: "Grupa",
      title: "Nowa funkcja",
      make: "Utwórz funkcję",
      onMake: ignore,
      onGiveUp: ignore,
    });
    const words = element.querySelector(".variable-choice-words");
    assert.deepEqual(signsOf(words), [STRONG, BLOW]);
  });
});

// Breaks: the lines „teraz:” and „potem:” of a folded use left as one string with no sign.
test("the line of a rule inside a folded function draws the sign of the move", async () => {
  // decision: D-1243 "Each kind of move has a coloured sign of its own, and the same sign stands at the condition"
  await withPage(async (page) => {
    const held = functionOf(5, "Obrona", [
      rule(1, any(prepares("blow"), ALWAYS), EXPLORE),
    ]);
    const game = gameWith(
      [saved(1, "A", programOf([rule(1, ALWAYS, { use: 5, values: {} })]))],
      [held],
    );
    const sent = send(
      game,
      { mapId: "forest", characterId: 1 },
      1760000000000,
    ).state;
    const { root } = await wired(page, sent, "run");
    const line = root.querySelector('[data-rule="1"] .rule-use-line');
    assert.deepEqual(signsOf(line), [BLOW]);
    assert.equal(
      line.textContent,
      "teraz: 1. Przeciwnik szykuje: zwykły cios lub Zawsze → Eksploruj",
    );
  });
});
