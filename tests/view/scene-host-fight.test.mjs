// The scene playing the fights of the real simulation through its host (D-830): the game passes its
// time in readings of 200 ms, the host draws a frame every 20 ms, and the drawing side records what it
// is given. The fight is one of Las — głębiej, attacked at once: turns of a blow each way, „Iskra”
// while the nature energy lasts and „Kopnij” after it.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  createCharacter,
  passRealTime,
  send,
  setPaused,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { createSceneHost } from "../../dist/browser/view/scene-host.js";
import { programFromRules } from "../sim/program-fixture.mjs";
import { newKnowingGame } from "../sim/understanding-fixture.mjs";
import {
  emptyPlace,
  fakeCanvas,
  sceneSurroundings,
  watched,
} from "./scene-surroundings-fixture.mjs";

const MAP = "forestDeep";
/** This real generator state draws below every chance of attack. */
const HIT = 35;
const READING_MS = 200;
const FRAME_MS = 20;

/** „Kopnij” below `value` of the nature energy, which is 100 at the first turn, and „Iskra” above. */
const sparksDownTo = (value) =>
  programFromRules(
    {
      condition: { kind: "natureEnergyBelow", value },
      action: { kind: "kick" },
    },
    { condition: { kind: "always" }, action: { kind: "spark" } },
  );

/** A game going on whose next minute brings the attack; `knows` changes what the player knows. */
function beforeAttack(knows = (understanding) => understanding) {
  const before = MAPS[MAP].attackers[0].cooldownMinutes;
  const known = newKnowingGame();
  const game = {
    ...known,
    understanding: knows(known.understanding),
    solvedMaps: Object.keys(MAPS),
  };
  const ready = setProgram(
    createCharacter(game, "Ala").state,
    sparksDownTo(80),
  ).state;
  const { state } = send(ready, { mapId: MAP, characterId: 1 }, 1000);
  return {
    ...state,
    paused: false,
    discovery: null,
    run: {
      ...state.run,
      minute: before,
      longestStreak: before,
      minutesByAction: { ...state.run.minutesByAction, wait: before },
      attackRandom: HIT,
      current: {
        activity: { kind: "rule", ruleId: 1, action: { kind: "explore" } },
        startMinute: before - 5,
        endMinute: before + 30,
        stepTo: null,
      },
    },
  };
}

/** The scene of the game `first` in sight and drawn, with the game's clock that reads it. */
async function playing(first) {
  let state = first;
  let now = 5000;
  let frames = 0;
  let draws = [];
  const asked = new Map();
  const exchanges = [];
  const reducedMotion = watched(false);
  const host = createSceneHost({
    ...sceneSurroundings({
      now: () => now,
      requestFrame(run) {
        asked.set((frames += 1), run);
        return frames;
      },
      cancelFrame: (frame) => asked.delete(frame),
      reducedMotion,
    }),
    createCanvas: () => fakeCanvas((kind) => ({ kind })),
    openStage: () => ({
      draw: (shown, _size, view) => draws.push({ shown, view }),
      release() {},
    }),
    loadPicture: (href) => Promise.resolve(`picture ${href}`),
    later() {},
  });
  const take = ({ state: next, events }) => {
    state = next;
    for (const event of events)
      if (event.kind === "combatExchange") exchanges.push(event.exchange);
    host.read(state, events);
  };
  const bench = {
    host,
    reducedMotion,
    state: () => state,
    /** What the game has resolved of its fights so far, as its events tell it. */
    exchanges,
    act: (act) => take(act(state)),
    /** Passes `ms` of real time, with every reading and every frame that comes in it. */
    pass(ms) {
      for (let passed = FRAME_MS; passed <= ms; passed += FRAME_MS) {
        now += FRAME_MS;
        if ((now - 5000) % READING_MS === 0)
          take(passRealTime(state, READING_MS));
        const due = [...asked.values()];
        asked.clear();
        for (const run of due) run();
      }
    },
    /** What was drawn since the last call. */
    drawn: () => draws.splice(0),
  };
  host.enter();
  host.attach(emptyPlace());
  host.read(state, []);
  await new Promise((resolve) => setImmediate(resolve));
  // Precondition: the scene is in sight and drawn.
  assert.ok(bench.drawn().length > 0);
  return bench;
}

/** The scene at the reading that brings the attack, at the pace 1: the turns begin 300 ms later. */
async function attacked(first = beforeAttack()) {
  const bench = await playing(first);
  bench.pass(1000);
  // Precondition: the attack has just come.
  const { minute, activeCombat } = bench.state().run;
  assert.equal(activeCombat?.attackMinute, minute);
  return bench;
}

const isSpell = ({ mark }) => mark === "spell";
const wolfIn = (things) =>
  things.find(({ picture }) => picture?.href.startsWith("/sprites/wolf-"));

/** What the two sides do on a draw, as a player tells it from the picture; null while nobody acts. */
function actOf({ shown: { things } }) {
  if (things.some(isSpell)) return "spell";
  const wolf = wolfIn(things);
  if (wolf === undefined) return null;
  const sheet = wolf.picture.href.slice("/sprites/wolf-".length, -4);
  if (sheet === "bite") return "bite";
  if (sheet === "death") return "fall";
  if (sheet !== "poses") return null;
  // On the sheet of the poses it jumps away on the frames 4 and 5 and is hit on the frame 6.
  if (wolf.frame === 4 || wolf.frame === 5) return "dodge";
  return wolf.frame === 6 ? "hit" : null;
}

/** The acts of the draws one after another, a standing image between two of them left out. */
const actsOf = (draws) =>
  draws
    .map(actOf)
    .filter((act, index, all) => act !== null && act !== all[index - 1]);

const CREATURE_ACTS = { strike: "bite", dodge: "dodge" };
const CHARACTER_ACTS = { spark: "spell", kick: "hit" };
/** The same acts as the records of the fight tell them, with the fall of the beaten creature. */
const actsTold = (exchanges) =>
  exchanges.flatMap(({ creatureAction, characterAction }) => [
    CREATURE_ACTS[creatureAction?.kind],
    CHARACTER_ACTS[characterAction?.action.kind],
    ...(characterAction?.creatureHealth === 0 ? ["fall"] : []),
  ]);

test("a real fight is shown turn by turn, in the order the game then resolves it to", async () => {
  // decision: D-830 "Through the minutes of a fight the scene shows its real turns one after another: each strike, kick, dodge, spell and other action the character's program picked and each action of the creature, in the order the encounter gives them and with their outcome."
  const bench = await attacked();
  bench.drawn();
  bench.pass(4980);
  assert.deepEqual(bench.exchanges, []);
  const acts = actsOf(bench.drawn());
  bench.pass(20);
  // Precondition: the fight has blows of two kinds from each side.
  const told = actsTold(bench.exchanges);
  assert.deepEqual([...new Set(told)].sort(), [
    "bite",
    "dodge",
    "fall",
    "hit",
    "spell",
  ]);
  assert.deepEqual(acts, told);
});

test("a program changed in the pause shows the turn that changed and goes on from it", async () => {
  const bench = await attacked();
  // 3400 ms after the attack the third turn, a bite and „Iskra”, is over.
  bench.pass(3400);
  assert.deepEqual(actsOf(bench.drawn()).slice(0, 6), [
    ...["bite", "spell"],
    ...["bite", "spell"],
    ...["bite", "spell"],
  ]);
  bench.act((state) => setPaused(state, true));
  // „Iskra” leaves 84 after two turns, so the third one is now „Kopnij”.
  bench.act((state) => setProgram(state, sparksDownTo(90)));
  bench.pass(400);
  bench.drawn();
  bench.act((state) => setPaused(state, false));
  bench.pass(1580);
  const acts = actsOf(bench.drawn());
  bench.pass(20);
  assert.equal(bench.exchanges[2]?.characterAction.action.kind, "kick");
  assert.deepEqual(acts, actsTold(bench.exchanges.slice(2)));
});

/** What takes the scene from the player and gives it back, each with the time in between. */
const INTERRUPTIONS = {
  "another screen": (bench, away) => {
    bench.host.leave();
    away();
    bench.host.enter();
  },
  "a window over the scene": (bench, away) => {
    bench.host.cover(true);
    away();
    bench.host.cover(false);
  },
  "reduced motion set and taken back": (bench, away) => {
    bench.reducedMotion.set(true);
    away();
    bench.reducedMotion.set(false);
  },
};

for (const [name, interrupt] of Object.entries(INTERRUPTIONS)) {
  test(`after ${name} the scene stands in the fight where it would without it`, async () => {
    for (const away of [60, 1300]) {
      const [bench, still] = [await attacked(), await attacked()];
      // Away from between two readings, and back between two readings.
      for (const one of [bench, still]) one.pass(1060);
      interrupt(bench, () => bench.pass(away));
      still.pass(away);
      // The very first draw after the return, before any reading, and the draws of the turns after it.
      const [back] = bench.drawn().slice(-1);
      assert.deepEqual(back, still.drawn().at(-1), String(away));
      assert.equal(back.view.width, 262.5);
      for (const one of [bench, still]) one.pass(2000);
      assert.deepEqual(bench.drawn(), still.drawn(), String(away));
    }
  });

  test(`after ${name} at the stop of the attack's own discovery the turns still wait for „Wznów”`, async () => {
    const unmet = (understanding) => ({
      ...understanding,
      creatures: understanding.creatures.filter((id) => id !== "wolf"),
    });
    const [bench, still] = [
      await attacked(beforeAttack(unmet)),
      await attacked(beforeAttack(unmet)),
    ];
    assert.notEqual(bench.state().discovery, null);
    interrupt(bench, () => bench.pass(400));
    still.pass(400);
    for (const one of [bench, still]) {
      one.act((state) => setPaused(state, false));
      one.pass(4900);
    }
    const acts = actsOf(bench.drawn());
    assert.deepEqual(acts, actsOf(still.drawn()));
    bench.pass(100);
    assert.deepEqual(acts, actsTold(bench.exchanges));
  });
}

test("the stage gets the rectangle the scene shows: closer in the fight and the whole scene after it", async () => {
  const bench = await attacked();
  bench.pass(4980);
  const during = bench.drawn();
  bench.pass(2000);
  const all = [...during, ...bench.drawn()];
  // A closer view is the scene 336 px wide shown 1.28 times larger.
  assert.equal(during.at(-1).view.width, 262.5);
  assert.deepEqual(all.at(-1).view, { x: 0, y: 0, width: 336, height: 152 });
  for (const { shown, view } of all) assert.equal(view, shown.view);
});

test("a loaded fight that ends very far away shows the threat and no blow", async () => {
  const started = (await attacked()).state();
  const { activeCombat, lastCombat } = started.run;
  const resolveMinute = Number.MAX_SAFE_INTEGER;
  const bench = await playing({
    ...started,
    run: {
      ...started.run,
      activeCombat: { ...activeCombat, resolveMinute },
      lastCombat: { ...lastCombat, resolveMinute },
    },
  });
  // The time of a run-in, in which a loaded creature only stands.
  bench.pass(300);
  assert.deepEqual(actsOf(bench.drawn()), []);
  bench.pass(3000);
  const draws = bench.drawn();
  assert.deepEqual(actsOf(draws), []);
  // It sways on the first frames of the sheet of its poses.
  const threat = draws.map(({ shown }) => wolfIn(shown.things));
  for (const { picture } of threat)
    assert.equal(picture.href, "/sprites/wolf-poses.png");
  assert.ok(new Set(threat.map(({ x, frame }) => `${x} ${frame}`)).size > 1);
});
