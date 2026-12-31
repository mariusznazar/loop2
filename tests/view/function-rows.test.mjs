// The row of a rule with a function in the list of rules (D-1147, D-93, D-292, D-305, D-308, D-310,
// D-334) on jsdom through tests/view/page-document.mjs: the folded row, the rows of the function that
// unfold under it with their numbers and signs, and the scroll that leads to them. The panels stand on
// real simulation calls; the list is drawn alone where a fault or a play of the pick comes in as a
// prop. The look, the colours and the layout of the phone, is the browser walk's (D-88).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { passRealTime, send, setProgram } from "../../dist/browser/sim/game.js";
import { innerRuleId } from "../../dist/browser/sim/program-functions.js";
import { createProgramPanel } from "../../dist/browser/view/program-panel.js";
import { RuleListView } from "../../dist/browser/view/rule-list.js";
import { pickMarks } from "../../dist/browser/view/rule-row.js";
import {
  ALWAYS,
  EXPLORE,
  WANDER,
  functionOf,
  gameWith,
  programOf,
  rule,
  saved,
} from "../sim/function-fixture.mjs";
import { newKnowingGame } from "../sim/understanding-fixture.mjs";

const SENT = { mapId: "forest", characterId: 1 };
const REAL_MS = 1760000000000;
/** „Tu leży mniej niż 0 szt. · Patyk”, which holds nowhere. */
const NEVER = { kind: "hereBelow", resource: "stick", value: 0 };
/** The mage starts with an empty backpack, so it cannot eat. */
const EAT = { kind: "eat", item: "berry" };
const use = (id) => ({ use: id });

/** Rule 1 never holds, rule 2 cannot start, rule 3 explores. */
const GATHER = functionOf(5, "Zdobądź", [
  rule(1, NEVER, EXPLORE),
  rule(2, ALWAYS, EAT),
  rule(3, ALWAYS, EXPLORE),
]);

/** GATHER with a wander after it, which acts once the exploration has revealed all it can. */
const ROAM = functionOf(5, "Zdobądź", [
  ...GATHER.rules,
  rule(4, ALWAYS, WANDER),
]);

/** The panel of the screen `mode` over `start`, its copy edits being real simulation calls. */
async function wired({ root }, start, mode = "run") {
  const game = {
    state: start,
    change: (result) =>
      inAct(() => {
        game.state = result.state;
        game.panel.update(game.state, result.events);
      }),
  };
  const refused = () => {
    throw new Error("the case calls no other control");
  };
  game.panel = createProgramPanel(
    {
      editCopy: (edited) => game.change(setProgram(game.state, edited)),
      editProgram: refused,
      createProgram: refused,
      renameProgram: refused,
      deleteProgram: refused,
      saveCopy: refused,
      saveCopyAsNew: refused,
      discardCopy: refused,
      switchProgram: refused,
    },
    mode,
  );
  game.root = game.panel.element;
  root.append(game.root);
  await inAct(() => game.panel.update(game.state, []));
  return game;
}

/** A game whose program 1 holds `rules`, with `functions`, the character Ala sent to the forest. */
function sentWith(functions, ...rules) {
  const game = gameWith([saved(1, "A", programOf(rules))], functions);
  return send(game, SENT, REAL_MS).state;
}

const rowOf = (root, id) => root.querySelector(`[data-rule="${id}"]`);
const inner = (user, own) => innerRuleId({ user, inner: own });
const textOf = (row, selector) =>
  row.querySelector(selector)?.textContent ?? null;
const textsOf = (row, selector) =>
  [...row.querySelectorAll(selector)].map((each) => each.textContent);
const barOf = (row) =>
  [...row.classList].filter((name) => name.startsWith("bar-"));
const folder = (row) => row.querySelector(".collapser");
const unfold = (row) => inAct(() => press(folder(row)));

test("a rule with a function is one folded row with its name, the number of its rules and no time", async () =>
  withPage(async (page) => {
    // decision: D-1147 "The row of a rule with a function holds what unfolds and folds it, an exception to D-288, by which the mark of D-305 is a row's only button."
    // decision: D-293 "At a rule whose action is a use of a function no time stands, and each rule of the function shows the time of its action."
    const five = functionOf(
      6,
      "Walka maga",
      [1, 2, 3, 4, 5].map((id) => rule(id, ALWAYS, EXPLORE)),
    );
    const { root } = await wired(
      page,
      sentWith([five], rule(1, ALWAYS, use(6))),
    );
    const row = rowOf(root, 1);
    assert.equal(textOf(row, ".rule-action"), "Walka maga");
    assert.equal(textOf(row, ".rule-use-size"), "funkcja · 5 reguł");
    assert.ok(row.querySelector(".game-icon"), "the icon of a function");
    assert.equal(row.querySelector(".rule-time"), null);
    assert.equal(folder(row).getAttribute("aria-expanded"), "false");
    assert.equal(folder(row).getAttribute("aria-label"), "Rozwiń funkcję");
    assert.equal(root.querySelectorAll("[data-rule]").length, 1);
  }));

test("the folded row counts its rules in that use alone, and the header counts them all", async () =>
  withPage(async (page) => {
    const { root } = await wired(
      page,
      sentWith([GATHER], rule(1, ALWAYS, use(5)), rule(2, ALWAYS, use(5))),
    );
    // decision: D-93 "A rule with a function shows as „Wykonano {n}×” the sum of the firings of the function's rules in that use, each use counting apart"
    assert.equal(textOf(rowOf(root, 1), ".rule-count"), "Wykonano 1×");
    assert.equal(textOf(rowOf(root, 2), ".rule-count"), "Wykonano 0×");
    assert.equal(textOf(root, ".rule-list-count"), "Wykonano 1×");
  }));

// Breaks: the condition or the word „teraz” back in the line; a plaque „potem” beside a line that tells of
// another rule; the line left out at the use that does not act, so that its row grows once it does.
test("the folded row of the running use names the rule that acts in one line, and the line of another use stands empty", async () =>
  withPage(async (page) => {
    // decision: D-1147 "During a manual map run and on its screen after its end, until „Restart” or „Zakończ”, a rule of the copy with a function is one folded row, with one line under the name of the function that says why it cannot start or which of its rules acts (D-1373)."
    // decision: D-1147 "The line under the name numbers a rule by its place in the function alone, such as „4. Eksploruj”."
    // decision: D-1147 "The plaques „teraz” (D-334) and „potem” (D-335) of a rule of a function stand on the folded row, save „potem” where another rule of the function acts now (D-1373), and once the function is unfolded on the row of that rule."
    // decision: D-1373 "Under the name of a folded function (D-1147) the program of a map run keeps one line, which gives the reason of the row (D-310), and where the row names none, the number and the action of the rule of the function that acts now, such as „4. Eksploruj”, or of the next one where none of them acts now; where there is none of these the line stands empty."
    // decision: D-1373 "Where the rule that acts now and the next one are two rules of that function, the folded row carries the plaque „teraz” alone."
    const { root } = await wired(
      page,
      sentWith([ROAM], rule(1, ALWAYS, use(5)), rule(2, ALWAYS, use(5))),
    );
    const row = rowOf(root, 1);
    assert.ok(row.classList.contains("winning"), "the use that wins");
    assert.deepEqual(barOf(row), ["bar-go"]);
    assert.deepEqual(textsOf(row, ".rule-plaque"), ["teraz"]);
    assert.deepEqual(textsOf(row, ".rule-use-line"), ["3. Eksploruj"]);
    const other = rowOf(root, 2);
    assert.deepEqual(textsOf(other, ".rule-use-line"), [""]);
    assert.deepEqual(textsOf(other, ".rule-plaque"), []);
    assert.ok(!other.classList.contains("winning"));
  }));

test("a folded row whose one rule acts now and next carries both plaques", async () =>
  withPage(async (page) => {
    // decision: D-1147 "The plaques „teraz” (D-334) and „potem” (D-335) of a rule of a function stand on the folded row, save „potem” where another rule of the function acts now (D-1373), and once the function is unfolded on the row of that rule."
    const walk = functionOf(6, "Spacer", [rule(1, ALWAYS, WANDER)]);
    const { root } = await wired(
      page,
      sentWith([walk], rule(1, ALWAYS, use(6))),
    );
    const row = rowOf(root, 1);
    assert.deepEqual(textsOf(row, ".rule-plaque"), ["teraz", "potem"]);
    assert.deepEqual(textsOf(row, ".rule-use-line"), ["1. Wędruj"]);
  }));

// Breaks: the line that reads only the rule that acts now, and is empty while a plain rule runs.
test("a folded row that acts next, not now, names its next rule", async () =>
  withPage(async (page) => {
    // decision: D-1373 "Under the name of a folded function (D-1147) the program of a map run keeps one line, which gives the reason of the row (D-310), and where the row names none, the number and the action of the rule of the function that acts now, such as „4. Eksploruj”, or of the next one where none of them acts now; where there is none of these the line stands empty."
    const walk = functionOf(6, "Spacer", [rule(1, ALWAYS, WANDER)]);
    const { root } = await wired(
      page,
      sentWith([walk], rule(1, ALWAYS, EXPLORE), rule(2, ALWAYS, use(6))),
    );
    const row = rowOf(root, 2);
    assert.deepEqual(textsOf(row, ".rule-plaque"), ["potem"]);
    assert.deepEqual(textsOf(row, ".rule-use-line"), ["1. Wędruj"]);
  }));

test("a folded row none of whose rules can start gives the reason of the first whose condition holds", async () =>
  withPage(async (page) => {
    // decision: D-1147 "During a manual map run and on its screen after its end, until „Restart” or „Zakończ”, a rule of the copy with a function is one folded row, with one line under the name of the function that says why it cannot start or which of its rules acts (D-1373)."
    // decision: D-1373 "Under the name of a folded function (D-1147) the program of a map run keeps one line, which gives the reason of the row (D-310), and where the row names none, the number and the action of the rule of the function that acts now, such as „4. Eksploruj”, or of the next one where none of them acts now; where there is none of these the line stands empty."
    // decision: D-1147 "The bar of the row is green when a rule of the function can start and amber when the condition holds and none can, and the mark of D-305 of a rule of the function stands on the folded row too."
    // decision: D-1147 "Where the condition of the rule that uses the function holds and no rule of the function has a condition that holds, as in an empty function, the folded row shows as that of a plain rule whose condition does not hold, with no reason."
    const stuck = functionOf(7, "Jedz", [
      rule(1, NEVER, EXPLORE),
      rule(2, ALWAYS, EAT),
    ]);
    const { root } = await wired(
      page,
      sentWith(
        [stuck, functionOf(8, "Pusta", [])],
        rule(1, ALWAYS, use(7)),
        rule(2, NEVER, use(7)),
        rule(3, ALWAYS, use(8)),
        rule(4, ALWAYS, WANDER),
      ),
    );
    assert.deepEqual(barOf(rowOf(root, 1)), ["bar-blocked"]);
    assert.deepEqual(textsOf(rowOf(root, 1), ".rule-use-line"), [
      "brakuje 1 × jagoda",
    ]);
    assert.equal(textOf(rowOf(root, 1), ".rule-reason"), "brakuje 1 × jagoda");
    assert.deepEqual(barOf(rowOf(root, 2)), ["bar-unmet"]);
    assert.equal(textOf(rowOf(root, 2), ".rule-reason"), null);
    assert.deepEqual(barOf(rowOf(root, 3)), ["bar-unmet"]);
    assert.equal(textOf(rowOf(root, 3), ".rule-reason"), null);
    assert.equal(textOf(rowOf(root, 3), ".rule-use-size"), "funkcja · 0 reguł");
  }));

test("a use whose own condition holds a gone part gives no reason a second time", async () =>
  withPage(async (page) => {
    const { root } = await wired(
      page,
      sentWith([GATHER], rule(1, { gone: "Deszcz" }, use(5))),
    );
    assert.deepEqual(barOf(rowOf(root, 1)), ["bar-blocked"]);
    assert.equal(textOf(rowOf(root, 1), ".rule-reason"), null);
  }));

test("an unfolded function shows its rules numbered under the use, with the signs of a plain rule", async () =>
  withPage(async (page) => {
    // decision: D-1147 "The plaques „teraz” (D-334) and „potem” (D-335) of a rule of a function stand on the folded row, save „potem” where another rule of the function acts now (D-1373), and once the function is unfolded on the row of that rule."
    // decision: D-308 "A program rule of a function carries the same signs in each use, judged with the condition of the rule that uses the function (D-1147)."
    const { root } = await wired(
      page,
      sentWith([ROAM], rule(1, ALWAYS, use(5))),
    );
    await unfold(rowOf(root, 1));
    assert.equal(folder(rowOf(root, 1)).getAttribute("aria-expanded"), "true");
    assert.equal(
      folder(rowOf(root, 1)).getAttribute("aria-label"),
      "Zwiń funkcję",
    );
    const rows = [1, 2, 3, 4].map((own) => rowOf(root, inner(1, own)));
    // decision: D-292 "A program rule of a function bears in each use the number of the rule that uses the function and its own number in it, such as „3.1.2”"
    assert.deepEqual(
      rows.map((row) => textOf(row, ".rule-number")),
      ["1.1.1", "1.1.2", "1.1.3", "1.1.4"],
    );
    assert.deepEqual(
      rows.map((row) => barOf(row)[0]),
      ["bar-unmet", "bar-blocked", "bar-go", "bar-go"],
    );
    assert.equal(textOf(rows[1], ".rule-reason"), "brakuje 1 × jagoda");
    assert.ok(rows[2].classList.contains("winning"));
    assert.deepEqual(textsOf(rows[2], ".rule-plaque"), ["teraz"]);
    assert.deepEqual(textsOf(rows[3], ".rule-plaque"), ["potem"]);
    assert.equal(textOf(rows[2], ".rule-count"), "Wykonano 1×");
    const use1 = rowOf(root, 1);
    assert.ok(
      !use1.classList.contains("winning"),
      "the sign is on the inner row",
    );
    assert.deepEqual(textsOf(use1, ".rule-plaque"), []);
    assert.deepEqual(textsOf(use1, ".rule-use-line"), []);
  }));

test("an unfolded function stays unfolded through the change of the action until the player folds it", async () =>
  withPage(async (page) => {
    // decision: D-1147 "The player unfolds the row into all rules of the function, numbered as D-292 gives, with the signs and the mark of D-305 of a plain rule, judged with the condition of the rule that uses the function, and it stays unfolded until the player folds it, a change of the action folding nothing."
    const game = await wired(page, sentWith([GATHER], rule(1, ALWAYS, use(5))));
    await unfold(rowOf(game.root, 1));
    // Thirty game minutes, past the 20 of the first exploration.
    await game.change(passRealTime(game.state, 30_000));
    assert.ok(rowOf(game.root, inner(1, 3)), "still unfolded");
    await unfold(rowOf(game.root, 1));
    assert.equal(rowOf(game.root, inner(1, 3)), null);
  }));

test("on Programy a function unfolds with no signs of a map run", async () =>
  withPage(async (page) => {
    const { root } = await wired(
      page,
      gameWith([saved(1, "A", programOf([rule(1, ALWAYS, use(5))]))], [GATHER]),
      "programs",
    );
    assert.equal(
      rowOf(root, 1).querySelector(".rule-use-line"),
      null,
      "no line is kept where no map run fills it",
    );
    await unfold(rowOf(root, 1));
    const row = rowOf(root, inner(1, 2));
    assert.equal(textOf(row, ".rule-number"), "1.1.2");
    assert.equal(textOf(row, ".rule-action"), "Zjedz — Jagoda");
    assert.equal(root.querySelector("[class*='bar-']"), null);
    assert.equal(root.querySelector(".rule-plaque, .rule-reason"), null);
  }));

test("a scroll to a rule of a function leads to its row when unfolded and to the folded row otherwise", async () =>
  withPage(async (page) => {
    const game = await wired(page, sentWith([GATHER], rule(1, ALWAYS, use(5))));
    const scrolled = [];
    const { Element } = game.root.ownerDocument.defaultView;
    Element.prototype.scrollIntoView = function () {
      scrolled.push(this.getAttribute("data-rule"));
    };
    game.panel.scrollToRule(inner(1, 3));
    await unfold(rowOf(game.root, 1));
    game.panel.scrollToRule(inner(1, 3));
    assert.deepEqual(scrolled, ["1", String(inner(1, 3))]);
  }));

/** The list alone, which keeps no memory: what it asks to unfold is given back to it. */
async function listed({ root }, props) {
  const element = root.ownerDocument.createElement("div");
  const reactRoot = createRoot(element);
  root.append(element);
  let unfolded = [];
  const draw = () =>
    flushSync(() =>
      reactRoot.render(
        createElement(RuleListView, {
          state: newKnowingGame(),
          program: programOf([rule(1, ALWAYS, use(5))]),
          functions: [GATHER],
          counts: null,
          folded: [],
          unfolded,
          onUnfoldedChange: (next) => {
            unfolded = next;
            draw();
          },
          onCommit: () => {},
          onOpen: () => {},
          onFoldedChange: () => {},
          name: "Ala",
          ...props,
        }),
      ),
    );
  await inAct(draw);
  return element;
}

test("the mark of a rule of a function stands on the folded row too and unfolds it with its explanation", async () =>
  withPage(async (page) => {
    // decision: D-1147 "The bar of the row is green when a rule of the function can start and amber when the condition holds and none can, and the mark of D-305 of a rule of the function stands on the folded row too."
    // decision: D-1147 "A click on the mark of D-305 on the folded row opens no editing and unfolds the row, with the explanation of the first rule from the top that has the mark; otherwise only the collapser folds and unfolds that row, and a click elsewhere on it opens the editing of the rule (D-288), an exception to D-500, by which the whole row of a collapser folds and unfolds."
    const opened = [];
    const element = await listed(page, {
      onOpen: (target) => opened.push(target),
      faults: {
        [inner(1, 2)]: { kind: "covered", by: inner(1, 1) },
        [inner(1, 3)]: { kind: "covered", by: inner(1, 2) },
      },
    });
    const mark = rowOf(element, 1).querySelector(".rule-fault-mark button");
    assert.ok(mark, "the folded row has the mark");
    await inAct(() => press(mark));
    assert.deepEqual(opened, [], "the mark opens no editing");
    assert.equal(
      rowOf(element, 1).querySelector(".rule-fault-mark"),
      null,
      "the unfolded function marks its own rule",
    );
    const row = rowOf(element, inner(1, 2));
    assert.deepEqual(
      [2, 3].map((own) =>
        rowOf(element, inner(1, own))
          .querySelector(".rule-fault-mark button")
          .getAttribute("aria-expanded"),
      ),
      ["true", "false"],
      "the first marked rule from the top is explained",
    );
    assert.ok(
      row.nextElementSibling.textContent.startsWith(
        "Do tej reguły postać nie dojdzie.",
      ),
      row.nextElementSibling.textContent,
    );
    assert.equal(
      element.ownerDocument.activeElement === folder(rowOf(element, 1)),
      true,
      "focus stays by the row whose mark is gone",
    );
  }));

test("the collapser alone unfolds a row with a function, and a click elsewhere on the row opens its rule", async () =>
  withPage(async (page) => {
    // decision: D-1147 "A click on the mark of D-305 on the folded row opens no editing and unfolds the row, with the explanation of the first rule from the top that has the mark; otherwise only the collapser folds and unfolds that row, and a click elsewhere on it opens the editing of the rule (D-288), an exception to D-500, by which the whole row of a collapser folds and unfolds."
    const opened = [];
    const unfoldings = [];
    const element = await listed(page, {
      onOpen: (target) => opened.push(target),
      onUnfoldedChange: (next) => unfoldings.push(next),
    });
    const row = rowOf(element, 1);
    for (const selector of [".rule-action", ".rule-number", ".rule-list-fold"])
      await inAct(() => press(row.querySelector(selector)));
    assert.equal(opened.length, 3);
    assert.deepEqual(unfoldings, []);
    await unfold(row);
    assert.equal(opened.length, 3, "the collapser opens no editing");
    assert.deepEqual(unfoldings, [[1]]);
  }));

test("the pick marks a folded function with what it found in its rules", () => {
  const play = {
    round: 1,
    rows: [
      { kind: "group", id: 1, found: "holds" },
      { kind: "rule", id: inner(1, 1), found: "doesNotHold" },
      { kind: "rule", id: inner(1, 2), found: "cannotStart" },
      { kind: "rule", id: inner(1, 3), found: "wins" },
    ],
  };
  const program = programOf([rule(1, ALWAYS, use(5))]);
  const folded = pickMarks(play, program, [], []);
  assert.deepEqual([...folded.marks.keys()], ["group:1", "rule:1"]);
  assert.equal(folded.marks.get("rule:1").tone, "met");
  const unfolded = pickMarks(play, program, [], [1]);
  assert.deepEqual(
    [...unfolded.marks.keys()],
    ["group:1", ...[1, 2, 3].map((own) => `rule:${inner(1, own)}`)],
  );
});

test("the mark of a folded rule group leads to a fault inside a function, unfolding both", async () =>
  withPage(async (page) => {
    let folded = [1];
    const element = await listed(page, {
      faults: { [inner(1, 3)]: { kind: "covered", by: inner(1, 2) } },
      get folded() {
        return folded;
      },
      onFoldedChange: (next) => (folded = next),
    });
    const mark = element.querySelector(
      ".rule-list-header .rule-fault-mark button",
    );
    assert.ok(mark, "the folded header has the mark");
    await inAct(() => press(mark));
    assert.ok(rowOf(element, inner(1, 3)), "the function is unfolded");
    assert.deepEqual(folded, []);
  }));

// Catches the folded row of a use, or the rule inside it, saying at once that it runs and that it
// cannot start.
test("a rule of a function under way names no reason, folded or unfolded", async () =>
  withPage(async (page) => {
    // decision: D-310 "While one of its rules is being carried out, the folded row names no reason (D-308)."
    // decision: D-308 "The rule whose action is being carried out names no reason why it could not start, whatever that action is."
    const meals = functionOf(5, "Posiłek", [rule(1, ALWAYS, EAT)]);
    const start = sentWith([meals], rule(1, ALWAYS, use(5)));
    const idle = await wired(page, start);
    assert.notEqual(
      textOf(rowOf(idle.root, 1), ".rule-reason"),
      null,
      "precondition: the folded row names the reason while nothing runs",
    );
    idle.panel.element.remove();

    const minute = start.run.minute;
    const eating = {
      ...start,
      run: {
        ...start.run,
        current: {
          activity: { kind: "rule", ruleId: inner(1, 1), action: EAT },
          startMinute: minute,
          endMinute: minute + 5,
          stepTo: null,
        },
      },
    };
    const { root } = await wired(page, eating);
    const folded = rowOf(root, 1);
    assert.ok(folded.classList.contains("running"), "precondition");
    assert.equal(textOf(folded, ".rule-reason"), null);
    await unfold(folded);
    const unfolded = rowOf(root, inner(1, 1));
    assert.ok(unfolded.classList.contains("running"), "precondition");
    assert.equal(textOf(unfolded, ".rule-reason"), null);
  }));
