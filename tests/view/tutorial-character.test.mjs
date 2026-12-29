// The screen Postać in the tutorial (D-482, D-520, D-522): what the screen marks for the steps of the first
// visit, and the tab it picks while the step „Wyposażenie” stands. The screen is the real entry of Postać built
// in the real store of the game state, with the real tracker and the real layer of the tutorial over it, on jsdom
// through tests/view/page-document.mjs (D-264); what the controls look like and where the frame stands is not
// proved here, since jsdom lays nothing out (D-88).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { mock, test } from "node:test";
import { createCharacter, newGame } from "../../dist/browser/sim/game.js";
import { stopLoop } from "../../dist/browser/sim/loop.js";
import { createCharacterEntry } from "../../dist/browser/view/character-entry.js";
import { createStateStore } from "../../dist/browser/view/state-store.js";
import { createTutorialLayer } from "../../dist/browser/view/tutorial-layer.js";
import {
  completedByAll,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const CLOCK_MS = 1_760_000_000_000;
const SENT = { mapId: "forest", characterId: 1 };
const CHARACTER_1 = { kind: "character", characterId: 1 };

/**
 * Ala in a new game with Las open, at the camp, the tab „Umiejętności” standing from the tree of exploration, and the
 * window of the first skills counted as shown, so that only the steps of the first visit stand here (D-523).
 */
const idle = () => {
  const state = createCharacter(withEdgeSolved(newGame()), "Ala").state;
  return {
    ...state,
    understanding: { ...state.understanding, trees: ["exploration"] },
    hints: { ...state.hints, shown: ["skillsWindow"] },
  };
};

/** Does `action`, then gives the page's continuations their turns, all inside React's act. */
function doing(action) {
  let result;
  return inAct(async () => {
    result = await action();
    for (let round = 0; round < 8; round += 1) await Promise.resolve();
  }).then(() => result);
}

/**
 * Runs `body` with the store built on `state`, the real entry of Postać built for Ala as the registry builds it
 * after telling the tracker of the entry, and the layer of the tutorial over the element the screen stands in.
 */
async function onScreen(state, body, { prepare = () => undefined } = {}) {
  await withPage(async ({ document }) => {
    mock.timers.enable({ apis: ["setInterval", "setTimeout"] });
    const date = mock.method(Date, "now", () => CLOCK_MS);
    const now = mock.method(globalThis.performance, "now", () => 0);
    const store = createStateStore({
      state,
      revision: 0,
      client: {
        saveGame: () => Promise.resolve({ kind: "saved", revision: 1 }),
      },
      onConflict: () => undefined,
      onOutdated: () => undefined,
      onSignedOut: () => undefined,
      onTaken: () => undefined,
      onReading: () => undefined,
    });
    const gameElement = document.createElement("div");
    document.body.append(gameElement);
    let layer = null;
    let instance = null;
    try {
      await doing(() => {
        layer = createTutorialLayer({
          game: store,
          gameElement,
          screen: () => CHARACTER_1,
        });
        prepare(store);
        store.hints.moved(CHARACTER_1, true);
        instance = createCharacterEntry({ store }).build(null, CHARACTER_1);
        gameElement.append(instance.element);
      });
      await body({
        store,
        hints: store.hints,
        gameElement,
        document,
        draw: () => doing(() => instance.drawResult()),
      });
    } finally {
      await doing(() => {
        instance?.dispose();
        layer?.dispose();
      });
      store.dispose();
      mock.timers.reset();
      date.mock.restore();
      now.mock.restore();
    }
  });
}

/** The frame the layer draws now, or null. */
const frameOf = (document) => document.querySelector(".tutorial-step");

const textOf = (document, selector) =>
  document.querySelector(selector)?.textContent ?? null;

/** The button of the page with the text `label`. */
function buttonOf(document, label) {
  return [...document.querySelectorAll("button")].find(
    (button) => button.textContent === label,
  );
}

/** The tab with the name `name`, which starts with its text: a counter stands under the name. */
function tabOf(document, name) {
  return [...document.querySelectorAll(".tab-bar button")].find((button) =>
    button.textContent.startsWith(name),
  );
}

const pickedTabOf = (document) =>
  [...document.querySelectorAll(".tab-bar button")]
    .filter((button) => button.getAttribute("aria-pressed") === "true")
    .map((button) => button.textContent.slice(0, 5));

const lit = (document, name) =>
  document.querySelector(`[data-tutorial="${name}"]`);

// Catches a mark put on another element than the one the step lights up, or one missing: the step would stand
// over the whole screen, over a part of it or not at all.
test("the screen marks its header card, the content of the tab „Wyposażenie” and „Wybierz mapę →” for the steps", async () => {
  // decision: D-482 "At the first visit of Siedziba, Postać and Mapy and at the first map run of the game, steps lead over the screen one after another, each lighting up one element on the dimmed screen, with the number of the step, a button that goes on and one that skips the steps of that screen; a window stands in the middle of the screen before the steps of the first map run, at the first bracket of a condition, for an archetype met on a map (D-1018) and when a part of the game first opens, such as the skills, with a button that leads into that part; at a later moment, such as a discovery, a chill, the campfire, a change of the copy or a program rule that cannot start, one step stands at the element it speaks of."
  await onScreen(idle(), async ({ document }) => {
    const card = lit(document, "characterHeaderCard");
    assert.ok(card.classList.contains("character-header"));
    assert.ok(card.textContent.includes("Ala"));
    const equipment = lit(document, "characterEquipment");
    assert.ok(equipment.classList.contains("character-tab"));
    assert.equal(equipment.hidden, false);
    assert.ok(
      equipment.textContent.includes("Ręka główna"),
      "the mark holds the content of the tab, the tiles of the gear",
    );
    const pick = lit(document, "characterPickMap");
    assert.equal(pick.tagName, "A");
    assert.equal(pick.textContent, "Wybierz mapę →");
    assert.ok(card.contains(pick), "the button of the card stands in the card");
  });
});

// Catches a mark kept where the screen shows no „Wybierz mapę →”: the third step would light up nothing.
test("a character in an earning loop has no „Wybierz mapę →” to mark", async () => {
  // decision: D-520 "The steps of the first visit of Siedziba, Postać and Mapy (D-482) stand at the first visit of that screen, and once the hints are brought back (D-280) at its next visit, at which each of them can stand as the game gives it — on Siedziba and on Mapy where a character is at the camp, on Postać where the character the screen shows is at the camp — and they stand during a visit too, once that comes true; until they stand they do not count as shown."
  const looping = completedByAll({
    ...idle(),
    solvedMaps: ["forestEdge", "forest"],
  });
  await onScreen(
    looping,
    async ({ store, document, hints, draw }) => {
      assert.equal(lit(document, "characterPickMap"), null);
      assert.equal(
        hints.standing(),
        null,
        "no step stands at a character away",
      );
      assert.equal(frameOf(document), null);
      await doing(() => store.act((take) => take(stopLoop(store.get(), 1))));
      await draw();
      assert.equal(
        lit(document, "characterPickMap")?.textContent,
        "Wybierz mapę →",
        "the mark stands once the character is back at the camp",
      );
    },
    { prepare: (store) => store.startLoop(SENT) },
  );
});

// Catches the step „Wyposażenie” drawn over a hidden tab, or never drawn because the tab the player had picked
// stays: the path would stop at its second step.
test("the step „Wyposażenie” picks its tab when „Umiejętności” is picked, and the tab stays picked after the steps", async () => {
  // decision: D-522 "The step „Wyposażenie” of the first visit of Postać, where the tab „Wyposażenie” is not picked, first picks it, and after the steps that tab stays picked: the tutorial does not bring back the tab the player had picked before."
  const looping = completedByAll({
    ...idle(),
    solvedMaps: ["forestEdge", "forest"],
  });
  await onScreen(
    looping,
    async ({ store, hints, document, draw }) => {
      // The player picks the tab „Umiejętności” while Ala is away, so no step stands.
      await press(tabOf(document, "Umiejętności"));
      assert.deepEqual(pickedTabOf(document), ["Umiej"]);
      // Ala comes back to the camp: the steps stand, the first at the header card.
      await doing(() => store.act((take) => take(stopLoop(store.get(), 1))));
      await draw();
      assert.deepEqual(hints.standing(), { id: "characterSteps", step: 0 });
      assert.equal(textOf(document, ".tutorial-step-title"), "To jest Ala");
      assert.deepEqual(
        pickedTabOf(document),
        ["Umiej"],
        "the first step leaves the tab as the player had it",
      );
      await press(buttonOf(document, "Dalej"));
      assert.equal(textOf(document, ".tutorial-step-title"), "Wyposażenie");
      assert.equal(
        textOf(document, ".tutorial-step-heading"),
        "Samouczek · 2 z 3",
      );
      assert.deepEqual(pickedTabOf(document), ["Wypos"]);
      assert.equal(lit(document, "characterEquipment").hidden, false);
      await press(buttonOf(document, "Dalej"));
      assert.equal(
        textOf(document, ".tutorial-step-title"),
        "Wyślij ją na wyprawę",
      );
      await press(buttonOf(document, "Rozumiem"));
      assert.deepEqual(store.get().hints.shown, [
        "skillsWindow",
        "characterSteps",
      ]);
      assert.equal(frameOf(document), null);
      assert.deepEqual(
        pickedTabOf(document),
        ["Wypos"],
        "the tab stays as the step picked it",
      );
      // After the steps the player's pick is the player's again.
      await press(tabOf(document, "Umiejętności"));
      assert.deepEqual(pickedTabOf(document), ["Umiej"]);
    },
    { prepare: (store) => store.startLoop(SENT) },
  );
});

// Catches a screen that picks „Wyposażenie” at every step and not at that step alone, so the player's own pick
// of a tab could not stand while a step of the path stands.
test("the first step, at the header card, leaves the tab as it is", async () => {
  // decision: D-522 "The step „Wyposażenie” of the first visit of Postać, where the tab „Wyposażenie” is not picked, first picks it, and after the steps that tab stays picked: the tutorial does not bring back the tab the player had picked before."
  await onScreen(idle(), async ({ hints, document }) => {
    assert.deepEqual(hints.standing(), { id: "characterSteps", step: 0 });
    await press(tabOf(document, "Umiejętności"));
    assert.deepEqual(pickedTabOf(document), ["Umiej"]);
    assert.equal(textOf(document, ".tutorial-step-title"), "To jest Ala");
    await press(buttonOf(document, "Pomiń"));
    assert.deepEqual(
      pickedTabOf(document),
      ["Umiej"],
      "a skip of the steps does not pick the tab either",
    );
  });
});
