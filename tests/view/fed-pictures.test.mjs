// The pictures of those fed on a map: each person has one for fed and one for hungry, of the size the
// data tell, they take columns that neither the campfire nor a prop that may stand on their tile takes,
// and the scene loads them with the set of every map. Every file, size and column is written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  FED_GROUPS,
  FED_PEOPLE,
} from "../../dist/browser/sim/data/fed-people.js";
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
  grandfather: {
    file: "fed-grandfather.png",
    width: 17,
    height: 30,
    frames: 2,
  },
  mother: { file: "fed-mother.png", width: 15, height: 25, frames: 2 },
  daughter: { file: "fed-daughter.png", width: 17, height: 24, frames: 2 },
  standingTrader: {
    file: "fed-standing-trader.png",
    width: 17,
    height: 29,
    frames: 2,
  },
  sittingTrader: {
    file: "fed-sitting-trader.png",
    width: 17,
    height: 29,
    frames: 2,
  },
};
/** The background pictures of each group. */
const BACKGROUNDS = {
  wanderers: [{ file: "fed-log.png", width: 45, height: 10, frames: 1 }],
  lynxes: [],
  residents: [{ file: "fed-hut.png", width: 101, height: 95, frames: 2 }],
  traders: [{ file: "fed-wagon.png", width: 84, height: 73, frames: 1 }],
};

const pixelsOf = ({ file }) => decodePng(file).pixels;

/** The pixels of one frame of a picture held in a row of frames. */
const frameOf = (picture, frame) =>
  pixelsOf(picture).map((row) =>
    row.slice(frame * picture.width, (frame + 1) * picture.width),
  );

const filled = (rows) => rows.flat().filter((pixel) => pixel[3] > 0).length;

test("each person of the data has a picture for fed and one for hungry, of the size the place asks", () => {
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
});

test("each group has its own background pictures, of the size the place asks, and the hut alone has two states", () => {
  // decision: D-1097 "Each group of those fed has in the game's data background pictures of its own, or none, which stand behind it in the scene, and one with two states has a picture for no one of the group hungry and one for any of them hungry."
  assert.deepEqual(Object.keys(BACKGROUNDS), Object.keys(FED_GROUPS));
  for (const [group, pictures] of Object.entries(BACKGROUNDS)) {
    const held = SCENE_FED.backgrounds[group];
    assert.deepEqual(
      held.map(({ picture }) => picture),
      pictures,
      group,
    );
    assert.deepEqual(
      held.map(({ frames }) => frames),
      group === "residents"
        ? [{ fed: 0, hungry: 1 }]
        : held.map(() => undefined),
      group,
    );
    for (const picture of pictures) {
      const rows = pixelsOf(picture);
      assert.deepEqual(
        [rows.length, rows[0].length],
        [picture.height, picture.width * picture.frames],
        picture.file,
      );
    }
  }
  const [hut] = BACKGROUNDS.residents;
  assert.notDeepEqual(frameOf(hut, 0), frameOf(hut, 1));
});

/** The columns a picture takes in the frame: its first one and the one past its last. */
const columnsOf = ({ picture, place }) => [place.x, place.x + picture.width];

/** The first column those fed of a group take with its background pictures and the one past their last. */
function fedColumns(group) {
  const spots = [
    ...SCENE_FED.backgrounds[group],
    ...Object.entries(SCENE_FED.people)
      .filter(([person]) => FED_PEOPLE[person].group === group)
      .map(([, spot]) => spot),
  ];
  return [
    Math.min(...spots.map((spot) => columnsOf(spot)[0])),
    Math.max(...spots.map((spot) => columnsOf(spot)[1])),
  ];
}

function takesFedColumns(spot, group) {
  const [left, right] = fedColumns(group);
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

test("the residents and the traders stand with their feet on the ground line before the hut and the wagon", () => {
  const { people, backgrounds } = SCENE_FED;
  const placeOf = ({ place }) => [place.x, place.y];
  assert.deepEqual(placeOf(people.grandfather), [197, 136]);
  assert.deepEqual(placeOf(people.mother), [220, 136]);
  assert.deepEqual(placeOf(people.daughter), [244, 136]);
  assert.deepEqual(placeOf(people.standingTrader), [195, 136]);
  // The crate the sitting trader sits on reaches one row below its feet.
  assert.deepEqual(placeOf(people.sittingTrader), [217, 137]);
  assert.deepEqual(backgrounds.residents.map(placeOf), [[194, 130]]);
  assert.deepEqual(backgrounds.traders.map(placeOf), [[236, 148]]);
});

/**
 * Each resource of a map of those fed whose prop takes a column of theirs, as "map resource", without
 * those the map keeps off their tile, whose props never stand there.
 */
const propsOverFed = () =>
  Object.entries(MAPS)
    .filter(([, map]) => map.fed !== undefined)
    .flatMap(([mapId, map]) =>
      map.resources
        .filter(
          ({ id, offFedTile }) =>
            !offFedTile &&
            takesFedColumns(
              SCENE_PROPS[id],
              FED_PEOPLE[map.fed.people[0]].group,
            ),
        )
        .map(({ id }) => `${mapId} ${id}`),
    );

test("those fed take columns that neither the campfire nor a prop that may stand on their tile takes, to the right of the character that faces them", () => {
  // decision: D-1097 "The scene shows those fed on a map (D-1090) only while the character stands on their tile, at a place of their own, so that a campfire and the props of the resources that their map holds may stand there with them."
  // The resources of Las — rozstaje, and the campfire.
  const { stick, berry, moss } = SCENE_PROPS;
  for (const other of [SCENE_FIRE, stick, berry, moss])
    assert.ok(!takesFedColumns(other, "wanderers"), other.picture.file);
  assert.deepEqual(propsOverFed(), []);
  // The widest character stands within columns 16 to 46 of its frame.
  assert.equal(SCENE_FED.mageFaces, "right");
  for (const group of Object.keys(FED_GROUPS)) {
    assert.ok(!takesFedColumns(SCENE_FIRE, group), group);
    assert.ok(SCENE_FED.mageAt + 47 <= fedColumns(group)[0], group);
  }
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

test("a resource kept off the tile of those fed may have its prop on their columns, and one not kept off may not", () => {
  const laid = {
    fed: { at: { col: 0, row: 0 }, people: ["grandfather"] },
    resources: [
      { id: "stick" },
      { id: "berry", offFedTile: true },
      { id: "mushroom" },
    ],
  };
  withLaidMap("forest", laid, () =>
    assert.deepEqual(propsOverFed(), ["forest mushroom"]),
  );
});

test("the scene loads the pictures of those fed and the backgrounds of their groups for a map of any kind", () => {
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
  const files = [PICTURES, BACKGROUNDS].flatMap((table) =>
    Object.values(table)
      .flat()
      .map(({ file }) => file),
  );
  assert.equal(files.length, 12);
  for (const file of files) assert.ok(asked.includes(`/sprites/${file}`), file);
});
