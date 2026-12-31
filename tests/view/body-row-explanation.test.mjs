// The explanation a click on a cell of the body row opens (D-450, D-337, D-407) in React, on jsdom
// through tests/view/page-document.mjs (D-264): the cells of temperature, satiety, health and nature
// energy are buttons; a click opens the explanation of its value right under the four cells and above
// what stands under the row, a second click closes it, a click on another of those cells switches to its
// explanation, and at most one stands open. The helpers below are
// copies of those at the head of tests/view/body-row-cells.test.mjs, save for the stand-in under the row,
// so that this file stands alone.
// The layouts and the look of the open cell are checked in the browser (D-87, D-88).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { test } from "node:test";
import { Fragment, createElement } from "react";
import { createRoot } from "react-dom/client";
import {
  createCharacter,
  newGame,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { BALANCE } from "../../dist/browser/sim/data/balance.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { emptyProgram } from "../../dist/browser/sim/programs.js";
import { BodyRowCells } from "../../dist/browser/view/body-row-cells.js";
import { bodyExplanation } from "../../dist/browser/view/body-row.js";
import { withEdgeSolved } from "../sim/understanding-fixture.mjs";

const SENT = { mapId: "forestEdge", characterId: 1 };

/** What the world area gives the row besides the run, at a reading with no blow: no events, 1×, going. */
const STILL = { events: [], pace: 1, standing: "going" };
/**
 * What the world area puts under the row: the backpack's card, which the row no longer draws (To do 9), and
 * which the area places after the row, as its sibling. Here a stand-in placed right after the row, so that the
 * cases read where an open explanation stands.
 */
const UNDER = createElement(
  "p",
  { className: "stand-in-under-row" },
  "stand-in",
);
const entry = (item, count) => ({ item, count });
const PLAN = { take: [entry("stick", 5)], bring: [entry("stick", 3)] };

/** A map run of the character „Ala” on Skraj lasu under the trip plan, a chest of ten sticks. */
function sent(tripPlan = PLAN) {
  let state = createCharacter(withEdgeSolved(newGame()), "Ala").state;
  state = {
    ...state,
    team: { ...state.team, chest: { pieces: { stick: 10 } } },
  };
  state = setProgram(state, { ...emptyProgram(), tripPlan }).state;
  return send(state, SENT, 1760000000000).state;
}

/** The same game with the given fields of its map run replaced. */
const withRun = (state, fields) => ({
  ...state,
  run: { ...state.run, ...fields },
});

/**
 * Draws the body row of the map run in `state` in a root of its own, under the game's stylesheets
 * (D-421); `show(state)` draws it anew.
 */
async function draw(document, state) {
  const style = document.createElement("style");
  style.textContent = gameStylesheetText();
  document.head.append(style);
  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);
  const show = (next) =>
    inAct(() =>
      root.render(
        createElement(
          Fragment,
          null,
          createElement(BodyRowCells, { run: next.run, ...STILL }),
          UNDER,
        ),
      ),
    );
  await show(state);
  return { container, show };
}

/** The four cells of the row, in their order on the screen. */
const cellsOf = (container) => [
  ...container.querySelectorAll(".body-cells .body-cell-pair > *"),
];

/** The explanation that stands open under the cells, or null where none does. */
const explanationOf = (container) =>
  container.querySelector(".body-explanation");

// The words of each explanation, written out from the game's data (balance.ts: satiety falls 0.6 % a
// minute, starvation under 30 % costs 0.35 health a minute, chill under 35 °C the same; nature energy
// returns 0.5 a minute from 60 % of satiety up to 100). The ambient temperature of Skraj lasu is 0 °C, so
// temperature falls 0.0004 × 20 + 0.00004 × 20² = 0.024 °C a minute, and a campfire warms 0.5 °C a minute up to
// the start, 37 °C.
const SATIETY_EXPLANATION =
  "Poniżej 30 % postać głoduje — traci 0,35 zdrowia na minutę, a passa się zeruje. Sytość spada o 0,6 % na minutę, tak samo na każdej mapie.";
const TEMPERATURE_EXPLANATION =
  "Poniżej 35 °C postać marznie — traci 0,35 zdrowia na minutę, a passa się zeruje. Otoczenie 0 °C: temperatura spada tu o 0,024 °C na minutę, a ognisko podnosi ją o 0,5 °C na minutę, najwyżej do 37 °C.";
const ENERGY_EXPLANATION =
  "Czary kosztują energię natury, a w walce także czynności: „Odskocz” po 5, „Uderz” i „Rzuć” po 4, pozostałe czynności nic. W walce energia nie wraca, a czaru ani czynności, na które jej nie starcza, postać nie wykonuje. Pusta energia nie odbiera zdrowia. Poza walką energia wraca o 0,5 na minutę, ale tylko przy sytości od 60 %, najwyżej do 100.";
// Ala bought no rank of „Szybkie gojenie”, so health comes back by the data's 0.05 a minute (D-387).
const HEALTH_EXPLANATION =
  "Poza walką zdrowie spada o 0,35 na minutę, gdy postać marznie, i o kolejne 0,35, gdy głoduje, a gdy ani nie marznie, ani nie głoduje, wraca o 0,05 na minutę. W walce spada od ciosów stworzeń. Przy zerze postać ginie.";

test("a click on the satiety cell opens its explanation under the four cells, and a second click closes it", async () => {
  // decision: D-450 "A click on the cell of temperature, satiety or nature energy (D-337) opens, right under the cells of the body row"
  // decision: D-311 "The world shows all its parts at once, from the top: the scene with the frame „Teraz / Potem” under it in one block (D-334, D-335), the body row as a card for each value (D-178), with its bar and the minutes its need lasts (D-337), the explanation of a value right under the cards while the player has one open (D-450), and under them the backpack"
  // Breaks: the cell is no button, or its click opens nothing, or the explanation does not stand between the cells and what follows the row.
  await withPage(async ({ document }) => {
    const { container } = await draw(document, sent());
    const satiety = cellsOf(container)[1];
    assert.equal(
      explanationOf(container),
      null,
      "precondition: nothing stands open at the first draw",
    );
    assert.equal(satiety.getAttribute("aria-expanded"), "false");

    await press(satiety);
    const open = explanationOf(container);
    assert.equal(open.textContent, SATIETY_EXPLANATION);
    assert.equal(
      open.previousElementSibling,
      container.querySelector(".body-cells"),
    );
    assert.equal(open.nextElementSibling, null, "it ends the row");
    assert.equal(
      open.parentElement.nextElementSibling,
      container.querySelector(".stand-in-under-row"),
    );
    assert.equal(satiety.getAttribute("aria-expanded"), "true");
    // The open cell names its explanation, which has an id of its own on the page.
    assert.ok(open.id !== "", "the explanation has an id");
    assert.equal(document.querySelectorAll(`[id="${open.id}"]`).length, 1);
    assert.equal(satiety.getAttribute("aria-controls"), open.id);

    await press(satiety);
    assert.equal(explanationOf(container), null);
    assert.equal(satiety.getAttribute("aria-expanded"), "false");
    assert.equal(satiety.hasAttribute("aria-controls"), false);
  });
});

// Catches an explanation laid over what stands under the row in place of moving it down: one taken out
// of the flow of the row by its rule — placed absolute or fixed, or floated — or a row that does not lay
// its parts one under another. What this case holds is the stylesheet's rule and the place in the
// document; it does not lay out the page, so what stands under the row moving down by the height of the
// explanation is measured in the browser (D-87, D-88).
test("an open explanation stands in the flow of the row, between the cells and what stands under it, so it moves that down", async () => {
  // decision: D-450 "A click on the cell of temperature, satiety or nature energy (D-337) opens, right under the cells of the body row and above the backpack, the explanation of its value — its threshold, what happens to the character below it and how fast the value changes, with the numbers of the game's data — and moves down what stands under it"
  // Breaks: the explanation given `position: absolute`, `fixed` or a float, so that it lies over what stands under the row.
  await withPage(async ({ document, window }) => {
    const { container } = await draw(document, sent());
    await press(cellsOf(container)[1]);
    const open = explanationOf(container);
    const row = container.querySelector(".body-row");
    assert.equal(open.parentElement, row);
    assert.deepEqual(
      [...row.children].map((part) => part.getAttribute("class")),
      ["body-cells", "body-explanation"],
    );
    assert.equal(
      row.nextElementSibling.getAttribute("class"),
      "stand-in-under-row",
    );
    const rowStyle = window.getComputedStyle(row);
    assert.deepEqual(
      [rowStyle.display, rowStyle.flexDirection],
      ["flex", "column"],
    );
    const style = window.getComputedStyle(open);
    assert.deepEqual(
      [style.display, style.position, style.float],
      ["block", "static", "none"],
    );
  });
});

// Breaks: the explanation says that nothing comes back in a fight where the data give a return.
test("where the data give nature energy a return in a round, the explanation names it", () => {
  // decision: D-1260 "The resources come back at the end of a round, after both turns, also in a round in which the creature loses its turn."
  const { regainPerRound } = BALANCE.natureEnergy;
  BALANCE.natureEnergy.regainPerRound = 3;
  try {
    assert.equal(
      bodyExplanation("natureEnergy", MAPS.forestEdge),
      ENERGY_EXPLANATION.replace(
        "W walce energia nie wraca",
        "W walce na koniec rundy wraca 3",
      ),
    );
  } finally {
    BALANCE.natureEnergy.regainPerRound = regainPerRound;
  }
});

test("a click on another cell switches the explanation, and at most one stands open", async () => {
  // decision: D-450 "A click on the cell of temperature, satiety or nature energy (D-337) opens, right under the cells of the body row"
  // decision: D-450 "A click on the cell of temperature, satiety or nature energy (D-337) opens, right under the cells of the body row and above the backpack, the explanation of its value — its threshold, what happens to the character below it and how fast the value changes, with the numbers of the game's data — and moves down what stands under it, and a click on the health cell opens the explanation of health in the same way; a second click on a cell closes its explanation, and a click on another of those cells switches to that cell's explanation"
  // Breaks: two explanations stand open at once, or the click on another cell leaves the first open.
  await withPage(async ({ document }) => {
    const { container } = await draw(document, sent());
    const [temperature, satiety, health, energy] = cellsOf(container);

    await press(temperature);
    assert.equal(explanationOf(container).textContent, TEMPERATURE_EXPLANATION);

    await press(energy);
    assert.equal(container.querySelectorAll(".body-explanation").length, 1);
    assert.equal(explanationOf(container).textContent, ENERGY_EXPLANATION);
    assert.equal(temperature.getAttribute("aria-expanded"), "false");
    assert.equal(satiety.getAttribute("aria-expanded"), "false");
    assert.equal(energy.getAttribute("aria-expanded"), "true");
    // Only the open cell names the explanation; the others name nothing that stands.
    assert.equal(
      energy.getAttribute("aria-controls"),
      explanationOf(container).id,
    );
    assert.equal(temperature.hasAttribute("aria-controls"), false);
    assert.equal(satiety.hasAttribute("aria-controls"), false);

    await press(health);
    assert.equal(container.querySelectorAll(".body-explanation").length, 1);
    assert.equal(explanationOf(container).textContent, HEALTH_EXPLANATION);
    assert.equal(energy.getAttribute("aria-expanded"), "false");
    assert.equal(health.getAttribute("aria-expanded"), "true");
  });
});

test("a click on the health cell opens the explanation of health under the four cells, and a second click closes it", async () => {
  // decision: D-450 "A click on the cell of temperature, satiety or nature energy (D-337) opens, right under the cells of the body row and above the backpack, the explanation of its value — its threshold, what happens to the character below it and how fast the value changes, with the numbers of the game's data — and moves down what stands under it, and a click on the health cell opens the explanation of health in the same way; a second click on a cell closes its explanation"
  // decision: D-337 "The cells of temperature, satiety and nature energy are buttons that open the explanation of their value, and so is the health cell, which also shows a creature's blow, as D-450 gives"
  // Breaks: the health cell is no button, or its click opens nothing, or the explanation does not stand between the cells and what follows the row.
  await withPage(async ({ document }) => {
    const { container } = await draw(document, sent());
    const health = cellsOf(container)[2];
    assert.equal(health.tagName, "BUTTON");
    assert.equal(health.getAttribute("aria-expanded"), "false");

    await press(health);
    const open = explanationOf(container);
    assert.equal(open.textContent, HEALTH_EXPLANATION);
    assert.equal(
      open.previousElementSibling,
      container.querySelector(".body-cells"),
    );
    assert.equal(open.nextElementSibling, null, "it ends the row");
    assert.equal(
      open.parentElement.nextElementSibling,
      container.querySelector(".stand-in-under-row"),
    );
    assert.equal(health.getAttribute("aria-expanded"), "true");
    assert.equal(health.getAttribute("aria-controls"), open.id);

    await press(health);
    assert.equal(explanationOf(container), null);
    assert.equal(health.getAttribute("aria-expanded"), "false");
    assert.equal(health.hasAttribute("aria-controls"), false);
  });
});

test("the explanation of health gives the regain with the ranks the character bought, and without them on a map that suppresses their skill", async () => {
  // decision: D-450 "The explanation of health says what lowers health and how fast, and how fast health comes back, with the numbers of the game's data, the rate at which it comes back being that of the map run's character (D-387)"
  // decision: D-120 "On a map whose data list a character skill as suppressed, a character in a map run there uses neither the actions of that skill nor its branches, though it has them"
  // Breaks: the rate read from every skill the character holds, so that a map that suppresses the tree of „Szybkie gojenie” promises a regain its body step does not give.
  // Two ranks of 0.05 over the data's 0.05 are 0.15 a minute. No map of the data suppresses that tree,
  // so the case lays the suppression on Skraj lasu for its length.
  await withPage(async ({ document }) => {
    const base = sent();
    const state = withRun(base, {
      character: {
        ...base.run.character,
        skills: { tending: { practice: 0, ranks: { quickHealing: 2 } } },
      },
    });
    const { container, show } = await draw(document, state);
    await press(cellsOf(container)[2]);
    assert.ok(
      explanationOf(container).textContent.includes("wraca o 0,15 na minutę"),
      explanationOf(container).textContent,
    );

    const held = MAPS.forestEdge.suppresses;
    MAPS.forestEdge.suppresses = ["tending"];
    try {
      await show({ ...state, run: { ...state.run } });
      assert.equal(explanationOf(container).textContent, HEALTH_EXPLANATION);
    } finally {
      MAPS.forestEdge.suppresses = held;
    }
  });
});

test("an open explanation stays open while the screen draws the game state anew", async () => {
  // decision: D-04 "For the blow marker of the health cell of the body row (D-450) the browser view also draws from the events the simulation returned, as it does for the scene, and which explanation of the body row stands open is the state of the own component of the screen of a map run (D-407)."
  // decision: D-407 "The game state lives in a store outside React and the state of the screen Przejście, which is the question „Zapisać, odrzucić, wrócić?” and the end-of-run window, in a module of its own outside React; memory several screens share is a memory of the page, given to the factories of the screens and read through `useSyncExternalStore`, and the state of one screen lives in the component of that screen."
  // Breaks: the open state kept outside the component, or reset by a new draw of the same run.
  await withPage(async ({ document }) => {
    const base = sent();
    const { container, show } = await draw(document, base);
    await press(cellsOf(container)[0]);

    await show(
      withRun(base, { body: { temperature: 36.2, satiety: 80, health: 90 } }),
    );
    assert.equal(explanationOf(container).textContent, TEMPERATURE_EXPLANATION);
    assert.equal(cellsOf(container)[0].getAttribute("aria-expanded"), "true");
  });
});

/** A piece of clothing written out, fresh: its kind and its insulation (as the clothing case writes it). */
const clothing = (kind, insulation) => ({
  kind,
  numbers: { insulation, minutes: 480 },
  wear: 0,
});

/** The same game with the character of its map run wearing the pieces of `worn`, by their slots. */
function wearing(state, worn) {
  const gear = { ...state.run.character.gear };
  const gearPieces = { ...state.run.character.gearPieces };
  for (const [slot, piece] of Object.entries(worn)) {
    gear[slot] = piece.kind;
    gearPieces[slot] = piece;
  }
  const character = { ...state.run.character, gear, gearPieces };
  return { ...state, run: { ...state.run, character } };
}

// On Skraj lasu a body with nothing on cools 0.024 °C a minute (0.0004 × 20 + 0.00004 × 20²); a warm meal takes 50 % of
// that cooling away, so 0.012 °C, and the clothing and the meal together take 70 % at most (D-58).
const CHILLED_PART =
  "Poniżej 35 °C postać marznie — traci 0,35 zdrowia na minutę, a passa się zeruje. Otoczenie 0 °C:";
const CAMPFIRE_PART =
  "a ognisko podnosi ją o 0,5 °C na minutę, najwyżej do 37 °C.";
const MEAL_SENTENCE = (minutes) =>
  `Po ciepłym posiłku ciało jeszcze przez ${minutes} min stygnie o 50 % wolniej.`;

// Catches the explanation writing the fall of temperature with all its decimals, or cutting a whole number
// or a fraction of one or two digits.
test("the explanation of temperature writes a fraction of degrees a minute with two significant digits", () => {
  // decision: D-1096 "The explanation of temperature on the screen of a map run (D-450) writes each number of degrees a minute with at most two significant digits of its fraction, as „0,026 °C na minutę” for 0.02604, and a number with fewer digits as it stands."
  // Worked out by hand: on Las at −1 °C the body is 21 degrees below the 20 °C from which a map cools,
  // so it cools by 0.0004 × 21 + 0.00004 × 21² = 0.02604 °C a minute, and the campfire warms by 0.5 °C.
  const text = bodyExplanation("temperature", MAPS.forest);
  assert.match(
    text,
    /temperatura spada tu o 0,026 °C na minutę, a ognisko podnosi ją o 0,5 °C na minutę/,
  );
  assert.doesNotMatch(text, /0,02604/);
});

test("a warm meal with 37 minutes left ends the explanation of temperature with its sentence, and its degrees a minute count the meal", async () => {
  // decision: D-450 "While a warm meal lasts (D-58) on a map that cools the body and slows that cooling, the explanation of temperature ends with „Po ciepłym posiłku ciało jeszcze przez {n} min stygnie o 50 % wolniej.”, {n} being the minutes left, and the fall of temperature it gives counts the meal."
  // decision: D-58 "Food that a character with „Ciepły posiłek” finishes eating on a tile whose campfire burns at that moment slows the cooling of its body by 50 % for 60 game minutes"
  // Breaks: the sentence absent, its minutes not those left, or the fall of 0,024 that does not count the meal.
  await withPage(async ({ document }) => {
    const base = sent();
    const { container } = await draw(
      document,
      withRun(base, { warmMeal: { minutesLeft: 37 } }),
    );
    await press(cellsOf(container)[0]);
    assert.equal(
      explanationOf(container).textContent,
      `${CHILLED_PART} temperatura spada tu o 0,012 °C na minutę, ${CAMPFIRE_PART} ${MEAL_SENTENCE(37)}`,
    );
  });
});

test("a warm meal that clothing leaves a part of gives the cooling at the cap of 70 % and keeps its sentence", async () => {
  // decision: D-58 "Food that a character with „Ciepły posiłek” finishes eating on a tile whose campfire burns at that moment slows the cooling of its body by 50 % for 60 game minutes, wherever it goes, and those 50 percent add to the insulation of the worn clothing under the same cap."
  // decision: D-450 "While a warm meal lasts (D-58) on a map that cools the body and slows that cooling, the explanation of temperature ends with „Po ciepłym posiłku ciało jeszcze przez {n} min stygnie o 50 % wolniej.”, {n} being the minutes left, and the fall of temperature it gives counts the meal."
  // Breaks: the cap not held, so that the fall is that of 40 + 50 percent, or the sentence left out though the meal slows.
  // 40 + 50 = 90 is held at 70: 0.024 × 30 / 100 = 0.0072.
  await withPage(async ({ document }) => {
    const base = withRun(sent(), { warmMeal: { minutesLeft: 37 } });
    const state = wearing(base, { torso: clothing("furTunic", 40) });
    const { container } = await draw(document, state);
    await press(cellsOf(container)[0]);
    assert.equal(
      explanationOf(container).textContent,
      `${CHILLED_PART} temperatura spada tu o 0,0072 °C na minutę w tym, co postać ma na sobie, ${CAMPFIRE_PART} ${MEAL_SENTENCE(37)}`,
    );
  });
});

test("with clothing that takes the whole cap of 70 % away, the explanation says nothing of the warm meal", async () => {
  // decision: D-450 "Where the worn clothing alone takes away the cap of D-58, so that the meal slows nothing, the explanation says nothing of the meal."
  // Breaks: a sentence that promises a slower cooling the meal does not give, at the cap or beyond it.
  await withPage(async ({ document }) => {
    const base = withRun(sent(), { warmMeal: { minutesLeft: 37 } });
    for (const [head, torso] of [
      [40, 40],
      [30, 40],
    ]) {
      const state = wearing(base, {
        head: clothing("fiberCap", head),
        torso: clothing("furTunic", torso),
      });
      const { container } = await draw(document, state);
      await press(cellsOf(container)[0]);
      assert.equal(
        explanationOf(container).textContent,
        `${CHILLED_PART} temperatura spada tu o 0,0072 °C na minutę w tym, co postać ma na sobie, ${CAMPFIRE_PART}`,
        `${head} and ${torso} percent`,
      );
    }
  });
});

test("on a map that does not cool the body, a warm meal leaves its sentence out, and the words say the body does not cool", async () => {
  // decision: D-450 "While a warm meal lasts (D-58) on a map that cools the body and slows that cooling, the explanation of temperature ends with „Po ciepłym posiłku ciało jeszcze przez {n} min stygnie o 50 % wolniej.”, {n} being the minutes left, and the fall of temperature it gives counts the meal."
  // Breaks: the sentence stands on a map whose ambient temperature is that of the body.
  await withPage(async ({ document }) => {
    const held = MAPS.forestEdge.ambientTemperature;
    MAPS.forestEdge.ambientTemperature = 37;
    try {
      const { container } = await draw(
        document,
        withRun(sent(), { warmMeal: { minutesLeft: 37 } }),
      );
      await press(cellsOf(container)[0]);
      assert.equal(
        explanationOf(container).textContent,
        `${CHILLED_PART.replace("Otoczenie 0 °C", "Otoczenie 37 °C")} ciało tu nie stygnie.`,
      );
    } finally {
      MAPS.forestEdge.ambientTemperature = held;
    }
  });
});
