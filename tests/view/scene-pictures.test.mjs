import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { test } from "node:test";
import {
  createScenePictures,
  picturesOfScene,
} from "../../dist/browser/view/scene-pictures.js";

// The set of D-552's pictures, written out: the sheets of both archetypes, the creatures, the
// props, both flames, the dust, the trees and the snow. The still picture of the forest is not one.
const SET = [
  "mage-idle",
  "mage-run",
  "mage-bend",
  "mage-death",
  "craftsman-idle",
  "craftsman-run",
  "craftsman-bend",
  "craftsman-death",
  "wolf-idle",
  "wolf-run",
  "wolf-bite",
  "wolf-death",
  "bear-idle",
  "bear-run",
  "bear-bite",
  "bear-death",
  "fox-idle",
  "fox-run",
  "fox-bite",
  "fox-death",
  "sticks",
  "berry-bush",
  "moss",
  "dry-grass",
  "stones",
  "mushrooms",
  "herb",
  "fire",
  "fire-small",
  "dust",
  "forest-pine-low",
  "forest-pine-low2",
  "forest-pine-tall",
  "forest-pine-tall2",
  "forest-tree-snow",
  "forest-sapling-snow",
  "forest-ground",
].map((name) => `/sprites/${name}.png`);

const SPRITES = new URL("../../assets/sprites/", import.meta.url);

/** The set of the game, whose described movements bring in the parts and every held thing's file. */
const GAME_SET = [
  ...SET,
  "/sprites/mage-parts.png",
  "/sprites/craftsman-parts.png",
  ...readdirSync(SPRITES)
    .filter((name) => name.startsWith("held-"))
    .map((name) => `/sprites/${name}`),
];

const BUSH = "/sprites/berry-bush.png";
const WOLF = "/sprites/wolf-run.png";

/** Lets every settled request be handled. */
const settle = () => new Promise((resolve) => setImmediate(resolve));

/** The set with a loader and a timer the case drives by hand. */
function setUp() {
  const asked = [];
  const waits = [];
  const loaded = [];
  let failures = 0;
  const pictures = createScenePictures({
    loadPicture: (href) =>
      new Promise((resolve, reject) => {
        asked.push({ href, resolve, reject });
      }),
    later: (run, ms) => waits.push({ run, ms }),
    onLoaded: (set) => loaded.push(new Map(set)),
    onFailed: () => (failures += 1),
  });
  let answered = 0;
  /** Ends every request not yet answered; those of `lost` fail. */
  const answer = async (...lost) => {
    for (const { href, resolve, reject } of asked.slice(answered)) {
      if (lost.includes(href)) reject(new Error("lost"));
      else resolve(`picture of ${href}`);
    }
    answered = asked.length;
    await settle();
  };
  return {
    pictures,
    asked,
    waits,
    loaded,
    answer,
    hrefsFrom: (start) => asked.slice(start).map(({ href }) => href),
    failures: () => failures,
  };
}

const picture = (name) => ({
  file: `${name}.png`,
  width: 64,
  height: 64,
  frames: 1,
});

/** A cell of a figure or a held thing, as far as the set reads either. */
const drawn = (name) => ({ picture: picture(name) });

// Two archetypes: one draws its arms apart, with cells that share a picture, the other a head.
const FIGURES = {
  first: {
    torso: {
      upright: drawn("first-body"),
      leaning: drawn("first-leaning"),
    },
    parts: {
      nearArm: { straight: drawn("first-arm"), bent: drawn("first-arm") },
      farArm: null,
      head: null,
    },
  },
  second: {
    torso: { stooped: drawn("second-body") },
    parts: { nearArm: null, head: { level: drawn("second-head") } },
  },
};

const THINGS = Object.fromEntries(
  ["rod", "rag", "cup", "pot", "unheld"].map((id) => [id, drawn(id)]),
);

// "swing" brings the rod itself; "wave" brings the rag.
const MOVEMENTS = {
  stand: { kind: "sheet", sheet: "idle" },
  run: { kind: "sheet", sheet: "run", when: "way" },
  swing: { kind: "described", holds: { near: "rod" } },
  wave: { kind: "described", holds: { near: "rag" } },
};

const filesOf = (plays) =>
  picturesOfScene({ movements: MOVEMENTS, plays, things: THINGS }, FIGURES).map(
    ({ file }) => `/sprites/${file}`,
  );

test("plays of described movements add every archetype's parts and the things that end up in a hand", () => {
  // decision: D-711 "The part drawings and the pictures of the held things are among the pictures the scene loads (D-552) only while the game's data play a described movement."
  // Every play of "wave" puts another thing where the movement brings the rag.
  const files = filesOf({
    gather: { movements: "swing" },
    patrol: {
      movements: { way: "run", place: "wave" },
      things: { near: "cup" },
      targets: { stick: { things: { near: "pot" } } },
    },
  });
  const added = [
    "first-body",
    "first-leaning",
    "first-arm",
    "second-body",
    "second-head",
    "rod",
    "cup",
    "pot",
  ].map((name) => `/sprites/${name}.png`);
  assert.deepEqual(files.sort(), [...SET, ...added].sort());
});

test("plays of sheets alone add no part and no thing", () => {
  // decision: D-711 "The part drawings and the pictures of the held things are among the pictures the scene loads (D-552) only while the game's data play a described movement."
  const files = filesOf({ gather: { movements: "stand" } });
  assert.deepEqual(files.sort(), [...SET].sort());
});

test("the first try asks once for every picture of the set and not for the still picture", () => {
  const { pictures, asked, hrefsFrom } = setUp();
  assert.equal(asked.length, 0);
  pictures.load();
  assert.deepEqual(hrefsFrom(0).sort(), [...GAME_SET].sort());
});

test("a set whose every picture arrived is handed over once, each under its URL", async () => {
  const { pictures, waits, loaded, answer, failures } = setUp();
  pictures.load();
  await answer();
  assert.equal(loaded.length, 1);
  assert.equal(loaded[0].size, GAME_SET.length);
  assert.equal(loaded[0].get(BUSH), `picture of ${BUSH}`);
  assert.equal(waits.length, 0);
  assert.equal(failures(), 0);
});

test("the wait starts only when every request of the first try has ended", async () => {
  const { pictures, asked, waits } = setUp();
  pictures.load();
  // Precondition: one request fails and the others stay on their way.
  assert.equal(asked.length, GAME_SET.length);
  asked.find(({ href }) => href === BUSH).reject(new Error("lost"));
  await settle();
  assert.equal(waits.length, 0);
});

test("after 3 seconds only the missing pictures are asked for again, then the set is loaded", async () => {
  // decision: D-552 "Where some of the scene's pictures do not load, the game asks once more for the missing ones, and no sentence stands meanwhile."
  const { pictures, asked, waits, loaded, answer, hrefsFrom, failures } =
    setUp();
  pictures.load();
  await answer(BUSH, WOLF);
  assert.deepEqual(
    waits.map(({ ms }) => ms),
    [3000],
  );
  assert.equal(asked.length, GAME_SET.length);
  assert.equal(failures(), 0);
  waits[0].run();
  await settle();
  assert.deepEqual(hrefsFrom(GAME_SET.length).sort(), [BUSH, WOLF]);
  await answer();
  assert.equal(loaded.length, 1);
  assert.equal(loaded[0].size, GAME_SET.length);
});

test("a second failure ends the try with no further wait and no further request", async () => {
  const { pictures, asked, waits, loaded, answer, failures } = setUp();
  pictures.load();
  await answer(BUSH);
  waits[0].run();
  await settle();
  await answer(BUSH);
  assert.equal(failures(), 1);
  assert.equal(loaded.length, 0);
  assert.equal(waits.length, 1);
  assert.equal(asked.length, GAME_SET.length + 1);
});

test("a new try keeps what has loaded and retries the missing once again", async () => {
  const { pictures, waits, loaded, answer, hrefsFrom } = setUp();
  pictures.load();
  await answer(BUSH);
  waits[0].run();
  await settle();
  await answer(BUSH);

  pictures.load();
  assert.deepEqual(hrefsFrom(GAME_SET.length + 1), [BUSH]);
  await answer(BUSH);
  assert.equal(waits.length, 2);
  waits[1].run();
  await settle();
  await answer();
  assert.equal(loaded.length, 1);
  assert.equal(loaded[0].size, GAME_SET.length);
});

test("a call while a try runs starts no second one, on the way and in the wait", async () => {
  const { pictures, asked, waits, answer } = setUp();
  pictures.load();
  pictures.load();
  assert.equal(asked.length, GAME_SET.length);
  await answer(BUSH);
  pictures.load();
  assert.equal(asked.length, GAME_SET.length);
  assert.equal(waits.length, 1);
});

test("a call once the set is loaded asks for nothing", async () => {
  const { pictures, asked, loaded, answer } = setUp();
  pictures.load();
  await answer();
  pictures.load();
  await settle();
  assert.equal(asked.length, GAME_SET.length);
  assert.equal(loaded.length, 1);
});
