// The look of the backpack, the gear and the drawing of the map on the screen of a map run (D-311, D-467,
// D-499, D-396): the two cards side by side in a column of 220 px for the drawing, the badges breaking
// into rows of their column, the three names of parts, the drawing shrinking evenly and the cards one
// under the other on a phone. The world area is drawn on jsdom through tests/view/page-document.mjs (D-264)
// with the game's stylesheets in the document, and a case reads the stylesheet's own rules for the
// element it draws, outside any `@media` of a feature or inside the block of the phone layout: jsdom lays
// nothing out, so what the player sees at 1280 px and at 360 px is the walk's (D-87, D-88; styleguide rule
// "A change is checked in both layouts"). Every comparison is of plain data or of a handful of words (D-268).
import { assert, inAct, withPage } from "./page-document.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { createCharacter, newGame, send } from "../../dist/browser/sim/game.js";
import { WorldArea } from "../../dist/browser/view/world-area.js";
import { withEdgeSolved } from "../sim/understanding-fixture.mjs";

const SENT = { mapId: "forest", characterId: 1 };
const PHONE = "(width < 1280px)";

/** A map run of the character „Ala” on Las, holding nothing and carrying nothing. */
function sent() {
  const state = createCharacter(withEdgeSolved(newGame()), "Ala").state;
  return send(state, SENT, 1760000000000).state;
}

const NO_PIECES = {
  mainHand: null,
  secondHand: null,
  head: null,
  torso: null,
  legs: null,
  pocket1: null,
  pocket2: null,
  pocket3: null,
  back: null,
};

/** A club of the main hand and two toporki of the pockets, each worn, with the backpack of two kinds. */
function wearing() {
  const base = sent();
  const character = base.run.character;
  return {
    ...base,
    run: {
      ...base.run,
      character: {
        ...character,
        backpack: { ...character.backpack, stick: 5, berry: 2 },
        gear: {
          ...character.gear,
          mainHand: "club",
          pocket1: "stoneHatchet",
          pocket2: "stoneHatchet",
        },
        gearPieces: {
          ...NO_PIECES,
          mainHand: {
            kind: "club",
            numbers: { damage: 12, blows: 20 },
            wear: 6,
          },
          pocket1: {
            kind: "stoneHatchet",
            numbers: { shortening: 4, uses: 30 },
            wear: 6,
          },
          pocket2: {
            kind: "stoneHatchet",
            numbers: { shortening: 4, uses: 30 },
            wear: 10,
          },
        },
      },
    },
  };
}

/** Draws the world area in a root of its own, under the game's stylesheets, and gives the container. */
async function draw(document, state) {
  const style = document.createElement("style");
  style.textContent = gameStylesheetText();
  document.head.append(style);
  const container = document.createElement("div");
  document.body.append(container);
  await inAct(() =>
    createRoot(container).render(
      createElement(WorldArea, {
        state,
        events: [],
        hovered: null,
        onHover: () => {},
        onTap: () => {},
        onShowRule: () => {},
        onEffectEnd: () => {},
      }),
    ),
  );
  return container;
}

/**
 * The rules of the game's stylesheet that hold under `media`, in the order the cascade reads them:
 * those outside any `@media` of a feature (null), or those outside it followed by those inside the
 * block `media` names, which come later in the sheet and so override.
 */
function rulesUnder(document, media) {
  const held = [];
  const inside = [];
  for (const rule of document.styleSheets[0].cssRules) {
    if (rule.selectorText !== undefined) held.push(rule);
    else if (rule.media?.mediaText === media) inside.push(...rule.cssRules);
  }
  return media === null ? held : [...held, ...inside];
}

/**
 * The value the last rule that matches `element` and declares `property` gives it under `media`, with
 * its white space collapsed, or null where no rule does.
 */
function declared(element, property, media = null) {
  let value = null;
  for (const rule of rulesUnder(element.ownerDocument, media)) {
    if (rule.selectorText === undefined || !element.matches(rule.selectorText))
      continue;
    const text = rule.style.getPropertyValue(property);
    if (text !== "") value = text.replace(/\s+/g, " ").trim();
  }
  return value;
}

const goodsOf = (container) => container.querySelector(".world-goods");
const cardsOf = (container) => [...goodsOf(container).children];

// Catches the two cards in one column on a computer, the drawing in a column of another width or at the
// left of the backpack, a column of the cards that does not shrink to its box, and two columns kept on a
// phone, where nothing may scroll to the side.
test("the backpack with the gear stands at the left and the drawing at the right in a column of 220 px on a computer, and the two cards stand one under the other on a phone", async () => {
  // decision: D-311 "The world shows all its parts at once, from the top: the scene with the frame „Teraz / Potem” under it in one block (D-334, D-335), the body row as four cards, each with the bar of its value and the minutes its need lasts (D-337), the explanation of a value right under the cards while the player has one open (D-450), and under them the backpack and the gear beside the drawing of the map, with the line of a tile under the drawing."
  await withPage(async ({ document }) => {
    const container = await draw(document, wearing());
    const goods = goodsOf(container);
    assert.deepEqual(
      cardsOf(container).map((card) => card.className),
      ["card world-pack", "card world-map"],
      "precondition: the backpack with the gear first, the drawing second",
    );
    assert.equal(declared(goods, "display"), "grid");
    assert.equal(
      declared(goods, "grid-template-columns"),
      "minmax(0, 1fr) 220px",
    );
    assert.equal(declared(goods, "gap"), "var(--space-m)");
    assert.equal(
      declared(goods, "grid-template-columns", PHONE),
      "minmax(0, 1fr)",
    );
    for (const card of cardsOf(container)) {
      // jsdom writes a zero out with a unit.
      assert.match(
        declared(card, "min-width") ?? "",
        /^0(px)?$/,
        card.className,
      );
    }
  });
});

// Catches a card with no frame or one in another role than the cards' `divider`, with the padding of a
// card of another place than the one the cards of the screen take, so the drawing in its column would not
// be the 186 px the task counts, a card that is no block, and a look of a card copied under another name in
// place of the shared card.
test("each of the two cards is a block framed in divider with the padding of the cards of the screen", async () => {
  await withPage(async ({ document }) => {
    const container = await draw(document, wearing());
    for (const card of cardsOf(container)) {
      assert.ok(
        card.classList.contains("card"),
        `${card.className}: the shared card`,
      );
      assert.equal(declared(card, "box-sizing"), "border-box", card.className);
      assert.equal(
        declared(card, "background"),
        "var(--panel)",
        card.className,
      );
      assert.equal(declared(card, "color"), "var(--text)", card.className);
      assert.equal(
        declared(card, "border"),
        "var(--frame-width) solid var(--divider)",
        card.className,
      );
      assert.equal(
        declared(card, "border-radius"),
        "var(--radius-card)",
        card.className,
      );
      assert.equal(
        declared(card, "padding"),
        "var(--dense-card-padding, var(--card-padding))",
        card.className,
      );
    }
  });
});

// Catches the badges kept in one line that scrolls or is cut, a gap that is not the badges', and a badge
// that does not break its words inside itself or ends them with an ellipsis, so the wear of a piece
// would not be read.
test("the badges break into rows of their column, and a long wear breaks inside its badge, which grows down, with no ellipsis and no scroll", async () => {
  await withPage(async ({ document }) => {
    const container = await draw(document, wearing());
    const lists = [...container.querySelectorAll(".item-badges")];
    assert.equal(
      lists.length,
      2,
      "precondition: the backpack's and the gear's",
    );
    for (const list of lists) {
      assert.equal(declared(list, "display"), "flex");
      assert.equal(declared(list, "flex-wrap"), "wrap");
      assert.equal(declared(list, "gap"), "var(--item-badge-gap)");
    }
    const worn = [...container.querySelectorAll(".item-badge")].find((badge) =>
      badge.textContent.includes("14/20 ciosów"),
    );
    assert.notEqual(worn, undefined, "precondition: the club's badge");
    assert.equal(declared(worn, "max-width"), "100%");
    assert.equal(declared(worn, "overflow-wrap"), "anywhere");
    for (const property of [
      "text-overflow",
      "overflow",
      "overflow-x",
      "height",
    ]) {
      assert.equal(declared(worn, property), null, property);
      assert.equal(declared(worn, property, PHONE), null, `${property}, phone`);
    }
    assert.notEqual(declared(worn, "white-space"), "nowrap");
    for (const part of [goodsOf(container), ...cardsOf(container), ...lists]) {
      for (const media of [null, PHONE]) {
        assert.notEqual(
          declared(part, "overflow-x", media),
          "auto",
          part.className,
        );
        assert.notEqual(
          declared(part, "overflow-x", media),
          "scroll",
          part.className,
        );
      }
    }
  });
});

// Catches a name of a part with a belt like a section's heading, in another colour or size than the label
// text, or a heading that sticks to its badges.
test("the names Plecak, Wyposażenie and Rysunek mapy stand in text-label at the size of a label with no belt, apart from what they name by a step of the scale", async () => {
  await withPage(async ({ document }) => {
    const container = await draw(document, wearing());
    const names = [...goodsOf(container).querySelectorAll(".part-name")];
    assert.deepEqual(
      names.map((name) => name.textContent),
      ["Plecak 7/15", "Wyposażenie", "Rysunek mapy"],
    );
    for (const name of names) {
      assert.equal(declared(name, "color"), "var(--text-label)");
      assert.equal(declared(name, "font-size"), "var(--font-size-label)");
      assert.equal(declared(name, "border-left"), null, "no belt");
      assert.equal(declared(name, "margin-bottom"), "var(--space-xs)");
    }
    assert.equal(declared(names[1], "margin-top"), "var(--space-m)");
  });
});

// Catches a drawing that keeps its own size and crosses its column, one that shrinks by a width alone so
// its tiles would be squeezed, or one stuck to the left of a card wider than it.
test("the drawing shrinks evenly to its column as an image with its viewBox, and a narrower one stands in the middle of its card", async () => {
  // decision: D-311 "The world shows all its parts at once, from the top: the scene with the frame „Teraz / Potem” under it in one block (D-334, D-335), the body row as four cards, each with the bar of its value and the minutes its need lasts (D-337), the explanation of a value right under the cards while the player has one open (D-450), and under them the backpack and the gear beside the drawing of the map, with the line of a tile under the drawing."
  await withPage(async ({ document }) => {
    const container = await draw(document, wearing());
    const drawing = container.querySelector(".world-map svg.terrain-drawing");
    assert.notEqual(drawing, null, "precondition: the drawing is an image");
    assert.notEqual(drawing.getAttribute("viewBox"), null);
    assert.equal(declared(drawing, "max-width"), "100%");
    assert.equal(declared(drawing, "height"), "auto");
    assert.equal(declared(drawing, "display"), "block");
    assert.equal(declared(drawing, "margin-inline"), "auto");
    const line = container.querySelector(".tile-line");
    assert.notEqual(line, null, "precondition: the line of a tile");
    assert.equal(declared(line, "text-align"), "center");
  });
});

// Catches the left column of the screen changed by the slice: it stays the scene's width with the padding
// and the frame of the card of the scene, and the program takes the rest. The one column of the phone is
// a case of tests/view/run-screen-phone-look.test.mjs.
test("the left column of the screen stays 706 px wide on a computer and the program takes the rest", async () => {
  await withPage(async ({ document }) => {
    await draw(document, wearing());
    const areas = document.createElement("div");
    areas.className = "run-screen-areas";
    document.body.append(areas);
    assert.equal(
      declared(areas, "grid-template-columns"),
      "706px minmax(0, 1fr)",
    );
  });
});
