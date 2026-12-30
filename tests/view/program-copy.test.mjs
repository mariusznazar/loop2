// „Kopiuj regułę” and „Kopiuj z regułami” at the bottom of the editing of a rule and of a rule group
// (D-987, D-288, D-296, D-547), on both screens of the program panel. The look and the scroll of a real
// page are the browser check's (D-88).
import { assert, inAct, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { copyGroup, copyRule } from "../../dist/browser/view/program-editor.js";
import {
  SCREENS,
  buttonNamed,
  editingOf,
  pressed,
  wiredPanel,
} from "./wired-program-panel.mjs";

const ALWAYS = { kind: "always" };
const FEW_STICKS = { kind: "itemBelow", item: "stick", value: 8 };
const GATHER = { kind: "gather", resource: "stick" };
const WALK = { kind: "walkTo", resource: "stick" };
const group = (id, name, rules, condition = ALWAYS) => ({
  id,
  name,
  condition,
  rules,
});
/** „Jagody” with rules 1 and 2 under a condition of its own, and „Druga” with rule 3. */
const groups = () => [
  group(
    1,
    "Jagody",
    [
      { id: 1, condition: FEW_STICKS, action: GATHER },
      { id: 2, condition: ALWAYS, action: WALK },
    ],
    { kind: "satietyBelow", value: 40 },
  ),
  group(2, "Druga", [
    { id: 3, condition: ALWAYS, action: { kind: "explore" } },
  ]),
];
const programOf = (each) => ({
  groups: each,
  tripPlan: { take: [], bring: [] },
  nextGroupId: 9,
  nextRuleId: 20,
});
const GONE = { gone: "Zbierz — Kora" };
const GONE_NOTE =
  "Żeby skopiować, najpierw wymień albo usuń element, który nie działa w tej wersji.";

const headerOf = (root, id) =>
  root.querySelector(`[data-group="${id}"] .rule-list-header`);
const rowOf = (root, id) => root.querySelector(`[data-rule="${id}"]`);
const crumbOf = (root) => root.querySelector(".rule-panel-crumb")?.textContent;
/** The ids of the program's groups and rules, in their order. */
const idsOf = (program) =>
  program.groups.map((each) => [each.id, each.rules.map((rule) => rule.id)]);

/** Every element scrolled into sight, in order: jsdom scrolls nothing. */
function recordScrolls(window) {
  const scrolls = [];
  window.Element.prototype.scrollIntoView = function scrollIntoView() {
    scrolls.push(this);
  };
  return scrolls;
}

// Breaks: a copy put elsewhere than right under its original, in another group, with the original's
// identity or with another condition or action, and an original changed by the copying.
test("the copy of a rule stands right under it in its group with a fresh identity, and the original stays", () => {
  // decision: D-987 "„Kopiuj regułę”, at the bottom of the editing of a rule, puts a duplicate of the rule right under it in its rule group"
  const program = programOf(groups());
  const next = copyRule(program, 1, 0);
  assert.deepEqual(next.groups[0].rules, [
    { id: 1, condition: FEW_STICKS, action: GATHER },
    { id: 20, condition: FEW_STICKS, action: GATHER },
    { id: 2, condition: ALWAYS, action: WALK },
  ]);
  assert.deepEqual(next.groups[1], program.groups[1]);
  assert.equal(next.nextRuleId, 21);
  assert.deepEqual(program, programOf(groups()));
  assert.equal(copyRule(program, 1, 2), null);
  assert.equal(copyRule(program, 7, 0), null);
});

// Breaks: a copied group put at the end of the list, its rules in another order or with the identities
// of the originals, its condition lost, and its name not numbered.
test("the copy of a group stands right under it with its condition and its rules in their order, all with fresh identities", () => {
  // decision: D-987 "„Kopiuj regułę”, at the bottom of the editing of a rule, puts a duplicate of the rule right under it in its rule group and opens the editing of the duplicate, and „Kopiuj z regułami”, at the bottom of the editing of a rule group, puts a duplicate of the group with its rules, in their order, right under it"
  const program = programOf(groups());
  const next = copyGroup(program, 1);
  assert.deepEqual(idsOf(next), [
    [1, [1, 2]],
    [9, [20, 21]],
    [2, [3]],
  ]);
  assert.deepEqual(next.groups[1], {
    id: 9,
    name: "Jagody (2)",
    condition: { kind: "satietyBelow", value: 40 },
    rules: [
      { id: 20, condition: FEW_STICKS, action: GATHER },
      { id: 21, condition: ALWAYS, action: WALK },
    ],
  });
  assert.equal(next.nextGroupId, 10);
  assert.equal(next.nextRuleId, 22);
  assert.equal(copyGroup(program, 7), null);
});

// Breaks: a number given twice, a name compared with regard to letter case, and „ (2)” for no name.
test("the name of a copied group takes the smallest free number from 2, letter case ignored, and a blank name stays", () => {
  // decision: D-987 "The duplicate of a rule group takes the name of the group, a space and „(n)” for the smallest n from 2 that no rule group of the program bears, letter case ignored, as the copy of a program takes its name (D-169), and a group with no name to read gives a duplicate with none."
  const named = (id, ...names) =>
    copyGroup(
      programOf(names.map((name, at) => group(at + 1, name, []))),
      id,
    ).groups.find((each) => each.id === 9).name;
  assert.equal(named(1, "Jagody", "Jagody (2)"), "Jagody (3)");
  assert.equal(named(1, "Jagody", "JAGODY (2)", "Jagody (4)"), "Jagody (3)");
  assert.equal(named(2, "Jagody", "Jagody (2)"), "Jagody (2) (2)");
  assert.equal(named(1, "", "Jagody"), "");
  assert.equal(named(1, "  ", "Jagody"), "  ");
});

for (const mode of SCREENS) {
  // Breaks: the button missing on one screen or standing elsewhere than beside the deletion, the editing
  // staying on the original or closing, the copy opened on a pick, and a deletion of the copy that takes
  // the original.
  test(`„Kopiuj regułę” stands beside „Usuń regułę”, and the editing of the copy opens (${mode})`, async () => {
    // decision: D-288 "The editing of a rule, on `panel` framed in `accent`, holds at its top „← Program” and the breadcrumb „Grupa {n} „{nazwa}” › Reguła {n.m}”, under them the rule as one sentence on `highlight`, „Gdy {warunek}, postać robi: {czynność}.”, then the sections „Kiedy”, holding the condition, and „Co robi”, holding the action, each under a small `accent` heading, and at its bottom „Usuń regułę”, „Kopiuj regułę” (D-987) and the main button „Gotowe” (D-306)"
    // decision: D-987 "„Kopiuj regułę”, at the bottom of the editing of a rule, puts a duplicate of the rule right under it in its rule group and opens the editing of the duplicate"
    await withPage(async (page) => {
      const game = await wiredPanel(page, mode, groups());
      await pressed(rowOf(game.root, 1), "the row of rule 1");
      assert.deepEqual(
        [
          ...game.root
            .querySelector(".rule-panel-bottom")
            .querySelectorAll("button"),
        ].map((button) => button.textContent),
        ["Usuń regułę", "Kopiuj regułę", "Gotowe"],
      );
      await pressed(buttonNamed(game.root, "Kopiuj regułę"), "the button");
      assert.equal(game.edits, 1);
      assert.deepEqual(idsOf(game.program()), [
        [1, [1, 4, 2]],
        [2, [3]],
      ]);
      assert.equal(crumbOf(game.root), "Grupa 1 „Jagody” › Reguła 1.2");
      assert.equal(game.root.querySelector(".rule-panel-pick"), null);
      assert.equal(page.document.activeElement.textContent, "← Program");
      await pressed(buttonNamed(game.root, "Usuń regułę"), "the deletion");
      assert.deepEqual(idsOf(game.program()), [
        [1, [1, 2]],
        [2, [3]],
      ]);
    });
  });

  // Breaks: the editing of the original staying open, the copy folded or out of sight, and the focus
  // given to the header of the original.
  test(`„Kopiuj z regułami” stands beside „Usuń z regułami”, and the list comes back with the copy unfolded, in sight and focused (${mode})`, async () => {
    // decision: D-296 "A click with no movement on the header of a rule group opens the editing of the group (D-288) with the group's name and condition, and „Usuń z regułami”, which deletes the group with its rules, stands at the bottom of that editing in every layout, „Kopiuj z regułami”, which copies it with them (D-987), beside it."
    // decision: D-987 "„Kopiuj regułę”, at the bottom of the editing of a rule, puts a duplicate of the rule right under it in its rule group and opens the editing of the duplicate, and „Kopiuj z regułami”, at the bottom of the editing of a rule group, puts a duplicate of the group with its rules, in their order, right under it and brings back the list with the duplicate unfolded and in sight."
    await withPage(async (page) => {
      const game = await wiredPanel(page, mode, groups());
      // The original folded, and the number the copy takes folded from a program put back since.
      await inAct(() =>
        game.folding.set(mode === "run" ? "copy" : "1", [1, 3]),
      );
      await pressed(headerOf(game.root, 1), "the header of the group");
      assert.deepEqual(
        [
          ...game.root
            .querySelector(".rule-panel-bottom")
            .querySelectorAll("button"),
        ].map((button) => button.textContent),
        [
          "Usuń z regułami",
          "Kopiuj z regułami",
          "Zrób z tego funkcję",
          "Gotowe",
        ],
      );
      const scrolls = recordScrolls(page.document.defaultView);
      await pressed(buttonNamed(game.root, "Kopiuj z regułami"), "the button");
      assert.equal(game.edits, 1);
      assert.equal(editingOf(game.root), null, "the list is back");
      assert.deepEqual(idsOf(game.program()), [
        [1, [1, 2]],
        [3, [4, 5]],
        [2, [3]],
      ]);
      assert.equal(rowOf(game.root, 1), null, "the original stays folded");
      assert.ok(rowOf(game.root, 4), "the copy stands unfolded");
      assert.equal(page.document.activeElement, headerOf(game.root, 3));
      assert.deepEqual(
        scrolls.map((each) => each === headerOf(game.root, 3)),
        [false, true],
        "the copy and then its header",
      );
      assert.equal(scrolls[0].dataset.group, "3");
    });
  });
}

/** The panel of Programy with the rule `ruleId` open on the pick of its one condition, changed there to „Sytość”. */
async function conditionChanged(game, ruleId) {
  await pressed(rowOf(game.root, ruleId), `the row of rule ${ruleId}`);
  await pressed(
    game.root.querySelector(".condition-body > .button"),
    "the row of the condition",
  );
  await pressed(buttonNamed(game.root, "Ciało"), "the group „Ciało”");
  await pressed(
    [...game.root.querySelectorAll(".pick-cell")].find(
      (cell) => cell.textContent === "Sytość",
    ),
    "the cell „Sytość”",
  );
  await pressed(buttonNamed(game.root, "Gotowe"), "„Gotowe”");
}

// Breaks: a copy that shares its rules with the original, so that a change of either side changes both.
test("a change of a copied group or rule leaves the original as it is, and a change of the original leaves the copy", async () => {
  // decision: D-987 "The duplicate holds what the original holds, a later change of one leaves the other as it is, and the counts „Wykonano” of the duplicate start at zero while those of the original stay."
  await withPage(async (page) => {
    const game = await wiredPanel(page, "programs", groups());
    const contents = (at) =>
      game.program().groups[at].rules.map(({ condition }) => condition.kind);
    await pressed(headerOf(game.root, 1), "the header of the group");
    await pressed(buttonNamed(game.root, "Kopiuj z regułami"), "the button");
    // The copy is the group 3 with the rules 4 and 5.
    await conditionChanged(game, 5);
    assert.deepEqual(contents(1), ["itemBelow", "satietyBelow"]);
    assert.deepEqual(contents(0), ["itemBelow", "always"], "the original");
    await conditionChanged(game, 1);
    assert.deepEqual(contents(0), ["satietyBelow", "always"]);
    assert.deepEqual(contents(1), ["itemBelow", "satietyBelow"], "the copy");

    await pressed(rowOf(game.root, 2), "the row of rule 2");
    await pressed(buttonNamed(game.root, "Kopiuj regułę"), "the button");
    await pressed(buttonNamed(game.root, "Gotowe"), "„Gotowe”");
    await conditionChanged(game, 6);
    assert.deepEqual(contents(0), ["satietyBelow", "always", "satietyBelow"]);
  });
});

// Breaks: the counts of the original lost or carried over to the copy.
test("the copy counts „Wykonano” from zero and the original keeps its count", async () => {
  // decision: D-987 "The duplicate holds what the original holds, a later change of one leaves the other as it is, and the counts „Wykonano” of the duplicate start at zero while those of the original stay."
  await withPage(async (page) => {
    const game = await wiredPanel(page, "run", groups());
    game.state = { ...game.state, ruleCounts: { 1: 7, 2: 5, 3: 0 } };
    await pressed(rowOf(game.root, 1), "the row of rule 1");
    await pressed(buttonNamed(game.root, "Kopiuj regułę"), "the button");
    assert.deepEqual(game.state.ruleCounts, {
      1: 7,
      4: 0,
      2: 5,
      3: 0,
    });
    await pressed(buttonNamed(game.root, "Gotowe"), "„Gotowe”");
    await pressed(headerOf(game.root, 1), "the header of the group");
    await pressed(buttonNamed(game.root, "Kopiuj z regułami"), "the button");
    assert.deepEqual(game.state.ruleCounts, {
      1: 7,
      4: 0,
      2: 5,
      5: 0,
      6: 0,
      7: 0,
      3: 0,
    });
  });
});

// Breaks: an editor in which nothing is kept, the copying included, once the copy of a map run holds a rule
// with a resource the map lacks: the check of the edit throws and the list stays as it was.
test("a rule with a resource the map lacks is copied in a map run, and a group is added beside it", async () => {
  await withPage(async (page) => {
    const ore = { kind: "chip", resource: "ore" };
    const game = await wiredPanel(page, "run", [
      group(1, "Ruda", [{ id: 1, condition: ALWAYS, action: ore }]),
    ]);
    await pressed(rowOf(game.root, 1), "the row of rule 1");
    await pressed(buttonNamed(game.root, "Kopiuj regułę"), "the button");
    await pressed(buttonNamed(game.root, "Gotowe"), "„Gotowe”");
    await pressed(buttonNamed(game.root, "+ grupa"), "„+ grupa”");
    assert.deepEqual(idsOf(game.program()), [
      [1, [1, 2]],
      [2, []],
    ]);
    assert.deepEqual(
      game.program().groups[0].rules.map(({ action }) => action),
      [ore, ore],
    );
  });
});

// Breaks: a copying that hands the game a program its check refuses, a button that looks alive and does
// nothing, no sentence of why, and the disabled state left once the element is gone.
test("a rule and a group with an element the game no longer has cannot be copied, and a sentence says what to do first", async () => {
  // decision: D-547 "The player replaces it with an element of today or deletes it, and an edit of another place leaves it as it is, moving its rule or its row included, while the check of a program refuses an edit that adds one, doubles one or changes its name, so a rule or a rule group that holds one is not copied: its copying button (D-987) stands disabled, with a sentence that the element is first to be replaced or deleted."
  const broken = () => [
    group(1, "Jagody", [
      { id: 1, condition: ALWAYS, action: GONE },
      { id: 2, condition: ALWAYS, action: WALK },
    ]),
    group(2, "Druga", [{ id: 3, condition: ALWAYS, action: WALK }], GONE),
  ];
  const program = programOf(broken());
  assert.equal(copyRule(program, 1, 0), null);
  assert.equal(copyGroup(program, 1), null);
  assert.equal(copyGroup(program, 2), null);
  const inBracket = {
    connective: "all",
    parts: [ALWAYS, { connective: "any", parts: [GONE, ALWAYS] }],
  };
  assert.equal(
    copyRule(
      programOf([
        group(1, "Jagody", [{ id: 1, condition: inBracket, action: WALK }]),
      ]),
      1,
      0,
    ),
    null,
  );
  await withPage(async (page) => {
    const game = await wiredPanel(page, "programs", broken());
    const bottom = () => game.root.querySelector(".rule-panel-bottom");
    const stands = async (target, name, disabled) => {
      await pressed(target, name);
      const button = buttonNamed(bottom(), name);
      assert.equal(button.disabled, disabled, name);
      assert.equal(bottom().textContent.includes(GONE_NOTE), disabled, name);
      await pressed(buttonNamed(bottom(), "Gotowe"), "„Gotowe”");
    };
    await stands(rowOf(game.root, 1), "Kopiuj regułę", true);
    await stands(headerOf(game.root, 1), "Kopiuj z regułami", true);
    await stands(headerOf(game.root, 2), "Kopiuj z regułami", true);
    // A sound rule beside a gone one, and one in a group whose own condition is gone, are copied.
    await stands(rowOf(game.root, 2), "Kopiuj regułę", false);
    await stands(rowOf(game.root, 3), "Kopiuj regułę", false);
    assert.equal(game.edits, 0);
  });
});
