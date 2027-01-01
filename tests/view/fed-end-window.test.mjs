// What the end of a map run says of those fed and of a recipe (D-135, D-368, D-1006) on jsdom through
// tests/view/page-document.mjs (D-264). The drawn window puts them in
// the data of a map of its choice. Every text is written out here.
import { assert, inAct, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { MINUTE_KINDS } from "../../dist/browser/sim/run-record.js";
import { discoveryBandText } from "../../dist/browser/view/discovery-band-text.js";
import { EndWindow } from "../../dist/browser/view/end-window.js";
import {
  longestFedLine,
  timeShares,
  tripRows,
} from "../../dist/browser/view/end-window-lines.js";
import { programFromRules } from "../sim/program-fixture.mjs";
import {
  completeRevelation,
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const FEEDING = {
  ...MAPS.forest,
  solving: { streak: 240, fedStreak: 240 },
  fed: { at: { col: 1, row: 1 }, people: ["oldMan", "girl"] },
};

function sent() {
  const program = setProgram(
    withEdgeSolved(newKnowingGame()),
    programFromRules({
      condition: { kind: "always" },
      action: { kind: "explore" },
    }),
  ).state;
  return send(
    createCharacter(program, "Ala").state,
    { mapId: "forest", characterId: 1 },
    1760000000000,
  ).state;
}

test("the longest stretch of those fed stands against what the map asks, positive once met", () => {
  // decision: D-135 "It keeps the longest stretch of game minutes in a row in which those fed on the map stayed fed too (D-369), and where the map asks for that (D-136) the window shows it under the longest streak against what the map asks, with a bar in the same form, whether the map was solved or not."
  const run = { ...sent().run, fedStreak: 0, longestFedStreak: 60 };
  assert.deepEqual(longestFedLine(run, FEEDING), {
    text: "najdłużej najedzeni wędrowcy 60/240",
    share: 0.25,
    role: "text",
  });
  assert.equal(
    longestFedLine({ ...run, longestFedStreak: 240 }, FEEDING).role,
    "positive",
  );
  assert.equal(longestFedLine(run, MAPS.forest), null);
});

const COOK_ENDS = [
  {
    id: "slopeHut",
    longest: "najdłużej najedzeni mieszkańcy 60/120",
    streak: "najdłuższa passa 116/120",
    recipe: "Poznano przepis: pemikan.",
  },
  {
    id: "wastelandWreck",
    longest: "najdłużej najedzeni handlarze 60/360",
    streak: "najdłuższa passa 116/360",
    recipe: "Poznano przepis: polewka ziołowa.",
  },
];

for (const each of COOK_ENDS)
  // Breaks: an end of a run that names another group or asks another time, or the other dish of the two.
  test(`the end of a run of „${each.id}” names those fed in its longest stretch and its recipe`, () => {
    // decision: D-135 "After a completion that brought a recipe (D-1006) the window says so in a sentence of its own, as „Poznano przepis: grzyby z jagodami.”, and „Odkryto: …” does not name that dish again (D-122)."
    const run = { ...sent().run, fedStreak: 0, longestFedStreak: 60 };
    assert.equal(longestFedLine(run, MAPS[each.id]).text, each.longest);
    assert.equal(
      discoveryBandText({
        ...sent(),
        discovery: completeRevelation({ items: [MAPS[each.id].teaches] }),
      }),
      each.recipe,
    );
  });

test("the window draws the second bar under the longest streak, only on a map that asks for feeding", async () => {
  const before = MAPS.forest;
  const state = sent();
  const died = {
    ...state,
    run: {
      ...state.run,
      minute: 312,
      death: { minute: 312, cause: "cold" },
      deathSettlement: { kind: "noPractice" },
      longestStreak: 116,
      longestFedStreak: 60,
    },
  };
  const barsOn = async (map) => {
    MAPS.forest = map;
    let texts;
    await withPage(async (page) => {
      const root = createRoot(page.root);
      await inAct(() =>
        root.render(
          createElement(EndWindow, {
            state: died,
            lastMinutes: [],
            controls: {},
          }),
        ),
      );
      texts = [
        ...page.root.querySelectorAll(".run-header-requirement-text"),
      ].map((node) => node.textContent);
      await inAct(() => root.unmount());
    });
    return texts;
  };
  try {
    assert.deepEqual(await barsOn(FEEDING), [
      "najdłuższa passa 116/240",
      "najdłużej najedzeni wędrowcy 60/240",
    ]);
    assert.deepEqual(await barsOn({ ...before, solving: { streak: 240 } }), [
      "najdłuższa passa 116/240",
    ]);
    for (const each of COOK_ENDS) {
      const { fed, solving } = MAPS[each.id];
      assert.deepEqual(await barsOn({ ...before, fed, solving }), [
        each.streak,
        each.longest,
      ]);
    }
  } finally {
    MAPS.forest = before;
  }
});

test("a recipe the completion brought stands in a sentence of its own, not in „Odkryto”", () => {
  // decision: D-135 "After a completion that brought a recipe (D-1006) the window says so in a sentence of its own, as „Poznano przepis: grzyby z jagodami.”, and „Odkryto: …” does not name that dish again (D-122)."
  const text = (items) =>
    discoveryBandText({
      ...sent(),
      discovery: completeRevelation({ items }),
    });
  assert.equal(
    text(["mushroomsWithBerries"]),
    "Poznano przepis: grzyby z jagodami.",
  );
  assert.equal(
    text(["stick", "mushroomsWithBerries"]),
    "Odkryto: Patyk. Poznano przepis: grzyby z jagodami.",
  );
  assert.equal(text(["stick"]), "Odkryto: Patyk.");
});

test("the minutes of „Idź — podopieczni” and „Idź — obóz” count in „W drodze”, those of „Nakarm” in their own piece", () => {
  // decision: D-368 "Each section of why stands only where it has content: „Ostatnie minuty” only after a death, the four last entries of the chronicle other than the paragraph of the last encounter, ending with the entry of the death, each with its game minute as in the chronicle; the paragraph of the last encounter, in the words of the chronicle, in a section of its own (D-147); „Nie zadziałały ani razu”, the rules of the copy with the counter „Wykonano 0×” (D-93), each with its number, such as „2.2”, and the sentence of its row; „Na co poszedł czas”, one bar with a legend and percentages, with a piece of its own for each action of at least 8 % of the time, at most five, the rest in „reszta”, where „Idź”, „Idź — ognisko”, „Idź — piec”, „Idź — podopieczni” and „Wędruj” join as „W drodze”"
  const run = {
    ...sent().run,
    minutesByAction: {
      ...Object.fromEntries(MINUTE_KINDS.map((kind) => [kind, 0])),
      walkTo: 10,
      walkToWanderers: 20,
      walkToCamp: 10,
      feed: 10,
    },
  };
  assert.deepEqual(timeShares(run), [
    { label: "W drodze", percent: 80 },
    { label: "Nakarm", percent: 20 },
  ]);
  assert.equal(tripRows(run)[2], "w drodze 40 min");
});
