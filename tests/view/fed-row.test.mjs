// The values of those fed on the screen of a map run (D-311, D-1090, D-396) on jsdom through
// tests/view/page-document.mjs (D-264): the whole screen in the computer and in the phone layout. No
// map of the game has anybody to feed yet, so the cases patch Las. jsdom applies no `@media` block and
// lays nothing out, so the place and the look are checked in the browser. Every comparison is of plain
// data or of a handful of words (D-268).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { createChronicle } from "../../dist/browser/view/chronicle.js";
import { createPageLayout } from "../../dist/browser/view/page-layout.js";
import { createProgramPanel } from "../../dist/browser/view/program-panel.js";
import { createRunScreen } from "../../dist/browser/view/run-screen.js";
import { createRunScreenState } from "../../dist/browser/view/run-screen-state.js";
import { programFromRules } from "../sim/program-fixture.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const COMPUTER = 1300;
const PHONE = 360;
const EXPLORING = programFromRules({
  condition: { kind: "always" },
  action: { kind: "explore" },
});

/** A map run of Las, with the two wanderers on it where `withThem`, for the length of the test `t`. */
function sent(t, withThem = true) {
  if (withThem) {
    const original = MAPS.forest;
    MAPS.forest = {
      ...original,
      fed: { at: { col: 2, row: 1 }, people: ["oldMan", "girl"] },
    };
    t.after(() => {
      MAPS.forest = original;
    });
  }
  const game = setProgram(withEdgeSolved(newKnowingGame()), EXPLORING).state;
  return send(
    createCharacter(game, "Ala").state,
    { mapId: "forest", characterId: 1 },
    1_760_000_000_000,
  ).state;
}

/** The screen of a map run of `state` in a page area `width` px wide, in the document of `page`. */
async function screenOf({ window, root }, state, width) {
  Object.defineProperty(window, "innerWidth", {
    value: width,
    configurable: true,
  });
  const screenState = createRunScreenState({
    game: { get: () => state, halted: () => false },
    reducedMotion: () => false,
  });
  const panel = createProgramPanel({}, "run", undefined, {
    state: screenState,
    answers: {},
  });
  const screen = await inAct(() =>
    createRunScreen(
      panel,
      {},
      createChronicle(state),
      screenState,
      createPageLayout(),
    ),
  );
  root.append(screen.element);
  await inAct(() => screen.update(state, state.run, []));
  return screen.element;
}

/** Whether an element and every ancestor of it are shown. */
function shown(element) {
  for (let node = element; node; node = node.parentElement)
    if (node.hidden) return false;
  return true;
}

/** Of each of those fed: the words and whether the value is marked as hunger. */
const valuesOf = (screen) =>
  [...screen.querySelectorAll(".fed-value")].map((value) => ({
    words: [...value.children].map((part) => part.textContent),
    hungry: value.classList.contains("alarm"),
  }));

/** The words of a dish line, its parts joined by no-break spaces. */
const dish = (note, minutes) => [note, minutes, "min"].join("\u00a0");

/** The same state with those fed holding these needs. */
const withFed = (state, fed) => ({ ...state, run: { ...state.run, fed } });

for (const [layout, width] of [
  ["computer", COMPUTER],
  ["phone", PHONE],
]) {
  test(`in the ${layout} layout each of those fed stands by name with a full satiety from the first minute, right under the body row`, async (t) => {
    // decision: D-311 "On a map with those fed (D-1090) each of them stands by name with its satiety right under the body row, from the first game minute and without a click."
    const state = sent(t);
    await withPage(async (page) => {
      const screen = await screenOf(page, state, width);
      assert.deepEqual(valuesOf(screen), [
        { words: ["Starzec", "sytość 100 %"], hungry: false },
        { words: ["Dziewczynka", "sytość 100 %"], hungry: false },
      ]);
      const row = screen.querySelector(".fed-row");
      assert.equal(row.previousElementSibling.className, "body-row");
      assert.equal(shown(row), true);
      assert.equal(row.querySelectorAll("button, a").length, 0);
    });
  });

  test(`in the ${layout} layout one below 30 satiety is marked by a word, and a working dish stands with its minutes`, async (t) => {
    // decision: D-311 "A working dish stands beside it with its minutes, as „zupa {n} min”, and one who is hungry is marked by a word and not by colour alone."
    const base = sent(t);
    const state = withFed(base, [
      { satiety: 30, dish: { item: "berrySoup", minutesLeft: 140 } },
      { satiety: 29.5, dish: null },
    ]);
    await withPage(async (page) => {
      const screen = await screenOf(page, state, width);
      assert.deepEqual(valuesOf(screen), [
        {
          words: ["Starzec", "sytość 30 %", dish("zupa", 140)],
          hungry: false,
        },
        { words: ["Dziewczynka", "sytość 29 %", "głoduje"], hungry: true },
      ]);
    });
  });

  test(`in the ${layout} layout a map without those fed draws nothing of them`, async (t) => {
    const state = sent(t, false);
    await withPage(async (page) => {
      const screen = await screenOf(page, state, width);
      assert.equal(screen.querySelector(".fed-row"), null);
    });
  });
}

test("one who is hungry and holds a dish stands with both the word and the dish", async (t) => {
  const base = sent(t);
  const state = withFed(base, [
    { satiety: 10, dish: { item: "berrySoup", minutesLeft: 3 } },
    { satiety: 100, dish: null },
  ]);
  await withPage(async (page) => {
    const screen = await screenOf(page, state, COMPUTER);
    assert.deepEqual(valuesOf(screen)[0], {
      words: ["Starzec", "sytość 10 %", "głoduje", dish("zupa", 3)],
      hungry: true,
    });
  });
});

test("in the phone layout those fed stay in sight under every tab, above the bar of the tabs", async (t) => {
  // decision: D-311 "In the phone layout they stand above the tabs."
  const state = sent(t);
  await withPage(async (page) => {
    const screen = await screenOf(page, state, PHONE);
    for (const name of ["Program", "Kronika", "Plecak"]) {
      const tab = [...screen.querySelectorAll(".tabs > *")].find(
        (button) => button.firstChild.textContent === name,
      );
      await press(tab);
      const row = screen.querySelector(".fed-row");
      assert.ok(row, "the row stands");
      assert.equal(shown(row), true, `under ${name}`);
      assert.equal(
        row.compareDocumentPosition(tab) &
          page.window.Node.DOCUMENT_POSITION_FOLLOWING,
        page.window.Node.DOCUMENT_POSITION_FOLLOWING,
        `above the tab ${name}`,
      );
    }
  });
});
