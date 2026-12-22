// The explanation of the temperature cell of the body row for a character in clothing (D-450, D-58),
// in React on jsdom through tests/view/page-document.mjs (D-264): the fall of the temperature it
// names is that of the character in what it wears. The helpers below are copies of those at the head
// of tests/view/body-row-explanation.test.mjs, so that this file stands alone. Every expected number
// is worked out by hand: on Las, at 25 °C, a body with no clothing cools by
// 0.002 × (37 − 25) = 0.024 °C a minute, and clothing of s percent leaves 0.024 × (100 − s) / 100.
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

/** What the world area gives the row besides the run, at a reading with no blow: no events, 1×, going. */
const STILL = { events: [], pace: 1, standing: "going" };

/** A map run of the character „Ala” on Las with nothing on. */
function sent() {
  let state = createCharacter(withEdgeSolved(newGame()), "Ala").state;
  state = setProgram(state, emptyProgram()).state;
  return send(state, { mapId: "forest", characterId: 1 }, 1760000000000).state;
}

/** A piece of clothing written out, fresh: its kind and its insulation. */
const clothing = (kind, insulation) => ({
  kind,
  numbers: { insulation, minutes: 480 },
  wear: 0,
});

const SHIELD = {
  kind: "hideShield",
  numbers: { reduction: 2, blows: 20 },
  wear: 0,
};

/** The same game with the character of its map run wearing `worn`, pieces by their slots, and no other. */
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

/**
 * Draws the body row of the map run in `state` in a root of its own and clicks its temperature cell,
 * the first one; `show(state)` draws the row anew.
 */
async function openTemperature(document, state) {
  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);
  const show = (next) =>
    inAct(() =>
      root.render(createElement(BodyRowCells, { run: next.run, ...STILL })),
    );
  await show(state);
  await press(container.querySelector(".body-cells .body-cell-pair > *"));
  const text = () => container.querySelector(".body-explanation").textContent;
  return { show, text };
}

const BELOW =
  "Poniżej 35 °C postać marznie — traci 0,35 zdrowia na minutę, a passa się zeruje. Otoczenie 25 °C:";
const CAMPFIRE = "a ognisko podnosi ją o 0,5 °C na minutę, najwyżej do 37 °C.";
const UNCLOTHED = `${BELOW} temperatura spada tu o 0,024 °C na minutę, ${CAMPFIRE}`;
const clothed = (fall) =>
  `${BELOW} temperatura spada tu o ${fall} °C na minutę w tym, co postać ma na sobie, ${CAMPFIRE}`;

const OUTFITS = [
  // Breaks: the explanation gives the cooling of the map alone, whatever the character wears.
  ["a cap of 9 %", { head: clothing("fiberCap", 9) }, clothed("0,02184")],
  // Breaks: only the slot of the head counted.
  [
    "a tunic of 17 %",
    { torso: clothing("fiberTunic", 17) },
    clothed("0,01992"),
  ],
  // Breaks: the insulations added without the cap of 70 % of the body's data, giving 0,0048.
  [
    "a cap and a tunic of 40 % each, past the cap of the body's data together",
    { head: clothing("fiberCap", 40), torso: clothing("furTunic", 40) },
    clothed("0,0072"),
  ],
  // Breaks: the words of the clothing said with nothing on.
  ["nothing", {}, UNCLOTHED],
  // Breaks: any piece in the gear taken for clothing.
  ["a shield and no clothing", { secondHand: SHIELD }, UNCLOTHED],
];

for (const [outfit, worn, expected] of OUTFITS) {
  test(`the explanation of temperature names the fall of a character wearing ${outfit}`, async () => {
    // decision: D-450 "A click on the cell of temperature, satiety or nature energy (D-337) opens, right under the cells of the body row and above the backpack, the explanation of its value — its threshold, what happens to the character below it and how fast the value changes"
    await withPage(async ({ document }) => {
      const { text } = await openTemperature(document, wearing(sent(), worn));
      assert.equal(text(), expected);
    });
  });
}

test("an open explanation of temperature follows the clothing as it leaves the character", async () => {
  // decision: D-450 "A click on the cell of temperature, satiety or nature energy (D-337) opens, right under the cells of the body row and above the backpack, the explanation of its value — its threshold, what happens to the character below it and how fast the value changes"
  // Breaks: the words kept from the click, so that a cap that broke still slows the fall they name.
  await withPage(async ({ document }) => {
    const bare = sent();
    const { show, text } = await openTemperature(
      document,
      wearing(bare, { head: clothing("fiberCap", 9) }),
    );
    assert.equal(
      text(),
      clothed("0,02184"),
      "precondition: the words of the cap stand",
    );
    await show(bare);
    assert.equal(text(), UNCLOTHED);
  });
});
