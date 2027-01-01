import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { test } from "node:test";
import {
  createScenePictures,
  picturesOfScene,
} from "../../dist/browser/view/scene-pictures.js";

// The common set of D-552's pictures, written out: the creatures, the
// props, both flames, the furnace, those fed and the backgrounds of their groups, the dust, the animals' poses and the pictures of the spells, the signs, the
// weapons and the pickaxes.
const COMMON = [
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
  "ore",
  "fire",
  "fire-small",
  "furnace",
  "fed-log",
  "fed-old-man",
  "fed-girl",
  "fed-lynx",
  "fed-lynx-kitten",
  "fed-hut",
  "fed-grandfather",
  "fed-mother",
  "fed-daughter",
  "fed-wagon",
  "fed-standing-trader",
  "fed-sitting-trader",
  "dust",
  "wolf-poses",
  "bear-poses",
  "fox-poses",
  "fight-spells",
  "fight-signs",
  "held-weapons",
  "held-sword",
  "held-pickaxe",
  "held-iron-pickaxe",
].map((name) => `/sprites/${name}.png`);

// The layers the game's data give each character: the body, the starting clothes and each thing worn.
const GAME_LAYERS = ["mage", "cook", "craftsman"].flatMap((character) =>
  [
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
  ].map((layer) => `/sprites/${character}-${layer}`),
);

const picture = (name) => ({
  file: `${name}.png`,
  width: 8,
  height: 8,
  frames: 1,
});

/** A kind of place that no data hold, with two pictures of its own and its ground. */
const madeUpKind = (name) => ({
  name,
  pictures: {
    tree: picture(`${name}-tree`),
    rock: picture(`${name}-rock`),
  },
  ground: picture(`${name}-ground`),
  still: `${name}-scene.png`,
  mayLeave: {},
});
const MARSH = madeUpKind("marsh");
const DUNES = madeUpKind("dunes");

const ownOf = (name) =>
  ["tree", "rock", "ground"].map((part) => `/sprites/${name}-${part}.png`);
const MARSH_OWN = ownOf("marsh");
const DUNES_OWN = ownOf("dunes");

const SPRITES = new URL("../../assets/sprites/", import.meta.url);

/**
 * What a map of the made-up marsh needs in the game, whose described movements bring in the parts, the
 * figures' and the layers', and every held thing's file. The still picture of the kind is not one of it.
 */
const GAME_SET = [
  ...COMMON,
  ...GAME_LAYERS.flatMap((layer) => [`${layer}.png`, `${layer}-parts.png`]),
  ...MARSH_OWN,
  ...readdirSync(SPRITES)
    .filter(
      (name) =>
        name.startsWith("held-") && !COMMON.includes(`/sprites/${name}`),
    )
    .map((name) => `/sprites/${name}`),
];

const BUSH = "/sprites/berry-bush.png";
const WOLF = "/sprites/wolf-run.png";
const REED = "/sprites/marsh-tree.png";

/** Lets every settled request be handled. */
const settle = () => new Promise((resolve) => setImmediate(resolve));

/** The set with a loader and a timer the case drives by hand. */
function setUp() {
  const asked = [];
  const waits = [];
  const loaded = [];
  const failed = [];
  const loader = createScenePictures({
    loadPicture: (href) =>
      new Promise((resolve, reject) => {
        asked.push({ href, resolve, reject });
      }),
    later: (run, ms) => waits.push({ run, ms }),
    onLoaded: (kind) => loaded.push([kind, new Map(loader.of(kind))]),
    onFailed: (kind) => failed.push(kind),
  });
  /** The loader as a map of the marsh asks it, where a case names no other kind. */
  const pictures = { load: (kind = MARSH) => loader.load(kind) };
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
    of: (kind) => loader.of(kind),
    asked,
    waits,
    loaded,
    answer,
    hrefsFrom: (start) => asked.slice(start).map(({ href }) => href),
    failures: () => failed.length,
    failed,
  };
}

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

const layer = (name) => ({
  frames: picture(`${name}-frames`),
  parts: picture(`${name}-cells`),
});

// Two characters: one with things to wear, the other with none.
const LAYERS = {
  first: {
    body: layer("first-skin"),
    start: { torso: layer("first-shirt") },
    worn: { cap: layer("first-cap"), coat: layer("first-coat") },
  },
  second: {
    body: layer("second-skin"),
    start: { legs: layer("second-hose") },
    worn: {},
  },
};

const LAYER_NAMES = [
  "first-skin",
  "first-shirt",
  "first-cap",
  "first-coat",
  "second-skin",
  "second-hose",
];
const LAYER_FRAMES = LAYER_NAMES.map((name) => `/sprites/${name}-frames.png`);
const LAYER_PARTS = LAYER_NAMES.map((name) => `/sprites/${name}-cells.png`);

const filesOf = (plays) =>
  picturesOfScene(
    { movements: MOVEMENTS, plays, things: THINGS },
    FIGURES,
    undefined,
    LAYERS,
  ).map(({ file }) => `/sprites/${file}`);

test("plays of described movements add every archetype's parts, those of every layer too, and the things that end up in a hand", () => {
  // decision: D-711 "The part drawings and the pictures of the held things other than the weapons and the pickaxe are among the pictures the scene loads (D-552) only while the game's data play a described movement; the pictures of the weapons and of the pickaxe are among them together with the layers of the figure."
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
  assert.deepEqual(
    files.sort(),
    [...COMMON, ...LAYER_FRAMES, ...LAYER_PARTS, ...added].sort(),
  );
});

test("plays of sheets alone add the frames of every layer, the weapons and the pickaxes, and no part and no other thing", () => {
  // decision: D-711 "The iron pickaxe (D-953) counts with the pickaxe here."
  // decision: D-711 "The part drawings and the pictures of the held things other than the weapons and the pickaxe are among the pictures the scene loads (D-552) only while the game's data play a described movement; the pictures of the weapons and of the pickaxe are among them together with the layers of the figure."
  const files = filesOf({ gather: { movements: "stand" } });
  assert.deepEqual(files.sort(), [...COMMON, ...LAYER_FRAMES].sort());
});

test("the first try of a kind asks once for the common set and that kind's, not for another's or a still picture", () => {
  const { pictures, asked, hrefsFrom } = setUp();
  assert.equal(asked.length, 0);
  pictures.load();
  assert.deepEqual(hrefsFrom(0).sort(), [...GAME_SET].sort());
});

test("a set whose every picture arrived is handed over once, each under its URL", async () => {
  const { pictures, of, waits, loaded, answer, failures } = setUp();
  pictures.load();
  assert.equal(of(MARSH), null);
  await answer();
  assert.equal(loaded.length, 1);
  const [[kind, set]] = loaded;
  assert.equal(kind, MARSH);
  assert.equal(set.size, GAME_SET.length);
  assert.equal(set.get(BUSH), `picture of ${BUSH}`);
  assert.equal(of(DUNES), null, "another kind has not come with it");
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
  assert.equal(loaded[0][1].size, GAME_SET.length);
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
  assert.equal(loaded[0][1].size, GAME_SET.length);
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

// --- one set for each kind of place ----------------------------------------------------------------

test("another kind asks for its own pictures alone, and each set is fetched once", async () => {
  const { pictures, of, asked, loaded, answer, hrefsFrom } = setUp();
  pictures.load(MARSH);
  await answer();
  pictures.load(DUNES);
  assert.deepEqual(hrefsFrom(GAME_SET.length).sort(), [...DUNES_OWN].sort());
  await answer();
  pictures.load(MARSH);
  await settle();
  assert.equal(asked.length, GAME_SET.length + DUNES_OWN.length);
  assert.equal(loaded.length, 2);
  assert.equal(of(MARSH).get(REED), `picture of ${REED}`);
});

test("a kind asked for while another is on its way does not ask for the common set again", async () => {
  const { pictures, loaded, asked, answer, hrefsFrom } = setUp();
  pictures.load(MARSH);
  pictures.load(DUNES);
  assert.deepEqual(hrefsFrom(GAME_SET.length).sort(), [...DUNES_OWN].sort());
  await answer();
  assert.equal(asked.length, GAME_SET.length + DUNES_OWN.length);
  assert.deepEqual(loaded.map(([kind]) => kind.name).sort(), [
    "dunes",
    "marsh",
  ]);
});

test("a broken picture of one kind fails that kind alone", async () => {
  const { pictures, of, waits, loaded, answer, failed } = setUp();
  pictures.load(MARSH);
  await answer(REED);
  waits[0].run();
  await settle();
  await answer(REED);
  assert.deepEqual(failed, [MARSH]);
  pictures.load(DUNES);
  await answer();
  assert.deepEqual(
    loaded.map(([kind]) => kind),
    [DUNES],
  );
  assert.equal(of(MARSH), null);
});

// --- the pictures of a fight -----------------------------------------------------------------------

test("an invented pose sheet, spell and sign of the fight's data are among the pictures the scene loads", () => {
  const effect = (name) => ({ picture: picture(name) });
  const files = picturesOfScene(
    { movements: MOVEMENTS, plays: {}, things: THINGS },
    FIGURES,
    {
      poses: { newt: picture("newt-poses") },
      spells: {
        hex: { steady: effect("hex-steady"), flash: effect("hex-flash") },
      },
      signs: { dazed: effect("daze") },
    },
  ).map(({ file }) => file);
  for (const name of ["newt-poses", "hex-steady", "hex-flash", "daze"])
    assert.ok(files.includes(`${name}.png`), name);
});
