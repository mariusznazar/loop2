// The words and the icon of those fed follow the group of the map (D-19, D-302, D-368): the end window,
// the warning of a change, the drawing of the map, the list of revealed tiles and the row under the body,
// for the wanderers of „Las — rozstaje”, the lynxes of „Las — wykrot”, the residents of „Zbocze — chata”
// and the traders of „Pustkowie — rozbity wóz”. Each case lays the fed and the solving condition of one
// of these maps on Las, on jsdom through tests/view/page-document.mjs (D-264).
// Every text is written out here.
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { longestFedLine } from "../../dist/browser/view/end-window-lines.js";
import { FedRow } from "../../dist/browser/view/fed-row.js";
import { createProgramPanel } from "../../dist/browser/view/program-panel.js";
import { TerrainDrawing } from "../../dist/browser/view/terrain-drawing.js";
import { tileList } from "../../dist/browser/view/tile-list.js";
import { withLaidMap } from "../sim/laid-map.mjs";
import { programFromRules } from "../sim/program-fixture.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const CASES = [
  {
    map: "Las — rozstaje",
    id: "forestCrossroads",
    longest: "najdłużej najedzeni wędrowcy 60/240",
    warning: "Zmiana zeruje passę i czas najedzonych wędrowców.",
    icon: "wanderers",
    tile: "wędrowcy",
    label: "Wędrowcy",
  },
  {
    map: "Las — wykrot",
    id: "forestUprooted",
    longest: "najdłużej najedzone rysie 60/360",
    warning: "Zmiana zeruje passę i czas najedzonych rysiów.",
    icon: "lynx",
    tile: "rysie",
    label: "Rysie",
  },
  {
    map: "Zbocze — chata",
    id: "slopeHut",
    longest: "najdłużej najedzeni mieszkańcy 60/120",
    warning: "Zmiana zeruje passę i czas najedzonych mieszkańców.",
    icon: "residents",
    tile: "mieszkańcy",
    label: "Mieszkańcy",
  },
  {
    map: "Pustkowie — rozbity wóz",
    id: "wastelandWreck",
    longest: "najdłużej najedzeni handlarze 60/360",
    warning: "Zmiana zeruje passę i czas najedzonych handlarzy.",
    // The traders take the icon of the wanderers.
    icon: "wanderers",
    tile: "handlarze",
    label: "Handlarze",
  },
];

/** Las with the fed of the map `id` on tile 3,3 and its solving condition, for the length of `run`. */
function laid(id, run) {
  const { fed, solving } = MAPS[id];
  return withLaidMap(
    "forest",
    { fed: { ...fed, at: { col: 3, row: 3 } }, solving },
    run,
  );
}

function sent() {
  const game = setProgram(
    withEdgeSolved(newKnowingGame()),
    programFromRules({
      condition: { kind: "always" },
      action: { kind: "explore" },
    }),
  ).state;
  return send(
    createCharacter(game, "Ala").state,
    { mapId: "forest", characterId: 1 },
    1_760_000_000_000,
  ).state;
}

/** The state with the tile of those fed revealed. */
const revealed = (state) => ({
  ...state,
  run: {
    ...state.run,
    tiles: state.run.tiles.map((tile) =>
      tile.col === 3 && tile.row === 3 ? { ...tile, revealed: true } : tile,
    ),
  },
});

for (const each of CASES) {
  test(`the end window of „${each.map}” names those fed in its longest stretch`, () =>
    laid(each.id, () => {
      // decision: D-135 "It keeps the longest stretch of game minutes in a row in which those fed on the map stayed fed too (D-369), and where the map asks for that (D-136) the window shows it under the longest streak against what the map asks, with a bar in the same form, whether the map was solved or not."
      const run = { ...sent().run, fedStreak: 0, longestFedStreak: 60 };
      assert.equal(longestFedLine(run, MAPS.forest).text, each.longest);
    }));

  // Breaks: a warning that names the wanderers on every map, or the streak alone.
  test(`the editing of a rule in the copy on „${each.map}” warns of the time of those fed there`, () =>
    laid(each.id, () =>
      // decision: D-302 "The rule panel of the copy a map run carries out reads „Zmiana zeruje passę tego przejścia.”, or, on a map whose condition asks for pieces made there (D-136), „Zmiana zeruje passę i licznik zamówienia.”, or, on a map whose condition asks for pieces extracted there, „Zmiana zeruje passę i licznik wydobycia.”, or, on a map whose condition asks that those fed there stay fed (D-136), „Zmiana zeruje passę i czas najedzonych wędrowców.” or „Zmiana zeruje passę i czas najedzonych rysiów.”, naming those on the map, and it says nothing of the firing counts."
      withPage(async ({ root }) => {
        const state = sent();
        const panel = createProgramPanel({}, "run", undefined, null);
        root.append(panel.element);
        await inAct(() => panel.update(state, []));
        await press(panel.element.querySelector("[data-rule] .rule-condition"));
        const notes = [
          ...panel.element.querySelectorAll(".rule-panel-note"),
        ].map((note) => note.textContent);
        assert.deepEqual(notes, [each.warning]);
      }),
    ));

  test(`the drawing of „${each.map}” shows the icon of those fed there`, () =>
    laid(each.id, () => {
      // decision: D-19 "From the entry on the drawing shows the icon of those fed on the map, which follows who they are, on their tile (D-1090) too, also where that tile is not revealed, with none of the tile's resources."
      const markup = renderToStaticMarkup(
        createElement(TerrainDrawing, {
          state: sent(),
          hovered: null,
          onHover: () => {},
          onTap: () => {},
        }),
      );
      const own = markup
        .split("data-tile=")
        .find((group) => group.startsWith('"3,3"'));
      assert.ok(own, "precondition: the group of the tile of those fed");
      assert.ok(own.includes(`/icons/${each.icon}.svg`));
    }));

  test(`the list of revealed tiles of „${each.map}” names those fed there`, () =>
    laid(each.id, () => {
      // decision: D-19 "The row of that tile in the list of revealed tiles names them, as „wędrowcy” or „rysie”."
      const rows = tileList(revealed(sent())).rows.filter((row) => row.fed);
      assert.deepEqual(
        rows.map((row) => row.fed),
        [each.tile],
      );
    }));

  test(`the row under the body on „${each.map}” is labelled by those fed there`, () =>
    laid(each.id, () => {
      const markup = renderToStaticMarkup(
        createElement(FedRow, { run: sent().run }),
      );
      assert.ok(markup.includes(`aria-label="${each.label}"`), markup);
    }));
}
