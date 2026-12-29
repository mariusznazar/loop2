// The steps 2 and 3 of Mapy on the page of a map (D-482, D-520, D-521, D-329): what the page marks for them and what
// it keeps clear of them, and how the steps go on from the catalogue to the page and end there. The screen is the real
// screen Mapy built in the real store of the game state, with the real tracker and the real layer of the tutorial over
// it, on jsdom through tests/view/page-document.mjs (D-264). The registry of the screens is not built: the case tells
// the tracker of each move of the screen as the registry does, and gives the screen the props of the page it moves to.
// Where the frame of a step stands in a real window, and that it covers neither „Wejdź jako {imię} →” nor the bar of
// the phone, is the browser check's (D-88): jsdom lays nothing out.
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { mock, test } from "node:test";
import { createCharacter, newGame } from "../../dist/browser/sim/game.js";
import { createMapsScreen } from "../../dist/browser/view/maps-screen.js";
import { createStateStore } from "../../dist/browser/view/state-store.js";
import { createTutorialLayer } from "../../dist/browser/view/tutorial-layer.js";

const CLOCK_MS = 1_760_000_000_000;
const CATALOGUE = { kind: "maps" };
const PAGE = { kind: "map", mapId: "forestEdge" };

/** Ala alone at the camp of a new game. */
const fresh = () => createCharacter(newGame(), "Ala").state;

const CONTROLS = {
  pick() {},
  enter() {},
  startLoop() {},
  stop() {},
  judge() {
    throw new Error("these cases judge nothing");
  },
};

/** The props the screen gets at the address of the catalogue (`mapId` null) or of the page of a map. */
const propsOf = (state, mapId) => ({
  state,
  nowMs: CLOCK_MS,
  mapId,
  readRecord: () => null,
  readMapRecord: () => null,
});

/** Does `action`, then gives the page's continuations their turns, all inside React's act. */
function doing(action) {
  let result;
  return inAct(async () => {
    result = await action();
    for (let round = 0; round < 8; round += 1) await Promise.resolve();
  }).then(() => result);
}

/**
 * Runs `body` with the store built on `state`, the real screen Mapy and the layer over it. The player enters the
 * screen at `start` (the catalogue, or the page of a map as after a reload or an address typed). `go(screen, entry)`
 * moves the screen as the registry does: it tells the tracker, then gives the screen the props of the new address.
 */
async function onMaps(state, start, body) {
  await withPage(async ({ window, document }) => {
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
    let screen = null;
    let at = start;
    const addressOf = (place) => (place.kind === "map" ? place.mapId : null);
    try {
      await doing(() => {
        layer = createTutorialLayer({
          game: store,
          gameElement,
          screen: () => at,
        });
        store.hints.moved(start, true);
        screen = createMapsScreen({
          controls: CONTROLS,
          props: propsOf(store.get(), addressOf(start)),
        });
        gameElement.append(screen.element);
      });
      const go = (place, entry) =>
        doing(() => {
          at = place;
          store.hints.moved(place, entry);
          layer.screenMoved();
          screen.update(propsOf(store.get(), addressOf(place)));
        });
      await body({ store, hints: store.hints, window, document, go });
    } finally {
      await doing(() => {
        screen?.dispose();
        layer?.dispose();
      });
      store.dispose();
      mock.timers.reset();
      date.mock.restore();
      now.mock.restore();
    }
  });
}

const frameOf = (document) => document.querySelector(".tutorial-step");

const textOf = (document, selector) =>
  document.querySelector(selector)?.textContent ?? null;

/** The button of the page with the text `label`. */
function buttonOf(document, label) {
  const found = [...document.querySelectorAll("button")].find(
    (button) => button.textContent === label,
  );
  assert.ok(found, `the page holds the button „${label}”`);
  return found;
}

/** The elements of the page that carry the step mark `name`. */
const marked = (document, name) => [
  ...document.querySelectorAll(`[data-tutorial="${name}"]`),
];

/** The steps of the game as the player passes the catalogue: stands on the page of Skraj lasu at step 2. */
async function toTheSecondStep({ hints, document, go }) {
  assert.deepEqual(hints.standing(), { id: "mapsSteps", step: 0 });
  await press(buttonOf(document, "Dalej"));
  await go(PAGE, false);
}

// Catches a mark put on the page that is not the section „Cel” (the whole page, the picture, the card „Teren”), a
// missing mark, or a second one on the page: the step would light up the wrong part or none.
test("the page of a map marks the section „Cel” for step 2 and the card „Wyślij na wyprawę” for step 3", async () => {
  // decision: D-482 "At the first visit of Siedziba, Postać and Mapy and at the first map run of the game, steps lead over the screen one after another, each lighting up one element on the dimmed screen, with the number of the step, a button that goes on and one that skips the steps of that screen; a window stands in the middle of the screen before the steps of the first map run, at the first bracket of a condition, for an archetype met on a map (D-1018) and when a part of the game first opens, such as the skills, with a button that leads into that part; at a later moment, such as a discovery, a chill, the campfire, a change of the copy or a program rule that cannot start, one step stands at the element it speaks of."
  await onMaps(fresh(), PAGE, ({ document }) => {
    const [goal, ...others] = marked(document, "mapGoal");
    assert.equal(others.length, 0, "one element carries the mark");
    assert.equal(textOf(goal, ".map-page-part-name"), "Cel");
    assert.ok(
      goal.querySelector(".map-page-goal"),
      "the mark holds the section",
    );
    const [card, ...more] = marked(document, "mapSendCard");
    assert.equal(more.length, 0, "one element carries the mark");
    assert.equal(textOf(card, ".send-card-heading"), "Wyślij na wyprawę");
    assert.ok(
      card.querySelector(".send-card-tiles"),
      "the mark holds the card",
    );
    assert.equal(
      marked(document, "mapsRegionStrip").length,
      0,
      "the page of a map holds no strip of a region",
    );
  });
});

// Catches a zone kept clear that lacks, so a step could stand over „Wejdź jako {imię} →” or the bar of the phone, which
// stand on the page at all times (D-329); and a zone put on the whole card, which would leave no room for the frame.
test("the page keeps „Wejdź jako {imię} →” and the bar of the phone clear of a step", async () => {
  // decision: D-329 "In the phone layout the card stands last on the page, in its flow, and a bar pinned at the bottom of the screen stands on the page at all times, with the name and the program of the picked character, under the program in `warning` how many of its rules the character will not carry out there (D-1019), and „Wejdź →” in the main look, which does what „Wejdź jako {imię} →” does."
  await onMaps(fresh(), PAGE, ({ document }) => {
    const zones = [...document.querySelectorAll("[data-tutorial-clear]")];
    assert.equal(zones.length, 2);
    const [card, bar] = zones;
    const button = buttonOf(document, "Wejdź jako Ala →");
    assert.ok(card.contains(button), "the first zone holds the main button");
    assert.ok(
      !card.contains(document.querySelector(".send-card-tiles")),
      "the zone is the button's row, not the card",
    );
    assert.ok(bar.classList.contains("maps-phone-bar"));
    assert.ok(
      bar.contains(buttonOf(document, "Wejdź →")),
      "the second zone is the bar with its button",
    );
  });
});

// Catches steps 2 and 3 that do not stand on the page after „Dalej”, a count of the path that restarts on the page, a
// step 3 that has no end, and a path not counted as shown once step 3 is passed.
test("from „Dalej” of step 1 the steps stand on the page as 2 z 3 and 3 z 3 and count as shown once step 3 is passed", async () => {
  // decision: D-521 "„Dalej” of the first step of the first visit of Mapy opens the page of the first map in the order of the catalogue that waits to be solved, and where none waits, the page of Skraj lasu, the first map of the catalogue, and the second and third steps stand on that page; „Pomiń” on the first step leaves the player on the catalogue."
  await onMaps(fresh(), CATALOGUE, async (game) => {
    const { store, hints, document } = game;
    await toTheSecondStep(game);
    assert.deepEqual(hints.standing(), { id: "mapsSteps", step: 1 });
    assert.equal(textOf(document, ".tutorial-step-title"), "Cel mapy");
    assert.equal(
      textOf(document, ".tutorial-step-heading"),
      "Samouczek · 2 z 3",
    );
    assert.deepEqual(store.get().hints.shown, [], "not counted before step 3");
    await press(buttonOf(document, "Dalej"));
    assert.deepEqual(hints.standing(), { id: "mapsSteps", step: 2 });
    assert.equal(textOf(document, ".tutorial-step-title"), "Wyślij postać");
    assert.equal(
      textOf(document, ".tutorial-step-heading"),
      "Samouczek · 3 z 3",
    );
    assert.deepEqual(store.get().hints.shown, [], "not counted before the end");
    await press(buttonOf(document, "Rozumiem"));
    assert.equal(hints.standing(), null);
    assert.equal(frameOf(document), null);
    assert.deepEqual(store.get().hints.shown, ["mapsSteps"]);
  });
});

// Catches „Pomiń” on a step of the page that counts nothing, or counts only the steps passed.
test("„Pomiń” on step 2 counts the steps as shown together and closes them", async () => {
  // decision: D-482 "At the first visit of Siedziba, Postać and Mapy and at the first map run of the game, steps lead over the screen one after another, each lighting up one element on the dimmed screen, with the number of the step, a button that goes on and one that skips the steps of that screen; a window stands in the middle of the screen before the steps of the first map run, at the first bracket of a condition, for an archetype met on a map (D-1018) and when a part of the game first opens, such as the skills, with a button that leads into that part; at a later moment, such as a discovery, a chill, the campfire, a change of the copy or a program rule that cannot start, one step stands at the element it speaks of."
  await onMaps(fresh(), CATALOGUE, async (game) => {
    const { store, hints, document } = game;
    await toTheSecondStep(game);
    await press(buttonOf(document, "Pomiń"));
    assert.equal(hints.standing(), null);
    assert.equal(frameOf(document), null);
    assert.deepEqual(store.get().hints.shown, ["mapsSteps"]);
  });
});

// Catches a visit that begins on the page of a map (a reload in the middle of the steps, an address typed) that shows
// steps over a page without the strip, or counts them as shown; and steps that do not come back from „1 z 3” at the
// catalogue.
test("a visit that begins on the page of a map shows no step, and the steps wait for the catalogue and stand from 1 z 3", async () => {
  // decision: D-520 "The steps of the first visit of Siedziba, Postać and Mapy (D-482) stand at the first visit of that screen, and once the hints are brought back (D-280) at its next visit, at which each of them can stand as the game gives it — on Siedziba and on Mapy where a character is at the camp, on Postać where the character the screen shows is at the camp — and they stand during a visit too, once that comes true; until they stand they do not count as shown."
  await onMaps(fresh(), PAGE, async ({ store, hints, document, go }) => {
    assert.ok(marked(document, "mapGoal").length === 1, "precondition: marked");
    assert.equal(hints.standing(), null);
    assert.equal(frameOf(document), null);
    assert.deepEqual(store.get().hints.shown, []);
    await go(CATALOGUE, true);
    assert.deepEqual(hints.standing(), { id: "mapsSteps", step: 0 });
    assert.equal(
      textOf(document, ".tutorial-step-heading"),
      "Samouczek · 1 z 3",
    );
  });
});

// Catches the steps standing on the page over a camp with nobody in it, where the text of step 3 would not be true.
test("with no character the page of a map shows no step", async () => {
  // decision: D-520 "The steps of the first visit of Siedziba, Postać and Mapy (D-482) stand at the first visit of that screen, and once the hints are brought back (D-280) at its next visit, at which each of them can stand as the game gives it — on Siedziba and on Mapy where a character is at the camp, on Postać where the character the screen shows is at the camp — and they stand during a visit too, once that comes true; until they stand they do not count as shown."
  await onMaps(newGame(), CATALOGUE, async ({ store, hints, document, go }) => {
    await go(PAGE, false);
    assert.equal(hints.standing(), null);
    assert.equal(frameOf(document), null);
    assert.deepEqual(store.get().hints.shown, []);
  });
});
