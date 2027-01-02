// What the scene's timeline shows where a fight ends and a reading has brought its turns (D-316): a
// creature that departed runs off or is blown off, a defeated one lies at a moment of the same minute, and
// without such a moment neither plays anything more. The wolf attacks at minute 2 and the fight ends at
// minute 7. The mage stands in the clearing, its frame at 144, and the wolf's frame of 64 starts at 203 on
// the line 136; where the mage stands at the right edge, at 275, the wolf stands on its left at 216.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ARCHETYPE_FIGURES } from "../../dist/browser/sim/data/figures.js";
import { MOVEMENTS } from "../../dist/browser/sim/data/movements.js";
import { sceneFigure } from "../../dist/browser/view/scene-thing.js";
import { dressOf } from "../../dist/browser/view/worn-layers.js";
import { completeRevelation } from "../sim/understanding-fixture.mjs";
import {
  characterOf,
  doing,
  fileOf,
  sceneOf,
  sent,
  withRun,
} from "./scene-timeline-fixture.mjs";

const EXPLORE = { kind: "explore" };
const GATHER = { kind: "gather", resource: "stick" };
const KICK = { kind: "kick" };
const GALE = { kind: "gale" };
const NONE = { kind: "noEncounter" };

const did = (action) => ({
  ruleId: 1,
  action,
  refill: false,
  damage: action === GALE ? 0 : 3,
  creatureHealth: 20,
  characterHealth: 50,
  broke: false,
});
const turnsOf = (...actions) => ({
  kind: "turns",
  result: {
    exchanges: actions.map((action) => ({
      announced: 0,
      defends: false,
      creatureAction: { kind: "strike", damage: 3, characterHealth: 50 },
      characterAction: did(action),
    })),
    outcome: "creatureDeparted",
  },
});
const TURNS = turnsOf(KICK, KICK, KICK);
const COMBAT = { creatureId: "wolf", attackMinute: 2, resolveMinute: 7 };
const ATTACKED = [{ kind: "attacked", minute: 2, creature: "wolf" }];

const acting = (action) => ({
  activity: { kind: "rule", ruleId: 1, action },
  startMinute: 7,
  endMinute: 20,
  stepTo: null,
});

/** The state before the attack: waiting in the clearing, or at the right edge where it explored. */
const before = (atEdge) =>
  atEdge
    ? withRun(doing(EXPLORE), { minute: 1 })
    : withRun(sent(), { minute: 1, current: null });

/** The state after the fight, the next action leading to the right edge. */
const after = (outcome, patch = {}) =>
  withRun(sent(), {
    minute: 7,
    current: acting(EXPLORE),
    activeCombat: null,
    lastCombat: { ...COMBAT, result: outcome ? { outcome } : null },
    ...patch,
  });

const discovery = (state, revealed = {}) => ({
  ...state,
  paused: true,
  discovery: completeRevelation(revealed),
});
const completion = (state) => withRun(state, { completion: { minute: 7 } });
const STOPS = { discovery, completion };

const events = (outcome, stop) => [
  ...(outcome ? [{ kind: "combatEnded", minute: 7, outcome }] : []),
  ...(stop === "discovery" ? [{ kind: "discovered" }] : []),
  ...(stop === "completion" ? [{ kind: "mapRunCompleted" }] : []),
];

/** A scene that has read at 1000 the attack with the turns given. */
function fought({ atEdge = false, turns = TURNS, pace = 1, ...options } = {}) {
  const scene = sceneOf(before(atEdge), { turns: NONE, ...options });
  const attack = withRun(before(atEdge), {
    minute: 2,
    current: null,
    activeCombat: COMBAT,
    lastCombat: { ...COMBAT, result: null },
  });
  return scene.tells(turns).read(1000, { ...attack, pace }, ATTACKED);
}

/** A scene that has read the attack and, at 6000, the end of the fight with the outcome given. */
function ended(outcome, { stop, patch, pace = 1, ...options } = {}) {
  const state = after(outcome, patch);
  const next = stop ? STOPS[stop](state) : state;
  return fought({ pace, ...options })
    .tells(NONE)
    .read(6000, { ...next, pace }, events(outcome, stop), 6000);
}

const wolfOf = (shown) =>
  shown.things.find((thing) => fileOf(thing).startsWith("wolf-"));
/** The wolf as its file, frame, left edge, line and whether its picture is turned over. */
const wolf = (shown) => {
  const thing = wolfOf(shown);
  return (
    thing && [fileOf(thing), thing.frame, thing.x, thing.y, thing.mirrored]
  );
};
const LYING = ["wolf-death.png", 3, 203, 136, false];

test("without a moment a defeated wolf is gone with the fight, its fall not played again", () => {
  // decision: D-316 "A defeated creature falls where it stood and is gone"
  const scene = ended("creatureDefeated");
  for (const ms of [6000, 6150, 6299])
    assert.equal(wolf(scene.at(ms)), undefined);
});

test("a wolf that departed runs off to the edge it came from in 300 ms at every pace", () => {
  // decision: D-317 "An effect of an ordinary event is a short sign of one event at the character or in a part of the scene — the flight of an icon, a cloud of dust, the run of a creature, the outcome of a combat — and lasts at most 300 ms"
  // decision: D-316 "A defeated creature falls where it stood and is gone, and where a discovery or a completion comes in that game minute it lies on the last image of the moment and is gone when the moment ends; a creature that departs runs off to the edge of the frame on the side it stands on"
  for (const pace of [1, 8]) {
    for (const [atEdge, start, half, mirrored] of [
      [false, 203, 269.5, true],
      [true, 216, 76, false],
    ]) {
      const scene = ended("creatureDeparted", { atEdge, pace });
      const at = (ms) => wolf(scene.at(ms))?.toSpliced(1, 1);
      assert.deepEqual(at(6000), ["wolf-run.png", start, 136, mirrored]);
      assert.deepEqual(at(6150), ["wolf-run.png", half, 136, mirrored]);
      assert.equal(at(6300), undefined);
    }
  }
});

test("a wolf that „Podmuch” drove away is blown off to its edge, thrown back and facing the mage", () => {
  // decision: D-316 "A defeated creature falls where it stood and is gone, and where a discovery or a completion comes in that game minute it lies on the last image of the moment and is gone when the moment ends; a creature that departs runs off to the edge of the frame on the side it stands on, or is blown off to it where a spell drove it away"
  const scene = ended("characterFled");
  // Thrown back 3 and 3 up, then, half the way to the edge at 336, 7 back and 6 up.
  assert.deepEqual(wolf(scene.at(6000)), [
    "wolf-death.png",
    0,
    206,
    133,
    false,
  ]);
  assert.deepEqual(wolf(scene.at(6150)), [
    "wolf-death.png",
    1,
    276.5,
    130,
    false,
  ]);
  assert.equal(wolf(scene.at(6300)), undefined);
  const left = ended("characterFled", { atEdge: true });
  assert.deepEqual(wolf(left.at(6000)), ["wolf-death.png", 0, 213, 133, true]);
});

test("under reduced motion a departing wolf stands still at its place for 300 ms", () => {
  // decision: D-317 "The scene follows the system's setting for reduced motion"
  for (const [outcome, sheet, frame, x, y] of [
    ["creatureDeparted", "wolf-run.png", 0, 203, 136],
    ["characterFled", "wolf-death.png", 1, 210, 130],
  ]) {
    const scene = ended(outcome, { reducedMotion: true });
    for (const ms of [6000, 6299])
      assert.deepEqual(wolf(scene.at(ms)).slice(0, 4), [sheet, frame, x, y]);
    assert.equal(wolf(scene.at(6300)), undefined);
  }
});

test("at a discovery or a completion of the same minute a defeated wolf lies at once, the mage where it fought", () => {
  // decision: D-316 "A defeated creature falls where it stood and is gone, and where a discovery or a completion comes in that game minute it lies on the last image of the moment and is gone when the moment ends"
  for (const stop of Object.keys(STOPS)) {
    for (const reducedMotion of [false, true]) {
      const scene = ended("creatureDefeated", { stop, reducedMotion });
      for (const moment of [6000, 9000]) {
        const shown = scene.at(6000, moment);
        assert.deepEqual(wolf(shown), LYING, `${stop} ${moment}`);
        // The next walk, to the right edge, is held at its start.
        assert.equal(characterOf(shown).x, 144, `${stop} ${reducedMotion}`);
      }
    }
  }
});

test("a defeated wolf is gone where the discovery ends with „Wznów”", () => {
  // decision: D-316 "A defeated creature falls where it stood and is gone, and where a discovery or a completion comes in that game minute it lies on the last image of the moment and is gone when the moment ends"
  const scene = ended("creatureDefeated", { stop: "discovery" });
  scene.read(7000, after("creatureDefeated"));
  assert.equal(wolf(scene.at(7000)), undefined);
});

test("a mage that fought at the right edge faces the lying wolf until „Wznów” and then the way it goes on", () => {
  // decision: D-316 "While a defeated creature lies on the last image of a moment, the character faces it, also where its next action would turn it the other way."
  // decision: D-720 "At an action done at the campfire the character faces the campfire, and at „Eksploruj”, „Wędruj”, „Idź” and „Idź — ognisko” it faces right once it stands at the right edge"
  for (const reducedMotion of [false, true]) {
    const scene = ended("creatureDefeated", {
      atEdge: true,
      stop: "discovery",
      reducedMotion,
    });
    // The wolf lies on the mage's left.
    assert.equal(characterOf(scene.at(6000, 9000)).faces, "left");
    scene.read(7000, after("creatureDefeated"));
    assert.equal(characterOf(scene.at(7000)).faces, "right");
  }
});

/** A scene that watched a fight caught at the prop of `resource` end in a discovery, `next` following. */
function endedAtProp(resource, next, reducedMotion) {
  const gathering = acting({ kind: "gather", resource });
  const start = withRun(doing(gathering.activity.action), { minute: 1 });
  const attack = withRun(start, {
    minute: 2,
    current: null,
    activeCombat: COMBAT,
    lastCombat: { ...COMBAT, result: null },
  });
  const end = discovery(after("creatureDefeated", { current: acting(next) }));
  const scene = sceneOf(start, { turns: NONE, reducedMotion })
    .tells(TURNS)
    .read(1000, attack, ATTACKED)
    .tells(NONE)
    .read(6000, end, events("creatureDefeated", "discovery"), 6000);
  return { scene, end };
}

/** The place of the character, the way it faces and the left edge of the lying wolf's frame. */
function facing(scene, ms) {
  const shown = scene.at(ms, 9000);
  const { x, faces } = characterOf(shown);
  return [x, faces, wolfOf(shown).x];
}

test("a wolf that lies turns the character ahead of the walk its next action would start", () => {
  // decision: D-316 "While a defeated creature lies on the last image of a moment, the character faces it, also where its next action would turn it the other way."
  for (const reducedMotion of [false, true]) {
    // Caught at the berry bush, the wolf lies on the left; „Eksploruj” leads to the right edge.
    const { scene } = endedAtProp("berry", EXPLORE, reducedMotion);
    assert.deepEqual(facing(scene, 6000), [224, "left", 165]);
  }
});

test("a wolf that lies turns the character ahead of the prop it goes on gathering at", () => {
  // decision: D-316 "While a defeated creature lies on the last image of a moment, the character faces it, also where its next action would turn it the other way."
  const places = {
    berry: [224, "left", 165],
    moss: [32, "right", 91],
    fiber: [14, "right", 73],
    herb: [187, "right", 246],
  };
  for (const [resource, expected] of Object.entries(places)) {
    for (const reducedMotion of [false, true]) {
      const gather = { kind: "gather", resource };
      const { scene, end } = endedAtProp(resource, gather, reducedMotion);
      assert.deepEqual(facing(scene, 6000), expected, resource);
      const loaded = sceneOf(end, { turns: NONE, reducedMotion });
      assert.deepEqual(facing(loaded, 0), expected, `${resource}, loaded`);
    }
  }
});

test("at the stop of a discovery the character by the lying wolf stands ready, whatever it does next", () => {
  // decision: D-316 "At a discovery it also stands ready beside that creature, as before a blow of a fight, in place of the movement of its next action, and takes that movement up at „Wznów”."
  const { standReady } = MOVEMENTS;
  const ready = (x, faces) =>
    sceneFigure(
      ARCHETYPE_FIGURES.elementalMage,
      standReady.images[standReady.still],
      {},
      {},
      { x, y: 136, faces },
      dressOf("elementalMage", null),
    ).layers;
  const berry = { kind: "gather", resource: "berry" };
  const moss = { kind: "gather", resource: "moss" };
  for (const reducedMotion of [false, true]) {
    for (const [resource, next, x, faces] of [
      ["berry", berry, 224, "left"],
      ["moss", moss, 32, "right"],
      ["berry", EXPLORE, 224, "left"],
    ]) {
      const { scene } = endedAtProp(resource, next, reducedMotion);
      for (const moment of [6000, 9000]) {
        const character = characterOf(scene.at(6000, moment));
        assert.deepEqual(character.layers, ready(x, faces), next.kind);
      }
      scene.read(7000, after("creatureDefeated", { current: acting(next) }));
      const going = characterOf(scene.at(7000));
      assert.notDeepEqual(going.layers, ready(going.x, going.faces));
    }
    const { end } = endedAtProp("berry", berry, reducedMotion);
    const loaded = sceneOf(end, { turns: NONE, reducedMotion });
    assert.deepEqual(characterOf(loaded.at(0)).layers, ready(224, "left"));
  }
});

test("a wolf that lies turns the character of a scene drawn first at the moment", () => {
  // decision: D-316 "While a defeated creature lies on the last image of a moment, the character faces it, also where its next action would turn it the other way."
  for (const reducedMotion of [false, true]) {
    const end = discovery(after("creatureDefeated"));
    const scene = sceneOf(end, { turns: NONE, reducedMotion });
    assert.deepEqual(facing(scene, 0), [275, "left", 216]);
  }
});

test("the wolf lies also where the fall had no time in the fight", () => {
  // decision: D-316 "The fall of a defeated creature ends before the effect of a discovery or of a completion begins, and where the fight left no time for the fall, the creature lies there at once."
  const scene = ended("creatureDefeated", {
    stop: "discovery",
    pace: 8,
    turns: turnsOf(KICK, KICK, KICK, KICK),
  });
  assert.deepEqual(wolf(scene.at(6000, 6000)), LYING);
});

test("at a moment a wolf that departed is absent, run off or blown off", () => {
  // decision: D-316 "A defeated creature falls where it stood and is gone, and where a discovery or a completion comes in that game minute it lies on the last image of the moment and is gone when the moment ends; a creature that departs runs off to the edge of the frame on the side it stands on, or is blown off to it where a spell drove it away, and stands on no such image"
  for (const stop of Object.keys(STOPS))
    for (const outcome of ["creatureDeparted", "characterFled"])
      assert.equal(
        wolf(ended(outcome, { stop }).at(6000, 6000)),
        undefined,
        `${stop} ${outcome}`,
      );
});

test("after a load at a moment a defeated wolf lies beside the mage as drawn, and a departed one is absent", () => {
  // The next action leads the mage to the right edge, 275, so the wolf lies on its left.
  const stopped = discovery(after("creatureDefeated"));
  const loaded = sceneOf(stopped, { turns: NONE });
  assert.deepEqual(wolf(loaded.at(0)), ["wolf-death.png", 3, 216, 136, true]);
  const done = completion(after("creatureDefeated", { current: null }));
  assert.deepEqual(wolf(sceneOf(done, { turns: NONE }).at(0)), LYING);
  const gone = discovery(after("creatureDeparted"));
  assert.equal(wolf(sceneOf(gone, { turns: NONE }).at(0)), undefined);
});

test("after a return to the screen at a moment a defeated wolf lies beside the mage as drawn", () => {
  const scene = ended("creatureDefeated", { stop: "discovery" });
  scene.cut().read(8000, discovery(after("creatureDefeated")));
  assert.deepEqual(wolf(scene.at(8000)), ["wolf-death.png", 3, 216, 136, true]);
});

test("a mage that goes on round a prop after the fight stands where it fought until „Wznów”", () => {
  for (const reducedMotion of [false, true]) {
    const scene = ended("creatureDefeated", {
      stop: "discovery",
      patch: { current: acting(GATHER) },
      reducedMotion,
    });
    const shown = scene.at(6000, 9000);
    assert.equal(characterOf(shown).x, 144, `${reducedMotion}`);
    assert.deepEqual(wolf(shown), LYING);
  }
});

test("an archetype met in the minute stands as beside a creature that attacks, and leaves from there", () => {
  // decision: D-316 "Where a creature attacks the character in the same game minute, the creature stands where it stands at every attack and the figure on the other side of the character"
  const revealed = { archetypes: ["craftsman"] };
  const stopped = discovery(after("creatureDefeated"), revealed);
  const scene = fought()
    .tells(NONE)
    .read(6000, stopped, events("creatureDefeated", "discovery"), 6000);
  const figureOf = (shown) =>
    shown.things.find((thing) => fileOf(thing).startsWith("craftsman-"));
  // On the mage's left, 116, and not on its right, 172, where the wolf lies.
  const figure = figureOf(scene.at(6000, 6000));
  assert.deepEqual([figure.x, figure.faces], [116, "right"]);
  assert.equal(characterOf(scene.at(6000, 6000)).faces, "right");
  scene.read(7000, after("creatureDefeated"));
  assert.equal(figureOf(scene.at(7000)).x, 116);
});

test("after the death in a fight, or a completion before the turns, the wolf stands beside the mage", () => {
  // decision: D-316 "A defeated creature falls where it stood and is gone, and where a discovery or a completion comes in that game minute it lies on the last image of the moment and is gone when the moment ends; a creature that departs runs off to the edge of the frame on the side it stands on, or is blown off to it where a spell drove it away, and stands on no such image; after a death of the character, or the solving of the map before the fight is resolved, the creature stays beside the character, standing still."
  const died = ended("characterDied", {
    patch: { current: null, death: { minute: 7, cause: "combat" } },
  });
  const solved = ended(null, {
    stop: "completion",
    patch: { current: null },
  });
  for (const scene of [died, solved]) {
    const shown = scene.at(6000, 9000);
    assert.deepEqual(wolf(shown), ["wolf-idle.png", 0, 203, 136, false]);
  }
});

test("the signs of the fight are gone with it", () => {
  const scene = ended("creatureDefeated", {
    stop: "discovery",
    turns: turnsOf(GALE, KICK, KICK),
  });
  assert.ok(
    scene.at(6000, 6000).things.every((thing) => thing.mark !== "sign"),
  );
});
