// The scene playing the fights of the real simulation through its host (D-830): the game's store and
// clock pass the time in readings of 200 ms, the clock slowed while the turns need more than the fight
// has, the host draws a frame every 20 ms, and the drawing side records what it is given. The fight is
// one of Wataha, attacked at once: rounds of the character's turn and the wolf's, „Iskra” while the
// nature energy lasts and „Kopnij” after it, a kick the wolf may dodge. The case of the pause takes
// that of Las — głębiej, whose fox stands through a third „Iskra”.
import assert from "node:assert/strict";
import { mock, test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  createCharacter,
  send,
  setPaused,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { createSceneHost } from "../../dist/browser/view/scene-host.js";
import { createStateStore } from "../../dist/browser/view/state-store.js";
import { programFromRules } from "../sim/program-fixture.mjs";
import { newKnowingGame } from "../sim/understanding-fixture.mjs";
import {
  emptyPlace,
  fakeCanvas,
  sceneSurroundings,
  watched,
} from "./scene-surroundings-fixture.mjs";

const MAP = "forestPack";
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

// The stores' own intervals never fire: a case makes each reading itself. The page's clock that a
// store reads is that of the bench at work.
mock.timers.enable({ apis: ["setInterval"] });
let pageNow = 0;
// The store's saver watches the page for being hidden, which no case does.
globalThis.document = { addEventListener() {}, removeEventListener() {} };
Object.defineProperty(globalThis, "performance", {
  configurable: true,
  value: { now: () => pageNow },
});

/** A game going on whose next minute brings the attack; `knows` changes what the player knows. */
function beforeAttack({
  knows = (understanding) => understanding,
  map = MAP,
  downTo = 95,
} = {}) {
  const before = MAPS[map].attackers[0].cooldownMinutes;
  const known = newKnowingGame();
  const game = {
    ...known,
    understanding: knows(known.understanding),
    solvedMaps: Object.keys(MAPS),
  };
  const ready = setProgram(
    createCharacter(game, "Ala").state,
    sparksDownTo(downTo),
  ).state;
  const { state } = send(ready, { mapId: map, characterId: 1 }, 1000);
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
  pageNow = now;
  const store = createStateStore({
    state: first,
    revision: 0,
    client: { saveGame: () => new Promise(() => {}) },
    onConflict: () => undefined,
    onOutdated: () => undefined,
    onSignedOut: () => undefined,
    onTaken({ result: { state, events } }) {
      for (const event of events)
        if (event.kind === "combatExchange") exchanges.push(event.exchange);
      host.read(state, events);
    },
    onReading: () => undefined,
  });
  const bench = {
    host,
    reducedMotion,
    state: () => store.get(),
    /** What the game has resolved of its fights so far, as its events tell it. */
    exchanges,
    act(change) {
      pageNow = now;
      store.act((take) => take(change(store.get())));
    },
    /** Passes `ms` of real time, with every reading and every frame that comes in it. */
    pass(ms) {
      for (let passed = FRAME_MS; passed <= ms; passed += FRAME_MS) {
        now += FRAME_MS;
        // An act that changes nothing makes the store's clock read.
        if ((now - 5000) % READING_MS === 0) {
          pageNow = now;
          store.act(() => {});
        }
        const due = [...asked.values()];
        asked.clear();
        for (const run of due) run();
      }
    },
    /** Passes the fight under way to its end. */
    passFight() {
      for (let count = 0; store.get().run.activeCombat; count += 1) {
        assert.ok(count < 300, "the fight ends within a minute");
        bench.pass(READING_MS);
      }
    },
    /** What was drawn since the last call. */
    drawn: () => draws.splice(0),
  };
  host.enter();
  host.attach(emptyPlace());
  host.read(store.get(), []);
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
  things.find(({ picture }) => /^\/sprites\/(wolf|fox)-/.test(picture?.href));

/** What the two sides do on a draw, as a player tells it from the picture; null while nobody acts. */
function actOf({ shown: { things } }) {
  if (things.some(isSpell)) return "spell";
  const wolf = wolfIn(things);
  if (wolf === undefined) return null;
  const sheet = wolf.picture.href.split("-").at(-1).slice(0, -4);
  if (sheet === "bite") return "bite";
  if (sheet === "death") return "fall";
  if (sheet !== "poses") return null;
  // On the sheet of the poses its dodge is the frame 3 and it is hit on the frame 6; the frames 0, 1
  // and 4 are its threat and the move it announces.
  if (wolf.frame === 3) return "dodge";
  return wolf.frame === 6 ? "hit" : null;
}

/** The acts of the draws one after another, a standing image between two of them left out. */
const actsOf = (draws) =>
  draws
    .map(actOf)
    .filter((act, index, all) => act !== null && act !== all[index - 1]);

const CREATURE_ACTS = { strike: "bite" };
const CHARACTER_ACTS = { spark: "spell", kick: "hit" };
/** The same acts as the records of the fight tell them, with the fall of the beaten creature. */
const actsTold = (exchanges) =>
  exchanges.flatMap(({ creatureAction, characterAction }) => [
    characterAction?.missed
      ? "dodge"
      : CHARACTER_ACTS[characterAction?.action.kind],
    ...(characterAction?.creatureHealth === 0 ? ["fall"] : []),
    ...(creatureAction ? [CREATURE_ACTS[creatureAction.kind]] : []),
  ]);

test("a real fight is shown turn by turn, in the order the game then resolves it to", async () => {
  // decision: D-830 "Through the minutes of a fight the scene shows its real turns one after another: each strike, kick, dodge, spell and other action the character's program picked and each action of the creature, in the order the encounter gives them and with their outcome."
  const bench = await attacked();
  bench.drawn();
  bench.passFight();
  // Precondition: the fight has blows of two kinds from the character, a dodge of the wolf among its
  // answers, and the wolf's bites.
  const told = actsTold(bench.exchanges);
  assert.deepEqual([...new Set(told)].sort(), [
    "bite",
    "dodge",
    "fall",
    "hit",
    "spell",
  ]);
  assert.deepEqual(actsOf(bench.drawn()), told);
});

test("a program changed in the pause shows the turn that changed and goes on from it", async () => {
  const bench = await attacked(beforeAttack({ map: "forestDeep", downTo: 80 }));
  // 4300 ms after the attack the second round is over: two of „Iskra” and two bites.
  bench.pass(4300);
  assert.deepEqual(actsOf(bench.drawn()), [
    ...["spell", "bite"],
    ...["spell", "bite"],
  ]);
  bench.act((state) => setPaused(state, true));
  // „Iskra” leaves 84 after two rounds, so the third one is now „Kopnij”.
  bench.act((state) => setProgram(state, sparksDownTo(90)));
  bench.pass(400);
  bench.drawn();
  bench.act((state) => setPaused(state, false));
  bench.passFight();
  assert.equal(bench.exchanges[2]?.characterAction.action.kind, "kick");
  assert.deepEqual(actsOf(bench.drawn()), actsTold(bench.exchanges.slice(2)));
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

/** Each act of the draws with the number of the draw it begins at. */
const actStarts = (draws) =>
  draws
    .map(actOf)
    .flatMap((act, index, all) =>
      act === null || act === all[index - 1] ? [] : [[act, index]],
    );

/** How many frames apart two scenes may begin an act: the plan follows the clock within 50 ms. */
const FRAMES_APART = 3;

/** The draws of the two scenes show the same acts, each begun at most those frames apart. */
function assertSameShow(draws, expected, away) {
  const [ours, theirs] = [actStarts(draws), actStarts(expected)];
  assert.deepEqual(
    ours.map(([act]) => act),
    theirs.map(([act]) => act),
    away,
  );
  assert.ok(ours.length > 0, away);
  for (const [index, [act, frame]] of ours.entries())
    assert.ok(
      Math.abs(frame - theirs[index][1]) <= FRAMES_APART,
      `${away}: ${act} at ${frame} and ${theirs[index][1]}`,
    );
}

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
      for (const one of [bench, still]) one.pass(4000);
      assertSameShow(bench.drawn(), still.drawn(), String(away));
    }
  });

  test(`after ${name} at the stop of the attack's own discovery the turns still wait for „Wznów”`, async () => {
    const unmet = (understanding) => ({
      ...understanding,
      creatures: understanding.creatures.filter((id) => id !== "wolf"),
    });
    const [bench, still] = [
      await attacked(beforeAttack({ knows: unmet })),
      await attacked(beforeAttack({ knows: unmet })),
    ];
    assert.notEqual(bench.state().discovery, null);
    interrupt(bench, () => bench.pass(400));
    still.pass(400);
    for (const one of [bench, still]) {
      one.act((state) => setPaused(state, false));
      one.passFight();
    }
    const acts = actsOf(bench.drawn());
    assert.deepEqual(acts, actsOf(still.drawn()));
    assert.deepEqual(acts, actsTold(bench.exchanges));
  });
}

test("the stage gets the rectangle the scene shows: closer in the fight and the whole scene after it", async () => {
  const bench = await attacked();
  bench.pass(4980);
  const during = bench.drawn();
  bench.passFight();
  bench.pass(2000);
  const all = [...during, ...bench.drawn()];
  // A closer view is the scene 336 px wide shown 1.28 times larger.
  assert.equal(during.at(-1).view.width, 262.5);
  assert.deepEqual(all.at(-1).view, { x: 0, y: 0, width: 336, height: 152 });
  for (const { shown, view } of all) assert.equal(view, shown.view);
});

test("a loaded fight that ends very far away shows the announced move and no blow", async () => {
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
  // With no turn counted the wolf stands in the pose of its first move, the bite (D-1243).
  assert.deepEqual(
    [
      ...new Set(
        draws.map(({ shown }) => {
          const { picture, frame } = wolfIn(shown.things);
          return `${picture.href} ${frame}`;
        }),
      ),
    ],
    ["/sprites/wolf-poses.png 0"],
  );
});
