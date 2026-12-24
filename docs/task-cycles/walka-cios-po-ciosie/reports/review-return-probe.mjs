import { SCENE_PROPS } from "../../../../dist/browser/sim/data/scene.js";
// What the scene's timeline shows where a fight ends and a reading has brought its turns (D-316): a
// creature that departed runs off or is blown off, a defeated one lies at a moment of the same minute, and
// without such a moment neither plays anything more. The wolf attacks at minute 2 and the fight ends at
// minute 7. The mage stands in the clearing, its frame at 144, and the wolf's frame of 64 starts at 203 on
// the line 136; where the mage stands at the right edge, at 275, the wolf stands on its left at 216.
import assert from "node:assert/strict";
import { test } from "node:test";
import { completeRevelation } from "../../../../tests/sim/understanding-fixture.mjs";
import {
  characterOf,
  doing,
  fileOf,
  sceneOf,
  sent,
  withRun,
} from "../../../../tests/view/scene-timeline-fixture.mjs";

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
      creatureAction: { kind: "strike", damage: 3, characterHealth: 50 },
      characterAction: did(action),
    })),
    characterFirst: false,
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
const show = (label, shown) => {
  const w = wolfOf(shown), m = characterOf(shown);
  const side = w.x + 32 > m.x + 24 ? "right" : "left";
  console.log(label, "| mage x", m.x, "faces", m.faces, "| wolf x", w.x, "on its", side, "|", side === m.faces ? "faces it" : "TURNS ITS BACK");
};
for (const reducedMotion of [false, true]) {
  console.log("reducedMotion", reducedMotion);
  show("control: watched at edge, next explore", ended("creatureDefeated", { atEdge: true, stop: "discovery", reducedMotion }).at(6000, 9000));
  show("load, next explore", sceneOf(discovery(after("creatureDefeated")), { turns: NONE, reducedMotion }).at(0, 9000));
  const back = ended("creatureDefeated", { atEdge: true, stop: "discovery", reducedMotion });
  back.cut().read(8000, discovery(after("creatureDefeated")));
  show("return to screen, fought at edge, next explore", back.at(8000, 9000));
  for (const resource of Object.keys(SCENE_PROPS)) {
    const G = { kind: "gather", resource };
    const start = withRun(doing(G), { minute: 1 });
    for (const [name, action] of [ ["gather", G], ["explore", EXPLORE] ]) {
      const scene = sceneOf(start, { turns: NONE, reducedMotion });
      const attack = withRun(start, { minute: 2, current: null, activeCombat: COMBAT, lastCombat: { ...COMBAT, result: null } });
      scene.tells(TURNS).read(1000, attack, ATTACKED);
      const end = discovery(after("creatureDefeated", { current: acting(action) }));
      scene.tells(NONE).read(6000, end, events("creatureDefeated", "discovery"), 6000);
      show(`watched, fought at ${resource}, next ${name}`, scene.at(6000, 9000));
      if (name === "gather") show(`  load, next gather ${resource}`, sceneOf(end, { turns: NONE, reducedMotion }).at(0, 9000));
    }
  }
}
