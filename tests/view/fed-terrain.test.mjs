// Those fed on a map in the drawing of the game map, small and in the window of the large map, and in the
// list of revealed tiles. Each case lays them on the map Las (forest) for the time of its callback, as the
// feed tests do; Las is the map of the entrance on tile column 1 and row 1, and the fed lie on column 3 and
// row 3. Every place, file and text is written out here. The window stands on jsdom through
// tests/view/page-document.mjs (D-264).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import {
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { MapCard } from "../../dist/browser/view/map-card.js";
import { TerrainDrawing } from "../../dist/browser/view/terrain-drawing.js";
import { terrainPicture } from "../../dist/browser/view/terrain-picture.js";
import { TileTable } from "../../dist/browser/view/tile-table.js";
import { tileList } from "../../dist/browser/view/tile-list.js";
import { withLaidMap } from "../sim/laid-map.mjs";
import { programFromRules } from "../sim/program-fixture.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const FED = { at: { col: 3, row: 3 }, people: ["oldMan", "girl"] };

// The two other groups of people, each with its icon and its name in the list of revealed tiles.
const OTHER_GROUPS = [
  {
    people: ["grandfather", "mother", "daughter"],
    icon: "residents",
    name: "mieszkańcy",
  },
  // The traders take the icon of the wanderers.
  {
    people: ["standingTrader", "sittingTrader"],
    icon: "wanderers",
    name: "handlarze",
  },
];

function sent() {
  const program = setProgram(
    withEdgeSolved(newKnowingGame()),
    programFromRules({
      condition: { kind: "always" },
      action: { kind: "explore" },
    }),
  ).state;
  return send(
    createCharacter(program, "Ala").state,
    // The first character a new game creates takes the id 1.
    { mapId: "forest", characterId: 1 },
    1760000000000,
  ).state;
}

/** The tile of the run at the given column and row, as the map gives it. */
function tileAt(state, col, row) {
  return state.run.tiles.find((tile) => tile.col === col && tile.row === row);
}

/** The state with the tile at column and row set to `change`, its other tiles as they are. */
function withTile(state, col, row, change) {
  return {
    ...state,
    run: {
      ...state.run,
      tiles: state.run.tiles.map((tile) =>
        tile.col === col && tile.row === row ? { ...tile, ...change } : tile,
      ),
    },
  };
}

test("the icon of those fed stands on their tile not revealed, with none of the tile's resources, and on no other tile", () => {
  // decision: D-19 "From the entry on the drawing shows the icon of those fed on the map, which follows who they are, on their tile (D-1090) too, also where that tile is not revealed, with none of the tile's resources."
  // decision: D-1090 "Those whom the character feeds on a map stand on one fixed tile of it, which the map's data give together with who they are, the same in every map run, and they are fed on that tile alone."
  withLaidMap("forest", { fed: FED }, () => {
    const state = sent();
    assert.equal(tileAt(state, 3, 3).revealed, false, "precondition");
    const fedTiles = terrainPicture(state).tiles.filter(
      (candidate) => candidate.fed,
    );
    assert.deepEqual(
      fedTiles.map((candidate) => [candidate.col, candidate.row]),
      [[3, 3]],
    );
    const [tile] = fedTiles;
    assert.equal(tile.fed.icon, "wanderers");
    assert.equal(tile.revealed, false);
    assert.deepEqual(tile.icons, []);
  });
});

for (const { people, icon, name } of OTHER_GROUPS)
  // Breaks: a drawing or a list that gives every group of people the icon or the name of the wanderers.
  test(`the ${name} have their icon on their tile not revealed and their name in its row once revealed`, () => {
    // decision: D-19 "From the entry on the drawing shows the icon of those fed on the map, which follows who they are, on their tile (D-1090) too, also where that tile is not revealed, with none of the tile's resources."
    withLaidMap("forest", { fed: { at: FED.at, people } }, () => {
      const hidden = sent();
      const drawn = terrainPicture(hidden).tiles.filter((tile) => tile.fed);
      assert.deepEqual(
        drawn.map((tile) => [tile.col, tile.row, tile.fed.icon]),
        [[3, 3, icon]],
      );
      const revealed = withTile(hidden, 3, 3, { revealed: true });
      assert.deepEqual(
        tileList(revealed)
          .rows.filter((row) => row.fed)
          .map((row) => row.fed),
        [name],
      );
    });
  });

test("a map run without those fed draws no icon of them", () => {
  const picture = terrainPicture(sent());
  assert.deepEqual(
    picture.tiles.filter((tile) => tile.fed),
    [],
  );
});

test("on a revealed tile those fed take a place of their own beside the resource and the campfire", () => {
  withLaidMap("forest", { fed: FED }, () => {
    const state = withTile(sent(), 3, 3, {
      revealed: true,
      stock: { stick: 3 },
    });
    const campfires = [{ at: tileAt(state, 3, 3).at, minutesLeft: 5 }];
    const fedTiles = terrainPicture({
      ...state,
      run: { ...state.run, campfires },
    }).tiles.filter((candidate) => candidate.fed);
    assert.equal(fedTiles.length, 1, "precondition: one tile of those fed");
    const [tile] = fedTiles;
    assert.equal(tile.icons.length, 1, "precondition");
    assert.ok(tile.campfire, "precondition");
    const places = [tile.icons[0], tile.campfire, tile.fed].map(
      ({ x, y }) => `${x},${y}`,
    );
    assert.equal(new Set(places).size, 3);
  });
});

test("the drawn component puts the icon of those fed in the group of their tile and of no other", () => {
  withLaidMap("forest", { fed: FED }, () => {
    const markup = renderToStaticMarkup(
      createElement(TerrainDrawing, {
        state: sent(),
        hovered: null,
        onHover: () => {},
        onTap: () => {},
      }),
    );
    const groups = markup.split("data-tile=");
    const own = groups.find((group) => group.startsWith('"3,3"'));
    assert.ok(own, "precondition: the group of the tile of those fed");
    assert.match(own, /icons\/wanderers\.svg/);
    assert.equal(
      groups.filter((group) => /icons\/wanderers\.svg/.test(group)).length,
      1,
    );
  });
});

// Breaks: a large map that leaves out those fed, or draws them only once their tile is revealed.
test("the window of the large map shows those fed on their tile not revealed, and on no other tile", () =>
  withLaidMap("forest", { fed: FED }, () =>
    // decision: D-512 "The icon of those fed on a map (D-1090) stands on `tile-hidden` too."
    withPage(async ({ document, root }) => {
      const container = document.createElement("div");
      root.append(container);
      const card = createElement(MapCard, {
        state: sent(),
        hovered: null,
        onHover: () => {},
        onTap: () => {},
        phone: false,
        covered: false,
      });
      await inAct(() => createRoot(container).render(card));
      await press(container.querySelector("button"));
      const large = document.querySelector(".map-window .terrain-drawing");
      assert.ok(large, "precondition: the large map stands");
      const tiles = [...large.querySelectorAll("[data-tile]")]
        .filter((tile) => tile.innerHTML.includes("icons/wanderers.svg"))
        .map((tile) => [
          tile.getAttribute("data-tile"),
          tile.classList.contains("revealed"),
        ]);
      assert.deepEqual(tiles, [["3,3", false]]);
    }),
  ));

test("the row of a revealed tile names those fed as wędrowcy, and no row names them before the tile is revealed", () => {
  // decision: D-19 "The row of that tile in the list of revealed tiles names them, as „wędrowcy” or „rysie”."
  withLaidMap("forest", { fed: FED }, () => {
    const hidden = sent();
    assert.deepEqual(
      tileList(hidden).rows.filter((row) => row.fed),
      [],
    );
    const revealed = withTile(hidden, 3, 3, { revealed: true });
    const rows = tileList(revealed).rows.filter((row) => row.fed);
    assert.deepEqual(
      rows.map((row) => [row.col, row.row, row.fed]),
      [[3, 3, "wędrowcy"]],
    );
  });
});

// Breaks: a table of revealed tiles that draws the row of their tile without naming them.
test("the drawn table of revealed tiles names those fed in the row of their tile alone", () => {
  // decision: D-19 "The row of that tile in the list of revealed tiles names them, as „wędrowcy” or „rysie”."
  withLaidMap("forest", { fed: FED }, () => {
    const state = withTile(sent(), 3, 3, { revealed: true });
    const markup = renderToStaticMarkup(
      createElement(TileTable, { state, hovered: null, onHover: () => {} }),
    );
    const rows = markup.split("data-tile=");
    const own = rows.find((row) => row.startsWith('"3,3"'));
    assert.ok(own, "precondition: the row of the tile of those fed");
    assert.match(own, />wędrowcy</);
    assert.equal(rows.filter((row) => />wędrowcy</.test(row)).length, 1);
  });
});
