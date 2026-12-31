// What the line of a character at the camp says (D-447): the action under way, why the work stands,
// or „W obozie” alone, as pure texts read from the character's entry in the camp.
import assert from "node:assert/strict";
import { test } from "node:test";
import { createCharacter, newGame } from "../../dist/browser/sim/game.js";
import { campLine, campStopText } from "../../dist/browser/view/camp-lines.js";
import { statusLine } from "../../dist/browser/view/character-status.js";

/** A game with Ala at the camp whose camp entry holds `entry`, with a camp program where asked. */
function atCamp(entry, { program = false } = {}) {
  const made = createCharacter(newGame(), "Ala").state;
  const camp = {
    ...made.camp,
    characters: { 1: { current: null, stop: null, ...entry } },
  };
  if (!program) return { ...made, camp };
  return {
    ...made,
    camp,
    programs: [
      ...made.programs,
      {
        id: 90,
        name: "Obóz",
        kind: "camp",
        program: { groups: [], trip: [] },
      },
    ],
    campPrograms: { 1: 90 },
  };
}

const under = (action) => ({ action, minutes: 5, minutesLeft: 3 });

// Catches a making named by its action or by the singular of the thing, and another action named by
// words other than those the program shows.
test("an action under way is named: the thing a making makes, any other action as the program shows it", () => {
  // decision: D-447 "What stands after „W obozie”, after a stop of its earning loop too, says what the character does there, as „W obozie · robi: suszone jagody”, or why its work stops (D-1004), as „W obozie · praca stoi: ognisko zgasło”, and „W obozie” stands alone where the character does neither."
  const lineOf = (action) => campLine(atCamp({ current: under(action) }), 1);
  assert.equal(
    lineOf({ kind: "craft", item: "driedBerry" }),
    "W obozie · robi: suszone jagody",
  );
  assert.equal(
    lineOf({ kind: "eat", item: "berry" }),
    "W obozie · robi: Zjedz — Jagoda",
  );
  assert.equal(
    lineOf({ kind: "lightCampfire" }),
    "W obozie · robi: Zapal — ognisko",
  );
});

// Catches a dressing named by the carcass it takes, or by the sentence of its rule, instead of the meat.
test("a dressing under way is named by the meat it makes", () => {
  for (const item of ["wolfCarcass", "bearCarcass"])
    assert.equal(
      campLine(atCamp({ current: under({ kind: "dress", item }) }), 1),
      "W obozie · robi: mięso",
    );
});

// Catches meat, which has no plural of one kind, named as several things while it is dried.
test("a making of meat is named in the singular", () => {
  assert.equal(
    campLine(
      atCamp({ current: under({ kind: "craft", item: "driedMeat" }) }),
      1,
    ),
    "W obozie · robi: suszone mięso",
  );
});

// Catches a reason worded wrong, a number of pieces to leave not shown or shown as „undefined”, and
// the two causes of a dead fire or the three of hunger read as one.
test("each reason of a stop has its own words", () => {
  // decision: D-1004 "A thing whose recipe takes nature energy, as the lantern does, is begun only by a character that has that energy, and its lack stops the work with a reason of its own, „brak energii natury”, until the energy has come back."
  const texts = [
    [{ kind: "hunger", cause: "noRule" }, "głód, program nie ma reguły Zjedz"],
    [{ kind: "hunger", cause: "noFood" }, "brak jedzenia"],
    [{ kind: "hunger", cause: "other" }, "głód"],
    [{ kind: "fire", noEnergy: false }, "ognisko zgasło"],
    [{ kind: "fire", noEnergy: true }, "ognisko zgasło, brak energii natury"],
    [{ kind: "energy" }, "brak energii natury"],
    [{ kind: "leave", item: "stick" }, "zostaw co najmniej 6: patyk"],
    [{ kind: "leave", item: "berry" }, "zostaw co najmniej: jagoda"],
    [{ kind: "full" }, "skrzynka pełna"],
    [{ kind: "missing", item: "berry" }, "brakuje: jagoda"],
  ];
  for (const [stop, text] of texts)
    assert.equal(campStopText(stop, { stick: 6 }), text);
});

// Catches a standing work read as „W obozie” alone and a hungry character with no camp program and
// nothing to eat told of a work it does not have.
test("a work that stands says why, and a character with no camp program and no food says hunger alone", () => {
  // decision: D-447 "What stands after „W obozie”, after a stop of its earning loop too, says what the character does there, as „W obozie · robi: suszone jagody”, or why its work stops (D-1004), as „W obozie · praca stoi: ognisko zgasło”, and „W obozie” stands alone where the character does neither."
  const hungry = { kind: "hunger", cause: "noFood" };
  assert.equal(
    campLine(atCamp({ stop: { kind: "fire", noEnergy: false } }), 1),
    "W obozie · praca stoi: ognisko zgasło",
  );
  assert.equal(campLine(atCamp({ stop: hungry }), 1), "W obozie · głód");
  assert.equal(
    campLine(atCamp({ stop: hungry }, { program: true }), 1),
    "W obozie · praca stoi: brak jedzenia",
  );
});

const soupAt140 = { item: "berrySoup", minutesLeft: 140 };

// Catches a working dish left off the line, its word or minutes read from the wrong place, and the
// dish set after „robi” or „praca stoi” where it belongs at its end.
test("a working dish ends the line with its word and its minutes, after the action or the stop", () => {
  // decision: D-1028 "While a dish works on the character at the camp (D-1023), the line of D-447 that says „W obozie” ends with the dish and its minutes, after what the character does or why its work stops, as „W obozie · robi: suszone jagody · zupa 140 min”, also where „W obozie” would stand alone."
  assert.equal(
    campLine(atCamp({ dish: soupAt140 }), 1),
    "W obozie · zupa\u00a0140\u00a0min",
  );
  assert.equal(
    campLine(
      atCamp({
        current: under({ kind: "craft", item: "driedBerry" }),
        dish: soupAt140,
      }),
      1,
    ),
    "W obozie · robi: suszone jagody · zupa\u00a0140\u00a0min",
  );
  assert.equal(
    campLine(
      atCamp({
        stop: { kind: "fire", noEnergy: false },
        dish: soupAt140,
      }),
      1,
    ),
    "W obozie · praca stoi: ognisko zgasło · zupa\u00a0140\u00a0min",
  );
  assert.equal(
    campLine(
      atCamp({ stop: { kind: "hunger", cause: "noFood" }, dish: soupAt140 }),
      1,
    ),
    "W obozie · głód · zupa\u00a0140\u00a0min",
  );
});

// Catches a cooking under way named by its item's raw id, or by the „robi” words of a craft, instead of
// the sentence its rule names, and the dish of a pot named by the wrong label.
test("a cooking under way is named as its rule names it, with the working dish after it", () => {
  // decision: D-1028 "While a dish works on the character at the camp (D-1023), the line of D-447 that says „W obozie” ends with the dish and its minutes, after what the character does or why its work stops, as „W obozie · robi: suszone jagody · zupa 140 min”, also where „W obozie” would stand alone."
  assert.equal(
    campLine(
      atCamp({
        current: under({ kind: "cookDish", item: "berrySoup" }),
        dish: soupAt140,
      }),
      1,
    ),
    "W obozie · robi: Ugotuj — Zupa jagodowa · zupa\u00a0140\u00a0min",
  );
  assert.equal(
    campLine(
      atCamp({
        current: under({ kind: "cookPot", item: "berrySoup" }),
        dish: soupAt140,
      }),
      1,
    ),
    "W obozie · robi: Ugotuj w garnku — Zupa jagodowa · zupa\u00a0140\u00a0min",
  );
});

// Catches a line of the card that reads the dish of a camp where none works, and a status line that
// does not follow the camp's line.
test("with no dish working the line reads as before, and the status line of the card follows the camp", () => {
  // decision: D-1028 "While a dish works on the character at the camp (D-1023), the line of D-447 that says „W obozie” ends with the dish and its minutes, after what the character does or why its work stops, as „W obozie · robi: suszone jagody · zupa 140 min”, also where „W obozie” would stand alone."
  assert.equal(campLine(atCamp({ dish: null }), 1), "W obozie");
  assert.equal(
    statusLine(atCamp({ dish: soupAt140 }), 1),
    "W obozie · zupa\u00a0140\u00a0min",
  );
});

// Catches words after „W obozie” where the character does neither, and a line of the screens that
// does not read the camp's entry.
test("a character that does neither, or holds no entry, reads „W obozie” alone on both screens' line", () => {
  // decision: D-447 "What stands after „W obozie”, after a stop of its earning loop too, says what the character does there, as „W obozie · robi: suszone jagody”, or why its work stops (D-1004), as „W obozie · praca stoi: ognisko zgasło”, and „W obozie” stands alone where the character does neither."
  assert.equal(statusLine(atCamp({}), 1), "W obozie");
  assert.equal(
    statusLine(createCharacter(newGame(), "Ala").state, 1),
    "W obozie",
  );
  assert.equal(
    statusLine(
      atCamp({ current: under({ kind: "craft", item: "driedBerry" }) }),
      1,
    ),
    "W obozie · robi: suszone jagody",
  );
});
