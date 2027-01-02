// The painter of the camp picture of Siedziba (D-1690, D-1691) on canvases that write down what is
// painted, with pictures, a clock and timers the case drives.
import assert from "node:assert/strict";
import { test } from "node:test";
import { createCampPainter } from "../../dist/browser/view/camp-canvas.js";
import { campCloseUp } from "../../dist/browser/view/camp-scene.js";
import { CAMP_SITTING } from "../../dist/browser/sim/data/camp-scene.js";
import { campStore } from "../sim/camp-fixture.mjs";

const answered = () => new Promise((resolve) => setImmediate(resolve));

/** A canvas that writes down the pictures drawn on it and what is done to the whole of it. */
function canvas({ flat = true } = {}) {
  const drawn = [];
  const one = { width: 300, height: 150, drawn };
  const pen = {
    canvas: one,
    clearRect: () => drawn.push({ picture: "clear" }),
    drawImage(picture, sx, sy, sw, sh, x, y) {
      drawn.push({ picture: picture.href, x, y, filter: pen.filter });
    },
    filter: "none",
    save() {},
    restore() {},
    beginPath() {},
    ellipse() {},
    fill() {},
    setTransform() {},
    resetTransform() {},
  };
  one.getContext = () => (flat ? pen : null);
  one.paintings = () => drawn.filter((d) => d.picture === "clear").length;
  return one;
}

/** A painter with a clock at `time.now`, timers run by the case and pictures that come at once. */
function world({ fails = () => false } = {}) {
  const time = { now: 1000, timers: [] };
  const asked = [];
  const painter = createCampPainter({
    loadPicture(href) {
      asked.push(href);
      return fails(href)
        ? Promise.reject(new DOMException("gone", "EncodingError"))
        : Promise.resolve({ href });
    },
    now: () => time.now,
    later(run, ms) {
      const timer = { run, ms };
      time.timers.push(timer);
      return () => {
        time.timers = time.timers.filter((t) => t !== timer);
      };
    },
    firelight: () => "the firelight",
  });
  const tick = (ms) => {
    time.now += ms;
    const due = time.timers.filter((t) => t.ms <= ms);
    time.timers = time.timers.filter((t) => t.ms > ms);
    for (const { run } of due) run();
  };
  return { painter, time, asked, tick };
}

const memoryOf = (...places) => ({
  places: {},
  characters: places.map((place, index) => ({
    id: index + 1,
    archetypeId: "elementalMage",
    gear: {},
    place,
    current: null,
    stopped: false,
    walk: null,
    since: 0,
  })),
});

const view = (over = {}) => ({
  whole: canvas(),
  closeUp: null,
  camp: campStore({}, { fire: 100 }),
  memory: memoryOf(0),
  chosen: null,
  reducedMotion: false,
  ...over,
});

const CROPS = [
  ["the left and top edges", { x: 10, y: 20 }, { x: 0, y: 0 }],
  ["the right and bottom edges", { x: 330, y: 160 }, { x: 252, y: 109 }],
  // The middle of the seated figure at 137 − 31 / 2, the crop 84 × 51 about it.
  ["the middle", { x: 130, y: 137 }, { x: 88, y: 96 }],
];

for (const [where, at, corner] of CROPS)
  test(`the close-up stays inside the picture at ${where}`, () => {
    const figure = { ...at, movement: CAMP_SITTING };
    assert.deepEqual(campCloseUp(figure), corner);
  });

test("the pictures are asked for once each, and the whole and the close-up are painted when they have come", async () => {
  // decision: D-1690 "The camp picture stands at the top of Siedziba as one picture of the whole camp, a clearing in a forest of 336 × 160 pixels of its drawing, in full daylight and with no weather, with the campfire, a log to sit on and the chest, which looks the same whatever it holds."
  // decision: D-1691 "A click or a touch on a character on the camp picture (D-1690) shows its close-up, to the right of the picture in the computer layout and under it in the phone layout: a part of the picture about 84 × 51 pixels of its drawing, drawn at four times those pixels, 336 × 204 px at a page area 360 px wide too, which follows the character, with its name, its archetype, the line „W obozie …” of its card (D-447), „‹” and „›” to the previous and the next character at the camp in the order of the tab „Drużyna” (D-54), round and round, the link „Postać →” to its screen Postać and, in the phone layout, „✕”."
  // decision: D-532 "The camp picture of Siedziba (D-1690) also draws from whether its pictures have loaded and from whether the browser can draw it."
  const { painter, asked } = world();
  const shown = view({ closeUp: canvas(), chosen: 1 });
  painter.show(shown);
  painter.show(shown);
  assert.equal(shown.whole.drawn.length, 0);
  await answered();
  assert.equal(new Set(asked).size, asked.length);
  assert.ok(asked.includes("/sprites/forest-scene.png"));
  assert.ok(asked.includes("/sprites/mage-body.png"));
  assert.deepEqual([shown.whole.width, shown.whole.height], [336, 160]);
  assert.deepEqual([shown.closeUp.width, shown.closeUp.height], [84, 51]);
  const ground = (one) =>
    one.drawn.find((d) => d.picture === "/sprites/forest-scene.png");
  const signs = (one) =>
    one.drawn.filter((d) => d.picture === "/sprites/camp-signs.png");
  assert.deepEqual([ground(shown.whole).x, ground(shown.whole).y], [0, -22]);
  // The crop of the first place starts at 88, 96.
  assert.deepEqual(
    [ground(shown.closeUp).x, ground(shown.closeUp).y],
    [-88, -118],
  );
  assert.equal(signs(shown.whole).length, 1);
  assert.equal(signs(shown.closeUp).length, 0);
});

// Catches a close-up that stays at the character's place while the character walks.
test("the close-up is painted about where the character walks", async () => {
  // decision: D-1691 "A click or a touch on a character on the camp picture (D-1690) shows its close-up, to the right of the picture in the computer layout and under it in the phone layout: a part of the picture about 84 × 51 pixels of its drawing, drawn at four times those pixels, 336 × 204 px at a page area 360 px wide too, which follows the character"
  const { painter, time } = world();
  const memory = memoryOf(0);
  // A walk that starts now, so the character is at its start and not at its place.
  memory.characters[0].walk = { from: { x: 10, y: 20 }, startMs: time.now };
  const shown = view({ memory, closeUp: canvas(), chosen: 1 });
  painter.show(shown);
  await answered();
  const ground = shown.closeUp.drawn.find(
    (d) => d.picture === "/sprites/forest-scene.png",
  );
  // The crop at the left and top edges starts at 0, 0.
  assert.deepEqual([ground.x, ground.y], [0, -22]);
});

// Catches a neighbour's mark in the close-up, which reads as that of the chosen character.
test("the close-up holds the mark of the chosen character and of no other", async () => {
  const { painter, time } = world();
  const memory = memoryOf(0, 2);
  for (const character of memory.characters) character.stopped = true;
  const shown = view({ memory, closeUp: canvas(), chosen: 1 });
  const marks = (one) =>
    one.drawn
      .slice(one.drawn.findLastIndex((d) => d.picture === "clear"))
      .filter((d) => d.picture === "/sprites/camp-signs.png").length;
  painter.show(shown);
  await answered();
  assert.equal(marks(shown.closeUp), 1);
  // The two marks and the arrow.
  assert.equal(marks(shown.whole), 3);
  time.now += 1000;
  painter.show({ ...shown, chosen: 2 });
  assert.equal(marks(shown.closeUp), 1);
});

test("an extinguished campfire is painted grey and the next picture in colour", async () => {
  // decision: D-1690 "Its campfire is the campfire of the camp: it burns with a full flame, with a small one through the last 60 minutes of its burning, and extinguished, embers included, it stands as the extinguished campfire of the scene does (D-316), so in a new game it is extinguished until somebody lights it."
  const { painter } = world();
  const shown = view({ camp: campStore({}, { fire: 0 }) });
  painter.show(shown);
  await answered();
  const filterOf = (file) =>
    shown.whole.drawn.find((d) => d.picture === `/sprites/${file}`).filter;
  assert.equal(filterOf("fire.png"), "grayscale(1) brightness(0.55)");
  assert.equal(filterOf("chest.png"), "none");
});

// Catches a painting at every reading of the clock and at every frame of the page.
test("it paints at most 20 times a second and wakes at the next change of the picture", async () => {
  const { painter, time, tick } = world();
  const shown = view();
  painter.show(shown);
  await answered();
  assert.equal(shown.whole.paintings(), 1);
  // The flame changes at 1120 ms.
  assert.deepEqual(
    time.timers.map((t) => t.ms),
    [120],
  );
  time.now += 10;
  painter.show({ ...shown, chosen: 1 });
  assert.equal(shown.whole.paintings(), 1);
  assert.deepEqual(
    time.timers.map((t) => t.ms),
    [40],
  );
  tick(40);
  assert.equal(shown.whole.paintings(), 2);
  tick(70);
  assert.equal(shown.whole.paintings(), 3);
});

test("no work is done while the screen is not shown", async () => {
  const { painter, time, asked } = world();
  painter.show(null);
  assert.equal(asked.length, 0);
  const shown = view();
  painter.show(shown);
  await answered();
  painter.show(null);
  assert.equal(time.timers.length, 0);
  assert.equal(shown.whole.paintings(), 1);
});

// Catches a painting of what already stands under reduced motion, and a timer left running.
test("under reduced motion it does not wake and paints only where something new came", async () => {
  const { painter, time } = world();
  const shown = view({ reducedMotion: true });
  painter.show(shown);
  await answered();
  assert.equal(time.timers.length, 0);
  time.now += 1000;
  painter.show({ ...shown });
  assert.equal(shown.whole.paintings(), 1);
  time.now += 1000;
  painter.show({ ...shown, camp: campStore({}, { fire: 0 }) });
  assert.equal(shown.whole.paintings(), 2);
  assert.equal(time.timers.length, 0);
});

for (const [what, given, line] of [
  [
    "a picture that fails",
    { fails: (href) => href === "/sprites/chest.png" },
    "camp-not-drawn kind=EncodingError code=pictures-missing place=view/camp-canvas.createCampPainter",
  ],
  [
    "a browser with no flat canvas",
    { flat: false },
    "camp-not-drawn kind=none code=canvas-unavailable place=view/camp-canvas.createCampPainter",
  ],
])
  test(`${what} writes one line and leaves the canvas clear`, async (t) => {
    // decision: D-532 "The camp picture of Siedziba (D-1690) also draws from whether its pictures have loaded and from whether the browser can draw it."
    const lines = [];
    t.mock.method(console, "error", (text) => lines.push(text));
    const { painter, time } = world(given);
    const shown = view({ whole: canvas(given) });
    painter.show(shown);
    await answered();
    time.now += 1000;
    painter.show(shown);
    await answered();
    assert.deepEqual(lines, [line]);
    assert.equal(shown.whole.drawn.length, 0);
    assert.equal(time.timers.length, 0);
  });
