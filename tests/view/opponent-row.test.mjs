// The row of the creature of a fight (D-1264, D-311) in React, on jsdom through
// tests/view/page-document.mjs (D-264): alone, and in the world area under the body row. jsdom lays nothing
// out, so its look at both widths is read in the browser.
import { assert, inAct, withPage } from "./page-document.mjs";
import { STILL, fakeHost } from "./scene-view-fixture.mjs";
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
import { OpponentRow } from "../../dist/browser/view/opponent-row.js";
import { WorldArea } from "../../dist/browser/view/world-area.js";
import { withEdgeSolved } from "../sim/understanding-fixture.mjs";

async function draw(document, element) {
  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);
  await inAct(() => root.render(element));
  return container;
}

const valuesOf = (container) =>
  [...container.querySelectorAll(".opponent-value")].map((value) => [
    value.querySelector(".value-cell-name").textContent,
    value.querySelector(".value-cell-number").textContent,
    value.querySelector(".value-cell-fill").style.getPropertyValue("--share"),
  ]);

// Catches a row that does not name the creature to a reader of the screen, shows a fraction, scales a bar
// by the other side's maximum, or takes the focus.
test("the row names the wolf with its health and stamina, each with a bar to its own maximum", async () => {
  // decision: D-1264 "The stamina of the creature is in the same unit as the character's, its bar full at its own maximum"
  await withPage(async ({ document }) => {
    const container = await draw(
      document,
      createElement(OpponentRow, {
        strength: {
          creatureId: "wolf",
          character: { health: 90, stamina: 100 },
          creature: { health: 12.6, stamina: 30 },
        },
      }),
    );
    const row = container.querySelector(".opponent-row");
    assert.equal(row.getAttribute("role"), "group");
    assert.equal(row.getAttribute("aria-label"), "Przeciwnik: Wilk");
    assert.equal(row.querySelector(".opponent-name").textContent, "Wilk");
    assert.deepEqual(valuesOf(container), [
      ["Zdrowie", "12", "0.525"],
      ["Wytrzymałość", "30", "1"],
    ]);
    assert.equal(row.querySelector("button, a, [tabindex]"), null);
  });
});

test("a creature without a defence has health alone, and outside a fight there is no row", async () => {
  // decision: D-1264 "In the minutes of a fight the stamina of a character that fights with it stands in the body row beside health and leaves it with the fight, and right under the body row stand the health of the creature and, where it has a defence, its stamina"
  await withPage(async ({ document }) => {
    const fox = await draw(
      document,
      createElement(OpponentRow, {
        strength: {
          creatureId: "fox",
          character: { health: 90, stamina: 100 },
          creature: { health: 30, stamina: null },
        },
      }),
    );
    assert.deepEqual(valuesOf(fox), [["Zdrowie", "30", "1"]]);
    const none = await draw(
      document,
      createElement(OpponentRow, { strength: null }),
    );
    assert.equal(none.childElementCount, 0);
  });
});

// Catches a row placed elsewhere than right under the body row, one that stays after the fight, and a cell
// of stamina that the area does not give the body row.
test("in the minutes of a fight the world area puts the row right under the body row", async () => {
  // decision: D-1264 "In the minutes of a fight the stamina of a character that fights with it stands in the body row beside health and leaves it with the fight"
  const created = createCharacter(withEdgeSolved(newGame()), "Ala").state;
  const program = setProgram(created, emptyProgram()).state;
  const sent = send(
    program,
    { mapId: "forest", characterId: 1 },
    1760000000000,
  ).state;
  const fighting = {
    ...sent,
    run: {
      ...sent.run,
      hasNatureEnergy: false,
      activeCombat: {
        creatureId: "wolf",
        attackMinute: sent.run.minute,
        resolveMinute: sent.run.minute + 5,
      },
    },
  };
  await withPage(async ({ document }) => {
    const area = (state) =>
      createElement(WorldArea, {
        state,
        events: [],
        onShowRule: () => {},
        scene: { host: fakeHost().host, stillPicture: STILL },
      });
    const container = await draw(document, area(fighting));
    const body = container.querySelector(".body-row");
    assert.equal(body.nextElementSibling.className, "opponent-row");
    assert.ok(body.textContent.includes("Wytrzymałość"));
    const calm = await draw(document, area(sent));
    assert.equal(calm.querySelector(".opponent-row"), null);
    assert.equal(calm.textContent.includes("Wytrzymałość"), false);
  });
});

test("in a journey the bar of health is full at the health of the distance the fight began at", async () => {
  // decision: D-1264 "In a journey the health of the creature and the maximum of its bar are those of the distance from the camp where the fight began (D-1162)."
  // decision: D-1264 "The fight shows no words of that distance."
  await withPage(async ({ document }) => {
    const strength = {
      creatureId: "wolf",
      character: { health: 90, stamina: 100 },
      creature: { health: 17, stamina: 30 },
    };
    const container = await draw(
      document,
      createElement(OpponentRow, {
        strength: { ...strength, tilesToCamp: 18 },
      }),
    );
    // The row reads as that of the same fight on a map; only the share of the bar differs.
    const onMap = await draw(
      document,
      createElement(OpponentRow, { strength }),
    );
    assert.equal(container.textContent, onMap.textContent);
    // 24 × 1.414 = 33.9, up to 34, and 17 is half of it.
    assert.deepEqual(valuesOf(container)[0], ["Zdrowie", "17", "0.5"]);
  });
});
