// What the screens tell of the breastplate that the tests of the words of pieces and of the facts of
// Wiedza do not hold: the explanation of temperature (D-450) counting its share of the cooling, on
// jsdom through tests/view/page-document.mjs (D-264). Every expected number is worked out by hand: on
// Skraj lasu, at 0 °C, a body with nothing on cools by 0.0004 × 20 + 0.00004 × 20² = 0.024 °C a minute, the breastplate
// takes 10 percent of that away, and the breastplate with a cap of 9 percent takes 19.
import { assert, inAct, press, withPage } from "./page-document.mjs";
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
import { BodyRowCells } from "../../dist/browser/view/body-row-cells.js";
import { withEdgeSolved } from "../sim/understanding-fixture.mjs";

const BREASTPLATE = {
  kind: "breastplate",
  numbers: { reduction: 2, insulation: 10, blows: 40 },
  wear: 0,
};
const CAP = {
  kind: "fiberCap",
  numbers: { insulation: 9, minutes: 480 },
  wear: 0,
};

const fall = (degrees) =>
  "Poniżej 35 °C postać marznie — traci 0,35 zdrowia na minutę, a passa się zeruje. Otoczenie 0 °C:" +
  ` temperatura spada tu o ${degrees} °C na minutę w tym, co postać ma na sobie,` +
  " a ognisko podnosi ją o 0,5 °C na minutę, najwyżej do 37 °C.";

/** A map run of the character „Ala” on Skraj lasu wearing `worn`, pieces by their slots. */
function sentWearing(worn) {
  let state = createCharacter(withEdgeSolved(newGame()), "Ala").state;
  state = setProgram(state, emptyProgram()).state;
  state = send(
    state,
    { mapId: "forestEdge", characterId: 1 },
    1760000000000,
  ).state;
  const gear = { ...state.run.character.gear };
  const gearPieces = { ...state.run.character.gearPieces };
  for (const [slot, piece] of Object.entries(worn)) {
    gear[slot] = piece.kind;
    gearPieces[slot] = piece;
  }
  const character = { ...state.run.character, gear, gearPieces };
  return { ...state.run, character };
}

/** The words of the explanation a click on the temperature cell of `run` opens. */
async function explanationOf(document, run) {
  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);
  await inAct(() =>
    root.render(
      createElement(BodyRowCells, {
        run,
        events: [],
        pace: 1,
        standing: "going",
      }),
    ),
  );
  await press(container.querySelector(".body-cells .body-cell-pair > *"));
  return container.querySelector(".body-explanation").textContent;
}

// Catches armour left out of what the character has on: the fall counts its share, yet the words do not
// say that it is the fall of the character in what it wears.
test("the explanation of temperature says that the fall is that of a character in its breastplate", async () => {
  // decision: D-450 "A click on the cell of temperature, satiety or nature energy (D-337) opens, right under the cells of the body row and above the backpack, the explanation of its value — its threshold, what happens to the character below it and how fast the value changes"
  for (const [worn, degrees] of [
    [{ torso: BREASTPLATE }, "0,0216"],
    [{ torso: BREASTPLATE, head: CAP }, "0,01944"],
  ]) {
    await withPage(async ({ document }) => {
      assert.equal(
        await explanationOf(document, sentWearing(worn)),
        fall(degrees),
      );
    });
  }
});
