// The drawings of a journey in the card of the map (D-1476, D-1100, D-1595) on jsdom through
// tests/view/page-document.mjs (D-264): the surroundings with the arrow to the camp, the window of the
// whole discovered world, and the frame of the phone layout that the player pans. jsdom lays nothing
// out, so the frame is given a size here, and a scroll is its new place with the event a browser sends;
// a finger on a real page is checked in the browser (D-88).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { readFileSync } from "node:fs";
import { mock, test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { hexCenter, hexDistance } from "../../dist/browser/sim/hex.js";
import { revealJourneyTile } from "../../dist/browser/sim/journey-world.js";
import { journeyShown } from "../../dist/browser/sim/outing.js";
import { MapCard } from "../../dist/browser/view/map-card.js";
import {
  terrainPicture,
  TILE_SIZE,
} from "../../dist/browser/view/terrain-picture.js";
import { tileLine } from "../../dist/browser/view/tile-list.js";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import {
  always,
  atCamp,
  setOff,
  tripProgram,
  withJourney,
} from "../sim/journey-fixture.mjs";

const noop = () => undefined;
const LANDS = ["Las", "Pustkowie", "Martwa strefa"];
const WORLD = "Cały odkryty świat";
const FRAME = { width: 320, height: 400 };
/** Longer than the frame waits for a scroll to rest. */
const REST = 1000;

const start = setOff(atCamp(tripProgram({}, always({ kind: "wander" }))));

/** Ala's journey with each place of `places` revealed beside the camp and the character on `at`. */
const journey = (at, ...places) =>
  withJourney(start, {
    world: places.reduce(revealJourneyTile, start.journey.world),
    character: { ...start.journey.character, at },
  });

/** The places of the row of the camp from `from` to `to`. */
const row = (from, to) =>
  Array.from({ length: to - from + 1 }, (_, i) => ({ q: from + i, r: 0 }));

const keyOf = ({ q, r }) => `${q + Math.floor(r / 2)},${r}`;

const surroundings = (state) =>
  terrainPicture(journeyShown(state), TILE_SIZE, "surroundings");

// Catches surroundings that leave out the unknown tiles, grow with the world or move the character.
test("the small drawing holds the 37 tiles up to 3 steps from the character, which stands in its middle", () => {
  // decision: D-1476 "The small drawing shows all tiles up to 3 steps from the character, with the character in its middle"
  for (const at of [
    { q: 0, r: 0 },
    { q: 20, r: -7 },
    { q: -41, r: 15 },
  ]) {
    const picture = surroundings(journey(at, ...row(1, 20)));
    assert.equal(picture.tiles.length, 37);
    assert.equal(
      new Set(picture.tiles.map(({ col, row: r }) => `${col},${r}`)).size,
      37,
    );
    for (const tile of picture.tiles) {
      const place = { q: tile.col - Math.floor(tile.row / 2), r: tile.row };
      assert.ok(hexDistance(place, at) <= 3);
    }
    const middle = hexCenter(at, TILE_SIZE);
    assert.ok(Math.abs(picture.left + picture.width / 2 - middle.x) < 1e-6);
    assert.ok(Math.abs(picture.top + picture.height / 2 - middle.y) < 1e-6);
    // Seven tiles across and seven rows, each row three quarters of a tile under the last.
    assert.ok(Math.abs(picture.width - 7 * Math.sqrt(3) * TILE_SIZE) < 1e-6);
    assert.ok(Math.abs(picture.height - 11 * TILE_SIZE) < 1e-6);
    const outlined = picture.tiles.filter((t) => t.outline === "character");
    assert.deepEqual(
      outlined.map(({ col, row: r }) => `${col},${r}`),
      [keyOf(at)],
    );
  }
});

const pointsOf = (points) =>
  points.split(" ").map((pair) => pair.split(",").map(Number));

// Catches an arrow that points to the nearest tile of the way or away from the camp, lies on the
// outline of the character, or stands where the campfire is seen.
test("the arrow points from the character straight at the camp, and only from further than 3 steps", () => {
  // decision: D-1476 "The small drawing shows all tiles up to 3 steps from the character, with the character in its middle, and the arrow to the camp stands while the camp is farther than 3 steps."
  const arrowAt = (at) => surroundings(journey(at)).campArrow;
  assert.equal(arrowAt({ q: 0, r: 0 }), null);
  assert.equal(arrowAt({ q: 3, r: 0 }), null);
  assert.equal(arrowAt({ q: -1, r: 3 }), null);
  for (const at of [
    { q: 4, r: 0 },
    { q: -2, r: 5 },
    { q: 9, r: -30 },
    { q: -12, r: -3 },
  ]) {
    const from = hexCenter(at, TILE_SIZE);
    const way = Math.hypot(from.x, from.y);
    // Each corner by how far it lies toward the camp and how far aside of the straight way there.
    const corners = pointsOf(arrowAt(at)).map(([x, y]) => {
      const [dx, dy] = [x - from.x, y - from.y];
      return {
        along: -(dx * from.x + dy * from.y) / way,
        aside: (dx * from.y - dy * from.x) / way,
      };
    });
    const tip = corners.reduce((a, b) => (b.along > a.along ? b : a));
    assert.ok(Math.abs(tip.aside) < 1e-6, "the tip stands on the way");
    assert.ok(tip.along < way, "it does not pass the camp");
    assert.ok(Math.min(...corners.map((c) => c.along)) > TILE_SIZE);
    // It is as wide on both sides of the way, and widest nearer its tip than its start.
    assert.ok(Math.abs(corners.reduce((sum, c) => sum + c.aside, 0)) < 1e-6);
    const widest = corners.reduce((a, b) => (b.aside > a.aside ? b : a));
    assert.ok(tip.along - widest.along < widest.along - TILE_SIZE);
  }
});

/** The relative luminance of the colour the token file gives `role`, as WCAG 2.2 defines it. */
function luminance(role) {
  const tokens = readFileSync(
    new URL("../../src/browser/tokens.css", import.meta.url),
    "utf8",
  );
  const [, hex] = new RegExp(`--${role}: #([0-9a-f]{6});`).exec(tokens);
  const [r, g, b] = [0, 2, 4].map((from) => {
    const channel = parseInt(hex.slice(from, from + 2), 16) / 255;
    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// Catches an arrow lost on the land it crosses, whose colour `accent` alone is near, and one that takes
// the pointer from the tiles under it.
test("the arrow has an outline that stands out from it and lets the pointer through", async () => {
  await withPage(async ({ document, window }) => {
    const style = document.head.appendChild(document.createElement("style"));
    style.textContent = gameStylesheetText();
    const drawing = document.body.appendChild(document.createElement("div"));
    drawing.className = "terrain-drawing";
    drawing.innerHTML = '<i class="camp-arrow"></i>';
    const rules = window.getComputedStyle(drawing.firstChild);
    assert.equal(rules.pointerEvents, "none");
    const roleOf = (value) => /^var\(--(.+)\)$/.exec(value)[1];
    const [darker, lighter] = [rules.stroke, rules.fill]
      .map((value) => luminance(roleOf(value)))
      .sort((a, b) => a - b);
    assert.ok((lighter + 0.05) / (darker + 0.05) >= 3);
    style.remove();
    drawing.remove();
  });
});

/** The card in its page, with what a case reads of it and a frame of the size `FRAME`. */
async function onCard(state, props, body) {
  await withPage(async (page) => {
    const { document, window } = page;
    const sizes = window.HTMLElement.prototype;
    for (const [name, size] of [
      ["clientWidth", FRAME.width],
      ["clientHeight", FRAME.height],
    ])
      Object.defineProperty(sizes, name, {
        configurable: true,
        get() {
          return this.className === "journey-world-frame" && card.laidOut
            ? size
            : 0;
        },
      });
    const resized = [];
    window.ResizeObserver = class {
      constructor(told) {
        resized.push(told);
      }
      observe() {}
      disconnect() {}
    };
    const main = document.body.appendChild(document.createElement("main"));
    const root = createRoot(main);
    const tapped = [];
    const card = {
      main,
      tapped,
      laidOut: props.laidOut ?? true,
      resized: () => inAct(() => resized.forEach((told) => told())),
      given: { state, ...props },
      async draw(change = {}) {
        card.given = { ...card.given, ...change };
        await inAct(() =>
          root.render(
            createElement(MapCard, {
              hovered: null,
              onHover: noop,
              onTap: (key) => tapped.push(key),
              phone: false,
              covered: false,
              hidden: false,
              ...card.given,
              state: journeyShown(card.given.state),
            }),
          ),
        );
      },
      frame: () => main.querySelector(".journey-world-frame"),
      button: (name) =>
        [...document.querySelectorAll("button")].find(
          (button) => button.textContent === name,
        ),
      dialog: () => document.querySelector('[role="dialog"]'),
      /** The place of the world in the middle of the frame, from the styles that set it and the scroll. */
      middle() {
        const frame = card.frame();
        const field = frame.querySelector(".journey-world-field").style;
        const camp = frame.querySelector(".journey-world-camp").style;
        const axis = (size, grows, place, scrolled) => {
          const more = Number(/100% \+ (.+)px/.exec(grows)[1]);
          const back = /^calc\(50% ([-+]) (.+)px\)$/.exec(place);
          const aside = Number(back[2]) * (back[1] === "-" ? -1 : 1);
          assert.ok(scrolled >= 0 && scrolled <= more, "within the scroll");
          return scrolled + size / 2 - ((size + more) / 2 + aside);
        };
        const { left, top } = camp;
        return {
          x: axis(FRAME.width, field.width, left, frame.scrollLeft),
          y: axis(FRAME.height, field.height, top, frame.scrollTop),
        };
      },
      /** A scroll of the player's by `x` and `y`, with the event the browser sends. */
      pan: (x, y) =>
        inAct(() => {
          const frame = card.frame();
          frame.scrollLeft += x;
          frame.scrollTop += y;
          frame.dispatchEvent(new window.Event("scroll"));
        }),
      rest: () => inAct(() => mock.timers.tick(REST)),
    };
    mock.timers.enable({ apis: ["setTimeout"] });
    try {
      await card.draw();
      await body(card, page);
      await inAct(() => root.unmount());
    } finally {
      mock.timers.reset();
      delete sizes.clientWidth;
      delete sizes.clientHeight;
    }
  });
}

const near = (got, want, about) => {
  assert.ok(
    Math.abs(got.x - want.x) <= 1 && Math.abs(got.y - want.y) <= 1,
    `${about}: ${got.x},${got.y} and not ${want.x},${want.y}`,
  );
};

const headings = (root) =>
  [...root.querySelectorAll("h2, h3")].map((each) => each.textContent);
const lands = (root) =>
  [...root.querySelectorAll(".land-legend li")].map((li) => li.textContent);
const tileCount = (root) => root.querySelectorAll("[data-tile]").length;

const FAR = { q: 16, r: 0 };

// Catches a card of the computer that draws the whole world or holds its legend, and a window that
// draws the surroundings, an arrow or a tile of any size.
test("on a computer the card shows the surroundings and „Powiększ” the whole world with its lands", async () => {
  // decision: D-1476 "On a journey the small drawing of the map shows the surroundings of the character, with an arrow to the camp and the distance, and „Powiększ” shows the whole discovered world with its lands."
  // decision: D-1100 "On a journey the window shows the whole discovered world (D-1476) and always fits all of it, and a tile in it has an upper size limit."
  const state = journey(FAR, ...row(1, 15));
  const whole = terrainPicture(journeyShown(state));
  await onCard(state, {}, async (card) => {
    assert.deepEqual(headings(card.main), ["Okolica"]);
    assert.equal(tileCount(card.main), 37);
    assert.equal(card.main.querySelectorAll(".camp-arrow").length, 1);
    assert.equal(
      card.main.querySelector(".journey-distance").textContent,
      "16 kafelków od obozu",
    );
    assert.deepEqual(lands(card.main), []);
    assert.equal(
      card.main.querySelector(".tile-line").textContent,
      tileLine(journeyShown(state), null),
    );

    await press(card.button("Powiększ"));
    const dialog = card.dialog();
    assert.equal(dialog.getAttribute("aria-label"), WORLD);
    assert.deepEqual(headings(dialog), [WORLD]);
    assert.equal(
      dialog.querySelector(".journey-distance").textContent,
      "16 kafelków od obozu",
    );
    assert.equal(tileCount(dialog), whole.tiles.length);
    assert.equal(dialog.querySelectorAll(".camp-arrow").length, 0);
    assert.deepEqual(lands(dialog), LANDS);
    const drawing = dialog.querySelector(".terrain-drawing");
    for (const [style, attribute] of [
      ["maxWidth", "width"],
      ["maxHeight", "height"],
    ])
      assert.equal(
        drawing.style[style],
        `${2 * Number(drawing.getAttribute(attribute))}px`,
        "a tile of at most twice its size on a phone",
      );
  });
});

// Catches a card of the computer that keeps room for the line of the tiles known alone, so that it grows
// on the way, and a card of the phone that keeps any. The longest line holds every resource of every
// land, though the tiles revealed here lie in few of them.
test("the card of a computer keeps the room of the longest line of a journey of any land, and the phone none", async () => {
  const longest =
    "(-99, -99): patyk 12 · jagoda — · mech — · włókno — · grzyb — · zioło —";
  for (const [card, kept] of [
    [{}, longest],
    [PHONE, null],
  ])
    await onCard(journey({ q: 1, r: 0 }), card, async ({ main }) => {
      assert.equal(
        main.querySelector(".tile-line").getAttribute("data-longest"),
        kept,
      );
    });
});

// Catches a line around a tile the small drawing does not hold, a line of a tile that forgets its
// numbers, and a hidden tile of the surroundings whose label the line does not give.
test("a tile marked outside the surroundings has its numbers in the line and no outline", async () => {
  const state = journey(FAR, ...row(1, 15));
  await onCard(state, { hovered: "5,0" }, async (card) => {
    const text = () => card.main.querySelector(".tile-line").textContent;
    const outlined = () => card.main.querySelectorAll(".link-highlight").length;
    assert.match(text(), /^\(5, 0\): patyk /u);
    assert.equal(outlined(), 0);
    await card.draw({ hovered: "14,0" });
    assert.match(text(), /^\(14, 0\): patyk /u);
    assert.equal(outlined(), 1);
    await card.draw({ hovered: "18,1" });
    assert.equal(text(), "(18, 1)");
    assert.equal(outlined(), 0);
  });
});

const PHONE = { phone: true };

// Catches a phone card of the surroundings, one with a way to a window, and a frame off the character.
test("on a phone the card holds the whole world, with the character in the middle of its frame", async () => {
  // decision: D-1476 "The phone layout shows the whole in the tab that holds the drawing of a game map."
  const state = journey(FAR, ...row(1, 15));
  await onCard(state, PHONE, async (card) => {
    assert.deepEqual(headings(card.main), [WORLD]);
    assert.equal(
      tileCount(card.main),
      terrainPicture(journeyShown(state)).tiles.length,
    );
    assert.equal(card.main.querySelectorAll(".camp-arrow").length, 1);
    assert.deepEqual(lands(card.main), LANDS);
    assert.equal(card.button("Powiększ"), undefined);
    assert.equal(card.button("Pokaż postać"), undefined);
    near(card.middle(), hexCenter(FAR, TILE_SIZE), "at the start");
    const next = { q: 16, r: 1 };
    await card.draw({ state: journey(next, ...row(1, 16)) });
    near(card.middle(), hexCenter(next, TILE_SIZE), "after a step");
  });
});

// Catches a frame that goes on following after a pan, loses its place when the world grows before it,
// or keeps „Pokaż postać” once the character is shown.
test("a pan keeps the same tiles in the frame while the world grows each way, until „Pokaż postać”", async () => {
  // decision: D-1595 "In the phone layout (D-396) the player pans the world of a journey with a finger in its frame, to the side too, and „Pokaż postać” returns to the character."
  // decision: D-1100 "The world of a journey stands there in a frame in which the player pans it (D-1595)."
  // decision: D-19 "In the phone layout (D-396) the player also pans the drawing of the world of a journey in its frame (D-1595)."
  await onCard(
    journey(FAR, ...row(1, 15)),
    PHONE,
    async (card, { document }) => {
      const before = card.middle();
      await card.pan(-200, 0);
      const panned = { x: before.x - 200, y: before.y };
      near(card.middle(), panned, "while it scrolls");
      assert.ok(card.button("Pokaż postać"));
      await card.rest();
      near(card.middle(), panned, "at rest");
      const more = [
        ...row(-9, 15),
        { q: 14, r: -4 },
        { q: 12, r: 6 },
        { q: 30, r: 0 },
      ];
      const at = { q: 16, r: 5 };
      await card.draw({ state: journey(at, ...more) });
      near(card.middle(), panned, "after the world grew");
      const back = card.button("Pokaż postać");
      back.focus();
      await press(back);
      near(card.middle(), hexCenter(at, TILE_SIZE), "after „Pokaż postać”");
      assert.equal(card.button("Pokaż postać"), undefined);
      assert.equal(document.activeElement, card.frame(), "the focus stays");
    },
  );
});

// Catches a scroll by the last pixel that the frame takes for its own and undoes, so that it never gets
// to its edge, where the finger is to scroll the page.
test("a pan by one pixel is a pan too", async () => {
  await onCard(journey(FAR, ...row(1, 15)), PHONE, async (card) => {
    const before = card.middle();
    for (let pans = 1; pans <= 3; pans += 1) {
      await card.pan(-1, 0);
      await card.rest();
      near(card.middle(), { x: before.x - pans, y: before.y }, `pan ${pans}`);
    }
    assert.ok(card.button("Pokaż postać"));
  });
});

// Catches a growth of the world under a finger that still scrolls, which would move the scroll.
test("a world that grows while a finger pans leaves the scroll alone until it rests", async () => {
  await onCard(journey(FAR, ...row(1, 15)), PHONE, async (card, { window }) => {
    const touch = (type) =>
      inAct(() =>
        card.frame().dispatchEvent(new window.Event(type, { bubbles: true })),
      );
    await touch("touchstart");
    await card.pan(-200, 0);
    await card.rest();
    const field = card.frame().querySelector(".journey-world-field");
    const size = field.style.height;
    await card.draw({ state: journey(FAR, ...row(1, 15), { q: 11, r: 5 }) });
    assert.equal(field.style.height, size);
    await touch("touchend");
    await card.rest();
    assert.notEqual(field.style.height, size, "the new row can be panned to");
  });
});

// Catches a frame that still stands aside when the player comes back, and one that gives up the
// player's place because the window of the end covered it.
test("the frame follows again after a return to the tab and in a new journey", async () => {
  const state = journey(FAR, ...row(1, 15));
  const character = hexCenter(FAR, TILE_SIZE);
  await onCard(state, PHONE, async (card) => {
    await card.pan(-200, 0);
    await card.rest();
    await card.draw({ hidden: true, covered: true });
    await card.draw({ hidden: false, covered: false });
    near(
      card.middle(),
      { x: character.x - 200, y: character.y },
      "after the window of the end",
    );
    await card.draw({ hidden: true });
    await card.draw({ hidden: false });
    near(card.middle(), character, "after the tab");
    assert.equal(card.button("Pokaż postać"), undefined);

    await card.pan(-200, 0);
    await card.rest();
    const next = withJourney(start, {
      world: { ...start.journey.world, seed: start.journey.world.seed + 1 },
    });
    await card.draw({ state: next });
    near(card.middle(), { x: 0, y: 0 }, "after „Restart”");
    assert.equal(card.button("Pokaż postać"), undefined);
  });
});

// Catches a screen built before the page holds it, whose frame would stand on nothing for good.
test("a frame that gets its size after it was drawn goes to the character then", async () => {
  const state = journey(FAR, ...row(1, 15));
  await onCard(state, { ...PHONE, laidOut: false }, async (card) => {
    card.laidOut = true;
    await card.resized();
    near(card.middle(), hexCenter(FAR, TILE_SIZE), "with a size");
  });
});

// Catches a world whose parts lie apart and of which a pan leaves nothing in the frame.
test("a pan over an empty part of the world keeps a tile in the frame, and reaches the camp", async () => {
  // The character alone stands on its tile, far from the camp, as after a way with nothing revealed.
  const at = { q: -10, r: 30 };
  await onCard(journey(at), PHONE, async (card) => {
    const tiles = terrainPicture(journeyShown(journey(at))).tiles.map((tile) =>
      hexCenter(
        { q: tile.col - Math.floor(tile.row / 2), r: tile.row },
        TILE_SIZE,
      ),
    );
    let top = card.middle();
    for (let pans = 0; pans < 40 && Math.abs(top.y) > 1; pans += 1) {
      const up = Math.min(card.frame().scrollTop, 150);
      await card.pan(0, -up);
      await card.rest();
      top = card.middle();
      assert.ok(
        tiles.some(
          ({ x, y }) =>
            Math.abs(x - top.x) <= FRAME.width / 2 + 1 &&
            Math.abs(y - top.y) <= FRAME.height / 2 + 1,
        ),
        `no tile at ${top.x},${top.y}`,
      );
    }
    assert.ok(Math.abs(top.y) <= 40, `the camp is not reached: ${top.y}`);
  });
});

/** A touch on the tile `key` of the frame that comes down and lifts `slide` px further. */
const touchTile = (card, window, key, slide) =>
  inAct(() => {
    const tile = card.frame().querySelector(`[data-tile="${key}"] polygon`);
    for (const [type, clientX] of [
      ["pointerdown", 100],
      ["pointerup", 100 + slide],
    ])
      tile.dispatchEvent(
        new window.PointerEvent(type, {
          bubbles: true,
          pointerType: "touch",
          clientX,
          clientY: 100,
        }),
      );
  });

// Catches a drag over a world with nothing to scroll that marks the tile it ended on.
test("a tap marks a tile of the frame and a finger that slid marks none", async () => {
  await onCard(journey(FAR, ...row(1, 15)), PHONE, async (card, { window }) => {
    await touchTile(card, window, "15,0", 60);
    assert.deepEqual(card.tapped, []);
    await touchTile(card, window, "15,0", 3);
    assert.deepEqual(card.tapped, ["15,0"]);
  });
});
