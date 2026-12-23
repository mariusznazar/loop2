// What the tests of the screen Mapy share: the screen mounted on the page of a map with the game's
// stylesheets, the finders of the parts of that page, and the orders laid on a map that the data do not
// hold yet. It imports jsdom through tests/view/page-document.mjs (D-264) and is no test file.
import { assert, inAct } from "./page-document.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { createCharacter, newGame } from "../../dist/browser/sim/game.js";
import { createMapsScreen } from "../../dist/browser/view/maps-screen.js";

const NOW = 1_800_000_000_000;

/** The maps solved that open the map named, the map itself not among them (D-149). */
const OPEN = {
  forestEdge: [],
  forest: ["forestEdge"],
  forestDeep: ["forestEdge", "forest"],
  slope: ["forestEdge", "forest", "forestDeep"],
  wasteland: ["forestEdge", "forest"],
  forestLair: ["forestEdge", "forest", "forestDeep", "forestPack"],
  deadZone: [
    "forestEdge",
    "forest",
    "forestDeep",
    "forestPack",
    "forestRavine",
  ],
};

/** A game whose team holds Ala and whose solved maps are the given ones. */
function gameWith(solvedMaps) {
  return { ...createCharacter(newGame(), "Ala").state, solvedMaps };
}

/** What the page gives the screen when the address names `mapId`, with the maps solved that open it. */
export const propsOf = (mapId, solvedMaps = OPEN[mapId]) => ({
  state: gameWith(solvedMaps),
  nowMs: NOW,
  mapId,
  readRecord: () => null,
  readMapRecord: () => null,
});

const CONTROLS = {
  pick() {},
  enter() {},
  startLoop() {},
  stop() {},
  judge() {
    throw new Error("these cases judge nothing");
  },
};

/** Builds the screen in the page's body and gives the game's stylesheets to the page. */
export async function mountPage(page, props) {
  const style = page.document.createElement("style");
  style.textContent = gameStylesheetText();
  page.document.head.append(style);
  let screen = null;
  await inAct(() => {
    screen = createMapsScreen({ controls: CONTROLS, props });
    page.root.append(screen.element);
  });
  return screen;
}

export const all = (root, selector) => [...root.querySelectorAll(selector)];
export const text = (root, selector) =>
  root.querySelector(selector)?.textContent;
export const texts = (root, selector) =>
  all(root, selector).map((node) => node.textContent);
/** The part of the page under the heading given, such as „Teren”, or undefined where the page has none. */
export const maybePart = (root, name) =>
  all(root, ".map-page-part").find(
    (candidate) =>
      candidate.querySelector(".map-page-part-name").textContent === name,
  );
/** The part of the page under the heading given, which the page is to hold. */
export function part(root, name) {
  const found = maybePart(root, name);
  assert.ok(found, `the page holds the part „${name}”`);
  return found;
}
/** The bars of „Cel” as [name, numbers]. */
export const bars = (root) =>
  all(root, ".map-page-bar").map((bar) => [
    text(bar, ".map-page-bar-name"),
    text(bar, ".map-page-bar-numbers"),
  ]);
/** The icon files drawn as masks inside `root`. */
export const maskIcons = (root) =>
  all(root, ".icon-mask").map((icon) => icon.style.getPropertyValue("--icon"));

/** The order of `count` stone hatchets, as the solving condition of a map holds it. */
export const hatchets = (count) => ({
  madeHere: { items: [{ item: "stoneHatchet", count }] },
});

/** The order of the kit of three clothes of fiber, one of each. */
export const KIT = {
  madeHere: {
    items: ["fiberCap", "fiberTunic", "fiberLeggings"].map((item) => ({
      item,
      count: 1,
    })),
    kit: { name: "komplet", many: "ubrań z włókna" },
  },
};
