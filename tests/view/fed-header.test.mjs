// The bar of those fed in the header of a map run (D-133), on jsdom through
// tests/view/page-document.mjs (D-264). The test patches Las.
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
import { RunHeader } from "../../dist/browser/view/run-header.js";
import { programFromRules } from "../sim/program-fixture.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const EXPLORING = programFromRules({
  condition: { kind: "always" },
  action: { kind: "explore" },
});

/** Las asking for 240 minutes of the streak and of those fed, for the length of the test `t`. */
function askingFed(t, people = ["oldMan", "girl"]) {
  const original = MAPS.forest;
  MAPS.forest = {
    ...original,
    fed: { at: { col: 2, row: 1 }, people },
    solving: { streak: 240, fedStreak: 240 },
  };
  t.after(() => {
    MAPS.forest = original;
  });
}

function sent() {
  const game = setProgram(withEdgeSolved(newKnowingGame()), EXPLORING).state;
  return send(
    createCharacter(game, "Ala").state,
    { mapId: "forest", characterId: 1 },
    1_760_000_000_000,
  ).state;
}

/** The words and the fill of each bar of the header, met ones marked, as the header draws them. */
async function bars(document, state) {
  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);
  const controls = {
    togglePause() {},
    setPace() {},
    restart() {},
    end() {},
    openWindow() {},
  };
  await inAct(() =>
    root.render(
      createElement(RunHeader, { state, controls, windowOpen: false }),
    ),
  );
  return [...container.querySelectorAll(".run-header-requirement")].map(
    (bar) => ({
      words: bar.textContent,
      met: bar.classList.contains("positive"),
      share: bar
        .querySelector(".run-header-requirement-fill")
        .style.getPropertyValue("--share"),
    }),
  );
}

test("the bar „Najedzeni wędrowcy” stands right after the streak with the numbers in its form", async (t) => {
  // decision: D-133 "Where the condition asks that those fed on the map stay fed (D-136), a bar named after those on the map, „Najedzeni wędrowcy” or „Najedzone rysie”, stands right after the streak, its numbers in the form of those of the streak."
  askingFed(t);
  const state = sent();
  await withPage(async ({ document }) => {
    const run = { ...state.run, streak: 12, fedStreak: 120 };
    assert.deepEqual(await bars(document, { ...state, run }), [
      { words: "Passa 12/240", met: false, share: "0.05" },
      { words: "Najedzeni wędrowcy 120/240", met: false, share: "0.5" },
    ]);
  });
});

test("the bar of those fed that is met is marked and the streak beside it is not", async (t) => {
  askingFed(t);
  const state = sent();
  await withPage(async ({ document }) => {
    const run = { ...state.run, streak: 12, fedStreak: 240 };
    const [streak, fed] = await bars(document, { ...state, run });
    assert.equal(streak.met, false);
    assert.equal(fed.met, true);
    assert.equal(fed.share, "1");
  });
});

test("the bar of a map with lynxes reads „Najedzone rysie”", async (t) => {
  // decision: D-133 "Where the condition asks that those fed on the map stay fed (D-136), a bar named after those on the map, „Najedzeni wędrowcy” or „Najedzone rysie”, stands right after the streak, its numbers in the form of those of the streak."
  askingFed(t, ["lynx", "lynxKitten"]);
  const state = sent();
  await withPage(async ({ document }) => {
    const run = { ...state.run, streak: 12, fedStreak: 120 };
    assert.deepEqual(
      (await bars(document, { ...state, run })).map((bar) => bar.words),
      ["Passa 12/240", "Najedzone rysie 120/240"],
    );
  });
});
