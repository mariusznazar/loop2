// The lines of rules and groups where an element the game no longer has stands (D-547, D-310): the
// sentence of a rule and of a group (`rule-sentence.ts`), the row and the header drawn with it
// (`rule-row.tsx`), the sentence over the editing and the question whether a condition holds a bracket
// (`rule-editing.tsx`), and the drawing of a bracket in the window of the tutorial (`tutorial-bracket.tsx`).
// Each element is judged in the simulation, so the judgements here are written by hand, as the
// simulation gives them for a rule that holds such an element. The look of the warning role is the
// browser check's (D-88); the stylesheet rule is read as text here. Rendering goes through
// `renderToStaticMarkup`, which needs no document, so the comparisons are of plain markup.
import { assert } from "./page-document.mjs";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { createElement, Fragment } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import {
  CONDITIONS,
  CONNECTIVES,
} from "../../dist/browser/sim/data/conditions.js";
import { newKnowingGame } from "../sim/understanding-fixture.mjs";
import {
  holdsBracket,
  ruleAsSentence,
} from "../../dist/browser/view/rule-editing.js";
import {
  GroupSection,
  SentenceParts,
} from "../../dist/browser/view/rule-row.js";
import {
  conditionParts,
  conditionSentence,
  groupSummary,
  ruleSentence,
} from "../../dist/browser/view/rule-sentence.js";
import { TutorialBracket } from "../../dist/browser/view/tutorial-bracket.js";

const ALWAYS = { kind: "always" };
const EXPLORE = { kind: "explore" };
const GONE_ACTION = { gone: "Wytwórz — tłuk" };
const GONE_CONDITION = { gone: "Zbierz — Mech" };
const WORDS = (name) => `nie działa w tej wersji: ${name}`;
const rule = (id, condition, action) => ({ id, condition, action });
const group = (id, condition, rules) => ({
  id,
  name: `Grupa ${id}`,
  condition,
  rules,
});

/** The judgement of the simulation for a rule that holds an element the game lacks (D-310). */
const judgedRule = (bar, reason) => ({ bar, reason });

/**
 * The parts a list of rows and headers takes, as the page gives them, with the given signs (D-308).
 * The fields of the explanations (`faults`, `openFault`, `apart`, and the handlers) and of the marks are the empty ones
 * the list gives where no rule has a fault or a change, so the rows drawn here carry none of them.
 */
function partsWith(judgement, { folded = [], program = { groups: [] } } = {}) {
  return {
    state: newKnowingGame(),
    counts: null,
    folded,
    program,
    name: "postać",
    faults: {},
    changes: { round: 0, framed: new Set(), line: null },
    openFault: null,
    toggleFault: () => undefined,
    apart: [],
    showBoth: () => undefined,
    openGroupFault: () => undefined,
    signs: {
      judgement: {
        ...judgement,
        groups: judgement.groups ?? {},
        rules: judgement.rules ?? {},
        winner: null,
        marks: { groups: {}, rules: {} },
      },
      running: null,
    },
    plaques: { now: null, next: null },
    pick: null,
    amber: null,
    drag: { dragged: null, press: () => undefined },
    track: () => () => undefined,
    onOpen: () => undefined,
    edits: { add: () => undefined, toggleFold: () => undefined },
  };
}

const drawn = (element) => renderToStaticMarkup(element);
const section = (parts, theGroup) =>
  drawn(createElement(GroupSection, { parts, group: theGroup, groupIndex: 0 }));

test("a rule with a gone action reads its former name in the place of the action, and a gone condition in the place of the condition", () => {
  const withAction = ruleSentence(rule(1, ALWAYS, GONE_ACTION));
  assert.equal(withAction.condition, CONDITIONS.always.label);
  assert.equal(withAction.action, WORDS("Wytwórz — tłuk"));

  const withCondition = ruleSentence(rule(2, GONE_CONDITION, EXPLORE));
  assert.equal(withCondition.condition, WORDS("Zbierz — Mech"));
  assert.equal(withCondition.action, ACTIONS.explore.label);
});

test("a gone part of a list is one piece of its sentence, joined by the connective, and the rest of the list reads as before", () => {
  const list = { connective: "all", parts: [ALWAYS, GONE_ACTION] };
  assert.equal(
    conditionSentence(list),
    `${CONDITIONS.always.label} ${CONNECTIVES.all.word} ${WORDS("Wytwórz — tłuk")}`,
  );
  assert.deepEqual(
    conditionParts(list).map((piece) => piece.gone),
    [false, false, true],
  );
  assert.equal(conditionParts(list)[2].text, WORDS("Wytwórz — tłuk"));
  assert.equal(conditionParts(list)[2].gone, true);
});

test("the header of a group with a gone condition reads the words in its place", () => {
  const summary = groupSummary(
    group(3, GONE_CONDITION, [rule(4, ALWAYS, EXPLORE)]),
    null,
  );
  assert.equal(summary.condition, WORDS("Zbierz — Mech"));
});

test("a rule with a gone action is drawn with its words in the warning role, no icon and no time, and its amber bar keeps no repeated reason", () => {
  const theGroup = group(10, ALWAYS, [rule(11, ALWAYS, GONE_ACTION)]);
  const html = section(
    partsWith({
      rules: { 11: judgedRule("blocked", WORDS("Wytwórz — tłuk")) },
    }),
    theGroup,
  );
  assert.ok(
    html.includes(
      `<span class="rule-action rule-gone">${WORDS("Wytwórz — tłuk")}</span>`,
    ),
    html,
  );
  assert.ok(html.includes("bar-blocked"), "the bar of the rule stays amber");
  assert.ok(!html.includes("game-icon"), "no icon of an action in the line");
  assert.ok(!html.includes("rule-time"), "no time in the line");
  assert.ok(
    !html.includes("rule-reason"),
    "the words already in the line are not repeated as a reason",
  );
});

test("a rule with a gone condition shows its words where the condition stands, and its action still reads with its icon and time", () => {
  const theGroup = group(20, ALWAYS, [rule(21, GONE_CONDITION, EXPLORE)]);
  const html = section(
    partsWith({ rules: { 21: judgedRule("unmet", null) } }),
    theGroup,
  );
  assert.ok(
    html.includes(`<span class="rule-gone">${WORDS("Zbierz — Mech")}</span>`),
    html,
  );
  assert.ok(html.includes("game-icon"), "the action keeps its icon");
  assert.ok(html.includes("rule-time"), "the action keeps its time");
  assert.ok(
    html.includes("bar-unmet"),
    "a dark bar with no reason, as in a group that does not hold",
  );
  assert.ok(
    !html.includes("rule-reason"),
    "no reason where the group does not hold",
  );
});

test("a rule of a group that holds, which has no gone part, keeps its reason beside the action", () => {
  const theGroup = group(30, ALWAYS, [rule(31, ALWAYS, EXPLORE)]);
  const html = section(
    partsWith({ rules: { 31: judgedRule("blocked", "tu nie leży mech") } }),
    theGroup,
  );
  assert.ok(
    html.includes('<span class="rule-reason">tu nie leży mech</span>'),
    html,
  );
});

test("the header of a group with a gone condition draws its words in the same warning role", () => {
  const theGroup = group(40, GONE_CONDITION, [rule(41, ALWAYS, EXPLORE)]);
  const html = section(
    partsWith({
      groups: { 40: "unmet" },
      rules: { 41: judgedRule("unmet", null) },
    }),
    theGroup,
  );
  assert.ok(
    html.includes(
      `<span class="rule-list-condition"><span class="rule-gone">${WORDS("Zbierz — Mech")}</span></span>`,
    ),
    html,
  );
});

test("the sentence over the editing says the words in the place of a gone part, in the warning role", () => {
  const html = drawn(
    createElement(
      Fragment,
      null,
      ruleAsSentence(rule(50, GONE_CONDITION, GONE_ACTION)),
    ),
  );
  assert.equal(
    html,
    `Gdy <span class="rule-gone">${WORDS("Zbierz — Mech")}</span>, postać robi: <span class="rule-gone">${WORDS("Wytwórz — tłuk")}</span>.`,
  );
});

test("the sentence over the editing of a rule with no gone part reads as it did, with its action in lower case", () => {
  const html = drawn(
    createElement(Fragment, null, ruleAsSentence(rule(51, ALWAYS, EXPLORE))),
  );
  assert.equal(
    html,
    `Gdy ${CONDITIONS.always.label.charAt(0).toLowerCase()}${CONDITIONS.always.label.slice(1)}, postać robi: ${ACTIONS.explore.label.charAt(0).toLowerCase()}${ACTIONS.explore.label.slice(1)}.`,
  );
});

test("a gone part is no bracket: a list holding only gone parts and rows is not a bracket, a list inside a list is", () => {
  assert.equal(holdsBracket(GONE_CONDITION), false, "a gone condition");
  assert.equal(
    holdsBracket({ connective: "all", parts: [ALWAYS, GONE_ACTION] }),
    false,
    "a gone part beside a row",
  );
  assert.equal(
    holdsBracket({
      connective: "all",
      parts: [ALWAYS, { connective: "any", parts: [ALWAYS] }],
    }),
    true,
    "a list inside a list",
  );
  assert.equal(holdsBracket(undefined), false, "no condition");
});

test("the window of the tutorial passes over a gone part: no row, no mark and no word of the connective beside it", () => {
  const example = {
    condition: { connective: "all", parts: [GONE_CONDITION, ALWAYS] },
    marks: ["✓"],
  };
  const html = drawn(createElement(TutorialBracket, { example }));
  assert.ok(html.includes(CONDITIONS.always.label), html);
  assert.ok(!html.includes("nie działa"), "the gone part is not drawn");
  assert.ok(
    !html.includes(` ${CONNECTIVES.all.word} `),
    "no connective word beside the gone part",
  );
});

test("SentenceParts draws each gone piece in the warning role and each plain piece as text", () => {
  const html = drawn(
    createElement(SentenceParts, {
      pieces: conditionParts({
        connective: "any",
        parts: [ALWAYS, GONE_ACTION],
      }),
    }),
  );
  assert.equal(
    html,
    `${CONDITIONS.always.label} ${CONNECTIVES.any.word} <span class="rule-gone">${WORDS("Wytwórz — tłuk")}</span>`,
  );
});

test("the stylesheet gives the warning role to the words of a gone element after the rule of the action", () => {
  const css = readFileSync(
    new URL("../../src/browser/program-panel.css", import.meta.url),
    "utf8",
  );
  const action = css.indexOf(".rule-action {");
  // The rule may share its selector list with other gone things.
  const gone = css.search(/\.rule-gone(?:,\s*\.[\w-]+)*\s*\{/);
  assert.ok(
    action >= 0 && gone > action,
    "the gone rule comes after the action rule",
  );
  assert.match(
    css.slice(gone, css.indexOf("}", gone)),
    /color: var\(--warning\);/,
  );
});
