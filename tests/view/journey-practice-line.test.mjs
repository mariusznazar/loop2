// The line of the practice on the screen of a journey, in the goods of the world (D-201), on jsdom
// through tests/view/page-document.mjs (D-264). The journey is one the simulation set off, with the
// fields of the case put on it; every expected text is written out from the decisions (D-73). The
// look is checked in the browser (D-88).
import { assert, inAct, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { createCharacter, send } from "../../dist/browser/sim/game.js";
import { journeyShown } from "../../dist/browser/sim/outing.js";
import { WorldGoods } from "../../dist/browser/view/world-area.js";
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
function journey(fields) {
  const program = tripProgram(
    { take: [{ item: "stick", count: 2 }] },
    always({ kind: "wander" }),
  );
  const state = setOff(atCamp(program, { stick: 2 }));
  return journeyShown(withJourney(state, fields));
}

/** A map run of the forest with the fields of the case. */
function mapRunOf(fields) {
  const state = send(
    createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state,
    { mapId: "forest", characterId: 1 },
    REAL_MS,
  ).state;
  return { ...state, run: { ...state.run, ...fields } };
}

/** Draws the goods of the world of `state` and returns the container. */
async function draw(document, state) {
  const container = document.createElement("div");
  document.body.append(container);
  await inAct(() =>
    createRoot(container).render(
      createElement(WorldGoods, {
        state,
        hovered: null,
        onHover: () => undefined,
        onTap: () => undefined,
        packHidden: false,
        mapHidden: true,
        phone: false,
        covered: false,
        mapCard: { current: null },
      }),
    ),
  );
  return container;
}

/** The lines of the practice the goods show, with the role of each one as its class names it. */
function practiceLines(container) {
  return [...container.querySelectorAll(".world-pack p.run-practice")].map(
    (each) => ({
      text: each.textContent,
      threshold: each.classList.contains("threshold"),
    }),
  );
}

const THRESHOLD = "Wprawa dopiero dalej niż 18 kafelków od obozu.";
const PAID = "Wprawa w tej podróży: Eksploracja +3";

test("a journey with a threshold of 18 and no practice yet says the threshold in the secondary role", async () => {
  // decision: D-201 "The screen of a journey says, until an action has counted, from what distance from the camp practice counts, saying nothing of it where that distance is 0, and from then on lists, as „Wprawa w tej podróży: {umiejętność} +{n} · …”, only the practice the return pays (D-1530)."
  await withPage(async ({ document }) => {
    const container = await draw(
      document,
      journey({ practiceFrom: 18, farthestBefore: 0, practice: {} }),
    );
    assert.deepEqual(practiceLines(container), [
      { text: THRESHOLD, threshold: true },
    ]);
  });
});

test("a journey with a threshold of 0 and no practice shows no line of the practice", async () => {
  // decision: D-201 "The screen of a journey says, until an action has counted, from what distance from the camp practice counts, saying nothing of it where that distance is 0, and from then on lists, as „Wprawa w tej podróży: {umiejętność} +{n} · …”, only the practice the return pays (D-1530)."
  await withPage(async ({ document }) => {
    const container = await draw(
      document,
      journey({ practiceFrom: 0, farthestBefore: 0, practice: {} }),
    );
    assert.deepEqual(practiceLines(container), []);
  });
});

test("a journey holding practice names it in the role text, in place of the threshold", async () => {
  // decision: D-201 "The screen of a journey says, until an action has counted, from what distance from the camp practice counts, saying nothing of it where that distance is 0, and from then on lists, as „Wprawa w tej podróży: {umiejętność} +{n} · …”, only the practice the return pays (D-1530)."
  await withPage(async ({ document }) => {
    const container = await draw(
      document,
      journey({
        practiceFrom: 18,
        farthest: 20,
        farthestBefore: 0,
        practice: { exploration: 3 },
      }),
    );
    assert.deepEqual(practiceLines(container), [
      { text: PAID, threshold: false },
    ]);
  });
});

test("the line of the practice stays after a return and after a death, and the threshold stays after a return", async () => {
  await withPage(async ({ document }) => {
    const returned = await draw(
      document,
      journey({
        practiceFrom: 18,
        farthest: 20,
        completion: { minute: 213 },
        deposited: [],
        practice: { exploration: 3 },
      }),
    );
    assert.deepEqual(practiceLines(returned), [
      { text: PAID, threshold: false },
    ]);
    returned.remove();
    const died = await draw(
      document,
      journey({
        practiceFrom: 18,
        farthest: 20,
        death: { minute: 213, cause: "cold" },
        practice: { exploration: 3 },
      }),
    );
    assert.deepEqual(practiceLines(died), [{ text: PAID, threshold: false }]);
    died.remove();
    const dead = await draw(
      document,
      journey({
        practiceFrom: 18,
        farthest: 20,
        completion: { minute: 213 },
        deposited: [],
        practice: {},
      }),
    );
    assert.deepEqual(practiceLines(dead), [
      { text: THRESHOLD, threshold: true },
    ]);
  });
});

test("a map run shows its practice as before, with „w tym przejściu” and no threshold", async () => {
  await withPage(async ({ document }) => {
    const container = await draw(
      document,
      mapRunOf({ practice: { exploration: 3 } }),
    );
    assert.deepEqual(practiceLines(container), [
      { text: "Wprawa w tym przejściu: Eksploracja +3", threshold: false },
    ]);
  });
});
