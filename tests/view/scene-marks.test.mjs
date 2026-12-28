// What a thing of the scene says that it is: a flame, dust, a spell or a sign, by its mark, and what the
// stage makes of the mark. The timeline sets the marks from the data; the stage reads them, not the address of the file,
// so a campfire or dust under another address shines and throws shadows as the present ones do. Every
// address, length and mark is written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import { Scene } from "three";
import { spriteOf } from "../../dist/browser/view/scene-sprite.js";
import { addLight } from "../../dist/browser/view/stage-light.js";
import { addThings } from "../../dist/browser/view/stage-things.js";
import {
  characterOf,
  doing,
  fileOf,
  sceneOf,
  sent,
  withRun,
} from "./scene-timeline-fixture.mjs";

const EXPLORE = { kind: "explore" };
const STICKS = { kind: "gather", resource: "stick" };

// --- the marks the timeline sets -------------------------------------------------------------------

/** The state with a campfire on the character's tile that has this many minutes left. */
const withFire = (minutesLeft, state = doing(STICKS)) =>
  withRun(state, {
    campfires: [{ at: state.run.character.at, minutesLeft }],
  });

const fireOf = (shown) =>
  shown.things.find((thing) => fileOf(thing).startsWith("fire"));

const carrying = (state, item, count) =>
  withRun(state, {
    character: {
      ...state.run.character,
      backpack: { ...state.run.character.backpack, [item]: count },
    },
  });

/** The events of the end of a gathering, as a game minute returns them. */
const ended = (action) => ({
  kind: "activityFinished",
  minute: 10,
  activity: { kind: "rule", ruleId: 1, action },
});

const CREATURE = /^(wolf|bear)-/;
const COMBAT = { creatureId: "wolf", attackMinute: 181, resolveMinute: 186 };

/** The sent state in the minutes of a combat with the wolf. */
const inCombat = () =>
  withRun(sent(), {
    current: null,
    minute: 181,
    activeCombat: COMBAT,
    lastCombat: { ...COMBAT, result: null },
  });

test("a campfire with more than 20 minutes of burning left is marked full-flame and is lit", () => {
  // decision: D-373 "A burning campfire in the scene shows its full flame while it has more than 20 minutes of burning left"
  const fire = fireOf(sceneOf(withFire(42)).at(0));
  assert.equal(fire.mark, "full-flame");
  assert.equal(fire.grey, false);
});

test("a campfire with 20 minutes or fewer of burning left is marked small-flame, as the data give its picture", () => {
  // decision: D-373 "A burning campfire in the scene shows its full flame while it has more than 20 minutes of burning left and a smaller flame in its last 20 minutes"
  const fire = fireOf(sceneOf(withFire(20)).at(0));
  assert.equal(fire.mark, "small-flame");
  assert.equal(fire.grey, false);
});

test("an extinguished campfire is marked full-flame and is grey", () => {
  // decision: D-373 "An extinguished campfire stays as D-316 gives it."
  const fire = fireOf(sceneOf(withFire(0)).at(0));
  assert.equal(fire.mark, "full-flame");
  assert.equal(fire.grey, true);
});

test("the dust of a miss is marked dust", () => {
  // decision: D-317 "An effect of an ordinary event is a short sign of one event"
  const before = carrying(doing(STICKS), "stick", 2);
  const after = carrying(doing(STICKS), "stick", 2);
  const miss = sceneOf(before).read(1000, after, [ended(STICKS)]);
  const dust = miss
    .at(1000)
    .things.find((thing) => fileOf(thing) === "dust.png");
  assert.equal(dust.mark, "dust");
});

test("the props, the character, the creature and the figure of a meeting carry no mark", () => {
  const shown = sceneOf(doing(EXPLORE)).at(0);
  const others = shown.things.filter(
    (thing) => !fileOf(thing).startsWith("fire"),
  );
  assert.ok(others.length > 0);
  assert.ok(others.every((thing) => thing.mark === undefined));
  assert.equal(characterOf(shown).mark, undefined);
  const wolf = sceneOf(inCombat(), { turns: { kind: "mapSolvedFirst" } })
    .at(0)
    .things.find((thing) => CREATURE.test(fileOf(thing)));
  assert.equal(wolf.mark, undefined);
});

// --- what the stage makes of a mark, under a made-up address ---------------------------------------

// Pictures that exist only for this test: the stage must take their light and shadows from the marks.
const MADE_FULL = { file: "made-fire.png", width: 32, height: 32, frames: 4 };
const MADE_SMALL = {
  file: "made-fire-small.png",
  width: 32,
  height: 32,
  frames: 4,
};
const MADE_DUST = { file: "made-dust.png", width: 16, height: 16, frames: 8 };
const MADE_STONE = { file: "made-stone.png", width: 20, height: 20, frames: 1 };
const MADE_TREE = { file: "made-tree.png", width: 10, height: 20, frames: 1 };
const MADE_SNOW = { file: "made-snow.png", width: 8, height: 8, frames: 1 };

const MADE = [MADE_FULL, MADE_SMALL, MADE_DUST, MADE_STONE];

/** The look as the stage reads it, with plain values; only what the light and the things take. */
const LOOK = {
  sky: "#102030",
  daylightAbove: { colour: "#ffffff", strength: 1 },
  daylightSide: { colour: "#ffffff", strength: 1 },
  shadowStrength: 0.5,
  firelight: { colour: "#ff8800", strength: 1, smallShare: 0.5 },
  fogStrength: 0.5,
  otulinaGlow: { colour: 0xffffff, coreOpacity: 0.5, rimOpacity: 0.2 },
};

const LANDSCAPE = {
  kind: { ground: MADE_SNOW },
  layout: {
    strips: [],
    marks: [],
    things: [{ picture: MADE_TREE, x: 50, y: 90, mirrored: false }],
    walls: [],
    groundEnd: null,
  },
};

/** The set of pictures the stage is given: the made-up ones, each named by its file. */
function pictureSet() {
  const pictures = new Map();
  for (const picture of [...MADE, MADE_TREE, MADE_SNOW])
    pictures.set(spriteOf(picture).href, {
      file: picture.file,
      width: picture.width,
      height: picture.height,
    });
  return pictures;
}

/** A thing of the scene on the ground under the mage, drawn in colour unless `grey`. */
function made(picture, mark, grey = false) {
  return {
    picture: spriteOf(picture),
    frame: 0,
    x: 100,
    y: 130,
    faces: "right",
    mirrored: false,
    grey,
    ...(mark === undefined ? {} : { mark }),
  };
}

/** The light the stage puts for the things given: the strength of the fire's point light. */
function lightOf(things) {
  const scene = new Scene();
  const light = addLight(scene, { look: LOOK, landscape: LANDSCAPE });
  light.show({ things });
  let intensity = null;
  scene.traverse((object) => {
    if (object.isPointLight) intensity = object.intensity;
  });
  assert.ok(intensity !== null, "the scene holds the light of the fire");
  return intensity;
}

/** The meshes that draw a card of one unit and show, each with its material and its shadow. */
function cardsOf(things) {
  const scene = new Scene();
  const stage = addThings(scene, { pictures: pictureSet(), look: LOOK });
  stage.show({ things, character: null, glow: null }, 1);
  const cards = [];
  scene.traverse((object) => {
    if (object.isMesh && object.visible) cards.push(object);
  });
  assert.equal(cards.length, things.length);
  return cards;
}

/** The uniforms the material's shader gets: the embers' light and the grey share, as the scene sets them. */
function uniformsOf(card) {
  const shader = {
    vertexShader: "#include <fog_vertex>\n",
    fragmentShader: "void main() {\n#include <map_fragment>\n}",
    uniforms: {},
  };
  card.material.onBeforeCompile(shader);
  return shader.uniforms;
}

test("a full and a small flame under a made-up address light the snow, and the grey one does not", () => {
  // decision: D-373 "A burning campfire in the scene shows its full flame while it has more than 20 minutes of burning left and a smaller flame in its last 20 minutes"
  assert.ok(lightOf([made(MADE_FULL, "full-flame")]) > 0);
  assert.ok(lightOf([made(MADE_SMALL, "small-flame")]) > 0);
  assert.equal(lightOf([made(MADE_FULL, "full-flame", true)]), 0);
  // The same pictures without a mark are no flame to the stage: no light.
  assert.equal(lightOf([made(MADE_FULL, undefined)]), 0);
});

test("a full and a small flame under a made-up address have embers, and the grey one has none", () => {
  for (const [picture, mark] of [
    [MADE_FULL, "full-flame"],
    [MADE_SMALL, "small-flame"],
  ]) {
    const [card] = cardsOf([made(picture, mark)]);
    assert.equal(uniformsOf(card).emberLight.value, 6, mark);
  }
  const [grey] = cardsOf([made(MADE_FULL, "full-flame", true)]);
  assert.equal(uniformsOf(grey).emberLight.value, 0);
  assert.equal(uniformsOf(grey).greyShare.value, 1);
});

test("a flame and dust under a made-up address throw no shadow, and a grey flame throws one", () => {
  const [full] = cardsOf([made(MADE_FULL, "full-flame")]);
  const [small] = cardsOf([made(MADE_SMALL, "small-flame")]);
  const [dust] = cardsOf([made(MADE_DUST, "dust")]);
  const [grey] = cardsOf([made(MADE_FULL, "full-flame", true)]);
  const [stone] = cardsOf([made(MADE_STONE, undefined)]);
  assert.deepEqual(
    [full, small, dust, grey, stone].map((card) => card.castShadow),
    [false, false, false, true, true],
  );
});

test("a prop on its way is drawn at its opacity in its own colours, and throws a shadow from the half of it", () => {
  // decision: D-1012 "A prop appears from transparent to full and vanishes the other way over 300 ms at every pace"
  const cards = [0.25, 0.49, 0.5, 1, undefined].map((opacity) => {
    const [card] = cardsOf([{ ...made(MADE_STONE), opacity }]);
    return card;
  });
  assert.deepEqual(
    cards.map(({ material, castShadow }) => [material.opacity, castShadow]),
    [
      [0.25, false],
      [0.49, false],
      [0.5, true],
      [1, true],
      [1, true],
    ],
  );
  for (const card of cards) assert.equal(uniformsOf(card).greyShare.value, 0);
});

test("a prop drawn after its way is whole again on the same stage", () => {
  const scene = new Scene();
  const stage = addThings(scene, { pictures: pictureSet(), look: LOOK });
  const show = (thing) =>
    stage.show({ things: [thing], character: null, glow: null }, 1);
  show({ ...made(MADE_STONE), opacity: 0.25 });
  show(made(MADE_STONE));
  const cards = [];
  scene.traverse((object) => {
    if (object.isMesh && object.visible) cards.push(object);
  });
  assert.deepEqual(
    cards.map(({ material, castShadow }) => [material.opacity, castShadow]),
    [[1, true]],
  );
});

// Pictures of a spell and of a sign: each card ends above the ground line, where they stand in the air.
const airborne = (mark) => ({ ...made(MADE_STONE, mark), y: 100 });

// Catches a mark of a spell or a sign that the stage takes for a prop or for a flame.
test("a spell and a sign throw no shadow and light nothing", () => {
  const things = [airborne("spell"), airborne("sign")];
  for (const card of cardsOf(things)) {
    assert.equal(card.castShadow, false);
    assert.equal(uniformsOf(card).emberLight.value, 0);
    assert.equal(uniformsOf(card).greyShare.value, 0);
  }
  assert.equal(lightOf(things), 0);
});

// The stage lights a card as the snow of the line its plane stands on; the ground line of the characters
// is at depth 0, and a plane of a line farther back would be lit as the snow there.
test("a spell and a sign in the air stand in the plane of the characters, at their place on the frame", () => {
  for (const card of cardsOf([airborne("spell"), airborne("sign")])) {
    assert.ok(Math.abs(card.position.z) < 1e-9, `${card.position.z}`);
    // The lower edge stays on row 100, 36 rows above the ground line.
    assert.ok(Math.abs(card.position.y - 36) < 1e-9, `${card.position.y}`);
    assert.ok(Math.abs(card.scale.y - 20) < 1e-9, `${card.scale.y}`);
  }
});
