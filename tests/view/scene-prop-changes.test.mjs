// Which props the scene shows and how they come and go: by the character's tile, over 300 ms of the scene
// time, and at once where the scene starts, comes back or time stops. Every time, opacity and file is
// written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import { passRealTime, restart } from "../../dist/browser/sim/game.js";
import { sceneDrawing } from "../../dist/browser/view/scene-picture.js";
import { completeRevelation } from "../sim/understanding-fixture.mjs";
import {
  characterOf,
  doing,
  fileOf,
  onTile,
  sceneOf,
  sent,
  withRun,
} from "./scene-timeline-fixture.mjs";

const PROPS = ["sticks.png", "berry-bush.png", "moss.png", "dry-grass.png"];

/** The files of the props the scene shows, each with its opacity to three places, 1 for a full one. */
const propsOf = (shown) =>
  Object.fromEntries(
    shown.things
      .filter((thing) => PROPS.includes(fileOf(thing)))
      .map((thing) => [fileOf(thing), +(thing.opacity ?? 1).toFixed(3)]),
  );

/** Exploring, with this stock on the character's tile. */
const holding = (stock, revealed) =>
  onTile(doing({ kind: "explore" }), stock, revealed);
const paused = (state) => ({ ...state, paused: true });
const resourcesOf = (state) =>
  sceneDrawing(state).props.map(({ resource }) => resource);

/** A scene on an empty tile that sticks come to at 1000. */
const sticksComing = () =>
  sceneOf(holding({})).read(1000, holding({ stick: 1 }));

// --- which props stand -----------------------------------------------------------------------------

test("the scene shows the props of what the character's tile holds, from one piece up, and none of an unrevealed tile", () => {
  // decision: D-316 "The scene shows the prop of a resource only while the character's tile is revealed and holds at least one piece of it"
  assert.deepEqual(resourcesOf(holding({ stick: 1, moss: 3 })), [
    "stick",
    "moss",
  ]);
  assert.deepEqual(resourcesOf(holding({ stick: 0, moss: 1 })), ["moss"]);
  assert.deepEqual(resourcesOf(holding({})), []);
  assert.deepEqual(resourcesOf(holding({ stick: 5, moss: 3 }, false)), []);
});

test("the props are those of the tile the character has come to, not of the one it left", () => {
  // decision: D-316 "The scene shows the prop of a resource only while the character's tile is revealed and holds at least one piece of it"
  const state = holding({ stick: 5 });
  const { character, tiles } = state.run;
  const { at } = tiles.find(
    (tile) => tile.at.q !== character.at.q || tile.at.r !== character.at.r,
  );
  const there = withRun(state, { character: { ...character, at } });
  assert.deepEqual(resourcesOf(onTile(there, { moss: 2 })), ["moss"]);
});

test("on the long slope ore and stone show only on a tile that holds them, and the forge under the ridge draws neither", () => {
  // decision: D-316 "The scene shows the prop of a resource only while the character's tile is revealed and holds at least one piece of it"
  const on = (mapId, stock) =>
    resourcesOf(onTile(withRun(sent(), { mapId }), stock));
  assert.deepEqual(on("slopeLong", { stick: 1 }), ["stick"]);
  assert.deepEqual(on("slopeLong", { ore: 1, stone: 1 }), ["ore", "stone"]);
  assert.deepEqual(on("slopeForge", { ore: 1, stone: 1, stick: 1 }), ["stick"]);
});

// --- coming and going ------------------------------------------------------------------------------

test("a prop appears evenly from transparent to full over 300 ms", () => {
  // decision: D-1012 "A prop appears from transparent to full and vanishes the other way over 300 ms at every pace"
  const scene = sticksComing();
  assert.deepEqual(propsOf(scene.at(1000)), {});
  assert.deepEqual(propsOf(scene.at(1075)), { "sticks.png": 0.25 });
  assert.deepEqual(propsOf(scene.at(1150)), { "sticks.png": 0.5 });
  assert.deepEqual(propsOf(scene.at(1300)), { "sticks.png": 1 });
  assert.equal(scene.at(1150).moves, true);
});

test("a prop gathered out vanishes over 300 ms, and comes back with the first piece that renews", () => {
  // decision: D-316 "The scene shows the prop of a resource only while the character's tile is revealed and holds at least one piece of it"
  // decision: D-1012 "A prop appears from transparent to full and vanishes the other way over 300 ms at every pace"
  const scene = sceneOf(holding({ stick: 1 })).read(1000, holding({}));
  assert.deepEqual(propsOf(scene.at(1000)), { "sticks.png": 1 });
  assert.deepEqual(propsOf(scene.at(1075)), { "sticks.png": 0.75 });
  assert.deepEqual(propsOf(scene.at(1300)), {});
  scene.read(5000, holding({ stick: 1 }));
  assert.deepEqual(propsOf(scene.at(5150)), { "sticks.png": 0.5 });
  assert.deepEqual(propsOf(scene.at(5300)), { "sticks.png": 1 });
});

test("a prop comes over the same time at 16× as at 1×", () => {
  // decision: D-1012 "A prop appears from transparent to full and vanishes the other way over 300 ms at every pace"
  const fast = (state) => ({ ...state, pace: 16 });
  const scene = sceneOf(fast(holding({}))).read(
    1000,
    fast(holding({ stick: 1 })),
  );
  assert.deepEqual(propsOf(scene.at(1150)), { "sticks.png": 0.5 });
  assert.deepEqual(propsOf(scene.at(1300)), { "sticks.png": 1 });
});

test("a prop that lies on both tiles stands unchanged while the others change", () => {
  // decision: D-1012 "A prop appears from transparent to full and vanishes the other way over 300 ms at every pace"
  const scene = sceneOf(holding({ stick: 2, moss: 1 })).read(
    1000,
    holding({ stick: 9, berry: 1 }),
  );
  assert.deepEqual(propsOf(scene.at(1075)), {
    "moss.png": 0.75,
    "sticks.png": 1,
    "berry-bush.png": 0.25,
  });
});

test("readings that change nothing on the tile let a change run on", () => {
  const scene = sticksComing()
    .read(1100, holding({ stick: 2 }))
    .read(1200, holding({ stick: 1 }));
  assert.deepEqual(propsOf(scene.at(1200)), { "sticks.png": 0.667 });
  assert.deepEqual(propsOf(scene.at(1300)), { "sticks.png": 1 });
});

test("a change that comes during another starts from what is visible then", () => {
  // decision: D-1012 "A prop appears from transparent to full and vanishes the other way over 300 ms at every pace"
  const scene = sticksComing().read(1150, holding({}));
  assert.deepEqual(propsOf(scene.at(1150)), { "sticks.png": 0.5 });
  assert.deepEqual(propsOf(scene.at(1300)), { "sticks.png": 0.25 });
  scene.read(1300, holding({ stick: 1 }));
  assert.deepEqual(propsOf(scene.at(1300)), { "sticks.png": 0.25 });
  assert.deepEqual(propsOf(scene.at(1400)), { "sticks.png": 0.5 });
  assert.deepEqual(propsOf(scene.at(1600)), { "sticks.png": 1 });
});

test("the player's pause keeps a change as it is seen, and it goes on afterwards", () => {
  // decision: D-1012 "A prop appears from transparent to full and vanishes the other way over 300 ms at every pace"
  // The scene time stands in the pause, so both readings of it come at the same one.
  const scene = sticksComing()
    .read(1150, paused(holding({ stick: 1 })))
    .read(1150, holding({ stick: 1 }));
  assert.deepEqual(propsOf(scene.at(1150)), { "sticks.png": 0.5 });
  assert.deepEqual(propsOf(scene.at(1225)), { "sticks.png": 0.75 });
});

test("the campfire and the furnace come and go at once, while a prop beside them is on its way", () => {
  // decision: D-1012 "A prop appears from transparent to full and vanishes the other way over 300 ms at every pace, neither darker nor lighter on the way; a change that comes during another starts from what is visible then, the player's pause holds it, the shadow of the prop comes and goes where the prop is half visible, a prop that lies on both the old and the new tile stands unchanged, and the campfire and the furnace appear and go at once."
  const { at } = sent().run.character;
  const burning = {
    campfires: [{ at, minutesLeft: 42 }],
    furnace: { at, minutesLeft: 5, emberMinutesLeft: 0 },
  };
  const cold = {
    campfires: [{ at, minutesLeft: 0 }],
    furnace: { at, minutesLeft: 0, emberMinutesLeft: 0 },
  };
  // What stands with its opacity, none told for a whole one; the character is the one figure of layers.
  const standing = (shown) =>
    shown.things
      .filter((thing) => !("layers" in thing))
      .map((thing) => [fileOf(thing), thing.opacity]);
  for (const [name, fires] of Object.entries({ burning, cold })) {
    const bare = holding({});
    const full = withRun(holding({ stick: 1 }), fires);
    const scene = sceneOf(bare).read(1000, full);
    const both = [
      ["furnace.png", undefined],
      ["fire.png", undefined],
    ];
    assert.deepEqual(standing(scene.at(1000)), both, name);
    assert.deepEqual(
      standing(scene.at(1075)),
      [["sticks.png", 0.25], ...both],
      name,
    );
    scene.read(2000, bare);
    assert.deepEqual(standing(scene.at(2000)), [["sticks.png", undefined]]);
    assert.deepEqual(standing(scene.at(2075)), [["sticks.png", 0.75]], name);
  }
});

// --- at once ---------------------------------------------------------------------------------------

test("the props stand at once at a first draw and after „Restart”, with nothing left of those before", () => {
  // decision: D-1012 "At the start of a map run, after „Restart”, after a load"
  assert.deepEqual(propsOf(sceneOf(holding({ stick: 1 })).at(0)), {
    "sticks.png": 1,
  });
  const again = restart(holding({ moss: 1 }));
  const scene = sceneOf(holding({ moss: 1 })).read(
    1000,
    onTile(again.state, { stick: 1 }),
    again.events,
  );
  assert.deepEqual(propsOf(scene.at(1000)), { "sticks.png": 1 });
});

for (const [name, stop] of Object.entries({
  "a discovery": (state) => ({
    ...paused(state),
    discovery: completeRevelation({ actions: ["explore"] }),
  }),
  "a death": (state) =>
    withRun(state, { death: { minute: 4, cause: "hunger" } }),
  "a solving": (state) => withRun(state, { completion: { minute: 4 } }),
}))
  test(`the props stand at once as the game state says where time stops at ${name}`, () => {
    // decision: D-1012 "At the start of a map run, after „Restart”, after a load"
    const scene = sceneOf(holding({ moss: 1, berry: 1 }))
      .read(1000, holding({ moss: 1 }))
      .read(1150, stop(holding({ stick: 1 })));
    assert.deepEqual(propsOf(scene.at(1150)), { "sticks.png": 1 });
  });

test("under reduced motion the props stand at once, and a change back plays nothing again", () => {
  // decision: D-1012 "At the start of a map run, after „Restart”, after a load"
  // decision: D-317 "The scene follows the system's setting for reduced motion"
  const scene = sceneOf(holding({ moss: 1 }), { reducedMotion: true }).read(
    1000,
    holding({ stick: 1 }),
  );
  assert.deepEqual(propsOf(scene.at(1000)), { "sticks.png": 1 });
  scene.cut().motion(false);
  assert.deepEqual(propsOf(scene.at(1000)), { "sticks.png": 1 });
});

// --- the end of a gathering ------------------------------------------------------------------------

for (const pace of [1, 16])
  test(`at ${pace}× the prop of the last piece stands full until the gathering ends, and no movement of gathering is made at it afterwards`, () => {
    // decision: D-316 "The scene shows the prop of a resource only while the character's tile is revealed and holds at least one piece of it"
    // The one rule gathers sticks, so with none left the character waits.
    const begun = sent({ kind: "gather", resource: "stick" });
    let state = { ...onTile(begun, { stick: 1 }), pace };
    const scene = sceneOf(state);
    const seen = { gathering: 0, vanishing: 0, gone: 0 };
    for (let ms = 50; ms <= 30_000; ms += 50) {
      const passed = passRealTime(state, 50);
      // A discovery is closed at once, so that time goes on.
      state = { ...passed.state, paused: false, discovery: null };
      scene.read(ms, state, passed.events);
      const shown = scene.at(ms);
      const opacity = propsOf(shown)["sticks.png"];
      const gathers = fileOf(characterOf(shown)) === "mage-parts";
      if (resourcesOf(state).includes("stick")) {
        if (gathers) seen.gathering += 1;
      } else {
        assert.equal(gathers, false, `gathers at ${ms}`);
        if (opacity === undefined) seen.gone += 1;
        else seen.vanishing += 1;
      }
    }
    // The case was met: both the vanishing and the time after it were looked at.
    assert.ok(seen.vanishing > 0 && seen.gone > 0, JSON.stringify(seen));
    if (pace === 1) assert.ok(seen.gathering > 0);
  });
