// The tab of a kind on the screen Wiedza (D-416, D-535) on jsdom through tests/view/page-document.mjs
// (D-264): the grid of the tiles of its things, each with its icon and its name, in the order it is given, the
// plaque „nowe” on each new thing and on no other, the card of the tile picked — beside the grid in the computer
// layout with the first tile picked at each entering of a tab, in a sheet from the bottom in the phone layout with
// its closings and the focus after them — and the change of layout across 1280 px. The layout is read as the
// part reads it, from the page area, `window.innerWidth`. The look of the tiles, the columns of the grid, the
// width of the card, its sticking and the height of the sheet are the browser check's (D-88), and the tab draws
// nothing of the game state: its things are given. Each thing is chosen by its identifier in the game's data, and
// its name and description are written out here from that data (D-73).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createKnowledgeKindTab } from "../../dist/browser/view/knowledge-kind-tab.js";

const COMPUTER = 1400;
const PHONE = 800;

/** Sets the width of the page area the way a browser reports it. */
function setWidth(window, width) {
  Object.defineProperty(window, "innerWidth", {
    value: width,
    configurable: true,
  });
}

/** Changes the width the way a resized window does, and tells the page. */
function resizeTo(window, width) {
  setWidth(window, width);
  return inAct(() => window.dispatchEvent(new window.Event("resize")));
}

/** A tile as the tab is given it: a thing of the data by its identifier, with its icon, its name and whether it is new. */
const tile = (key, name, isNew = false) => ({
  key,
  icon: `${key}-icon`,
  name,
  description: "",
  origins: [],
  values: null,
  isNew,
});

// The things of the cases, by identifier; the name and the description of each are those of its row of the data.
const STICK = tile("stick", "patyk");
const BERRY = tile("berry", "jagoda", true);
const WOLF = tile("wolf", "wilk");
const EXPLORE = tile("explore", "Eksploruj");
const THINGS = [STICK, BERRY, WOLF];

/** Builds the tab in the page's body, in the layout of `width`, with the tiles it is given. */
async function mount({ window, root }, tiles, width = COMPUTER) {
  setWidth(window, width);
  let tab = null;
  await inAct(() => {
    tab = createKnowledgeKindTab({ tiles, solvedMaps: [] });
    root.append(tab.element);
  });
  return tab;
}

const tilesOf = (root) => [...root.querySelectorAll(".thing-tile")];
const framed = (root) =>
  tilesOf(root).map((node) => node.getAttribute("aria-expanded"));
/** The names the tile buttons show, in order. */
const namesOf = (root) =>
  tilesOf(root).map((node) => node.querySelector(".thing-name").textContent);
/** The names the cards drawn on the page show: one beside the grid or one in the sheet. */
const cardNames = (document) =>
  [...document.querySelectorAll(".item-details-name")].map(
    (node) => node.textContent,
  );
const sheetOf = (document) => document.querySelector(".over-screen-sheet");
const active = () => globalThis.document.activeElement;

function pressKey(document, key) {
  const { KeyboardEvent } = document.defaultView;
  return inAct(() =>
    document.dispatchEvent(
      new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }),
    ),
  );
}

test("the tiles of a kind stand in the order they are given, each with its icon and its name, and the plaque „nowe” on the new one alone", async () => {
  // decision: D-416 "In the tab of a kind each thing stands as a tile with its icon from the game's data and its name, in the order of discovery with the newest thing last"
  // decision: D-416 "A thing the Understanding gained since the player's last visit to the screen carries the plaque „nowe” in `discovery` on its tile and in its card."
  await withPage(async (page) => {
    await mount(page, THINGS);
    const tiles = tilesOf(page.root);
    assert.deepEqual(
      tiles.map((node) => node.querySelector(".thing-name").textContent),
      ["patyk", "jagoda", "wilk"],
    );
    assert.deepEqual(
      tiles.map((node) =>
        node.querySelector(".icon-mask").style.getPropertyValue("--icon"),
      ),
      [
        'url("/icons/stick-icon.svg")',
        'url("/icons/berry-icon.svg")',
        'url("/icons/wolf-icon.svg")',
      ],
    );
    assert.deepEqual(
      tiles.map(
        (node) => node.querySelector(".plaque-new")?.textContent ?? null,
      ),
      [null, "nowe", null],
    );
  });
});

// Catches a tab that draws no card until a click, which leaves the card standing empty in the computer layout,
// and a card of another tile than the first.
test("in the computer layout the first tile stands picked with its card beside the grid, and no other tile does", async () => {
  // decision: D-416 "In the tab of a kind each thing stands as a tile with its icon from the game's data and its name, in the order of discovery with the newest thing last, the campfire among the items and the wolf with the icon `wolf-head` from game-icons.net, as in loop; a click on a tile frames it in `accent` and shows its card beside the grid in the computer layout, where the first tile stands picked at each entering of a tab"
  // decision: D-535 "It stands always on `highlight` framed in `control-border`, unchanged under the pointer, and framed in `accent` while the card of its thing stands open, which it says by `aria-expanded`"
  await withPage(async (page) => {
    await mount(page, THINGS);
    assert.deepEqual(framed(page.root), ["true", "false", "false"]);
    assert.deepEqual(cardNames(page.document), ["Patyk"]);
    assert.equal(
      page.root.querySelector(".knowledge-card-beside .item-details") !== null,
      true,
      "the card stands beside the grid, in the tab",
    );
    assert.equal(sheetOf(page.document), null, "no sheet in this layout");
  });
});

// Catches a click that frames a tile and leaves the card of the one before it, or leaves the first tile framed.
test("a click on a tile picks it, frames it and shows the card of its thing, with the plaque of a new thing", async () => {
  // decision: D-416 "In the tab of a kind each thing stands as a tile with its icon from the game's data and its name, in the order of discovery with the newest thing last, the campfire among the items and the wolf with the icon `wolf-head` from game-icons.net, as in loop; a click on a tile frames it in `accent` and shows its card beside the grid in the computer layout, where the first tile stands picked at each entering of a tab"
  // decision: D-416 "A thing the Understanding gained since the player's last visit to the screen carries the plaque „nowe” in `discovery` on its tile and in its card."
  await withPage(async (page) => {
    await mount(page, THINGS);
    await press(tilesOf(page.root)[1]);
    assert.deepEqual(framed(page.root), ["false", "true", "false"]);
    assert.deepEqual(cardNames(page.document), ["Jagoda"]);
    assert.deepEqual(
      [...page.document.querySelectorAll(".item-details-head .plaque-new")].map(
        (node) => node.textContent,
      ),
      ["nowe"],
    );
    await press(tilesOf(page.root)[2]);
    assert.deepEqual(framed(page.root), ["false", "false", "true"]);
    assert.deepEqual(cardNames(page.document), ["Wilk"]);
    assert.equal(
      page.document.querySelectorAll(".item-details-head .plaque-new").length,
      0,
      "a thing that is not new has no plaque in its card",
    );
  });
});

// Catches a second click that closes the card, or picks nothing, or moves the pick.
test("a second click on the picked tile changes nothing", async () => {
  // decision: D-416 "In the tab of a kind each thing stands as a tile with its icon from the game's data and its name, in the order of discovery with the newest thing last, the campfire among the items and the wolf with the icon `wolf-head` from game-icons.net, as in loop; a click on a tile frames it in `accent` and shows its card beside the grid in the computer layout, where the first tile stands picked at each entering of a tab"
  await withPage(async (page) => {
    await mount(page, THINGS);
    await press(tilesOf(page.root)[1]);
    await press(tilesOf(page.root)[1]);
    assert.deepEqual(framed(page.root), ["false", "true", "false"]);
    assert.deepEqual(cardNames(page.document), ["Jagoda"]);
    await press(tilesOf(page.root)[0]);
    await press(tilesOf(page.root)[0]);
    assert.deepEqual(framed(page.root), ["true", "false", "false"]);
    assert.deepEqual(cardNames(page.document), ["Patyk"]);
  });
});

// Catches a tab that keeps the tile picked in another tab, or in this one on a former entering: the pick of a
// kind is forgotten when another kind stands, and the first tile of the kind stands picked again.
test("at each entering of a tab the first tile stands picked, though another was picked there before", async () => {
  // decision: D-416 "In the tab of a kind each thing stands as a tile with its icon from the game's data and its name, in the order of discovery with the newest thing last, the campfire among the items and the wolf with the icon `wolf-head` from game-icons.net, as in loop; a click on a tile frames it in `accent` and shows its card beside the grid in the computer layout, where the first tile stands picked at each entering of a tab"
  await withPage(async (page) => {
    const tab = await mount(page, THINGS);
    await press(tilesOf(page.root)[2]);
    assert.deepEqual(cardNames(page.document), ["Wilk"]);
    await inAct(() => tab.update({ tiles: [EXPLORE] }));
    assert.deepEqual(namesOf(page.root), ["Eksploruj"]);
    assert.deepEqual(framed(page.root), ["true"]);
    assert.deepEqual(cardNames(page.document), ["Eksploruj"]);
    await inAct(() => tab.update({ tiles: THINGS }));
    assert.deepEqual(framed(page.root), ["true", "false", "false"]);
    assert.deepEqual(cardNames(page.document), ["Patyk"]);
  });
});

// Catches a redrawing of the same tab, as the game's clock gives it, that moves the pick back to the first tile.
test("a drawing again of the same tab keeps the tile picked", async () => {
  await withPage(async (page) => {
    const tab = await mount(page, THINGS);
    await press(tilesOf(page.root)[1]);
    await inAct(() => tab.update({ tiles: [...THINGS, EXPLORE] }));
    assert.deepEqual(framed(page.root), ["false", "true", "false", "false"]);
    assert.deepEqual(cardNames(page.document), ["Jagoda"]);
  });
});

// Catches a phone layout that frames the first tile or shows a card with no tile touched.
test("in the phone layout no tile stands framed and no card stands until a tile is touched", async () => {
  // decision: D-416 "In the tab of a kind each thing stands as a tile with its icon from the game's data and its name, in the order of discovery with the newest thing last, the campfire among the items and the wolf with the icon `wolf-head` from game-icons.net, as in loop; a click on a tile frames it in `accent` and shows its card beside the grid in the computer layout, where the first tile stands picked at each entering of a tab, and in a sheet sliding in from the bottom in the phone layout"
  await withPage(async (page) => {
    await mount(page, THINGS, PHONE);
    assert.deepEqual(framed(page.root), ["false", "false", "false"]);
    assert.deepEqual(cardNames(page.document), []);
    assert.equal(sheetOf(page.document), null);
  });
});

// Catches a touch that opens nothing, a sheet of another thing, a tile that does not say its card stands open,
// and a card that stays beside the grid as well as in the sheet.
test("in the phone layout a touch on a tile opens the sheet with its card and frames that tile alone", async () => {
  // decision: D-416 "In the tab of a kind each thing stands as a tile with its icon from the game's data and its name, in the order of discovery with the newest thing last, the campfire among the items and the wolf with the icon `wolf-head` from game-icons.net, as in loop; a click on a tile frames it in `accent` and shows its card beside the grid in the computer layout, where the first tile stands picked at each entering of a tab, and in a sheet sliding in from the bottom in the phone layout"
  // decision: D-535 "It stands always on `highlight` framed in `control-border`, unchanged under the pointer, and framed in `accent` while the card of its thing stands open, which it says by `aria-expanded`"
  await withPage(async (page) => {
    await mount(page, THINGS, PHONE);
    await press(tilesOf(page.root)[1]);
    const sheet = sheetOf(page.document);
    assert.ok(sheet, "the sheet stands");
    assert.equal(sheet.getAttribute("role"), "dialog");
    assert.deepEqual(cardNames(page.document), ["Jagoda"]);
    assert.equal(
      sheet.querySelectorAll(".item-details").length,
      1,
      "the card stands in the sheet",
    );
    assert.equal(page.root.querySelector(".knowledge-card-beside"), null);
    assert.deepEqual(framed(page.root), ["false", "true", "false"]);
    assert.ok(
      page.document.querySelector(".over-screen-layer"),
      "the layer stands under the sheet",
    );
  });
});

// Catches a sheet that stays after „✕”, closes without giving the focus back to the tile, or leaves the tile framed.
test("„✕” closes the sheet, gives the focus to the tile that opened it and leaves no tile framed", async () => {
  // decision: D-416 "In the tab of a kind each thing stands as a tile with its icon from the game's data and its name, in the order of discovery with the newest thing last, the campfire among the items and the wolf with the icon `wolf-head` from game-icons.net, as in loop; a click on a tile frames it in `accent` and shows its card beside the grid in the computer layout, where the first tile stands picked at each entering of a tab, and in a sheet sliding in from the bottom in the phone layout"
  // decision: D-503 "The details hold the icon and the name of the item, how many of it the chest holds, its description, where it comes from and its base values as the screen Wiedza gives them for that item (D-416), and of a piece its numbers in the words of its kind (D-471), and they close with „✕”, with a click outside them and with Escape."
  await withPage(async (page) => {
    await mount(page, THINGS, PHONE);
    const touched = tilesOf(page.root)[2];
    touched.focus();
    await press(touched);
    const cross = [...sheetOf(page.document).querySelectorAll("button")].find(
      (button) => button.textContent === "✕",
    );
    assert.ok(cross, "the sheet has „✕”");
    cross.focus();
    await press(cross);
    assert.equal(sheetOf(page.document), null);
    assert.deepEqual(framed(page.root), ["false", "false", "false"]);
    assert.equal(active(), tilesOf(page.root)[2]);
  });
});

// Catches an Escape that leaves the sheet, or leaves the focus on the page.
test("Escape closes the sheet and gives the focus to the tile that opened it", async () => {
  // decision: D-503 "The details hold the icon and the name of the item, how many of it the chest holds, its description, where it comes from and its base values as the screen Wiedza gives them for that item (D-416), and of a piece its numbers in the words of its kind (D-471), and they close with „✕”, with a click outside them and with Escape."
  await withPage(async (page) => {
    await mount(page, THINGS, PHONE);
    tilesOf(page.root)[0].focus();
    await press(tilesOf(page.root)[0]);
    await pressKey(page.document, "Escape");
    assert.equal(sheetOf(page.document), null);
    assert.deepEqual(framed(page.root), ["false", "false", "false"]);
    assert.equal(active(), tilesOf(page.root)[0]);
  });
});

// Catches a layer that does not close the sheet. The second touch of the open tile lands on the layer, which
// covers the screen in a browser; the case touches the layer itself, as the browser delivers that touch (D-88).
test("a touch on the layer closes the sheet, which takes the second touch of the open tile too, and gives the focus to the tile", async () => {
  // decision: D-416 "In the tab of a kind each thing stands as a tile with its icon from the game's data and its name, in the order of discovery with the newest thing last, the campfire among the items and the wolf with the icon `wolf-head` from game-icons.net, as in loop; a click on a tile frames it in `accent` and shows its card beside the grid in the computer layout, where the first tile stands picked at each entering of a tab, and in a sheet sliding in from the bottom in the phone layout"
  await withPage(async (page) => {
    await mount(page, THINGS, PHONE);
    tilesOf(page.root)[1].focus();
    await press(tilesOf(page.root)[1]);
    await press(page.document.querySelector(".over-screen-layer"));
    assert.equal(sheetOf(page.document), null);
    assert.deepEqual(framed(page.root), ["false", "false", "false"]);
    assert.equal(active(), tilesOf(page.root)[1]);
  });
});

// Catches a sheet that stays when the page scrolls under it.
test("a scroll of the page closes the sheet", async () => {
  await withPage(async (page) => {
    await mount(page, THINGS, PHONE);
    await press(tilesOf(page.root)[0]);
    await inAct(() =>
      page.document.dispatchEvent(new page.window.Event("scroll")),
    );
    assert.equal(sheetOf(page.document), null);
    assert.deepEqual(framed(page.root), ["false", "false", "false"]);
  });
});

// Catches a sheet that outlives a change of layout, a tile left framed in the computer layout that is not the one
// last touched, and a card beside the grid that is missing after the change.
test("the window passing to the computer layout closes the sheet and stands the tile touched last picked with its card beside the grid", async () => {
  // decision: D-416 "In the tab of a kind each thing stands as a tile with its icon from the game's data and its name, in the order of discovery with the newest thing last, the campfire among the items and the wolf with the icon `wolf-head` from game-icons.net, as in loop; a click on a tile frames it in `accent` and shows its card beside the grid in the computer layout, where the first tile stands picked at each entering of a tab, and in a sheet sliding in from the bottom in the phone layout"
  await withPage(async (page) => {
    await mount(page, THINGS, PHONE);
    await press(tilesOf(page.root)[2]);
    assert.ok(sheetOf(page.document));
    await resizeTo(page.window, COMPUTER);
    assert.equal(sheetOf(page.document), null);
    assert.deepEqual(framed(page.root), ["false", "false", "true"]);
    assert.deepEqual(cardNames(page.document), ["Wilk"]);
    assert.ok(page.root.querySelector(".knowledge-card-beside"));
  });
});

// Catches a first tile that is not picked after the window passes with no tile touched.
test("the window passing to the computer layout with no tile touched stands the first tile picked", async () => {
  await withPage(async (page) => {
    await mount(page, THINGS, PHONE);
    await resizeTo(page.window, COMPUTER);
    assert.deepEqual(framed(page.root), ["true", "false", "false"]);
    assert.deepEqual(cardNames(page.document), ["Patyk"]);
  });
});

// Catches a card beside the grid or a framed tile that stays in the phone layout after the window narrows.
test("the window passing to the phone layout leaves no card beside the grid, no sheet and no tile framed", async () => {
  await withPage(async (page) => {
    await mount(page, THINGS, COMPUTER);
    await press(tilesOf(page.root)[1]);
    await resizeTo(page.window, PHONE);
    assert.deepEqual(framed(page.root), ["false", "false", "false"]);
    assert.deepEqual(cardNames(page.document), []);
    assert.equal(sheetOf(page.document), null);
    assert.equal(page.root.querySelector(".knowledge-card-beside"), null);
  });
});

// Catches a resize inside one layout that closes the sheet or moves the pick.
test("a change of width inside the phone layout leaves the sheet open", async () => {
  await withPage(async (page) => {
    await mount(page, THINGS, PHONE);
    await press(tilesOf(page.root)[1]);
    await resizeTo(page.window, 600);
    assert.ok(sheetOf(page.document));
    assert.deepEqual(framed(page.root), ["false", "true", "false"]);
  });
});
