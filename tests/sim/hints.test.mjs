import assert from "node:assert/strict";
import { test } from "node:test";
import { ADD_RULE_REASON, HINTS } from "../../dist/browser/sim/data/hints.js";
import { markHintShown, restoreHints } from "../../dist/browser/sim/hints.js";
import { newGame } from "../../dist/browser/sim/game.js";

// The eight hints of the tutorial, written out as Choice C4 of the plan gives them (D-482). Hint 2 is
// the version after the hints come back: it stands on any map, so its sentence says the solving
// condition in words the header shows, and no advice.
const WORDS = {
  whoGoes:
    "Nie sterujesz postacią bezpośrednio. Piszesz jej program z reguł, wysyłasz ją na mapę i patrzysz, jak sobie radzi.",
  streak:
    "Passa liczy minuty bez utraty zdrowia od zimna i głodu, a zimno, głód i zmiana programu ją zerują. Mapa jest rozwiązana, gdy pełne są naraz wszystkie paski jej warunku w nagłówku.",
  noRule:
    "Postać czeka, bo jej program nie ma jeszcze żadnej reguły. Regułę dodaje przycisk „+ reguła” w programie.",
  discovery:
    "Przy każdym odkryciu gra staje, żebyś mógł dopisać regułę z tym, co postać poznała. Co leży na odkrytych polach, pokazuje zakładka „Teren”.",
  ruleOrder:
    "Postać bierze pierwszą od góry regułę, której warunek jest spełniony i którą może teraz wykonać; grupę reguł pomija, gdy nie jest spełniony warunek grupy.",
  chill:
    "Postać marznie i traci zdrowie. Grzeje ją na przykład ogień, a ognisko postać poznaje, gdy zbierze pierwszy patyk.",
  campfire:
    "Ognisko najpierw się wytwarza, potem zapala, a gdy się dopala — zasila. Każdy z tych kroków coś zużywa; co i ile, podaje panel reguły przy czynności.",
  copyChange:
    "Zmieniasz kopię programu tego przejścia. Program na liście zmieni się dopiero po „Zapisz w programie”.",
};

// The places and the moments the closed lists of data/hints.ts allow, and the place and moment each
// hint stands in (Settlements row 6 and To do 1).
const PLACE_OF = {
  whoGoes: "whoGoesProgram",
  streak: "runHeader",
  noRule: "nowRow",
  discovery: "programColumn",
  ruleOrder: "programColumn",
  chill: "bodyCells",
  campfire: "programColumn",
  copyChange: "programColumn",
};
const MOMENT_OF = {
  whoGoes: { kind: "mapCard" },
  streak: { kind: "mapRun" },
  noRule: { kind: "copyWithoutRule" },
  discovery: { kind: "discoveryBand" },
  ruleOrder: { kind: "twoRules" },
  chill: { kind: "chilled" },
  campfire: { kind: "discoveryNames", item: "campfire" },
  copyChange: { kind: "copyChanged" },
};
const PLACE_KINDS = [
  "whoGoesProgram",
  "runHeader",
  "nowRow",
  "bodyCells",
  "programColumn",
];
const MOMENT_KINDS = [
  "mapCard",
  "mapRun",
  "copyWithoutRule",
  "discoveryBand",
  "twoRules",
  "chilled",
  "copyChanged",
  "discoveryNames",
];

test("the eight hints hold the words of Choice C4, each under its identifier", () => {
  // decision: D-482 "A hint says what is on the screen and how the game works there — what warms, what the campfire uses up, which button does what — and not what the character is to do or what program rule to write."
  assert.deepEqual(Object.keys(HINTS).sort(), Object.keys(WORDS).sort());
  for (const id of Object.keys(WORDS)) {
    assert.equal(HINTS[id].text, WORDS[id], `the words of hint ${id}`);
  }
});

test("each hint stands in its place at its moment, and the closed kinds are all used", () => {
  for (const id of Object.keys(PLACE_OF)) {
    assert.deepEqual(HINTS[id].place, { kind: PLACE_OF[id] }, `place of ${id}`);
    assert.deepEqual(HINTS[id].moment, MOMENT_OF[id], `moment of ${id}`);
  }
  const usedPlaces = new Set(
    Object.values(HINTS).map((hint) => hint.place.kind),
  );
  const usedMoments = new Set(
    Object.values(HINTS).map((hint) => hint.moment.kind),
  );
  assert.deepEqual([...usedPlaces].sort(), [...PLACE_KINDS].sort());
  assert.deepEqual([...usedMoments].sort(), [...MOMENT_KINDS].sort());
});

test("hint 7 names the campfire and brings the three actions of the campfire back in a rule window", () => {
  assert.deepEqual(HINTS.campfire.secondPlace, {
    kind: "ruleWindow",
    actions: ["craftCampfire", "lightCampfire", "feedCampfire"],
  });
  for (const id of Object.keys(HINTS)) {
    if (id !== "campfire") {
      assert.equal(
        HINTS[id].secondPlace,
        undefined,
        `no second place of ${id}`,
      );
    }
  }
});

test("the two reasons of a disabled „Dodaj regułę z tym” are written out", () => {
  assert.equal(
    ADD_RULE_REASON.band,
    "Program nie ma grupy reguł — dodaj ją przyciskiem „+ dodaj grupę”.",
  );
  assert.equal(
    ADD_RULE_REASON.endWindow,
    "Program nie ma grupy reguł — zamknij okno i dodaj ją przyciskiem „+ dodaj grupę”.",
  );
});

test("marking a hint shown adds it once, after those already shown", () => {
  const first = markHintShown(newGame(), "whoGoes");
  assert.deepEqual(first.hints.shown, ["whoGoes"]);
  const second = markHintShown(first, "streak");
  assert.deepEqual(second.hints.shown, ["whoGoes", "streak"]);
  const again = markHintShown(second, "whoGoes");
  assert.deepEqual(again.hints.shown, ["whoGoes", "streak"]);
  assert.notEqual(again, second);
});

test("marking a hint shown leaves the state it was given as it was", () => {
  const before = newGame();
  const snapshot = structuredClone(before);
  const after = markHintShown(before, "chill");
  assert.deepEqual(before, snapshot);
  assert.notEqual(after, before);
  assert.deepEqual(after.hints.shown, ["chill"]);
});

test("restoring the hints empties the shown list, sets the restored mark, and changes nothing given", () => {
  const shown = markHintShown(newGame(), "discovery");
  const snapshot = structuredClone(shown);
  const restored = restoreHints(shown);
  assert.deepEqual(restored.hints, { shown: [], restored: true });
  assert.deepEqual(shown, snapshot);
  assert.notEqual(restored, shown);
});
