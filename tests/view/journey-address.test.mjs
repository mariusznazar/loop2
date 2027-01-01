// The two screens of a journey in the game view (D-281, D-1474): which of them an address or the save
// opens. The view is built as the page builds it, on jsdom through tests/view/page-document.mjs
// (D-264); these cases prove which screen shows and what the address holds, never how it looks.
import { assert, inAct } from "./page-document.mjs";
import {
  byClass,
  fakeAddress,
  heldClient,
  onPage,
  pageDocument,
  shown,
  shownScreen,
} from "./page-setup.mjs";
import { test } from "node:test";
import { createGameView } from "../../dist/browser/view/game-view.js";
import { send } from "../../dist/browser/sim/game.js";
import { atCamp, setOff, T, tripProgram } from "../sim/journey-fixture.mjs";

/** The game of `atCamp`, where the characters 1 and 2 stand at the camp and no outing goes on. */
const camp = () => atCamp(tripProgram({}));

/** The same game with the journeys open: „Głębszy las” is solved (D-1471). */
const open = () => ({
  ...camp(),
  solvedMaps: ["forestEdge", "forest", "forestDeep"],
});

/** The game in the page, built as `entry` says at an address holding `hash`. */
async function gameAt(state, hash, entry = "address") {
  const address = fakeAddress(hash);
  const view = await inAct(() =>
    createGameView({
      client: heldClient().client,
      accountId: "1",
      state,
      revision: 1,
      address,
      entry,
      onScreen: () => {},
      onConflict: () => {},
      onOutdated: () => {},
      onSignedOut: () => {},
    }),
  );
  pageDocument().body.append(view.element);
  return { view, address };
}

/** The screen that shows, the two of a journey by their own class and the name each bears. */
function screenShown() {
  const page = pageDocument().body;
  for (const [className, name, title] of [
    ["journey-page-screen", "journeyPage", "h2"],
    ["journey-screen", "journey", ".run-header-map"],
  ]) {
    const [element] = byClass(page, className);
    if (element !== undefined && shown(element)) {
      assert.equal(element.querySelector(title)?.textContent, "Podróż", name);
      return name;
    }
  }
  return shownScreen(page);
}

/** Builds the game, gives the screen it shows with the address it holds, and takes it down. */
async function landed(state, hash, entry) {
  let found;
  await onPage(async () => {
    const { view, address } = await gameAt(state, hash, entry);
    found = [screenShown(), address.hash()];
    await inAct(() => view.dispose());
  });
  return found;
}

// Catches a sign-in, or a reload with no fragment, that leaves a player with a journey alone in
// Siedziba, and one where the journey takes the place of the map run.
test("a game loaded with no fragment opens the map run where there is one and the journey where there is only a journey", async () => {
  // decision: D-1474 "Where D-96 leads after signing in, and after a reload at an address with no fragment, to Siedziba or to a manual map run, a saved game state that holds a journey and no manual map run leads to the screen of the journey."
  const journey = setOff(camp());
  const both = send(journey, { mapId: "forest", characterId: 2 }, T).state;
  assert.ok(both.run && both.journey, "precondition: both outings stand");
  for (const entry of ["sign-in", "address"]) {
    assert.deepEqual(
      await landed(journey, "", entry),
      ["journey", "#/postac/1/podroz"],
      entry,
    );
    assert.deepEqual(
      await landed(both, "", entry),
      ["run", "#/postac/2/przejscie"],
      entry,
    );
    assert.deepEqual(
      await landed(camp(), "", entry),
      ["headquarters", "#/"],
      entry,
    );
  }
});

// Catches a page of a journey that opens before the journeys do, or never opens.
test("#/mapy/podroz opens the page of a journey, and Siedziba before the journeys are open", async () => {
  // invariant: page-address-fragment
  // decision: D-281 "`#/mapy/podroz` names the page of a journey, and `#/postac/{n}/podroz` the screen of the journey of the character of the number {n}."
  assert.deepEqual(await landed(open(), "#/mapy/podroz"), [
    "journeyPage",
    "#/mapy/podroz",
  ]);
  const closed = { ...camp(), solvedMaps: ["forestEdge", "forest"] };
  assert.deepEqual(await landed(closed, "#/mapy/podroz"), [
    "headquarters",
    "#/",
  ]);
});

// Catches a screen of a journey that opens for a character who is on none.
test("#/postac/{n}/podroz opens the journey of that character, else the character's screen, else Siedziba", async () => {
  // invariant: page-address-fragment
  // decision: D-281 "`#/mapy/podroz` names the page of a journey, and `#/postac/{n}/podroz` the screen of the journey of the character of the number {n}."
  // decision: D-281 "With no journey of that character, `#/postac/{n}/podroz` opens the screen Postać of that character."
  const journey = setOff(camp());
  assert.deepEqual(await landed(journey, "#/postac/1/podroz"), [
    "journey",
    "#/postac/1/podroz",
  ]);
  assert.deepEqual(await landed(journey, "#/postac/2/podroz"), [
    "character",
    "#/postac/2",
  ]);
  assert.deepEqual(await landed(journey, "#/postac/9/podroz"), [
    "headquarters",
    "#/",
  ]);
});

// Catches a screen of a journey that stays on the page after the player leaves it.
test("the browser's back and forward move between the two screens of a journey, each taken down on leaving", async () => {
  // decision: D-281 "`#/mapy/podroz` names the page of a journey, and `#/postac/{n}/podroz` the screen of the journey of the character of the number {n}."
  await onPage(async () => {
    const { view, address } = await gameAt(setOff(open()), "#/postac/1/podroz");
    await inAct(() => address.follow("#/mapy/podroz"));
    assert.equal(screenShown(), "journeyPage");
    assert.equal(byClass(view.element, "journey-screen").length, 0);
    await inAct(() => address.back());
    assert.equal(screenShown(), "journey");
    assert.equal(byClass(view.element, "journey-page-screen").length, 0);
    await inAct(() => view.dispose());
  });
});
