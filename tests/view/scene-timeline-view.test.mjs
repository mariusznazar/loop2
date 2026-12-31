// Which rectangle of the scene the timeline shows through a fight and at the stops after it, and what
// the icon of a gathering and the badge do by it (D-835, D-320, D-322). The wolf attacks at minute 2;
// the mage stands in the clearing, the middle of the 14-pixel gap between the two at 196, so the closer
// view starts 131.25 to its left. A move of the view takes 400 ms, eased 3s² − 2s³: half the way at 200.
import assert from "node:assert/strict";
import { test } from "node:test";
import { completeRevelation } from "../sim/understanding-fixture.mjs";
import { doing, sceneOf, sent, withRun } from "./scene-timeline-fixture.mjs";

const EXPLORE = { kind: "explore" };
const STICKS = { kind: "gather", resource: "stick" };
const KICK = { kind: "kick" };

const USUAL = { x: 0, y: 0, width: 336, height: 152 };
const CLOSE = { x: 64.75, y: 33.25, width: 262.5, height: 118.75 };
const HALF = { x: 32.375, y: 16.625, width: 299.25, height: 135.375 };

const near = (actual, expected, message) =>
  assert.ok(
    Math.abs(actual - expected) < 0.001,
    `${message}: expected ${expected}, got ${actual}`,
  );

const exchange = {
  announced: 0,
  defends: false,
  creatureAction: { kind: "strike", damage: 3, characterHealth: 50 },
  characterAction: {
    ruleId: 1,
    action: KICK,
    refill: false,
    damage: 3,
    creatureHealth: 20,
    characterHealth: 50,
    broke: false,
  },
};
const TURNS = {
  kind: "turns",
  result: {
    exchanges: [exchange, exchange],
    outcome: "creatureDeparted",
  },
};
const COMBAT = { creatureId: "wolf", attackMinute: 2, resolveMinute: 7 };

const fighting = (patch = {}, from = sent()) =>
  withRun(from, {
    minute: 2,
    current: null,
    activeCombat: COMBAT,
    lastCombat: { ...COMBAT, result: null },
    ...patch,
  });
/** The state after the fight, the mage gone on to explore. */
const fought = () =>
  fighting({
    minute: 7,
    activeCombat: null,
    lastCombat: { ...COMBAT, result: TURNS.result },
    current: {
      activity: { kind: "rule", ruleId: 1, action: EXPLORE },
      startMinute: 7,
      endMinute: 20,
      stepTo: null,
    },
  });
const ATTACKED = { kind: "attacked", minute: 2, creature: "wolf" };

const before = () => withRun(sent(), { minute: 1, current: null });

/** A scene that reads the wolf's attack at 1000 of scene time. */
const attacked = ({ pace = 1, ...options } = {}) =>
  sceneOf(before(), { turns: { kind: "noEncounter" }, ...options })
    .tells(TURNS)
    .read(1000, { ...fighting(), pace }, [ATTACKED]);

/** A discovery of conditions alone, which puts no plaque into the scene. */
const FOUND = completeRevelation({ conditions: ["always"] });
const found = (state) => ({ ...state, paused: true, discovery: FOUND });
const DISCOVERED = [{ kind: "discovered", minute: 7, ...FOUND }];

/** The fight over at the discovery read at 3000 of scene time and 10000 of moment time. */
const stopped = (options) =>
  attacked(options).read(3000, found(fought()), DISCOVERED, 10000);

test("the camera comes closer and goes back in 400 ms of real time at every pace", () => {
  // decision: D-349 "It comes closer and goes back smoothly, in the same time of the clock at every pace."
  for (const pace of [1, 16]) {
    const scene = attacked({ pace });
    assert.deepEqual(scene.at(1000).view, USUAL, `${pace}×`);
    assert.deepEqual(scene.at(1200).view, HALF, `${pace}×`);
    assert.deepEqual(scene.at(1400).view, CLOSE, `${pace}×`);
    scene.read(6000, { ...fought(), pace });
    assert.deepEqual(scene.at(6000).view, CLOSE, `${pace}×`);
    assert.deepEqual(scene.at(6200).view, HALF, `${pace}×`);
    assert.deepEqual(scene.at(6400).view, USUAL, `${pace}×`);
  }
});

test("a fight that ends on the way turns the camera back from where it is", () => {
  const scene = attacked().read(1200, fought());
  assert.deepEqual(scene.at(1200).view, HALF);
  // Half of the way back from half of the way there.
  assert.deepEqual(scene.at(1400).view, {
    x: 16.1875,
    y: 8.3125,
    width: 317.625,
    height: 143.6875,
  });
  assert.deepEqual(scene.at(1600).view, USUAL);
});

test("no badge stands until the camera is back", () => {
  // decision: D-320 "While the camera of the scene goes back from a fight (D-349) no badge stands over the head, and it appears where the camera has come back."
  const scene = attacked().read(6000, fought());
  for (const ms of [6000, 6200, 6399])
    assert.equal(scene.at(ms).elements.badge, null, `at ${ms}`);
  const shown = scene.at(6400);
  assert.equal(shown.elements.badge.x, shown.character.x + 32);
});

test("at a discovery with no plaque the camera goes back on the time of the moment", () => {
  // decision: D-322 "Where one of these moments finds the camera still closer from a fight, the one it ends included, the camera goes back to its usual distance (D-349) together with the effect, and the last image stands at that distance."
  const scene = stopped();
  const at = (ms) => scene.at(3000, 10000 + ms);
  assert.deepEqual(at(0).view, CLOSE);
  assert.deepEqual(at(200).view, HALF);
  assert.deepEqual(at(200).elements.plaques, []);
  for (const ms of [0, 399]) {
    assert.equal(at(ms).momentEnds, 10400, `at ${ms}`);
    assert.equal(at(ms).moves, true, `at ${ms}`);
    assert.equal(at(ms).elements.badge, null, `at ${ms}`);
  }
  const last = at(400);
  assert.deepEqual(last.view, USUAL);
  assert.deepEqual([last.momentEnds, last.moves], [null, false]);
  assert.notEqual(last.elements.badge, null);
});

test("a discovery with no fight before it ends at once", () => {
  const scene = sceneOf(doing(EXPLORE), { turns: { kind: "noEncounter" } });
  scene.read(1000, found(doing(EXPLORE)), DISCOVERED, 500);
  const shown = scene.at(1000, 500);
  assert.deepEqual([shown.momentEnds, shown.view], [null, USUAL]);
});

test("a stop that comes once the camera is back ends at once", () => {
  const scene = attacked().read(3000, fought());
  scene.read(6000, found(fought()), DISCOVERED, 10000);
  const shown = scene.at(6000, 10000);
  assert.deepEqual([shown.momentEnds, shown.view], [null, USUAL]);
});

test("„Wznów” in the return lets the camera go on from where it is", () => {
  const scene = stopped().read(3000, fought(), [], 10200);
  assert.deepEqual(scene.at(3000, 10200).view, HALF);
  // 100 ms more of the return, on the scene time: 0.84375 of the way.
  near(scene.at(3100, 10300).view.width, 324.515625, "three quarters back");
  assert.deepEqual(scene.at(3200, 10400).view, USUAL);
});

test("„Wznów” into a fight under way turns the camera round where it is", () => {
  const scene = attacked()
    .read(3000, found(fighting({ minute: 4 })), DISCOVERED, 10000)
    .read(3000, fighting({ minute: 4 }), [], 10200);
  assert.deepEqual(scene.at(3000, 10200).view, HALF);
  assert.equal(scene.at(3200, 10400).view.width, 280.875);
  assert.deepEqual(scene.at(3400, 10600).view, CLOSE);
});

test("a stop drawn again on its last image has the usual view", () => {
  // The state of a stop whose events do not carry it, so no effect plays.
  const scene = attacked().read(3000, found(fought()), [], 10000);
  assert.deepEqual(scene.at(3000, 10000).view, USUAL);
});

test("the icon of a gathering flies between its places as the view shows them", () => {
  // decision: D-835 "The icon that flies to the character after a gathering (D-365) keeps its size and flies between the places where the prop and the character are seen"
  // The mage stands at the sticks, its frame at 42, so the closer view starts at the left edge. The
  // icon goes from the sticks, 91 and 125, to the mage's body, 74 and 118.
  const gathering = (count) => {
    const state = doing(STICKS);
    const { character } = state.run;
    const backpack = { ...character.backpack, stick: count };
    return withRun(state, { character: { ...character, backpack } });
  };
  const scene = sceneOf(gathering(0), { turns: { kind: "noEncounter" } });
  scene.tells(TURNS).read(1000, fighting({}, gathering(1)), [
    {
      kind: "activityFinished",
      minute: 2,
      activity: { kind: "rule", ruleId: 1, action: STICKS },
    },
    ATTACKED,
  ]);
  const flight = (ms) => scene.at(ms).elements.flight;
  near(flight(1000).x, 91, "the sticks in the usual view");
  near(flight(1000).y, 125, "the sticks in the usual view");
  // Two thirds across at 1200, the view half way: all is 336 / 299.25 as large, from 16.625 down.
  near(flight(1200).x, (91 - (17 * 2) / 3) * (336 / 299.25), "seen at 1200");
  // The end of the flight, 300 ms in, the view 0.84375 of the way to 262.5 wide.
  near(flight(1299.999).x, 74 * (336 / 273.984375), "lands at the mage");
});

test("under reduced motion the view is the usual one throughout", () => {
  // decision: D-349 "The frost and the badge over the head do not move with the camera, and under the system's setting for reduced motion the camera stays where it is."
  const scene = attacked({ reducedMotion: true });
  for (const ms of [1200, 1400, 2000])
    assert.deepEqual(scene.at(ms).view, USUAL, `at ${ms}`);
  scene.read(3000, found(fought()), DISCOVERED, 10000);
  const shown = scene.at(3000, 10000);
  assert.deepEqual([shown.view, shown.momentEnds], [USUAL, null]);
  assert.notEqual(shown.elements.badge, null);
});
