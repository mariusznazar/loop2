// The opponents of the lands on a journey: who attacks where and from what distance, how often, how the
// distance from the camp grows their numbers, and what the condition on a possible attack reads there.
// The draws are generator states whose value is written beside them, checked before each use.
import assert from "node:assert/strict";
import { test } from "node:test";
import { attackPossibleWithin } from "../../dist/browser/sim/attack-cooldown.js";
import { attackContext } from "../../dist/browser/sim/combat.js";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { LANDS } from "../../dist/browser/sim/data/lands.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { hexDistance } from "../../dist/browser/sim/hex.js";
import {
  advanceJourney,
  setJourneyPaused,
} from "../../dist/browser/sim/journey.js";
import { journeyTile } from "../../dist/browser/sim/journey-tiles.js";
import { newJourneyWorld } from "../../dist/browser/sim/journey-world.js";
import { opponentOf } from "../../dist/browser/sim/opponent.js";
import { nextRandom } from "../../dist/browser/sim/random.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import {
  aboutToEnter,
  always,
  atCamp,
  setOff,
  tripProgram,
  withJourney,
} from "./journey-fixture.mjs";
import { programFromRules } from "./program-fixture.mjs";

/** Generator states and the value each draws: 0.0075, 0.0117, 0.0176, 0.0226 and 0.6271. */
const FIRST = 35;
const LATE_FIRST = 7;
const SECOND = 284;
const THIRD = 594;
const NONE = 1;

const KICK = tripProgram({}, always({ kind: "kick" }));

/** The first seed and tile, `distance` tiles from the camp, whose land is `land`. */
function placeOf(land, distance) {
  for (let seed = 1; seed < 200; seed += 1)
    for (let q = -distance; q <= distance; q += 1)
      for (let r = -distance; r <= distance; r += 1) {
        const at = { q, r };
        if (hexDistance(at, { q: 0, r: 0 }) !== distance) continue;
        if (journeyTile(seed, at).land === land) return { seed, at };
      }
  throw new Error(`no tile of ${land} at ${distance}`);
}

/**
 * A journey about to pass the game minute `minute` with its character on a tile of `land` at
 * `distance` tiles from the camp, the attack stream at `draw`, no fight behind it.
 */
function before(land, distance, minute, draw, program = KICK, change = {}) {
  const state = setOff(atCamp(program));
  const { seed, at } = placeOf(land, distance);
  return withJourney(state, {
    seed,
    world: newJourneyWorld(seed),
    character: { ...state.journey.character, at },
    minute: minute - 1,
    attackRandom: draw,
    ...change,
  });
}

const pass = (state) => advanceJourney(setJourneyPaused(state, false).state, 1);

/** The creature that attacks in the minute the journey passes, or null. */
function attackerIn(state) {
  const event = pass(state).events.find(({ kind }) => kind === "attacked");
  return event?.creature ?? null;
}

const attacker = (land, distance, minute, draw, change) =>
  attackerIn(before(land, distance, minute, draw, KICK, change));

test("the draws of these tests are what they are said to be", () => {
  const drawn = [FIRST, LATE_FIRST, SECOND, THIRD, NONE].map((state) =>
    nextRandom(state).value.toFixed(4),
  );
  assert.deepEqual(drawn, ["0.0075", "0.0117", "0.0176", "0.0226", "0.6271"]);
});

test("each land holds its opponents, each from its distance, with its chance and quiet", () => {
  // decision: D-1161 "A land holds as well its opponents on a journey: who attacks in it, how often each attacks before the distance adds to it and the distance from the camp from which it attacks, and no game map is bound by these."
  const rows = (land) =>
    LANDS[land].attackers.map((each) => [
      each.id,
      each.fromTile,
      each.chancePerMinute,
      each.cooldownMinutes,
    ]);
  assert.deepEqual(rows("forest"), [
    ["fox", 0, 0.01, 120],
    ["wolf", 10, 0.01, 120],
    ["bear", 25, 0.005, 120],
  ]);
  assert.deepEqual(rows("wasteland"), [
    ["wolf", 0, 0.01, 120],
    ["bear", 20, 0.005, 120],
  ]);
  assert.deepEqual(rows("deadZone"), [["wolf", 0, 0.01, 120]]);
});

test("an opponent attacks from its distance on, and one nearer than that is not drawn", () => {
  assert.equal(attacker("forest", 9, 500, FIRST), "fox");
  assert.equal(attacker("forest", 9, 500, SECOND), null, "no wolf before 10");
  assert.equal(attacker("forest", 10, 500, SECOND), "wolf");
  // The wolf of the wasteland takes the draws below 0.01, its bear those below 0.015.
  assert.equal(attacker("wasteland", 19, 500, LATE_FIRST), null);
  assert.equal(attacker("wasteland", 20, 500, LATE_FIRST), "bear");
});

test("the chances of the opponents that can attack add, and one attacks in proportion", () => {
  // decision: D-1510 "Where several opponents can attack on the tile of a journey, their chances for the game minute add, and at most one of them attacks, each the more often the greater its chance."
  // At 25 tiles of the forest: fox below 0.01, wolf below 0.02, bear below 0.025.
  assert.equal(attacker("forest", 25, 500, FIRST), "fox");
  assert.equal(attacker("forest", 25, 500, SECOND), "wolf");
  assert.equal(attacker("forest", 25, 500, THIRD), "bear");
  assert.equal(attacker("forest", 24, 500, THIRD), null);
  assert.equal(attacker("forest", 25, 500, NONE), null);
});

test("the quiet is four minutes shorter for each tile and never under five, and the chance is the same", () => {
  // 120 − 4 × 10 = 80: the first minute of an attack is the 81st.
  assert.equal(attacker("forest", 10, 80, FIRST), null);
  assert.equal(attacker("forest", 10, 81, FIRST), "fox");
  // 120 − 4 × 28 = 8 is the last above the shortest.
  assert.equal(attacker("forest", 28, 8, FIRST), null);
  assert.equal(attacker("forest", 28, 9, FIRST), "fox");
  // 120 − 4 × 29 and 120 − 4 × 60 are both at the shortest, 5.
  for (const distance of [29, 60]) {
    assert.equal(attacker("forest", distance, 5, FIRST), null);
    assert.equal(attacker("forest", distance, 6, FIRST), "fox");
  }
  // The same draw above the chances of the data draws nothing however far.
  assert.equal(attacker("deadZone", 60, 500, SECOND), null);
});

test("after a flight by „Podmuch” the quiet is half, below the shortest too", () => {
  // decision: D-142 "On a journey the halving goes below the shortest quiet too."
  const fled = {
    attackCooldownStart: 100,
    lastCombat: {
      creatureId: "wolf",
      attackMinute: 90,
      resolveMinute: 100,
      tilesToCamp: 0,
      result: { outcome: "characterFled" },
    },
  };
  // Half of 5, down to 2, more than 100 at 40 tiles, and 60 at the camp.
  assert.equal(attacker("forest", 40, 102, FIRST, fled), null);
  assert.equal(attacker("forest", 40, 103, FIRST, fled), "fox");
  assert.equal(attacker("forest", 0, 160, FIRST, fled), null);
  assert.equal(attacker("forest", 0, 161, FIRST, fled), "fox");
});

test("the attack stream draws only where an opponent can attack", () => {
  const quiet = pass(before("forest", 0, 120, FIRST)).state.journey;
  assert.equal(quiet.attackRandom, FIRST);
  const drawn = pass(before("forest", 0, 121, NONE)).state.journey;
  assert.equal(drawn.attackRandom, nextRandom(NONE).state);
});

test("no attack comes in the minute the journey enters the tile of the camp", () => {
  const { seed, at } = placeOf("forest", 1);
  const state = before("forest", 1, 501, FIRST);
  assert.equal(attackerIn(state), "fox", "precondition: attacked away");
  const passed = pass(aboutToEnter(state, seed, at, { q: 0, r: 0 }));
  assert.ok(passed.state.journey.completion, "precondition: back at camp");
  assert.equal(passed.state.journey.activeCombat, null);
  assert.equal(passed.state.journey.attackRandom, FIRST);
});

test("the first attack of a creature is a discovery that stops the journey", () => {
  const state = before("forest", 0, 121, FIRST);
  state.understanding = { ...state.understanding, creatures: [] };
  const passed = pass(state);
  assert.ok(passed.state.journey.activeCombat, "precondition: attacked");
  assert.equal(passed.state.journey.activeCombat.creatureId, "fox");
  assert.ok(passed.state.understanding.creatures.includes("fox"));
  assert.equal(passed.state.journey.paused, true);
});

test("an attack interrupts the action, and the quiet is counted again from the end of the fight", () => {
  // decision: D-142 "The quiet is counted as on a map, and an attack interrupts, reveals and gives way to the return to the camp as one on a map does to completion."
  let state = pass(before("forest", 0, 121, FIRST)).state;
  assert.ok(state.journey.activeCombat, "precondition: attacked");
  assert.equal(state.journey.current, null);
  while (state.journey.activeCombat && !state.journey.death)
    state = pass(state).state;
  assert.equal(state.journey.death, null, "precondition: survived");
  assert.equal(state.journey.attackCooldownStart, state.journey.minute);
});

test("health, each blow and the counterattack grow by 2.3 percent a tile, halves up", () => {
  // decision: D-1162 "The opponents of a journey grow with the distance from the camp of the tile on which they attack, without end: their health and the damage of their blows and of their counterattack pass every number"
  const bear = opponentOf({ creatureId: "bear", tilesToCamp: 25 });
  assert.equal(bear.health, 104, "66 × 1.575 = 103.95");
  assert.deepEqual(
    bear.moves.map((move) => move.damage),
    [11, 11, 38],
    "paw 7 × 1.575 = 11.025, leap 24 × 1.575 = 37.8",
  );
  assert.equal(bear.strikeDamage, 38);
  assert.equal(bear.defence.damage, 24, "15 × 1.575 = 23.625");
  assert.equal(
    opponentOf({ creatureId: "bear", tilesToCamp: 100 }).defence.damage,
    50,
    "15 × 3.3 = 49.5, up to 50",
  );
  assert.equal(opponentOf({ creatureId: "wolf", tilesToCamp: 20 }).health, 35);
  assert.equal(
    opponentOf({ creatureId: "fox", tilesToCamp: 350 }).health,
    272,
    "30 × 9.05 = 271.5, a half that 2.3 × 350 alone falls short of",
  );
  const far = opponentOf({ creatureId: "wolf", tilesToCamp: 1000 });
  assert.equal(far.health, 576, "24 × 24, with no end");
  // decision: D-1162 "An opponent keeps its numbers for the whole fight, and its sequence of moves, its stamina, its chance of a dodge and its loot are those it has on a game map."
  // The bear with the damage and the health taken out is the bear of the catalog with them taken out.
  const ungrown = (creature) => ({
    ...creature,
    health: 0,
    strikeDamage: 0,
    moves: creature.moves.map((move) => ({ ...move, damage: 0 })),
    defence: { ...creature.defence, damage: 0 },
  });
  assert.deepEqual(ungrown(bear), ungrown(CREATURES.bear));
  assert.equal(opponentOf({ creatureId: "bear" }), CREATURES.bear);
});

test("a fight keeps the numbers of the tile it began on, and the rules read them", () => {
  const attacked = pass(before("wasteland", 20, 500, FIRST)).state;
  assert.ok(attacked.journey.activeCombat, "precondition: attacked");
  const { activeCombat } = attacked.journey;
  assert.equal(activeCombat.creatureId, "wolf");
  assert.equal(activeCombat.tilesToCamp, 20);
  assert.equal(attackContext(attacked.journey).opponentHealth, 35);

  let state = attacked;
  while (state.journey.activeCombat && !state.journey.death)
    state = pass(state).state;
  const { lastCombat } = state.journey;
  assert.equal(lastCombat.tilesToCamp, 20);
  const [first] = lastCombat.result.exchanges;
  const kicked = first.characterAction;
  assert.equal(kicked.action.kind, "kick", "precondition: a kick");
  // The wolf at 20 tiles starts at 35: what the kick leaves is read against that.
  assert.ok(kicked.damage > 0, "precondition: the kick hit");
  assert.equal(kicked.creatureHealth, 35 - kicked.damage);
});

test("a fight far from the camp ends after 40 rounds with the creature leaving", () => {
  // decision: D-146 "The limit of 40 rounds holds on a journey as on a game map, however strong the distance from the camp makes the opponent."
  // Forty kicks of at most 3 never fell a wolf of the distance 1000, and its blows never end 100000 health.
  let passed = pass(before("wasteland", 1000, 500, FIRST)).state;
  assert.equal(passed.journey.activeCombat?.creatureId, "wolf");
  passed.journey.body = { ...passed.journey.body, health: 100_000 };
  while (passed.journey.activeCombat) passed = pass(passed).state;
  const { result } = passed.journey.lastCombat;
  assert.equal(result.outcome, "creatureDeparted");
  assert.equal(result.exchanges.length, 40);
  assert.equal(passed.journey.death, null);
});

test("the condition on a possible attack reads the opponents of the tile, the soonest of them", () => {
  // decision: D-1511 "In a journey it reads the opponents that can attack on the tile the character stands on, and of them the one that can attack soonest."
  const holds = (state, minutes) =>
    attackPossibleWithin(state.journey, minutes);
  const camp = before("forest", 0, 2, NONE);
  // Minute 1: the first minute of an attack is the 121st, 120 left.
  assert.equal(holds(camp, 120), false);
  assert.equal(holds(camp, 121), true);
  // At 10 tiles 80 left from minute 1.
  assert.equal(holds(before("forest", 10, 2, NONE), 81), true);
  assert.equal(holds(before("forest", 10, 2, NONE), 80), false);
  const { attackers } = LANDS.deadZone;
  LANDS.deadZone.attackers = [{ ...attackers[0], fromTile: 30 }];
  try {
    assert.equal(holds(before("deadZone", 29, 500, NONE), 240), false);
    assert.equal(holds(before("deadZone", 30, 500, NONE), 240), true);
  } finally {
    LANDS.deadZone.attackers = attackers;
  }
});

test("an opponent added to a land by data alone attacks there from its distance, and no map changes", () => {
  // decision: D-1161 "An opponent is added to a land by a change of the game's data alone."
  const mapRun = () => {
    const program = programFromRules({
      condition: { kind: "always" },
      action: { kind: "explore" },
    });
    let { run } = newMapRun(MAPS.forestDeep, 7, program, {
      mapId: "forestDeep",
      characterId: 1,
    });
    const events = [];
    for (let minute = 0; minute < 600 && !run.death; minute += 1) {
      const step = stepMinute(run, MAPS.forestDeep, program);
      run = step.run;
      events.push(...step.events);
    }
    return { run, events };
  };
  const plain = mapRun();
  assert.ok(
    plain.events.some(({ kind }) => kind === "attacked"),
    "precondition: the map run is attacked",
  );
  const { attackers } = LANDS.deadZone;
  LANDS.deadZone.attackers = [
    ...attackers,
    {
      id: "bear",
      fromTile: 12,
      chancePerMinute: 0.01,
      cooldownMinutes: 120,
    },
  ];
  try {
    assert.equal(attacker("deadZone", 11, 500, SECOND), null);
    assert.equal(attacker("deadZone", 12, 500, SECOND), "bear");
    assert.deepEqual(mapRun(), plain);
  } finally {
    LANDS.deadZone.attackers = attackers;
  }
});

// On every map the attack of each game minute is that of the map's one attacker, with its own chance and
// cooldown, whatever the distance from any camp, and it has the numbers of the catalog.
test("every map run draws the attacks of its one attacker, with the numbers of the catalog", () => {
  const program = programFromRules({
    condition: { kind: "always" },
    action: { kind: "explore" },
  });
  let attacked = 0;
  for (const [mapId, map] of Object.entries(MAPS)) {
    const [attacker] = map.attackers ?? [];
    let { run } = newMapRun(map, 7, program, { mapId, characterId: 1 });
    for (let minute = 0; minute < 400 && !run.death; minute += 1) {
      const step = stepMinute(run, map, program);
      const before = run;
      run = step.run;
      // No draw in a fight, in its last minute too, nor in the minute that ends the run.
      if (before.activeCombat || run.death || run.completion) continue;
      const cooldown =
        before.lastCombat?.result?.outcome === "characterFled"
          ? Math.floor((attacker?.cooldownMinutes ?? 0) / 2)
          : attacker?.cooldownMinutes;
      const ready =
        attacker && run.minute - before.attackCooldownStart > cooldown;
      const draw = ready ? nextRandom(before.attackRandom) : null;
      assert.equal(run.attackRandom, draw?.state ?? before.attackRandom, mapId);
      const attacks = Boolean(draw && draw.value < attacker.chancePerMinute);
      assert.deepEqual(
        run.activeCombat && {
          creatureId: run.activeCombat.creatureId,
          tilesToCamp: run.activeCombat.tilesToCamp,
        },
        attacks ? { creatureId: attacker.id, tilesToCamp: undefined } : null,
        `${mapId} minute ${run.minute}`,
      );
      if (!attacks) continue;
      attacked += 1;
      assert.equal(opponentOf(run.activeCombat), CREATURES[attacker.id]);
    }
  }
  assert.ok(attacked > 20, "precondition: the maps are attacked");
});
