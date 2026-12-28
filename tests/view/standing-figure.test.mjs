// The standing figure the pages show (D-389, D-445, D-540): one canvas with the four standing
// frames in the dress of a character. The document imitation draws nothing, so each case gives the
// canvas a context of its own, which keeps what is drawn, and pictures that come when it says.
import { assert, inAct, withPage } from "./page-document.mjs";
import test from "node:test";
import { createElement, useLayoutEffect } from "react";
import { createRoot } from "react-dom/client";
import { StandingFigure } from "../../dist/browser/view/standing-figure.js";
import { createStandingPictures } from "../../dist/browser/view/standing-strip.js";

const LAYERS = [
  "body",
  "start-head",
  "start-torso",
  "start-legs",
  "fiber-cap",
  "fiber-tunic",
  "leather-tunic",
  "fur-tunic",
  "fiber-leggings",
  "hide-shield",
  "hide-carrier",
  "breastplate",
];
const WEAPONS = "/sprites/held-weapons.png";
const PICKAXE = "/sprites/held-pickaxe.png";
const IRON_PICKAXE = "/sprites/held-iron-pickaxe.png";
const SWORD = "/sprites/held-sword.png";
/** What a character's standing figures are drawn from: its layers and what its hand can wield. */
const filesOf = (character) =>
  [
    ...LAYERS.map((layer) => `/sprites/${character}-${layer}.png`),
    WEAPONS,
    PICKAXE,
    IRON_PICKAXE,
    SWORD,
  ].sort();

const answered = () => new Promise((resolve) => setImmediate(resolve));

/** A loader whose pictures come or fail when the case says. */
function heldLoader() {
  const asked = [];
  const waiting = new Map();
  const answer = (hrefs, give) =>
    inAct(async () => {
      for (const href of hrefs) {
        give(waiting.get(href), href);
        waiting.delete(href);
      }
      await answered();
    });
  return {
    asked,
    loadPicture(href) {
      asked.push(href);
      return new Promise((resolve, reject) =>
        waiting.set(href, { resolve, reject }),
      );
    },
    come: (hrefs = [...waiting.keys()]) =>
      answer(hrefs, ({ resolve }, href) => resolve({ href })),
    fail: (hrefs) =>
      answer(hrefs, ({ reject }) =>
        reject(new DOMException("gone", "EncodingError")),
      ),
  };
}

/** Gives every canvas of the case a context that writes down what is drawn on it. */
function watchDrawing(window) {
  const drawn = [];
  const UPRIGHT = [1, 0, 0, 1, 0, 0];
  let matrix = UPRIGHT;
  const pen = {
    imageSmoothingEnabled: true,
    setTransform: (...given) => (matrix = given),
    resetTransform: () => (matrix = UPRIGHT),
    clearRect: (...box) => drawn.push(["clear", ...box]),
    drawImage(picture, sx, sy, sw, sh, x, y, width, height) {
      assert.equal(pen.imageSmoothingEnabled, false, "drawn unsmoothed");
      const side = [WEAPONS, SWORD].includes(picture.href) ? 20 : 64;
      assert.deepEqual([sw, sh, width, height], [side, side, side, side]);
      // The left and top edges of the cell where it lands, and which way its bottom points.
      const [a, b, c, d, e, f] = matrix;
      const left = Math.min(0, a * width, c * height) + a * x + c * y + e;
      const top = Math.min(0, b * width, d * height) + b * x + d * y + f;
      const turned = d === 1 ? [] : [`bottom to ${c},${d}`];
      drawn.push([picture.href, sx, sy, left, top, ...turned]);
    },
  };
  window.HTMLCanvasElement.prototype.getContext = () => pen;
  return drawn;
}

/** Calls `committed` in the commit of its child, before the browser paints. */
function Around({ committed, children }) {
  useLayoutEffect(() => {
    committed?.();
  });
  return children;
}

/** A place on the case's page for one figure; `show` renders it there. */
function mounting(document, pictures) {
  const host = document.body.appendChild(document.createElement("div"));
  const root = createRoot(host);
  return {
    host,
    show: (props, committed) =>
      inAct(() =>
        root.render(
          createElement(
            Around,
            { committed },
            createElement(StandingFigure, { pictures, ...props }),
          ),
        ),
      ),
    remove: () => inAct(() => root.unmount()),
  };
}

/**
 * The one pass over the four standing frames: for each frame the depths from the farthest, and in
 * each depth the layers in the order the case gives, a layer's picture holding a column for each
 * frame and a row for each depth.
 */
const pass = (depths) => [
  ["clear", 0, 0, 256, 64],
  ...[0, 1, 2, 3].flatMap((frame) =>
    depths.flatMap((layers, depth) =>
      layers.map((layer) => [
        `/sprites/mage-${layer}.png`,
        frame * 64,
        depth * 64,
        frame * 64,
        0,
      ]),
    ),
  ),
];

const STARTING = [
  ["body", "start-torso"],
  ["body", "start-legs"],
  ["body", "start-legs"],
  ["body", "start-torso"],
  ["body", "start-torso", "start-head"],
  ["body", "start-torso", "start-head"],
];

const DRESSED = [
  ["hide-shield", "body", "fur-tunic"],
  ["body", "start-legs"],
  ["body", "start-legs"],
  ["body", "fur-tunic", "hide-carrier"],
  ["body", "fur-tunic", "fiber-cap"],
  ["body", "fur-tunic", "fiber-cap"],
];

const MAGE = { archetypeId: "elementalMage", gear: null };

test("nothing is drawn until the standing frames of every layer of the archetype have come", () =>
  withPage(async ({ window, document }) => {
    const drawn = watchDrawing(window);
    const loader = heldLoader();
    const figure = mounting(document, createStandingPictures(loader));
    await figure.show(MAGE);
    assert.deepEqual([...loader.asked].sort(), filesOf("mage"));
    await loader.come(loader.asked.slice(1));
    assert.deepEqual(drawn, []);
    await loader.come();
    assert.deepEqual(drawn, pass(STARTING));
    const canvas = figure.host.querySelector("canvas");
    assert.deepEqual([canvas.width, canvas.height], [256, 64]);
    assert.ok(canvas.closest('[aria-hidden="true"]'), "hidden from readers");
    await figure.remove();
  }));

test("a changed dress is drawn once, in one pass in the order of the scene", () =>
  withPage(async ({ window, document }) => {
    const drawn = watchDrawing(window);
    const loader = heldLoader();
    const figure = mounting(document, createStandingPictures(loader));
    await figure.show(MAGE);
    await loader.come();
    drawn.length = 0;
    const gear = {
      head: "fiberCap",
      torso: "furTunic",
      secondHand: "hideShield",
      back: "hideCarrier",
    };
    let atCommit;
    await figure.show({ ...MAGE, gear }, () => (atCommit = [...drawn]));
    assert.deepEqual(atCommit, pass(DRESSED), "drawn before the paint");
    assert.deepEqual(drawn, pass(DRESSED));
    drawn.length = 0;
    // The same dress in another object is no change of it.
    await figure.show({ ...MAGE, gear: { ...gear, mainHand: null } });
    assert.deepEqual(drawn, []);
    assert.equal(loader.asked.length, filesOf("mage").length);
    await figure.remove();
  }));

test("a weapon of the main hand is drawn in the near hand of each frame, under the layers of its arm, and goes with it", () =>
  withPage(async ({ window, document }) => {
    // decision: D-445 "The figure wears what the character has on its gear, as in the scene (D-540), and changes at once when the player puts an item on or takes it off."
    const drawn = watchDrawing(window);
    const loader = heldLoader();
    const figure = mounting(document, createStandingPictures(loader));
    await figure.show(MAGE);
    await loader.come();
    drawn.length = 0;
    await figure.show({ ...MAGE, gear: { mainHand: "club" } });
    const weapons = drawn.filter(([href]) => href === WEAPONS);
    // The straight club, the third cell of its sheet, pointing ahead in each of the four frames.
    assert.deepEqual(
      weapons.map(([, sx, sy, x, , way]) => [sx, sy, Math.floor(x / 64), way]),
      [0, 1, 2, 3].map((frame) => [40, 0, frame, "bottom to 1,0"]),
    );
    assert.deepEqual(
      drawn.filter(([href]) => href !== WEAPONS),
      pass(STARTING),
    );
    // Of the first frame the near arm is the last depth, its layers lying over the weapon.
    const first = drawn.slice(1).filter(([, , , x]) => x < 64);
    assert.equal(first.at(-1 - STARTING.at(-1).length)[0], WEAPONS);
    // Another weapon of the same file is another picture.
    drawn.length = 0;
    await figure.show({ ...MAGE, gear: { mainHand: "stick" } });
    assert.ok(drawn.some(([href, sx]) => href === WEAPONS && sx === 0));
    // The sword comes from a picture of its own, once in each frame.
    drawn.length = 0;
    await figure.show({ ...MAGE, gear: { mainHand: "sword" } });
    assert.deepEqual(
      drawn.filter(([href]) => href !== SWORD),
      pass(STARTING),
    );
    assert.deepEqual(
      drawn
        .filter(([href]) => href === SWORD)
        .map(([, , sy, x]) => [sy, Math.floor(x / 64)]),
      [0, 1, 2, 3].map((frame) => [0, frame]),
    );
    drawn.length = 0;
    await figure.show(MAGE);
    assert.deepEqual(drawn, pass(STARTING));
    await figure.remove();
  }));

test("a later figure of an archetype whose pictures are here is drawn as it mounts", () =>
  withPage(async ({ window, document }) => {
    const drawn = watchDrawing(window);
    const loader = heldLoader();
    const pictures = createStandingPictures(loader);
    const first = mounting(document, pictures);
    await first.show(MAGE);
    await loader.come();
    drawn.length = 0;
    const second = mounting(document, pictures);
    await second.show(MAGE);
    assert.deepEqual(drawn, pass(STARTING));
    assert.equal(loader.asked.length, filesOf("mage").length);
    await first.remove();
    await second.remove();
  }));

test("a failed picture leaves the canvas clear, writes one line and is asked for again by the next mounting", () =>
  withPage(async ({ window, document }) => {
    const drawn = watchDrawing(window);
    const loader = heldLoader();
    const pictures = createStandingPictures(loader);
    const lines = [];
    const { error } = console;
    console.error = (line) => lines.push(line);
    try {
      const first = mounting(document, pictures);
      await first.show(MAGE);
      const [one, two, ...others] = loader.asked;
      await loader.fail([one, two]);
      await loader.come(others);
      assert.deepEqual(drawn, []);
      assert.deepEqual(lines, [
        "standing-not-drawn kind=EncodingError code=pictures-missing place=view/standing-strip.createStandingPictures",
      ]);
      loader.asked.length = 0;
      const second = mounting(document, pictures);
      await second.show(MAGE);
      assert.deepEqual(loader.asked, [one, two]);
      await loader.come();
      // The figure that stood all along gets its picture too.
      assert.deepEqual(drawn, [...pass(STARTING), ...pass(STARTING)]);
      await first.remove();
      await second.remove();
    } finally {
      console.error = error;
    }
  }));

test("a canvas that gives no context writes one line, once for the dress", () =>
  withPage(async ({ window, document }) => {
    window.HTMLCanvasElement.prototype.getContext = () => null;
    const loader = heldLoader();
    const figure = mounting(document, createStandingPictures(loader));
    const lines = [];
    const { error } = console;
    console.error = (line) => lines.push(line);
    try {
      await figure.show(MAGE);
      await loader.come();
      await figure.show(MAGE);
      assert.deepEqual(lines, [
        "standing-not-drawn kind=none code=no-context place=view/standing-figure.StandingFigure",
      ]);
      await figure.remove();
    } finally {
      console.error = error;
    }
  }));

test("a figure turned into another archetype shows nothing of the one before while its pictures are on the way", () =>
  withPage(async ({ window, document }) => {
    watchDrawing(window);
    const loader = heldLoader();
    const figure = mounting(document, createStandingPictures(loader));
    await figure.show(MAGE);
    await loader.come();
    const before = figure.host.querySelector("canvas");
    loader.asked.length = 0;
    await figure.show({ archetypeId: "craftsman", gear: null });
    // What the hand wields is the same picture for every archetype.
    assert.deepEqual(
      [...loader.asked].sort(),
      filesOf("craftsman").filter(
        (href) => ![WEAPONS, PICKAXE, IRON_PICKAXE, SWORD].includes(href),
      ),
    );
    assert.ok(figure.host.querySelector("canvas") !== before, "a clear canvas");
    await loader.come();
    loader.asked.length = 0;
    const drawn = watchDrawing(window);
    await figure.show(MAGE);
    assert.deepEqual(drawn, pass(STARTING), "back, drawn on its new canvas");
    await figure.remove();
  }));

test("a figure moves only where its place asks for motion", () =>
  withPage(async ({ document }) => {
    const figure = mounting(document, createStandingPictures(heldLoader()));
    const moving = () =>
      figure.host.querySelector(".standing-figure-moving") !== null;
    await figure.show(MAGE);
    assert.equal(moving(), false);
    await figure.show({ ...MAGE, moving: true });
    assert.equal(moving(), true);
    await figure.remove();
  }));
