// A journey in a real browser, in both layouts: the character sets off from the page of a journey, and
// neither the page, nor the screen, nor the window at the end scrolls sideways or lets a text out of its
// frame. The screen of a journey under way is measured with the other screens in screen-layout.test.mjs;
// here stand the computer layout's texts, which that file does not read, and the two ways a journey ends.
import assert from "node:assert/strict";
import { test } from "node:test";
import { HINTS } from "../../dist/browser/sim/data/hints.js";
import { BRANCHES, SKILLS } from "../../dist/browser/sim/data/skills.js";
import {
  advanceJourney,
  setJourneyPaused,
  settleJourneyDeath,
} from "../../dist/browser/sim/journey.js";
import { knownTeam } from "./known-game.mjs";
import {
  LAYOUTS,
  openGame,
  OPEN_SCREEN,
  settled,
  withLocalGame,
} from "./local-game.mjs";
import { chosen, measure, openTabs, SCREENS } from "./screens.mjs";
import {
  aboutToEnter,
  always,
  atCamp,
  setOff,
  T,
  toItsEnd,
  tripProgram,
} from "../sim/journey-fixture.mjs";

/** Fails where the page scrolls sideways or a text of it stands outside its frame. */
async function inItsPlace(page, where) {
  await settled(page);
  const { scrollsToTheSide, textOverItsFrame } = await measure(page);
  assert.equal(scrollsToTheSide, false, `${where}: the page scrolls sideways`);
  assert.deepEqual(textOverItsFrame, [], `${where}: a text over its frame`);
}

// The hints are shown, so no tutorial layer covers a screen.
const shown = (state) => ({
  ...state,
  hints: { shown: Object.keys(HINTS), restored: false },
});

const gone = setOff(atCamp(tripProgram({}, always({ kind: "wander" }))), T, 1);
const camp = { q: 0, r: 0 };
/**
 * A journey some minutes under way, put one minute short of the camp and played to its end: the return.
 * The minutes let the step it is in have begun within the journey, as a saved game state must say.
 */
const under = advanceJourney(gone, 10).state;
const returned = toItsEnd(aboutToEnter(under, 1, { q: 1, r: 0 }, camp)).last;
/** A journey that never turns back, played to the death and settled. */
const died = settleJourneyDeath(toItsEnd(gone).last, T).state;

/** A branch of the first tier whose first rank costs one point. */
const branch = Object.values(BRANCHES).find(
  ({ tier, costs }) => tier === 1 && costs[0] === 1,
);
const tree = SKILLS[branch.skill];

/** A paused journey of a character with exactly one point to spend, in the tree of `branch`. */
function onePointOnAJourney() {
  const known = knownTeam();
  const [character] = known.team.characters;
  const skills = {
    ...character.skills,
    [branch.skill]: { practice: tree.thresholds[0], ranks: {} },
  };
  const state = {
    ...known,
    team: { ...known.team, characters: [{ ...character, skills }] },
  };
  return shown(setJourneyPaused(setOff(state), true).state);
}

const players = {};
const game = withLocalGame(async () => {
  for (const [name, state] of Object.entries({
    // A journey stays once set off, so each layout has a player of its own.
    computer: knownTeam(),
    phone: knownTeam(),
    returned: shown(returned),
    died: shown(died),
    buying: onePointOnAJourney(),
  })) {
    players[name] = await game.newPlayer();
    await players[name].putState(state);
  }
});

for (const layout of Object.keys(LAYOUTS)) {
  // Catches a button that sends nobody, and a part of the page or of the screen wider than its place.
  test(`a character sets off from the page of a journey, and both screens stay in place in the ${layout} layout`, async () => {
    // decision: D-396 "In the phone layout every screen fits the width of the window with no scroll to the side and no text over the border of its frame, and everything the game offers is done by touch."
    await game.onPage({ layout, player: players[layout] }, async ({ page }) => {
      await openGame(page, game.origin(), SCREENS.journeyPage);
      await inItsPlace(page, "the page of a journey");
      await page.getByRole("button", { name: /^Wyrusz jako/ }).click();
      await page.locator(`${OPEN_SCREEN}.journey-screen`).waitFor();
      const tabs = openTabs(page);
      await tabs.first().waitFor();
      for (let index = 0; index < (await tabs.count()); index += 1) {
        const tab = tabs.nth(index);
        await tab.click();
        await chosen(page, tab);
        await inItsPlace(page, `the screen of a journey, tab ${index + 1}`);
      }
    });
  });

  // Catches a line of the window at the end of a journey wider than the window.
  for (const end of ["returned", "died"])
    test(`the window of a journey that ${end} stays in place in the ${layout} layout`, async () => {
      // decision: D-396 "In the phone layout every screen fits the width of the window with no scroll to the side and no text over the border of its frame, and everything the game offers is done by touch."
      await game.onPage({ layout, player: players[end] }, async ({ page }) => {
        await openGame(page, game.origin(), {
          kind: "journey",
          characterId: 1,
        });
        await page.getByRole("dialog").waitFor();
        await inItsPlace(page, `the end window of a journey that ${end}`);
      });
    });
}

// Catches the focus left on the page when „Kup” closes while „Cofnij” is closed by the journey, which
// only a real browser shows: it takes the focus from a button that disables itself.
test("the last point spent on a journey leaves the focus on the collapser of the tree", async () => {
  await game.onPage(
    { layout: "computer", player: players.buying },
    async ({ page }) => {
      await openGame(page, game.origin(), SCREENS.character);
      const tab = openTabs(page).filter({ hasText: "Umiejętności" });
      await tab.click();
      await chosen(page, tab);
      const screen = page.locator(OPEN_SCREEN);
      const collapser = screen.getByRole("button", {
        name: tree.name,
        exact: true,
      });
      await collapser.click();
      const buy = screen.getByRole("button", { name: `Kup: ${branch.name}` });
      const takeBack = screen.getByRole("button", {
        name: `Cofnij: ${branch.name}`,
      });
      await buy.focus();
      await page.keyboard.press("Enter");
      await page.waitForFunction(
        (button) => button.disabled,
        await buy.elementHandle(),
      );
      assert.equal(await takeBack.isDisabled(), true, "„Cofnij” stays closed");
      assert.equal(
        await collapser.evaluate(
          (button) => button === button.ownerDocument.activeElement,
        ),
        true,
        "the focus stands on the collapser",
      );
    },
  );
});
