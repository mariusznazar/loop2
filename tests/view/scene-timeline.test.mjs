// What the scene shows, one time after another in milliseconds: the props, the fire, the character
// standing, walking and gathering, and the place of the badge. Every place, file and length is written
// out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import { restart } from "../../dist/browser/sim/game.js";
import {
  completeRevelation,
  newKnowingGame,
} from "../sim/understanding-fixture.mjs";
import {
  characterOf,
  doing,
  fileOf,
  image,
  onTile,
  sceneOf,
  sent,
  waiting,
  withRun,
} from "./scene-timeline-fixture.mjs";

const EXPLORE = { kind: "explore" };
const EAT = { kind: "eat", item: "berry" };
const STICKS = { kind: "gather", resource: "stick" };
const BERRY = { kind: "gather", resource: "berry" };
const MOSS = { kind: "gather", resource: "moss" };
const LIGHT_FIRE = { kind: "lightCampfire" };
const FIBER = { kind: "gather", resource: "fiber" };

// The left edge of the character's frame at the sticks, at the right edge and in the clearing.
const AT_STICKS = 42;
const AT_EDGE = 275;
const CLEARING = 144;

/** The stock of a tile with one piece of each of the four resources that have the props below. */
const FOUR_PROPS = { stick: 1, berry: 1, moss: 1, fiber: 1 };

/** The state of the same game with the craftsman in place of the mage. */
const asCraftsman = (state) => ({
  ...state,
  team: {
    ...state.team,
    characters: state.team.characters.map((character) => ({
      ...character,
      archetypeId: "craftsman",
    })),
  },
});

/** The state with a campfire on the character's tile that has this many minutes left. */
const withFire = (minutesLeft, state = doing(STICKS)) =>
  withRun(state, {
    campfires: [{ at: state.run.character.at, minutesLeft }],
  });

/** The cell of the torso the character shows in a movement put together from its parts. */
const torsoOf = ({ layers }) =>
  layers.map(({ cell }) => cell).find((cell) => cell >= 12 && cell <= 14);

const fireOf = (shown) =>
  shown.things.find((thing) => fileOf(thing).startsWith("fire"));

/** A scene at the sticks that reads „Eksploruj” at 1000: a walk of 233 pixels to the right edge. */
const walkingToEdge = () => sceneOf(doing(STICKS)).read(1000, doing(EXPLORE));

// --- the props and the fire ------------------------------------------------------------------------

test("the props stand at their places, still, under the character, and no fire where none stands", () => {
  // decision: D-316 "The scene shows the prop of a resource only while the character's tile is revealed and holds at least one piece of it"
  const scene = sceneOf(onTile(doing(EXPLORE), FOUR_PROPS));
  for (const ms of [0, 1000]) {
    const { things } = scene.at(ms);
    assert.deepEqual(
      things.slice(0, 4).map((prop) => [...image(prop), prop.x, prop.y]),
      [
        ["sticks.png", 0, 80, 132],
        ["berry-bush.png", 0, 252, 122],
        ["moss.png", 0, 39, 128],
        ["dry-grass.png", 0, 17, 126],
      ],
    );
    assert.deepEqual(things.slice(4), [characterOf(scene.at(ms))]);
    assert.ok(things.every((thing) => !thing.grey));
    assert.ok(things.every((thing) => !thing.mirrored));
  }
});

test("a thing carries the size and the number of frames of its picture", () => {
  assert.deepEqual(fireOf(sceneOf(withFire(42)).at(0)).picture, {
    href: "/sprites/fire.png",
    width: 32,
    height: 32,
    frames: 4,
  });
});

test("the fire stands between the props and the character, only where a campfire stands on the tile", () => {
  // decision: D-316 "The campfire stands in the scene only while it stands on the character's tile"
  const elsewhere = doing(STICKS, {
    campfires: [{ at: { q: 99, r: 99 }, minutesLeft: 5 }],
  });
  assert.equal(fireOf(sceneOf(elsewhere).at(0)), undefined);
  const shown = sceneOf(onTile(withFire(42), FOUR_PROPS)).at(0);
  assert.equal(shown.things.indexOf(fireOf(shown)), 4);
  assert.equal(shown.things.indexOf(characterOf(shown)), 5);
  assert.deepEqual([fireOf(shown).x, fireOf(shown).y], [124, 132]);
});

test("a burning fire changes its frame every 160 ms and begins again after its fourth", () => {
  // decision: D-316 "The scene is drawn anew frame by frame while time goes on, its movements at a beat of their own that does not follow the pace"
  const scene = sceneOf(withFire(42));
  assert.deepEqual(
    [0, 159, 160, 320, 480, 639, 640].map((ms) => fireOf(scene.at(ms)).frame),
    [0, 0, 1, 2, 3, 3, 0],
  );
});

test("an extinguished fire is the full flame's picture, grey and still; a burning one is in colour", () => {
  // decision: D-316 "The campfire stands in the scene only while it stands on the character's tile"
  // decision: D-373 "An extinguished campfire stays as D-316 gives it"
  const out = sceneOf(withFire(0));
  for (const ms of [0, 160, 500]) {
    const fire = fireOf(out.at(ms));
    assert.deepEqual([...image(fire), fire.grey], ["fire.png", 0, true]);
  }
  assert.equal(fireOf(sceneOf(withFire(42)).at(0)).grey, false);
});

test("the flame is small in its last 20 minutes, and its frames run on when it turns small", () => {
  // decision: D-373 "A burning campfire in the scene shows its full flame"
  const scene = sceneOf(withFire(60)).read(330, withFire(21));
  assert.deepEqual(image(fireOf(scene.at(330))), ["fire.png", 2]);
  scene.read(330, withFire(20));
  const small = fireOf(scene.at(330));
  assert.deepEqual([...image(small), small.grey], ["fire-small.png", 2, false]);
  assert.deepEqual([small.x, small.y], [124, 132]);
  scene.read(500, withFire(1));
  assert.deepEqual(image(fireOf(scene.at(500))), ["fire-small.png", 3]);
});

// --- the character standing and walking ------------------------------------------------------------

test("at a first draw the character stands at once where its activity leads it", () => {
  // decision: D-318 "The character walks to the place its current action leads it to"
  // decision: D-319 "At the start of a map run, after „Restart”, after a load"
  const places = [
    [doing(STICKS), 42],
    [doing(BERRY), 224],
    [doing(MOSS), 32],
    [doing(FIBER), 14],
    [doing({ kind: "craftCampfire" }), 80],
    [doing(EXPLORE), 275],
    [waiting(), 144],
    [withRun(sent(), { current: null }), 144],
  ];
  for (const [state, x] of places) {
    const figure = sceneOf(state).character(0);
    assert.deepEqual([figure.x, figure.y], [x, 136]);
    assert.notEqual(fileOf(figure), "mage-run");
  }
});

test("the standing character changes its frame every 160 ms, over and over", () => {
  // decision: D-319 "The walk of the mage to its place lasts 640 ms and the frames of its sprite change every 160 ms"
  const scene = sceneOf(waiting());
  assert.deepEqual(
    [0, 159, 160, 330, 480, 640].map((ms) => image(scene.character(ms))),
    [0, 0, 1, 2, 3, 0].map((frame) => ["mage-idle", frame]),
  );
});

test("the craftsman shows its own pictures", () => {
  const scene = sceneOf(asCraftsman(doing(STICKS)));
  assert.equal(fileOf(scene.character(0)), "craftsman-parts");
  scene.read(1000, asCraftsman(waiting()));
  assert.equal(fileOf(scene.character(1000)), "craftsman-run");
  assert.equal(fileOf(scene.character(1640)), "craftsman-idle");
});

test("the craftsman falls in the frames of its own dying, 160 ms each, and lies grey on the last", () => {
  // decision: D-540 "The scene shows the character of the map run by the frames of its archetype"
  // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
  // The craftsman's fall has 8 frames (D-540, the data of the scene): frame n from 160 n ms, the last one kept.
  const dying = asCraftsman(
    withRun(doing(STICKS), { death: { minute: 4, cause: "cold" } }),
  );
  const died = { kind: "characterDied", minute: 4, cause: "cold" };
  const scene = sceneOf(asCraftsman(doing(STICKS))).read(
    1000,
    dying,
    [died],
    500,
  );
  const fallen = (ms) => {
    const character = characterOf(scene.at(1000, 500 + ms));
    return [...image(character), character.grey];
  };
  assert.deepEqual(
    [0, 159, 160, 480, 800, 1120, 9000].map(fallen),
    [0, 0, 1, 3, 5, 7, 7].map((frame) => ["craftsman-death", frame, true]),
  );
});

test("a walk goes evenly from where the character stands to its place in 640 ms, not rounded to pixels", () => {
  // decision: D-318 "The character walks to the place its current action leads it to"
  // decision: D-319 "The walk of the mage to its place lasts 640 ms and the frames of its sprite change every 160 ms"
  const scene = walkingToEdge();
  assert.deepEqual(
    [1000, 1160, 1320, 1480, 1640, 5000].map((ms) => scene.character(ms).x),
    [42, 100.25, 158.5, 216.75, 275, 275],
  );
});

test("a walk shows the frames of running from the first, every 160 ms, and the standing one from its end", () => {
  // decision: D-319 "The walk of the mage to its place lasts 640 ms and the frames of its sprite change every 160 ms"
  const scene = sceneOf(doing(STICKS)).read(1050, waiting());
  assert.deepEqual(
    [1050, 1209, 1210, 1370, 1530, 1689].map((ms) =>
      image(scene.character(ms)),
    ),
    [0, 0, 1, 2, 3, 3].map((frame) => ["mage-run", frame]),
  );
  assert.equal(fileOf(scene.character(1690)), "mage-idle");
});

test("the walking character faces the way it walks, and so it stands where it arrives", () => {
  const scene = walkingToEdge();
  const side = (ms) => {
    const { faces, layers } = scene.character(ms);
    return [faces, layers.every(({ mirrored }) => mirrored)];
  };
  assert.deepEqual(side(1100), ["right", false]);
  scene.read(2000, waiting());
  assert.deepEqual(side(2100), ["left", true]);
  assert.deepEqual(side(3000), ["left", true]);
});

test("an instant depends on its time alone, not on the instants asked for before it", () => {
  const often = walkingToEdge();
  for (let ms = 1000; ms < 1400; ms += 7) often.at(ms);
  assert.deepEqual(often.at(1400), walkingToEdge().at(1400));
});

test("a time a little before the start of a walk shows its start", () => {
  const figure = walkingToEdge().character(995);
  assert.deepEqual([figure.x, ...image(figure)], [42, "mage-run", 0]);
});

test("a target changed on the way turns the character from the place it has reached, for a full walk", () => {
  // decision: D-319 "A target that changes on the way turns the mage from the place it has reached"
  const scene = walkingToEdge().read(1320, doing(STICKS));
  assert.deepEqual(
    [1320, 1640, 1960].map((ms) => scene.character(ms).x),
    [158.5, 100.25, 42],
  );
  assert.equal(scene.character(1400).faces, "left");
  assert.deepEqual(image(scene.character(1320)), ["mage-run", 0]);
});

test("an action that leads nowhere, a fight, a death and a completion stop the character where the walk has brought it", () => {
  // decision: D-318 "At every other action, and in a fight, it stays where it stands"
  // decision: D-319 "A target that changes on the way turns the mage from the place it has reached"
  const states = {
    eating: doing(EAT),
    "lighting a stick": doing({ kind: "lightItem", item: "stick" }),
    fight: withRun(sent(), { current: null }),
    death: doing(EXPLORE, { death: { minute: 4, cause: "cold" } }),
    completion: doing(EXPLORE, { completion: { minute: 4 } }),
  };
  for (const [name, state] of Object.entries(states)) {
    const scene = walkingToEdge().read(1320, state);
    for (const ms of [1320, 3000]) {
      assert.equal(scene.character(ms).x, 158.5, name);
      assert.notEqual(fileOf(scene.character(ms)), "mage-run", name);
    }
  }
});

test("the character stays where it stands at „Otul”, „Wyczuj — stick” and „Odnów — club”, with no walk", () => {
  // decision: D-318 "At every other action, and in a fight, it stays where it stands"
  for (const action of [
    { kind: "wrap" },
    { kind: "sense", resource: "stick" },
    { kind: "renew", item: "club" },
  ]) {
    const scene = sceneOf(doing(STICKS)).read(1000, doing(action));
    for (const ms of [1000, 3000]) {
      const figure = scene.character(ms);
      assert.equal(figure.x, AT_STICKS, action.kind);
      assert.notEqual(fileOf(figure), "mage-run", action.kind);
    }
  }
});

test("where the activity leads nowhere the character keeps the place it stands at", () => {
  // decision: D-318 "At every other action, and in a fight, it stays where it stands"
  const scene = sceneOf(doing(BERRY));
  for (const [ms, state] of [
    [1000, doing(EAT)],
    [2000, withRun(sent(), { current: null })],
    [3000, doing(BERRY, { death: { minute: 4, cause: "cold" } })],
  ])
    assert.equal(scene.read(ms, state).character(ms).x, 224);
});

test("a map run started places the character at once, where the same state without the event is a walk", () => {
  // decision: D-319 "At the start of a map run, after „Restart”, after a load"
  const before = doing(BERRY);
  const { state, events } = restart(before);
  assert.ok(
    events.some((event) => event.kind === "mapRunStarted"),
    "precondition: „Restart” returns the event of a map run started",
  );
  const placed = sceneOf(before).read(1000, state, events).character(1000);
  assert.deepEqual(
    [placed.x, placed.faces, fileOf(placed)],
    [AT_EDGE, "right", "mage-parts"],
  );
  const walks = sceneOf(before).read(1000, state).character(1000);
  assert.deepEqual([walks.x, fileOf(walks)], [224, "mage-run"]);
});

test("a reading that leads to the same place starts no walk and does not restart the one under way", () => {
  const scene = walkingToEdge();
  for (const ms of [1200, 1400]) scene.read(ms, doing(EXPLORE, { minute: 1 }));
  assert.equal(scene.character(1480).x, 216.75);
  const arrived = scene.read(1700, doing(EXPLORE, { minute: 2 }));
  assert.deepEqual(
    [arrived.character(1700).x, fileOf(arrived.character(1700))],
    [AT_EDGE, "mage-parts"],
  );
});

test("a creature that attacks after the walk has ended turns the character to it", () => {
  // decision: D-316 "The scene draws the character, its campfire"
  const scene = sceneOf(doing(EXPLORE)).read(1000, waiting());
  assert.equal(scene.character(1700).faces, "left", "precondition");
  const fight = withRun(sent(), {
    activeCombat: { creatureId: "wolf", attackMinute: 3 },
    current: null,
  });
  const { x, faces } = scene.read(1800, fight).character(1800);
  assert.deepEqual([x, faces], [CLEARING, "right"]);
});

test("the character faces the campfire at the actions done there, though it came from the right", () => {
  // decision: D-720 "At an action done at the campfire the character faces the campfire"
  for (const action of [
    { kind: "craftCampfire" },
    { kind: "lightCampfire" },
    { kind: "flintCampfire" },
    { kind: "feedCampfire", item: "stick" },
  ]) {
    const scene = sceneOf(doing(EXPLORE)).read(1000, doing(action));
    const facing = [1639, 1640].map((ms) => scene.character(ms).faces);
    assert.deepEqual(facing, ["left", "right"], action.kind);
  }
});

test("the character still faces the campfire at what it does there next, which leads it nowhere", () => {
  const scene = sceneOf(doing(EXPLORE)).read(1000, doing(LIGHT_FIRE));
  scene.read(2000, doing(LIGHT_FIRE, { minute: 1 }));
  scene.read(3000, doing({ kind: "eat", item: "berry" }));
  assert.equal(scene.character(3000).faces, "right");
});

test("the character faces right at the right edge after a fight there that turned it left", () => {
  // decision: D-720 "At an action done at the campfire the character faces the campfire, and at „Eksploruj”, „Wędruj”, „Idź” and „Idź — ognisko” it faces right once it stands at the right edge"
  const fight = withRun(sent(), {
    activeCombat: { creatureId: "wolf", attackMinute: 3 },
    current: null,
  });
  for (const action of [
    EXPLORE,
    { kind: "wander" },
    { kind: "walkTo", resource: "stick" },
    { kind: "walkToCampfire" },
  ]) {
    const scene = sceneOf(doing(action)).read(1000, fight);
    assert.equal(scene.character(1000).faces, "left", "precondition");
    scene.read(5000, doing(action));
    assert.equal(scene.character(5000).faces, "right", action.kind);
  }
});

// --- the character gathering -----------------------------------------------------------------------

test("the gathering character repeats the movement of its resource at the movement's own beat, and not where it has no action", () => {
  // decision: D-364 "While the character gathers"
  // decision: D-364 "The movement is a continuing occupation of the character"
  // decision: D-720 "Outside a fight a movement that repeats keeps its own beat at every pace"
  // decision: D-317 "What the character does through an action"
  // The stick's movement: images of 460, 230, 460 and 230 ms, 1380 in all, the torso drawn stooped,
  // leaning, upright and leaning in cells 14, 13, 12 and 13 of the mage's parts.
  for (const pace of [1, 16]) {
    const scene = sceneOf({ ...doing(STICKS), pace });
    assert.deepEqual(
      [0, 459, 460, 690, 1150, 1379, 1380, 13800].map((ms) =>
        torsoOf(scene.character(ms)),
      ),
      [14, 14, 13, 12, 13, 13, 14, 14],
      `at ${pace}×`,
    );
  }
  for (const state of [
    waiting(),
    withRun(sent(), { current: null }),
    doing(STICKS, { completion: { minute: 3 } }),
    doing(STICKS, { death: { minute: 3, cause: "cold" } }),
  ])
    assert.notEqual(fileOf(sceneOf(state).character(0)), "mage-parts");
});

test("the character gathers only from the end of its walk", () => {
  // decision: D-364 "While the character gathers, with „Zbierz” or „Obchód”, it repeats the movement of the resource the target names, from the moment it stands at the prop to the end of the action"
  const scene = sceneOf(doing(EXPLORE)).read(1000, doing(STICKS));
  assert.equal(fileOf(scene.character(1639)), "mage-run");
  assert.equal(fileOf(scene.character(1640)), "mage-parts");
  assert.equal(torsoOf(scene.character(1640)), 14, "from its first image");
});

test("the gathering character faces its prop whatever way it walked", () => {
  // decision: D-364 "While the character gathers"
  const facing = (from, to) => {
    const scene = sceneOf(doing(from)).read(1000, doing(to));
    const { faces, layers } = scene.character(1700);
    return [scene.character(1100).faces, faces, layers[0].mirrored];
  };
  assert.deepEqual(facing(EXPLORE, STICKS), ["left", "right", false]);
  assert.deepEqual(facing(EXPLORE, MOSS), ["left", "left", true]);
  assert.deepEqual(facing(STICKS, BERRY), ["right", "right", false]);
  const placed = sceneOf(doing(MOSS)).character(0);
  assert.deepEqual([placed.faces, placed.layers[0].mirrored], ["left", true]);
});

// --- stops, the badge and reduced motion -----------------------------------------------------------

test("the dead character is grey, and at every other stop it keeps its colours", () => {
  // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
  const going = doing(STICKS);
  const greys = [
    going,
    { ...going, paused: true },
    { ...going, paused: true, discovery: completeRevelation() },
    withRun(going, { completion: { minute: 4 } }),
    withRun(going, { death: { minute: 4, cause: "cold" } }),
  ].map((state) => sceneOf(state).character(0).grey);
  assert.deepEqual(greys, [false, false, false, false, true]);
});

test("a stop on the way holds the walk and the frames where they are, and the walk goes on after it", () => {
  // decision: D-322 "While the player's pause holds a map run"
  const going = withFire(42, doing(EXPLORE));
  const scene = sceneOf(withFire(42)).read(1000, going);
  const before = scene.at(1320);
  assert.equal(before.moves, true);
  for (const stop of [
    { ...going, paused: true },
    { ...going, paused: true, discovery: completeRevelation() },
  ]) {
    const held = scene.read(1320, stop).at(1320);
    assert.deepEqual(held.things, before.things);
    assert.equal(held.moves, false);
  }
  assert.equal(scene.read(1320, going).character(1480).x, 216.75);
});

test("nothing moves after a death and after a completion", () => {
  for (const end of [
    { death: { minute: 4, cause: "cold" } },
    { completion: { minute: 4 } },
  ])
    assert.equal(sceneOf(doing(STICKS, end)).at(0).moves, false);
});

test("the badge stands over the middle of the character, above its head, and goes with it on a walk", () => {
  // decision: D-320 "Over the character's head stands a badge"
  const scene = walkingToEdge();
  const badges = [1000, 1320, 1640].map((ms) => scene.at(ms).elements.badge);
  assert.deepEqual(
    badges.map((badge) => badge.x),
    [74, 190.5, 307],
  );
  // 56 % of the frame's 64 pixels above the ground line 136.
  for (const badge of badges) assert.ok(Math.abs(badge.y - 100.16) < 1e-9);
});

test("the badge has no place while waiting, in combat, after a death and after a completion", () => {
  // decision: D-320 "While the character waits no icon, no words and no bar stand there"
  for (const state of [
    waiting(),
    withRun(sent(), { current: null }),
    doing(STICKS, { death: { minute: 4, cause: "cold" } }),
    doing(STICKS, { completion: { minute: 4 } }),
  ])
    assert.equal(sceneOf(state).at(0).elements.badge, null);
});

test("under reduced motion everything stands at its place at once on its first frame", () => {
  // decision: D-319 "At the start of a map run, after „Restart”, after a load and under the system's setting for reduced motion the mage stands at its place at once"
  const scene = sceneOf(withFire(42), { reducedMotion: true });
  const looks = withFire(42, doing(EXPLORE));
  const still = torsoOf(scene.read(1000, looks).character(1000));
  for (const ms of [1000, 1200, 1900]) {
    const shown = scene.at(ms);
    const figure = characterOf(shown);
    assert.deepEqual(
      [figure.x, fileOf(figure), torsoOf(figure)],
      [AT_EDGE, "mage-parts", still],
    );
    assert.deepEqual(image(fireOf(shown)), ["fire.png", 0]);
    assert.equal(shown.elements.badge.x, 307);
    assert.equal(shown.moves, false);
  }
  const bent = scene.read(2100, doing(STICKS)).character(2300);
  assert.deepEqual([bent.x, torsoOf(bent)], [AT_STICKS, 14]);
  scene.read(3000, doing(EXPLORE)).read(3010, doing(EAT));
  assert.equal(scene.character(3010).x, AT_EDGE, "not on the way");
});

// --- the time of the weather -----------------------------------------------------------------------

test("the time of the weather is the scene time, which its caller holds at a stop, and never the moment time", () => {
  const going = doing(STICKS);
  for (const [name, state] of Object.entries({
    going,
    pause: { ...going, paused: true },
    discovery: { ...going, paused: true, discovery: completeRevelation() },
    death: withRun(going, { death: { minute: 4, cause: "cold" } }),
    completion: withRun(going, { completion: { minute: 4 } }),
  })) {
    const scene = sceneOf(state);
    assert.deepEqual(
      [scene.at(0), scene.at(1000), scene.at(1000, 5000)].map(
        (shown) => shown.weatherTime,
      ),
      [0, 1000, 1000],
      name,
    );
  }
});

test("under reduced motion the weather stands at time 0", () => {
  // decision: D-317 "Weather is a state of the whole scene and brings no flash, so no lightning lights it, and under the setting for reduced motion the weather stands still as a picture."
  const scene = sceneOf(doing(STICKS), { reducedMotion: true });
  for (const ms of [0, 1000, 9000]) assert.equal(scene.at(ms).weatherTime, 0);
});

test("a game with no map run shows nothing", () => {
  assert.equal(sceneOf(newKnowingGame()).at(0), null);
});
