import assert from "node:assert/strict";
import { test } from "node:test";
import { createScenePictures } from "../../dist/browser/view/scene-pictures.js";

// The set of D-552's pictures, written out: the figures of both archetypes, the creatures, the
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

test("the first try asks once for every picture of the set and not for the still picture", () => {
  const { pictures, asked, hrefsFrom } = setUp();
  assert.equal(asked.length, 0);
  pictures.load();
  assert.deepEqual(hrefsFrom(0).sort(), [...SET].sort());
});

test("a set whose every picture arrived is handed over once, each under its URL", async () => {
  const { pictures, waits, loaded, answer, failures } = setUp();
  pictures.load();
  await answer();
  assert.equal(loaded.length, 1);
  assert.equal(loaded[0].size, SET.length);
  assert.equal(loaded[0].get(BUSH), `picture of ${BUSH}`);
  assert.equal(waits.length, 0);
  assert.equal(failures(), 0);
});

test("the wait starts only when every request of the first try has ended", async () => {
  const { pictures, asked, waits } = setUp();
  pictures.load();
  // Precondition: one request fails and the others stay on their way.
  assert.equal(asked.length, SET.length);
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
  assert.equal(asked.length, SET.length);
  assert.equal(failures(), 0);
  waits[0].run();
  await settle();
  assert.deepEqual(hrefsFrom(SET.length).sort(), [BUSH, WOLF]);
  await answer();
  assert.equal(loaded.length, 1);
  assert.equal(loaded[0].size, SET.length);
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
  assert.equal(asked.length, SET.length + 1);
});

test("a new try keeps what has loaded and retries the missing once again", async () => {
  const { pictures, waits, loaded, answer, hrefsFrom } = setUp();
  pictures.load();
  await answer(BUSH);
  waits[0].run();
  await settle();
  await answer(BUSH);

  pictures.load();
  assert.deepEqual(hrefsFrom(SET.length + 1), [BUSH]);
  await answer(BUSH);
  assert.equal(waits.length, 2);
  waits[1].run();
  await settle();
  await answer();
  assert.equal(loaded.length, 1);
  assert.equal(loaded[0].size, SET.length);
});

test("a call while a try runs starts no second one, on the way and in the wait", async () => {
  const { pictures, asked, waits, answer } = setUp();
  pictures.load();
  pictures.load();
  assert.equal(asked.length, SET.length);
  await answer(BUSH);
  pictures.load();
  assert.equal(asked.length, SET.length);
  assert.equal(waits.length, 1);
});

test("a call once the set is loaded asks for nothing", async () => {
  const { pictures, asked, loaded, answer } = setUp();
  pictures.load();
  await answer();
  pictures.load();
  await settle();
  assert.equal(asked.length, SET.length);
  assert.equal(loaded.length, 1);
});
