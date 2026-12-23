// What a trip plan loses at an entry, as the lines of `warning` (D-188, D-187, D-329, D-515, D-368) on
// jsdom through tests/view/page-document.mjs (D-264): the clipped plan, then the list of the items the
// map lets nobody bring in, in the card „Wyślij na wyprawę”, in the header of the screen of a map run,
// in its menu „⋯” of the phone layout and in the end-of-run window, each with none, one, the other and
// both, on laid maps.
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { mountPage, propsOf } from "./map-page-setup.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import {
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { EndWindow } from "../../dist/browser/view/end-window.js";
import { RunHeader } from "../../dist/browser/view/run-header.js";
import { withLaidMap } from "../sim/laid-map.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const CLIPPED =
  "Plan wyprawy wejdzie przycięty: mapa wpuszcza najwyżej 2 sztuk.";
const KEPT_OUT = "Na tę mapę nie wniesiesz: kamień, sznur.";
const LIST = ["stone", "rope"];

const entry = (item, count) => ({ item, count });

/**
 * The four cases: the map laid on Las, the take list of the plan and the lines that stand. In „the other”,
 * the 3 sticks fit the cap of 5 and the 4 listed stones would not, so a count of the listed items shows.
 */
const CASES = [
  {
    name: "none",
    laid: { keepsOut: LIST, carryIn: 5 },
    take: [entry("stick", 3)],
    lines: [],
  },
  {
    name: "the clipped plan alone",
    laid: { keepsOut: LIST, carryIn: 2 },
    take: [entry("stick", 3)],
    lines: [CLIPPED],
  },
  {
    name: "the list alone",
    laid: { keepsOut: LIST, carryIn: 5 },
    take: [entry("stick", 3), entry("stone", 4)],
    lines: [KEPT_OUT],
  },
  {
    name: "both",
    laid: { keepsOut: LIST, carryIn: 2 },
    take: [entry("stick", 3), entry("stone", 1)],
    lines: [CLIPPED, KEPT_OUT],
  },
];

const warnings = (root) =>
  [...root.querySelectorAll(".trip-warning")].map((line) => line.textContent);

/** The warnings among the elements of a row, each of them a line or a block of lines. */
const warningsAmong = (elements) =>
  elements.flatMap((element) =>
    element.matches(".trip-warning")
      ? [element.textContent]
      : warnings(element),
  );

/** A map run of Ala on Las whose copy of the program holds the take list given. */
function running(take) {
  const state = send(
    createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state,
    { mapId: "forest", characterId: 1 },
    1760000000000,
  ).state;
  return setProgram(state, {
    ...state.run.copy.program,
    tripPlan: { take, bring: [] },
  }).state;
}

/** The same map run ended in a death, which opens the end-of-run window. */
function died(take) {
  const state = running(take);
  return {
    ...state,
    run: {
      ...state.run,
      minute: 312,
      death: { minute: 312, cause: "cold" },
      deathSettlement: { kind: "resurrectionUsed", usesSpent: 1 },
    },
  };
}

/** Draws the element in a root of its own in the page and returns the container. */
async function draw(document, element) {
  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);
  await inAct(() => root.render(element));
  return container;
}

const CONTROLS = {
  togglePause() {},
  setPace() {},
  restart() {},
  end() {},
  openWindow() {},
  close() {},
  openMap() {},
};

const header = (take, phone) =>
  createElement(RunHeader, {
    state: running(take),
    controls: CONTROLS,
    windowOpen: false,
    phone,
  });

/** For each of the four cases, a test of the place named, run on the laid map. */
function inEachCase(place, check) {
  for (const { name, laid, take, lines } of CASES) {
    test(`${place}: ${name}`, () =>
      withLaidMap("forest", laid, () =>
        withPage((page) => check(page, take, lines)),
      ));
  }
}

// decision: D-188 "Where the take list of the picked character's chosen program names one of these items, the sentence stands also in the card „Wyślij na wyprawę” and, for the current copy, beside „Restart”, in `warning`, again with the whole list."
inEachCase("the card „Wyślij na wyprawę”", async (page, take, lines) => {
  const props = propsOf("forest");
  const [saved, ...others] = props.state.programs;
  const state = {
    ...props.state,
    programs: [
      {
        ...saved,
        program: { ...saved.program, tripPlan: { take, bring: [] } },
      },
      ...others,
    ],
  };
  await mountPage(page, { ...props, state });
  assert.deepEqual(warnings(page.root), lines);
});

inEachCase("the header beside „Restart”", async ({ document }, take, lines) => {
  const container = await draw(document, header(take, false));
  assert.deepEqual(warnings(container), lines);
  // The lines stand between „Restart” and „Zakończ”; the look of the row is the browser's (D-88).
  const row = [...container.querySelector(".run-header").children];
  const restart = row.findIndex((child) => child.textContent === "Restart");
  assert.deepEqual(warningsAmong(row.slice(restart + 1, -1)), lines);
});

// decision: D-515 "The header holds the link „← {imię postaci}”, the map's name, the clock and the bar of the solving condition as in the computer layout (D-311), „Pauza” or „Wznów” as the main button drawn by its sign alone, with its name for a screen reader, the switch of the pace (D-130), and the button „⋯”, which opens a menu holding „Restart”, the warning of a cut trip plan and „Zakończ”."
inEachCase("the menu „⋯” of the phone", async ({ document }, take, lines) => {
  const container = await draw(document, header(take, true));
  await press(container.querySelector(".more-menu > button"));
  const items = [...container.querySelector(".more-menu-block").children];
  assert.deepEqual(
    items.map((item) => item.textContent),
    ["Restart", ...lines, "Zakończ"],
  );
  assert.deepEqual(
    items
      .filter((item) => item.className === "more-menu-line warning")
      .map((item) => item.textContent),
    lines,
  );
});

inEachCase("the end-of-run window", async ({ document }, take, lines) => {
  const container = await draw(
    document,
    createElement(EndWindow, {
      state: died(take),
      lastMinutes: [],
      controls: CONTROLS,
    }),
  );
  assert.deepEqual(warnings(container), lines);
  const row = [...container.querySelector(".end-window-buttons").children];
  assert.deepEqual(warningsAmong(row.slice(1, -1)), lines);
});
