// The short effects of the scene one time after another in milliseconds: the flying icon and the dust of
// a gathering's end, the creature that attacks, which runs in and stands, and the figure of a met
// archetype. Every place, file and length is written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import { restart } from "../../dist/browser/sim/game.js";
import { completeRevelation } from "../sim/understanding-fixture.mjs";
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
const FIBER = { kind: "gather", resource: "fiber" };
const PATROL = { kind: "patrol", resource: "stick" };

const near = (actual, expected, message) =>
  assert.ok(
    Math.abs(actual - expected) < 0.05,
    `${message}: expected ${expected}, got ${actual}`,
  );

// --- the end of a gathering ------------------------------------------------------------------------

const carrying = (state, item, count) =>
  withRun(state, {
    character: {
      ...state.run.character,
      backpack: { ...state.run.character.backpack, [item]: count },
    },
  });

/** The events of the end of an activity, as a game minute returns them. */
const ended = (action, minute = 10) => ({
  kind: "activityFinished",
  minute,
  activity: { kind: "rule", ruleId: 1, action },
});

/** The state of a gathering of `action` with `count` pieces of its resource carried. */
const gathering = (action, count) =>
  carrying(doing(action), action.resource, count);

/**
 * A scene that has drawn a gathering of the action with `before` pieces carried, then reads at 1000 the
 * same map run with `after` pieces, the events given and the next action.
 */
const gathered = (
  action,
  {
    before,
    after,
    events = [ended(action)],
    next = action,
    reducedMotion = false,
  },
) =>
  sceneOf(gathering(action, before), { reducedMotion }).read(
    1000,
    carrying(doing(next), action.resource, after),
    events,
  );

const dustOf = (shown) =>
  shown.things.filter((thing) => fileOf(thing) === "dust.png");
const flightAt = (scene, ms) => scene.at(ms).elements.flight;

test("a gathering that puts a piece more in the backpack sends the resource's icon from its prop to the mage, in an arc", () => {
  // decision: D-365 "When a gathering ends with a piece more in the backpack"
  // decision: D-317 "An effect of an ordinary event is a short sign of one event"
  // The mage's frame at 42: the icon starts at the middle of the sticks, 91 and 125, lands on the
  // mage's body at 74 and 118, and rises 6 above the landing, the higher of the two, at the half.
  const scene = gathered(STICKS, { before: 0, after: 1 });
  const at = (ms) => flightAt(scene, ms);
  assert.equal(at(1000).look.icon, "stick");
  assert.equal(at(1000).opacity, 1);
  near(at(1000).x, 91, "starts at the sticks");
  near(at(1000).y, 125, "starts at the sticks");
  // Across it goes evenly; up and down eased, as „ease-out” and „ease-in” of CSS give at their halves.
  near(at(1075).x, 86.75, "across, a quarter");
  near(at(1075).y, 116.1, "eased out on the way up");
  near(at(1150).x, 82.5, "across, the half");
  near(at(1150).y, 112, "the peak");
  near(at(1225).x, 78.25, "across, three quarters");
  near(at(1225).y, 113.89, "eased in on the way down");
  assert.deepEqual(dustOf(scene.at(1100)), []);
});

test("an icon and a cloud of dust last 300 ms and are gone, though nothing was drawn in the meantime", () => {
  // decision: D-317 "An effect of an ordinary event is a short sign of one event"
  const hit = gathered(STICKS, { before: 0, after: 1 });
  assert.notEqual(flightAt(hit, 1299), null);
  assert.equal(flightAt(hit, 1300), null);
  assert.equal(flightAt(hit, 9000), null);
  const miss = gathered(STICKS, { before: 2, after: 2 });
  assert.equal(dustOf(miss.at(1299)).length, 1);
  assert.equal(dustOf(miss.at(1300)).length, 0);
});

test("a later reading of the same gathering does not start its effect over", () => {
  // decision: D-367 "Any other reading starts none"
  const scene = gathered(STICKS, { before: 0, after: 1 });
  scene.read(1150, gathering(STICKS, 1));
  near(flightAt(scene, 1150).x, 82.5, "half way, as at its start");
  assert.equal(flightAt(scene, 1300), null);
});

test("„Obchód” sends one icon for its whole result, and one that brought nothing shows no effect", () => {
  // decision: D-365 "When a gathering ends with a piece more in the backpack"
  // decision: D-365 "„Obchód” sends one icon for its whole result"
  const hit = gathered(PATROL, { before: 0, after: 7 });
  assert.equal(flightAt(hit, 1000).look.icon, "stick");
  assert.deepEqual(dustOf(hit.at(1000)), []);
  const none = gathered(PATROL, { before: 3, after: 3 });
  assert.equal(flightAt(none, 1000), null);
  assert.deepEqual(dustOf(none.at(1000)), []);
});

test("the fibre's icon flies from its prop, to the right, where the mage stands on that side of it", () => {
  // decision: D-365 "When a gathering ends with a piece more in the backpack"
  // The middle of the fibre is 26 and 114; the mage's frame at 14 puts its body at 46.
  const scene = gathered(FIBER, { before: 0, after: 1 });
  const at = flightAt(scene, 1000);
  assert.deepEqual([at.look.icon, at.x, at.y], ["fiber", 26, 114]);
  assert.equal(flightAt(scene, 1150).x, 36, "half way to the mage");
});

test("„Zbierz” that ends with no new piece puts a cloud of dust at the prop, its frames run once", () => {
  // decision: D-366 "When „Zbierz” or „Odłup” ends with no piece more in the backpack"
  // Its 16 × 16 frame is centred on the sticks, at 91, its bottom 2 under the line 132.
  const scene = gathered(STICKS, { before: 2, after: 2 });
  const [dust] = dustOf(scene.at(1000));
  assert.deepEqual([dust.x, dust.y, dust.mirrored], [83, 134, false]);
  assert.equal(flightAt(scene, 1000), null);
  assert.deepEqual(
    [1000, 1042, 1043, 1150, 1299].map((ms) => dustOf(scene.at(ms))[0].frame),
    [0, 0, 1, 3, 6],
  );
});

test("a missed „Zbierz” of the fibre puts the cloud at the fibre", () => {
  // decision: D-366 "When „Zbierz” or „Odłup” ends with no piece more in the backpack"
  const scene = gathered(FIBER, { before: 0, after: 0 });
  const [dust] = dustOf(scene.at(1000));
  assert.deepEqual([dust.x, dust.y], [18, 128]);
});

test("no effect without exactly one end of a gathering in a reading that has a previous reading", () => {
  // decision: D-367 "The scene shows an effect of the end of a gathering"
  // decision: D-367 "Any other reading starts none"
  // decision: D-317 "An effect of an ordinary event is a short sign of one event"
  const readings = {
    "no end of a gathering": [],
    "the end of another action": [ended(EAT)],
    "two ends, both overdue": [ended(STICKS, 8), ended(STICKS, 10)],
    "a map run started": [{ kind: "mapRunStarted", seed: 1 }, ended(STICKS)],
  };
  for (const [name, events] of Object.entries(readings)) {
    const scene = gathered(STICKS, { before: 0, after: 1, events });
    assert.equal(flightAt(scene, 1000), null, name);
    assert.deepEqual(dustOf(scene.at(1000)), [], name);
  }
  const first = sceneOf(gathering(STICKS, 1), { events: [ended(STICKS)] });
  assert.equal(flightAt(first, 0), null, "the first draw");
});

test("an effect whose turn comes at a stop is dropped, and one running stands still with the scene", () => {
  // decision: D-367 "Any other reading starts none"
  // decision: D-317 "An effect of an ordinary event is a short sign of one event"
  // decision: D-322 "While the player's pause holds a map run"
  const stopped = sceneOf(gathering(STICKS, 0)).read(
    1000,
    {
      ...gathering(STICKS, 1),
      paused: true,
      discovery: completeRevelation(),
    },
    [ended(STICKS)],
  );
  assert.equal(flightAt(stopped, 1000), null, "dropped at a discovery");

  // The scene time does not pass at a stop, so an instant at a stop is the one it stopped at.
  const scene = gathered(STICKS, { before: 0, after: 1 });
  const held = flightAt(scene, 1150);
  scene.read(1150, { ...gathering(STICKS, 1), paused: true });
  assert.deepEqual(flightAt(scene, 1150), held);
});

test("a new effect takes the place of the one still running", () => {
  // decision: D-367 "Any other reading starts none"
  const scene = gathered(STICKS, { before: 0, after: 1 });
  scene.read(1100, gathering(STICKS, 1), [ended(STICKS, 20)]);
  assert.equal(flightAt(scene, 1100), null);
  assert.equal(dustOf(scene.at(1100)).length, 1);
  assert.equal(dustOf(scene.at(1399)).length, 1);
});

test("a map run started drops an effect still standing", () => {
  // decision: D-367 "Any other reading starts none"
  const scene = gathered(STICKS, { before: 0, after: 1 });
  const { events } = restart(doing(STICKS));
  scene.read(1100, gathering(STICKS, 0), events);
  assert.equal(flightAt(scene, 1100), null);
});

test("an effect stands at the mage that gathered, though the next action walks elsewhere", () => {
  // decision: D-367 "The scene shows an effect of the end of a gathering"
  // decision: D-365 "When a gathering ends with a piece more in the backpack"
  // decision: D-366 "When „Zbierz” or „Odłup” ends with no piece more in the backpack"
  const next = (action, before, after, goal = EXPLORE) =>
    gathered(action, { before, after, next: goal });
  // The mage's frame at 42, 224 and 14: the icon starts 0.999 of the way from the mage it lands at.
  near(flightAt(next(STICKS, 0, 1), 1299.9).x, 74, "lands at the sticks' mage");
  near(
    flightAt(next(BERRY, 0, 1, STICKS), 1299.9).x,
    256,
    "lands at the bush's mage",
  );
  const fibre = next(FIBER, 0, 1);
  near(flightAt(fibre, 1000).x, 26, "starts at the fibre");
  near(flightAt(fibre, 1299.9).x, 46, "lands at the fibre's mage");
  assert.equal(dustOf(next(FIBER, 0, 0).at(1000))[0].x, 18);
  assert.equal(dustOf(next(STICKS, 1, 1).at(1000))[0].x, 83);
});

test("under reduced motion the icon stands where it lands and the dust on its first frame, for 300 ms", () => {
  // decision: D-317 "The scene follows the system's setting for reduced motion"
  const hit = gathered(STICKS, { before: 0, after: 1, reducedMotion: true });
  for (const ms of [1000, 1299]) {
    const { x, y } = flightAt(hit, ms);
    assert.deepEqual([x, y], [74, 118]);
  }
  assert.equal(flightAt(hit, 1300), null);
  const miss = gathered(STICKS, { before: 2, after: 2, reducedMotion: true });
  for (const ms of [1000, 1299]) assert.equal(dustOf(miss.at(ms))[0].frame, 0);
  assert.equal(dustOf(miss.at(1300)).length, 0);
});

// --- the creature that attacks ---------------------------------------------------------------------

const ATTACK = { kind: "attacked", minute: 181, creature: "wolf" };
const OVER = (outcome) => ({ kind: "combatEnded", minute: 186, outcome });
const DIED = { kind: "characterDied", minute: 4, cause: "cold" };
const SOLVED = { kind: "mapRunCompleted", minute: 4 };
const COMBAT = { creatureId: "wolf", attackMinute: 181, resolveMinute: 186 };
/** A fight in which no blow falls, so both sides only threaten. */
const TOLD = { kind: "mapSolvedFirst" };

/** The sent state in the minutes of a combat with the creature given. */
const inCombat = (patch = {}, creatureId = "wolf") => {
  const combat = { ...COMBAT, creatureId };
  return withRun(sent(), {
    current: null,
    minute: 181,
    activeCombat: combat,
    lastCombat: { ...combat, result: null },
    ...patch,
  });
};

/** The state after the combat, with the outcome given. */
const afterCombat = (outcome, patch = {}) =>
  withRun(sent(), {
    current: null,
    minute: 186,
    activeCombat: null,
    lastCombat: { ...COMBAT, result: { outcome } },
    ...patch,
  });

const CREATURE = /^(wolf|bear)-/;
const creatureOf = (shown) =>
  shown.things.find((thing) => CREATURE.test(fileOf(thing)));
const stance = (thing) => [thing.x, thing.y, thing.faces, thing.mirrored];

/** A scene that drew `from` and reads at 1000 the attack of the creature given, its turns told. */
const attacked = (creatureId = "wolf", options = {}, from = waiting()) =>
  sceneOf(from, { turns: TOLD, ...options }).read(
    1000,
    inCombat({}, creatureId),
    [ATTACK],
  );

test("in the minutes of a combat the wolf stands on the mage's right, facing it", () => {
  // decision: D-148 "An attacking creature appears in the encounter's text and in the scene"
  // decision: D-316 "What attacks the character stands on the right of the character, facing it, or on its left where its frame does not fit inside the scene on the right"
  // The mage in the clearing, 144; the data's envelope of its figure ends at 189, so the wolf's frame of
  // 64 starts at 203 on the line 136.
  const shown = sceneOf(inCombat(), { turns: TOLD }).at(0);
  assert.deepEqual(stance(creatureOf(shown)), [203, 136, "left", false]);
  assert.equal(shown.character.faces, "right");
});

test("the bear's frame is lowered by its rows below the ground line", () => {
  const scene = sceneOf(inCombat({}, "bear"), { turns: TOLD });
  const bear = creatureOf(scene.at(0));
  assert.deepEqual([bear.x, bear.y], [203, 140]);
});

test("where the mage stands at the right edge the wolf stands on its left, mirrored, and the mage turns toward it", () => {
  // decision: D-316 "What attacks the character stands on the right of the character, facing it, or on its left where its frame does not fit inside the scene on the right"
  const scene = attacked("wolf", {}, doing(EXPLORE));
  const shown = scene.at(1300);
  assert.deepEqual(stance(creatureOf(shown)), [216, 136, "right", true]);
  assert.equal(shown.character.faces, "left");
  // It runs in from the edge on its side, facing the way it runs.
  const running = creatureOf(scene.at(1150));
  assert.deepEqual([running.x, running.mirrored], [76, true]);
});

test("the wolf runs in from the right edge in 300 ms at the reading of its attack, and a later reading keeps the run", () => {
  // decision: D-316 "What attacks the character stands on the right of the character, facing it, or on its left where its frame does not fit inside the scene on the right, and it runs in from the edge of the frame on the side it stands on, the character turning toward it."
  // decision: D-317 "An effect of an ordinary event is a short sign of one event"
  const scene = attacked();
  const at = (ms) => {
    const wolf = creatureOf(scene.at(ms));
    return [fileOf(wolf), wolf.x];
  };
  assert.deepEqual(at(1000), ["wolf-run.png", 336]);
  assert.deepEqual(at(1150), ["wolf-run.png", 269.5]);
  scene.read(1150, inCombat({ minute: 182 }));
  assert.deepEqual(at(1150), ["wolf-run.png", 269.5], "kept");
  assert.equal(at(1299)[0], "wolf-run.png");
  assert.equal(at(1300)[1], 203);
  assert.notEqual(at(1300)[0], "wolf-run.png");
});

test("at any other reading than the one of its attack the wolf stands at once", () => {
  // decision: D-316 "The scene draws the character, its campfire"
  const loaded = sceneOf(inCombat(), { events: [ATTACK], turns: TOLD });
  const later = sceneOf(waiting(), { turns: { kind: "noEncounter" } })
    .tells(TOLD)
    .read(1000, inCombat(), []);
  for (const [scene, ms] of [
    [loaded, 0],
    [later, 1000],
  ])
    assert.equal(creatureOf(scene.at(ms)).x, 203);
});

test("a pause within the 300 ms of the wolf's run in holds it on its way, and it goes on after it", () => {
  // decision: D-316 "What attacks the character stands on the right of the character, facing it, or on its left where its frame does not fit inside the scene on the right, and it runs in from the edge of the frame on the side it stands on, the character turning toward it."
  // decision: D-322 "While the player's pause holds a map run"
  const scene = attacked();
  scene.read(1150, { ...inCombat(), paused: true });
  assert.equal(creatureOf(scene.at(1150)).x, 269.5);
  scene.read(1150, inCombat());
  assert.equal(creatureOf(scene.at(1200)).x, 336 - 133 * (2 / 3));
  assert.equal(creatureOf(scene.at(1300)).x, 203);
});

test("at the stop at a discovery the wolf stands beside the mage with no run in", () => {
  // decision: D-322 "At the stop at a discovery that the first attack makes"
  const stopped = {
    ...inCombat(),
    paused: true,
    discovery: completeRevelation({ creatures: ["wolf"] }),
  };
  const scene = sceneOf(doing(EXPLORE), { turns: TOLD }).read(1000, stopped, [
    ATTACK,
  ]);
  const wolf = creatureOf(scene.at(1000));
  assert.notEqual(fileOf(wolf), "wolf-run.png");
  assert.equal(wolf.x, 216);
});

test("the wolf stands still in its idle frame beside the mage that died in the fight and after a map run solved in the combat", () => {
  // decision: D-316 "A defeated creature falls where it stood and is gone"
  for (const state of [
    afterCombat("characterDied", { death: { minute: 186, cause: "combat" } }),
    inCombat({ activeCombat: null, completion: { minute: 183 } }),
  ]) {
    const scene = sceneOf(state);
    for (const ms of [0, 500])
      assert.deepEqual(image(creatureOf(scene.at(ms))), ["wolf-idle.png", 0]);
  }
});

test("a death or a completion in the 300 ms of the run in leaves the wolf standing beside the mage, not held on its way", () => {
  // decision: D-316 "What attacks the character stands on the right of the character, facing it, or on its left where its frame does not fit inside the scene on the right, and it runs in from the edge of the frame on the side it stands on, the character turning toward it."
  for (const patch of [
    { death: { minute: 182, cause: "combat" } },
    { completion: { minute: 182 } },
  ]) {
    const scene = attacked().read(
      1150,
      inCombat({ activeCombat: null, ...patch }),
    );
    const wolf = creatureOf(scene.at(1150));
    assert.deepEqual([fileOf(wolf), wolf.x], ["wolf-idle.png", 203]);
  }
});

test("the mage's death, several ends in one reading and a stop show no effect of a combat", () => {
  // decision: D-317 "An effect of an ordinary event is a short sign of one event"
  const over = (outcome, events, patch) =>
    sceneOf(inCombat(), { turns: TOLD }).read(
      1000,
      afterCombat(outcome, patch),
      events,
    );
  const died = over("characterDied", [OVER("characterDied"), DIED], {
    death: { minute: 186, cause: "combat" },
  });
  assert.equal(fileOf(creatureOf(died.at(1000))), "wolf-idle.png");
  const overdue = over("creatureDeparted", [ATTACK, OVER("creatureDeparted")]);
  assert.equal(creatureOf(overdue.at(1000)), undefined);
  const solved = over("creatureDeparted", [OVER("creatureDeparted"), SOLVED], {
    completion: { minute: 186 },
  });
  assert.equal(creatureOf(solved.at(1000)), undefined);
});

test("the mage keeps the way it turned after the fight, and stands above the wolf", () => {
  // decision: D-316 "What attacks the character stands on the right of the character, facing it, or on its left where its frame does not fit inside the scene on the right"
  const scene = attacked("wolf", {}, doing(EXPLORE));
  scene.read(2000, afterCombat("creatureDefeated"), [OVER("creatureDefeated")]);
  assert.equal(characterOf(scene.at(2000)).faces, "left", "kept");
  scene.read(3000, inCombat(), [ATTACK]);
  const shown = scene.at(3500);
  // The signs of the announced blow and of the defence stand between the two (D-1243).
  assert.ok(creatureOf(shown), "the wolf");
  assert.equal(shown.things.at(-1), shown.character);
});

test("a reading that carries the attack together with the end of a gathering shows the flight or the dust and the wolf's run in", () => {
  // decision: D-367 "Any other reading starts none"
  for (const [name, before, after] of [
    ["a hit", 0, 1],
    ["a miss", 2, 2],
  ]) {
    const scene = sceneOf(gathering(STICKS, before), { turns: TOLD }).read(
      1000,
      carrying(inCombat(), "stick", after),
      [ended(STICKS), ATTACK],
    );
    const shown = scene.at(1150);
    assert.equal(fileOf(creatureOf(shown)), "wolf-run.png", name);
    assert.equal(shown.elements.flight !== null, after > before, name);
    assert.equal(dustOf(shown).length, after > before ? 0 : 1, name);
  }
});

// --- the order of the things -----------------------------------------------------------------------

test("the things are ordered from the props up: fire, creature, met figure, the character, and the dust in front of it", () => {
  // decision: D-316 "The scene shows the prop of a resource only while the character's tile is revealed and holds at least one piece of it"
  const stock = { stick: 1, berry: 1, moss: 1, fiber: 1 };
  const fight = onTile(
    withRun(carrying(inCombat(), "stick", 2), {
      campfires: [{ at: sent().run.character.at, minutesLeft: 42 }],
    }),
    stock,
  );
  const stop = {
    ...fight,
    paused: true,
    discovery: completeRevelation({ archetypes: ["craftsman"] }),
  };
  const before = onTile(gathering(STICKS, 2), stock);
  const scene = sceneOf(before, { turns: TOLD }).read(1000, fight, [
    ended(STICKS),
    ATTACK,
  ]);
  scene.read(1300, stop);
  assert.deepEqual(scene.at(1100).things.map(fileOf), [
    "sticks.png",
    "berry-bush.png",
    "moss.png",
    "dry-grass.png",
    "fire.png",
    "wolf-run.png",
    "craftsman-idle",
    "mage-idle",
    "dust.png",
  ]);
});

// --- the met archetype -----------------------------------------------------------------------------

/** The stop at the meeting of the craftsman, the next action already begun. */
const meeting = () => ({
  ...doing(EXPLORE),
  paused: true,
  discovery: completeRevelation({ archetypes: ["craftsman"] }),
});
const resumed = () => ({ ...meeting(), paused: false, discovery: null });
const craftsmanOf = (shown) =>
  shown.things.find((thing) => fileOf(thing).startsWith("craftsman"));
/** Whether the layers of a figure are turned over; of a figure it is all of them or none. */
const mirroredOf = (figure) => {
  const turned = new Set(figure.layers.map((layer) => layer.mirrored));
  assert.equal(turned.size, 1);
  return turned.has(true);
};
// The craftsman is a figure too, so the character is told apart by its own layers.
const mageOf = (shown) =>
  shown.things.find((thing) => fileOf(thing).startsWith("mage-"));

/** A scene that drew the mage at the sticks and then the stop of the meeting. */
const metAtSticks = (options) =>
  sceneOf(doing(STICKS), options).read(1000, meeting());

test("the met craftsman stands on its first frame beside the held mage, and the two face each other", () => {
  // decision: D-316 "The figure of an archetype the player meets (D-541) stands at the stop of that discovery beside the place where the scene draws the character"
  const shown = metAtSticks().at(1000);
  const figure = craftsmanOf(shown);
  assert.deepEqual(
    [...image(figure), figure.x, figure.y, figure.faces, mirroredOf(figure)],
    ["craftsman-idle", 0, 70, 136, "left", true],
  );
  assert.equal(image(craftsmanOf(metAtSticks().at(1500)))[1], 0);
  assert.equal(mageOf(shown).faces, "right");
  assert.ok(shown.things.indexOf(figure) < shown.things.indexOf(mageOf(shown)));
});

test("after „Wznów” the craftsman runs off to the right edge in its frames of running, and is gone after 300 ms", () => {
  // decision: D-316 "The figure of an archetype the player meets (D-541) stands at the stop of that discovery beside the place where the scene draws the character"
  const scene = metAtSticks().read(1000, resumed());
  const at = (ms) => {
    const figure = craftsmanOf(scene.at(ms));
    return [...image(figure), figure.x, mirroredOf(figure)];
  };
  assert.deepEqual(at(1000), ["craftsman-run", 0, 70, false]);
  assert.deepEqual(at(1150), ["craftsman-run", 3, 203, false]);
  assert.equal(craftsmanOf(scene.at(1300)), undefined);
});

test("under reduced motion the craftsman stands and leaves beside the place of the next action", () => {
  // decision: D-319 "At the start of a map run, after „Restart”, after a load and under the system's setting for reduced motion the mage stands at its place at once"
  const scene = metAtSticks({ reducedMotion: true });
  const shown = scene.at(1000);
  assert.equal(mageOf(shown).x, 275);
  // It does not fit on the mage's right there and stands on its left.
  const figure = craftsmanOf(shown);
  assert.deepEqual([figure.x, figure.faces], [247, "right"]);
  assert.equal(mageOf(shown).faces, "left");
  scene.read(1000, resumed());
  for (const ms of [1000, 1299]) {
    const out = craftsmanOf(scene.at(ms));
    assert.deepEqual([...image(out), out.x], ["craftsman-run", 0, 247]);
  }
  assert.equal(craftsmanOf(scene.at(1300)), undefined);
});
