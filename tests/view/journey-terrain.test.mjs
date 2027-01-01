// The drawing of a journey, its list of revealed tiles and the cards around them, on jsdom through
// tests/view/page-document.mjs (D-264). The state is a journey the simulation set off, shown as the
// screen of a journey is given it, with the tiles a case needs revealed in its world. How the drawing
// looks is checked in the browser (D-88).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { journeyTile } from "../../dist/browser/sim/journey-tiles.js";
import {
  revealJourneyTile,
  takeJourneyPieces,
} from "../../dist/browser/sim/journey-world.js";
import { journeyShown } from "../../dist/browser/sim/outing.js";
import { MapCard } from "../../dist/browser/view/map-card.js";
import { terrainPicture } from "../../dist/browser/view/terrain-picture.js";
import { tileLine, tileList } from "../../dist/browser/view/tile-list.js";
import { TileTable } from "../../dist/browser/view/tile-table.js";
import { WorldGoods } from "../../dist/browser/view/world-area.js";
import {
  always,
  atCamp,
  setOff,
  tripProgram,
  withJourney,
} from "../sim/journey-fixture.mjs";

const noop = () => undefined;
const EAST = { q: 1, r: 0 };
const BESIDE_CAMP = [
  EAST,
  { q: -1, r: 0 },
  { q: 0, r: 1 },
  { q: 0, r: -1 },
  { q: 1, r: -1 },
  { q: -1, r: 1 },
];

/** Ala's journey at its minute 0, the camp alone revealed, and then each place of `places`. */
function journey(...places) {
  const program = tripProgram(
    {
      take: [{ item: "stick", count: 2 }],
      bring: [{ item: "stick", count: 2 }],
    },
    always({ kind: "wander" }),
  );
  const state = setOff(atCamp(program, { stick: 5 }));
  const world = places.reduce(revealJourneyTile, state.journey.world);
  return withJourney(state, { world });
}

const shown = (state) => journeyShown(state);
const tileAt = (picture, col, row) =>
  picture.tiles.find((tile) => tile.col === col && tile.row === row);
const drawnKeys = (picture, revealed) =>
  picture.tiles
    .filter((tile) => tile.revealed === revealed)
    .map(({ col, row }) => `${col},${row}`)
    .sort();

/** A journey with a revealed tile beside the camp on which some resource lies. */
function withResources() {
  const state = journey();
  const { seed } = state.journey.world;
  const at = BESIDE_CAMP.find(
    (place) => journeyTile(seed, place).resources.length > 0,
  );
  assert.ok(at, "precondition: a tile beside the camp holds a resource");
  const world = revealJourneyTile(state.journey.world, at);
  return {
    state: withJourney(state, { world }),
    at,
    col: at.q + Math.floor(at.r / 2),
    row: at.r,
    resource: journeyTile(seed, at).resources[0],
  };
}

/** `state` with `pieces` of the resource taken from the tile `at` of its world. */
const taken = (state, at, resource, pieces) =>
  withJourney(state, {
    world: takeJourneyPieces(state.journey.world, at, resource, pieces).world,
  });

test("the drawing of a journey holds the revealed tiles and one ring of hidden neighbours", () => {
  const alone = terrainPicture(shown(journey()));
  assert.deepEqual(drawnKeys(alone, true), ["0,0"]);
  assert.deepEqual(drawnKeys(alone, false), [
    "-1,-1",
    "-1,0",
    "-1,1",
    "0,-1",
    "0,1",
    "1,0",
  ]);

  const two = terrainPicture(shown(journey(EAST)));
  assert.deepEqual(drawnKeys(two, true), ["0,0", "1,0"]);
  assert.equal(drawnKeys(two, false).length, 8);
  for (const tile of two.tiles.filter((t) => !t.revealed)) {
    assert.deepEqual(tile.icons, []);
    assert.equal(tile.land, undefined);
  }
});

/** `state` with the character of its journey on the place `at`, its world as it was. */
const standingOn = (state, at) =>
  withJourney(state, { character: { ...state.journey.character, at } });

test("the drawing of a journey shows the character beyond the ring on a tile that stays hidden", () => {
  // decision: D-1476 "The drawing of the map of a journey holds the revealed tiles, one ring of unrevealed tiles around them and the tile the character is on, however far from those."
  // decision: D-1476 "That tile stays unrevealed, and the drawing is as large as holds every tile it draws, that of the camp among them."
  for (const far of [20, -20]) {
    const state = shown(standingOn(journey(), { q: far, r: 0 }));
    const picture = terrainPicture(state);
    const tile = tileAt(picture, far, 0);
    assert.equal(tile?.outline, "character");
    assert.equal(tile.revealed, false);
    assert.equal(tile.land, undefined);
    assert.deepEqual(tile.icons, []);
    assert.deepEqual(drawnKeys(picture, true), ["0,0"]);
    assert.equal(drawnKeys(picture, false).length, 7);
    // The camp and the character both lie within what the drawing shows.
    for (const drawn of [tileAt(picture, 0, 0), tile]) {
      for (const pair of drawn.points.split(" ")) {
        const [x] = pair.split(",").map(Number);
        assert.ok(x >= picture.left - 1e-9, "left of the drawing");
        assert.ok(x <= picture.left + picture.width + 1e-9, "right of it");
      }
    }
    assert.equal(tileLine(state, null), `(${far}, 0)`);
    assert.deepEqual(
      tileList(state).rows.map((row) => row.label),
      ["(0, 0)"],
    );
  }
});

test("a character on the ring of a journey is drawn on the tile the ring already has", () => {
  const picture = terrainPicture(shown(standingOn(journey(), EAST)));
  assert.equal(drawnKeys(picture, false).length, 6);
  assert.equal(tileAt(picture, 1, 0).outline, "character");
});

test("the tile of the camp has one large campfire and no resource, and a revealed tile its land", () => {
  const camp = tileAt(terrainPicture(shown(journey())), 0, 0);
  assert.deepEqual(camp.icons, []);
  assert.deepEqual(camp.campfire, {
    icon: "campfire",
    x: -16,
    y: -16,
    size: 32,
  });
  assert.equal(camp.outline, "character");
  assert.equal(camp.land, "forest");

  const far = { q: 20, r: 0 };
  const state = journey(far);
  assert.equal(
    tileAt(terrainPicture(shown(state)), 20, 0).land,
    journeyTile(state.journey.world.seed, far).land,
  );
});

test("every tile of a journey lies within the bounds of its drawing", () => {
  const picture = terrainPicture(shown(journey({ q: -1, r: 0 })));
  for (const tile of picture.tiles) {
    for (const pair of tile.points.split(" ")) {
      const [x, y] = pair.split(",").map(Number);
      assert.ok(x >= picture.left - 1e-9, "a corner left of the drawing");
      assert.ok(x <= picture.left + picture.width + 1e-9, "right of it");
      assert.ok(y >= picture.top - 1e-9, "above it");
      assert.ok(y <= picture.top + picture.height + 1e-9, "below it");
    }
  }
});

test("a game minute that reveals no tile draws anew only the tiles it changed", () => {
  const { state, at, col, row, resource } = withResources();
  const before = terrainPicture(shown(state));
  const later = withJourney(state, { minute: state.journey.minute + 1 });
  terrainPicture(shown(later)).tiles.forEach((tile, i) =>
    assert.ok(tile === before.tiles[i], "a tile was drawn anew"),
  );

  const emptied = terrainPicture(
    shown(taken(state, at, resource.id, resource.stock)),
  );
  const changed = emptied.tiles.filter((tile, i) => tile !== before.tiles[i]);
  assert.deepEqual(
    changed.map((tile) => [tile.col, tile.row]),
    [[col, row]],
  );
  const icon = changed[0].icons.find((i) => i.resource === resource.id);
  assert.equal(icon.dimmed, true);
});

test("the list of a journey has a row per revealed tile with the pieces on it now", () => {
  const { state, at, col, row, resource } = withResources();
  const label = `(${col}, ${row})`;
  const list = tileList(shown(state));
  assert.deepEqual(
    list.columns.map((column) => column.resource),
    ["stick", "berry", "moss", "fiber", "mushroom", "herb"],
  );
  assert.deepEqual(
    list.rows.map((r) => r.label).sort(),
    ["(0, 0)", label].sort(),
  );
  const column = list.columns.findIndex((c) => c.resource === resource.id);
  const cellOf = (s) =>
    tileList(shown(s)).rows.find((r) => r.label === label).cells[column];
  assert.equal(cellOf(state), String(resource.stock));
  assert.equal(
    cellOf(taken(state, at, resource.id, 1)),
    String(resource.stock - 1),
  );
});

test("the line under the drawing of a journey names a hidden tile by its label alone", () => {
  const state = shown(journey());
  assert.equal(tileLine(state, "1,0"), "(1, 0)");
  const camp =
    "(0, 0): patyk — · jagoda — · mech — · włókno — · grzyb — · zioło —";
  assert.equal(tileLine(state, "9,9"), camp);
  assert.equal(tileLine(state, null), camp);
});

/** Renders `element` in a root of its own on the case's page. */
async function render(document, element) {
  const main = document.body.appendChild(document.createElement("main"));
  const root = createRoot(main);
  await inAct(() => root.render(element));
  return { main, root };
}

const mapCard = (state) =>
  createElement(MapCard, {
    state,
    hovered: null,
    onHover: noop,
    onTap: noop,
    phone: false,
    covered: false,
    hidden: false,
  });

const legends = (document) =>
  [...document.querySelectorAll(".land-legend")].map((legend) =>
    [...legend.querySelectorAll("li")].map((item) => item.textContent),
  );

test("a legend of the three lands stands under the drawing of a journey and in the large window", async () => {
  await withPage(async ({ document }) => {
    const { main, root } = await render(document, mapCard(shown(journey())));
    const lands = ["Las", "Pustkowie", "Martwa strefa"];
    assert.deepEqual(legends(document), [lands]);
    const enlarge = [...main.querySelectorAll("button")].find(
      (button) => button.textContent === "Powiększ",
    );
    await press(enlarge);
    assert.deepEqual(legends(document), [lands, lands]);
    await inAct(() => root.unmount());
  });
});

test("a revealed tile of a journey takes the colour of its land from the game's stylesheets", async () => {
  // decision: D-41 "On the drawing of the map of a journey a place known takes the colour of its land in place of that of `tile-revealed`, the colour the scene gives that land, with a role for each land."
  // A tile of each land: the camp's of Las, and the nearest to its east of each of the other two.
  const { seed } = journey().journey.world;
  const eastOf = (land) =>
    Array.from({ length: 60 }, (_, q) => ({ q, r: 0 })).find(
      (at) => journeyTile(seed, at).land === land,
    );
  const places = [eastOf("wasteland"), eastOf("deadZone")];
  assert.ok(places.every(Boolean), "precondition: both lands lie to the east");
  await withPage(async ({ document, window }) => {
    const style = document.head.appendChild(document.createElement("style"));
    style.textContent = gameStylesheetText();
    const state = shown(journey(...places));
    const { main, root } = await render(document, mapCard(state));
    const fill = (key) =>
      window.getComputedStyle(
        main.querySelector(`[data-tile="${key}"] polygon`),
      ).fill;
    assert.equal(fill("0,0"), "var(--tile-forest)");
    assert.equal(fill(`${places[0].q},0`), "var(--tile-wasteland)");
    assert.equal(fill(`${places[1].q},0`), "var(--tile-dead-zone)");
    assert.equal(fill("1,0"), "var(--tile-hidden)");
    await inAct(() => root.unmount());
    style.remove();
  });
});

test("the table of a journey follows the pieces of its tiles", async () => {
  const { state, at, col, row, resource } = withResources();
  await withPage(async ({ document }) => {
    const table = (s) =>
      createElement(TileTable, {
        state: shown(s),
        hovered: null,
        onHover: noop,
      });
    const { main, root } = await render(document, table(state));
    const cells = () =>
      [...main.querySelectorAll(`tr[data-tile="${col},${row}"] td`)].map(
        (cell) => cell.textContent,
      );
    assert.ok(cells().includes(String(resource.stock)));
    const emptied = taken(state, at, resource.id, resource.stock);
    await inAct(() => root.render(table(emptied)));
    assert.ok(cells().includes("0"));
    await inAct(() => root.unmount());
  });
});

test("the goods of a journey give the preview of what it brings and no line of practice", async () => {
  await withPage(async ({ document }) => {
    const { main, root } = await render(
      document,
      createElement(WorldGoods, {
        state: shown(journey()),
        hovered: null,
        onHover: noop,
        onTap: noop,
        packHidden: false,
        mapHidden: false,
        phone: false,
        covered: false,
      }),
    );
    assert.equal(main.querySelector(".run-practice"), null);
    assert.equal(
      main.querySelector(".trip-result").textContent,
      "Wyniesie: patyk 2",
    );
    await inAct(() => root.unmount());
  });
});
