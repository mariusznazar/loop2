// What the body row and its explanations say of a working dish (D-1027, D-450, D-337, D-1023): the second
// line under the note of satiety while the soup works, „zupa {n} min”, and under the note of temperature
// while the brew works, „wywar {n} min”; the note above it keeps counting the slowed fall or cooling; the
// explanations name the dish, its minutes left and by how much it slows; and the brew's share of the
// cooling is the one the simulation takes, the cap of 70 % included. Skraj lasu is at 0 °C, 20 degrees below
// the 20 °C from which a map cools no body, so it cools by 0,024 °C a minute (D-387); the brew takes 25 % of
// it, the warm meal 50 %, and clothing as much as its insulation. The row is drawn in React on jsdom
// through tests/view/page-document.mjs (D-264); the layouts are checked in the browser (D-87, D-88).
import { assert, inAct, withPage } from "./page-document.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { createCharacter, newGame, send } from "../../dist/browser/sim/game.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { BodyRowCells } from "../../dist/browser/view/body-row-cells.js";
import {
  bodyExplanation,
  bodyRowCells,
} from "../../dist/browser/view/body-row.js";
import { withEdgeSolved } from "../sim/understanding-fixture.mjs";

const EDGE = MAPS.forestEdge;
const SOUP = { item: "berrySoup", minutesLeft: 140 };
const BREW = { item: "mossBrew", minutesLeft: 240 };
const STILL = { events: [], pace: 1, standing: "going" };

/** A tunic of the given insulation, worn on the torso, with no enchantment (D-58). */
const tunic = (insulation) => ({
  kind: "fiberTunic",
  numbers: { insulation, minutes: 480 },
  wear: 0,
});

/**
 * A map run of „Ala” on Skraj lasu at game minute zero, her body at 36,5 °C and 80 % satiety, the `dish`
 * given and the `fields` replaced; `piece` is worn on the torso when given.
 */
function runOf({ dish = null, piece = null, fields = {} } = {}) {
  const { run } = send(
    createCharacter(withEdgeSolved(newGame()), "Ala").state,
    { mapId: "forestEdge", characterId: 1 },
    1760000000000,
  ).state;
  return {
    ...run,
    minute: 0,
    body: { temperature: 36.5, satiety: 80, health: 100 },
    dish,
    character: {
      ...run.character,
      ...(piece === null
        ? {}
        : {
            gear: { ...run.character.gear, torso: piece.kind },
            gearPieces: { ...run.character.gearPieces, torso: piece },
          }),
    },
    ...fields,
  };
}

/** The cell of the row that holds the value `id`. */
const cellOf = (run, id, map = EDGE) =>
  bodyRowCells(run, map).find((cell) => cell.id === id);

// Catches the second line missing under satiety while the soup works, or under temperature while the
// brew works, and a line that lands under the other value.
test("the soup's line stands under satiety and the brew's under temperature, with the minutes left", () => {
  // decision: D-1027 "While a dish works in a map run (D-1023), a second line stands under the note of its value: „zupa {n} min” under satiety and „wywar {n} min” under temperature, {n} being the minutes it has left."
  const soup = runOf({ dish: SOUP });
  assert.equal(cellOf(soup, "satiety").dish, "zupa\u00a0140\u00a0min");
  assert.equal(cellOf(soup, "temperature").dish, null);
  assert.equal(cellOf(soup, "health").dish, null);

  const brew = runOf({ dish: BREW });
  assert.equal(cellOf(brew, "temperature").dish, "wywar\u00a0240\u00a0min");
  assert.equal(cellOf(brew, "satiety").dish, null);
});

// Catches a cell with no dish that still shows a line, and a dish that is not in its run.
test("no working dish, no second line under any cell", () => {
  // decision: D-1027 "While a dish works in a map run (D-1023), a second line stands under the note of its value"
  const run = runOf();
  for (const cell of bodyRowCells(run, EDGE)) assert.equal(cell.dish, null);
});

// Catches a note that counts the unslowed fall while the soup works: 50 % of satiety, which falls by 0,6 %
// a minute, lasts 20 / 0,6 = 33,3 minutes to starving, and 66,7 minutes with the soup slowing the fall by
// half.
test("the note of satiety keeps counting the slowed fall under the soup's line", () => {
  // decision: D-1027 "The note above it stays, counting the slower fall"
  const body = { temperature: 36.5, satiety: 50, health: 100 };
  const plain = cellOf(runOf({ fields: { body } }), "satiety").note.text;
  const slowed = cellOf(runOf({ dish: SOUP, fields: { body } }), "satiety");
  const minutesOf = (text) => Number(text.match(/(\d+) min$/)[1]);
  assert.ok([33, 34].includes(minutesOf(plain)), plain);
  assert.ok([66, 67].includes(minutesOf(slowed.note.text)), slowed.note.text);
  assert.equal(slowed.dish, "zupa\u00a0140\u00a0min");
});

// Catches the line drawn in the note's colour lost where the note stands in danger, the line taken
// as the note's danger, and the line shown where the cell has none.
test("the row draws the line under its note, in the note's colour even where the note is in danger", async () => {
  // decision: D-1027 "The note above it stays, counting the slower fall, and the second line keeps the look of a note also where the note stands in red."
  await withPage(async ({ document, window }) => {
    const style = document.createElement("style");
    style.textContent = gameStylesheetText();
    document.head.append(style);
    const container = document.createElement("div");
    document.body.append(container);
    const root = createRoot(container);
    const starving = runOf({
      dish: SOUP,
      fields: { body: { temperature: 36.5, satiety: 20, health: 100 } },
    });
    await inAct(() =>
      root.render(createElement(BodyRowCells, { run: starving, ...STILL })),
    );
    const satiety = container.querySelector(
      ".body-cells .body-cell-pair > *:nth-child(2)",
    );
    const note = satiety.querySelector(".value-cell-note");
    const line = satiety.querySelector(".value-cell-dish");
    assert.equal(note.textContent, "głoduje");
    assert.equal(line.textContent, "zupa\u00a0140\u00a0min");
    assert.equal(
      window.getComputedStyle(note).color,
      "var(--danger)",
      "the note stands in danger",
    );
    assert.equal(
      window.getComputedStyle(line).color,
      "var(--text-secondary)",
      "the line keeps the note's colour",
    );
    // The line comes after the note, inside the same button.
    assert.ok(
      note.compareDocumentPosition(line) &
        window.Node.DOCUMENT_POSITION_FOLLOWING,
    );
    const temperature = container.querySelector(
      ".body-cells .body-cell-pair > *:nth-child(1)",
    );
    assert.equal(temperature.querySelector(".value-cell-dish"), null);
    await inAct(() => root.unmount());
  });
});

// Catches an explanation of satiety that does not name the soup, its minutes left and its 50 %.
test("the explanation of satiety names the soup, its minutes left and that it slows hunger by 50 %", () => {
  // decision: D-450 "While a dish works (D-1023), the explanation of satiety for the soup and that of temperature for the brew name it, its minutes left and by how much it slows hunger or cooling."
  const text = bodyExplanation(
    "satiety",
    EDGE,
    runOf().character,
    runOf({ dish: SOUP }),
  );
  assert.match(text, /Zupa jagodowa działa jeszcze przez 140 min/);
  assert.match(text, /spowalnia[^.]*50 %/);
  assert.doesNotMatch(text, /Gorący wywar/);
  // Without the soup the explanation says nothing of it.
  assert.doesNotMatch(
    bodyExplanation("satiety", EDGE, runOf().character, runOf()),
    /Zupa/,
  );
});

// Catches the brew's share missing from the cooling the explanation names, the brew named on a map that
// does not cool the body, and the sentence of the brew put after the warm meal's.
test("the explanation of temperature takes the brew's 25 % off the cooling and names the brew", () => {
  // decision: D-450 "The explanation of temperature says nothing of the brew on a map that does not cool the body"
  // 0,0004 × 20 + 0,00004 × 20² = 0,024 °C a minute; the brew takes 25 % of it.
  const plain = bodyExplanation(
    "temperature",
    EDGE,
    runOf().character,
    runOf(),
  );
  assert.match(plain, /temperatura spada tu o 0,024 °C na minutę/);
  const brewed = bodyExplanation(
    "temperature",
    EDGE,
    runOf().character,
    runOf({ dish: BREW }),
  );
  assert.match(brewed, /temperatura spada tu o 0,018 °C na minutę/);
  assert.match(
    brewed,
    /Gorący wywar z mchu działa jeszcze przez 240 min: ciało stygnie o 25 % wolniej\./,
  );
  // On a map that does not cool the body the brew is not named.
  const warm = bodyExplanation(
    "temperature",
    { ...EDGE, ambientTemperature: 37 },
    runOf().character,
    runOf({ dish: BREW }),
  );
  assert.match(warm, /ciało tu nie stygnie/);
  assert.doesNotMatch(warm, /wywar/i);
});

// Catches the sentence of the brew put after the warm meal's, which must stay last.
test("the brew's sentence stands before the sentence of a warm meal", () => {
  // decision: D-450 "The explanation of temperature says nothing of the brew on a map that does not cool the body, or where the worn clothing and a warm meal take away the cap of D-58 without it, and what it says of the brew stands before the sentence of a warm meal, which stays last."
  const run = runOf({ dish: BREW, fields: { warmMeal: { minutesLeft: 60 } } });
  const text = bodyExplanation("temperature", EDGE, run.character, run);
  const brew = text.indexOf("Gorący wywar z mchu");
  const meal = text.indexOf("Po ciepłym posiłku");
  assert.ok(brew > 0 && meal > brew, text);
  assert.ok(text.endsWith("stygnie o 50 % wolniej."), text);
});

// Catches the cooling that the explanation takes the brew's share from where the cap of 70 % is reached
// without it, and the brew named there. A tunic of 20 and a warm meal of 50 reach the cap alone: 70 %
// of 0,024 °C leaves 0,0072 °C, the brew adds nothing.
test("the brew says nothing where the cap of 70 % is reached without it", () => {
  // decision: D-450 "The explanation of temperature says nothing of the brew on a map that does not cool the body, or where the worn clothing and a warm meal take away the cap of D-58 without it, and what it says of the brew stands before the sentence of a warm meal, which stays last."
  const run = runOf({
    dish: BREW,
    piece: tunic(20),
    fields: { warmMeal: { minutesLeft: 60 } },
  });
  const text = bodyExplanation("temperature", EDGE, run.character, run);
  assert.match(text, /temperatura spada tu o 0,0072 °C na minutę/);
  assert.doesNotMatch(text, /Gorący wywar/);
  assert.match(text, /Po ciepłym posiłku/);
});

// Catches the explanation that gives the cooling without the brew while the brew works, which the
// simulation counts (the binding of slice 13): with a tunic of 20 and no meal the brew adds its 25 %,
// 20 + 25 = 45 %, so 0,024 °C leaves 0,0132 °C.
test("the cooling the explanation gives counts the brew with the clothing worn", () => {
  // decision: D-58 "Worn clothing slows the cooling of the body: the insulation of each worn piece, a whole percent of the cooling it takes away, adds to that of the other worn pieces up to a cap in the body's data, and the body cools by that cooling times 100 less the sum, divided by 100."
  const run = runOf({ dish: BREW, piece: tunic(20) });
  const text = bodyExplanation("temperature", EDGE, run.character, run);
  assert.match(
    text,
    /temperatura spada tu o 0,0132 °C na minutę w tym, co postać ma na sobie/,
  );
});

// Catches the meal judged against the clothing and the brew together: with a tunic of 45 the meal and
// the brew each reach the cap of 70 % without the other, and the explanation would name neither. The
// meal slows the cooling the clothing alone leaves, so its sentence stands, and the brew adds nothing.
test("a warm meal keeps its sentence where it reaches the cap with the clothing and the brew works too", () => {
  // decision: D-450 "Where the worn clothing alone takes away the cap of D-58, so that the meal slows nothing, the explanation says nothing of the meal."
  const run = runOf({
    dish: BREW,
    piece: tunic(45),
    fields: { warmMeal: { minutesLeft: 60 } },
  });
  const text = bodyExplanation("temperature", EDGE, run.character, run);
  assert.match(text, /temperatura spada tu o 0,0072 °C na minutę/);
  assert.doesNotMatch(text, /Gorący wywar/);
  assert.ok(
    text.endsWith(
      "Po ciepłym posiłku ciało jeszcze przez 60 min stygnie o 50 % wolniej.",
    ),
    text,
  );
});
