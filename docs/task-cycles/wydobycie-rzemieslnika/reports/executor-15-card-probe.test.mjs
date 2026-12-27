// The warning of the card „Wyślij na wyprawę” for a picked character that could never make a thing the
// order of the map asks for (D-327, D-188) on jsdom through tests/view/page-document.mjs (D-264). No map
// of the data is an order, so each case lays one on Las.
import { assert, withPage } from "../../tests/view/page-document.mjs";
import { mountPage, propsOf } from "../../tests/view/map-page-setup.mjs";
import { hatchets, KIT } from "../../tests/sim/order-fixture.mjs";
import { test } from "node:test";
import { createCharacter, newGame } from "../../dist/browser/sim/game.js";
import { withLaidMap } from "../../tests/sim/laid-map.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../../tests/sim/understanding-fixture.mjs";

const MAGE_HATCHETS = "Mag nie robi toporków, więc tej mapy nie rozwiąże.";
const CLIPPED =
  "Plan wyprawy wejdzie przycięty: mapa wpuszcza najwyżej 2 sztuk.";
const KEPT_OUT = "Na tę mapę nie wniesiesz: kamień.";

const order = (solving) => ({ solving: { streak: 480, ...solving } });

/** The page of Las for a team of one character of the archetype given, which is the picked one. */
function propsFor(archetype, takeList = []) {
  const state = withEdgeSolved(
    createCharacter(
      archetype === "elementalMage" ? newGame() : newKnowingGame(),
      "Ala",
      archetype,
    ).state,
  );
  const [saved, ...others] = state.programs;
  return {
    ...propsOf("forest"),
    state: {
      ...state,
      programs: [
        {
          ...saved,
          program: {
            ...saved.program,
            tripPlan: { take: takeList, bring: [] },
          },
        },
        ...others,
      ],
    },
  };
}

/** The warnings of the card of Las for the character, while Las has `fields` in its data. */
async function warningsOn(fields, props) {
  let lines = null;
  await withLaidMap("forest", fields, () =>
    withPage(async (page) => {
      await mountPage(page, props);
      lines = [...page.root.querySelectorAll(".send-card .trip-warning")].map(
        (line) => line.textContent,
      );
    }),
  );
  return lines;
}

test("probe: the card draws the warning of ore for the mage and not for the craftsman", async () => {
  const ore = { solving: { streak: 480, extractedHere: { item: "ore", count: 2 } } };
  assert.deepEqual(await warningsOn(ore, propsFor("elementalMage")), [
    "Mag nie wydobywa rudy, więc tej mapy nie rozwiąże.",
  ]);
  assert.deepEqual(await warningsOn(ore, propsFor("craftsman")), []);
});
