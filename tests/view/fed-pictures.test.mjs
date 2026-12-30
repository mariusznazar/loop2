// The pictures of those fed on a map: each person has one for fed and one for hungry, of the size the
// data tell, they take columns of their own on the tile, and the scene loads them with the set of every
// map. Every file, size and column is written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import { FED_PEOPLE } from "../../dist/browser/sim/data/fed-people.js";
import {
  SCENE_FED,
  SCENE_PROPS,
  SCENE_FIRE,
} from "../../dist/browser/sim/data/scene.js";
import { createScenePictures } from "../../dist/browser/view/scene-pictures.js";
import { decodePng } from "./png-pixels.mjs";

/** The file of each picture and its size: a frame's width and height, and the frames it holds. */
const PICTURES = {
  oldMan: { file: "fed-old-man.png", width: 21, height: 34, frames: 2 },
  girl: { file: "fed-girl.png", width: 21, height: 28, frames: 2 },
};
const LOG = { file: "fed-log.png", width: 45, height: 10, frames: 1 };

const pixelsOf = ({ file }) => decodePng(file).pixels;

/** The pixels of one frame of a picture held in a row of frames. */
const frameOf = (picture, frame) =>
  pixelsOf(picture).map((row) =>
    row.slice(frame * picture.width, (frame + 1) * picture.width),
  );

const filled = (rows) => rows.flat().filter((pixel) => pixel[3] > 0).length;

test("each person of the data has a picture for fed and one for hungry, of the size the place asks, and the log has its own", () => {
  // decision: D-1097 "Each of them has a picture for fed and one for hungry, which stand in the game's data"
  assert.deepEqual(Object.keys(SCENE_FED.people), Object.keys(FED_PEOPLE));
  assert.deepEqual(Object.keys(PICTURES), Object.keys(FED_PEOPLE));
  assert.deepEqual(SCENE_FED.frames, { fed: 0, hungry: 1 });
  for (const [person, picture] of Object.entries(PICTURES)) {
    assert.deepEqual(SCENE_FED.people[person].picture, picture, person);
    const rows = pixelsOf(picture);
    assert.equal(rows.length, picture.height, person);
    assert.equal(rows[0].length, picture.width * picture.frames, person);
    const [fed, hungry] = [0, 1].map((frame) => frameOf(picture, frame));
    assert.ok(filled(fed) > 0 && filled(hungry) > 0, person);
    assert.notDeepEqual(fed, hungry, person);
  }
  assert.deepEqual(SCENE_FED.log.picture, LOG);
  const log = pixelsOf(LOG);
  assert.deepEqual([log.length, log[0].length], [10, 45]);
});

/** The columns a picture takes in the frame: its first one and the one past its last. */
const columnsOf = ({ picture, place }) => [place.x, place.x + picture.width];

test("those fed take columns that no campfire and no prop of the forest takes, to the right of the character that faces them", () => {
  // decision: D-1097 "The scene shows those fed on a map (D-1090) only while the character stands on their tile, at a place of their own, so that a campfire and the props may stand there with them."
  const spots = [SCENE_FED.log, ...Object.values(SCENE_FED.people)];
  const left = Math.min(...spots.map((spot) => columnsOf(spot)[0]));
  const right = Math.max(...spots.map((spot) => columnsOf(spot)[1]));
  const { stick, berry, moss } = SCENE_PROPS;
  for (const other of [SCENE_FIRE, stick, berry, moss]) {
    const [first, past] = columnsOf(other);
    assert.ok(past <= left || first >= right, other.picture.file);
  }
  // The widest character stands within columns 16 to 46 of its frame.
  assert.equal(SCENE_FED.mageFaces, "right");
  assert.ok(SCENE_FED.mageAt + 47 <= left);
});

test("the scene loads the pictures of those fed and their log for a map of any kind", () => {
  const asked = [];
  const loader = createScenePictures({
    loadPicture: (href) => {
      asked.push(href);
      return Promise.resolve(href);
    },
    later: () => {},
    onLoaded: () => {},
    onFailed: () => {},
  });
  loader.load({ pictures: {}, ground: { file: "made-up-ground.png" } });
  for (const file of ["fed-log.png", "fed-old-man.png", "fed-girl.png"])
    assert.ok(asked.includes(`/sprites/${file}`), file);
});
