// Invariant terrain-drawing-numbers: the drawing of the game map (the terrain drawing, not the
// scene) shows no number of the stock a tile holds (D-19).
//
// The component `TerrainDrawing` of the built view is drawn with React's `renderToStaticMarkup` and
// handed each game state of the built simulation, as the screen hands it, starting from a game whose
// Understanding holds everything the data lists, so that the rules of the program stay what the case
// drives. The markup is read back through the page of tests/view/page-document.mjs (D-264), as an
// XML document: a drawing whose tags do not close in order is refused, not repaired. React's reports
// through console.error fail the case through the page, so a drawing React refused is no pass.
//
// Reading of the sentence:
// - the drawing of the game map: the element `TerrainDrawing` draws, which a built module of the
//   game's view other than `terrain-drawing.js` imports and renders (checked by a scan of the built
//   modules' text), and nothing else. The line of a tile under the drawing and the table of revealed
//   tiles stand outside it: D-19 puts the numbers of stock in that table and in that line;
// - shows: the drawing's text (every text node, a `title` or `desc` element's included, as the
//   browser shows a `title` as a tooltip), and the attributes the browser shows or reads out for an
//   element, written out in SHOWN_ATTRIBUTES, with the text of the elements `aria-labelledby` and
//   `aria-describedby` point at. Such an attribute pointing at an element the drawing does not hold
//   is a finding: its text, which the browser reads out with the drawing, stands where this check
//   does not read it. Coordinates, sizes and the address of an icon file are drawn, not shown as
//   numbers;
// - a number of the stock a tile holds: a run of digits in what the drawing shows that equals the
//   stock of some resource on some tile of the map run in that state — 0 counted only where some
//   tile holds a resource with a stock of 0. The icons of resources, including the dimmed icon of a
//   resource whose stock is 0, are no number.
//
// States handed to the component, on the map Las (`forest`) with the archetype `elementalMage`, sent
// at the real times T and T_OTHER under "always → explore", "always → wander", over 240 game minutes:
// the game before a send, minute 0, and every 20th minute; and, since the simulation does not reach a
// stock of 0 today, the state of minute 240 with the stock of the first resource on every revealed
// tile that holds it set to 0, handed to the component as it is.
//
// Not covered: how the drawing looks in a browser (it is not rendered, and CSS is not applied); a
// number written in words; the line of a tile and the table of revealed tiles.
import { assert, withPage } from "./page-document.mjs";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  advanceMinutes,
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { TerrainDrawing } from "../../dist/browser/view/terrain-drawing.js";
import { tileKey } from "../../dist/browser/view/tile-list.js";
import { programFromRules } from "../sim/program-fixture.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const VIEW_DIRECTORY = fileURLToPath(
  new URL("../../dist/browser/", import.meta.url),
);
const DRAWING_MODULE = join(VIEW_DIRECTORY, "view", "terrain-drawing.js");
// The map sent to, as the data files name it (D-18), and the character sent: the first one a new
// game creates, which takes the id 1.
const SENT = { mapId: "forest", characterId: 1 };
const T = 1760000000000;
const T_OTHER = 1760000123456;
const MINUTES = 240;
const EVERY = 20;
const ALWAYS = { kind: "always" };
const ROAM = programFromRules(
  { condition: ALWAYS, action: { kind: "explore" } },
  { condition: ALWAYS, action: { kind: "wander" } },
);
// The attributes a browser shows for an element or reads out as its name or description.
const SHOWN_ATTRIBUTES = [
  "title",
  "aria-label",
  "aria-description",
  "aria-roledescription",
  "aria-valuetext",
  "aria-valuenow",
  "aria-placeholder",
  "alt",
  "placeholder",
  "value",
  "label",
];
const POINTING_ATTRIBUTES = ["aria-labelledby", "aria-describedby"];
const DIGITS = /\d+/g;

/**
 * The one element of `markup`, read as an XML document by the page's window; markup whose tags do
 * not close in order, or that holds no single element at its top, is refused.
 */
function readMarkup(window, markup) {
  const parsed = new window.DOMParser().parseFromString(
    markup,
    "image/svg+xml",
  );
  const top = parsed.documentElement;
  if (top === null || top.localName === "parsererror") {
    throw new Error(
      `the markup is no single well-formed element: ${markup.slice(0, 200)}`,
    );
  }
  return top;
}

/** The element as plain data: {tag, attrs, children}, a text node as a string. */
function treeOf(element) {
  return {
    tag: element.localName,
    attrs: Object.fromEntries(
      [...element.attributes].map((attribute) => [
        attribute.name,
        attribute.value,
      ]),
    ),
    children: [...element.childNodes]
      .filter((node) => node.nodeType === 1 || node.nodeType === 3)
      .map((node) => (node.nodeType === 1 ? treeOf(node) : node.data)),
  };
}

function refused(read) {
  try {
    read();
  } catch {
    return true;
  }
  return false;
}

/**
 * [[where, text]] of what the drawing shows: its text nodes and the shown attributes of its
 * elements, with the text of the elements its pointing attributes name; a name the drawing does not
 * hold gives the text null.
 */
function shownIn(drawing) {
  const found = [];
  const byId = new Map(
    [drawing, ...drawing.querySelectorAll("[id]")]
      .filter((element) => element.getAttribute("id"))
      .map((element) => [element.getAttribute("id"), element]),
  );
  function visit(node, path) {
    if (node.nodeType === 3 || node.nodeType === 4) {
      found.push([`text in ${path}`, node.data]);
      return;
    }
    if (node.nodeType !== 1) return;
    const here = `${path}/${node.localName}`;
    for (const name of SHOWN_ATTRIBUTES) {
      if (node.hasAttribute(name)) {
        found.push([`${name} of ${here}`, node.getAttribute(name)]);
      }
    }
    for (const name of POINTING_ATTRIBUTES) {
      for (const ref of (node.getAttribute(name) ?? "").split(/\s+/)) {
        if (ref === "") continue;
        const target = byId.get(ref);
        found.push([
          `${name} of ${here} -> #${ref}`,
          target === undefined ? null : target.textContent,
        ]);
      }
    }
    for (const child of node.childNodes) visit(child, here);
  }
  visit(drawing, "");
  return found;
}

function stockNumbers(tiles) {
  return new Set(
    tiles.flatMap((tile) =>
      Object.values(tile.stock).map((value) => String(value)),
    ),
  );
}

function findings({ label, tiles, drawing }) {
  const numbers = stockNumbers(tiles);
  const found = [];
  for (const [where, text] of shownIn(drawing)) {
    if (text === null) {
      found.push(
        `${label}: ${where} points at an element outside the drawing, whose text this check does not read`,
      );
      continue;
    }
    const hits = (text.match(DIGITS) ?? []).filter((digits) =>
      numbers.has(String(Number(digits))),
    );
    if (hits.length > 0) {
      found.push(
        `${label}: ${where} shows ${JSON.stringify(hits)} in ${JSON.stringify(text)}`,
      );
    }
  }
  return found;
}

/** The drawing of every state of one run, each read back, with the tiles of the map run it was handed. */
function drawingsOf(window, realMs) {
  const drawn = [];
  const draw = (label, state) => {
    const tiles = state.run ? state.run.tiles : [];
    const markupOf = (hovered) =>
      renderToStaticMarkup(
        createElement(TerrainDrawing, { state, hovered, onHover: () => {} }),
      );
    drawn.push({ label, tiles, drawing: readMarkup(window, markupOf(null)) });
    if (tiles.length > 0) {
      drawn.push({
        label: `${label}, first tile hovered`,
        tiles,
        drawing: readMarkup(window, markupOf(tileKey(tiles[0]))),
      });
    }
  };
  let state = withEdgeSolved(newKnowingGame());
  state = createCharacter(state, "Ala").state;
  state = setProgram(state, ROAM).state;
  draw("before a send", state);
  state = send(state, SENT, realMs).state;
  draw("minute 0", state);
  for (let minute = 1; minute <= MINUTES; minute += 1) {
    state = advanceMinutes(state, 1).state;
    if (minute % EVERY === 0) draw(`minute ${minute}`, state);
  }
  const zeroed = state.run.tiles.map((tile) =>
    tile.revealed && "stick" in tile.stock
      ? { ...tile, stock: { ...tile.stock, stick: 0 } }
      : tile,
  );
  draw(`minute ${MINUTES}, stock of stick set to 0`, {
    ...state,
    run: { ...state.run, tiles: zeroed },
  });
  return drawn;
}

/** The built modules of the game's view, other than the drawing's own, that import and render it. */
function modulesDrawingIt() {
  const callers = [];
  for (const name of readdirSync(VIEW_DIRECTORY, { recursive: true })) {
    const path = join(VIEW_DIRECTORY, name);
    if (!name.endsWith(".js") || path === DRAWING_MODULE) continue;
    const text = readFileSync(path, "utf8");
    if (
      /from\s*['"][./]*(?:view\/)?terrain-drawing\.js['"]/.test(text) &&
      /(?:jsxs?|jsxDEV|createElement)\(\s*TerrainDrawing\b/.test(text)
    ) {
      callers.push(name);
    }
  }
  return callers;
}

test("the drawing of the game map shows no number of the stock a tile holds, in any state of a run", async () => {
  // invariant: terrain-drawing-numbers
  assert.ok(
    modulesDrawingIt().length > 0,
    "no module of the game imports terrain-drawing.js and renders TerrainDrawing, so the drawing is not the game's",
  );
  await withPage(({ window }) => {
    const found = [];
    for (const realMs of [T, T_OTHER]) {
      const records = drawingsOf(window, realMs);
      for (const record of records) {
        found.push(...findings(record));
        if (record.tiles.length > 0) {
          assert.ok(
            record.drawing.querySelectorAll("*").length >= record.tiles.length,
            `${record.label}: the drawing holds fewer elements than the map run has tiles, so it is not drawn`,
          );
        }
      }
      const last = records[records.length - 1];
      assert.ok(
        last.label.includes("set to 0") && stockNumbers(last.tiles).has("0"),
        "the state with a stock of 0 did not come about",
      );
    }
    assert.deepEqual(found, []);
  });
});

test("control: the markup of a drawing reads back as the tree it means, and markup that does not close in order is refused", async () => {
  // invariant: terrain-drawing-numbers
  await withPage(({ window }) => {
    const made = createElement(
      "svg",
      { className: "drawing", viewBox: "0 0 8 8" },
      createElement(
        "g",
        { "data-tile": "1,2", className: "tile hovered" },
        createElement("polygon", { points: "0,0 4,4" }),
        createElement("image", { href: "/icons/stick.svg", x: 1, width: 6 }),
        createElement("title", null, 'a < b & "c"'),
      ),
      createElement("text", { "aria-label": "x" }, "one", "two"),
    );
    assert.deepEqual(treeOf(readMarkup(window, renderToStaticMarkup(made))), {
      tag: "svg",
      attrs: { class: "drawing", viewBox: "0 0 8 8" },
      children: [
        {
          tag: "g",
          attrs: { "data-tile": "1,2", class: "tile hovered" },
          children: [
            { tag: "polygon", attrs: { points: "0,0 4,4" }, children: [] },
            {
              tag: "image",
              attrs: { href: "/icons/stick.svg", x: "1", width: "6" },
              children: [],
            },
            { tag: "title", attrs: {}, children: ['a < b & "c"'] },
          ],
        },
        { tag: "text", attrs: { "aria-label": "x" }, children: ["onetwo"] },
      ],
    });
    // React closes an element of no children of SVG with its end tag, an empty element of HTML such
    // as `img` with `/>`; both read as an element with no children.
    assert.deepEqual(
      treeOf(readMarkup(window, '<svg><image x="1"/><text>12</text></svg>')),
      {
        tag: "svg",
        attrs: {},
        children: [
          { tag: "image", attrs: { x: "1" }, children: [] },
          { tag: "text", attrs: {}, children: ["12"] },
        ],
      },
    );
    for (const broken of [
      "<svg><g></svg>",
      "<svg><g>",
      "<svg></svg><svg></svg>",
      "12",
    ]) {
      assert.ok(
        refused(() => readMarkup(window, broken)),
        `markup ${broken} is read though it is no single element`,
      );
    }
  });
});

test("control: the reading flags a stock shown in a text, a title, a title attribute, an aria-label and an aria-labelledby that points outside the drawing, and passes coordinates", async () => {
  // invariant: terrain-drawing-numbers
  const tiles = [
    { col: 1, row: 2, revealed: true, stock: { stick: 12, berry: 0 } },
  ];
  await withPage(({ window }) => {
    const made = (markup) => ({
      label: "made up",
      tiles,
      drawing: readMarkup(window, markup),
    });
    assert.deepEqual(
      findings(
        made(
          '<svg><g data-tile="1,2" transform="translate(12 12)"><polygon points="0,0 12,12"/><text>(1, 2)</text></g></svg>',
        ),
      ),
      [],
    );
    const broken = {
      "a text element": "<svg><text>patyk: 12</text></svg>",
      "a title element": "<svg><g><title>jagoda 0</title></g></svg>",
      "a title attribute": '<svg><g title="12 szt."/></svg>',
      "an aria-label": '<svg><g aria-label="patyk 12"/></svg>',
      "an aria-labelledby pointing outside the drawing":
        '<svg><g aria-labelledby="tile-line"/></svg>',
    };
    for (const [label, markup] of Object.entries(broken)) {
      assert.ok(
        findings(made(markup)).length > 0,
        `a stock in ${label} goes unseen`,
      );
    }
  });
});
