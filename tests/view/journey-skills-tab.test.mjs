// The tab „Umiejętności” of the screen Postać at a character on a journey (D-200, D-492, D-287) on jsdom
// through tests/view/page-document.mjs (D-264): „Kup” acts while the journey goes on, paused or not, and
// „Cofnij” stays inactive until it ends, with the sentence that says so while it goes on and none once it
// has ended. Real focus order and rendering are the browser check's (D-88).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import {
  buyBranch,
  takeBackBranch,
} from "../../dist/browser/sim/branch-ranks.js";
import { createCharacterScreen } from "../../dist/browser/view/character-screen.js";
import {
  atCamp,
  setOff,
  T,
  tripProgram,
  withJourney,
} from "../sim/journey-fixture.mjs";
import { setJourneyPaused } from "../../dist/browser/sim/journey.js";

const TRAVELLER = 1;
// A branch of three ranks, so that a rank bought still leaves a rank to buy beside the take-back case.
const BRANCH = "practicedStep";
const BUY_LABEL = "Kup: Wprawny krok";
const TAKE_BACK_LABEL = "Cofnij: Wprawny krok";
const SENTENCE =
  "Postać jest w podróży. Kupiony stopień działa od razu, a cofnąć go można dopiero po podróży.";

/** The journey of „Ala” (1) going on from the camp, with 200 practice in exploration, which she predisposes to. */
function travelling() {
  const state = setOff(atCamp(tripProgram({})));
  return {
    ...state,
    team: {
      ...state.team,
      characters: state.team.characters.map((character) =>
        character.id === TRAVELLER
          ? {
              ...character,
              skills: {
                ...character.skills,
                exploration: { practice: 200, ranks: {} },
              },
            }
          : character,
      ),
    },
  };
}

/** The journey of `state` that has ended, by completion at the camp, as the journey tests end one. */
const ended = (state) =>
  withJourney(state, { minute: 20, completion: { minute: 20 } });

const buttonLabelled = (root, label) =>
  [...root.querySelectorAll("button")].find(
    (button) => button.getAttribute("aria-label") === label,
  );
const noteOf = (root) =>
  root.querySelector(".character-screen-skills-note")?.textContent;

/**
 * Mounts the screen Postać of „Ala” on `start`, opens the tree of exploration and hands the screen the
 * real purchase and take-back of the simulation, so the state the screen shows is the one the game keeps.
 * Returns the page's `game` that the cases read, and the calls the screen handed the page.
 */
async function mountGame({ root }, start) {
  const game = { state: start, calls: [] };
  let screen = null;
  await inAct(() => {
    screen = createCharacterScreen({
      onBuy: (branch) => {
        game.calls.push(["buy", branch]);
        game.state = buyBranch(game.state, TRAVELLER, branch).state;
      },
      onStop: () => {},
      onTakeBack: (branch) => {
        game.calls.push(["takeBack", branch]);
        game.state = takeBackBranch(game.state, TRAVELLER, branch).state;
      },
      props: { state: game.state, nowMs: T, characterId: TRAVELLER },
    });
    root.append(screen.element);
  });
  await press(buttonLabelled(root, "Eksploracja"));
  game.screen = screen;
  game.redraw = () =>
    inAct(() =>
      screen.update({ state: game.state, nowMs: T, characterId: TRAVELLER }),
    );
  return game;
}

// Catches „Kup” left inactive at a character on a journey that goes on, a purchase that never reaches the
// journey's own skills, and a take-back allowed before the journey ends.
test("„Kup” buys a rank that acts in the journey going on, and „Cofnij” is inactive with the sentence that says why", async () => {
  // decision: D-200 "A character on a journey gets a branch rank bought at any moment of the journey, paused or not"
  // decision: D-492 "While a journey of the character goes on, paused or not, the game takes back none of its ranks"
  await withPage(async (page) => {
    const game = await mountGame(page, travelling());
    assert.equal(buttonLabelled(page.root, BUY_LABEL).disabled, false);
    assert.equal(noteOf(page.root), SENTENCE);
    await press(buttonLabelled(page.root, BUY_LABEL));
    assert.deepEqual(game.calls, [["buy", BRANCH]]);
    await game.redraw();
    assert.equal(
      game.state.journey.character.skills.exploration.ranks[BRANCH],
      1,
      "the rank bought acts in the journey from the next minute",
    );
    assert.equal(buttonLabelled(page.root, TAKE_BACK_LABEL).disabled, true);
    assert.equal(noteOf(page.root), SENTENCE);
    await inAct(() => game.screen.dispose());
  });
});

// Catches „Cofnij” open in a paused journey, where the game refuses the take-back, and a sentence missing
// while the pause holds the journey.
test("a paused journey keeps „Kup” active, „Cofnij” inactive and the sentence standing", async () => {
  // decision: D-492 "While a journey of the character goes on, paused or not, the game takes back none of its ranks, though a rank can be bought then"
  await withPage(async (page) => {
    const bought = buyBranch(travelling(), TRAVELLER, BRANCH).state;
    const paused = setJourneyPaused(bought, true).state;
    assert.equal(paused.journey.paused, true);
    const game = await mountGame(page, paused);
    assert.equal(buttonLabelled(page.root, BUY_LABEL).disabled, false);
    assert.equal(buttonLabelled(page.root, TAKE_BACK_LABEL).disabled, true);
    assert.equal(noteOf(page.root), SENTENCE);
    await inAct(() => game.screen.dispose());
  });
});

// Catches a journey that has ended still holding the sentence or the take-back closed, and a take-back
// that the simulation would refuse after the end.
test("an ended journey takes a rank back, with no sentence standing", async () => {
  // decision: D-492 "The player takes back the last bought rank of a branch with a control at that branch on the screen Postać, at any moment the game allows the purchase of a rank (D-200)"
  // decision: D-287 "In the tab „Umiejętności” it says, while that journey goes on, „Postać jest w podróży. Kupiony stopień działa od razu, a cofnąć go można dopiero po podróży.”, and once the journey has ended that tab says nothing of it."
  await withPage(async (page) => {
    const bought = buyBranch(travelling(), TRAVELLER, BRANCH).state;
    const game = await mountGame(page, ended(bought));
    assert.equal(noteOf(page.root), undefined, "no sentence once it has ended");
    assert.equal(buttonLabelled(page.root, BUY_LABEL).disabled, false);
    assert.equal(buttonLabelled(page.root, TAKE_BACK_LABEL).disabled, false);
    await press(buttonLabelled(page.root, TAKE_BACK_LABEL));
    assert.deepEqual(game.calls, [["takeBack", BRANCH]]);
    await game.redraw();
    assert.equal(
      game.state.team.characters[0].skills.exploration.ranks[BRANCH],
      undefined,
      "the rank taken back leaves the character's skills",
    );
    await inAct(() => game.screen.dispose());
  });
});
