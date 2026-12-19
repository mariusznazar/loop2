// The tab of a kind on the screen Wiedza (D-416, D-535) on jsdom through tests/view/page-document.mjs
// (D-264): the grid of the tiles of its things, each with its icon and its name, in the order it is given,
// and the plaque „nowe” on each new thing and on no other. The look of the tiles and the grid's columns
// are the browser check's (D-88), and the tab draws nothing of the game state: its things are given.
import { assert, inAct, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createKnowledgeKindTab } from "../../dist/browser/view/knowledge-kind-tab.js";

/** A tile as the tab is given it: a thing of the data with its icon, its name and whether it is new. */
const tile = (key, name, isNew = false) => ({
  key,
  icon: `${key}-icon`,
  name,
  description: "",
  origins: [],
  values: null,
  isNew,
});

/** Builds the tab in the page's body with the tiles it is given. */
async function mount({ root }, tiles) {
  let tab = null;
  await inAct(() => {
    tab = createKnowledgeKindTab({ tiles });
    root.append(tab.element);
  });
  return tab;
}

const tilesOf = (root) => [...root.querySelectorAll(".thing-tile")];

test("the tiles of a kind stand in the order they are given, each with its icon and its name, and the plaque „nowe” on the new one alone", async () => {
  // decision: D-416 "In the tab of a kind each thing stands as a tile with its icon from the game's data and its name, in the order of discovery with the newest thing last"
  // decision: D-416 "A thing the Understanding gained since the player's last visit to the screen carries the plaque „nowe” in `discovery` on its tile and in its card."
  await withPage(async (page) => {
    await mount(page, [
      tile("stick", "Patyk"),
      tile("berry", "Jagoda", true),
      tile("wolf", "Wilk"),
    ]);
    const tiles = tilesOf(page.root);
    assert.deepEqual(
      tiles.map((node) => node.querySelector(".thing-name").textContent),
      ["Patyk", "Jagoda", "Wilk"],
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

// Slice 17 brings no card yet: a click on a tile changes nothing until Slice 19 brings the card.
test("a click on a tile changes nothing of the tab while no card exists yet", async () => {
  await withPage(async (page) => {
    await mount(page, [tile("stick", "Patyk")]);
    const [node] = tilesOf(page.root);
    assert.equal(node.tagName, "BUTTON");
    node.click();
    assert.equal(tilesOf(page.root).length, 1);
    assert.equal(page.root.querySelector(".knowledge-card"), null);
  });
});
