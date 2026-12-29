// What the temperature cell of the body row says while worn clothing enchanted with „ciepło” warms
// (D-58, D-337, D-509, D-450): the note „ciepłe ubranie {n} min” under temperature, the frame in
// `warming` and the sentence of the explanation. The cases read `bodyRowCells` and `bodyExplanation`,
// and one draws the row in React on jsdom (D-264). Las is at −1 °C and cools the body, Las — głębiej
// at −6 °C; a copy of Las at 37 °C does not cool it. The warmth lasts 60 minutes of the map run.
import { assert, inAct, press, withPage } from "./page-document.mjs";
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

const DEEP = MAPS.forestDeep;
// Ambient 37 °C: the map does not cool the body below the threshold of chill.
const WARM = { ...MAPS.forest, ambientTemperature: 37 };

/** A garment of the fibre tunic, with or without „ciepło” of 60 minutes, `wear` of its 480 minutes gone. */
const tunic = (wear = 0, warm = true) => ({
  kind: "fiberTunic",
  numbers: { insulation: 20, minutes: 480 },
  wear,
  ...(warm ? { enchantment: { kind: "warmth", value: 60 } } : {}),
});

/**
 * A map run of „Ala” on Las, at game minute `minute`, wearing `piece` on the torso, her body at
 * 36,5 °C and `fields` replaced.
 */
function runOf({ piece = tunic(), minute = 0, fields = {} } = {}) {
  const { run } = send(
    createCharacter(withEdgeSolved(newGame()), "Ala").state,
    { mapId: "forest", characterId: 1 },
    1760000000000,
  ).state;
  return {
    ...run,
    minute,
    body: { temperature: 36.5, satiety: 80, health: 100 },
    character: {
      ...run.character,
      gear: { ...run.character.gear, torso: piece.kind },
      gearPieces: { ...run.character.gearPieces, torso: piece },
    },
    ...fields,
  };
}

/** The note's words and the frame of the temperature cell, the first cell of the row. */
function temperatureOf(run, map = DEEP) {
  const [cell] = bodyRowCells(run, map);
  return { note: cell.note.text, frame: cell.frame };
}

const OTULINA = { kind: "timed", minutesLeft: 30 };

// Catches a note that counts from another minute or lasts past the end of the warmth, and one that
// forgets that the piece breaks first.
test("the note under temperature counts the minutes of warmth left and goes with them", () => {
  // decision: D-337 "After the notes of Otulina and before „bez ognia {n} min” the note under temperature reads „ciepłe ubranie {n} min” while worn enchanted clothing warms the body (D-58), {n} being the minutes left to the end of its warmth or to the break of the piece, whichever comes first, and of two such pieces those of the one that warms longer."
  assert.equal(temperatureOf(runOf()).note, "ciepłe ubranie 60 min");
  assert.equal(
    temperatureOf(runOf({ minute: 1 })).note,
    "ciepłe ubranie 59 min",
  );
  assert.equal(
    temperatureOf(runOf({ minute: 59 })).note,
    "ciepłe ubranie 1 min",
  );
  assert.match(
    temperatureOf(runOf({ minute: 60 })).note,
    /^bez ognia \d+ min$/,
  );
  // 440 of the 480 minutes of the tunic are worn away, so it breaks in 40.
  assert.equal(
    temperatureOf(runOf({ piece: tunic(440) })).note,
    "ciepłe ubranie 40 min",
  );
});

// Catches the frame of the clothing staying bluish while it warms, also at 37,0 °C, and staying
// amber once the warmth has ended.
test("the frame of the temperature cell warms while the clothing warms, and cools after", () => {
  // decision: D-509 "The frame of the button of the temperature cell says what acts on the character: amber while something burns on the character's tile, Otulina lasts or worn enchanted clothing warms the body (D-58), also at 37.0 °C"
  // decision: D-509 "The amber under such clothing is the role `warming-frame` too."
  const full = { body: { temperature: 37, satiety: 80, health: 100 } };
  assert.equal(temperatureOf(runOf({ fields: full })).frame, "warming");
  assert.equal(temperatureOf(runOf({ minute: 59 })).frame, "warming");
  assert.equal(temperatureOf(runOf({ minute: 60 })).frame, "cooling");
});

// Catches the note of clothing put before „marznie”, „przy ogniu”, „nie stygnie” or the note of
// Otulina.
test("the other notes of temperature stand before the note of clothing", () => {
  // decision: D-337 "After the notes of Otulina and before „bez ognia {n} min” the note under temperature reads „ciepłe ubranie {n} min” while worn enchanted clothing warms the body (D-58)"
  const chilled = { body: { temperature: 34.5, satiety: 80, health: 100 } };
  assert.equal(temperatureOf(runOf({ fields: chilled })).note, "marznie");
  const base = runOf();
  const campfires = [{ at: base.character.at, minutesLeft: 40 }];
  assert.equal(
    temperatureOf(runOf({ fields: { campfires } })).note,
    "przy ogniu",
  );
  assert.equal(temperatureOf(runOf(), WARM).note, "nie stygnie");
  assert.equal(
    temperatureOf(runOf({ fields: { wrap: OTULINA } })).note,
    "otulina 30 min",
  );
  assert.equal(
    temperatureOf(
      runOf({ fields: { wrap: { kind: "lasting", blowsLeft: 3 } } }),
    ).note,
    "otulina, 3 ciosów",
  );
});

// Catches the note and the frame of clothing on a map that silences the powers in things.
test("on a map that suppresses enchanting the clothing gives no note and no amber", () => {
  const run = runOf({ fields: { mapId: "deadZone" } });
  const shown = temperatureOf(run);
  assert.match(shown.note, /^bez ognia \d+ min$/);
  assert.equal(shown.frame, "cooling");
  assert.doesNotMatch(
    bodyExplanation("temperature", DEEP, run.character, run),
    /Ciepłe ubranie/,
  );
});

// Catches the sentence missing, with other minutes than the note, before the sentence of the
// campfire, written under Otulina or on a map that does not cool the body.
test("the explanation of temperature tells the warmth of the clothing after the campfire", () => {
  // decision: D-450 "While worn enchanted clothing warms the body (D-58), the explanation of temperature says after its sentence of the campfire by how much a minute and for how many minutes more, as „Ciepłe ubranie ogrzewa ciało o 0,1 °C na minutę, jeszcze przez {n} min.”, {n} being that of the note under temperature (D-337)."
  // decision: D-450 "It says nothing of that warmth under Otulina, to which it is not added, nor on a map that does not cool the body."
  const explain = (run, map = DEEP) =>
    bodyExplanation("temperature", map, run.character, run);
  const sentence =
    /ognisko podnosi ją .* °C\. Ciepłe ubranie ogrzewa ciało o 0,1 °C na minutę, jeszcze przez 40 min\.$/;
  assert.match(explain(runOf({ piece: tunic(440) })), sentence);
  assert.doesNotMatch(explain(runOf({ minute: 60 })), /Ciepłe ubranie/);
  assert.doesNotMatch(
    explain(runOf({ piece: tunic(0, false) })),
    /Ciepłe ubranie/,
  );
  assert.doesNotMatch(
    explain(runOf({ fields: { wrap: OTULINA } })),
    /Ciepłe ubranie/,
  );
  assert.doesNotMatch(explain(runOf(), WARM), /Ciepłe ubranie/);
});

// Catches the sentence of the meal put before that of the clothing, or one that drops the other.
test("the warmth of the clothing is told before the warm meal, which ends the explanation", () => {
  // decision: D-450 "While worn enchanted clothing warms the body (D-58), the explanation of temperature says after its sentence of the campfire by how much a minute and for how many minutes more"
  // decision: D-450 "While a warm meal lasts (D-58) on a map that cools the body and slows that cooling, the explanation of temperature ends with „Po ciepłym posiłku ciało jeszcze przez {n} min stygnie o 50 % wolniej.”"
  const run = runOf({ fields: { warmMeal: { minutesLeft: 37 } } });
  assert.match(
    bodyExplanation("temperature", DEEP, run.character, run),
    /ognisko podnosi ją .* °C\. Ciepłe ubranie ogrzewa ciało o 0,1 °C na minutę, jeszcze przez 60 min\. Po ciepłym posiłku ciało jeszcze przez 37 min stygnie o 50 % wolniej\.$/,
  );
});

// Catches the row not giving the explanation the map run it needs.
test("the explanation a click on the temperature cell opens tells the warmth of the clothing", async () => {
  // decision: D-450 "While worn enchanted clothing warms the body (D-58), the explanation of temperature says after its sentence of the campfire by how much a minute and for how many minutes more"
  await withPage(async ({ document }) => {
    const container = document.createElement("div");
    document.body.append(container);
    const root = createRoot(container);
    await inAct(() =>
      root.render(
        createElement(BodyRowCells, {
          run: runOf({ minute: 1 }),
          events: [],
          pace: 1,
          standing: "going",
        }),
      ),
    );
    await press(container.querySelector(".body-cell-pair > *"));
    assert.match(
      container.querySelector(".body-explanation").textContent,
      /Ciepłe ubranie ogrzewa ciało o 0,1 °C na minutę, jeszcze przez 59 min\.$/,
    );
  });
});
