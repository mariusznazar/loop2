// The change of the rules of a function in the unfolded row of a use (D-1148, D-164) on jsdom through
// tests/view/page-document.mjs: the panel stands over real acts of the program panels, so a change
// goes to the copy of a map run or to the player's list as in the game. The places of a drag are laid
// out by hand, since jsdom does not lay out; the look and the phone layout are the browser walk's.
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { send } from "../../dist/browser/sim/game.js";
import {
  innerRuleId,
  ownMark,
} from "../../dist/browser/sim/program-functions.js";
import { copyHasUnsavedChanges } from "../../dist/browser/sim/programs.js";
import { usersSentence } from "../../dist/browser/view/function-editing.js";
import { createProgramPanelActs } from "../../dist/browser/view/program-panel-acts.js";
import { createProgramPanel } from "../../dist/browser/view/program-panel.js";
import {
  ALWAYS,
  EXPLORE,
  WANDER,
  functionOf,
  gameWith,
  listed,
  listedFunction,
  programOf,
  rule,
  saved,
} from "../sim/function-fixture.mjs";

const SENT = { mapId: "forest", characterId: 1 };
const REAL_MS = 1760000000000;
const use = { use: 5 };
const PACK = functionOf(5, "Zdobądź", [
  rule(1, ALWAYS, EXPLORE),
  rule(2, ALWAYS, WANDER),
  rule(3, ALWAYS, EXPLORE),
]);

/** Program 1 „A” with `rules` and program 2 „B”, which uses the function too. */
function game(functions = [PACK], rules = [rule(1, ALWAYS, use)]) {
  return gameWith(
    [
      saved(1, "A", programOf(rules)),
      saved(2, "B", programOf([rule(1, ALWAYS, use)])),
    ],
    functions,
  );
}

const sent = (...given) => send(game(...given), SENT, REAL_MS).state;

/** The panel of `mode` over `start`, with the acts the game gives both panels. */
async function wired({ root }, start, mode) {
  const held = { state: start };
  const store = {
    get: () => held.state,
    act: (body) =>
      body((result) => {
        held.state = result.state;
        held.panel.update(held.state, result.events);
      }),
    hints: { report() {} },
  };
  held.panel = createProgramPanel(
    createProgramPanelActs(store, {
      on: () => false,
      set() {},
      subscribe: () => () => {},
    }),
    mode,
  );
  held.root = held.panel.element;
  root.append(held.root);
  await inAct(() => held.panel.update(held.state, []));
  return held;
}

const inner = (user, own) => innerRuleId({ user, inner: own });
const rowOf = (root, id) => root.querySelector(`[data-rule="${id}"]`);
const unfold = (root, id = 1) =>
  inAct(() => press(rowOf(root, id).querySelector(".collapser")));
const button = (scope, text) =>
  [...scope.querySelectorAll("button")].find(
    (each) => each.textContent === text,
  );
const crumb = (root) =>
  root.querySelector(".rule-panel-crumb")?.textContent ?? null;
const idsOf = (rules) => rules.map((each) => each.id);
const copyRules = (state) => state.run.copy.functions[0].rules;

test("a rule of a function opens its editing under the name of the function and its own number", async () =>
  withPage(async (page) => {
    // decision: D-292 "A program rule of a function bears in each use the number of the rule that uses the function and its own number in it, such as „3.1.2”"
    const held = await wired(page, sent(), "run");
    await unfold(held.root);
    await press(rowOf(held.root, inner(1, 2)));
    assert.equal(crumb(held.root), "Funkcja „Zdobądź” › Reguła 1.1.2");
    assert.ok(button(held.root, "← Program"), "the way back is to the program");
  }));

test("a deletion in a map run changes the function of the copy alone, in every use", async () =>
  withPage(async (page) => {
    // decision: D-1148 "On Programy as on the screen of a map run the player unfolds a rule with a function in the program and changes, adds, reorders and removes its rules in place as those of the program, a change showing in every use of the function."
    const start = sent([PACK], [rule(1, ALWAYS, use), rule(2, ALWAYS, use)]);
    const held = await wired(page, start, "run");
    await unfold(held.root, 1);
    await unfold(held.root, 2);
    await press(rowOf(held.root, inner(1, 2)));
    await press(button(held.root, "Usuń regułę"));
    assert.deepEqual(idsOf(copyRules(held.state)), [1, 3]);
    assert.equal(rowOf(held.root, inner(1, 2)), null);
    assert.equal(rowOf(held.root, inner(2, 2)), null);
    assert.ok(rowOf(held.root, inner(2, 3)));
    assert.equal(copyHasUnsavedChanges(held.state), true);
    assert.deepEqual(listedFunction(held.state, 5).rules, PACK.rules);
    assert.deepEqual(
      held.state.run.copy.program,
      listed(start, 1).program,
      "the program itself is not written",
    );
    assert.equal(
      held.root.ownerDocument.activeElement,
      rowOf(held.root, inner(1, 3)),
    );
  }));

test("„+ reguła” and „Kopiuj regułę” inside a function add a rule to it and open its editing", async () =>
  withPage(async (page) => {
    const held = await wired(page, sent(), "run");
    await unfold(held.root);
    await press(button(held.root.querySelector(".rule-inner"), "+ reguła"));
    assert.deepEqual(idsOf(copyRules(held.state)), [1, 2, 3, 4]);
    assert.equal(crumb(held.root), "Funkcja „Zdobądź” › Reguła 1.1.4");
    await press(button(held.root, "Kopiuj regułę"));
    assert.deepEqual(idsOf(copyRules(held.state)), [1, 2, 3, 4, 5]);
    assert.equal(crumb(held.root), "Funkcja „Zdobądź” › Reguła 1.1.5");
    assert.deepEqual(idsOf(held.state.run.copy.program.groups[0].rules), [1]);
  }));

test("on Programy a change goes to the list and so to every program that uses the function", async () =>
  withPage(async (page) => {
    // decision: D-1148 "In a map run the change acts as D-164 gives, and on Programy it acts at once in every program that uses the function"
    const held = await wired(page, game(), "programs");
    await unfold(held.root);
    assert.equal(
      held.root.querySelector(".rule-function-users").textContent,
      "Używają jej: A (reguła 1.1), B (reguła 1.1). Zmiana działa w obu.",
    );
    await press(rowOf(held.root, inner(1, 1)));
    await press(button(held.root, "Usuń regułę"));
    assert.deepEqual(idsOf(listedFunction(held.state, 5).rules), [2, 3]);
    assert.equal(listed(held.state, 2).contentRevision, 1);
    assert.deepEqual(listed(held.state, 1).program.groups[0].rules, [
      rule(1, ALWAYS, use),
    ]);
  }));

test("the run screen names no other program under a function of the copy", async () =>
  withPage(async (page) => {
    const held = await wired(page, sent(), "run");
    await unfold(held.root);
    assert.equal(held.root.querySelector(".rule-function-users"), null);
  }));

test("the deletion of the last rule of a function leaves the focus on its „+ reguła”", async () =>
  withPage(async (page) => {
    const one = functionOf(5, "Zdobądź", [rule(1, ALWAYS, EXPLORE)]);
    const held = await wired(page, game([one]), "programs");
    await unfold(held.root);
    await press(rowOf(held.root, inner(1, 1)));
    await press(button(held.root, "Usuń regułę"));
    assert.deepEqual(listedFunction(held.state, 5).rules, []);
    assert.equal(
      held.root.ownerDocument.activeElement,
      button(held.root.querySelector(".rule-inner"), "+ reguła"),
    );
  }));

test("a program of the list shown beside a map run changes the function of the list, not of the copy", async () =>
  withPage(async (page) => {
    // decision: D-164 "A map run and an earning loop take with the program the functions it uses, and a change of a function made during a map run goes into the copy and acts in that map run alone until „Zapisz w programie” saves it"
    const held = await wired(page, sent(), "run");
    await inAct(() => held.panel.showProgram(2));
    await unfold(held.root);
    await press(rowOf(held.root, inner(1, 2)));
    await press(button(held.root, "Usuń regułę"));
    assert.deepEqual(idsOf(listedFunction(held.state, 5).rules), [1, 3]);
    assert.deepEqual(copyRules(held.state), PACK.rules);
  }));

test("the editing of a rule of a function marks its own condition, not that of the use", async () =>
  withPage(async (page) => {
    const never = { kind: "hereBelow", resource: "stick", value: 0 };
    const start = sent([PACK], [rule(1, never, use)]);
    const held = await wired(page, start, "run");
    await unfold(held.root);
    await press(rowOf(held.root, inner(1, 1)));
    assert.deepEqual(
      [...held.root.querySelectorAll(".condition-mark")].map(
        (each) => each.textContent,
      ),
      ["✓"],
    );
  }));

const sentencePlaces = (...rulesOfPrograms) =>
  usersSentence(
    rulesOfPrograms.map((ids, at) =>
      saved(
        at + 1,
        "ABC"[at],
        programOf(ids.map((id) => rule(id, ALWAYS, use))),
      ),
    ),
    5,
  );

test("the sentence of the users is worded for one program, two and more", () => {
  assert.equal(
    sentencePlaces([1]),
    "Używa jej: A (reguła 1.1). Zmiana działa w tym programie.",
  );
  assert.equal(
    sentencePlaces([1, 2, 3]),
    "Używa jej: A (reguły 1.1, 1.2 i 1.3). Zmiana działa w tym programie.",
  );
  assert.equal(
    sentencePlaces([1], [1, 2]),
    "Używają jej: A (reguła 1.1), B (reguły 1.1 i 1.2). Zmiana działa w obu.",
  );
  assert.equal(
    sentencePlaces([1], [1], [1]),
    "Używają jej: A (reguła 1.1), B (reguła 1.1), C (reguła 1.1). " +
      "Zmiana działa we wszystkich.",
  );
});

test("the mark beside a rule of a function is that of its own condition, not of the use's", () => {
  const below = (value) => ({ kind: "healthBelow", value });
  const list = (connective, ...parts) => ({ connective, parts });
  const using = list("all", below(1), below(2));
  const own = list("all", below(3), below(4));
  const joined = { parts: [true, false, false, true] };
  assert.deepEqual(ownMark(using, own, joined), { parts: [false, true] });
  assert.equal(ownMark(using, below(3), { parts: [true, true, false] }), false);
  const bracket = { parts: [false, true] };
  assert.deepEqual(
    ownMark(below(1), list("any", below(3)), { parts: [true, bracket] }),
    bracket,
  );
  assert.equal(ownMark(ALWAYS, below(3), false), false);
  assert.equal(ownMark(below(1), ALWAYS, false), true);
});

/** Gives an element the box of a browser's layout, which jsdom does not lay out. */
function box(element, top, height) {
  Object.defineProperty(element, "getBoundingClientRect", {
    value: () => ({
      top,
      bottom: top + height,
      height,
      left: 0,
      right: 400,
      width: 400,
      x: 0,
      y: top,
    }),
  });
}

/** Lays the rows of the list one under the other from 100 px, 50 px each, with the boxes around them. */
function layOut(root) {
  box(root.querySelector(".rule-list"), 0, 1000);
  let top = 100;
  for (const row of root.querySelectorAll(".rule-list-row")) {
    box(row, top, 50);
    top += 50;
  }
  for (const nested of root.querySelectorAll(".rule-inner")) {
    const rows = [...nested.querySelectorAll(".rule-list-row")];
    const first = rows[0].getBoundingClientRect().top;
    box(nested, first, rows.length * 50);
    box(nested.querySelector(".rule-inner-list"), first, rows.length * 50);
  }
  for (const section of root.querySelectorAll("[data-group]"))
    box(section, 100, top - 100);
}

/** A drag with a mouse of `row` from its middle to the height `to`, where it is let go. */
async function drag(row, to) {
  const { PointerEvent } = row.ownerDocument.defaultView;
  const from = row.getBoundingClientRect().top + 25;
  for (const [type, y] of [
    ["pointerdown", from],
    ["pointermove", from + 8],
    ["pointermove", to],
    ["pointerup", to],
  ])
    await inAct(() =>
      row.dispatchEvent(
        new PointerEvent(type, {
          bubbles: true,
          cancelable: true,
          pointerId: 1,
          isPrimary: true,
          pointerType: "mouse",
          clientX: 40,
          clientY: y,
          button: type === "pointermove" ? -1 : 0,
          buttons: type === "pointerup" ? 0 : 1,
        }),
      ),
    );
}

const TWO_ROWS = () => [rule(1, ALWAYS, use), rule(2, ALWAYS, EXPLORE)];

test("a rule of a function dragged out of the function lands at its end, the program untouched", async () =>
  withPage(async (page) => {
    const held = await wired(page, sent([PACK], TWO_ROWS()), "run");
    await unfold(held.root);
    layOut(held.root);
    await drag(rowOf(held.root, inner(1, 1)), 900);
    assert.deepEqual(idsOf(copyRules(held.state)), [2, 3, 1]);
    assert.deepEqual(
      idsOf(held.state.run.copy.program.groups[0].rules),
      [1, 2],
    );
    assert.equal(
      held.root.ownerDocument.activeElement,
      rowOf(held.root, inner(1, 1)),
    );
  }));

test("a rule of the program dragged past an unfolded function takes no place inside it", async () =>
  withPage(async (page) => {
    const rules = [rule(3, ALWAYS, EXPLORE), ...TWO_ROWS()];
    const held = await wired(page, sent([PACK], rules), "run");
    await unfold(held.root);
    layOut(held.root);
    // Rows: rule 3 at 100, the use at 150, its rules from 200 to 350, rule 2 at 350.
    await drag(rowOf(held.root, 3), 290);
    assert.deepEqual(
      idsOf(held.state.run.copy.program.groups[0].rules),
      [1, 3, 2],
    );
    assert.deepEqual(copyRules(held.state), PACK.rules);
  }));

test("the end of a group lies under the rules of an unfolded function that stands last", async () =>
  withPage(async (page) => {
    const rules = [rule(2, ALWAYS, EXPLORE), rule(1, ALWAYS, use)];
    const held = await wired(page, sent([PACK], rules), "run");
    const order = () => idsOf(held.state.run.copy.program.groups[0].rules);
    await unfold(held.root);
    layOut(held.root);
    // Rows: rule 2 at 100, the use at 150, its rules from 200 to 350.
    await drag(rowOf(held.root, 2), 190);
    assert.deepEqual(order(), [2, 1], "190 is nearest to its own place");
    await drag(rowOf(held.root, 2), 340);
    assert.deepEqual(order(), [1, 2]);
  }));
