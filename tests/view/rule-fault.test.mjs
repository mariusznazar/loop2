// The mark of a rule that surely will not start and its explanation under the row (D-305), drawn by the
// rule list on jsdom through tests/view/page-document.mjs (D-264). The faults come in as props here; where
// they come from is tests/sim/fault-marks.test.mjs's. jsdom does not press a button on Enter or Space, so
// the keyboard and the touch field are the browser walk's, and so is the drag that a press on the mark
// must not start.
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { newKnowingGame } from "../sim/understanding-fixture.mjs";
import { RuleListView } from "../../dist/browser/view/rule-list.js";

const rule = (id, condition, action) => ({ id, condition, action });
const EXPLORE = { kind: "explore" };
const ALWAYS = { kind: "always" };

/** One group „Pierwsza” with rules 1 and 2, and a group „Druga” with rule 3. */
function twoGroups() {
  return {
    groups: [
      {
        id: 1,
        name: "Pierwsza",
        condition: ALWAYS,
        rules: [rule(1, ALWAYS, EXPLORE), rule(2, ALWAYS, EXPLORE)],
      },
      {
        id: 2,
        name: "Druga",
        condition: ALWAYS,
        rules: [rule(3, ALWAYS, EXPLORE)],
      },
    ],
    tripPlan: { take: [], bring: [] },
    nextGroupId: 3,
    nextRuleId: 4,
  };
}

/** Rule 2 is covered by rule 1, which is above it and holds the condition „Zawsze”. */
const COVERED_BY_1 = { kind: "covered", by: 1 };
/** Rule 2 can never start: the stock of sticks may not be below 4 and at least 6 at once. */
const CONTRADICTION = {
  kind: "contradictory",
  plain: {
    condition: { kind: "itemBelow", item: "stick", value: 4 },
    place: "rule",
  },
  opposite: {
    condition: { kind: "itemBelow", item: "stick", value: 6, opposite: true },
    place: "rule",
  },
};

function drawnIn(page, handlers, props) {
  const element = page.ownerDocument.createElement("div");
  const root = createRoot(element);
  const update = (next) =>
    flushSync(() =>
      root.render(createElement(RuleListView, { ...next, ...handlers })),
    );
  update(props);
  return { element, update };
}

async function mount({ root }, faults) {
  const calls = [];
  const handlers = {
    onCommit: (next, move) => calls.push(["commit", next, move]),
    onOpen: (target) => calls.push(["open", target]),
    onFoldedChange: (folded) => calls.push(["folded", folded]),
  };
  const props = {
    state: newKnowingGame(),
    program: twoGroups(),
    counts: null,
    folded: [],
    faults,
    name: "Ala",
  };
  let list = null;
  await inAct(() => {
    list = drawnIn(root, handlers, props);
    root.append(list.element);
  });
  return { ...list, calls, props };
}

const rowOf = (element, id) => element.querySelector(`[data-rule="${id}"]`);
const markIn = (row) => row?.querySelector("button") ?? null;
/** The explanation drawn right after the row of `id`, or null where none stands. */
const explanationAfter = (element, id) => {
  const next = rowOf(element, id)?.nextElementSibling ?? null;
  return next?.classList.contains("rule-fault-explain") ? next : null;
};

test("a plain rule with a fault shows its mark as the only button of its row", async () =>
  // decision: D-288 "The mark of D-305, a row's only button, unfolds its explanation under the row, opening no editing."
  withPage(async (page) => {
    const { element } = await mount(page, { 2: COVERED_BY_1 });
    const mark = markIn(rowOf(element, 2));
    assert.ok(mark, "rule 2 shows a mark");
    assert.equal(mark.textContent, "!");
    assert.equal(
      mark.getAttribute("aria-label"),
      "Dlaczego ta reguła nie ruszy",
    );
    assert.equal(mark.getAttribute("aria-expanded"), "false");
    assert.equal(rowOf(element, 2).querySelectorAll("button").length, 1);
    assert.equal(markIn(rowOf(element, 1)), null, "rule 1 has no mark");
  }));

test("a click on the mark unfolds the explanation under its row and opens no editing", async () =>
  // decision: D-288 "The mark of D-305, a row's only button, unfolds its explanation under the row, opening no editing."
  // decision: D-306 "A click on the mark of a rule that surely will not start (D-305) is the one click on a rule's row that opens no editing."
  withPage(async (page) => {
    const { element, calls } = await mount(page, { 2: COVERED_BY_1 });
    assert.equal(explanationAfter(element, 2), null);
    await inAct(() => press(markIn(rowOf(element, 2))));
    const explanation = explanationAfter(element, 2);
    assert.ok(explanation, "the explanation follows the row of rule 2");
    assert.ok(
      explanation.textContent.startsWith(
        "Do tej reguły postać nie dojdzie. Wyżej stoi „Zawsze → ",
      ),
      explanation.textContent,
    );
    assert.equal(
      markIn(rowOf(element, 2)).getAttribute("aria-expanded"),
      "true",
    );
    assert.deepEqual(
      calls.filter((call) => call[0] === "open"),
      [],
      "the mark opens no editing",
    );
    await inAct(() =>
      press(rowOf(element, 2).querySelector(".rule-condition")),
    );
    assert.deepEqual(
      calls.filter((call) => call[0] === "open"),
      [["open", { groupId: 1, ruleId: 2 }]],
      "a click beside the mark opens the editing",
    );
  }));

test("a second click on the mark folds the explanation again", async () =>
  withPage(async (page) => {
    const { element } = await mount(page, { 2: COVERED_BY_1 });
    await inAct(() => press(markIn(rowOf(element, 2))));
    await inAct(() => press(markIn(rowOf(element, 2))));
    assert.equal(explanationAfter(element, 2), null);
    assert.equal(
      markIn(rowOf(element, 2)).getAttribute("aria-expanded"),
      "false",
    );
  }));

test("only one explanation stands unfolded at a time", async () =>
  withPage(async (page) => {
    const { element } = await mount(page, {
      2: COVERED_BY_1,
      3: CONTRADICTION,
    });
    await inAct(() => press(markIn(rowOf(element, 2))));
    await inAct(() => press(markIn(rowOf(element, 3))));
    assert.equal(explanationAfter(element, 2), null);
    const explanation = explanationAfter(element, 3);
    assert.equal(
      explanation?.textContent,
      "Ta reguła nigdy nie ruszy. Zapas patyków nie może być naraz poniżej 4 i co najmniej 6.",
    );
    assert.equal(element.querySelectorAll(".rule-fault-explain").length, 1);
  }));

test("an explanation unfolded follows a change of the numbers", async () =>
  withPage(async (page) => {
    const shown = await mount(page, { 3: CONTRADICTION });
    await inAct(() => press(markIn(rowOf(shown.element, 3))));
    const changed = {
      ...CONTRADICTION,
      plain: {
        condition: { kind: "itemBelow", item: "stick", value: 2 },
        place: "rule",
      },
    };
    await inAct(() => shown.update({ ...shown.props, faults: { 3: changed } }));
    assert.equal(
      explanationAfter(shown.element, 3)?.textContent,
      "Ta reguła nigdy nie ruszy. Zapas patyków nie może być naraz poniżej 2 i co najmniej 6.",
    );
  }));

test("the explanation goes when its mark goes", async () =>
  withPage(async (page) => {
    const shown = await mount(page, { 3: CONTRADICTION });
    await inAct(() => press(markIn(rowOf(shown.element, 3))));
    await inAct(() => shown.update({ ...shown.props, faults: {} }));
    assert.equal(rowOf(shown.element, 3).querySelector("button"), null);
    assert.equal(shown.element.querySelector(".rule-fault-explain"), null);
  }));
