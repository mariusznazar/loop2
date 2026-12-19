// The skill trees of the screen Wiedza (D-416, D-500) on jsdom through tests/view/page-document.mjs
// (D-264): the trees in the order of the data, each folded or open, its branches with their steps,
// descriptions and prices, and that an open tree stays open when the game state is drawn again. The
// trees are drawn by `KnownTrees` in src/browser/view/knowledge-trees.tsx and reached here through the
// screen, which keeps which trees stand open. The rest of the screen is tested in
// tests/view/knowledge-view.test.mjs. Real keys, focus and the layout of the tabs are the
// browser check's (D-88); the collapser at the start of a tree's row is a native button, which a browser
// presses with Enter and Space.
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { newGame } from "../../dist/browser/sim/game.js";
import { createKnowledgeScreen } from "../../dist/browser/view/knowledge-screen.js";

/** The new game's state with the Understanding the case gives, every list empty but the ones named. */
function stateKnowing(lists = {}) {
  return {
    ...newGame(),
    understanding: {
      trees: [],
      actions: [],
      conditions: ["always"],
      items: [],
      creatures: [],
      ...lists,
    },
  };
}

/** Builds the screen in the page's body and gives it with the state it was built on. */
async function mount({ root }, state) {
  let screen = null;
  await inAct(() => {
    screen = createKnowledgeScreen({ props: { state } });
    root.append(screen.element);
  });
  return screen;
}

const all = (root, selector) => [...root.querySelectorAll(selector)];
const texts = (root, selector) =>
  all(root, selector).map((node) => node.textContent);

/** The collapsers of the trees, the buttons at the start of their rows that fold and open them. */
const rowsOf = (root) => all(root, ".knowledge-tree-row > button");
/** The row of the tree named `name`, the whole row the player clicks. */
const rowNamed = (root, name) =>
  all(root, ".knowledge-tree-row").find(
    (row) => row.querySelector(".knowledge-tree-name").textContent === name,
  );
/** Each open branch as its parts read: its first line, its prices, its description, its steps. */
const branchesOf = (root) =>
  all(root, ".knowledge-branch").map((branch) => ({
    head: branch.querySelector(".knowledge-branch-head").textContent,
    costs: branch.querySelector(".knowledge-branch-costs").textContent,
    description: branch.querySelector(".knowledge-branch-description")
      .textContent,
    steps: texts(branch, ".knowledge-step"),
  }));

// Catches trees in the order of discovery, a tree the player does not know, a tree that stands open at
// the start, branches that stand before the click, a tree folded by a button with a sign „▸” or „▾” in
// place of the collapser, a row that is not the row of its collapser, so it takes no `highlight` and
// holds no touch target, and a row with a second stop of the keyboard.
test("the right area lists the known trees in the order of the data, each folded with its collapser at the start of its row and its number of branches", async () => {
  // decision: D-416 "The tab „Umiejętności” holds the trees the player knows in the order of the data, each a folded row across the width of the area with its name and „{n} gałęzi”, which a click anywhere on the row opens and folds again, and the keyboard through the collapser at the start of the row, as the row of a tree on the screen Postać"
  // decision: D-500 "No fold of a tree, a rule group, a section or a list stands as a bare sign „▸” or „▾” or as the marker of a `details` element, while a pick or a select that opens its choices keeps its sign."
  // decision: D-500 "The whole row of a collapser takes `highlight` under the pointer and folds or unfolds as the collapser does on a click or a touch, while the keyboard stops at the collapser alone, which says by `aria-expanded` whether what it folds stands open"
  await withPage(async (page) => {
    await mount(
      page,
      stateKnowing({ trees: ["kicking", "smallItemGathering", "exploration"] }),
    );
    assert.deepEqual(
      all(page.root, ".tab-bar .tabs > button").map((tab) =>
        tab.textContent.replace(/Coś nowego|\s+/g, ""),
      ),
      ["Umiejętności3drzewa"],
    );
    assert.deepEqual(
      all(page.root, ".knowledge-tree-row").map((row) => [
        row.querySelector(".knowledge-tree-name").textContent,
        row.querySelector(".knowledge-tree-branches").textContent,
      ]),
      [
        ["Eksploracja", "4 gałęzie"],
        ["Zbieranie małych przedmiotów", "4 gałęzie"],
        ["Kopanie", "2 gałęzie"],
      ],
    );
    assert.deepEqual(
      rowsOf(page.root).map((fold) => [
        fold.textContent,
        fold.getAttribute("aria-label"),
        fold.getAttribute("aria-expanded"),
        fold.tagName,
        fold.getAttribute("type"),
      ]),
      [
        ["", "Eksploracja", "false", "BUTTON", "button"],
        ["", "Zbieranie małych przedmiotów", "false", "BUTTON", "button"],
        ["", "Kopanie", "false", "BUTTON", "button"],
      ],
    );
    for (const row of all(page.root, ".knowledge-tree-row")) {
      assert.equal(row.classList.contains("collapser-row"), true);
      const collapser = row.firstElementChild;
      assert.equal(collapser.className, "button collapser");
      assert.ok(collapser.querySelector("svg.collapser-chevron"), "chevron");
      const stops = all(row, "button, a, input, select, [tabindex]");
      assert.equal(stops.length, 1);
      assert.equal(stops[0], collapser);
      assert.equal(row.hasAttribute("tabindex"), false);
    }
    assert.doesNotMatch(page.root.textContent, /[▸▾]/);
    assert.equal(all(page.root, ".knowledge-branch").length, 0, "all folded");
    assert.equal(all(page.root, ".screen-area").length, 0, "no area of the old look");
  });
});

// Catches a row that only its collapser opens, a click that opens the wrong tree or closes the others, a
// collapser that does not say the tree stands open, a branch that lacks its number of steps, its
// description or its prices, a branch with a number but no line of its steps, a line of steps for a
// branch whose data give no number, and a tree that does not fold again.
test("a click anywhere on a tree's row opens it to its branches with their steps, descriptions, prices and the line of their steps, and a click on its collapser folds it", async () => {
  // decision: D-416 "The tab „Umiejętności” holds the trees the player knows in the order of the data, each a folded row across the width of the area with its name and „{n} gałęzi”, which a click anywhere on the row opens and folds again, and the keyboard through the collapser at the start of the row, as the row of a tree on the screen Postać"
  // decision: D-416 "An open tree shows each branch with its name, „{n} stopni”, its description from the data and the prices of all its steps in turn, and under the description"
  // decision: D-416 "A branch whose data give no number"
  await withPage(async (page) => {
    await mount(
      page,
      stateKnowing({ trees: ["exploration", "smallItemGathering"] }),
    );
    const [exploration, gathering] = rowsOf(page.root);
    await press(
      rowNamed(page.root, "Zbieranie małych przedmiotów").querySelector(
        ".knowledge-tree-branches",
      ),
    );
    assert.equal(gathering.getAttribute("aria-expanded"), "true");
    assert.equal(exploration.getAttribute("aria-expanded"), "false");
    assert.deepEqual(branchesOf(page.root), [
      {
        head: "Wprawne oko · 3 stopnie",
        costs: "1 · 1 · 1 pkt",
        description: "Większa szansa zebrania przedmiotu",
        steps: [
          "bez gałęzi 70 %",
          "I 75 % · 1 pkt",
          "II 80 % · 1 pkt",
          "III 85 % · 1 pkt",
        ],
      },
      {
        head: "Pełna garść · 1 stopień · od poziomu 4",
        costs: "3 pkt",
        description: "Więcej sztuk przy udanym zbieraniu",
        steps: ["bez gałęzi 1 szt.", "I 2 szt. · 3 pkt"],
      },
      {
        head: "Obchód · 1 stopień · od poziomu 4",
        costs: "3 pkt",
        description: "Zbiera do 12 sztuk bez losowania przez 40 minut",
        steps: [],
      },
      {
        head: "Zwinne palce · 2 stopnie · od poziomu 6",
        costs: "1 · 1 pkt",
        description: "Krótsze zbieranie",
        steps: ["bez gałęzi 10 min", "I 8 min · 1 pkt", "II 6 min · 1 pkt"],
      },
    ]);
    await press(rowNamed(page.root, "Eksploracja"));
    assert.equal(all(page.root, ".knowledge-branch").length, 8, "both open");
    await press(gathering);
    assert.equal(gathering.getAttribute("aria-expanded"), "false");
    assert.deepEqual(branchesOf(page.root), [
      {
        head: "Wprawny krok · 3 stopnie",
        costs: "1 · 1 · 1 pkt",
        description: "Krótsza eksploracja",
        steps: [
          "bez gałęzi 20 min",
          "I 17 min · 1 pkt",
          "II 14 min · 1 pkt",
          "III 11 min · 1 pkt",
        ],
      },
      {
        head: "Długi krok · 2 stopnie · od poziomu 2",
        costs: "1 · 2 pkt",
        description: "Krótsze przejście między polami",
        steps: ["bez gałęzi 5 min", "I 3 min · 1 pkt", "II 1 min · 2 pkt"],
      },
      {
        head: "Zwiad · 1 stopień · od poziomu 5",
        costs: "3 pkt",
        description: "Odkrywa również sąsiednie pola",
        steps: [],
      },
      {
        head: "Czujny krok · 1 stopień · od poziomu 7",
        costs: "1 pkt",
        description: "Jeszcze krótsza eksploracja",
        steps: ["bez gałęzi 0 min skrócenia", "I 4 min skrócenia · 1 pkt"],
      },
    ]);
    assert.equal(
      all(page.root, ".knowledge-branch .knowledge-steps").length,
      3,
      "no line of steps under Zwiad",
    );
  });
});

// Catches a branch of a higher tier with no „od poziomu {n}” in its first line, the level written in
// place of the tier of the data, a branch of the first tier given the words, and the words put in
// the description or the line of steps instead of the first line.
test("a branch of a tier above the first reads „od poziomu {n}” after its steps in its first line, and the first tier reads none", async () => {
  // decision: D-416 "A branch of a tier above the first (D-496) also gives „od poziomu {n}”, the level of its tier from the game's data and not of the character."
  await withPage(async (page) => {
    await mount(page, stateKnowing({ trees: ["smallItemGathering"] }));
    await press(rowNamed(page.root, "Zbieranie małych przedmiotów"));
    const heads = branchesOf(page.root).map((branch) => [
      branch.head,
      branch.description,
    ]);
    assert.deepEqual(heads, [
      ["Wprawne oko · 3 stopnie", "Większa szansa zebrania przedmiotu"],
      [
        "Pełna garść · 1 stopień · od poziomu 4",
        "Więcej sztuk przy udanym zbieraniu",
      ],
      [
        "Obchód · 1 stopień · od poziomu 4",
        "Zbiera do 12 sztuk bez losowania przez 40 minut",
      ],
      ["Zwinne palce · 2 stopnie · od poziomu 6", "Krótsze zbieranie"],
    ]);
  });
});

// Catches a unit of a branch drawn in one form whatever its number in the line of steps as the player sees
// it: „Cięższy kop” reads „3 obrażenia”, „4 obrażenia”, „5 obrażeń” and „Głębsza odnowa” „4 ciosy”,
// „6 ciosów”.
test("the line of steps writes the unit in the form of each value: 3 and 4 obrażenia, 5 obrażeń, 4 ciosy, 6 ciosów", async () => {
  // decision: D-416 "The unit of each value of the steps of a branch declines by that value as on the screen Postać (D-199)."
  await withPage(async (page) => {
    await mount(page, stateKnowing({ trees: ["kicking", "renewSpell"] }));
    await press(rowNamed(page.root, "Kopanie"));
    await press(rowNamed(page.root, "Rzucanie czaru Odnowa"));
    assert.deepEqual(
      branchesOf(page.root).map((branch) => branch.steps),
      [
        [
          "bez gałęzi 3 obrażenia",
          "I 4 obrażenia · 1 pkt",
          "II 5 obrażeń · 1 pkt",
        ],
        [
          "bez gałęzi 0 obrażeń mniej",
          "I 2 obrażenia mniej · 2 pkt",
          "II 4 obrażenia mniej · 2 pkt",
        ],
        [
          "bez gałęzi 4 ciosy",
          "I 6 ciosów · 1 pkt",
          "II 8 ciosów · 1 pkt",
          "III 10 ciosów · 1 pkt",
        ],
        ["bez gałęzi 10 min", "I 7 min · 2 pkt", "II 4 min · 3 pkt"],
      ],
    );
  });
});

// Catches a screen that folds its trees at each draw of the game, which would close a tree the player is
// reading each time the game's state changes, and a screen built again that keeps the trees open.
test("an open tree stays open when the game state is drawn again, and a screen built anew starts with every tree folded", async () => {
  // decision: D-416 "The tab „Umiejętności” holds the trees the player knows in the order of the data, each a folded row across the width of the area with its name and „{n} gałęzi”, which a click anywhere on the row opens and folds again, and the keyboard through the collapser at the start of the row, as the row of a tree on the screen Postać; each entering of the screen starts with the trees folded"
  await withPage(async (page) => {
    const state = stateKnowing({ trees: ["exploration"] });
    const screen = await mount(page, state);
    await press(rowsOf(page.root)[0]);
    assert.equal(rowsOf(page.root)[0].getAttribute("aria-expanded"), "true");
    await inAct(() =>
      screen.update({
        state: stateKnowing({
          trees: ["exploration", "kicking"],
          items: ["stick"],
        }),
      }),
    );
    assert.equal(rowsOf(page.root).length, 2, "the new tree stands");
    assert.equal(rowsOf(page.root)[0].getAttribute("aria-expanded"), "true");
    assert.equal(rowsOf(page.root)[1].getAttribute("aria-expanded"), "false");
    assert.deepEqual(
      all(page.root, ".tab-bar .tabs > button").map((tab) =>
        tab.textContent.replace(/Coś nowego|\s+/g, ""),
      ),
      ["Przedmioty1", "Umiejętności2drzewa"],
    );
    await inAct(() => screen.dispose());
    assert.equal(all(page.root, ".knowledge-view").length, 0, "taken down");
    await mount(page, state);
    assert.equal(rowsOf(page.root)[0].getAttribute("aria-expanded"), "false");
    assert.equal(all(page.root, ".knowledge-branch").length, 0);
  });
});
