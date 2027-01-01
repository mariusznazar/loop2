// The pictures of those fed on a map: each person has one for fed and one for hungry, of the size the
// data tell, they take columns that neither the campfire nor a prop of their map's resources takes, and
// the scene loads them with the set of every map. Every file, size and column is written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import { FED_PEOPLE } from "../../dist/browser/sim/data/fed-people.js";
import {
  SCENE_FED,
  SCENE_PROPS,
  SCENE_FIRE,
} from "../../dist/browser/sim/data/scene.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { createScenePictures } from "../../dist/browser/view/scene-pictures.js";
import { withLaidMap } from "../sim/laid-map.mjs";
import { decodePng } from "./png-pixels.mjs";

/** The file of each picture and its size: a frame's width and height, and the frames it holds. */
const PICTURES = {
  oldMan: { file: "fed-old-man.png", width: 21, height: 34, frames: 2 },
  girl: { file: "fed-girl.png", width: 21, height: 28, frames: 2 },
  lynx: { file: "fed-lynx.png", width: 27, height: 28, frames: 2 },
  lynxKitten: { file: "fed-lynx-kitten.png", width: 16, height: 17, frames: 2 },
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
  assert.deepEqual(
    SCENE_FED.backgrounds.wanderers.map(({ picture }) => picture),
    [LOG],
  );
  const log = pixelsOf(LOG);
  assert.deepEqual([log.length, log[0].length], [10, 45]);
});

/** The columns a picture takes in the frame: its first one and the one past its last. */
const columnsOf = ({ picture, place }) => [place.x, place.x + picture.width];

/** The first column those fed take and the one past their last. */
function fedColumns() {
  const spots = [
    ...Object.values(SCENE_FED.backgrounds).flat(),
    ...Object.values(SCENE_FED.people),
  ];
  return [
    Math.min(...spots.map((spot) => columnsOf(spot)[0])),
    Math.max(...spots.map((spot) => columnsOf(spot)[1])),
  ];
}

function takesFedColumns(spot) {
  const [left, right] = fedColumns();
  const [first, past] = columnsOf(spot);
  return past > left && first < right;
}

test("the lynxes take columns among those of the wanderers, and the log is the wanderers' alone", () => {
  const { people, backgrounds } = SCENE_FED;
  assert.deepEqual(columnsOf(people.lynxKitten), [192, 208]);
  assert.deepEqual(columnsOf(people.lynx), [210, 237]);
  assert.equal(backgrounds.wanderers.length, 1);
  assert.deepEqual(backgrounds.lynxes, []);
});

/** Each resource of a map of those fed whose prop takes a column of theirs, as "map resource". */
const propsOverFed = () =>
  Object.entries(MAPS)
    .filter(([, map]) => map.fed !== undefined)
    .flatMap(([mapId, map]) =>
      map.resources
        .filter(({ id }) => takesFedColumns(SCENE_PROPS[id]))
        .map(({ id }) => `${mapId} ${id}`),
    );

test("those fed take columns that neither the campfire nor a prop of a resource their map holds takes, to the right of the character that faces them", () => {
  // decision: D-1097 "The scene shows those fed on a map (D-1090) only while the character stands on their tile, at a place of their own, so that a campfire and the props of the resources that their map holds may stand there with them."
  // The resources of Las — rozstaje, and the campfire.
  const { stick, berry, moss } = SCENE_PROPS;
  for (const other of [SCENE_FIRE, stick, berry, moss])
    assert.ok(!takesFedColumns(other), other.picture.file);
  assert.deepEqual(propsOverFed(), []);
  // The widest character stands within columns 16 to 46 of its frame.
  assert.equal(SCENE_FED.mageFaces, "right");
  assert.ok(SCENE_FED.mageAt + 47 <= fedColumns()[0]);
});

test("a map of those fed that holds a resource whose prop stands on their columns is found out", () => {
  const laid = {
    fed: { at: { col: 0, row: 0 }, people: ["oldMan", "girl"] },
    resources: ["stick", "herb", "mushroom"].map((id) => ({ id })),
  };
  withLaidMap("forest", laid, () =>
    assert.deepEqual(propsOverFed(), ["forest herb", "forest mushroom"]),
  );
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
  for (const file of [
    "fed-log.png",
    "fed-old-man.png",
    "fed-girl.png",
    "fed-lynx.png",
    "fed-lynx-kitten.png",
  ])
    assert.ok(asked.includes(`/sprites/${file}`), file);
});
