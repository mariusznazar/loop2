// The rule panel and the rule list with „Wytwórz” and „Opatrz” (D-443, D-293, D-306, D-363) on jsdom
// through tests/view/page-document.mjs (D-264): the closed action field with its target, its price and
// its time, the times at the cells of the pick of a target, a pick of a target changing the rule, and
// the row of the rule; and the times of „Zjedz”, which its target gives too. The editor's functions
// have their cases in program-editor.test.mjs; here the panel and the list draw them. The real focus
// ring and the look are the browser check's (D-88).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { showKindOf } from "./thing-kinds.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { createCharacter, send } from "../../dist/browser/sim/game.js";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";
import { RuleListView } from "../../dist/browser/view/rule-list.js";
import { RulePanelView } from "../../dist/browser/view/rule-panel.js";

const ALWAYS = { kind: "always" };
const CRAFT_BANDAGE = { kind: "craft", item: "bandage" };
// The first target „Wytwórz” offers in the data's order, the rope with its recipe of its own (D-443).
const CRAFT_ROPE = { kind: "craft", item: "rope" };
const TEND_BANDAGE = { kind: "tend", item: "bandage" };

// The recipe's pieces and minutes and the minutes of „Opatrz” stand only in the game's data (D-82), so
// the texts below are built from it, the price by shape: each piece's count and a form of its name.
const RECIPE = ITEMS.bandage.recipe;
const MAKING_PRICE = RECIPE.uses
  .map(({ item, count }) => {
    const { name, plural } = ITEMS[item];
    return `${count} (?:${name}|${plural.few}|${plural.many})`;
  })
  .join(", ");
/** The name of the row of the action „Wytwórz — Opatrunek” with its price. */
const CRAFT_FIELD = new RegExp(
  `^Czynność: Wytwórz — Opatrunek \\(${MAKING_PRICE}\\)`,
);
/** The cell of the bandage in the pick of the target of „Wytwórz”, with its price. */
const CRAFT_CELL = new RegExp(`^Opatrunek \\(${MAKING_PRICE}\\)$`);
const MAKING_TIME = `${RECIPE.minutes} min`;
const TEND_TIME = `${ACTIONS.tend.minutes} min`;

/** One group of three rules holding `actions`, the first rule with the id 1. */
function programOf(...actions) {
  return {
    groups: [
      {
        id: 1,
        name: "Pierwsza",
        condition: ALWAYS,
        rules: actions.map((action, at) => ({
          id: at + 1,
          condition: ALWAYS,
          action,
        })),
      },
    ],
    tripPlan: { take: [], bring: [] },
    nextGroupId: 2,
    nextRuleId: actions.length + 1,
  };
}

/** A game in a map run whose Understanding holds everything. */
function runningGame() {
  return send(
    createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state,
    { mapId: "forest", characterId: 1 },
    1760000000000,
  ).state;
}

/**
 * Runs `check` with a second item laid over the built `ITEMS`, whose row holds a recipe of 15 minutes
 * and a healing property, and takes it away after, whatever `check` does: no data of the game holds it.
 */
async function withSplint(check) {
  ITEMS.splint = {
    name: "szyna",
    plural: { few: "szyny", many: "szyn" },
    icon: "first-aid-kit",
    iconTitle: "First aid kit icon",
    revealedBy: { kind: "gathered", item: "stick" },
    recipe: { uses: [{ item: "stick", count: 3 }], minutes: 15 },
    healing: { health: 10 },
    group: "healing",
  };
  try {
    await check();
  } finally {
    delete ITEMS.splint;
  }
}

/** Draws `component` in a root of its own on `page`; `update(props)` draws it again at once. */
function drawnIn(page, component, handlers, props) {
  const element = page.ownerDocument.createElement("div");
  const root = createRoot(element);
  const update = (next) =>
    flushSync(() =>
      root.render(createElement(component, { ...next, ...handlers })),
    );
  update(props);
  return { element, update };
}

/** The panel placed on the page closed and then opened on `open`, with what it hands the page in `calls`. */
async function mountPanel({ root }, program, open, state = newKnowingGame()) {
  const calls = [];
  const props = { state, program, open, copy: false };
  let panel = null;
  await inAct(() => {
    panel = drawnIn(
      root,
      RulePanelView,
      {
        onCommit: (next) => calls.push(next),
        onClose: () => {},
      },
      { ...props, open: null },
    );
    root.append(panel.element);
  });
  await inAct(() => panel.update(props));
  return { calls };
}

/** The rule list and the panel side by side, wired as the page wires them. */
async function mountEditor({ root }, program, state = newKnowingGame()) {
  const page = { program, open: null, commits: [] };
  let list = null;
  let panel = null;
  const redraw = () => {
    list.update({
      state,
      program: page.program,
      counts: null,
      folded: [],
      open: page.open,
    });
    panel.update({
      state,
      program: page.program,
      open: page.open,
      copy: false,
    });
  };
  const onCommit = (next) => {
    page.commits.push(next);
    page.program = next;
    redraw();
  };
  const onOpen = (target) => {
    page.open = target;
    redraw();
  };
  await inAct(() => {
    list = drawnIn(
      root,
      RuleListView,
      { onCommit, onOpen, onFoldedChange: () => {} },
      { state, program, counts: null, folded: [], open: null },
    );
    panel = drawnIn(
      root,
      RulePanelView,
      { onCommit, onClose: () => {} },
      { state, program, open: null, copy: false },
    );
    root.append(list.element, panel.element);
  });
  return page;
}

const panelOf = (root) => root.querySelector(".rule-panel");
const rowOf = (root, id) => root.querySelector(`[data-rule="${id}"]`);
const cellsIn = (element) => [...element.querySelectorAll(".pick-cell")];
/** The name a cell shows, without the reason drawn inside it. */
const nameOf = (cell) => {
  const copy = cell.cloneNode(true);
  copy.querySelectorAll(".pick-cell-reason").forEach((node) => node.remove());
  return copy.textContent;
};
/** The cell whose name is `name`: a text or, for a name with numbers of the data in it, a shape. */
const cellNamed = (element, name) =>
  cellsIn(element).find((cell) =>
    name instanceof RegExp ? name.test(nameOf(cell)) : nameOf(cell) === name,
  );
const timeAt = (cell) =>
  cell.parentElement.querySelector(".rule-panel-time")?.textContent ?? null;
const textIn = (element, selector) =>
  element.querySelector(selector)?.textContent ?? null;

/** The pick of the field labelled `label` in the panel. */
const pickOfField = (panel, label) =>
  panel.querySelector(`.rule-panel-pick[aria-label="${label}"]`);
/** The row of the action: its accessible name reads the action with its target and its price. */
const actionRowOf = (panel) =>
  panel.querySelector('button[aria-label^="Czynność"]');
/** The time beside the action in its row. */
const rowTimeOf = (row) =>
  (
    row.querySelector(".rule-panel-time") ??
    row.parentElement.querySelector(".rule-panel-time")
  )?.textContent ?? null;
/** The button of the group `label` of an open pick, which is no cell. */
const pill = (panel, label) =>
  [...panel.querySelectorAll("button")].find(
    (button) => !button.matches(".pick-cell") && button.textContent === label,
  );
/** Opens the pick of the action by a click on its row, as the player does. */
const openAction = (page) => press(actionRowOf(panelOf(page.root)));

// Catches the row of the action reading only the verb („Wytwórz”, with no target and no price), the
// price taken from the bare verb (none) and not from its target, or no time beside a verb whose time
// its target gives.
test("the closed row of the action „Wytwórz” and „Opatrz” shows the verb, its target and its price, with the time of one carrying out beside it", async () => {
  // decision: D-363 "The rule panel shows beside an action what it costs, read from the game's data, in brackets after the action's name"
  // decision: D-363 "An action whose price its target gives, „Wytwórz” and „Opatrz” with an item as the target, shows no price at its cell of the pick of actions"
  // decision: D-293 "Beside a program rule's action, in its row and in the rule panel, stands the time one carrying out of the action takes"
  for (const state of [newKnowingGame(), runningGame()]) {
    for (const [action, value, time] of [
      [CRAFT_BANDAGE, CRAFT_FIELD, MAKING_TIME],
      [
        TEND_BANDAGE,
        /^Czynność: Opatrz — Opatrunek \(1 opatrunek\)/,
        TEND_TIME,
      ],
    ]) {
      await withPage(async (page) => {
        await mountPanel(
          page,
          programOf(action),
          { groupId: 1, ruleId: 1 },
          state,
        );
        const row = actionRowOf(panelOf(page.root));
        assert.match(row.getAttribute("aria-label"), value);
        assert.equal(rowTimeOf(row), time);
      });
    }
  }
});

// Catches the cell of „Wytwórz” in the pick of actions with a price or a time of its own, or the cell
// of „Opatrz” without its time.
test("in the pick of actions the cell „Wytwórz” shows no price and no time, and the cell „Opatrz” shows its time and no price", async () => {
  // decision: D-293 "The cell „Wytwórz” of the pick of actions shows no time, since the recipe of its target gives the time, and the cell „Opatrz” shows its own"
  // decision: D-363 "An action whose price its target gives, „Wytwórz” and „Opatrz” with an item as the target, shows no price at its cell of the pick of actions"
  await withPage(async (page) => {
    await mountPanel(page, programOf({ kind: "explore" }), {
      groupId: 1,
      ruleId: 1,
    });
    await openAction(page);
    await press(pill(panelOf(page.root), "Wytwarzanie"));
    const craft = cellNamed(panelOf(page.root), "Wytwórz");
    assert.ok(craft, "the cell of „Wytwórz” has no price in its name");
    assert.equal(timeAt(craft), null);
    await press(pill(panelOf(page.root), "Walka"));
    const tend = cellNamed(panelOf(page.root), "Opatrz");
    assert.ok(tend, "the cell of „Opatrz” has no price in its name");
    assert.equal(timeAt(tend), TEND_TIME);
  });
});

// Catches the time of the cell taken from the bare verb (none) or from the held target for every
// cell, a time beside the cells of „Opatrz”, whose minutes are its own, or beside those of a resource.
test("the cells of the pick of a target of „Wytwórz” show the time of each target beside it, and those of „Opatrz” and of a resource show none", async () => {
  // decision: D-293 "The cell „Wytwórz” of the pick of actions shows no time, since the recipe of its target gives the time, and the cell „Opatrz” shows its own"
  // decision: D-443 "An action is a verb with a target, and the targets a verb takes follow from the properties of the items in the game's data."
  await withSplint(async () => {
    await withPage(async (page) => {
      await mountPanel(page, programOf(CRAFT_BANDAGE), {
        groupId: 1,
        ruleId: 1,
      });
      await openAction(page);
      const panel = panelOf(page.root);
      await showKindOf(panel, "Opatrunek");
      const bandage = cellNamed(panel, CRAFT_CELL);
      const splint = cellNamed(panel, "Szyna (3 patyki)");
      assert.ok(bandage, "the cell of the bandage");
      assert.equal(timeAt(bandage), MAKING_TIME);
      assert.equal(timeAt(splint), "15 min");
    });
    await withPage(async (page) => {
      await mountPanel(page, programOf(TEND_BANDAGE), {
        groupId: 1,
        ruleId: 1,
      });
      await openAction(page);
      const panel = panelOf(page.root);
      assert.equal(timeAt(cellNamed(panel, "Opatrunek (1 opatrunek)")), null);
      assert.equal(timeAt(cellNamed(panel, "Szyna (1 szyna)")), null);
    });
  });
  await withPage(async (page) => {
    await mountPanel(page, programOf({ kind: "gather", resource: "stick" }), {
      groupId: 1,
      ruleId: 1,
    });
    await openAction(page);
    const targets = cellsIn(pickOfField(panelOf(page.root), "Cel czynności"));
    assert.ok(targets.length > 0, "precondition: the targets stand");
    for (const cell of targets) assert.equal(timeAt(cell), null, nameOf(cell));
  });
});

// Catches a time at the cell of „Zjedz” in the pick of actions, no time beside a food in the pick of
// its target, or one time beside every food.
test("the cell „Zjedz” of the pick of actions shows no time, and each food in the pick of its target shows the minutes of its row", async () => {
  // decision: D-293 "The cell „Wytwórz” of the pick of actions shows no time, since the recipe of its target gives the time, and the cell „Opatrz” shows its own; an action whose time its target gives shows that time at each target of the pick of its target, beside the price, such as „Opatrunek (2 mchy)” and „10 min” beside it."
  await withPage(async (page) => {
    await mountPanel(page, programOf({ kind: "explore" }), {
      groupId: 1,
      ruleId: 1,
    });
    await openAction(page);
    await press(pill(panelOf(page.root), "Żywność"));
    const eat = cellNamed(panelOf(page.root), "Zjedz");
    assert.ok(eat, "the cell of „Zjedz”");
    assert.equal(timeAt(eat), null);
  });
  await withPage(async (page) => {
    await mountPanel(page, programOf({ kind: "eat", item: "berry" }), {
      groupId: 1,
      ruleId: 1,
    });
    await openAction(page);
    for (const [item, name] of [
      ["berry", "Jagoda (1 jagoda)"],
      ["driedBerry", "Suszona jagoda (1 suszona jagoda)"],
      ["mushroom", "Grzyb (1 grzyb)"],
    ]) {
      const cell = cellNamed(panelOf(page.root), name);
      assert.ok(cell, name);
      assert.equal(timeAt(cell), `${ITEMS[item].food.minutes} min`, name);
    }
  });
});

// Catches a pick of a target of an item verb handed to the function of a resource, which changes
// nothing for an item, the verb lost with the target, or a pick of the target held committing.
test("a pick in the second step of „Wytwórz” or „Opatrz” changes the rule's target and keeps its verb, and a pick of the held target changes nothing", async () => {
  // decision: D-306 "Each pick changes the rule at once, while a pick of the value already picked changes nothing, Enter or leaving the number field confirms the number, and in the grid of a pick the arrow keys move between the cells, a greyed one included so that its reason can be read, Enter picking and doing nothing on a greyed cell."
  // decision: D-443 "An action is a verb with a target, and the targets a verb takes follow from the properties of the items in the game's data."
  await withSplint(async () => {
    for (const [kind, held, other, otherCell] of [
      ["craft", CRAFT_CELL, "splint", "Szyna (3 patyki)"],
      ["tend", "Opatrunek (1 opatrunek)", "splint", "Szyna (1 szyna)"],
    ]) {
      await withPage(async (page) => {
        const { calls } = await mountPanel(
          page,
          programOf({ kind, item: "bandage" }),
          { groupId: 1, ruleId: 1 },
        );
        await openAction(page);
        await showKindOf(panelOf(page.root), "Opatrunek");
        await press(cellNamed(panelOf(page.root), held));
        assert.deepEqual(calls, [], `${kind}: the target held`);
        await press(cellNamed(panelOf(page.root), otherCell));
        assert.equal(calls.length, 1, kind);
        assert.deepEqual(
          calls[0].groups[0].rules[0].action,
          { kind, item: other },
          kind,
        );
      });
    }
  });
});

// Catches a pick of the verb that does not set the first target at once, that moves the pick on to the
// target, a target left out of the second step it opens, or a panel and a row that do not follow the
// program the pick made.
test("a pick of „Wytwórz” sets its first target and opens the second step with no move to it, the bandage chosen with its price and time, and the row of the rule reads the verb and its target", async () => {
  // decision: D-306 "Each pick changes the rule at once, while a pick of the value already picked changes nothing, Enter or leaving the number field confirms the number, and in the grid of a pick the arrow keys move between the cells, a greyed one included so that its reason can be read, Enter picking and doing nothing on a greyed cell."
  // decision: D-306 "A click on a row of a condition opens under it the pick of that condition — the groups of conditions, their cells, and the number field and the target where the condition has them — and a click on the row of the action opens under it the pick of the action in two steps, „1 Czynność” and, where the action takes a target, „2” under the question its data give, such as „Co zebrać?”; one pick stands open at a time, and „Gotowe z warunkiem”, „Gotowe z czynnością” or a click on the row it stands under folds it."
  await withPage(async (page) => {
    const editor = await mountEditor(page, programOf({ kind: "explore" }));
    await press(rowOf(page.root, 1).querySelector(".rule-condition"));
    assert.equal(
      pickOfField(panelOf(page.root), "Czynność"),
      null,
      "the editing opens with no pick open",
    );
    await openAction(page);
    await press(pill(panelOf(page.root), "Wytwarzanie"));
    await press(cellNamed(panelOf(page.root), "Wytwórz"));
    // The verb takes the first target the pick offers, the rope, and the second step stands under it.
    assert.deepEqual(editor.commits[0].groups[0].rules[0].action, CRAFT_ROPE);
    const targets = pickOfField(panelOf(page.root), "Cel czynności");
    assert.ok(targets, "the second step opens");
    assert.equal(cellsIn(targets)[0].getAttribute("aria-pressed"), "true");
    assert.ok(
      !targets.contains(page.document.activeElement),
      "the pick did not move on to the target",
    );
    await showKindOf(panelOf(page.root), "Opatrunek");
    await press(cellNamed(panelOf(page.root), CRAFT_CELL));
    assert.deepEqual(
      editor.commits[1].groups[0].rules[0].action,
      CRAFT_BANDAGE,
    );
    const panel = panelOf(page.root);
    const chosen = cellNamed(panel, CRAFT_CELL);
    assert.ok(chosen, "the cell of the bandage");
    assert.equal(chosen.getAttribute("aria-pressed"), "true");
    assert.equal(timeAt(chosen), MAKING_TIME);
    await press(chosen);
    assert.equal(editor.commits.length, 2, "the target held commits nothing");
    assert.ok(panelOf(page.root), "the panel stays open");
    assert.ok(
      pickOfField(panelOf(page.root), "Cel czynności"),
      "and so does the pick",
    );
    assert.match(
      actionRowOf(panelOf(page.root)).getAttribute("aria-label"),
      CRAFT_FIELD,
    );
    assert.equal(
      textIn(rowOf(page.root, 1), ".rule-action"),
      "Wytwórz — Opatrunek",
    );
  });
});

// Catches a price in the row of the rule, no time in the row of a verb whose time its target gives, or
// the words of the verb alone in the row.
test("the row of a rule with „Wytwórz” or „Opatrz” reads the verb and its target and the time, and no price", async () => {
  // decision: D-363 "The rule panel shows beside an action what it costs, read from the game's data, in brackets after the action's name"
  // decision: D-293 "Beside a program rule's action, in its row and in the rule panel, stands the time one carrying out of the action takes"
  await withSplint(async () => {
    await withPage(async (page) => {
      await mountEditor(
        page,
        programOf(CRAFT_BANDAGE, TEND_BANDAGE, {
          kind: "craft",
          item: "splint",
        }),
      );
      for (const [id, words, time] of [
        [1, "Wytwórz — Opatrunek", MAKING_TIME],
        [2, "Opatrz — Opatrunek", TEND_TIME],
        [3, "Wytwórz — Szyna", "15 min"],
      ]) {
        const row = rowOf(page.root, id);
        assert.equal(textIn(row, ".rule-action"), words, `rule ${id}`);
        assert.equal(textIn(row, ".rule-time"), time, `rule ${id}`);
        assert.doesNotMatch(
          row.textContent,
          /\(|mch|patyk|opatrunek\b/,
          `rule ${id}`,
        );
      }
    });
  });
});
