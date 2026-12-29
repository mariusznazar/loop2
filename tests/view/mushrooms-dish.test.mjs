// What the screens say of the third dish, „grzyby z jagodami” (D-1023, D-1027, D-450, D-416): the second line
// under nature energy while the dish works, „grzyby {n} min”, its explanation, and its facts on the screen
// Wiedza. The dish returns nature energy twice as fast, so its line stands only for a character who has
// nature energy: a mage, never a craftsman. The row is drawn from the body row's cells and explanations
// on the data of the game; the expected words are written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import { createCharacter, newGame, send } from "../../dist/browser/sim/game.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  bodyExplanation,
  bodyRowCells,
} from "../../dist/browser/view/body-row.js";
import { dishWords } from "../../dist/browser/view/camp-lines.js";
import {
  itemBaseValues,
  itemOrigins,
} from "../../dist/browser/view/knowledge-facts.js";
import { withEdgeSolved } from "../sim/understanding-fixture.mjs";

const EDGE = MAPS.forestEdge;
const MUSHROOMS = { item: "mushroomsWithBerries", minutesLeft: 180 };

/**
 * A map run of „Ala” on Skraj lasu at game minute zero, her body at 36,5 °C and 80 % satiety, with the
 * `dish` given and `hasNatureEnergy` as the archetype sets it.
 */
function runOf({ dish = null, hasNatureEnergy = true } = {}) {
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
    hasNatureEnergy,
  };
}

/** The cell of the body row that holds the value `id`. */
const cellOf = (run, id) =>
  bodyRowCells(run, EDGE).find((cell) => cell.id === id);

// Catches the line missing under nature energy while the dish works, the line under another value, and a
// line that gives the minutes or the word of the dish wrong: the note of the dish, „grzyby”, and its minutes.
test("the mage's nature energy shows „grzyby 180 min” while the dish works, under no other value", () => {
  // decision: D-1027 "„Grzyby z jagodami” stands under nature energy in the same way, as „grzyby {n} min”"
  // decision: D-1023 "„Grzyby z jagodami” is cooked of 2 mushrooms and 1 berry, gives 45 satiety and is eaten in 5 game minutes, and for 180 game minutes nature energy comes back twice as fast (D-377)"
  const mage = runOf({ dish: MUSHROOMS });
  assert.equal(cellOf(mage, "natureEnergy").dish, "grzyby\u00a0180\u00a0min");
  assert.equal(cellOf(mage, "satiety").dish, null);
  assert.equal(cellOf(mage, "temperature").dish, null);
  assert.equal(cellOf(mage, "health").dish, null);
  assert.equal(dishWords(MUSHROOMS), "grzyby\u00a0180\u00a0min");
});

// Catches a line under nature energy for a character who has none, which a craftsman must not see.
test("a character without nature energy sees no line for the dish", () => {
  // decision: D-1027 "A character with no nature energy has no such line."
  const craftsman = runOf({ dish: MUSHROOMS, hasNatureEnergy: false });
  assert.equal(
    bodyRowCells(craftsman, EDGE).some((cell) => cell.id === "natureEnergy"),
    false,
  );
  for (const cell of bodyRowCells(craftsman, EDGE))
    assert.equal(cell.dish, null);
});

// Catches an explanation of nature energy that does not name the dish, its minutes left or its doubled
// return, and one that names the dish where none works.
test("the explanation of nature energy names the dish, its minutes left and that it hastens the return by 100 %", () => {
  // decision: D-1027 "„Grzyby z jagodami” stands under nature energy in the same way, as „grzyby {n} min”, and the explanation of nature energy (D-450) names the dish, its minutes left and that nature energy comes back twice as fast."
  const text = bodyExplanation(
    "natureEnergy",
    EDGE,
    runOf().character,
    runOf({ dish: MUSHROOMS }),
  );
  assert.match(
    text,
    /Grzyby z jagodami działają jeszcze przez 180 min i przyspieszają ten powrót o 100 %\./,
  );
  assert.doesNotMatch(
    bodyExplanation("natureEnergy", EDGE, runOf().character, runOf()),
    /Grzyby/,
  );
});

// Catches a Wiedza card of the dish that leaves out either ingredient, its satiety, its minutes or the
// doubled return of nature energy.
test("the facts of the dish give both ingredients, its satiety, its minutes and that nature energy returns twice as fast", () => {
  // decision: D-1023 "„Grzyby z jagodami” is cooked of 2 mushrooms and 1 berry, gives 45 satiety and is eaten in 5 game minutes, and for 180 game minutes nature energy comes back twice as fast (D-377)"
  const origins = itemOrigins("mushroomsWithBerries").join("\n");
  assert.match(origins, /Ugotuj \(2 grzyby[^)]*1 jagoda\)/);
  const base = itemBaseValues("mushroomsWithBerries");
  assert.match(base, /\+45[\s\u00a0]%[\s\u00a0]sytości/);
  assert.match(base, /działa[\s\u00a0]180[\s\u00a0]min/);
  assert.match(
    base,
    /przyspiesza[\s\u00a0]powrót[\s\u00a0]energii[\s\u00a0]natury[\s\u00a0]o[\s\u00a0]100[\s\u00a0]%/,
  );
});
