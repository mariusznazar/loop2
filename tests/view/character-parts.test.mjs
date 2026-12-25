// The picture of a character and the plaque of the resurrection, the two shared parts both screens
// place (D-446, D-217, D-280, D-445), on jsdom through tests/view/page-document.mjs (D-264). The values
// of the picture and of the plaque's words are written out from the task and the decisions, not
// computed by the code under test (D-73). Real pointing, real focus and the look in a browser are
// checked there (D-88); here the focus is set where a browser would have put it.
import {
  assert,
  drawnPictures,
  inAct,
  press,
  settle,
  withPage,
} from "./page-document.mjs";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { CharacterPortrait } from "../../dist/browser/view/character-portrait.js";
import { ResurrectionPlaque } from "../../dist/browser/view/resurrection-plaque.js";
import { newGame } from "../../dist/browser/sim/game.js";

const TOKENS = readFileSync(
  new URL("../../src/browser/tokens.css", import.meta.url),
  "utf8",
);
const PORTRAIT_CSS = readFileSync(
  new URL("../../src/browser/character-portrait.css", import.meta.url),
  "utf8",
);

/** The value a token of tokens.css holds, read as the file writes it. */
function tokenValue(name) {
  const match = TOKENS.match(new RegExp(`--${name}:\\s*([^;]+);`));
  assert.ok(match, `the token --${name} is in tokens.css`);
  return match[1].trim();
}

/** The text of the rule whose selector is `selector` in the portrait's stylesheet, whitespace collapsed. */
function ruleOf(selector) {
  const css = PORTRAIT_CSS.replace(/\s+/g, " ");
  const start = css.indexOf(`${selector} {`);
  assert.ok(start >= 0, `the stylesheet has the rule ${selector}`);
  return css.slice(start, css.indexOf("}", start));
}

async function draw(document, element) {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  await inAct(() => root.render(element));
  return { host, root };
}

const NOW = 1_760_000_000_000;
const MINUTE = 60_000;

// --- the picture -----------------------------------------------------------------------------

test("the picture on the card is a field of 56 px with the idle sheet drawn 336 by 84 px, shifted by -14 and -28 px", () => {
  // decision: D-446 "The picture of the character stands still, the same part of the first frame of standing of its figure in both places, in what the tiles of its gear show (D-540), laid from the layers of its archetype and of what it wears, in a field of 56 px at the scale 1.3125 on its card on Siedziba and in a field of 96 px at the scale 2.25 in the header card."
  assert.equal(tokenValue("portrait-card-size"), "56px");
  assert.equal(tokenValue("portrait-card-sheet-width"), "336px");
  assert.equal(tokenValue("portrait-card-sheet-height"), "84px");
  assert.equal(tokenValue("portrait-card-shift-x"), "-14px");
  assert.equal(tokenValue("portrait-card-shift-y"), "-28px");
  assert.match(
    ruleOf(".character-portrait-card"),
    /width: var\(--portrait-card-size\)/,
  );
  assert.match(
    ruleOf(".character-portrait-card"),
    /background-size: var\(--portrait-card-sheet-width\) var\(--portrait-card-sheet-height\)/,
  );
  assert.match(
    ruleOf(".character-portrait-card"),
    /background-position: var\(--portrait-card-shift-x\) var\(--portrait-card-shift-y\)/,
  );
});

test("the picture in the header card is a field of 96 px with the idle sheet drawn 576 by 144 px, shifted by -24 and -48 px, radius 8 px", () => {
  // decision: D-40 "The background `page` means that here is the game, `panel` a block set apart, `highlight` that this row or track is marked, this control under the pointer or, always, this thing set apart on its card, framed in `divider` or none where it takes no click"
  // decision: D-446 "The picture of the character stands still, the same part of the first frame of standing of its figure in both places, in what the tiles of its gear show (D-540), laid from the layers of its archetype and of what it wears, in a field of 56 px at the scale 1.3125 on its card on Siedziba and in a field of 96 px at the scale 2.25 in the header card."
  assert.equal(tokenValue("portrait-head-size"), "96px");
  assert.equal(tokenValue("portrait-head-sheet-width"), "576px");
  assert.equal(tokenValue("portrait-head-sheet-height"), "144px");
  assert.equal(tokenValue("portrait-head-shift-x"), "-24px");
  assert.equal(tokenValue("portrait-head-shift-y"), "-48px");
  assert.equal(tokenValue("radius-picture"), "8px");
  assert.match(
    ruleOf(".character-portrait-head"),
    /width: var\(--portrait-head-size\)/,
  );
  assert.match(
    ruleOf(".character-portrait-head"),
    /border-radius: var\(--radius-picture\)/,
  );
  assert.match(
    ruleOf(".character-portrait-head"),
    /background-color: var\(--highlight\)/,
  );
});

test("the picture on the card stands on panel framed in divider and stays on panel under the pointer", () => {
  // decision: D-446 "On its card on Siedziba the field of the picture stands on `panel`, framed in `divider`, and stays on `panel` while the card under the pointer takes `highlight`."
  assert.match(
    ruleOf(".character-portrait-card"),
    /background-color: var\(--panel\)/,
  );
  assert.match(
    ruleOf(".character-portrait"),
    /border: var\(--frame-width\) solid var\(--divider\)/,
  );
});

// Catches the field standing wider than its token by the two lines of its frame, once no rule of a card
// of a section gives it the box that holds the frame inside the size.
test("the field of the picture holds its frame inside its size", () => {
  assert.match(ruleOf(".character-portrait"), /box-sizing: border-box/);
});

test("the picture is drawn from the idle sheet of the archetype, and it is hidden from a reader of the screen with no control", async () => {
  // The card is named by the character's name, so the picture is hidden from its readers (D-445).
  // decision: D-445 "It is a picture, not a control, taking no click and no key, hidden from readers of the screen, with no text on it or over it."
  await withPage(async ({ document }) => {
    const { host, root } = await draw(
      document,
      createElement(CharacterPortrait, {
        archetypeId: "elementalMage",
        size: "card",
      }),
    );
    const picture = host.querySelector(".character-portrait");
    assert.ok(picture, "the picture stands");
    assert.equal(picture.getAttribute("aria-hidden"), "true");
    assert.equal(picture.querySelector("button, a, input"), null);
    assert.equal(picture.textContent, "");
    assert.match(picture.style.backgroundImage, /\/sprites\/mage-idle\.png/);
    await inAct(() => root.unmount());
  });
});

// Catches a picture that, given the gear, still draws the sheet in the starting clothes, one that moves, one
// that takes the keyboard or the click, one read out to a reader of the screen, and one that draws no figure.
test("given the gear, the picture is the standing figure in it, still and hidden from a reader of the screen", async () => {
  // decision: D-446 "The picture of the character stands still, the same part of the first frame of standing of its figure in both places, in what the tiles of its gear show (D-540), laid from the layers of its archetype and of what it wears, in a field of 56 px at the scale 1.3125 on its card on Siedziba and in a field of 96 px at the scale 2.25 in the header card."
  // decision: D-445 "It is a picture, not a control, taking no click and no key, hidden from readers of the screen, with no text on it or over it."
  await withPage(async ({ window, document }) => {
    const drawnOn = drawnPictures(window);
    const { host, root } = await draw(
      document,
      createElement(CharacterPortrait, {
        archetypeId: "elementalMage",
        size: "card",
        gear: { head: "fiberCap", secondHand: "hideShield" },
      }),
    );
    await settle();
    const picture = host.querySelector(".character-portrait");
    assert.ok(picture.classList.contains("character-portrait-card"));
    assert.equal(picture.getAttribute("aria-hidden"), "true");
    assert.equal(picture.style.backgroundImage, "", "no sheet behind it");
    assert.equal(picture.querySelector("button, a, input"), null);
    assert.equal(picture.textContent, "");
    assert.equal(picture.querySelector(".standing-figure-moving"), null);
    assert.deepEqual(
      drawnOn(picture.querySelector(".standing-figure canvas")),
      [
        "mage-body.png",
        "mage-fiber-cap.png",
        "mage-hide-shield.png",
        "mage-start-legs.png",
        "mage-start-torso.png",
      ],
    );
    await inAct(() => root.unmount());
  });
});

// Catches a strip laid at another size or shift than the sheet of its field, or not clipped to the field
// and to one frame: the field would show another part of the figure than the sheet did.
test("the strip of the picture stands at the size and shift of its field's sheet, one frame of it, clipped in the field", () => {
  // decision: D-446 "The picture of the character stands still, the same part of the first frame of standing of its figure in both places, in what the tiles of its gear show (D-540), laid from the layers of its archetype and of what it wears, in a field of 56 px at the scale 1.3125 on its card on Siedziba and in a field of 96 px at the scale 2.25 in the header card."
  assert.match(ruleOf(".character-portrait"), /position: relative/);
  assert.match(ruleOf(".character-portrait"), /overflow: hidden/);
  assert.match(
    ruleOf(".character-portrait .standing-figure"),
    /position: absolute/,
  );
  for (const [size, token] of [
    ["card", "portrait-card"],
    ["head", "portrait-head"],
    ["tile", "character-tile"],
  ]) {
    const figure = ruleOf(`.character-portrait-${size} .standing-figure`);
    for (const declaration of [
      `width: calc(var(--${token}-sheet-width) / var(--frames))`,
      `height: var(--${token}-sheet-height)`,
      `left: var(--${token}-shift-x)`,
      `top: var(--${token}-shift-y)`,
    ])
      assert.ok(figure.includes(declaration), `${size}: ${declaration}`);
  }
});

// --- the plaque ------------------------------------------------------------------------------

/** A team whose resurrection holds `spent` uses not yet returned, the next of them returning at `nextMs`. */
const teamWith = (spent, nextMs) => ({
  ...newGame().team,
  resurrectionUsesSpent: spent,
  resurrectionNextReturnAtMs: nextMs,
});

test("the plaque is a button of the explanation kind with its text, closed, and the sign ⓘ is not part of its name", async () => {
  // The sign beside the text is an addition, which a reader of the screen skips (task row 10).
  // decision: D-217 "After the text of the plaque stands the sign „ⓘ”, which says that the plaque can be clicked and which a reader of the screen skips, beside that text and no part of it."
  await withPage(async ({ document }) => {
    const { host, root } = await draw(
      document,
      createElement(ResurrectionPlaque, {
        team: teamWith(0, null),
        nowMs: NOW,
      }),
    );
    const button = host.querySelector("button.explain");
    assert.ok(button, "the plaque stands as a button");
    assert.equal(button.getAttribute("aria-expanded"), "false");
    assert.equal(
      button.querySelector('[aria-hidden="true"]').textContent.trim(),
      "ⓘ",
    );
    assert.equal(
      button.textContent.replace(/\s*ⓘ\s*$/, ""),
      "♥ Wskrzeszenia 3 z 3",
    );
    assert.equal(button.classList.contains("danger"), false);
    await inAct(() => root.unmount());
  });
});

test("a click on the plaque opens its explanation beside it, with no close mark, and a second click closes it", async () => {
  // The second click closes the explanation (task row 4).
  // decision: D-217 "The explanation closes with a second click or touch on the plaque, with a click or a touch outside it and with Escape, and has no „✕”."
  await withPage(async ({ document }) => {
    const { host, root } = await draw(
      document,
      createElement(ResurrectionPlaque, {
        team: teamWith(0, null),
        nowMs: NOW,
      }),
    );
    const button = host.querySelector("button.explain");
    button.focus();
    await press(button);
    const dialog = document.querySelector('[role="dialog"]');
    assert.ok(dialog, "the explanation stands open");
    assert.equal(button.getAttribute("aria-expanded"), "true");
    assert.ok(
      dialog.textContent.includes(
        "Gdy postać zginie, wskrzeszenie drużyny zachowuje jej wprawę i wykupione stopnie.",
      ),
    );
    assert.equal(
      [...dialog.querySelectorAll("button")].some((b) => b.textContent === "✕"),
      false,
    );
    await press(button);
    assert.equal(
      document.querySelector('[role="dialog"]'),
      null,
      "a second click closes it",
    );
    assert.equal(button.getAttribute("aria-expanded"), "false");
    assert.equal(document.activeElement, button, "the focus is on the plaque");
    await inAct(() => root.unmount());
  });
});

test("Escape closes the explanation and gives the focus to the plaque", async () => {
  // Row 4 of the task: the explanation closed by Escape gives the focus to the plaque.
  // decision: D-217 "The explanation closes with a second click or touch on the plaque, with a click or a touch outside it and with Escape, and has no „✕”."
  await withPage(async ({ window, document }) => {
    const { host, root } = await draw(
      document,
      createElement(ResurrectionPlaque, {
        team: teamWith(0, null),
        nowMs: NOW,
      }),
    );
    const button = host.querySelector("button.explain");
    button.focus();
    await press(button);
    await inAct(() =>
      document.dispatchEvent(
        new window.KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
      ),
    );
    assert.equal(document.querySelector('[role="dialog"]'), null);
    assert.equal(document.activeElement, button);
    await inAct(() => root.unmount());
  });
});

test("at zero uses the plaque stands in danger and its explanation ends with the sentence of what a death takes", async () => {
  // Rewritten at each reading of the clock: D-217 Verification, not one of its binding sentences.
  await withPage(async ({ document }) => {
    const { host, root } = await draw(
      document,
      createElement(ResurrectionPlaque, {
        team: teamWith(3, NOW + 40 * MINUTE),
        nowMs: NOW,
      }),
    );
    const button = host.querySelector("button.explain");
    assert.equal(button.classList.contains("danger"), true);
    await press(button);
    const dialog = document.querySelector('[role="dialog"]');
    assert.ok(
      dialog.textContent.includes("Następne za 40 min czasu realnego."),
    );
    assert.ok(
      dialog.textContent.includes(
        "Śmierć zabierze wprawę i wykupione stopnie.",
      ),
    );
    await inAct(() => root.unmount());
  });
});

test("the time to the next return is rewritten at each reading of the clock while the explanation stands open", async () => {
  // decision: D-217 "A click or a touch on the plaque opens beside it, over the screen (D-40), its explanation „Gdy postać zginie, wskrzeszenie drużyny zachowuje jej wprawę i wykupione stopnie. Użycia odnawiają się z czasem.”, followed by „Następne za {g} godz. {m} min czasu realnego.” while the stock is not full, reading „Następne za {m} min czasu realnego.” below one hour, and at zero uses by „Śmierć zabierze wprawę i wykupione stopnie.” in `danger`."
  await withPage(async ({ document }) => {
    const { host, root } = await draw(
      document,
      createElement(ResurrectionPlaque, {
        team: teamWith(1, NOW + 125 * MINUTE),
        nowMs: NOW,
      }),
    );
    await press(host.querySelector("button.explain"));
    const first = document.querySelector('[role="dialog"]').textContent;
    assert.ok(first.includes("Następne za 2 godz. 5 min czasu realnego."));
    await inAct(() =>
      root.render(
        createElement(ResurrectionPlaque, {
          team: teamWith(1, NOW + 125 * MINUTE),
          nowMs: NOW + 66 * MINUTE,
        }),
      ),
    );
    assert.ok(
      document
        .querySelector('[role="dialog"]')
        .textContent.includes("Następne za 59 min czasu realnego."),
    );
    await inAct(() => root.unmount());
  });
});
