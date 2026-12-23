// The view of the screen Wiedza (D-416, D-534, D-531) on jsdom through tests/view/page-document.mjs
// (D-264): the title with its sentence, the bar of its four tabs with their counters, the tab that stands
// at an entering, the dot and the plaques of what is new, the trees' state kept through a change of tab,
// and that the view shows no level, practice, points or „Kup” and changes no game state. The look of the
// title, the bar and the grid is the browser check's (D-88); the page reaches the view through the
// boundary `createKnowledgeScreen`, which the last cases of this file call.
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { test } from "node:test";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { newGame } from "../../dist/browser/sim/game.js";
import { createKnowledgeView } from "../../dist/browser/view/knowledge-view.js";
import { createKnowledgeScreen } from "../../dist/browser/view/knowledge-screen.js";

/** The state of a new game with the Understanding the case gives, every list empty but the ones named. */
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

/** Builds the view in the page's body with the state it is given and the counts it was seen with. */
async function mount({ root }, state, seen) {
  let view = null;
  await inAct(() => {
    view = createKnowledgeView({ props: { state }, seen });
    root.append(view.element);
  });
  return view;
}

/** The buttons of the bar of tabs, in the order of the bar. */
const tabsOf = (root) => [...root.querySelectorAll(".tab-bar .tabs > button")];
const tabNamed = (root, name) =>
  tabsOf(root).find((tab) => tab.textContent.startsWith(name));
const tilesOf = (root) => [...root.querySelectorAll(".thing-tile")];
const newNames = (root) =>
  tilesOf(root)
    .filter((node) => node.querySelector(".plaque-new") !== null)
    .map((node) => node.querySelector(".thing-name").textContent);
const noCounts = {
  trees: 0,
  actions: 0,
  conditions: 0,
  items: 0,
  creatures: 0,
};

// Ids of the game's data, each named, so that no case depends on the place a thing has in its list.
const ACTION = "explore";
const ITEM_A = "stick";
const ITEM_B = "berry";
const CREATURE = "wolf";
const TREE = "exploration";
const SECOND_TREE = "smallItemGathering";

test("the screen has the title Wiedza in its heading and under it the one sentence of what it holds", async () => {
  // decision: D-416 "The screen Wiedza shows the actions, items and creatures in the Understanding and the skill trees to read, with no level of a character and no buying, under the title „Wiedza” with one sentence of what the screen holds and the tabs „Czynności”, „Przedmioty”, „Stworzenia” and „Umiejętności” (D-276), a tab with nothing to show standing nowhere and no sentence standing for an empty screen."
  await withPage(async (page) => {
    await mount(page, newGame());
    const heading = page.root.querySelector(".knowledge-view h2");
    assert.equal(heading.textContent, "Wiedza");
    const sentence = page.root.querySelector(".knowledge-sentence");
    assert.equal(
      sentence.textContent,
      "Wszystko, co poznano na wyprawach — czynności, rzeczy, stworzenia i umiejętności.",
    );
  });
});

test("the bar holds the four tabs with their counters, and a tab with nothing to show stands nowhere", async () => {
  // decision: D-416 "The screen Wiedza shows the actions, items and creatures in the Understanding and the skill trees to read, with no level of a character and no buying, under the title „Wiedza” with one sentence of what the screen holds and the tabs „Czynności”, „Przedmioty”, „Stworzenia” and „Umiejętności” (D-276), a tab with nothing to show standing nowhere and no sentence standing for an empty screen."
  // decision: D-416 "Under the name of each tab stands its counter, the number of its things or „{n} drzew”, and beside the name of a tab that holds a thing new since the player's last visit to the screen a dot in `discovery`."
  await withPage(async (page) => {
    await mount(
      page,
      stateKnowing({
        trees: [TREE],
        actions: [ACTION],
        items: [ITEM_A, ITEM_B],
        creatures: [CREATURE],
      }),
      { trees: 1, actions: 1, conditions: 1, items: 2, creatures: 1 },
    );
    assert.deepEqual(
      tabsOf(page.root).map((tab) => tab.textContent.replace(/\s+/g, "")),
      ["Czynności1", "Przedmioty2", "Stworzenia1", "Umiejętności1drzewo"],
    );
  });
  await withPage(async (page) => {
    await mount(
      page,
      stateKnowing({ trees: [], actions: [ACTION], items: [], creatures: [] }),
      { ...noCounts, actions: 1 },
    );
    assert.deepEqual(
      tabsOf(page.root).map((tab) => tab.textContent.replace(/\s+/g, "")),
      ["Czynności1"],
    );
  });
});

test("a new game shows the one tab Czynności with the counter 1 and the bar standing", async () => {
  // decision: D-534 "At each entering of the screen the tab that stands is the first, in the order of the bar of tabs, in which something new waits, and „Czynności” where nothing new waits."
  await withPage(async (page) => {
    await mount(page, newGame());
    assert.notEqual(page.root.querySelector(".tab-bar"), null);
    assert.deepEqual(
      tabsOf(page.root).map((tab) => tab.textContent.replace(/\s+/g, "")),
      ["Czynności1"],
    );
    assert.equal(
      tabNamed(page.root, "Czynności").getAttribute("aria-pressed"),
      "true",
    );
  });
});

test("the dot stands on the tab of a kind with a thing new and on no other tab", async () => {
  // decision: D-416 "Under the name of each tab stands its counter, the number of its things or „{n} drzew”, and beside the name of a tab that holds a thing new since the player's last visit to the screen a dot in `discovery`."
  await withPage(async (page) => {
    await mount(page, stateKnowing({ actions: [ACTION], items: [ITEM_A] }), {
      ...noCounts,
      actions: 1,
    });
    const dotted = tabsOf(page.root).filter(
      (tab) => tab.querySelector(".tab-dot") !== null,
    );
    assert.deepEqual(
      dotted.map((tab) => tab.textContent.trim().split(" ")[0]),
      ["Przedmioty"],
    );
  });
});

test("the tab that stands at an entering is the first with something new, and Czynności where nothing new waits", async () => {
  // decision: D-534 "At each entering of the screen the tab that stands is the first, in the order of the bar of tabs, in which something new waits, and „Czynności” where nothing new waits."
  await withPage(async (page) => {
    await mount(page, stateKnowing({ actions: [ACTION], items: [ITEM_A] }), {
      ...noCounts,
      actions: 1,
    });
    assert.equal(
      tabNamed(page.root, "Przedmioty").getAttribute("aria-pressed"),
      "true",
    );
  });
  await withPage(async (page) => {
    await mount(page, stateKnowing({ actions: [ACTION], items: [ITEM_A] }), {
      ...noCounts,
      actions: 1,
      items: 1,
    });
    assert.equal(
      tabNamed(page.root, "Czynności").getAttribute("aria-pressed"),
      "true",
    );
  });
});

test("the plaque „nowe” marks the things beyond the counts seen, and no other thing", async () => {
  // decision: D-416 "A thing the Understanding gained since the player's last visit to the screen carries the plaque „nowe” in `discovery` on its tile and in its card."
  await withPage(async (page) => {
    await mount(page, stateKnowing({ items: [ITEM_A, ITEM_B] }), {
      ...noCounts,
      items: 1,
    });
    assert.deepEqual(newNames(page.root), [ITEMS[ITEM_B].name]);
  });
});

test("a thing gained while the view stands is marked new when the view is drawn again", async () => {
  // decision: D-531 "Through the whole visit the screen shows as new each thing that lies beyond the counts the game state held before that entering, a thing the Understanding gains while the screen stands included."
  await withPage(async (page) => {
    let view = null;
    await inAct(() => {
      view = createKnowledgeView({
        props: { state: stateKnowing({ items: [ITEM_A] }) },
        seen: { ...noCounts, items: 1 },
      });
      page.root.append(view.element);
    });
    assert.deepEqual(newNames(page.root), []);
    await inAct(() => {
      view.update({ state: stateKnowing({ items: [ITEM_A, ITEM_B] }) });
    });
    assert.deepEqual(newNames(page.root), [ITEMS[ITEM_B].name]);
  });
});

test("a tree gained since the last visit carries the plaque „nowe” beside its name in its row, and no other tree does", async () => {
  // decision: D-534 "A skill tree that the Understanding gained since the player's last visit to the screen (D-531) carries the plaque „nowe” beside its name in its row, the same plaque as on the tile of a thing (D-535), and puts the dot of its tab (D-416) beside the name of the tab „Umiejętności”."
  // Catches a row of a new tree with no plaque, a plaque on the row of a tree the player knew at the last
  // visit, and a plaque on every row.
  await withPage(async (page) => {
    await mount(page, stateKnowing({ trees: [TREE, SECOND_TREE] }), {
      ...noCounts,
      trees: 1,
    });
    const plaques = [...page.root.querySelectorAll(".knowledge-tree-row")].map(
      (row) => row.querySelector(".plaque-new")?.textContent ?? null,
    );
    assert.deepEqual(plaques, [null, "nowe"]);
  });
});

test("the boundary of the screen draws the frame with the counts it is given", async () => {
  // decision: D-531 "Through the whole visit the screen shows as new each thing that lies beyond the counts the game state held before that entering, a thing the Understanding gains while the screen stands included."
  // Catches a boundary that draws the old areas, or that takes the counts it is given for none: the tab
  // bar and the plaque of the new item would then stand missing.
  await withPage(async (page) => {
    let screen = null;
    await inAct(() => {
      screen = createKnowledgeScreen({
        props: { state: stateKnowing({ items: [ITEM_A, ITEM_B] }) },
        seen: { ...noCounts, items: 1 },
      });
      page.root.append(screen.element);
    });
    assert.notEqual(page.root.querySelector(".knowledge-view .tab-bar"), null);
    assert.equal(
      page.root.querySelector(".knowledge-areas"),
      null,
      "no old area",
    );
    assert.deepEqual(newNames(page.root), [ITEMS[ITEM_B].name]);
    await inAct(() => {
      screen.update({ state: stateKnowing({ items: [ITEM_A, ITEM_B] }) });
    });
    assert.deepEqual(newNames(page.root), [ITEMS[ITEM_B].name]);
    await inAct(() => screen.dispose());
  });
});

// Catches the card of a creature that names every map of the data instead of the maps the player has opened:
// the wolf attacks on many maps, and each opens only after another is solved.
test("the card of a creature names the open maps its attackers stand on, as the solved maps of the state open them", async () => {
  // decision: D-416 "The card holds the icon, the name and the description from the game's data and the facts its data hold, computed from those data"
  const skąd = (root) =>
    [...root.querySelectorAll(".item-details-facts dt")]
      .filter((dt) => dt.textContent === "Skąd")
      .map((dt) => dt.nextElementSibling.textContent);
  await withPage(async (page) => {
    // The computer layout, where the card stands beside the grid.
    Object.defineProperty(page.window, "innerWidth", {
      value: 1400,
      configurable: true,
    });
    await mount(
      page,
      {
        ...stateKnowing({ creatures: [CREATURE] }),
        solvedMaps: ["forestEdge", "forest"],
      },
      noCounts,
    );
    assert.deepEqual(skąd(page.root), ["Las — głębiej"]);
  });
  await withPage(async (page) => {
    Object.defineProperty(page.window, "innerWidth", {
      value: 1400,
      configurable: true,
    });
    await mount(page, stateKnowing({ creatures: [CREATURE] }), noCounts);
    assert.deepEqual(skąd(page.root), []);
  });
});

// Catches a tab that keeps the tile picked in another tab, or in this one at a former entering: the pick of a
// kind is forgotten when another kind stands, and the first tile of the kind stands picked again.
test("at each entering of a tab the first tile stands picked, though another was picked there before", async () => {
  // decision: D-416 "In the tab of a kind each thing stands as a tile with its icon from the game's data and its name, in the order of discovery with the newest thing last, the campfire among the items and the wolf with the icon `wolf-head` from game-icons.net, as in loop; a click on a tile frames it in `accent` and shows its card beside the grid in the computer layout, where the first tile stands picked at each entering of a tab"
  await withPage(async (page) => {
    Object.defineProperty(page.window, "innerWidth", {
      value: 1400,
      configurable: true,
    });
    await mount(
      page,
      stateKnowing({ actions: [ACTION], items: [ITEM_A, ITEM_B] }),
      { ...noCounts, actions: 1, items: 2 },
    );
    const framed = () =>
      tilesOf(page.root).map((node) => node.getAttribute("aria-expanded"));
    await inAct(() => {
      press(tabNamed(page.root, "Przedmioty"));
    });
    await inAct(() => {
      press(tilesOf(page.root)[1]);
    });
    assert.deepEqual(framed(), ["false", "true"]);
    await inAct(() => {
      press(tabNamed(page.root, "Czynności"));
    });
    assert.deepEqual(framed(), ["true"]);
    await inAct(() => {
      press(tabNamed(page.root, "Przedmioty"));
    });
    assert.deepEqual(framed(), ["true", "false"]);
  });
});

// Catches a tile that opens the card of another thing: for each kind of thing, through the real lists of the
// view, every tile of the tab shows the card named as its own thing, so a list that gives every creature the
// wolf, every action the same action, or the campfire the card of an item shows as a wrong name.
test("each tile of an action, an item, the campfire and a creature opens the card of its own thing", async () => {
  // decision: D-416 "In the tab of a kind each thing stands as a tile with its icon from the game's data and its name, in the order of discovery with the newest thing last, the campfire among the items and the wolf with the icon `wolf-head` from game-icons.net, as in loop; a click on a tile frames it in `accent` and shows its card beside the grid in the computer layout, where the first tile stands picked at each entering of a tab"
  const cases = [
    ["Czynności", ["Eksploruj", "Wędruj"]],
    ["Przedmioty", ["Ognisko", "Patyk", "Jagoda"]],
    ["Stworzenia", ["Wilk", "Lis"]],
  ];
  await withPage(async (page) => {
    Object.defineProperty(page.window, "innerWidth", {
      value: 1400,
      configurable: true,
    });
    await mount(
      page,
      stateKnowing({
        actions: ["explore", "wander"],
        items: ["campfire", "stick", "berry"],
        creatures: ["wolf", "fox"],
      }),
      noCounts,
    );
    for (const [tab, names] of cases) {
      await inAct(() => {
        press(tabNamed(page.root, tab));
      });
      const tiles = tilesOf(page.root);
      assert.equal(tiles.length, names.length, tab);
      for (const [index, name] of names.entries()) {
        await inAct(() => {
          press(tiles[index]);
        });
        const card = page.root.querySelector(".item-details-name");
        assert.equal(card.textContent, name, `${tab}, tile ${index + 1}`);
      }
    }
  });
});

test("the open tree stays open through a change of tab and back", async () => {
  // decision: D-416 "The tab „Umiejętności” holds the trees the player knows in the order of the data, each a folded row across the width of the area with its name and „{n} gałęzi”, which a click anywhere on the row opens and folds again, and the keyboard through the collapser at the start of the row, as the row of a tree on the screen Postać; each entering of the screen starts with the trees folded."
  await withPage(async (page) => {
    await mount(
      page,
      stateKnowing({ trees: [TREE], actions: [ACTION] }),
      noCounts,
    );
    await inAct(() => {
      press(tabNamed(page.root, "Umiejętności"));
    });
    const row = () => page.root.querySelector(".knowledge-tree-row > button");
    await inAct(() => {
      press(row());
    });
    assert.equal(row().getAttribute("aria-expanded"), "true");
    await inAct(() => {
      press(tabNamed(page.root, "Czynności"));
    });
    await inAct(() => {
      press(tabNamed(page.root, "Umiejętności"));
    });
    assert.equal(row().getAttribute("aria-expanded"), "true");
  });
});

test("the view shows no level, practice, points or „Kup” and changes no game state", async () => {
  // decision: D-416 "The screen Wiedza shows the actions, items and creatures in the Understanding and the skill trees to read, with no level of a character and no buying, under the title „Wiedza” with one sentence of what the screen holds and the tabs „Czynności”, „Przedmioty”, „Stworzenia” and „Umiejętności” (D-276), a tab with nothing to show standing nowhere and no sentence standing for an empty screen."
  // decision: D-531 "At each entering of the screen Wiedza the browser view passes that entering to a function of the simulation, which sets each count to the number of things of its kind and leaves the game state as it was where no kind has grown since, so that such an entering sends no save (D-207)."
  await withPage(async (page) => {
    const state = stateKnowing({
      trees: [TREE],
      actions: [ACTION],
      items: [ITEM_A],
    });
    const before = JSON.stringify(state);
    await mount(page, state, noCounts);
    for (const tab of tabsOf(page.root)) {
      await inAct(() => {
        press(tab);
      });
    }
    const text = page.root.textContent;
    for (const word of ["Kup", "Poziom", "Punkt", "Wprawa"]) {
      assert.equal(text.includes(word), false, `no „${word}” on the screen`);
    }
    assert.equal(JSON.stringify(state), before);
  });
});

// Catches a bar of tabs with no layer above the tiles that scroll under it, which are positioned and so
// would paint over a bar that has none; and a bar whose layer also covers the open menu „Konto”, which
// hangs over it.
test("the bar of tabs of Wiedza lies over the tiles scrolled under it and under the menu „Konto”, in both layouts", async () => {
  await withPage(async (page) => {
    await mount(page, stateKnowing({ items: [ITEM_A] }), noCounts);
    const bar = page.root.querySelector(".knowledge-view .tab-bar");
    const { document } = page.root.ownerDocument.defaultView;
    const style = document.createElement("style");
    style.textContent = gameStylesheetText();
    document.head.append(style);
    const menu = document.createElement("div");
    menu.className = "account-menu-block";
    const layersOf = (element) =>
      [...style.sheet.cssRules]
        .filter(
          (rule) =>
            rule.selectorText !== undefined &&
            element.matches(rule.selectorText),
        )
        .map((rule) => rule.style.getPropertyValue("z-index"))
        .filter((value) => value !== "");
    assert.deepEqual(layersOf(bar), ["1"]);
    assert.deepEqual(layersOf(menu), ["2"]);
  });
});
