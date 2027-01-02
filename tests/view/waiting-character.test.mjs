// A character whose earning loop waits for its whole set (D-179) in the view: it looks as one at the camp
// (D-447, D-389) and still cannot be sent (D-329). The screens are the real entries of Siedziba and of Postać
// built in the real store of the game state, with its real tracker of the hints, on jsdom through
// tests/view/page-document.mjs (D-264). The colours of the frame and of the dot are the stylesheet's, so
// a case reads the class that picks them.
import { assert, inAct, withPage } from "./page-document.mjs";
import { mock, test } from "node:test";
import { HINTS, WINDOW_KIND } from "../../dist/browser/sim/data/hints.js";
import { createCharacter, setProgram } from "../../dist/browser/sim/game.js";
import { startLoop } from "../../dist/browser/sim/loop.js";
import {
  campFigures,
  NO_CAMP_MEMORY,
  readCamp,
} from "../../dist/browser/view/camp-figures.js";
import { campDrawing } from "../../dist/browser/view/camp-picture.js";
import { createCharacterEntry } from "../../dist/browser/view/character-entry.js";
import {
  inCamp,
  statusLine,
} from "../../dist/browser/view/character-status.js";
import { createHeadquartersEntry } from "../../dist/browser/view/headquarters-entry.js";
import { firstPick, takesPick } from "../../dist/browser/view/send-lines.js";
import { createStateStore } from "../../dist/browser/view/state-store.js";
import { campEntry, under } from "../sim/camp-fixture.mjs";
import { programFromRules } from "../sim/program-fixture.mjs";
import {
  completedByAll,
  newKnowingGame,
} from "../sim/understanding-fixture.mjs";

const CLOCK_MS = 1_760_000_000_000;
const HEADQUARTERS = { kind: "headquarters" };
const CHARACTER_1 = { kind: "character", characterId: 1 };
const WINDOWS_SHOWN = Object.keys(HINTS).filter(
  (id) => HINTS[id].kind === WINDOW_KIND,
);

/**
 * Ala (1), making a rope at the camp, in a loop on Las that waits for a stick the chest does not hold;
 * with `others`, more characters at the camp, free to be sent.
 */
function waitingGame(...others) {
  const program = {
    ...programFromRules(),
    tripPlan: {
      take: [{ item: "stick", count: 1 }],
      bring: [],
      waitForAll: true,
    },
  };
  let state = setProgram(newKnowingGame(), program).state;
  for (const name of ["Ala", ...others])
    state = createCharacter(state, name, "elementalMage").state;
  const atWork = campEntry({
    satiety: 55,
    natureEnergy: 10,
    current: under({ kind: "craft", item: "rope" }, 30, 20),
  });
  state = completedByAll({
    ...state,
    solvedMaps: ["forestEdge", "forest"],
    camp: { ...state.camp, characters: { 1: atWork } },
    team: { ...state.team, chest: { pieces: {} } },
  });
  // The windows of what a knowing game opens count as shown: a window standing would hide any step.
  state = { ...state, hints: { ...state.hints, shown: WINDOWS_SHOWN } };
  return startLoop(state, { mapId: "forest", characterId: 1 }, CLOCK_MS).state;
}

/** Runs `body` with the screen of `entryOf` at `address`, built on `state` as the registry builds it. */
async function onScreen(state, entryOf, address, body) {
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
    let instance = null;
    try {
      await inAct(async () => {
        store.hints.moved(address, true);
        instance = entryOf({ store }).build(null, address);
        document.body.append(instance.element);
        instance.placed?.(address);
      });
      await body({ hints: store.hints, document });
    } finally {
      await inAct(async () => instance?.dispose());
      store.dispose();
      mock.timers.reset();
      date.mock.restore();
      now.mock.restore();
    }
  });
}

const textOf = (document, selector) =>
  document.querySelector(selector)?.textContent ?? null;

const texts = (document, selector) =>
  [...document.querySelectorAll(selector)].map((one) => one.textContent);

// Catches a character read as away because it has a loop, and one that can be sent because it is at
// the camp.
test("a waiting character is at the camp and takes no pick", () => {
  // decision: D-447 "A character whose earning loop waits for the things of its list „Zabierz” (D-179) is at the camp and looks so"
  // decision: D-329 "The player picks one character by a click or tap on its tile, which then stands framed in `selected`, while the tile of a character in an earning loop or in the manual map run (D-55) stands dimmed and takes no pick"
  // decision: D-1690 "Every character at the camp stands on the picture, one whose earning loop waits for the things of its list „Zabierz” (D-179) among them"
  const state = waitingGame("Bela");
  assert.equal(inCamp(state, 1), true);
  assert.equal(statusLine(state, 1), "W obozie · robi: sznury");
  const memory = readCamp(NO_CAMP_MEMORY, state, "entered", CLOCK_MS);
  assert.deepEqual(
    campFigures(memory, CLOCK_MS, { reducedMotion: false }).map(({ id }) => id),
    [1, 2],
  );
  // decision: D-389 "In it stand the characters at the camp, so none on a journey, in a manual map run, going, paused or ended and waiting for „Restart” or „Zakończ”, or in a map run of an earning loop, and one whose earning loop waits for the things of its list „Zabierz” (D-179) too"
  assert.deepEqual(
    campDrawing(state).members.map(({ id }) => id),
    [1, 2],
  );
  assert.equal(takesPick(state, 1), false);
  assert.equal(firstPick(state), 2);
});

// Catches the green frame at a waiting character, „Wybierz mapę →” on its card, and the steps of the
// first visit starting because a waiting character is at the camp.
test("the card of a waiting character has no green frame and no „Wybierz mapę →”, and no step stands at it", async () => {
  // decision: D-447 "A character whose earning loop waits for the things of its list „Zabierz” (D-179) is at the camp and looks so: its card on Siedziba has no frame in `positive`, its dot stands in `text-secondary`"
  // decision: D-447 "It has no „Wybierz mapę →” in either place, and it is not the character at the camp that D-280 and D-330 give that button, nor one at which the steps of D-520 stand."
  await onScreen(
    waitingGame(),
    createHeadquartersEntry,
    HEADQUARTERS,
    ({ hints, document }) => {
      const card = document.querySelector(".team-member");
      assert.equal(card.classList.contains("active"), false);
      assert.deepEqual(texts(document, ".team-member-loop"), [
        "Pętla: Las · czeka na komplet od 0 min · domknięte 0",
      ]);
      assert.deepEqual(texts(document, ".team-member-state"), [
        "W obozie · robi: sznury",
      ]);
      assert.equal(card.textContent.includes("Wybierz mapę"), false);
      assert.equal(card.textContent.includes("Zatrzymaj"), true);
      assert.equal(hints.standing(), null);
    },
  );
});

// Catches the green dot or „Wybierz mapę →” on the screen Postać, and its steps or those of Mapy
// taking a waiting character for one that can be sent.
test("the screen Postać of a waiting character has no green dot and no „Wybierz mapę →”, and no step stands there or on Mapy", async () => {
  // decision: D-447 "It has no „Wybierz mapę →” in either place, and it is not the character at the camp that D-280 and D-330 give that button, nor one at which the steps of D-520 stand."
  await onScreen(
    waitingGame(),
    createCharacterEntry,
    CHARACTER_1,
    ({ hints, document }) => {
      const doing = document.querySelector(".character-screen-doing");
      assert.equal(doing.classList.contains("active"), false);
      assert.equal(
        textOf(document, ".character-screen-state"),
        "Pętla: Las · czeka na komplet od 0 min · domknięte 0",
      );
      assert.equal(
        textOf(document, ".character-header").includes("Wybierz mapę"),
        false,
      );
      assert.equal(hints.standing(), null);
      hints.moved({ kind: "maps" }, true);
      assert.equal(hints.standing(), null);
    },
  );
});
