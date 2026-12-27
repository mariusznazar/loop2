// The mark of a folded group and „Pokaż obie reguły” in the explanation of a rule's fault (D-305, D-811),
// drawn by the rule list on jsdom through tests/view/page-document.mjs (D-264). The faults come in as props
// here, as in tests/view/rule-fault.test.mjs; the line's look, the scroll and the touch field are the
// browser walk's, since jsdom lays nothing out.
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

/** Group 1 „Pierwsza” with rules 1 and 2; group 2 „Druga” with rule 3. */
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

/** Rule 2 is covered by rule 1 above it. */
const COVERED_BY_1 = { kind: "covered", by: 1 };
/** Rule 3 is a threshold whose gathering rule is rule 1. */
const THRESHOLD_BY_1 = {
  kind: "threshold",
  item: "stick",
  needed: 6,
  neededBy: "rule",
  gatherer: 1,
  below: 4,
};
/** Rule 3 can never start. */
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

const BOTH = "Pokaż obie reguły";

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

async function mount({ root }, faults, folded = []) {
  const calls = [];
  const handlers = {
    onCommit: (next, move) => calls.push(["commit", next, move]),
    onOpen: (target) => calls.push(["open", target]),
    onFoldedChange: (next) => calls.push(["folded", next]),
  };
  const props = {
    state: newKnowingGame(),
    program: twoGroups(),
    counts: null,
    folded,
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
const headerOf = (element, groupId) =>
  element.querySelector(`[data-group="${groupId}"] .rule-list-header`);
/** The mark of a folded group's header, or null where none stands. */
const groupMarkOf = (element, groupId) =>
  headerOf(element, groupId)?.querySelector(".rule-fault-mark button") ?? null;
/** The explanation drawn right after the row of `id`, or null where none stands. */
const explanationAfter = (element, id) => {
  const next = rowOf(element, id)?.nextElementSibling ?? null;
  return next?.classList.contains("rule-fault-explain") ? next : null;
};
const bothButtonOf = (explanation) =>
  [...(explanation?.querySelectorAll("button") ?? [])].find(
    (each) => each.textContent === BOTH,
  ) ?? null;

test("a folded group with a faulty rule shows the mark in its header", async () =>
  // decision: D-295 "While one of its program rules has the mark of a rule that surely will not start (D-305), its header shows that mark too, and a click on it opens no editing and unfolds the group, as otherwise only the collapser of the header does (D-500), with the explanation of the first rule from the top that has the mark."
  withPage(async (page) => {
    const { element } = await mount(page, { 2: COVERED_BY_1 }, [1]);
    const mark = groupMarkOf(element, 1);
    assert.ok(mark, "the folded group 1 shows a mark");
    assert.equal(mark.textContent, "!");
    assert.equal(groupMarkOf(element, 2), null, "group 2 has no fault");
  }));

test("an unfolded group shows no mark in its header", async () =>
  withPage(async (page) => {
    const { element } = await mount(page, { 2: COVERED_BY_1 }, []);
    assert.equal(groupMarkOf(element, 1), null);
    assert.ok(markIn(rowOf(element, 2)), "the rule keeps its own mark");
  }));

test("a click on the group's mark unfolds the group and the explanation of its first faulty rule", async () =>
  // decision: D-295 "While one of its program rules has the mark of a rule that surely will not start (D-305), its header shows that mark too, and a click on it opens no editing and unfolds the group, as otherwise only the collapser of the header does (D-500), with the explanation of the first rule from the top that has the mark."
  withPage(async (page) => {
    const { element, calls } = await mount(page, { 2: COVERED_BY_1 }, [1]);
    await inAct(() => press(groupMarkOf(element, 1)));
    assert.deepEqual(
      calls.filter((call) => call[0] === "folded"),
      [["folded", []]],
      "the group unfolds",
    );
    assert.deepEqual(
      calls.filter((call) => call[0] === "open"),
      [],
      "the mark opens no editing",
    );
  }));

test("after the group unfolds, its explanation stands under the first faulty rule", async () =>
  // decision: D-295 "While one of its program rules has the mark of a rule that surely will not start (D-305), its header shows that mark too, and a click on it opens no editing and unfolds the group, as otherwise only the collapser of the header does (D-500), with the explanation of the first rule from the top that has the mark."
  withPage(async (page) => {
    const faults = { 1: CONTRADICTION, 2: COVERED_BY_1 };
    const shown = await mount(page, faults, [1]);
    assert.equal(
      headerOf(shown.element, 1).querySelectorAll(".rule-fault-mark").length,
      1,
      "one mark for the two faulty rules",
    );
    await inAct(() => press(groupMarkOf(shown.element, 1)));
    await inAct(() => shown.update({ ...shown.props, folded: [] }));
    assert.ok(explanationAfter(shown.element, 1), "rule 1 explains its fault");
    assert.equal(explanationAfter(shown.element, 2), null);
    assert.equal(groupMarkOf(shown.element, 1), null);
  }));

test("a covered rule's explanation offers „Pokaż obie reguły”", async () =>
  withPage(async (page) => {
    const shown = await mount(page, { 2: COVERED_BY_1 });
    await inAct(() => press(markIn(rowOf(shown.element, 2))));
    assert.ok(bothButtonOf(explanationAfter(shown.element, 2)));
  }));

test("a threshold's explanation offers „Pokaż obie reguły”", async () =>
  withPage(async (page) => {
    const shown = await mount(page, { 3: THRESHOLD_BY_1 });
    await inAct(() => press(markIn(rowOf(shown.element, 3))));
    assert.ok(bothButtonOf(explanationAfter(shown.element, 3)));
  }));

test("a contradictory rule's explanation offers no „Pokaż obie reguły”", async () =>
  withPage(async (page) => {
    const shown = await mount(page, { 3: CONTRADICTION });
    await inAct(() => press(markIn(rowOf(shown.element, 3))));
    assert.equal(bothButtonOf(explanationAfter(shown.element, 3)), null);
  }));

test("„Pokaż obie reguły” sets the rule and its cause apart, and only them", async () =>
  // decision: D-811 "„Pokaż obie reguły” in the explanation of the mark of a rule that surely will not start (D-305) sets the row of that rule and the row of the rule that is the cause apart with a line in `warning` inside the edge of each row, until the explanation is folded, and changes the background of neither row."
  withPage(async (page) => {
    const shown = await mount(page, { 2: COVERED_BY_1, 3: CONTRADICTION });
    await inAct(() => press(markIn(rowOf(shown.element, 2))));
    await inAct(() => press(bothButtonOf(explanationAfter(shown.element, 2))));
    assert.ok(rowOf(shown.element, 2).classList.contains("rule-apart"));
    assert.ok(rowOf(shown.element, 1).classList.contains("rule-apart"));
    assert.equal(
      rowOf(shown.element, 3).classList.contains("rule-apart"),
      false,
    );
  }));

test("„Pokaż obie reguły” unfolds the folded group of the cause", async () =>
  withPage(async (page) => {
    const shown = await mount(page, { 3: THRESHOLD_BY_1 }, [1, 2]);
    await inAct(() => press(groupMarkOf(shown.element, 2)));
    await inAct(() => shown.update({ ...shown.props, folded: [1] }));
    await inAct(() => press(bothButtonOf(explanationAfter(shown.element, 3))));
    const unfolds = shown.calls.filter((call) => call[0] === "folded");
    assert.deepEqual(unfolds.at(-1), ["folded", []]);
  }));

test("the setting apart goes when the explanation is folded", async () =>
  // decision: D-811 "„Pokaż obie reguły” in the explanation of the mark of a rule that surely will not start (D-305) sets the row of that rule and the row of the rule that is the cause apart with a line in `warning` inside the edge of each row, until the explanation is folded, and changes the background of neither row."
  withPage(async (page) => {
    const shown = await mount(page, { 2: COVERED_BY_1 });
    await inAct(() => press(markIn(rowOf(shown.element, 2))));
    await inAct(() => press(bothButtonOf(explanationAfter(shown.element, 2))));
    await inAct(() => press(markIn(rowOf(shown.element, 2))));
    assert.equal(
      rowOf(shown.element, 2).classList.contains("rule-apart"),
      false,
    );
    assert.equal(
      rowOf(shown.element, 1).classList.contains("rule-apart"),
      false,
    );
  }));
