// „Zrób z tego funkcję”, „Rozwiń na reguły” and the group „Funkcje” of the pick of an action (D-1142,
// D-1143, D-290) on jsdom through tests/view/page-document.mjs: the panel stands over the acts the game
// gives both program panels, so each button and cell changes the game state as it does in the game.
// The look, the phone layout and the pick of a game in a browser are the browser walk's.
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { send } from "../../dist/browser/sim/game.js";
import {
  editFunctionInCopy,
  unfoldUseInCopy,
} from "../../dist/browser/sim/function-acts.js";
import { innerRuleId } from "../../dist/browser/sim/program-functions.js";
import { actEntries } from "../../dist/browser/view/chronicle-entries.js";
import { unfiredRules } from "../../dist/browser/view/end-window-lines.js";
import { button, wired } from "./function-panel.mjs";
import {
  ALWAYS,
  EXPLORE,
  WANDER,
  all,
  any,
  below,
  functionOf,
  gameWith,
  listed,
  listedFunction,
  programOf,
  rule,
  saved,
  withCondition,
} from "../sim/function-fixture.mjs";

const SENT = { mapId: "forest", characterId: 1 };
const REAL_MS = 1760000000000;
const use = { use: 5 };
const COLD = below("temperatureBelow", 35);
const PACK = functionOf(5, "Zdobądź", [
  rule(1, ALWAYS, EXPLORE),
  rule(2, below("healthBelow", 30), WANDER),
]);
const CAMP = functionOf(7, "Przy ogniu", [], "camp");

/** Program 1 „A” of the rules `rules`, with the functions `functions` on the list. */
const game = (rules, functions) =>
  gameWith([saved(1, "A", programOf(rules))], functions);
const sent = (...given) => send(game(...given), SENT, REAL_MS).state;

const notes = (root) =>
  [...root.querySelectorAll(".rule-panel-note")].map(
    (each) => each.textContent,
  );
const openGroup = (root) =>
  press(root.querySelector("[data-group] .rule-list-header"));
const openRule = (root, id) => press(root.querySelector(`[data-rule="${id}"]`));
const openActions = (root) =>
  press(root.querySelector(".rule-panel-action-row > .button"));
const pillsOf = (root) =>
  [...root.querySelectorAll('[aria-label="Grupy czynności"] button')].map(
    (each) => each.textContent,
  );
const pill = (root, text) =>
  press(button(root.querySelector('[aria-label="Grupy czynności"]'), text));
const cellsOf = (root) =>
  [
    ...root.querySelectorAll('[aria-label="Czynność"].rule-panel-pick button'),
  ].map((each) => each.textContent);
const cell = (root, text) =>
  press(
    button(root.querySelector('[aria-label="Czynność"].rule-panel-pick'), text),
  );
const sentence = (root) =>
  root.querySelector(".rule-panel-sentence").textContent;
const groupRules = (program) => program.groups[0].rules;

const TWO = () => [rule(1, COLD, EXPLORE), rule(2, ALWAYS, WANDER)];

test("„Zrób z tego funkcję” on Programy makes the function of the list and leaves the group with one rule", async () =>
  withPage(async (page) => {
    // decision: D-296 "„Zrób z tego funkcję” (D-1142) stands there too."
    // decision: D-1142 "The group stays in the program under its name with the condition „Zawsze” and one rule, the group's former condition → the function"
    const held = await wired(page, game(TWO()), "programs");
    await openGroup(held.root);
    await press(button(held.root, "Zrób z tego funkcję"));
    await press(button(held.root, "Utwórz funkcję"));
    const [made] = held.state.functions;
    assert.equal(made.name, "Grupa");
    assert.deepEqual(
      made.rules.map((each) => each.action),
      [EXPLORE, WANDER],
    );
    assert.deepEqual(groupRules(listed(held.state, 1).program), [
      rule(3, ALWAYS, { use: made.id }),
    ]);
    assert.equal(held.root.querySelector(".rule-panel"), null);
    assert.equal(
      held.root.ownerDocument.activeElement,
      held.root.querySelector("[data-group] .rule-list-header"),
    );
  }));

const crumb = (root) => root.querySelector(".rule-panel-crumb")?.textContent;
const escape = (element) =>
  inAct(() =>
    element.dispatchEvent(
      new element.ownerDocument.defaultView.KeyboardEvent("keydown", {
        key: "Escape",
        bubbles: true,
      }),
    ),
  );

test("„Zrób z tego funkcję” opens the choice, and giving it up leaves the group as it was", async () => {
  // decision: D-1142 "Before the function is made, the player chooses its variables (D-1207) on the rules of the group, in the place of the editing of the group, and then makes the function, with no variable too, or gives up, which leaves the group as it was."
  const taken = functionOf(5, "Grupa", []);
  const ways = {
    Anuluj: (root) => press(button(root, "Anuluj")),
    "← Grupa": (root) => press(button(root, "← Grupa")),
    Escape: (root) => escape(root.ownerDocument.activeElement),
  };
  for (const [way, giveUp] of Object.entries(ways))
    await withPage(async (page) => {
      const start = game(TWO(), [taken]);
      const held = await wired(page, start, "programs");
      await openGroup(held.root);
      await press(button(held.root, "Zrób z tego funkcję"));
      assert.equal(crumb(held.root), "Nowa funkcja „Grupa (2)”", way);
      assert.equal(held.root.querySelector(".rule-panel-name"), null, way);
      assert.equal(held.root.querySelector(".condition-item"), null, way);
      assert.equal(held.state, start, way);
      await giveUp(held.root);
      assert.equal(held.state, start, way);
      assert.equal(crumb(held.root), "Grupa 1 „Grupa”", way);
      assert.ok(
        held.root.ownerDocument.activeElement ===
          button(held.root, "Zrób z tego funkcję"),
        way,
      );
    });
});

test("„Utwórz funkcję” makes the function with the variables chosen", async () => {
  for (const mode of ["programs", "run"])
    await withPage(async (page) => {
      const start = mode === "run" ? sent(TWO()) : game(TWO());
      const held = await wired(page, start, mode);
      await openGroup(held.root);
      await press(button(held.root, "Zrób z tego funkcję"));
      await press(held.root.querySelector(".variable-choice-place > button"));
      await press(button(held.root, "Utwórz funkcję"));
      const [made] =
        mode === "run" ? held.state.run.copy.functions : held.state.functions;
      assert.deepEqual(
        made.variables.map((each) => each.name),
        ["liczba"],
        mode,
      );
      assert.equal(held.root.querySelector(".rule-panel"), null, mode);
    });
});

test("a group with no thing and no number makes the function at once", async () =>
  withPage(async (page) => {
    // decision: D-1142 "The condition of the group stands outside that choice, since it goes to the rule in the program, and a group whose rules hold no thing and no number makes the function at once."
    const held = await wired(
      page,
      game([rule(1, ALWAYS, EXPLORE)]),
      "programs",
    );
    await openGroup(held.root);
    await press(button(held.root, "Zrób z tego funkcję"));
    assert.equal(held.state.functions.length, 1);
    assert.equal(held.root.querySelector(".rule-panel"), null);
  }));

test("„Zrób z tego funkcję” in a map run makes the function in the copy alone", async () =>
  withPage(async (page) => {
    // decision: D-1142 "A function made in a map run stands in that map run alone, its pick of an action included"
    const held = await wired(page, sent(TWO()), "run");
    await openGroup(held.root);
    await press(button(held.root, "Zrób z tego funkcję"));
    await press(button(held.root, "Utwórz funkcję"));
    assert.deepEqual(held.state.functions, []);
    const [made] = held.state.run.copy.functions;
    assert.equal(made.name, "Grupa");
    assert.equal(
      groupRules(held.state.run.copy.program)[0].action.use,
      made.id,
    );
    await openRule(held.root, 3);
    await openActions(held.root);
    await pill(held.root, "Funkcje");
    assert.deepEqual(cellsOf(held.root), ["Grupa"]);
  }));

test("„Zrób z tego funkcję” stands off with its reason", async () => {
  // decision: D-1142 "The button stands off, with a sentence why, where the group is empty, where it holds a use of a function and where it has an element that does not work in this version"
  const cases = [
    [[], "Grupa nie ma reguł."],
    [
      [rule(1, ALWAYS, use)],
      "Grupa używa już funkcji, a funkcja nie może używać innej.",
    ],
    [
      [rule(1, ALWAYS, { gone: "Stara czynność" })],
      "Grupa ma element, który nie działa w tej wersji gry.",
    ],
  ];
  for (const [rules, reason] of cases)
    await withPage(async (page) => {
      const held = await wired(page, game(rules, [PACK]), "programs");
      await openGroup(held.root);
      assert.equal(button(held.root, "Zrób z tego funkcję").disabled, true);
      assert.ok(notes(held.root).includes(reason), reason);
    });
});

test("„Rozwiń na reguły” turns one use into plain rules and leaves the other use", async () =>
  withPage(async (page) => {
    // decision: D-1143 "The function and its other uses stay as they are"
    const rules = [rule(1, COLD, use), rule(2, ALWAYS, use)];
    const held = await wired(page, sent(rules, [PACK]), "run");
    await openRule(held.root, 1);
    await press(button(held.root, "Rozwiń na reguły"));
    const after = groupRules(held.state.run.copy.program);
    assert.deepEqual(
      after.map((each) => each.action),
      [EXPLORE, WANDER, use],
    );
    assert.deepEqual(after[1].condition, all(COLD, below("healthBelow", 30)));
    assert.deepEqual(held.state.run.copy.functions[0].rules, PACK.rules);
    assert.equal(held.root.querySelector(".rule-panel"), null);
    assert.equal(
      held.root.ownerDocument.activeElement,
      held.root.querySelector(`[data-rule="${after[0].id}"]`),
    );
  }));

test("„Rozwiń na reguły” on Programy changes the saved program", async () =>
  withPage(async (page) => {
    const held = await wired(
      page,
      game([rule(1, ALWAYS, use)], [PACK]),
      "programs",
    );
    await openRule(held.root, 1);
    await press(button(held.root, "Rozwiń na reguły"));
    assert.deepEqual(
      groupRules(listed(held.state, 1).program).map((each) => each.action),
      [EXPLORE, WANDER],
    );
    assert.deepEqual(listedFunction(held.state, 5).rules, PACK.rules);
  }));

test("„Rozwiń na reguły” stands off with its reason, and stands at a use alone", async () => {
  // decision: D-1143 "The button stands off, with a sentence why, where the condition of the rule or the function has an element that does not work in this version (D-547), and where a joined condition would be deeper than the check of a program takes"
  let deep = any(COLD, COLD);
  for (let level = 1; level < 100; level += 1) deep = any(deep, COLD);
  const goneFunction = functionOf(5, "Zdobądź", [
    rule(1, ALWAYS, { gone: "Stara czynność" }),
  ]);
  const cases = [
    [
      { gone: "Stary warunek" },
      PACK,
      "Warunek reguły ma element, który nie działa w tej wersji gry.",
    ],
    [
      ALWAYS,
      goneFunction,
      "Funkcja ma element, który nie działa w tej wersji gry.",
    ],
    [deep, PACK, "Połączony warunek byłby zbyt złożony."],
  ];
  for (const [condition, held, reason] of cases)
    await withPage(async (page) => {
      const shown = await wired(
        page,
        game([rule(1, condition, use)], [held]),
        "programs",
      );
      await openRule(shown.root, 1);
      assert.equal(button(shown.root, "Rozwiń na reguły").disabled, true);
      assert.ok(notes(shown.root).includes(reason), reason);
    });
  await withPage(async (page) => {
    const held = await wired(page, game(TWO(), [PACK]), "programs");
    await openRule(held.root, 1);
    assert.equal(button(held.root, "Rozwiń na reguły"), undefined);
  });
});

test("the group „Funkcje” stands last with the functions of the program's kind, and a pick makes a use", async () =>
  withPage(async (page) => {
    // decision: D-290 "Besides these the pick of an action holds the group „Funkcje” with the player's functions of the program's kind"
    const held = await wired(
      page,
      game([rule(1, ALWAYS, EXPLORE)], [PACK, CAMP]),
      "programs",
    );
    await openRule(held.root, 1);
    await openActions(held.root);
    assert.equal(pillsOf(held.root).at(-1), "Funkcje");
    await pill(held.root, "Funkcje");
    assert.deepEqual(cellsOf(held.root), ["Zdobądź"]);
    await cell(held.root, "Zdobądź");
    assert.deepEqual(groupRules(listed(held.state, 1).program), [
      rule(1, ALWAYS, use),
    ]);
    assert.equal(sentence(held.root), "Gdy zawsze, postać robi: Zdobądź.");
    const row = held.root.querySelector(".rule-panel-action");
    assert.equal(
      row.querySelector("button").getAttribute("aria-label"),
      "Czynność: Zdobądź",
    );
    assert.equal(row.querySelector(".rule-panel-time"), null);
    assert.equal(
      held.root.querySelector(".rule-panel-no-target").textContent,
      "Ta czynność nie potrzebuje celu.",
    );
  }));

test("a camp program is offered the camp functions alone", async () =>
  withPage(async (page) => {
    // decision: D-1146 "Only programs of its kind use it, and the pick of an action of a program shows only the functions of the program's kind."
    const camp = saved(
      2,
      "Obóz",
      programOf([rule(1, ALWAYS, { kind: "eat", item: "berry" })]),
      "camp",
    );
    const start = gameWith([saved(1, "A", programOf([])), camp], [PACK, CAMP]);
    const held = await wired(page, start, "programs");
    await inAct(() => held.panel.showProgram(2));
    await openRule(held.root, 1);
    await openActions(held.root);
    await pill(held.root, "Funkcje");
    assert.deepEqual(cellsOf(held.root), ["Przy ogniu"]);
  }));

test("the group „Funkcje” stands neither without a function nor in the editing of a function's rule", async () => {
  // decision: D-290 "Besides these the pick of an action holds the group „Funkcje” with the player's functions of the program's kind, which does not stand where the player has none or at the editing of a rule of a function."
  await withPage(async (page) => {
    const held = await wired(page, game(TWO(), [CAMP]), "programs");
    await openRule(held.root, 1);
    await openActions(held.root);
    assert.ok(!pillsOf(held.root).includes("Funkcje"));
  });
  await withPage(async (page) => {
    const held = await wired(
      page,
      game([rule(1, ALWAYS, use)], [PACK]),
      "programs",
    );
    await press(held.root.querySelector('[data-rule="1"] .collapser'));
    await press(held.root.querySelector(".rule-inner .rule-list-row"));
    await openActions(held.root);
    assert.ok(!pillsOf(held.root).includes("Funkcje"));
  });
});

test("in a rule just added a condition picked after a function writes no action over it", async () =>
  withPage(async (page) => {
    const held = await wired(
      page,
      game([rule(1, ALWAYS, EXPLORE)], [PACK]),
      "programs",
    );
    await press(button(held.root, "+ reguła"));
    await openActions(held.root);
    await pill(held.root, "Funkcje");
    await cell(held.root, "Zdobądź");
    await press(
      held.root.querySelector(".condition-item .condition-body > .button"),
    );
    await press(
      button(
        held.root.querySelector('[aria-label="Grupy warunków"]'),
        "Plecak",
      ),
    );
    await press(
      [...held.root.querySelectorAll(".pick-cell")].find((each) =>
        each.textContent.startsWith("Zapas"),
      ),
    );
    const added = groupRules(listed(held.state, 1).program).at(-1);
    assert.equal(added.condition.kind, "itemBelow");
    assert.deepEqual(added.action, use);
  }));

/** The texts the chronicle gives for the edit of the copy that took `before` to `after`. */
const entries = (before, after, move = null) =>
  actEntries({ kind: "edit", move }, before, after).map((each) => each.text);

test("the chronicle names the function of a use a rule of the copy gets or loses", () => {
  const before = sent([rule(1, ALWAYS, use)], [PACK]);
  const after = unfoldUseInCopy(before, 1).state;
  assert.equal(
    entries(before, after)[0],
    "Usunięto regułę 1.1: Zawsze → Zdobądź",
  );
});

test("a change of a function in a map run gives one entry, under the number of the first use it shows in", () => {
  // decision: D-292 "A change of a rule of a function that the program uses several times stands in the chronicle as one entry, with the number of the first use in which the change shows."
  const rules = [
    rule(1, ALWAYS, EXPLORE),
    rule(2, ALWAYS, use),
    rule(3, ALWAYS, use),
  ];
  const before = sent(rules, [PACK]);
  const changed = withCondition(PACK, 2, below("healthBelow", 50));
  const after = editFunctionInCopy(before, 5, changed).state;
  assert.deepEqual(entries(before, after), [
    "Zmieniono regułę 1.2.2: „Zdrowie poniżej 30 pkt → Wędruj” na " +
      "„Zdrowie poniżej 50 pkt → Wędruj”",
  ]);
  const moved = editFunctionInCopy(before, 5, {
    rules: [PACK.rules[1], PACK.rules[0]],
    nextRuleId: PACK.nextRuleId,
  }).state;
  assert.deepEqual(
    entries(before, moved, {
      kind: "rule",
      ruleId: innerRuleId({ user: 3, inner: 2 }),
    }),
    ["Przesunięto regułę 1.2.2 na 1.2.1: Zdrowie poniżej 30 pkt → Wędruj"],
  );
});

test("the rules that never fired are named one by one inside a use of a function", () => {
  const empty = functionOf(6, "Pusta", []);
  const state = sent(
    [rule(1, ALWAYS, use), rule(2, ALWAYS, { use: 6 })],
    [PACK, empty],
  );
  const fired = { [innerRuleId({ user: 1, inner: 1 })]: 2 };
  assert.deepEqual(unfiredRules({ ...state, ruleCounts: fired }), [
    { number: "1.1.2", text: "Zdrowie poniżej 30 pkt → Wędruj" },
    { number: "1.2", text: "Zawsze → Pusta" },
  ]);
});
