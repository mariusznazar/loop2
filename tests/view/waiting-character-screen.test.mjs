// The screen Postać of a character whose earning loop waits for its whole set (D-244): the line of its loop
// with the time waited, a line for each missing thing and the line of its work at the camp, and no sentence
// of the loop on the tab of the gear (D-462). The screen is built on jsdom through
// tests/view/page-document.mjs (D-264), on a game state the simulation builds.
import { assert, inAct, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createCharacter, setProgram } from "../../dist/browser/sim/game.js";
import { startLoop } from "../../dist/browser/sim/loop.js";
import { createCharacterScreen } from "../../dist/browser/view/character-screen.js";
import { campEntry, under } from "../sim/camp-fixture.mjs";
import { programFromRules } from "../sim/program-fixture.mjs";
import {
  completedByAll,
  newKnowingGame,
} from "../sim/understanding-fixture.mjs";

const NOW = 1_800_000_000_000;
const MINUTE = 60_000;
const SENTENCE_LOOP =
  "Postać jest w pętli. Zmiana działa od następnego przejścia.";

/**
 * Ala, making a rope at the camp, in a loop on Las whose set is a stick: with a chest of no stick at its
 * start the loop waits, with one it is on its map run. `later` is what the chest holds after the start.
 */
function loopingState({ atStart = {}, later = atStart } = {}) {
  const program = {
    ...programFromRules(),
    tripPlan: {
      take: [{ item: "stick", count: 1 }],
      bring: [],
      waitForAll: true,
    },
  };
  let state = setProgram(newKnowingGame(), program).state;
  state = createCharacter(state, "Ala", "elementalMage").state;
  const atWork = campEntry({
    satiety: 55,
    natureEnergy: 10,
    current: under({ kind: "craft", item: "rope" }, 30, 20),
  });
  state = completedByAll({
    ...state,
    solvedMaps: ["forestEdge", "forest"],
    camp: { ...state.camp, characters: { 1: atWork } },
    team: { ...state.team, chest: { pieces: atStart } },
  });
  const looping = startLoop(state, { mapId: "forest", characterId: 1 }, NOW);
  return {
    ...looping.state,
    team: { ...looping.state.team, chest: { pieces: later } },
  };
}

/** Runs `body` with the screen Postać of the first character of `state`, 125 minutes into its wait. */
async function onScreen(state, body) {
  await withPage(async ({ root }) => {
    const props = { state, nowMs: NOW + 125 * MINUTE, characterId: 1 };
    let screen = null;
    await inAct(() => {
      screen = createCharacterScreen({
        onStop: () => {},
        onPutOn: () => {},
        onTakeOff: () => {},
        props,
      });
      root.append(screen.element);
    });
    try {
      await body({
        root,
        update: (next) => inAct(() => screen.update({ ...props, state: next })),
      });
    } finally {
      await inAct(() => screen.dispose());
    }
  });
}

const texts = (root, selector) =>
  [...root.querySelectorAll(selector)].map((one) => one.textContent);

// Catches a line of the wait left out of the header or out of its order, the button to the maps at a waiting
// character, and the sentence of the loop on the tab of the gear.
test("the screen Postać of a waiting character holds the lines of its card and no sentence of the loop", async () => {
  // decision: D-244 "An earning loop that waits for the things of its list „Zabierz” (D-179) shows in place of that line „Pętla: {mapa} · czeka na komplet od {czas} · domknięte {k}” with „Zatrzymaj”"
  // decision: D-244 "Under it stands a line for each missing thing in the order of the list"
  // decision: D-447 "It has no „Wybierz mapę →” in either place"
  // decision: D-462 "While that earning loop waits for the things of its list „Zabierz” (D-179), the tiles show the gear the character has and that sentence does not stand."
  await onScreen(loopingState(), ({ root }) => {
    assert.deepEqual(texts(root, ".character-screen-state"), [
      "Pętla: Las · czeka na komplet od 2 godz. · domknięte 0",
    ]);
    assert.deepEqual(texts(root, ".character-screen-waited-thing"), [
      "patyk 0 z 1 — nikt tego nie robi ani nie przynosi",
    ]);
    assert.equal(
      root.querySelector(".character-screen-waited > li.warning") !== null,
      true,
    );
    assert.deepEqual(texts(root, ".character-screen-camp"), [
      "W obozie · robi: sznury",
    ]);
    const parts = [
      ".character-screen-state",
      ".character-screen-waited",
      ".character-screen-camp",
    ].map((selector) => root.querySelector(selector));
    for (let index = 1; index < parts.length; index += 1)
      assert.equal(
        (parts[index - 1].compareDocumentPosition(parts[index]) & 4) !== 0,
        true,
        `part ${index} after part ${index - 1}`,
      );
    assert.deepEqual(texts(root, ".character-header-act"), ["Zatrzymaj"]);
    assert.equal(root.textContent.includes("Wybierz mapę"), false);
    assert.equal(root.textContent.includes(SENTENCE_LOOP), false);
  });
});

// Catches things still listed once the set is whole, and the lines of the wait kept, or the sentence of the
// loop left away, once the character is on its map run.
test("a whole set is said in place of the things, and a character on its map run has the sentence of the loop and no line of a wait", async () => {
  // decision: D-244 "Where the whole set is in the chest while the character ends its action, „komplet gotowy, kończy pracę” stands in place of the things."
  // decision: D-462 "At a character in an earning loop the tiles of the gear show the gear set for its next map run, with the sentence „Postać jest w pętli. Zmiana działa od następnego przejścia.” standing above them."
  const whole = loopingState({ later: { stick: 1 } });
  await onScreen(whole, async ({ root, update }) => {
    assert.deepEqual(texts(root, ".character-screen-waited > li"), [
      "komplet gotowy, kończy pracę",
    ]);
    const away = loopingState({ atStart: { stick: 1 } });
    assert.equal(away.loops[1].run === null, false, "precondition: on its map");
    await update(away);
    assert.equal(
      root.querySelector(".character-gear-note")?.textContent ?? null,
      SENTENCE_LOOP,
    );
    assert.equal(
      root.querySelector(".character-screen-waited, .character-screen-camp"),
      null,
    );
  });
});
