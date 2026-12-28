// The furnace of a map on the drawing of the game map, in the list of revealed tiles and on the page of
// the map. Each case puts a furnace in the map run or in the data of a map.
// Every place, file and text is written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { terrainRows } from "../../dist/browser/view/map-lines.js";
import { TerrainDrawing } from "../../dist/browser/view/terrain-drawing.js";
import { terrainPicture } from "../../dist/browser/view/terrain-picture.js";
import { tileList } from "../../dist/browser/view/tile-list.js";
import { programFromRules } from "../sim/program-fixture.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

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

/** Two tiles of one row: the first as the case gives it, the second with nothing on it. */
function withFurnace({
  revealed = false,
  stock = { stick: 3 },
  minutesLeft = 0,
  emberMinutesLeft = 0,
  campfires = [],
}) {
  const state = sent();
  const tiles = [
    { col: 0, row: 0, at: { q: 0, r: 0 }, revealed, stock, stepMinutes: 5 },
    {
      col: 1,
      row: 0,
      at: { q: 1, r: 0 },
      revealed: true,
      stock: {},
      stepMinutes: 5,
    },
  ];
  const furnace = { at: { q: 0, r: 0 }, minutesLeft, emberMinutesLeft };
  return { ...state, run: { ...state.run, tiles, furnace, campfires } };
}

const AT = { q: 0, r: 0 };

test("the furnace's icon stands on its tile not revealed, with no resource shown there, and on no other tile", () => {
  // decision: D-19 "From the entry on the drawing shows the icon of the map's furnace on its tile, also where that tile is not revealed, with none of the tile's resources and with no minutes of burning"
  // decision: D-993 "The furnace alone is seen so: its tile is revealed as any other, may hold resources and shows none of them until then."
  const [own, other] = terrainPicture(withFurnace({}), 10).tiles;
  assert.equal(own.revealed, false);
  assert.deepEqual(own.icons, []);
  assert.equal(other.furnace, null);
  // The one icon of a tile takes half of the square of side 1.4 × 10, centred on the tile.
  const corners = own.points
    .split(" ")
    .map((pair) => pair.split(",").map(Number));
  const cx = corners.reduce((sum, [x]) => sum + x, 0) / 6;
  const cy = corners.reduce((sum, [, y]) => sum + y, 0) / 6;
  assert.equal(own.furnace.href, "/icons/furnace.svg");
  assert.equal(own.furnace.size, 7);
  assert.ok(Math.abs(own.furnace.x - (cx - 3.5)) < 1e-9);
  assert.ok(Math.abs(own.furnace.y - (cy - 3.5)) < 1e-9);
});

test("a map run without a furnace draws none", () => {
  const picture = terrainPicture(sent());
  assert.deepEqual(
    picture.tiles.filter((tile) => tile.furnace !== null),
    [],
  );
});

test("on a revealed tile the furnace takes a place of its own beside the resource and the campfire", () => {
  const [own] = terrainPicture(
    withFurnace({ revealed: true, campfires: [{ at: AT, minutesLeft: 5 }] }),
  ).tiles;
  const places = [own.icons[0], own.campfire, own.furnace].map(
    ({ x, y }) => `${x},${y}`,
  );
  assert.equal(new Set(places).size, 3);
});

test("the drawing holds no minutes of the furnace", () => {
  // decision: D-19 "From the entry on the drawing shows the icon of the map's furnace on its tile, also where that tile is not revealed, with none of the tile's resources and with no minutes of burning"
  const [cold] = terrainPicture(withFurnace({})).tiles;
  const [burning] = terrainPicture(withFurnace({ minutesLeft: 47 })).tiles;
  assert.deepEqual(burning.furnace, cold.furnace);
});

test("the drawn component puts the furnace's icon in the group of its tile", () => {
  const markup = renderToStaticMarkup(
    createElement(TerrainDrawing, {
      state: withFurnace({}),
      hovered: null,
      onHover: () => {},
      onTap: () => {},
    }),
  );
  const [, own, other] = markup.split("data-tile=");
  assert.match(own, /^"0,0".*\/icons\/furnace\.svg/);
  assert.doesNotMatch(other, /furnace/);
});

test("the row of the furnace's tile says whether it burns, before the campfire's text", () => {
  // decision: D-19 "Those stand in the row of its tile in the list of revealed tiles (D-993)."
  const campfires = [{ at: AT, minutesLeft: 42 }];
  const rows = (given) =>
    tileList(withFurnace({ revealed: true, ...given })).rows;
  assert.deepEqual(
    rows({ minutesLeft: 12, campfires }).map((row) => row.fire),
    [["piec — płonie, zostało 12 min", "ognisko — płonie, zostało 42 min"], []],
  );
  assert.deepEqual(rows({})[0].fire, ["piec — zimny"]);
  assert.deepEqual(rows({ emberMinutesLeft: 30 })[0].fire, ["piec — zimny"]);
});

test("a furnace on a tile not revealed gets no row of the list", () => {
  const { rows } = tileList(withFurnace({ minutesLeft: 12 }));
  assert.deepEqual(
    rows.map((row) => row.fire),
    [[]],
  );
});

test("„Teren” of the page of a map names the furnace where the map's data hold one", () => {
  // decision: D-1000 "On the page of a map whose data place a furnace the section „Teren” (D-327) names the furnace, and on the page of any other map nothing of a furnace stands"
  const named = (map) =>
    terrainRows(map).filter((row) => /piec/.test(`${row.label} ${row.value}`));
  assert.deepEqual(named(MAPS.forest), []);
  assert.deepEqual(named({ ...MAPS.forest, furnace: { col: 1, row: 1 } }), [
    { label: "piec", value: "widać od wejścia", note: null },
  ]);
});
