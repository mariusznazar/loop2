// The skill trees of the screen Wiedza (D-416, D-500, D-534) on jsdom through tests/view/page-document.mjs
// (D-264): the trees in the order of the data, each folded or open, its branches with their steps as
// tiles, descriptions and prices, the counters' roles and the plaque „nowe” of a new tree, and that an
// open tree stays open when the game state is drawn again. The trees are drawn by `KnownTrees` in
// src/browser/view/knowledge-trees.tsx and reached here through the screen, which keeps which trees
// stand open. The look of the tiles, the roles and the indent is read from the game's real stylesheet
// (game-stylesheets.mjs), since jsdom lays nothing out. The rest of the screen is tested in
// tests/view/knowledge-view.test.mjs. Real keys, focus and the layout of the tabs are the browser
// check's (D-88); the collapser at the start of a tree's row is a native button, which a browser
// presses with Enter and Space.
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { declared } from "./stylesheet-rules.mjs";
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
async function mount({ root }, state, seen) {
  let screen = null;
  await inAct(() => {
    screen = createKnowledgeScreen({ props: { state }, seen });
    root.append(screen.element);
  });
  return screen;
}

/** The game's stylesheet as the first sheet of the document, which the rule helpers read. */
function laidStyles(document) {
  const style = document.createElement("style");
  style.textContent = gameStylesheetText();
  document.head.append(style);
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
    steps: stepsOf(branch),
  }));
/** Each step tile of a branch as a pair: its head („bez gałęzi”, or „I · 1 pkt”) and its value. */
const stepsOf = (branch) =>
  all(branch, ".knowledge-step").map((step) => [
    step.querySelector(".knowledge-step-head").textContent,
    step.querySelector(".knowledge-step-value").textContent,
  ]);

// Catches trees in the order of discovery, a tree the player does not know, a tree that stands open at
// the start, branches that stand before the click, a tree folded by a button with a sign „▸” or „▾” in
// place of the collapser, a row that is not the row of its collapser, so it takes no `highlight` and
// holds no touch target, and a row with a second stop of the keyboard.
test("the tab „Umiejętności” lists the known trees in the order of the data, each folded with its collapser at the start of its row and its number of branches", async () => {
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
        ["Zbieranie małych przedmiotów", "5 gałęzi"],
        ["Kopanie", "3 gałęzie"],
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
    assert.equal(
      all(page.root, ".screen-area").length,
      0,
      "no area of the old look",
    );
  });
});

// Catches a row that only its collapser opens, a click that opens the wrong tree or closes the others, a
// collapser that does not say the tree stands open, a branch that lacks its number of steps, its
// description or its prices, a branch with a number but no tiles of its steps, tiles for a branch whose
// data give no number, and a tree that does not fold again.
test("a click anywhere on a tree's row opens it to its branches with their steps, descriptions, prices and the tiles of their steps, and a click on its collapser folds it", async () => {
  // decision: D-416 "The tab „Umiejętności” holds the trees the player knows in the order of the data, each a folded row across the width of the area with its name and „{n} gałęzi”, which a click anywhere on the row opens and folds again, and the keyboard through the collapser at the start of the row, as the row of a tree on the screen Postać"
  // decision: D-416 "An open tree shows each branch with its name, „{n} stopni”, its description from the data and the prices of all its steps in turn, and under the description, in both layouts, its steps as tiles: first the value with no step of the branch bought, then each step in turn with its price and the value it gives, taken from the same data of the game from which the screen Postać writes „teraz → po kupnie”."
  // decision: D-416 "A branch whose data give no number shows its description and its prices with no steps as tiles."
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
          ["bez gałęzi", "70 %"],
          ["I · 1 pkt", "75 %"],
          ["II · 1 pkt", "80 %"],
          ["III · 1 pkt", "85 %"],
        ],
      },
      {
        head: "Pełna garść · 1 stopień · od poziomu 4",
        costs: "3 pkt",
        description: "Więcej sztuk przy udanym zbieraniu",
        steps: [
          ["bez gałęzi", "1 szt."],
          ["I · 3 pkt", "2 szt."],
        ],
      },
      {
        head: "Obchód · 1 stopień · od poziomu 4",
        costs: "3 pkt",
        description: "Zbiera do 12 sztuk bez losowania przez 40 minut",
        steps: [],
      },
      {
        head: "Mocne plecy · 8 stopni · od poziomu 5",
        costs: "1 · 1 · 1 · 1 · 1 · 2 · 2 · 3 pkt",
        description: "Więcej miejsca w plecaku, a nosidło dodaje swoje osobno",
        steps: [
          ["bez gałęzi", "15 miejsc"],
          ["I · 1 pkt", "16 miejsc"],
          ["II · 1 pkt", "17 miejsc"],
          ["III · 1 pkt", "18 miejsc"],
          ["IV · 1 pkt", "19 miejsc"],
          ["V · 1 pkt", "20 miejsc"],
          ["VI · 2 pkt", "21 miejsc"],
          ["VII · 2 pkt", "22 miejsca"],
          ["VIII · 3 pkt", "23 miejsca"],
        ],
      },
      {
        head: "Zwinne palce · 2 stopnie · od poziomu 6",
        costs: "1 · 1 pkt",
        description: "Krótsze zbieranie",
        steps: [
          ["bez gałęzi", "10 min"],
          ["I · 1 pkt", "8 min"],
          ["II · 1 pkt", "6 min"],
        ],
      },
    ]);
    await press(rowNamed(page.root, "Eksploracja"));
    assert.equal(all(page.root, ".knowledge-branch").length, 9, "both open");
    await press(gathering);
    assert.equal(gathering.getAttribute("aria-expanded"), "false");
    assert.deepEqual(branchesOf(page.root), [
      {
        head: "Wprawny krok · 3 stopnie",
        costs: "1 · 1 · 1 pkt",
        description: "Krótsza eksploracja",
        steps: [
          ["bez gałęzi", "0 min skrócenia"],
          ["I · 1 pkt", "3 min skrócenia"],
          ["II · 1 pkt", "6 min skrócenia"],
          ["III · 1 pkt", "9 min skrócenia"],
        ],
      },
      {
        head: "Długi krok · 2 stopnie · od poziomu 2",
        costs: "1 · 2 pkt",
        description: "Krótsze przejście między polami",
        steps: [
          ["bez gałęzi", "0 min skrócenia"],
          ["I · 1 pkt", "2 min skrócenia"],
          ["II · 2 pkt", "4 min skrócenia"],
        ],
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
        steps: [
          ["bez gałęzi", "0 min skrócenia"],
          ["I · 1 pkt", "4 min skrócenia"],
        ],
      },
    ]);
    assert.equal(
      all(page.root, ".knowledge-branch .knowledge-steps").length,
      3,
      "no tiles under Zwiad",
    );
  });
});

// Catches a branch of a higher tier with no „od poziomu {n}” in its first line, the level written in
// place of the tier of the data, a branch of the first tier given the words, and the words put in
// the description or the tiles of steps instead of the first line.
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
      [
        "Mocne plecy · 8 stopni · od poziomu 5",
        "Więcej miejsca w plecaku, a nosidło dodaje swoje osobno",
      ],
      ["Zwinne palce · 2 stopnie · od poziomu 6", "Krótsze zbieranie"],
    ]);
  });
});

// Catches a unit of a branch drawn in one form whatever its number in the step tiles as the player sees
// it: „Cięższy kop” reads „3 obrażenia”, „4 obrażenia”, „5 obrażeń” and „Głębsza odnowa” „4 ciosy”,
// „6 ciosów”.
test("the step tiles write the unit in the form of each value: 3 and 4 obrażenia, 5 obrażeń, 4 ciosy, 6 ciosów", async () => {
  // decision: D-416 "The unit of each value of the steps of a branch declines by that value as on the screen Postać (D-199)."
  await withPage(async (page) => {
    await mount(page, stateKnowing({ trees: ["kicking", "renewSpell"] }));
    await press(rowNamed(page.root, "Kopanie"));
    await press(rowNamed(page.root, "Rzucanie czaru Odnowa"));
    assert.deepEqual(
      branchesOf(page.root).map((branch) => branch.steps),
      [
        [
          ["bez gałęzi", "3 obrażenia"],
          ["I · 1 pkt", "4 obrażenia"],
          ["II · 1 pkt", "5 obrażeń"],
        ],
        [
          ["bez gałęzi", "0 obrażeń mniej"],
          ["I · 2 pkt", "2 obrażenia mniej"],
          ["II · 2 pkt", "4 obrażenia mniej"],
        ],
        // „Kop w łapę” gives no number, so it shows no steps.
        [],
        [
          ["bez gałęzi", "4 ciosy"],
          ["I · 1 pkt", "6 ciosów"],
          ["II · 1 pkt", "8 ciosów"],
          ["III · 1 pkt", "10 ciosów"],
        ],
        // „Wielka odnowa” gives no number, so it shows no steps.
        [],
        [
          ["bez gałęzi", "10 min"],
          ["I · 2 pkt", "7 min"],
          ["II · 3 pkt", "4 min"],
        ],
      ],
    );
  });
});

// Catches a step tile that carries a control, one that stands beside the description instead of under it,
// and a tile that takes another background or frame than `highlight` and `divider` the decision and the
// styleguide give it.
test("each step of an open branch is a tile under its description, on highlight framed in divider, with no control", async () => {
  // decision: D-416 "An open tree shows each branch with its name, „{n} stopni”, its description from the data and the prices of all its steps in turn, and under the description, in both layouts, its steps as tiles: first the value with no step of the branch bought, then each step in turn with its price and the value it gives, taken from the same data of the game from which the screen Postać writes „teraz → po kupnie”."
  await withPage(async (page) => {
    laidStyles(page.document);
    await mount(page, stateKnowing({ trees: ["kicking"] }));
    await press(rowNamed(page.root, "Kopanie"));
    const branch = all(page.root, ".knowledge-branch")[0];
    assert.equal(
      branch.querySelector(".knowledge-branch-description").nextElementSibling
        .className,
      "knowledge-steps",
      "the tiles stand under the description",
    );
    const tiles = all(branch, ".knowledge-step");
    assert.equal(tiles.length, 3);
    for (const tile of tiles) {
      assert.equal(
        tile.querySelectorAll("button, a, input, select, [tabindex]").length,
        0,
      );
      assert.equal(declared(tile, "background"), "var(--highlight)");
      assert.equal(declared(tile, "border-color"), "var(--divider)");
    }
  });
});

// Catches the counters and the names of the screen in roles other than the styleguide gives them: the name
// of a tree not in `text-strong`, „{n} gałęzi” not in `text-label`, the prices of a branch not in
// `text-secondary` and the counter of its steps not in `text-label`.
test("the name of a tree is text-strong, its count of branches text-label, and the prices of a branch text-secondary", async () => {
  // decision: D-416 "The tab „Umiejętności” holds the trees the player knows in the order of the data, each a folded row across the width of the area with its name and „{n} gałęzi”, which a click anywhere on the row opens and folds again, and the keyboard through the collapser at the start of the row, as the row of a tree on the screen Postać"
  await withPage(async (page) => {
    laidStyles(page.document);
    await mount(page, stateKnowing({ trees: ["kicking"] }));
    await press(rowNamed(page.root, "Kopanie"));
    const row = all(page.root, ".knowledge-tree-row")[0];
    assert.equal(
      declared(row.querySelector(".knowledge-tree-name"), "color"),
      "var(--text-strong)",
    );
    assert.equal(
      declared(row.querySelector(".knowledge-tree-branches"), "color"),
      "var(--text-label)",
    );
    const branch = all(page.root, ".knowledge-branch")[0];
    assert.equal(
      declared(branch.querySelector(".knowledge-branch-name"), "color"),
      "var(--text-strong)",
    );
    assert.equal(
      declared(branch.querySelector(".knowledge-branch-head"), "color"),
      "var(--text-label)",
    );
    assert.equal(
      declared(branch.querySelector(".knowledge-branch-costs"), "color"),
      "var(--text-secondary)",
    );
  });
});

// Catches a plaque on a tree that is not new, a plaque missing from a new tree, a plaque beside another
// tree's name, and a plaque in a look other than the pill filled with `discovery` with its word in `page`.
test("a tree gained since the last visit carries the plaque „nowe” beside its name, and no other tree does", async () => {
  // decision: D-534 "A skill tree that the Understanding gained since the player's last visit to the screen (D-531) carries the plaque „nowe” beside its name in its row, the same plaque as on the tile of a thing (D-535), and puts the dot of its tab (D-416) beside the name of the tab „Umiejętności”."
  // decision: D-534 "The plaque „nowe” of a thing new since that visit stands in its card as well, and in the card and beside the name of a tree it is a pill filled with `discovery` with its words in `page`."
  await withPage(async (page) => {
    laidStyles(page.document);
    // The Understanding holds the trees in the order kicking, smallItemGathering, exploration; the
    // player had seen the first two, so only exploration, which the screen shows first, is new.
    await mount(
      page,
      stateKnowing({ trees: ["kicking", "smallItemGathering", "exploration"] }),
      { trees: 2, actions: 0, conditions: 1, items: 0, creatures: 0 },
    );
    assert.equal(
      all(page.root, ".knowledge-tree .plaque-new").length,
      1,
      "one plaque",
    );
    assert.deepEqual(texts(page.root, ".knowledge-tree-row .plaque-new"), [
      "nowe",
    ]);
    assert.ok(
      rowNamed(page.root, "Eksploracja").querySelector(".plaque-new") !== null,
      "beside the name of the new tree",
    );
    // Catches a plaque that stands as a cell of its own in the row, which pushes the count of branches
    // to a second line of the grid: the name and the plaque share one cell, and the row keeps three.
    const row = rowNamed(page.root, "Eksploracja");
    assert.equal(row.children.length, 3, "collapser, title and count");
    assert.equal(
      row.children[1].querySelector(".knowledge-tree-name").textContent,
      "Eksploracja",
    );
    assert.ok(
      row.children[1].querySelector(".plaque-new") !== null,
      "the plaque shares the name's cell",
    );
    assert.equal(
      rowNamed(page.root, "Kopanie").querySelector(".plaque-new"),
      null,
    );
    assert.equal(
      rowNamed(page.root, "Zbieranie małych przedmiotów").querySelector(
        ".plaque-new",
      ),
      null,
    );
    const plaque = rowNamed(page.root, "Eksploracja").querySelector(
      ".plaque-new",
    );
    assert.equal(declared(plaque, "background"), "var(--discovery)");
    assert.equal(declared(plaque, "color"), "var(--page)");
    assert.match(
      page.root.querySelector(".tab-bar .tabs").textContent,
      /Coś nowego/,
      "the tab of the trees holds the dot",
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

// Catches a phone layout that keeps the indent of the branches, which the layout of the phone holds at none,
// the computer layout's indent being the base rule of the branch list. The phone's rule is read from its
// block of the stylesheet, since jsdom applies no layout.
test("the branches of a tree stand with no indent in the phone layout", async () => {
  await withPage(async (page) => {
    laidStyles(page.document);
    await mount(page, stateKnowing({ trees: ["kicking"] }));
    await press(rowNamed(page.root, "Kopanie"));
    const list = page.root.querySelector(".knowledge-branches");
    const indent = declared(list, "padding-left", "(width < 1280px)");
    assert.notEqual(indent, null, "the phone rule gives an indent");
    assert.equal(parseFloat(indent), 0, `the indent is ${indent}`);
  });
});

// Catches the tree of enchanting drawn anywhere but last, a count of its branches other than five, and
// an open tree that drops one of them.
test("the tree „Zaklinanie przedmiotów” is drawn last in the tab „Umiejętności” and opens to its five branches", async () => {
  // decision: D-416 "The tab „Umiejętności” holds the trees the player knows in the order of the data"
  await withPage(async (page) => {
    await mount(page, stateKnowing({ trees: ["enchanting", "kicking"] }));
    assert.deepEqual(texts(page.root, ".knowledge-tree-name"), [
      "Kopanie",
      "Zaklinanie przedmiotów",
    ]);
    await press(rowNamed(page.root, "Zaklinanie przedmiotów"));
    assert.deepEqual(
      branchesOf(page.root).map((branch) => branch.head),
      [
        "Mocniejszy płomyk · 2 stopnie",
        "Dłuższe ciepło · 1 stopień · od poziomu 2",
        "Żar w broni · 1 stopień · od poziomu 3",
        "Szron w broni · 1 stopień · od poziomu 4",
        "Tańsze zaklinanie · 2 stopnie · od poziomu 5",
      ],
    );
  });
});
