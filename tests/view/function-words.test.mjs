// What the screen of a map run says of a rule of a function (D-292, D-334, D-335, D-342, D-527): the
// numbers „Teraz” and „Potem” give, on jsdom through tests/view/page-document.mjs, the uses the step
// of a rule that cannot start counts and the chronicle's entries of a function's added and deleted
// rule. The states are made by the simulation from programs written out here.
import { assert, inAct, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { send } from "../../dist/browser/sim/game.js";
import { editFunctionInCopy } from "../../dist/browser/sim/function-acts.js";
import { innerRuleId } from "../../dist/browser/sim/program-functions.js";
import { actEntries } from "../../dist/browser/view/chronicle-entries.js";
import { ruleSigns } from "../../dist/browser/sim/run-readouts.js";
import { NowRows } from "../../dist/browser/view/now-rows.js";
import { amberRules } from "../../dist/browser/view/tutorial-moments.js";
import {
  ALWAYS,
  EXPLORE,
  functionOf,
  gameWith,
  programOf,
  rule,
  saved,
} from "../sim/function-fixture.mjs";

const SENT = { mapId: "forest", characterId: 1 };
const REAL_MS = 1760000000000;
/** „Tu leży mniej niż 0 szt. · Patyk”, which holds nowhere. */
const NEVER = { kind: "hereBelow", resource: "stick", value: 0 };
/** The mage starts with an empty backpack, so it cannot eat. */
const EAT = { kind: "eat", item: "berry" };
const use = (id) => ({ use: id });

/** Its first rule never holds, its second explores. */
const SCOUT = functionOf(5, "Zwiad", [
  rule(1, NEVER, EXPLORE),
  rule(2, ALWAYS, EXPLORE),
]);
/** SCOUT with a wander after it, which acts once the exploration has revealed all it can. */
const ROAM = functionOf(7, "Obieg", [
  ...SCOUT.rules,
  rule(3, ALWAYS, { kind: "wander" }),
]);
/** None of its rules can start. */
const STUCK = functionOf(6, "Jedzenie", [rule(1, ALWAYS, EAT)]);

/** A map run of a program of `rules` with the three functions on the list. */
function sentWith(...rules) {
  const functions = [SCOUT, STUCK, ROAM];
  const game = gameWith([saved(1, "A", programOf(rules))], functions);
  return send(game, SENT, REAL_MS).state;
}

test("„Teraz” and „Potem” number a rule of a function inside its use and lead to it", async () =>
  withPage(async ({ root, window }) => {
    const state = sentWith(rule(1, NEVER, use(7)), rule(2, ALWAYS, use(7)));
    const shown = [];
    const drawn = createRoot(root);
    await inAct(() =>
      drawn.render(
        createElement(NowRows, { state, onShowRule: (id) => shown.push(id) }),
      ),
    );
    // The second use, the second and then the third rule of the function.
    // decision: D-334 "Where the action comes from a rule of a function, the row gives that rule's number and action, such as „reguła 3.1.2” (D-292)."
    // decision: D-335 "Where the rule picked is a rule of a function, the row gives its number and action, such as „reguła 3.1.2” (D-292)."
    for (const [name, number, action] of [
      [".now-row", /reguła 1\.2\.2/, /Eksploruj/],
      [".next-row", /reguła 1\.2\.3/, /Wędruj/],
    ]) {
      const row = root.querySelector(name);
      assert.match(row.textContent, number);
      assert.match(row.textContent, action);
      assert.equal(row.getAttribute("tabindex"), "0", name);
      await inAct(() =>
        row.dispatchEvent(new window.MouseEvent("click", { bubbles: true })),
      );
    }
    assert.deepEqual(shown, [
      innerRuleId({ user: 2, inner: 2 }),
      innerRuleId({ user: 2, inner: 3 }),
    ]);
    await inAct(() => drawn.unmount());
  }));

test("a use none of whose rules can start counts for the step of a rule that cannot start, once", () => {
  const state = sentWith(
    rule(1, ALWAYS, use(6)),
    rule(2, ALWAYS, use(5)),
    rule(3, NEVER, use(6)),
  );
  // decision: D-527 "The step of that moment stands at the highest amber bar on the screen and stays at it while that bar is amber; when that bar stops being amber, the step moves to the highest other amber bar on the screen, and the moment lasts while any bar is amber."
  assert.deepEqual(amberRules(state), [1]);
});

test("a use one of whose rules can start counts not, whatever its other rules say", () => {
  const mixed = functionOf(8, "Posiłek", [
    rule(1, ALWAYS, EAT),
    rule(2, ALWAYS, EXPLORE),
  ]);
  const program = programOf([rule(1, ALWAYS, use(8))]);
  const state = send(
    gameWith([saved(1, "A", program)], [mixed]),
    SENT,
    REAL_MS,
  ).state;
  // Precondition: the first rule of the function cannot start.
  assert.equal(
    ruleSigns(state).judgement.rules[innerRuleId({ user: 1, inner: 1 })].bar,
    "blocked",
  );
  // decision: D-527 "The sentences above count a use of a function as one rule of the program, so an amber rule inside an unfolded function whose use can start neither starts that moment nor holds its step."
  assert.deepEqual(amberRules(state), []);
});

test("a use whose own condition holds a gone part counts, as its row stands amber", () => {
  const state = sentWith(
    rule(1, { gone: "Deszcz" }, use(5)),
    rule(2, ALWAYS, EXPLORE),
  );
  assert.deepEqual(amberRules(state), [1]);
});

test("a use whose rule is being carried out while another rule wins does not count", () => {
  const state = sentWith(rule(1, ALWAYS, use(6)), rule(2, ALWAYS, EXPLORE));
  const carried = {
    ...state,
    run: {
      ...state.run,
      current: {
        ...state.run.current,
        activity: {
          ...state.run.current.activity,
          ruleId: innerRuleId({ user: 1, inner: 1 }),
        },
      },
    },
  };
  // decision: D-527 "A program rule whose action is being carried out while another rule wins starts no moment of a program rule that cannot start (D-482): the step of that moment stands only at an amber bar (D-308), and such a rule starts the moment once its action ends and its bar turns amber."
  assert.deepEqual(amberRules(carried), []);
});

test("a rule added to and deleted from a function gives one entry under its first use", () => {
  const before = sentWith(rule(1, ALWAYS, use(5)), rule(2, ALWAYS, use(5)));
  const texts = (content) =>
    actEntries(
      { kind: "edit", move: null },
      before,
      editFunctionInCopy(before, 5, content).state,
    ).map((each) => each.text);
  assert.deepEqual(
    texts({ rules: [...SCOUT.rules, rule(3, ALWAYS, EAT)], nextRuleId: 4 }),
    ["Dodano regułę 1.1.3: Zawsze → Zjedz — Jagoda"],
  );
  assert.deepEqual(texts({ rules: [SCOUT.rules[1]], nextRuleId: 3 }), [
    "Usunięto regułę 1.1.1: Tu leży mniej niż 0 szt. · Patyk → Eksploruj",
  ]);
});
