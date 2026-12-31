// The body row of a character whose archetype has no nature energy (D-178, D-337, D-509, D-450) in React,
// on jsdom through tests/view/page-document.mjs (D-264): outside a fight the row ends with health, its three cells each
// a button that opens its explanation, and no cell of nature energy stands in it. The layout of the three
// cells, one line on the computer and two lines on the phone, is read in the browser (D-87, D-88).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { declared } from "./stylesheet-rules.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import {
  createCharacter,
  newGame,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { emptyProgram } from "../../dist/browser/sim/programs.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { bodyRowCells } from "../../dist/browser/view/body-row.js";
import { BodyRowCells } from "../../dist/browser/view/body-row-cells.js";
import { withEdgeSolved } from "../sim/understanding-fixture.mjs";

const SENT = { mapId: "forest", characterId: 1 };

/** What the world area gives the row besides the run, at a reading with no blow: no events, 1×, going. */
const STILL = { events: [], pace: 1, standing: "going" };

/** A map run of the character „Ala” on Las, sent with a trip plan, as the body row cases draw it. */
function sent() {
  let state = createCharacter(withEdgeSolved(newGame()), "Ala").state;
  const plan = {
    take: [{ item: "stick", count: 5 }],
    bring: [{ item: "stick", count: 3 }],
  };
  state = setProgram(state, { ...emptyProgram(), tripPlan: plan }).state;
  return send(state, SENT, 1760000000000).state;
}

/** The same map run with the character's archetype's nature energy taken away or given back. */
const withNatureEnergy = (state, hasNatureEnergy) => ({
  ...state,
  run: { ...state.run, hasNatureEnergy },
});

/** Draws the body row of the map run in `state` in a root of its own, under the game's stylesheets. */
async function draw(document, state) {
  const style = document.createElement("style");
  style.textContent = gameStylesheetText();
  document.head.append(style);
  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);
  await inAct(() =>
    root.render(createElement(BodyRowCells, { run: state.run, ...STILL })),
  );
  return container;
}

/** The name of each cell of the row, in the order it stands on the screen. */
const namesOf = (container) =>
  [...container.querySelectorAll(".body-cells .value-cell-name")].map(
    (name) => name.textContent,
  );

// Catches a row that still draws a cell of nature energy for a character whose archetype has none, or
// one that drops a cell of the three values that stay. D-178 says the cell stands only for a character
// whose archetype has nature energy; D-337 keeps temperature, satiety and health as cells of their own.
test("a character without nature energy has three cells and no cell of nature energy", async () => {
  // decision: D-178 "The cell stands only for a character whose archetype has nature energy, as the archetype's data say, and the body row of any other character ends without it"
  // decision: D-337 "The body row holds each of its values in a cell of its own"
  const run = withNatureEnergy(sent(), false).run;
  const cells = bodyRowCells(run, MAPS[run.mapId]);
  assert.deepEqual(
    cells.map((cell) => cell.id),
    ["temperature", "satiety", "health"],
  );
  assert.deepEqual(
    cells.map((cell) => cell.name),
    ["Temperatura", "Sytość", "Zdrowie"],
  );

  await withPage(async ({ document }) => {
    const container = await draw(document, withNatureEnergy(sent(), false));
    assert.deepEqual(namesOf(container), ["Temperatura", "Sytość", "Zdrowie"]);
    assert.equal(container.textContent.includes("Energia natury"), false);
  });
});

// Catches a cell of the three that is no longer a button or whose click opens nothing: the cells of
// temperature, satiety and health stay buttons that open the explanation of their value, and a click on
// health opens the explanation of health alone (D-450).
test("each of the three cells is a button that opens its explanation", async () => {
  // decision: D-509 "The cells of temperature, satiety, health and nature energy are buttons of the kind of a cell of the body row (D-44)"
  // decision: D-450 "The explanation of health says what lowers health and how fast"
  await withPage(async ({ document }) => {
    const container = await draw(document, withNatureEnergy(sent(), false));
    const buttons = [...container.querySelectorAll(".body-cells button")];
    assert.equal(buttons.length, 3);
    const health = buttons[2];
    assert.equal(health.getAttribute("aria-expanded"), "false");
    await press(health);
    assert.equal(health.getAttribute("aria-expanded"), "true");
    const explanation = container.querySelector(".body-explanation");
    assert.ok(explanation, "the explanation of health stands open");
    assert.ok(explanation.textContent.startsWith("Poza walką zdrowie"));
  });
});

// Catches a row for a mage that loses its nature energy cell, which D-178 keeps for every character whose
// archetype has nature energy, with its number at the right of its name.
test("a character with nature energy keeps its four cells, nature energy last", async () => {
  // decision: D-178 "The body row ends with „Energia natury {n}”, the mage's nature energy cut down to a whole number, from game minute zero"
  await withPage(async ({ document }) => {
    const container = await draw(document, withNatureEnergy(sent(), true));
    assert.deepEqual(namesOf(container), [
      "Temperatura",
      "Sytość",
      "Zdrowie",
      "Energia natury",
    ]);
  });
});

// Catches the first pair sharing the width as a whole, its inner gap counted as part of its two cells'
// share, so that health comes out half a gap wider than the two others. The pair starts from the gap it
// holds and takes two shares of what is left to health's one, so the three cells are equally wide.
test("the pair of two of the three cells starts from its inner gap, so the three share the width evenly", async () => {
  await withPage(async ({ document }) => {
    const container = await draw(document, withNatureEnergy(sent(), false));
    const [two, one] = container.querySelector(".body-cells").children;
    assert.equal(declared(two, "gap"), "var(--space-s)");
    assert.equal(declared(two, "flex"), "2 1 var(--space-s)");
    assert.match(declared(one, "flex") ?? "", /^1 1 0(px|%)?$/);
  });
});

/** The row of a craftsman in a fight with 90 health and 60 stamina at the turn shown. */
const FIGHT = { health: 90, stamina: 60 };

// Catches a cell of stamina standing elsewhere than after health, a bar that is not full at the maximum,
// an alarm on it, or a health cell that does not follow the turn the scene shows (D-1264).
test("in a fight the cell of stamina stands after health, with a bar full at its maximum", async () => {
  // decision: D-178 "In the minutes of a fight alone the body row of such a character holds the cell „Wytrzymałość” (D-1264)"
  // decision: D-1264 "The cell „Wytrzymałość” stands after health with its whole number and a bar full at the maximum, with no note and no alarm"
  const run = withNatureEnergy(sent(), false).run;
  const cells = bodyRowCells(run, MAPS[run.mapId], FIGHT);
  assert.deepEqual(
    cells.map((cell) => cell.id),
    ["temperature", "satiety", "health", "stamina"],
  );
  const [, , health, stamina] = cells;
  assert.equal(health.number, "90");
  assert.deepEqual(health.meter, { kind: "bar", share: 90 });
  assert.deepEqual(
    [stamina.name, stamina.number, stamina.meter, stamina.alarm, stamina.note],
    ["Wytrzymałość", "60", { kind: "bar", share: 60 }, false, null],
  );
  // A mage keeps its four cells: the row has no stamina for it, and its energy is that of the turn.
  const mage = bodyRowCells(withNatureEnergy(sent(), true).run, MAPS.forest, {
    health: 90,
    stamina: null,
    natureEnergy: 40,
  });
  const energy = mage.at(-1);
  assert.deepEqual(
    [energy.id, energy.number, energy.meter],
    ["natureEnergy", "40", { kind: "bar", share: 40 }],
  );
});

// Catches an explanation with other numbers than those the fight takes, one that stays after the fight
// has ended, and a focus that falls to the page when the cell leaves with the fight.
test("the cell of stamina opens its explanation and leaves with the fight, the focus going to health", async () => {
  // decision: D-1264 "A click on it opens its explanation, which says what an action costs and what comes back in a round, with the numbers of the game's data"
  await withPage(async ({ document }) => {
    const run = withNatureEnergy(sent(), false).run;
    const container = document.createElement("div");
    document.body.append(container);
    const root = createRoot(container);
    const show = (fight) =>
      inAct(() =>
        root.render(createElement(BodyRowCells, { run, fight, ...STILL })),
      );
    await show(FIGHT);
    const buttons = () => [...container.querySelectorAll(".body-cells button")];
    const stamina = buttons()[3];
    // decision: D-1264 "A click on it opens its explanation, which says what an action costs and what comes back in a round, with the numbers of the game's data, and it opens and closes as the explanations of D-450 do."
    await press(stamina);
    await press(stamina);
    assert.equal(container.querySelector(".body-explanation"), null);
    await press(buttons()[2]);
    await press(stamina);
    assert.equal(container.querySelectorAll(".body-explanation").length, 1);
    assert.equal(buttons()[2].getAttribute("aria-expanded"), "false");
    assert.equal(
      container.querySelector(".body-explanation").textContent,
      "W walce czynności zabierają wytrzymałość: „Uderz” i „Rzuć” po 40, „Odskocz” po 10, pozostałe nic. Na koniec rundy wraca 20, najwyżej do 100. Czynności, na którą nie starcza, postać nie wykonuje.",
    );
    await inAct(() => stamina.focus());
    await show(null);
    assert.equal(buttons().length, 3);
    assert.equal(container.querySelector(".body-explanation"), null);
    assert.equal(document.activeElement, buttons()[2]);
    await show(FIGHT);
    assert.equal(container.querySelector(".body-explanation"), null);
  });
});
