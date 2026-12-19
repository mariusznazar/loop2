// The screen Wiedza (D-416, D-281, D-282) on jsdom through tests/view/page-document.mjs (D-264): which
// elements the screen builds, what it shows of the Understanding and of the data, which trees stand
// folded and open, and that it shows no level of a character and offers no buying. Real keys, focus and the layout of
// the two areas are the browser check's (D-88); the collapser at the start of a tree's row is a native
// button, which a browser presses with Enter and Space.
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { CAMPFIRE } from "../../dist/browser/sim/data/campfire.js";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { RESOURCES } from "../../dist/browser/sim/data/resources.js";
import { createCharacter, newGame } from "../../dist/browser/sim/game.js";
import { createKnowledgeScreen } from "../../dist/browser/view/knowledge-screen.js";
import { withEdgeSolved } from "../sim/understanding-fixture.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";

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

/**
 * Puts the game's stylesheets in the page and gives a reader of the last value their plain rules
 * declare for an element as the first of `properties` a rule holds, or null: jsdom drops a
 * declaration that holds `var()` in a shorthand from its computed style. Blocks of `@media` are
 * left out, as jsdom leaves them out.
 */
function styled({ document }) {
  const style = document.createElement("style");
  style.textContent = gameStylesheetText();
  document.head.append(style);
  return (element, ...properties) => {
    let last = null;
    for (const rule of document.styleSheets[0].cssRules) {
      if (
        rule.selectorText === undefined ||
        !element.matches(rule.selectorText)
      )
        continue;
      const value = properties
        .map((property) => rule.style.getPropertyValue(property))
        .find((each) => each !== "");
      if (value !== undefined) last = value;
    }
    return last;
  };
}

const all = (root, selector) => [...root.querySelectorAll(selector)];
const texts = (root, selector) =>
  all(root, selector).map((node) => node.textContent);
const iconsOf = (root) =>
  all(root, ".icon-mask").map((icon) => icon.style.getPropertyValue("--icon"));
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

// Catches the title left in the size of a panel's heading, an area that is no card, and an area's
// heading that lost its size, its colour or its belt, or a counter in the colour of the heading.
test("the heading Wiedza stands in the size of a title, and each area is a card whose heading stands in text-strong with a belt of accent at its left, its counter in text-secondary", async () => {
  // decision: D-40 "Of the text roles, `text-strong` means a name, heading or value looked at first"
  // decision: D-499 "As a line or a frame that is no text, `accent` stands under the chosen tab and under the current item of the menu bar, at the left of a section heading"
  await withPage(async (page) => {
    const declared = styled(page);
    await mount(page, stateKnowing({ trees: ["exploration"] }));
    const title = page.root.querySelector(".knowledge-heading");
    assert.equal(declared(title, "font-size"), "var(--font-size-title)");
    assert.equal(declared(title, "border-left", "border"), null, "no belt");
    const columns = page.root.querySelector(".knowledge-areas");
    assert.match(declared(columns, "gap"), /var\(--space-l\)/);
    const cards = all(page.root, ".card");
    assert.deepEqual(
      cards.map((card) => texts(card, "h3")),
      [["Zrozumienie"], ["Umiejętności"]],
    );
    for (const card of cards) {
      assert.equal(
        declared(card, "border"),
        "var(--frame-width) solid var(--divider)",
      );
      assert.equal(declared(card, "border-radius"), "var(--radius-card)");
      assert.match(declared(card, "padding"), /var\(--card-padding\)/);
      const heading = card.querySelector("h3");
      assert.equal(declared(heading, "color"), "var(--text-strong)");
      assert.equal(declared(heading, "font-size"), "var(--font-size-section)");
      assert.equal(
        declared(heading, "border-left", "border"),
        "var(--section-belt-width) solid var(--accent)",
      );
      assert.equal(
        declared(card.querySelector(".knowledge-area-count"), "color"),
        "var(--text-secondary)",
      );
    }
  });
});

// Catches a group heading, or „od poziomu {n}” of a branch, left in the grey of labels or in their
// size, drawn with the belt or the card of a section, a count in the colour of its name, and a level
// of a tier whose number may break off from its words on a narrow screen.
test("each group heading of the left area, and „od poziomu {n}” of a branch, stands in text-strong at the size of the content with no belt and no card, a group's count in text-secondary", async () => {
  // decision: D-40 "Of the text roles, `text-strong` means a name, heading or value looked at first"
  // decision: D-416 "A branch of a tier above the first (D-496) also gives „od poziomu {n}”, the level of its tier from the game's data and not of the character."
  await withPage(async (page) => {
    const declared = styled(page);
    await mount(
      page,
      stateKnowing({ actions: ["wander"], trees: ["exploration"] }),
    );
    await press(rowsOf(page.root)[0]);
    const headings = [
      page.root.querySelector(".knowledge-group-name"),
      page.root.querySelector(".knowledge-branch-tier"),
    ];
    for (const heading of headings) {
      assert.equal(declared(heading, "color"), "var(--text-strong)");
      assert.equal(declared(heading, "font-size"), "var(--font-size-body)");
      assert.equal(declared(heading, "border-left", "border"), null);
    }
    const [name, tier] = headings;
    assert.equal(declared(tier, "white-space"), "nowrap", "one piece");
    assert.equal(name.closest(".knowledge-group").matches(".card"), false);
    assert.equal(name.textContent, "Czynności · 1");
    const count = name.querySelector(".group-heading-count");
    assert.equal(count?.textContent, " · 1");
    assert.equal(declared(count, "color"), "var(--text-secondary)");
  });
});

// Catches an area that says something of nothing known, a right area standing before a tree is known,
// and a screen without its heading.
test("a game that knows no thing shows the heading and the heading of the left area with its counter alone", async () => {
  // decision: D-416 "Its left area is as in the predecessor game, loop"
  // decision: D-416 "The tab „Umiejętności” holds the trees the player knows in the order of the data"
  await withPage(async (page) => {
    await mount(page, stateKnowing());
    assert.deepEqual(texts(page.root, ".knowledge-heading"), ["Wiedza"]);
    assert.deepEqual(texts(page.root, ".knowledge-area-name"), ["Zrozumienie"]);
    assert.deepEqual(texts(page.root, ".knowledge-area-count"), [
      "0 poznanych rzeczy",
    ]);
    assert.equal(all(page.root, ".knowledge-group").length, 0, "no group");
    assert.equal(all(page.root, "p").length, 0, "no sentence of an empty area");
    assert.equal(
      all(page.root, ".knowledge-skills").length,
      0,
      "no right area",
    );
    assert.equal(all(page.root, ".screen-area").length, 1, "one area");
  });
});

// Catches things in the order of the data and not of the discovery, the campfire set apart from the
// items, a condition among the things, an icon that is not the data's and a group heading with no count.
test("the left area lists the discovered actions, items and creatures in three groups, each in the order of discovery, with the icon and the name from the data", async () => {
  // decision: D-416 "Its left area is as in the predecessor game, loop"
  // decision: D-416 "The counter „{n} poznanych rzeczy” counts the actions, items and creatures together, with no condition and no tree"
  // decision: D-416 "In the tab of a kind each thing stands as a tile with its icon from the game's data and its name"
  // decision: D-291 "Each action has one icon, which stands for it in a program rule's row, in its cell of the pick, over the mage's head, in the rows „Teraz” and „Potem” under the scene and beside the action on the screen Wiedza"
  await withPage(async (page) => {
    await mount(
      page,
      stateKnowing({
        actions: ["wander", "explore"],
        conditions: ["always", "temperatureBelow"],
        items: ["campfire", "stick"],
        creatures: ["wolf"],
      }),
    );
    assert.deepEqual(texts(page.root, ".knowledge-area-count"), [
      "5 poznanych rzeczy",
    ]);
    assert.deepEqual(texts(page.root, ".knowledge-group-name"), [
      "Czynności · 2",
      "Przedmioty · 2",
      "Stworzenia · 1",
    ]);
    assert.deepEqual(texts(page.root, ".knowledge-thing-name"), [
      "Wędruj",
      "Eksploruj",
      "ognisko",
      "patyk",
      "wilk",
    ]);
    assert.deepEqual(iconsOf(page.root), [
      'url("/icons/hiking.svg")',
      'url("/icons/binoculars.svg")',
      'url("/icons/campfire.svg")',
      'url("/icons/wood-stick.svg")',
      'url("/icons/wolf-head.svg")',
    ]);
    assert.equal(all(page.root, "img").length, 0, "no icon is a picture");
    assert.equal(
      all(page.root, ".knowledge-skills").length,
      0,
      "no tree known",
    );
  });
});

// Catches a description that waits for a click, stands away from its thing or before its name, and an
// item or the campfire drawn with no line of where it comes from or of its base values.
test("under the name of each thing stands its description with no click, and under that of an item and of the campfire where it comes from and its base values", async () => {
  // decision: D-416 "The card holds the icon, the name and the description from the game's data and the facts its data hold, computed from those data: for an action its minutes, „Czas”, and what it uses, „Zużywa”; for an item and for the campfire where it comes from (D-487), „Skąd”"
  // decision: D-416 "The card holds the icon, the name and the description from the game's data and the facts its data hold, computed from those data: for an action its minutes, „Czas”, and what it uses, „Zużywa”; for an item and for the campfire where it comes from (D-487), „Skąd”, and its base values, each number the game's data hold for the thing that the player feels in the game; and for a creature the open maps it attacks on, „Skąd”, and what it leaves when beaten, „Łup”; each number with no practice or skill counted in, which the card says"
  await withPage(async (page) => {
    await mount(
      page,
      stateKnowing({
        actions: ["explore"],
        items: ["campfire", "moss"],
        creatures: ["wolf"],
      }),
    );
    const words = all(page.root, ".knowledge-thing-words").map((thing) =>
      [...thing.children].map((line) => [line.className, line.textContent]),
    );
    assert.deepEqual(words, [
      [
        ["knowledge-thing-name", "Eksploruj"],
        ["knowledge-thing-description", ACTIONS.explore.description],
      ],
      [
        ["knowledge-thing-name", "ognisko"],
        ["knowledge-thing-description", CAMPFIRE.description],
        ["knowledge-thing-fact", "Skąd: Wytwórz — ognisko (6 patyków)"],
        [
          "knowledge-thing-fact",
          "Bazowo, bez wprawy i umiejętności: pali się 60\u00a0min · grzeje 0,5\u00a0°C na minutę na swoim kafelku · zapalenie zużywa 2\u00a0patyki · wytwarzanie 20\u00a0min",
        ],
      ],
      [
        ["knowledge-thing-name", "mech"],
        ["knowledge-thing-description", RESOURCES.moss.description],
        ["knowledge-thing-fact", "Skąd: Zbierz z kafelków mapy"],
      ],
      [
        ["knowledge-thing-name", "wilk"],
        ["knowledge-thing-description", CREATURES.wolf.description],
      ],
    ]);
    assert.equal(all(page.root, "button").length, 0, "nothing to click");
  });
});

// Catches a group with no thing that stands with a count of nothing.
test("a group with no thing stands nowhere, and the others stand", async () => {
  // decision: D-416 "Its left area is as in the predecessor game, loop"
  await withPage(async (page) => {
    await mount(page, stateKnowing({ items: ["berry"] }));
    assert.deepEqual(texts(page.root, ".knowledge-group-name"), [
      "Przedmioty · 1",
    ]);
    assert.deepEqual(texts(page.root, ".knowledge-area-count"), [
      "1 poznana rzecz",
    ]);
  });
});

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
      texts(page.root, ".knowledge-skills .knowledge-area-name"),
      ["Umiejętności"],
    );
    assert.deepEqual(
      texts(page.root, ".knowledge-skills .knowledge-area-count"),
      ["3 drzewa"],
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
    assert.equal(all(page.root, ".screen-area").length, 2, "two areas");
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
    assert.deepEqual(texts(page.root, ".knowledge-area-count"), [
      "1 poznana rzecz",
      "2 drzewa",
    ]);
    await inAct(() => screen.dispose());
    assert.equal(all(page.root, ".knowledge-screen").length, 0, "taken down");
    await mount(page, state);
    assert.equal(rowsOf(page.root)[0].getAttribute("aria-expanded"), "false");
    assert.equal(all(page.root, ".knowledge-branch").length, 0);
  });
});

// Catches a level, practice, points, a rank bought or a button of buying drawn on the screen, and a
// control other than the collapsers of the trees; and a draw that writes anything into the game state.
test("the screen shows no level, practice, points or buying, and changes nothing in the game state", async () => {
  // decision: D-416 "The screen Wiedza shows the actions, items and creatures in the Understanding and the skill trees to read, with no level of a character and no buying"
  await withPage(async (page) => {
    const base = createCharacter(withEdgeSolved(newGame()), "Ala").state;
    const [character] = base.team.characters;
    const state = {
      ...base,
      team: {
        ...base.team,
        characters: [
          {
            ...character,
            skills: {
              exploration: { practice: 100, ranks: { practicedStep: 1 } },
              smallItemGathering: { practice: 160, ranks: { keenEye: 2 } },
            },
          },
        ],
      },
      understanding: {
        ...base.understanding,
        trees: ["exploration", "smallItemGathering"],
      },
    };
    const before = JSON.stringify(state);
    await mount(page, state);
    for (const row of rowsOf(page.root)) await press(row);
    // The tier of a branch, „od poziomu {n}”, is the data's and may stand; a level of the character may not.
    const shown = page.root.textContent.replace(/od poziomu \d+/g, "");
    for (const word of ["poziom", "wprawa", "punkty", "Kup", "→", "kupion"])
      assert.ok(!shown.includes(word), `no "${word}" on the screen`);
    assert.equal(all(page.root, "button").length, 2, "only the collapsers");
    assert.ok(
      all(page.root, "button").every((button) =>
        button.hasAttribute("aria-expanded"),
      ),
      "each button folds a tree",
    );
    assert.equal(JSON.stringify(state), before, "the state is as it was");
  });
});
