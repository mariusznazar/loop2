// The body row under Otulina (D-337, D-509, D-39, spec D1 and D4): the note under temperature reads the
// Otulina that lasts, „otulina {n} min” or „otulina, {n} ciosów”, after „marznie”, „przy ogniu” and
// „nie stygnie” and before „bez ognia {n} min”; the frame of the temperature cell stands in
// `warming` while Otulina lasts, as it does while something burns on the character's tile, and
// changes only when Otulina starts, ends or breaks. The cases read the cells that `bodyRowCells`
// gives, as body-row.test.mjs reads them, on Las (ambient 25 °C, cools the body), on Las's deep
// neighbour of 7 °C, `MAPS.forestDeep`, and on a copy of Las at 37 °C that does not cool the body.
import assert from "node:assert/strict";
import { test } from "node:test";
import { createCharacter, newGame, send } from "../../dist/browser/sim/game.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { bodyRowCells } from "../../dist/browser/view/body-row.js";
import { withEdgeSolved } from "../sim/understanding-fixture.mjs";

const LAS = MAPS.forest;
// Ambient 7 °C: the body cools 0,002 × (37 − 7) = 0,06 °C a game minute, the map of the deep Las.
const DEEP = MAPS.forestDeep;
// Ambient 37 °C: the map does not cool the body below the threshold of chill.
const WARM = { ...LAS, ambientTemperature: 37 };

/** A map run of „Ala” on Las at game minute zero, her body and the fields given replaced. */
function runOf(body, fields = {}) {
  const state = send(
    createCharacter(withEdgeSolved(newGame()), "Ala").state,
    { mapId: "forest", characterId: 1 },
    1760000000000,
  ).state;
  return { ...state.run, body, natureEnergy: 100, ...fields };
}

/** The note and the frame of the temperature cell, the first cell of the row, for a run on `map`. */
function temperatureOf(run, map) {
  const [cell] = bodyRowCells(run, map);
  return { note: cell.note, frame: cell.frame };
}

const OTULINA_60 = { kind: "timed", minutesLeft: 60 };

// Catches the frame staying bluish (`cooling`) under Otulina on a map that cools the body, the frame
// that the bluish rule of D-509 gives while nothing burns: the frame must be `warming` as the note
// „otulina 60 min” says, the spell warming the character whatever the temperature.
test("under Otulina of 60 minutes away from fire on a map of 7 °C the note reads „otulina 60 min” and the frame warms", () => {
  // decision: D-509 "The frame of the button of the temperature cell says what acts on the character: amber while something burns on the character's tile, Otulina lasts or worn enchanted clothing warms the body (D-58), also at 37.0 °C, bluish while nothing warms the character and its map is colder than its body"
  // decision: D-337 "The note under temperature reads the first of these that holds"
  const run = runOf(
    { temperature: 36.5, satiety: 80, health: 100 },
    { wrap: OTULINA_60 },
  );
  assert.deepEqual(temperatureOf(run, DEEP), {
    note: { text: "otulina 60 min", danger: false },
    frame: "warming",
  });
});

// Catches the frame of Otulina lost at 37,0 °C, where the temperature cannot rise and the frame of a
// fire still reads warming; a rule that keeps amber under Otulina only below 37,0 °C (spec D1 rejects it).
test("under Otulina at 37,0 °C the frame still warms, on Las too", () => {
  // decision: D-509 "The frame of the button of the temperature cell says what acts on the character: amber while something burns on the character's tile, Otulina lasts or worn enchanted clothing warms the body (D-58), also at 37.0 °C, bluish while nothing warms the character and its map is colder than its body"
  const run = runOf(
    { temperature: 37, satiety: 80, health: 100 },
    { wrap: OTULINA_60 },
  );
  assert.deepEqual(temperatureOf(run, LAS), {
    note: { text: "otulina 60 min", danger: false },
    frame: "warming",
  });
});

// Catches the frame of a chilled character staying bluish under Otulina, and the note order: under
// 35 °C „marznie” stands in danger before the note of Otulina.
test("while chilled under Otulina the note reads „marznie” first and the frame warms", () => {
  // decision: D-337 "The note under temperature reads the first of these that holds"
  // decision: D-509 "The frame of the button of the temperature cell says what acts on the character: amber while something burns on the character's tile, Otulina lasts or worn enchanted clothing warms the body (D-58), also at 37.0 °C, bluish while nothing warms the character and its map is colder than its body"
  const run = runOf(
    { temperature: 34.5, satiety: 80, health: 100 },
    { wrap: OTULINA_60 },
  );
  assert.deepEqual(temperatureOf(run, DEEP), {
    note: { text: "marznie", danger: true },
    frame: "warming",
  });
});

// Catches the note of Otulina put before „przy ogniu” (the order of D4 gives the fire the first place
// among the warm ones), and a frame that does not warm while the fire and Otulina both act.
test("with a campfire on the character's tile under Otulina the note reads „przy ogniu” first and the frame warms", () => {
  // decision: D-337 "The note under temperature reads the first of these that holds"
  // decision: D-509 "The frame of the button of the temperature cell says what acts on the character: amber while something burns on the character's tile, Otulina lasts or worn enchanted clothing warms the body (D-58), also at 37.0 °C, bluish while nothing warms the character and its map is colder than its body"
  const base = runOf(
    { temperature: 36.5, satiety: 80, health: 100 },
    { wrap: OTULINA_60 },
  );
  const at = base.character.at;
  const run = { ...base, campfires: [{ at, minutesLeft: 40 }] };
  assert.deepEqual(temperatureOf(run, DEEP), {
    note: { text: "przy ogniu", danger: false },
    frame: "warming",
  });
});

// Catches the note of Otulina with „Druga skóra” showing minutes, or its blows missing, and the frame
// of that Otulina staying plain or bluish while its blows are left: the note counts the blows it bears
// before it breaks, and the frame warms as long as it lasts.
test("with „Druga skóra” and 3 blows left Otulina reads „otulina, 3 ciosów” and the frame warms", () => {
  // decision: D-337 "The note under temperature reads the first of these that holds"
  // decision: D-509 "The frame of the button of the temperature cell says what acts on the character: amber while something burns on the character's tile, Otulina lasts or worn enchanted clothing warms the body (D-58), also at 37.0 °C, bluish while nothing warms the character and its map is colder than its body"
  const run = runOf(
    { temperature: 36.5, satiety: 80, health: 100 },
    { wrap: { kind: "lasting", blowsLeft: 3 } },
  );
  assert.deepEqual(temperatureOf(run, DEEP), {
    note: { text: "otulina, 3 ciosów", danger: false },
    frame: "warming",
  });
});

// Catches the frame staying plain on a map that does not cool the body while Otulina lasts (spec D1
// makes it warm there too), and the note of Otulina put before „nie stygnie”, which D4 keeps first.
test("on a map that does not cool the body under Otulina the frame warms and the note reads „nie stygnie”", () => {
  // decision: D-509 "The frame of the button of the temperature cell says what acts on the character: amber while something burns on the character's tile, Otulina lasts or worn enchanted clothing warms the body (D-58), also at 37.0 °C, bluish while nothing warms the character and its map is colder than its body, and the plain frame on a map that does not cool it"
  // decision: D-337 "The note under temperature reads the first of these that holds"
  const run = runOf(
    { temperature: 36.5, satiety: 80, health: 100 },
    { wrap: OTULINA_60 },
  );
  assert.deepEqual(temperatureOf(run, WARM), {
    note: { text: "nie stygnie", danger: false },
    frame: "warming",
  });
});

// Catches a frame that keeps warming after Otulina has ended, and a note that keeps the Otulina's
// minutes: with no Otulina the note is „bez ognia {n} min”, where {n} counts the minutes until the body
// is chilled. On the deep Las the body falls 0,06 °C a minute from 36,0 °C, so it is 34,98 °C after 17
// minutes and 35,04 °C after 16, and 16 minutes are left.
test("with Otulina ended the note reads „bez ognia 16 min” and the frame cools", () => {
  // decision: D-509 "The frame of the button of the temperature cell says what acts on the character: amber while something burns on the character's tile, Otulina lasts or worn enchanted clothing warms the body (D-58), also at 37.0 °C, bluish while nothing warms the character and its map is colder than its body"
  // decision: D-337 "The note under temperature reads the first of these that holds"
  const run = runOf(
    { temperature: 36, satiety: 80, health: 100 },
    { wrap: null },
  );
  assert.deepEqual(temperatureOf(run, DEEP), {
    note: { text: "bez ognia 16 min", danger: false },
    frame: "cooling",
  });
});
