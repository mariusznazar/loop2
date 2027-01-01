// The window at the end of a journey, and the button „Otwarte: podróż →” of the window of a map run
// (D-368, D-53), on jsdom through tests/view/page-document.mjs (D-264). The journey is one the
// simulation set off, with the end a case needs put on it; every expected text is written out from
// the decisions (D-73). The look is checked in the browser (D-88).
import { assert, inAct, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { createCharacter, send } from "../../dist/browser/sim/game.js";
import { hexDistance } from "../../dist/browser/sim/hex.js";
import { journeyTile } from "../../dist/browser/sim/journey-tiles.js";
import { revealJourneyTile } from "../../dist/browser/sim/journey-world.js";
import { journeyShown } from "../../dist/browser/sim/outing.js";
import { EndWindow } from "../../dist/browser/view/end-window.js";
import { fromCampText } from "../../dist/browser/view/journey-words.js";
import {
  always,
  atCamp,
  setOff,
  tripProgram,
  withJourney,
} from "../sim/journey-fixture.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const REAL_MS = 1760000000000;

/** A journey of „Ala” that took two sticks of the chest's two, with the fields of the case. */
function journey(fields, plan = {}) {
  const program = tripProgram(
    { take: [{ item: "stick", count: 2 }], ...plan },
    always({ kind: "wander" }),
  );
  const state = setOff(atCamp(program, { stick: 2 }));
  return withJourney(state, fields);
}

/** The first tile `distance` tiles from the camp that lies in `land` in the world of `seed`. */
function tileOf(seed, land, distance) {
  for (let q = -distance; q <= distance; q += 1)
    for (let r = -distance; r <= distance; r += 1) {
      const at = { q, r };
      if (
        hexDistance(at, { q: 0, r: 0 }) === distance &&
        journeyTile(seed, at).land === land
      )
        return at;
    }
  throw new Error(`no tile of ${land} at ${distance}`);
}

/** The shown journey returned to the camp, 14 tiles its farthest, with three sticks brought. */
function returned() {
  const state = journey({
    minute: 213,
    farthest: 14,
    completion: { minute: 213 },
    deposited: [{ item: "stick", count: 3 }],
  });
  const world = [
    { q: 1, r: 0 },
    { q: 0, r: 1 },
  ].reduce(revealJourneyTile, state.journey.world);
  return journeyShown(
    withJourney(state, {
      world,
      minutesByAction: { ...state.journey.minutesByAction, wander: 7 },
    }),
  );
}

/** The shown journey of a death at minute 213 on a tile of `land`, 16 tiles from the camp. */
function died(land, plan) {
  const state = journey({}, plan);
  const { character, world } = state.journey;
  return journeyShown(
    withJourney(state, {
      minute: 213,
      farthest: 21,
      character: { ...character, at: tileOf(world.seed, land, 16) },
      death: { minute: 213, cause: "cold" },
      deathSettlement: { kind: "resurrectionUsed", usesSpent: 1 },
    }),
  );
}

/** A map run of the forest, with the map and the fields of the case. */
function mapRunOf(fields) {
  const state = send(
    createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state,
    { mapId: "forest", characterId: 1 },
    REAL_MS,
  ).state;
  return { ...state, run: { ...state.run, ...fields } };
}

const SOLVING = {
  mapId: "forestDeep",
  completion: { minute: 480 },
  deposited: [],
  solvedMapRun: false,
};

/** Draws the window; `journeys` false leaves out the control of the way to the journeys. */
async function draw(document, state, { journeys = true } = {}) {
  const container = document.createElement("div");
  document.body.append(container);
  const asked = [];
  const controls = {
    close: () => asked.push("close"),
    restart: () => asked.push("restart"),
    end: () => asked.push("end"),
    openMap: (mapId) => asked.push(mapId),
    ...(journeys && { openJourney: () => asked.push("journey") }),
  };
  await inAct(() =>
    createRoot(container).render(
      createElement(EndWindow, { state, lastMinutes: [], controls }),
    ),
  );
  return { container, asked };
}

const texts = (container, selector) =>
  [...container.querySelectorAll(selector)].map((each) => each.textContent);
/** The lines of the scrolling part that stand above its sections, in their order. */
const head = (container) => texts(container, ".end-window-body > p");
const ways = (container) => texts(container, ".end-window-ways button");

test("the words of a distance from the camp decline „kafelek” by the number", () => {
  assert.deepEqual([0, 1, 2, 5, 12, 14, 22].map(fromCampText), [
    "0 kafelków od obozu",
    "1 kafelek od obozu",
    "2 kafelki od obozu",
    "5 kafelków od obozu",
    "12 kafelków od obozu",
    "14 kafelków od obozu",
    "22 kafelki od obozu",
  ]);
});

test("after a return the window says the return, the farthest tile and what went to the chest, with „Podróż i teren” and no longest streak", async () => {
  // decision: D-368 "The window stands at the end of a journey too, and says after a return and after a death how far from the camp the character went, and after a death also where it died."
  await withPage(async ({ document }) => {
    const { container } = await draw(document, returned());
    assert.equal(
      container.querySelector(".group-heading").textContent,
      "Koniec podróży",
    );
    const title = container.querySelector(".end-window-title");
    assert.equal(title.textContent, "Postać wróciła do obozu");
    assert.equal(title.classList.contains("positive"), true);
    assert.deepEqual(head(container), [
      "Najdalej w tej podróży: 14 kafelków od obozu",
      "Do skrzynki: patyk 3.",
    ]);
    assert.equal(container.querySelector(".run-header-requirement"), null);
    assert.equal(
      texts(container, ".end-window-section-name").at(-1),
      "Podróż i teren",
    );
    assert.deepEqual(texts(container, ".end-window-trip-row"), [
      "weszła z patyk 2",
      "odsłonięto 3 kafelki",
      "w drodze 7 min",
    ]);
    assert.deepEqual(texts(container, ".end-window-buttons button"), [
      "Restart",
      "Zakończ",
    ]);
  });
});

test("after a death the window says the cause, where the character died, how far it went and the price in the words of a journey", async () => {
  // decision: D-368 "The window stands at the end of a journey too, and says after a return and after a death how far from the camp the character went, and after a death also where it died."
  await withPage(async ({ document }) => {
    for (const [land, name] of [
      ["wasteland", "Pustkowie"],
      ["deadZone", "Martwa strefa"],
    ]) {
      const { container } = await draw(document, died(land));
      assert.equal(
        container.querySelector(".end-window-title").textContent,
        "Mag zamarzł",
      );
      const [place, farthest, cost, ...rest] = head(container);
      assert.equal(place, `${name}, 16 kafelków od obozu, minuta 213`);
      assert.equal(farthest, "Najdalej w tej podróży: 21 kafelków od obozu");
      assert.match(
        cost,
        /^Zużyte jedno użycie wskrzeszenia drużyny: wprawa z tej podróży przepada, wcześniejsza i wykupione stopnie zostają\./u,
      );
      assert.deepEqual(rest, []);
      container.remove();
    }
  });
});

test("„Restart” of a journey stands off and says what is missing where the program waits for its whole set", async () => {
  await withPage(async ({ document }) => {
    const { container } = await draw(
      document,
      died("wasteland", { waitForAll: true }),
    );
    assert.equal(
      container.querySelector(".restart-missing").textContent,
      "Brakuje do kompletu: patyk 2.",
    );
  });
});

test("the solving that opened the journeys puts „Otwarte: podróż →” first, and the button asks for the journey", async () => {
  // decision: D-368 "After the solving of „Las — głębiej” that opens the journeys, „Otwarte: podróż →” is the first of its buttons of what next."
  await withPage(async ({ document }) => {
    const { container, asked } = await draw(document, mapRunOf(SOLVING));
    assert.deepEqual(ways(container), [
      "Otwarte: podróż →",
      `Otwarte: ${MAPS.forestPack.name} →`,
      `Otwarte: ${MAPS.forestDeep2.name} →`,
      `Otwarte: ${MAPS.slope.name} →`,
      `Otwarte: ${MAPS.forestCrossroads.name} →`,
    ]);
    await inAct(() => {
      container.querySelector(".end-window-ways button").click();
    });
    assert.deepEqual(asked, ["journey"]);
  });
});

test("no button to the journeys after another solving, a later solving of the map, a death, or without its control", async () => {
  await withPage(async ({ document }) => {
    const cases = [
      ["another map", mapRunOf({ ...SOLVING, mapId: "forest" })],
      ["a solved map", mapRunOf({ ...SOLVING, solvedMapRun: true })],
      [
        "a death",
        mapRunOf({
          mapId: "forestDeep",
          death: { minute: 5, cause: "cold" },
        }),
      ],
      ["no control", mapRunOf(SOLVING), { journeys: false }],
    ];
    for (const [name, state, options] of cases) {
      const { container } = await draw(document, state, options);
      assert.equal(ways(container).includes("Otwarte: podróż →"), false, name);
      container.remove();
    }
  });
});
