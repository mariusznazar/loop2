// The body, the meal and the fight of a journey on its screen: the rows that stand for a map run, fed
// with the journey in its place, take the surroundings of the land of the character's tile.
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { journeyShown, shownRun } from "../../dist/browser/sim/outing.js";
import { encounterTurns } from "../../dist/browser/sim/run-readouts.js";
import { BodyRowCells } from "../../dist/browser/view/body-row-cells.js";
import { FedRow } from "../../dist/browser/view/fed-row.js";
import { followFight } from "../../dist/browser/view/fight-followed.js";
import { fightStrength } from "../../dist/browser/view/fight-strength.js";
import {
  always,
  atCamp,
  setOff,
  tripProgram,
  withJourney,
} from "../sim/journey-fixture.mjs";

// Seed 1: a tile of Pustkowie at −19 °C and one of Martwa strefa at 37 °C.
const SEED = 1;
const WASTELAND = { q: -9, r: -14 };
const DEAD_ZONE = { q: -14, r: -13 };

/** A journey of the mage „Ala” standing on the tile `at`, with the fields of `change` replaced. */
function journeyAt(at, change = {}) {
  const gone = setOff(atCamp(tripProgram({}, always({ kind: "explore" }))));
  const { character } = gone.journey;
  return withJourney(gone, {
    seed: SEED,
    world: { ...gone.journey.world, seed: SEED },
    character: { ...character, at },
    body: { temperature: 37, satiety: 90, health: 100 },
    ...change,
  });
}

/** Draws `component` with `props` in a root of its own and gives its element. */
async function draw(document, component, props) {
  const container = document.createElement("div");
  document.body.append(container);
  await inAct(() =>
    createRoot(container).render(createElement(component, props)),
  );
  return container;
}

const rowOf = (document, state) =>
  draw(document, BodyRowCells, {
    run: shownRun(journeyShown(state)),
    events: [],
    pace: 1,
    standing: "going",
  });

const temperatureCell = (row) =>
  row.querySelector('[data-tutorial="temperatureCell"]');

const noteOf = (cell) => cell.querySelector(".value-cell-note").textContent;

/** The explanation that a press on the cell named `name` opens. */
async function explanationOf(row, name) {
  const cell = [...row.querySelectorAll(".body-cells button")].find(
    (button) => button.querySelector(".value-cell-name").textContent === name,
  );
  await press(cell);
  return row.querySelector(".body-explanation").textContent;
}

// Catches the temperature of the place taken from somewhere else than the tile the character stands on.
test("the temperature cell of a journey speaks of the land of the character's tile", async () => {
  await withPage(async ({ document }) => {
    const cold = await rowOf(document, journeyAt(WASTELAND));
    // 39 degrees below 20 °C: 0.0004 × 39 + 0.00004 × 39² = 0.07644, so 2 degrees last 26 minutes.
    assert.equal(noteOf(temperatureCell(cold)), "bez ognia 26 min");
    assert.match(
      await explanationOf(cold, "Temperatura"),
      /Otoczenie −19 °C: temperatura spada tu o 0,076 °C na minutę/,
    );
    const hot = await rowOf(document, journeyAt(DEAD_ZONE));
    assert.equal(noteOf(temperatureCell(hot)), "nie stygnie");
    assert.match(
      await explanationOf(hot, "Temperatura"),
      /Otoczenie 37 °C: ciało tu nie stygnie\./,
    );
  });
});

// Catches the words of a map kept in a journey.
test("the explanation of satiety in a journey speaks of lands, not of maps", async () => {
  await withPage(async ({ document }) => {
    const row = await rowOf(document, journeyAt(WASTELAND));
    assert.match(
      await explanationOf(row, "Sytość"),
      /tak samo w każdej krainie\.$/,
    );
  });
});

// Catches the line or the sentence of a dish that strengthens an action left to the run of a map.
test("the stew works in a journey as on a map: its minutes stand under health and its explanation names „Uderz”", async () => {
  await withPage(async ({ document }) => {
    const dish = { item: "stew", minutesLeft: 140 };
    const row = await rowOf(document, journeyAt(WASTELAND, { dish }));
    const lines = [...row.querySelectorAll(".value-cell-dish")];
    assert.deepEqual(
      lines.map((line) => line.textContent),
      ["gulasz\u00a0140\u00a0min"],
    );
    assert.match(lines[0].closest("button").textContent, /^Zdrowie/);
    assert.match(
      await explanationOf(row, "Zdrowie"),
      /Gulasz działa jeszcze przez 140 min: „Uderz” zadaje 4 obrażenia więcej\.$/,
    );
  });
});

// Catches a row of those fed that reads the data of a map a journey does not have.
test("a journey has no row of those fed", async () => {
  await withPage(async ({ document }) => {
    const run = shownRun(journeyShown(journeyAt(WASTELAND)));
    const row = await draw(document, FedRow, { run });
    assert.equal(row.innerHTML, "");
  });
});

// Catches a fight of a journey that the screen does not follow, or that has no row of the creature.
test("a fight of a journey is followed turn by turn with the strength of both sides", () => {
  const fought = journeyAt(WASTELAND, {
    activeCombat: { creatureId: "fox", attackMinute: 0, resolveMinute: 5 },
  });
  const shown = journeyShown(fought);
  const followed = followFight(null, shown, []);
  assert.equal(followed.attackMinute, 0);
  assert.ok(followed.looks.length > 0, "the turns of the fight");
  const strength = fightStrength(shownRun(shown), encounterTurns(shown));
  assert.equal(strength.creatureId, "fox");
  assert.equal(strength.character.health, 100);
});
