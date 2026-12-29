// The screen Siedziba in the tutorial (D-482, D-520): what the screen marks for the steps of the first visit, and
// that the steps stand right after „Załóż” of the first character. The screen is the real entry of Siedziba built
// in the real store of the game state, with the real tracker and the real layer of the tutorial over it, on jsdom
// through tests/view/page-document.mjs (D-264); what the controls look like and where the frame stands is not
// proved here, since jsdom lays nothing out (D-88).
import { assert, inAct, press, typeInto, withPage } from "./page-document.mjs";
import { mock, test } from "node:test";
import { createCharacter, newGame } from "../../dist/browser/sim/game.js";
import { createHeadquartersEntry } from "../../dist/browser/view/headquarters-entry.js";
import { createStateStore } from "../../dist/browser/view/state-store.js";
import { createTutorialLayer } from "../../dist/browser/view/tutorial-layer.js";
import {
  completedByAll,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const CLOCK_MS = 1_760_000_000_000;
const SENT = { mapId: "forest", characterId: 1 };
const HEADQUARTERS = { kind: "headquarters" };

/** Ala alone at the camp of a new game. */
const idle = () => createCharacter(withEdgeSolved(newGame()), "Ala").state;

/** Ala, who a loop is started for, and Bela at the camp: the first character that takes a pick is Bela. */
const alaAwayBelaHome = () =>
  createCharacter(
    completedByAll({
      ...createCharacter(withEdgeSolved(newGame()), "Ala").state,
      solvedMaps: ["forestEdge", "forest"],
    }),
    "Bela",
  ).state;

/** Does `action`, then gives the page's continuations their turns, all inside React's act. */
function doing(action) {
  let result;
  return inAct(async () => {
    result = await action();
    for (let round = 0; round < 8; round += 1) await Promise.resolve();
  }).then(() => result);
}

/**
 * Runs `body` with the store built on `state`, the real entry of Siedziba built as the registry builds it after
 * telling the tracker of the entry, and the layer of the tutorial over the element the screen stands in.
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
          screen: () => HEADQUARTERS,
        });
        prepare(store);
        store.hints.moved(HEADQUARTERS, true);
        instance = createHeadquartersEntry({ store }).build(null, HEADQUARTERS);
        gameElement.append(instance.element);
        instance.placed?.(HEADQUARTERS);
      });
      await body({
        store,
        hints: store.hints,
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

const lit = (document, name) =>
  document.querySelector(`[data-tutorial="${name}"]`);

// Catches a mark put on another element than the one the step lights up, or one missing: the step would stand
// over the whole screen, over a part of it or not at all.
test("the screen marks the content of the tab „Drużyna”, the button of the tab „Skrzynka” and „Wybierz mapę →” on the card for the steps", async () => {
  // decision: D-482 "At the first visit of Siedziba, Postać and Mapy and at the first map run of the game, steps lead over the screen one after another, each lighting up one element on the dimmed screen, with the number of the step, a button that goes on and one that skips the steps of that screen; a window stands in the middle of the screen before the steps of the first map run, at the first bracket of a condition, for an archetype met on a map (D-1019) and when a part of the game first opens, such as the skills, with a button that leads into that part; at a later moment, such as a discovery, a chill, the campfire, a change of the copy or a program rule that cannot start, one step stands at the element it speaks of."
  await onScreen(idle(), ({ document }) => {
    const team = lit(document, "headquartersTeam");
    assert.ok(team.classList.contains("headquarters-team"));
    assert.ok(team.textContent.includes("Ala"), "the mark holds the cards");
    const tab = lit(document, "headquartersChestTab");
    assert.equal(tab.tagName, "BUTTON");
    assert.ok(tab.textContent.startsWith("Skrzynka"));
    assert.ok(tab.closest(".tabs"), "the mark stands on the tab, not its bar");
    const pick = lit(document, "headquartersPickMap");
    assert.equal(pick.tagName, "A");
    assert.equal(pick.textContent, "Wybierz mapę →");
    assert.ok(pick.closest(".team-member").textContent.includes("Ala"));
    assert.equal(
      document.querySelectorAll('[data-tutorial="headquartersPickMap"]').length,
      1,
    );
  });
});

// Catches the mark of „Wybierz mapę →” put on the card of a character who is away, where no such button stands,
// or on every card: the third step would light up nothing or the wrong card.
test("„Wybierz mapę →” is marked on the first character that is at the camp, not on one in an earning loop", async () => {
  // decision: D-520 "The steps of the first visit of Siedziba, Postać and Mapy (D-482) stand at the first visit of that screen, and once the hints are brought back (D-280) at its next visit, at which each of them can stand as the game gives it — on Siedziba and on Mapy where a character is at the camp, on Postać where the character the screen shows is at the camp — and they stand during a visit too, once that comes true; until they stand they do not count as shown."
  await onScreen(
    alaAwayBelaHome(),
    ({ document }) => {
      const pick = lit(document, "headquartersPickMap");
      assert.equal(pick.textContent, "Wybierz mapę →");
      const card = pick.closest(".team-member");
      assert.ok(card.textContent.includes("Bela"));
      assert.ok(!card.textContent.includes("Ala"));
    },
    { prepare: (store) => store.startLoop(SENT) },
  );
});

// Catches steps standing over a camp with no character, or standing only after a reload or a change of screen:
// the player who founds the first character would see nothing at the first visit.
test("an empty team has no step, and the steps stand right after „Załóż” of the first character", async () => {
  // decision: D-520 "The steps of the first visit of Siedziba, Postać and Mapy (D-482) stand at the first visit of that screen, and once the hints are brought back (D-280) at its next visit, at which each of them can stand as the game gives it — on Siedziba and on Mapy where a character is at the camp, on Postać where the character the screen shows is at the camp — and they stand during a visit too, once that comes true; until they stand they do not count as shown."
  await onScreen(newGame(), async ({ store, hints, document, draw }) => {
    assert.equal(
      textOf(document, ".headquarters-empty"),
      "Drużyna nie ma jeszcze postaci.",
    );
    assert.equal(lit(document, "headquartersPickMap"), null);
    assert.equal(hints.standing(), null);
    assert.equal(frameOf(document), null);
    assert.deepEqual(store.get().hints.shown, []);

    await typeInto(document.querySelector(".team-add.open input"), "Ala");
    await press(buttonOf(document, "Załóż"));
    await draw();
    assert.deepEqual(hints.standing(), { id: "headquartersSteps", step: 0 });
    assert.equal(textOf(document, ".tutorial-step-title"), "Drużyna");
    assert.equal(
      textOf(document, ".tutorial-step-heading"),
      "Samouczek · 1 z 3",
    );
    await press(buttonOf(document, "Dalej"));
    assert.equal(textOf(document, ".tutorial-step-title"), "Skrzynka");
    await press(buttonOf(document, "Dalej"));
    assert.equal(textOf(document, ".tutorial-step-title"), "Pierwsza wyprawa");
    await press(buttonOf(document, "Rozumiem"));
    assert.deepEqual(store.get().hints.shown, ["headquartersSteps"]);
    assert.equal(frameOf(document), null);
  });
});
