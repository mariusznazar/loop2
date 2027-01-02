// How the drawings page draws its cells (D-600): when a drawing is drawn, what part of the frame lands
// on its canvas, how many contexts of WebGL stand at once and what the page is told of them. The unit
// runs with a stage that records what it is given and with a clock, frames, a tab and a sight that each
// case drives by hand. The stand-ins hold no picture: how a drawing looks is seen in a browser alone.
import assert from "node:assert/strict";
import { test } from "node:test";
import { DRAWINGS_MODULES } from "./drawings-modules.mjs";
import { sceneSurroundings, watched } from "./scene-surroundings-fixture.mjs";

const { createDrawingUnit, drawingSurroundings } = await import(
  new URL("drawings/drawing-unit.js", DRAWINGS_MODULES)
);

const FOREST = { kind: { name: "the first place" }, layout: {} };
const MEADOW = { kind: { name: "the second place" }, layout: {} };
const CROP = { x: 96, y: 48, width: 160, height: 104 };
const FRAME = { x: 0, y: 0, width: 336, height: 152 };
/** The hours of two maps: a clear noon, where nothing moves, and a night of blizzard. */
const HOUR = { time: "noon", weather: "clear" };
const STORM = { time: "night", weather: "blizzard" };

/** A cell with a sheet of `frames` frames, each of which shows for 160 ms in the rows below. */
const sprite = (href, frames, { still = false, grey = false, mark } = {}) => ({
  label: href,
  loads: [],
  drawing: {
    kind: "sprite",
    picture: { href, width: 64, height: 64, frames },
    x: 144,
    y: 136,
    grey,
    still,
    mark,
  },
});

const background = (landscape, hour = HOUR) => ({
  label: landscape.kind.name,
  loads: [],
  drawing: { kind: "landscape", landscape, hour },
});

const rowOf = (...cells) => ({
  kind: "things",
  key: "picture",
  label: "",
  cells,
});

/** A figure of a torso alone, whose frame reaches two rows below the line it stands on. */
const TORSO = { file: "made-torso.png", width: 16, height: 32, frames: 1 };
const FIGURE = {
  drawnFacing: "right",
  frame: { width: 64, height: 64 },
  baseColumn: 30,
  sink: 2,
  torso: {
    upright: {
      picture: TORSO,
      cell: 0,
      points: { base: { x: 10, y: 20 } },
      box: { left: 8, top: 4, right: 12, bottom: 25 },
    },
  },
  parts: {
    head: null,
    nearArm: null,
    farArm: null,
    nearLeg: null,
    farLeg: null,
  },
};

/** An image of 160 ms that stands `forward` pixels ahead of the figure's place. */
const postureAt = (forward) => ({
  parts: {
    torso: { drawing: "upright" },
    head: { drawing: "level" },
    nearArm: { drawing: "straight" },
    farArm: { drawing: "straight" },
    nearLeg: { drawing: "straight" },
    farLeg: { drawing: "straight" },
  },
  shift: { forward, up: 0 },
});

/** A cell of the figure in a described movement, facing right and facing left, on the line 136. */
const described = (images = [postureAt(0), postureAt(3)]) => ({
  label: "obecny",
  loads: [],
  drawing: {
    kind: "movement",
    figure: FIGURE,
    movement: {
      kind: "described",
      images,
      beatMs: 160,
      repeats: true,
      still: images.length - 1,
      holds: {},
    },
    held: {},
    things: {},
    stands: [
      { faces: "right", x: 112, y: 138 },
      { faces: "left", x: 176, y: 138 },
    ],
  },
});

/** A canvas of the page with the copies made onto it. */
function pageCanvas() {
  const copies = [];
  const pen = {
    imageSmoothingEnabled: true,
    drawImage(source, ...area) {
      const smooth = pen.imageSmoothingEnabled;
      copies.push({ shown: source.shown, area, smooth });
    },
  };
  const canvas = { copies, getContext: () => pen };
  // As in a browser, a new count of pixels sets the pen back.
  for (const side of ["width", "height"]) {
    let value = 0;
    Object.defineProperty(canvas, side, {
      get: () => value,
      set(next) {
        value = next;
        pen.imageSmoothingEnabled = true;
      },
    });
  }
  return canvas;
}

/** The contexts of WebGL the unit takes, which a case loses and brings back as a browser does. */
function contexts({ none = false } = {}) {
  const made = [];
  let most = 0;
  const standing = () => made.filter(({ given }) => !given).length;
  return {
    made,
    standing,
    most: () => most,
    createCanvas() {
      const canvas = new EventTarget();
      const one = { canvas, lost: false, given: false };
      const giving = {
        loseContext() {
          one.lost = true;
          one.given = true;
        },
      };
      const context = {
        isContextLost: () => one.lost,
        getExtension: (name) => (name === "WEBGL_lose_context" ? giving : null),
      };
      canvas.getContext = (kind) => {
        assert.equal(kind, "webgl2");
        if (none) return null;
        if (!made.includes(one)) made.push(one);
        most = Math.max(most, standing());
        return context;
      };
      return canvas;
    },
    /** Loses the context; gives whether the page asked the browser to bring it back. */
    lose(one) {
      one.lost = true;
      const event = new Event("webglcontextlost", { cancelable: true });
      one.canvas.dispatchEvent(event);
      return event.defaultPrevented;
    },
    regain(one) {
      one.lost = false;
      one.canvas.dispatchEvent(new Event("webglcontextrestored"));
    },
  };
}

/** A stage that records what it is given and, as the stage of the game, tells of its context. */
function stages() {
  const opened = [];
  const draws = [];
  function open(parts) {
    const { canvas, context, onLost, onRegained } = parts;
    if (context.isContextLost()) {
      onLost();
      return null;
    }
    const one = { parts, released: false };
    opened.push(one);
    canvas.addEventListener("webglcontextlost", onLost);
    canvas.addEventListener("webglcontextrestored", onRegained);
    return {
      draw(shown, { width, height, density }) {
        assert.equal(one.released, false);
        canvas.width = Math.floor(width * density);
        canvas.height = Math.floor(height * density);
        canvas.shown = shown;
        draws.push({ shown, width, parts });
      },
      release() {
        canvas.removeEventListener("webglcontextlost", onLost);
        canvas.removeEventListener("webglcontextrestored", onRegained);
        one.released = true;
      },
    };
  }
  return { opened, draws, open };
}

/** The unit on a page a case drives by hand; `news` is what the page is told. */
function setUp({ noContext = false, openStage } = {}) {
  let now = 0;
  let tellSight = () => {};
  let asked = 0;
  const frames = new Map();
  const watchedCanvases = new Set();
  const news = [];
  const graphics = contexts({ none: noContext });
  const { opened, draws, open } = stages();
  const tab = watched(true);
  const density = watched(1);
  const reducedMotion = watched(false);
  const unit = createDrawingUnit(
    {
      ...sceneSurroundings({
        readLook: (hour) => ({
          hour,
          moving: (hour?.weather ?? "clear") === "clear" ? null : {},
        }),
        now: () => now,
        requestFrame(run) {
          frames.set((asked += 1), run);
          return asked;
        },
        cancelFrame: (frame) => frames.delete(frame),
        tabInFront: tab,
        density,
        reducedMotion,
      }),
      watchSight(told) {
        tellSight = told;
        return {
          add: (canvas) => watchedCanvases.add(canvas),
          remove: (canvas) => watchedCanvases.delete(canvas),
          end: () => watchedCanvases.clear(),
        };
      },
      createCanvas: graphics.createCanvas,
      openStage: (parts) => (openStage ?? open)(parts, open),
      pictures: "the pictures",
      tell: (one) => news.push(one),
    },
    { landscape: FOREST, hour: HOUR, warmth: 0 },
  );
  const sight = (inside, canvases) => {
    for (const canvas of canvases) assert.ok(watchedCanvases.has(canvas));
    tellSight(new Map(canvases.map((canvas) => [canvas, inside])));
  };
  return {
    unit,
    graphics,
    opened,
    draws,
    news,
    tab,
    density,
    reducedMotion,
    asked: () => frames.size,
    watchedCanvases,
    /** Gives the unit a canvas for the cell, out of sight until `see`. */
    place(row, cell, { scale = 1, crop = CROP } = {}) {
      const canvas = pageCanvas();
      canvas.end = unit.add(canvas, { row, cell, crop, scale });
      return canvas;
    },
    see: (...canvases) => sight(true, canvases),
    hide: (...canvases) => sight(false, canvases),
    /** Runs the frames asked for, `ms` later. */
    frame(ms) {
      now += ms;
      const due = [...frames.values()];
      frames.clear();
      for (const run of due) run();
    },
  };
}

const framesShown = (canvas) =>
  canvas.copies.map(({ shown }) => shown.things[0].frame);
const copiesOf = (canvases) => canvases.map(({ copies }) => copies.length);

test("the crop is copied pixel for pixel and unsmoothed, from its place in the frame of each size", () => {
  const bench = setUp();
  const cell = sprite("figure", 1);
  const small = bench.place(rowOf(cell), cell);
  const large = bench.place(rowOf(cell), cell, { scale: 2 });
  bench.see(small, large);
  assert.deepEqual(
    bench.draws.map(({ width }) => width),
    [336, 672],
  );
  // The place and the size of the crop in the frame, then the whole canvas at the same size.
  assert.deepEqual(small.copies[0].area, [96, 48, 160, 104, 0, 0, 160, 104]);
  assert.deepEqual(large.copies[0].area, [192, 96, 320, 208, 0, 0, 320, 208]);
  assert.deepEqual([small.width, small.height], [160, 104]);
  assert.deepEqual([large.width, large.height], [320, 208]);
  assert.equal(small.copies[0].smooth, false);
  assert.equal(large.copies[0].smooth, false);
});

test("at a density that is no whole number the crop takes whole pixels and stays within the frame", () => {
  const bench = setUp();
  bench.density.set(1.25);
  const cell = sprite("figure", 1);
  const crop = { x: 97, y: 47, width: 162, height: 105 };
  const canvas = bench.place(rowOf(cell), cell, { crop });
  bench.see(canvas);
  // The frame is 420 × 190 pixels: 97 → 121.25, 97 + 162 → 323.75, 47 → 58.75, 152 → 190.
  assert.deepEqual(canvas.copies[0].area, [121, 59, 203, 131, 0, 0, 203, 131]);
});

test("the stage gets the picture where the cell puts it, the warmth and nothing else of a scene", () => {
  // decision: D-600 "The page draws with the scene's own code"
  // decision: D-600 "The drawings of the scene are those of its characters, creatures, things and backgrounds; the icons of the interface over the scene, and the frost, the glow of Otulina and the specks of light it draws with no picture, are none of them."
  const bench = setUp();
  bench.unit.choose({ landscape: MEADOW, hour: HOUR, warmth: 0.6 });
  const cell = sprite("fire", 3, {
    grey: true,
    still: true,
    mark: "full-flame",
  });
  bench.see(bench.place(rowOf(cell), cell));
  const [{ shown, parts }] = bench.draws;
  assert.deepEqual(shown, {
    things: [
      {
        picture: { href: "fire", width: 64, height: 64, frames: 3 },
        frame: 0,
        x: 144,
        y: 136,
        faces: "right",
        mirrored: false,
        grey: true,
        mark: "full-flame",
      },
    ],
    view: { x: 0, y: 0, width: 336, height: 152 },
    character: null,
    strengths: { warmth: 0.6, gold: 0, cold: 0, frost: 0 },
    glow: null,
    specks: [],
    elements: { badge: null, flight: null, plaques: [] },
    moves: false,
    momentEnds: null,
    weatherTime: 0,
  });
  assert.equal(parts.landscape, MEADOW);
  assert.equal(parts.pictures, "the pictures");
  assert.deepEqual(parts.look, { hour: HOUR, moving: null });
});

test("a drawing is drawn again only when its frame changes, and all cells of a row in one frame of the page", () => {
  const bench = setUp();
  const cells = [sprite("present", 4), sprite("variant", 4)];
  const row = rowOf(...cells);
  const canvases = cells.map((cell) => bench.place(row, cell));
  bench.see(...canvases);
  assert.equal(bench.draws.length, 2);
  bench.frame(100);
  assert.equal(bench.draws.length, 2);
  // A slow computer: the next frame of the page comes two frames of the sheet later.
  bench.frame(250);
  assert.deepEqual(canvases.map(framesShown), [
    [0, 2],
    [0, 2],
  ]);
});

test("a cell of a described movement gives the stage the figure of layers facing right and, mirrored, facing left", () => {
  const bench = setUp();
  const cell = described([postureAt(0)]);
  bench.see(bench.place(rowOf(cell), cell));
  // The lowest filled row of the torso, its row 25, falls on row 61 of the frame, over the two rows of
  // the sink; the base of the torso, its column 10, stands over column 30, and over 34 where mirrored.
  const layer = { picture: TORSO, cell: 0, y: 36, turns: 0 };
  const figure = { y: 136, width: 64, height: 64, sink: 2, grey: false };
  assert.deepEqual(bench.draws[0].shown.things, [
    {
      ...figure,
      faces: "right",
      x: 112,
      layers: [{ ...layer, x: 20, mirrored: false }],
    },
    {
      ...figure,
      faces: "left",
      x: 176,
      layers: [{ ...layer, x: 28, mirrored: true }],
    },
  ]);
  assert.equal(bench.draws[0].shown.character, null);
  // One image alone never changes.
  assert.equal(bench.asked(), 0);
});

/** The left edges of the layers of the two figures, which tell one image of the movement from another. */
const layersShown = (canvas) =>
  canvas.copies.map(({ shown }) =>
    shown.things.map(({ layers }) => layers[0].x),
  );

test("a cell of a described movement is drawn again only when its image changes, and moves on", () => {
  const bench = setUp();
  const cell = described();
  const canvas = bench.place(rowOf(cell), cell);
  bench.see(canvas);
  bench.frame(100);
  assert.equal(canvas.copies.length, 1);
  bench.frame(60);
  assert.deepEqual(layersShown(canvas), [
    [20, 28],
    [23, 25],
  ]);
  assert.equal(bench.asked(), 1);
});

test("under reduced motion a cell of a described movement stands on its still image", () => {
  const bench = setUp();
  bench.reducedMotion.set(true);
  const cell = described();
  const canvas = bench.place(rowOf(cell), cell);
  bench.see(canvas);
  assert.deepEqual(layersShown(canvas), [[23, 25]]);
  assert.equal(bench.asked(), 0);
});

test("a still drawing asks for no frame of the page, and neither does a moving one under reduced motion", () => {
  const bench = setUp();
  const still = [sprite("fire", 3, { still: true }), sprite("bush", 1)];
  bench.see(...still.map((cell) => bench.place(rowOf(cell), cell)));
  assert.equal(bench.draws.length, 2);
  assert.equal(bench.asked(), 0);

  const moving = sprite("figure", 4);
  const canvas = bench.place(rowOf(moving), moving);
  bench.see(canvas);
  // The drawings that stood in sight already are not drawn with it.
  assert.equal(bench.draws.length, 3);
  assert.equal(bench.asked(), 1);
  bench.frame(160);
  bench.reducedMotion.set(true);
  assert.deepEqual(framesShown(canvas), [0, 1, 0]);
  assert.equal(bench.asked(), 0);
});

test("nothing is drawn out of sight, and what comes into sight is drawn at once at the frame of that time", () => {
  const bench = setUp();
  const cell = sprite("figure", 4);
  const canvas = bench.place(rowOf(cell), cell);
  assert.equal(bench.graphics.made.length, 0);
  bench.see(canvas);
  bench.hide(canvas);
  bench.frame(330);
  bench.unit.choose({ landscape: MEADOW, hour: HOUR, warmth: 0.6 });
  assert.equal(bench.draws.length, 1);
  assert.equal(bench.asked(), 0);
  bench.see(canvas);
  assert.deepEqual(framesShown(canvas), [0, 2]);
  assert.equal(bench.draws[1].parts.landscape, MEADOW);
});

test("nothing is drawn in a hidden tab, and its return draws what is in sight", () => {
  const bench = setUp();
  const cell = sprite("figure", 4);
  const canvas = bench.place(rowOf(cell), cell);
  bench.see(canvas);
  bench.tab.set(false);
  assert.equal(bench.asked(), 0);
  bench.density.set(2);
  bench.unit.choose({ landscape: FOREST, hour: HOUR, warmth: 0.6 });
  bench.frame(160);
  assert.equal(bench.draws.length, 1);
  bench.tab.set(true);
  assert.deepEqual(framesShown(canvas), [0, 1]);
});

test("a drawing whose canvas is taken out is drawn no more", () => {
  const bench = setUp();
  const cell = sprite("figure", 4);
  const canvas = bench.place(rowOf(cell), cell);
  bench.see(canvas);
  canvas.end();
  assert.equal(bench.watchedCanvases.size, 0);
  bench.frame(160);
  assert.equal(canvas.copies.length, 1);
  assert.equal(bench.asked(), 0);
});

test("over changes of the map, the streak and the density no more than three contexts ever stand", () => {
  const bench = setUp();
  const { graphics } = bench;
  const cell = sprite("bush", 1);
  const figures = [1, 2].map((scale) =>
    bench.place(rowOf(cell), cell, { scale }),
  );
  const backgrounds = [background(FOREST), background(MEADOW)];
  const wide = backgrounds.flatMap((one) =>
    [1, 2].map((scale) =>
      bench.place(rowOf(...backgrounds), one, { scale, crop: FRAME }),
    ),
  );
  bench.see(...figures, ...wide);
  assert.equal(graphics.most(), 3);
  // The two sizes stay open; the context of the backgrounds is given back after its round.
  assert.equal(graphics.standing(), 2);
  assert.equal(graphics.made.length, 3);

  // Another map changes the figures alone, on the two canvases they have.
  bench.unit.choose({ landscape: MEADOW, hour: HOUR, warmth: 0 });
  assert.deepEqual(copiesOf(figures), [2, 2]);
  assert.deepEqual(copiesOf(wide), [1, 1, 1, 1]);
  assert.equal(graphics.made.length, 3);

  bench.unit.choose({ landscape: MEADOW, hour: HOUR, warmth: 0.6 });
  bench.density.set(2);
  assert.deepEqual(copiesOf(figures), [4, 4]);
  assert.deepEqual(copiesOf(wide), [3, 3, 3, 3]);
  // One context for each of the two rounds.
  assert.equal(graphics.made.length, 5);
  assert.equal(graphics.most(), 3);
  assert.equal(graphics.standing(), 2);
  assert.deepEqual(bench.news, []);
});

test("a stage stays open while its map does, and the one of another map opens after it is released", () => {
  const bench = setUp();
  const cell = sprite("figure", 4);
  bench.see(bench.place(rowOf(cell), cell));
  bench.frame(160);
  bench.unit.choose({ landscape: FOREST, hour: HOUR, warmth: 0.6 });
  assert.equal(bench.opened.length, 1);
  bench.unit.choose({ landscape: MEADOW, hour: HOUR, warmth: 0.6 });
  assert.deepEqual(
    bench.opened.map(({ parts, released }) => [parts.landscape, released]),
    [
      [FOREST, true],
      [MEADOW, false],
    ],
  );
});

// Catches a stage lit by no map, or one kept when another map with the same place has another hour.
test("the stage is lit by the hour of the chosen map, and opened anew where the hour alone changes", () => {
  const bench = setUp();
  const cell = sprite("bush", 1);
  bench.see(bench.place(rowOf(cell), cell));
  bench.unit.choose({ landscape: FOREST, hour: STORM, warmth: 0 });
  assert.deepEqual(
    bench.draws.map(({ parts }) => parts.look.hour),
    [HOUR, STORM],
  );
});

// Catches a weather that stands still under the figures, or a clock that reaches a background.
test("the moving weather of the chosen map moves under a still figure, and stands on every background", () => {
  const bench = setUp();
  bench.unit.choose({ landscape: FOREST, hour: STORM, warmth: 0 });
  const cell = sprite("bush", 1);
  const wood = background(MEADOW, STORM);
  const figure = bench.place(rowOf(cell), cell);
  const wide = bench.place(rowOf(wood), wood, { crop: FRAME });
  bench.see(figure, wide);
  bench.frame(40);
  bench.frame(40);
  const times = (canvas) => canvas.copies.map(({ shown }) => shown.weatherTime);
  assert.deepEqual(times(figure), [0, 40, 80]);
  assert.deepEqual(times(wide), [0]);
  assert.equal(
    bench.draws.find(
      ({ width, parts }) => parts.landscape === MEADOW && width === 336,
    ).parts.look.hour,
    STORM,
  );

  bench.reducedMotion.set(true);
  assert.equal(times(figure).at(-1), 0);
  assert.equal(bench.asked(), 0);
});

test("each background stands on its own landscape in both sizes, with no thing on it", () => {
  const bench = setUp();
  bench.unit.choose({ landscape: MEADOW, hour: HOUR, warmth: 0 });
  const cells = [background(FOREST), background(MEADOW)];
  // Each size of all of them first: the order on the page opens no stage twice.
  const canvases = [1, 2].flatMap((scale) =>
    cells.map((cell) =>
      bench.place(rowOf(...cells), cell, { scale, crop: FRAME }),
    ),
  );
  bench.see(...canvases);
  assert.deepEqual(
    bench.draws.map(({ parts, width, shown }) => [
      parts.landscape,
      width,
      shown.things.length,
    ]),
    [
      [FOREST, 336, 0],
      [FOREST, 672, 0],
      [MEADOW, 336, 0],
      [MEADOW, 672, 0],
    ],
  );
  // One stage for each landscape, and none left open.
  assert.deepEqual(
    bench.opened.map(({ released }) => released),
    [true, true],
  );
  assert.deepEqual(
    canvases[3].copies[0].area,
    [0, 0, 672, 304, 0, 0, 672, 304],
  );
});

test("a loss of two contexts is told once and stops the drawing; the return of both is told once and draws all anew", () => {
  const bench = setUp();
  const { graphics } = bench;
  const cell = sprite("figure", 4);
  const wood = background(FOREST);
  const canvases = [
    ...[1, 2].map((scale) => bench.place(rowOf(cell), cell, { scale })),
    bench.place(rowOf(wood), wood, { crop: FRAME }),
  ];
  bench.see(...canvases);
  const [small, large] = graphics.made;
  // The browser brings back only a context whose loss the page has prevented.
  assert.equal(graphics.lose(small), true);
  assert.equal(graphics.lose(large), true);
  assert.equal(bench.asked(), 0);
  bench.density.set(2);
  bench.density.set(1);
  assert.deepEqual(bench.news, [{ kind: "lost" }]);
  assert.equal(bench.draws.length, 3);

  graphics.regain(small);
  assert.deepEqual(bench.news, [{ kind: "lost" }]);
  graphics.regain(large);
  assert.deepEqual(bench.news, [{ kind: "lost" }, { kind: "regained" }]);
  // Nothing but the contexts changed, and yet the background is drawn anew too.
  assert.deepEqual(copiesOf(canvases), [2, 2, 2]);
  assert.equal(graphics.most(), 3);
});

test("a context found lost where the stage of another map is to open is told as lost, and its return as regained", () => {
  const bench = setUp();
  const { graphics } = bench;
  const cell = sprite("bush", 1);
  const canvas = bench.place(rowOf(cell), cell);
  bench.see(canvas);
  const [one] = graphics.made;
  // The context is lost already, and the browser has not told of it yet.
  one.lost = true;
  bench.unit.choose({ landscape: MEADOW, hour: HOUR, warmth: 0 });
  assert.deepEqual(bench.news, [{ kind: "lost" }]);
  assert.equal(graphics.lose(one), true);
  graphics.regain(one);
  assert.deepEqual(bench.news, [{ kind: "lost" }, { kind: "regained" }]);
  assert.equal(canvas.copies.length, 2);
  assert.equal(bench.draws.at(-1).parts.landscape, MEADOW);
});

test("a context lost during a round of backgrounds is told, and the round is made again once it is back", () => {
  let losing = true;
  const bench = setUp({
    openStage(parts, open) {
      const stage = open(parts);
      if (losing) bench.graphics.made[0].lost = true;
      return stage;
    },
  });
  const { graphics } = bench;
  const wood = background(FOREST);
  const canvas = bench.place(rowOf(wood), wood, { crop: FRAME });
  bench.see(canvas);
  assert.deepEqual(bench.news, [{ kind: "lost" }]);
  bench.unit.choose({ landscape: FOREST, hour: HOUR, warmth: 0.6 });
  assert.equal(graphics.made.length, 1);

  losing = false;
  assert.equal(graphics.lose(graphics.made[0]), true);
  graphics.regain(graphics.made[0]);
  assert.deepEqual(bench.news, [{ kind: "lost" }, { kind: "regained" }]);
  assert.equal(canvas.copies.at(-1).shown.strengths.warmth, 0.6);
  assert.equal(graphics.most(), 1);
  assert.equal(graphics.standing(), 0);
});

const throws = (words) => () => {
  throw new Error(words);
};
const FAILURES = [
  ["a browser that gives no context", { noContext: true }],
  ["a stage that does not open", { openStage: () => null }],
  [
    "a stage that throws while it opens",
    { openStage: throws("The stage was given no picture.") },
  ],
  [
    "a stage that throws while it draws",
    { openStage: () => ({ draw: throws("No drawing."), release() {} }) },
  ],
  [
    "a stage that reports a fault while it draws",
    {
      openStage: ({ onFailed }) => ({
        draw: () => onFailed(new Error("A shader does not compile.")),
        release() {},
      }),
    },
  ],
];

for (const [name, given] of FAILURES)
  test(`${name} is told once as failed, and every context is given back`, () => {
    const bench = setUp(given);
    const cell = sprite("figure", 4);
    const wood = background(FOREST);
    bench.see(
      bench.place(rowOf(cell), cell),
      bench.place(rowOf(cell), cell, { scale: 2 }),
      bench.place(rowOf(wood), wood, { crop: FRAME }),
    );
    bench.density.set(2);
    bench.unit.choose({ landscape: MEADOW, hour: HOUR, warmth: 0 });
    assert.deepEqual(
      bench.news.map(({ kind }) => kind),
      ["failed"],
    );
    assert.ok(bench.news[0].error instanceof Error);
    assert.equal(bench.graphics.standing(), 0);
    assert.equal(bench.asked(), 0);
  });

test("a fault of a background is told as failed and gives back the context of the round too", () => {
  const bench = setUp({ openStage: throws("The stage was given no picture.") });
  const wood = background(FOREST);
  bench.see(bench.place(rowOf(wood), wood, { crop: FRAME }));
  assert.equal(bench.news.length, 1);
  assert.equal(bench.graphics.made.length, 1);
  assert.equal(bench.graphics.standing(), 0);
});

test("a fault a stage reports between two drawings is told as failed", () => {
  const bench = setUp();
  const cell = sprite("figure", 4);
  bench.see(bench.place(rowOf(cell), cell));
  const error = new Error("A shader does not compile.");
  bench.opened[0].parts.onFailed(error);
  assert.deepEqual(bench.news, [{ kind: "failed", error }]);
  assert.equal(bench.asked(), 0);
  assert.equal(bench.opened[0].released, true);
});

test("a unit given up draws no more, gives back its contexts and tells nothing of their loss", () => {
  const bench = setUp();
  const cell = sprite("figure", 4);
  bench.see(bench.place(rowOf(cell), cell));
  bench.unit.dispose();
  assert.equal(bench.graphics.standing(), 0);
  assert.equal(bench.opened[0].released, true);
  assert.equal(bench.asked(), 0);
  // The loss is not prevented, so the browser does not bring the context back.
  assert.equal(bench.graphics.lose(bench.graphics.made[0]), false);
  bench.density.set(2);
  assert.equal(bench.draws.length, 1);
  assert.deepEqual(bench.news, []);
});

test("the page tells of all canvases whose sight changed at one instant in one call", () => {
  let speak = null;
  const observed = [];
  class IntersectionObserver {
    constructor(told) {
      speak = told;
    }
    observe(canvas) {
      observed.push(canvas);
    }
  }
  const told = [];
  const watch = drawingSurroundings({
    document: {},
    IntersectionObserver,
  }).watchSight((changes) => told.push([...changes]));
  watch.add("one");
  watch.add("two");
  assert.deepEqual(observed, ["one", "two"]);
  // A canvas that crossed the edge twice since the last call stands in it twice, the latest last.
  speak([
    { target: "one", isIntersecting: false },
    { target: "two", isIntersecting: true },
    { target: "one", isIntersecting: true },
  ]);
  assert.deepEqual(told, [
    [
      ["one", true],
      ["two", true],
    ],
  ]);
});

/** A layer of made pictures, a frames sheet of twenty columns and a sheet of parts. */
const layer = (name) => ({
  frames: { file: `${name}.png`, width: 64, height: 64, frames: 20, rows: 6 },
  parts: { file: `${name}-parts.png`, width: 16, height: 32, frames: 1 },
});

const WARDROBE = {
  archetype: "made",
  layers: {
    made: {
      body: layer("body"),
      start: {
        head: layer("hat"),
        torso: layer("shirt"),
        legs: layer("hose"),
      },
      worn: { coat: layer("coat") },
    },
  },
};

const COAT = { torso: "coat" };

/** A cell of the death of a figure of layers: two frames from column four, grey. */
const ready = () => ({
  label: "obecny",
  loads: [],
  drawing: {
    kind: "ready",
    figure: { frame: { width: 64, height: 64 }, sink: 2 },
    wardrobe: WARDROBE,
    columns: { first: 4, frames: 2 },
    x: 144,
    y: 138,
    grey: true,
  },
});

const filesOf = ({ layers }) =>
  [...new Set(layers.map(({ picture }) => picture.file))].sort();
const hrefs = (...names) => names.map((name) => `${name}.png`);

test("a cell of a ready motion gives the stage a grey or coloured figure of the layers of the chosen outfit", () => {
  const bench = setUp();
  const cell = ready();
  bench.see(bench.place(rowOf(cell), cell));
  bench.frame(160);
  const [first, second] = bench.draws.map(({ shown }) => shown.things[0]);
  assert.deepEqual(
    { ...first, layers: null },
    {
      layers: null,
      faces: "right",
      x: 144,
      y: 136,
      width: 64,
      height: 64,
      sink: 2,
      grey: true,
    },
  );
  assert.deepEqual(filesOf(first), hrefs("body", "hat", "hose", "shirt"));
  // The body fills all six depths, in the column of the sheet's frame.
  const cellsOfBody = (figure) =>
    figure.layers
      .filter(({ picture }) => picture.file === "body.png")
      .map((each) => each.cell);
  assert.deepEqual(cellsOfBody(first), [4, 24, 44, 64, 84, 104]);
  assert.deepEqual(cellsOfBody(second), [5, 25, 45, 65, 85, 105]);
});

test("another outfit draws the figures of layers anew and nothing that wears nothing", () => {
  const bench = setUp();
  const cell = ready();
  const moved = described([postureAt(0)]);
  moved.drawing.wardrobe = WARDROBE;
  const sheet = sprite("bush", 1);
  const canvases = [cell, moved, sheet].map((each) =>
    bench.place(rowOf(each), each),
  );
  bench.see(...canvases);
  const choose = (gear) =>
    bench.unit.choose({ landscape: FOREST, hour: HOUR, warmth: 0, gear });
  const [ofReady, ofMoved] = canvases;
  const wears = (canvas) => filesOf(canvas.copies.at(-1).shown.things[0]);
  assert.deepEqual(wears(ofMoved), ["body-parts.png", "shirt-parts.png"]);

  choose(COAT);
  assert.deepEqual(copiesOf(canvases), [2, 2, 1]);
  assert.deepEqual(wears(ofReady), hrefs("body", "coat", "hat", "hose"));
  assert.deepEqual(wears(ofMoved), ["body-parts.png", "coat-parts.png"]);

  choose(COAT);
  assert.deepEqual(copiesOf(canvases), [2, 2, 1]);
  choose(null);
  assert.deepEqual(wears(ofReady), hrefs("body", "hat", "hose", "shirt"));
});
