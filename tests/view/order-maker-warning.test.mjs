// The warning of the card „Wyślij na wyprawę” for a picked character that could never make a thing the
// order of the map asks for (D-327, D-188) on jsdom through tests/view/page-document.mjs (D-264). No map
// of the data is an order, so each of its cases lays one on Las. The last case draws the card of
// „Las — wykrot”, whose warning is of the dressing of carcasses (D-1331).
import { assert, withPage } from "./page-document.mjs";
import { mountPage, propsOf } from "./map-page-setup.mjs";
import { hatchets, KIT } from "../sim/order-fixture.mjs";
import { test } from "node:test";
import { createCharacter, newGame } from "../../dist/browser/sim/game.js";
import { withLaidMap } from "../sim/laid-map.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const MAGE_HATCHETS = "Mag nie robi toporków, więc tej mapy nie rozwiąże.";
const CLIPPED =
  "Plan wyprawy wejdzie przycięty: mapa wpuszcza najwyżej 2 miejsca.";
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

test("the mage, with no action of crafting discovered and an empty chest, is warned of an order of hatchets", async () => {
  // decision: D-327 "Where the character picked in the card „Wyślij na wyprawę” cannot make one of them, the card says so in `warning`, as „Mag nie robi toporków, więc tej mapy nie rozwiąże.”, from what the character can do and not from the name of its archetype."
  assert.deepEqual(
    await warningsOn(order(hatchets(3)), propsFor("elementalMage")),
    [MAGE_HATCHETS],
  );
});

test("the craftsman, who can make them, gets no sentence", async () => {
  assert.deepEqual(
    await warningsOn(order(hatchets(3)), propsFor("craftsman")),
    [],
  );
});

test("the craftsman is warned where the map suppresses the skill of the order", async () => {
  assert.deepEqual(
    await warningsOn(
      { ...order(hatchets(3)), suppresses: ["toolCrafting"] },
      propsFor("craftsman"),
    ),
    ["Rzemieślnik nie robi toporków, więc tej mapy nie rozwiąże."],
  );
});

test("a kit is named by its own words, also where one part alone is out of reach", async () => {
  assert.deepEqual(await warningsOn(order(KIT), propsFor("elementalMage")), [
    "Mag nie robi ubrań z włókna, więc tej mapy nie rozwiąże.",
  ]);
  const mixed = {
    madeHere: {
      items: [
        { item: "fiberCap", count: 1 },
        { item: "stoneHatchet", count: 1 },
      ],
      kit: KIT.madeHere.kit,
    },
  };
  assert.deepEqual(
    await warningsOn(
      { ...order(mixed), suppresses: ["toolCrafting"] },
      propsFor("craftsman"),
    ),
    ["Rzemieślnik nie robi ubrań z włókna, więc tej mapy nie rozwiąże."],
  );
});

test("the sentence stands after the clipped plan and the list of items that do not go in", async () => {
  const props = propsFor("elementalMage", [
    { item: "stick", count: 3 },
    { item: "stone", count: 1 },
  ]);
  assert.deepEqual(
    await warningsOn(
      { ...order(hatchets(3)), keepsOut: ["stone"], carryIn: 2 },
      props,
    ),
    [CLIPPED, KEPT_OUT, MAGE_HATCHETS],
  );
});

test("a card with no character picked holds no sentence", async () => {
  const props = propsFor("elementalMage");
  const looping = {
    ...props,
    state: {
      ...props.state,
      loops: {
        1: {
          runNumber: 3,
          completed: 2,
          run: { mapId: "forest", minute: 212 },
        },
      },
    },
  };
  assert.deepEqual(await warningsOn(order(hatchets(3)), looping), []);
});

test("a map that is no order gives no sentence", async () => {
  assert.deepEqual(
    await warningsOn(
      { solving: { streak: 480 }, suppresses: ["toolCrafting"] },
      propsFor("elementalMage"),
    ),
    [],
  );
});

test("the card of „Las — wykrot” warns the mage in the warning colour that it will not solve the map", async () => {
  // decision: D-1331 "The card „Wyślij na wyprawę” (D-327) warns in `warning` where those fed on the map eat only things that come from a carcass and the character picked could never dress one (D-1313), as „Mag nie oprawia zwierząt, więc tej mapy nie rozwiąże.”."
  const props = {
    ...propsFor("elementalMage"),
    ...{ mapId: "forestUprooted" },
  };
  props.state = {
    ...props.state,
    solvedMaps: ["forestEdge", "forest", "forestDeep", "forestPack"],
  };
  await withPage(async (page) => {
    await mountPage(page, props);
    const lines = [...page.root.querySelectorAll(".send-card .trip-warning")];
    assert.deepEqual(
      lines.map((line) => line.textContent),
      ["Mag nie oprawia zwierząt, więc tej mapy nie rozwiąże."],
    );
    assert.equal(
      page.window.getComputedStyle(lines[0]).color,
      "var(--warning)",
    );
  });
});
