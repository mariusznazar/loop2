// What the camp picture of Siedziba holds at a moment (D-1690, D-1691): the list in the order of
// painting, the next moment it changes and the box of a figure. Points and frames are worked out by
// hand from the numbers of the picture.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  CAMP_PICTURE,
  CAMP_SITTING,
} from "../../dist/browser/sim/data/camp-scene.js";
import { campFigures } from "../../dist/browser/view/camp-figures.js";
import {
  campCloseUp,
  campFigureBox,
  campPicture,
} from "../../dist/browser/view/camp-scene.js";
import { GAME_MOVEMENTS } from "../../dist/browser/view/scene-movement.js";
import { campStore } from "../sim/camp-fixture.mjs";
import { decodePng } from "./png-pixels.mjs";

const figure = (over = {}) => ({
  id: 1,
  archetypeId: "elementalMage",
  gear: {},
  place: 0,
  x: 130,
  y: 137,
  faces: "right",
  movement: CAMP_SITTING,
  held: {},
  ms: 0,
  stopped: false,
  ...over,
});

const picture = (over = {}) =>
  campPicture({
    camp: campStore({}, { fire: 100 }),
    figures: [],
    chosen: null,
    nowMs: 0,
    reducedMotion: false,
    ...over,
  });
const camp = (fire) => campStore({}, { fire });

/** A word for each item: its file, or its kind for what is no picture. */
const words = ({ items }) =>
  items.map((item) =>
    item.picture ? `${item.kind} ${item.picture.file}` : item.kind,
  );
const fireOf = ({ items }) =>
  items.find((item) => item.picture?.file.startsWith("fire"));
const spotOf = ({ x, y }) => [x, y];

// Catches the small flame taken up a minute late or early and a burnt out fire that still burns.
test("the campfire is full above 60 minutes, small through the last 60 and grey and still at 0", () => {
  // decision: D-1690 "Its campfire is the campfire of the camp: it burns with a full flame, with a small one through the last 60 minutes of its burning"
  const at = (fire) => fireOf(picture({ camp: camp(fire), nowMs: 330 }));
  assert.equal(at(61).picture.file, "fire.png");
  assert.equal(at(60).picture.file, "fire-small.png");
  assert.equal(at(1).picture.file, "fire-small.png");
  assert.equal(at(0).picture.file, "fire.png");
  assert.equal(at(0).grey, true);
  assert.equal(at(61).grey, undefined);
  // 330 ms is the third frame of 160 ms; the burnt out fire stands on its first.
  assert.deepEqual([at(61).sx, at(60).sx, at(0).sx], [64, 64, 0]);
  assert.deepEqual(spotOf(at(61)), [142, 102]);
});

// Catches embers taken for a burning campfire.
test("embers stand as the extinguished campfire, with no light", () => {
  // decision: D-1690 "Its campfire is the campfire of the camp: it burns with a full flame, with a small one through the last 60 minutes of its burning, and extinguished, embers included, it stands as the extinguished campfire of the scene does"
  const embers = { ...camp(0), emberMinutesLeft: 30 };
  const shown = picture({ camp: embers });
  assert.equal(fireOf(shown).grey, true);
  assert.equal(words(shown).includes("light"), false);
  assert.equal(shown.nextMs, null);
});

// Catches a figure painted under the thing it stands before, and a sign under a figure.
test("the ground, the light and the shadows come first, then everything by its bottom line, then the signs", () => {
  // decision: D-1690 "The camp picture stands at the top of Siedziba as one picture of the whole camp, a clearing in a forest of 336 × 160 pixels of its drawing, in full daylight and with no weather, with the campfire, a log to sit on and the chest, which looks the same whatever it holds."
  const shown = picture({
    figures: [
      figure({ id: 1, x: 200, y: 150, stopped: true }),
      figure({ id: 2, x: 200, y: 117 }),
    ],
    chosen: 1,
  });
  assert.deepEqual(words(shown), [
    "sprite forest-scene.png",
    "sprite forest-scene.png",
    "light",
    ...Array(5).fill("shadow"),
    "sprite chest.png",
    "figure",
    "sprite fed-log.png",
    "sprite fire.png",
    "figure",
    "sprite camp-signs.png",
    "arrow camp-signs.png",
  ]);
  const [upper, lower, , , , chest, , log] = [
    ...shown.items.slice(0, 2),
    ...shown.items.slice(5),
  ];
  // The forest is drawn 22 px up, and its bottom 32 rows once more right under it.
  assert.deepEqual([upper.y, upper.height], [-22, 152]);
  assert.deepEqual([lower.y, lower.sy, lower.height], [130, 120, 32]);
  assert.deepEqual(spotOf(chest), [193, 95]);
  assert.deepEqual(spotOf(log), [86, 108]);
});

// Catches an arrow laid over the exclamation mark, and signs over a head that is not there.
test("a stopped character has the mark over its head, and the arrow of the chosen one stands above it", () => {
  // decision: D-1691 "On the picture an arrow over its head marks the chosen character, above the exclamation mark where its work stops"
  const signsOf = (over) =>
    picture({ figures: [figure(over)], chosen: 1 })
      .items.filter((item) => item.picture?.file === "camp-signs.png")
      .map(({ kind, sx, x, y }) => ({ kind, sx, x, y }));
  // The head of the seated figure is at 137 − 31 = 106; the arrow draws 5 rows under its top.
  assert.deepEqual(signsOf({ stopped: true }), [
    { kind: "sprite", sx: 0, x: 125, y: 94 },
    { kind: "arrow", sx: 11, x: 125, y: 80 },
  ]);
  assert.deepEqual(signsOf({}), [{ kind: "arrow", sx: 11, x: 125, y: 93 }]);
  assert.deepEqual(
    picture({ figures: [figure()] }).items.filter(
      (item) => item.picture?.file === "camp-signs.png",
    ),
    [],
  );
});

test("the box of a figure reaches as high as its head, sitting lower than standing", () => {
  assert.deepEqual(campFigureBox(figure()), {
    x: 114,
    y: 106,
    width: 32,
    height: 31,
  });
  const walking = figure({ movement: GAME_MOVEMENTS.movements.run });
  assert.deepEqual(campFigureBox(walking), {
    x: 114,
    y: 103,
    width: 32,
    height: 34,
  });
});

// Catches a close-up that cuts the mark of the character it follows.
test("the close-up shows the whole mark over a stopped character at every place, further rounds included", () => {
  const memory = {
    places: {},
    characters: Array.from({ length: 48 }, (_, place) => ({
      id: place + 1,
      archetypeId: "elementalMage",
      gear: {},
      place,
      current: null,
      stopped: true,
      walk: null,
      since: 0,
    })),
  };
  const seated = campFigures(memory, 0, { reducedMotion: false });
  assert.equal(seated.length, 48);
  const standingUp = seated.map((one) => ({
    ...one,
    movement: GAME_MOVEMENTS.movements.stand,
  }));
  for (const one of [...seated, ...standingUp]) {
    const mark = picture({ figures: [one] }).items.find(
      (item) => item.picture?.file === "camp-signs.png",
    );
    const crop = campCloseUp(one);
    const at = `place ${one.place}, ${one.movement.kind}`;
    assert.ok(crop.x >= 0 && crop.x <= 252 && crop.y >= 0, at);
    assert.ok(crop.y <= 109, at);
    assert.ok(mark.x >= crop.x && mark.x + 11 <= crop.x + 84, at);
    assert.ok(mark.y >= crop.y && mark.y + 11 <= crop.y + 51, at);
  }
});

const [SEATED] = CAMP_SITTING.images;
const TWO_IMAGES = {
  ...CAMP_SITTING,
  images: [SEATED, { ...SEATED, beats: 2, shift: { forward: 0, up: 2 } }],
  beatMs: 500,
  still: 1,
};

// Catches a painter woken when nothing changes, or not woken as an image ends.
test("the next change is the soonest of the flame, the next image and a walk, and none where nothing moves", () => {
  const out = { camp: camp(0), nowMs: 1000 };
  const working = figure({ movement: TWO_IMAGES, ms: 600 });
  assert.equal(picture({ ...out, figures: [figure()] }).nextMs, null);
  assert.equal(picture({ ...out, figures: [working] }).nextMs, 1900);
  assert.equal(picture({ figures: [working], nowMs: 1000 }).nextMs, 1120);
  const walking = figure({ movement: GAME_MOVEMENTS.movements.run });
  assert.equal(picture({ ...out, figures: [walking] }).nextMs, 1000);
});

// Catches motion under the system's setting for reduced motion.
test("under reduced motion nothing has a next moment, the flame stands and a movement shows its still image", () => {
  // decision: D-1690 "Under the system's setting for reduced motion the characters and the fire stand still at their places"
  const working = figure({ movement: TWO_IMAGES, ms: 0 });
  const topOf = ({ items }) =>
    Math.min(
      ...items.find(({ kind }) => kind === "figure").layers.map((l) => l.y),
    );
  const moving = picture({ figures: [working], nowMs: 330 });
  const still = picture({
    figures: [working],
    nowMs: 330,
    reducedMotion: true,
  });
  assert.equal(still.nextMs, null);
  assert.equal(fireOf(still).sx, 0);
  assert.equal(topOf(moving) - topOf(still), 2);
});

/** Where what an item draws lies on the picture: the box of the pixels of its cell that are seen. */
function drawnBox({ picture, sx, sy, width, height, x, y }) {
  const { pixels } = decodePng(picture.file);
  const seen = [];
  for (let row = 0; row < height; row += 1)
    for (let column = 0; column < width; column += 1)
      if (pixels[sy + row][sx + column][3] > 0)
        seen.push([x + column, y + row]);
  const across = seen.map(([at]) => at);
  const down = seen.map(([, at]) => at);
  return {
    left: Math.min(...across),
    right: Math.max(...across),
    top: Math.min(...down),
    bottom: Math.max(...down),
  };
}

const meet = (one, other) =>
  one.left <= other.right &&
  other.left <= one.right &&
  one.top <= other.bottom &&
  other.top <= one.bottom;

// Catches a place, or a thing, moved so that the sign over a character of a small team reads as the
// sign of the chest, of the campfire or of the log.
test("no exclamation mark and no arrow at the places of a team of six lies over the chest, the fire or the log", () => {
  // decision: D-1690 "A character whose line says that its work stops (D-447) sits with a small exclamation mark over its head, and one that does nothing sits with no mark."
  // decision: D-1691 "On the picture an arrow over its head marks the chosen character, above the exclamation mark where its work stops, and no names stand there."
  const covered = [];
  const poses = [
    { movement: CAMP_SITTING, stopped: true },
    { movement: CAMP_SITTING, stopped: false },
    { movement: GAME_MOVEMENTS.movements.stand, stopped: false },
  ];
  for (const [index, place] of CAMP_PICTURE.places.slice(0, 6).entries())
    for (const pose of poses) {
      const over = figure({ ...place, place: index, ...pose });
      const { items } = picture({ figures: [over], chosen: 1 });
      const things = items.filter((item) =>
        /^(chest|fire|fed-log)\.png$/.test(item.picture?.file),
      );
      assert.equal(things.length, 3);
      for (const sign of items.filter(
        (item) => item.picture?.file === "camp-signs.png",
      ))
        for (const thing of things)
          if (meet(drawnBox(sign), drawnBox(thing)))
            covered.push(
              `place ${index + 1}: ${sign.kind} over ${thing.picture.file}`,
            );
    }
  assert.deepEqual([...new Set(covered)], []);
});
