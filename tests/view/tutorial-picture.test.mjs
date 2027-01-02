// The picture at the top of a window that opens a new part of the game (D-272, D-389, D-482) in React, on jsdom
// through tests/view/page-document.mjs (D-264): the middle of the picture band of the camp, the clearing with the
// fire in the middle, the chest at the right and the character at the left, at twice its pixels and 96 px high, under
// the amber layer of the stylesheet of the tutorial. Its fire burns and stands still under the setting for
// reduced motion by the rule of styles.css; a jsdom test does not show the layout (D-88).
import {
  assert,
  drawnPictures,
  inAct,
  press,
  settle,
  withPage,
} from "./page-document.mjs";
import {
  gameStylesheetNames,
  gameStylesheetText,
} from "./game-stylesheets.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { createCharacter, newGame } from "../../dist/browser/sim/game.js";
import { TutorialPicture } from "../../dist/browser/view/tutorial-picture.js";
import { withEdgeSolved } from "../sim/understanding-fixture.mjs";

/** The new game with one character, „Ala”, who stands at the camp: no map run and no earning loop. */
function oneAtCamp() {
  return createCharacter(withEdgeSolved(newGame()), "Ala").state;
}

/** Draws the picture of the state into the page and hands the page to the case. */
function drawn(state, check) {
  return withPage(async ({ root }) => {
    const reactRoot = createRoot(root);
    await inAct(() =>
      reactRoot.render(createElement(TutorialPicture, { state })),
    );
    try {
      check(root);
    } finally {
      await inAct(() => reactRoot.unmount());
    }
  });
}

// Catches a picture drawn at a size other than the band's: the band is a picture of 672 × 48 px drawn at
// twice its pixels, so the window's picture is 1344 px wide and 96 px high (D-389); a picture of another height
// stands in the window at the wrong size.
test("the picture of a window is the band of the camp at twice its pixels, 96 px high", async () => {
  // decision: D-389 "The picture at the top of a window of the tutorial that opens a new part of the game (D-272) is a picture band of the camp, about 96 px high"
  await drawn(oneAtCamp(), (root) => {
    const picture = root.querySelector(".tutorial-picture");
    assert.ok(picture, "the window's picture stands on the page");
    const camp = picture.querySelector(".camp");
    assert.ok(camp, "the band of the camp is drawn in it");
    assert.equal(camp.style.height, "96px");
    const background = camp.querySelector("img.camp-background");
    assert.equal(background.getAttribute("width"), "1344");
    assert.equal(background.getAttribute("height"), "96");
  });
});

// Catches a picture that draws the chest or the fire at the wrong side, or that drops the character: the
// clearing's middle holds the fire, the character stands to its left and the chest to its right.
test("the picture shows the character at the left of the fire, the fire in the middle and the chest at the right", async () => {
  // decision: D-389 "The picture at the top of a window of the tutorial that opens a new part of the game (D-272) is a picture band of the camp, about 96 px high, drawn at twice the pixels of its picture: a snow clearing with no tint of its own, composed of the pictures of the pack Pixel Crawler from which the forest of the scene is composed, with a burning campfire in the middle, the chest and characters in their starting clothes (D-540)"
  // decision: D-272 "The picture at the top of a window of the tutorial that opens a new part of the game is the middle of the picture band of the camp (D-389) — the clearing, the campfire in the middle, the chest at the right and a character at the left"
  await drawn(oneAtCamp(), (root) => {
    const camp = root.querySelector(".tutorial-picture .camp");
    const parts = [...camp.children].map((child) => child.className);
    assert.deepEqual(parts, [
      "camp-background",
      "camp-team",
      "camp-fire",
      "camp-stores",
    ]);
    assert.equal(camp.querySelectorAll(".camp-team .camp-member").length, 1);
    assert.ok(camp.querySelector(".camp-fire .scene-sheet"));
    assert.ok(camp.querySelector(".camp-stores .camp-chest"));
  });
});

// Catches a picture that gives the reader of the screen a name or a sign to read: the band is a picture, hidden
// from assistive technology, with no text on it.
test("the picture of a window is a picture only: hidden from readers of the screen, with no text on it", async () => {
  // decision: D-272 "Text stands on a solid background, never on a picture"
  // decision: D-389 "The band of a window moves as the scene does, the fire in the frames of its flame and each character in its frames of standing, at the scene's fixed beat with no loop of drawing, and stands still under the system's setting for reduced motion; its campfire burns always and is no campfire of the game state; and it is a picture, not a control, taking no click and no key, hidden from readers of the screen, with no text on it or over it."
  await drawn(oneAtCamp(), (root) => {
    const picture = root.querySelector(".tutorial-picture");
    assert.equal(
      picture.querySelector(".camp").getAttribute("aria-hidden"),
      "true",
    );
    assert.equal(picture.textContent.trim(), "");
  });
});

// Catches the band made a control: a stop in the keyboard's order, a role, a control inside it, or a
// press that does something.
test("nothing of the picture of a window takes the keyboard or a click", () => {
  // decision: D-389 "The band of a window moves as the scene does, the fire in the frames of its flame and each character in its frames of standing, at the scene's fixed beat with no loop of drawing, and stands still under the system's setting for reduced motion; its campfire burns always and is no campfire of the game state; and it is a picture, not a control, taking no click and no key"
  return withPage(async ({ window, root }) => {
    const reactRoot = createRoot(root);
    await inAct(() =>
      reactRoot.render(createElement(TutorialPicture, { state: oneAtCamp() })),
    );
    const camp = root.querySelector(".tutorial-picture .camp");
    const control =
      "a, button, input, select, textarea, [tabindex], [role], [contenteditable]";
    assert.equal(camp.matches(control), false);
    assert.equal(camp.querySelectorAll(control).length, 0);
    const before = [camp.outerHTML, window.location.href];
    for (const part of [
      ".camp-background",
      ".camp-member",
      ".camp-fire",
      ".camp-chest",
    ])
      await press(camp.querySelector(part));
    await settle();
    assert.deepEqual([camp.outerHTML, window.location.href], before);
    await inAct(() => reactRoot.unmount());
  });
});

// Catches a stylesheet that is not linked after the game's, so that its rules would lose to the shared ones, or
// the amber layer missing over the picture.
test("the tutorial's stylesheet is linked after the game's and lays the amber layer over the picture", () => {
  // decision: D-421 "Each screen and every other part that several screens use has a stylesheet of its own"
  const names = gameStylesheetNames();
  assert.ok(names.indexOf("tutorial.css") > names.indexOf("styles.css"));
  const text = gameStylesheetText();
  assert.match(
    text,
    /\.tutorial-picture::after\s*\{[^}]*background:\s*var\(--tutorial-picture-layer\)/,
  );
});

// Catches a window's picture that dresses the characters in their gear, as the camp picture of Siedziba does.
test("the character in the picture of a window stands in its starting clothes, whatever its gear holds", () => {
  // decision: D-540 "Once its own drawing is chosen (D-271), the figure wears, in the scene and in every picture of a player's character that D-272 places, save the one in a window of the tutorial, what the character has on its gear"
  const state = oneAtCamp();
  const [character] = state.team.characters;
  const gear = { ...character.gear, head: "fiberCap" };
  const capped = {
    ...state,
    team: { ...state.team, characters: [{ ...character, gear }] },
  };
  return withPage(async ({ window, root }) => {
    const drawnOn = drawnPictures(window);
    const reactRoot = createRoot(root);
    await inAct(() =>
      reactRoot.render(createElement(TutorialPicture, { state: capped })),
    );
    await settle();
    assert.deepEqual(drawnOn(root.querySelector(".camp-member canvas")), [
      "mage-body.png",
      "mage-start-head.png",
      "mage-start-legs.png",
      "mage-start-torso.png",
    ]);
    await inAct(() => reactRoot.unmount());
  });
});
