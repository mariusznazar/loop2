// What the screens say of „gulasz” (D-1023, D-1027, D-416): the line under health while the dish works,
// its explanation, and its card on the screen Wiedza. The stew strengthens „Uderz” alone, so no words of
// it speak of blows in general. The expected words are written out here.
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { createCharacter, newGame, send } from "../../dist/browser/sim/game.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { BodyRowCells } from "../../dist/browser/view/body-row-cells.js";
import {
  bodyExplanation,
  bodyRowCells,
} from "../../dist/browser/view/body-row.js";
import { itemBaseValues } from "../../dist/browser/view/knowledge-facts.js";
import { withEdgeSolved } from "../sim/understanding-fixture.mjs";

const EDGE = MAPS.forestEdge;
const STEW = { item: "stew", minutesLeft: 140 };

/** A map run of „Ala” on Skraj lasu at 80 % satiety and full health, with the `dish` given. */
function runOf(dish = null) {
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
  };
}

// Catches the row missing under health, standing under another value, or giving wrong minutes.
test("the stew stands under health as „gulasz 140 min”, under no other value", () => {
  // decision: D-1027 "„Gulasz” stands under health in the same way, as „gulasz {n} min”"
  const cells = bodyRowCells(runOf(STEW), EDGE);
  assert.deepEqual(
    cells.filter((cell) => cell.dish !== null).map((c) => [c.id, c.dish]),
    [["health", "gulasz\u00a0140\u00a0min"]],
  );
});

// Catches an explanation of health without the dish, its minutes, the action or the damage, one that
// speaks of all blows, and one that names the stew where none works.
test("the explanation of health names the stew, its minutes and that „Uderz” deals 4 more damage", () => {
  // decision: D-1027 "„Gulasz” stands under health in the same way, as „gulasz {n} min”, and the explanation of health names the dish, its minutes left and that „Uderz” deals 4 more damage."
  const explain = (dish) =>
    bodyExplanation("health", EDGE, runOf().character, runOf(dish));
  const plain = explain(null);
  assert.equal(
    explain(STEW),
    `${plain} Gulasz działa jeszcze przez 140 min: „Uderz” zadaje 4 obrażenia więcej.`,
  );
  assert.doesNotMatch(plain, /Gulasz|Uderz/);
});

// Catches the row drawing the line of the stew under another value or none, and an explanation that the
// drawn row does not open.
test("the drawn row holds the line of the stew under health alone, and the explanation it opens names it", async () => {
  // decision: D-1027 "„Gulasz” stands under health in the same way, as „gulasz {n} min”, and the explanation of health names the dish, its minutes left and that „Uderz” deals 4 more damage."
  await withPage(async ({ document }) => {
    const container = document.createElement("div");
    document.body.append(container);
    const root = createRoot(container);
    await inAct(() =>
      root.render(
        createElement(BodyRowCells, {
          run: runOf(STEW),
          events: [],
          pace: 1,
          standing: "going",
        }),
      ),
    );
    const lines = [...container.querySelectorAll(".value-cell-dish")];
    assert.deepEqual(
      lines.map((line) => line.textContent),
      ["gulasz\u00a0140\u00a0min"],
    );
    const cell = lines[0].closest("button");
    assert.match(cell.textContent, /^Zdrowie/);
    await press(cell);
    assert.match(
      container.querySelector(".body-explanation").textContent,
      /Gulasz działa jeszcze przez 140 min: „Uderz” zadaje 4 obrażenia więcej\./,
    );
    await inAct(() => root.unmount());
  });
});

// Catches a dish that strengthens nothing being read under health.
test("a dish that does not strengthen adds nothing under health", () => {
  const soup = runOf({ item: "berrySoup", minutesLeft: 60 });
  const health = bodyRowCells(soup, EDGE).find((cell) => cell.id === "health");
  assert.equal(health.dish, null);
  assert.equal(
    bodyExplanation("health", EDGE, soup.character, soup),
    bodyExplanation("health", EDGE, soup.character, runOf()),
  );
});

// Catches a Wiedza card of the stew without its minutes, without what it does, or speaking of blows.
test("the card of the stew says that „Uderz” deals 4 more damage for 180 minutes", () => {
  // decision: D-1023 "For 180 game minutes „Uderz” (D-144) deals 4 more damage with every weapon and for every character"
  const base = itemBaseValues("stew").replaceAll("\u00a0", " ");
  assert.match(
    base,
    /działa 180 min · „Uderz” zadaje 4 obrażenia więcej(?= ·|$)/,
  );
  assert.doesNotMatch(base, /cios|uderza/i);
  assert.doesNotMatch(ITEMS.stew.description, /cios|uderza/i);
});
