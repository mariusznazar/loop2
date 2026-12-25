// The walking of „Obchód” between the two sides of a prop, one time after another in milliseconds, and
// what stands where the character is then. Every place and length is written out here: the movement of the
// sticks lasts 1380 ms and a crossing 640, so a side and the walk from it take 2020.
import assert from "node:assert/strict";
import { test } from "node:test";
import { SCENE_GLOWS } from "../../dist/browser/sim/data/scene.js";
import { completeRevelation } from "../sim/understanding-fixture.mjs";
import {
  characterOf,
  doing,
  fileOf,
  image,
  sceneOf,
  sent,
  withRun,
} from "./scene-timeline-fixture.mjs";

const EXPLORE = { kind: "explore" };
const EAT = { kind: "eat", item: "berry" };
const GATHER = { kind: "gather", resource: "stick" };
const PATROL = { kind: "patrol", resource: "stick" };

// The left edge of the character's frame at the sticks and across them.
const HERE = 42;
const ACROSS = 77;

const placeOf = (scene, ms) => {
  const { x, faces } = scene.character(ms);
  return [x, faces];
};
const sheetOf = (scene, ms) => fileOf(scene.character(ms));
/** The place of the character's parts: the image of the movement that shows, wherever it stands. */
const poseOf = (scene, ms) =>
  scene.character(ms).layers.map(({ cell, y, turns }) => [cell, y, turns]);

test("„Obchód” repeats its movement on one side of the prop, walks to the other, repeats it there and comes back", () => {
  // decision: D-364 "With „Obchód” the character crosses to the other side of the prop after each repeat"
  // decision: D-720 "The scene shows „Zbierz” and „Obchód” by the movement and the prop of the resource they gather"
  const scene = sceneOf(doing(PATROL));
  const facts = [
    [0, HERE, "right", "mage-parts.png"],
    [1379, HERE, "right", "mage-parts.png"],
    [1380, HERE, "right", "mage-run.png"],
    [1700, 59.5, "right", "mage-run.png"],
    [2019, 76.945, "right", "mage-run.png"],
    [2020, ACROSS, "left", "mage-parts.png"],
    [3399, ACROSS, "left", "mage-parts.png"],
    [3720, 59.5, "left", "mage-run.png"],
    [4040, HERE, "right", "mage-parts.png"],
    [40400, HERE, "right", "mage-parts.png"],
  ];
  for (const [ms, x, faces, file] of facts) {
    const place = placeOf(scene, ms);
    assert.ok(Math.abs(place[0] - x) < 0.01, `${ms}: ${place[0]}`);
    assert.deepEqual([place[1], sheetOf(scene, ms)], [faces, file], `${ms} ms`);
  }
  assert.deepEqual(poseOf(scene, 2020), poseOf(scene, 0), "from its start");
});

test("each crossing starts on the first frame of the run sheet", () => {
  // decision: D-319 "The walk of the mage to its place lasts 640 ms and the frames of its sprite change every 160 ms"
  const scene = sceneOf(doing(PATROL));
  for (const start of [1380, 3400])
    assert.deepEqual(
      [0, 160, 320, 480].map((ms) => image(scene.character(start + ms))[1]),
      [0, 1, 2, 3],
    );
});

test("„Zbierz” stays at its place to the end", () => {
  // decision: D-720 "The scene shows „Zbierz” and „Obchód” by the movement and the prop of the resource they gather, where „Obchód” also walks between spots around the prop and „Zbierz” stays at it"
  const scene = sceneOf(doing(GATHER));
  for (let ms = 0; ms < 10000; ms += 90)
    assert.deepEqual(placeOf(scene, ms), [HERE, "right"]);
});

test("the round starts on the arrival at the prop", () => {
  const scene = sceneOf(doing(EXPLORE)).read(1000, doing(PATROL));
  assert.deepEqual(placeOf(scene, 1640), [HERE, "right"]);
  assert.equal(sheetOf(scene, 1640 + 1379), "mage-parts.png");
  assert.equal(sheetOf(scene, 1640 + 1380), "mage-run.png");
});

test("an instant is the same however often the scene was read or asked before it", () => {
  // decision: D-316 "The scene is drawn anew frame by frame while time goes on"
  const read = sceneOf(doing(PATROL));
  for (let ms = 200; ms <= 7000; ms += 200) read.read(ms, doing(PATROL));
  const asked = sceneOf(doing(PATROL));
  for (const ms of [7000, 7300, 8123, 9999])
    assert.deepEqual(read.at(ms), asked.at(ms));
});

test("a second „Obchód” of the same resource goes on where the first one is, on a side and on a crossing", () => {
  const twice = (ms) => sceneOf(doing(PATROL)).read(ms, doing(PATROL));
  const once = sceneOf(doing(PATROL));
  for (const ms of [1700, 2500])
    for (const later of [0, 100, 900, 5000])
      assert.deepEqual(
        placeOf(twice(ms), ms + later),
        placeOf(once, ms + later),
      );
});

test("„Obchód” right after „Zbierz” of the same resource neither jumps nor cuts the repeat under way", () => {
  // The gathering reads its fourth repeat from 4140, so the first crossing begins at its end, 5520.
  const scene = sceneOf(doing(GATHER));
  const before = scene.character(4800);
  scene.read(4800, doing(PATROL));
  assert.deepEqual(scene.character(4800), before);
  assert.deepEqual(placeOf(scene, 5519), [HERE, "right"]);
  assert.equal(sheetOf(scene, 5519), "mage-parts.png");
  assert.equal(sheetOf(scene, 5520), "mage-run.png");
  assert.deepEqual(placeOf(scene, 6160), [ACROSS, "left"]);
});

test("the next action starts from where the round has brought the character", () => {
  // decision: D-318 "The character walks to the place its current action leads it to"
  const after = (ms, action) => sceneOf(doing(PATROL)).read(ms, doing(action));
  for (const action of [GATHER, EXPLORE]) {
    assert.equal(after(2500, action).character(2500).x, ACROSS, action.kind);
    assert.equal(after(1700, action).character(1700).x, 59.5, action.kind);
  }
  const gather = after(2500, GATHER);
  assert.deepEqual(placeOf(gather, 2820), [59.5, "left"]);
  assert.deepEqual(placeOf(gather, 3140), [HERE, "right"]);
  assert.deepEqual(placeOf(gather, 9000), [HERE, "right"]);
  // An action that leads nowhere keeps the character there.
  assert.equal(after(2500, EAT).character(9000).x, ACROSS);
  assert.equal(after(1700, EAT).character(9000).x, 59.5);
});

test("„Obchód” after another action starts on the first side again", () => {
  for (const between of [GATHER, EAT]) {
    const scene = sceneOf(doing(PATROL))
      .read(2500, doing(between))
      .read(2600, doing(PATROL));
    assert.ok(scene.character(2700).x > HERE, "on its way back");
    assert.deepEqual(placeOf(scene, 3240), [HERE, "right"], between.kind);
    assert.equal(sheetOf(scene, 3240), "mage-parts.png", between.kind);
  }
});

test("a stop holds the round where it is, and it goes on after it", () => {
  // decision: D-322 "While the player's pause holds a map run"
  const scene = sceneOf(doing(PATROL)).read(1700, {
    ...doing(PATROL),
    paused: true,
  });
  assert.equal(scene.character(1700).x, 59.5);
  scene.read(1700, doing(PATROL));
  assert.deepEqual(placeOf(scene, 2020), [ACROSS, "left"]);
});

test("under reduced motion the character stands on the first side, and the round starts there when the setting goes", () => {
  // decision: D-317 "The scene follows the system's setting for reduced motion"
  const scene = sceneOf(doing(PATROL), { reducedMotion: true });
  for (const ms of [0, 1700, 2500, 9000]) {
    assert.deepEqual(placeOf(scene, ms), [HERE, "right"]);
    assert.equal(scene.at(ms).moves, false);
  }
  scene.read(9000, doing(PATROL)).motion(false);
  assert.deepEqual(placeOf(scene, 10379), [HERE, "right"]);
  assert.deepEqual(placeOf(scene, 11020), [ACROSS, "left"]);
});

// --- what stands where the character is -------------------------------------------------------------

const PLACES = [
  ["across the prop", 2500, ACROSS],
  ["on a crossing", 1700, 59.5],
];

for (const [where, ms, x] of PLACES) {
  test(`${where}, the badge and the glow of Otulina stand at the character`, () => {
    const wrapped = doing(PATROL, { wrap: { kind: "lasting", blowsLeft: 2 } });
    const { elements, glow } = sceneOf(wrapped).at(ms);
    const { faces } = sceneOf(wrapped).character(ms);
    assert.equal(elements.badge.x, x + 32);
    assert.equal(glow.x, x + SCENE_GLOWS.elementalMage.standing[faces]);
  });

  test(`${where}, a creature that attacks stands beside the character, which stops there`, () => {
    const fight = withRun(sent(), {
      current: null,
      activeCombat: { creatureId: "wolf", attackMinute: 3, resolveMinute: 8 },
    });
    const attack = { kind: "attacked", minute: 3, creature: "wolf" };
    const scene = sceneOf(doing(PATROL)).read(ms, fight, [attack]);
    // Its frame starts 14 pixels from column 44 of the character's.
    const wolf = (at) =>
      scene.at(at).things.find((thing) => fileOf(thing).startsWith("wolf"));
    assert.equal(wolf(ms + 300).x, x + 59);
    assert.equal(wolf(ms + 4000).x, x + 59);
    assert.deepEqual(placeOf(scene, ms + 4000), [x, "right"]);
  });

  test(`${where}, a character that dies falls there`, () => {
    const dead = doing(PATROL, { death: { minute: 4, cause: "cold" } });
    const died = { kind: "characterDied", minute: 4, cause: "cold" };
    const scene = sceneOf(doing(PATROL)).read(ms, dead, [died], 500);
    const fallen = characterOf(scene.at(ms, 5000));
    assert.deepEqual([fallen.x, fileOf(fallen)], [x, "mage-death.png"]);
  });

  test(`${where}, the icon of what was gathered lands on the character`, () => {
    // decision: D-365 "When a gathering ends with a piece more in the backpack"
    // decision: D-367 "The scene shows an effect of the end of a gathering, D-365 or D-366, only in a reading of a map run that goes on, drawn from a previous reading of the same map run, in which exactly one gathering ended and no action that takes pieces out of the backpack ended, and which a map run started does not accompany; it places the effect at the place the mage stands or walks to at the previous reading, or, with „Obchód”, which walks between the two sides of its prop (D-364), at the place the character has reached, and the icon of D-365 goes on with a character whose „Obchód” goes on."
    const { backpack } = sent().run.character;
    const carrying = (action, count) =>
      doing(action, {
        character: {
          ...sent().run.character,
          backpack: { ...backpack, stick: count },
        },
      });
    const ended = {
      kind: "activityFinished",
      minute: 10,
      activity: { kind: "rule", ruleId: 1, action: PATROL },
    };
    const landsAt = (next) =>
      sceneOf(carrying(PATROL, 0))
        .read(ms, carrying(next, 7), [ended])
        .at(ms + 299.99).elements.flight.x;
    assert.ok(Math.abs(landsAt(EAT) - (x + 32)) < 0.05, "it stays there");
    // A round that goes on carries the character on, and the icon after it.
    const goesOn = sceneOf(doing(PATROL)).character(ms + 299.99).x;
    assert.ok(Math.abs(landsAt(PATROL) - (goesOn + 32)) < 0.05, "it goes on");
  });

  test(`${where}, a met archetype stands beside the character`, () => {
    const met = {
      ...doing(PATROL),
      paused: true,
      discovery: completeRevelation({ archetypes: ["craftsman"] }),
    };
    const scene = sceneOf(doing(PATROL)).read(ms, met);
    const figure = scene
      .at(ms)
      .things.find((thing) => fileOf(thing) === "craftsman-idle.png");
    assert.equal(figure.x, x + 28);
    const [mage] = scene
      .at(ms)
      .things.filter(
        (thing) => "layers" in thing || fileOf(thing).startsWith("mage"),
      );
    assert.equal(mage.x, x);
  });
}
