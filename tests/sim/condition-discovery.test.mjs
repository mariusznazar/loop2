// What reveals „Zdrowie” (D-143, D-121, D-128): the first gathered moss or the first attack of any
// creature, whichever happens first, and only once.
import assert from "node:assert/strict";
import { test } from "node:test";
import { BALANCE } from "../../dist/browser/sim/data/balance.js";
import {
  advanceMinutes,
  createCharacter,
  newGame,
  send,
} from "../../dist/browser/sim/game.js";
import { sameHex } from "../../dist/browser/sim/hex.js";
import { nextRandom } from "../../dist/browser/sim/random.js";
import {
  completeUnderstanding,
  withEdgeSolved,
} from "./understanding-fixture.mjs";

// A real generator state whose next draw is a hit of an attack, as in tests/sim/encounters.test.mjs.
const HIT = 35;

// The Understanding of a new game (D-118).
const START = completeUnderstanding({
  actions: ["explore"],
  conditions: ["always"],
});

/** A state of the generator whose next draw is a hit of a gathering. */
function gatherHit() {
  for (let state = 1; ; state += 1) {
    if (nextRandom(state).value < BALANCE.gatherChance) return state;
  }
}

/** A manual map run on `mapId` with `understanding`, its run changed by `patch(run)`. */
function sentTo(mapId, state, understanding, patch) {
  const created = createCharacter(state, "Ala").state;
  const sent = send(created, { mapId, characterId: 1 }, 1000).state;
  return {
    ...sent,
    understanding,
    run: { ...sent.run, ...patch(sent.run) },
  };
}

/** The state after the minute that ends a gathering of one piece of moss. */
function gatheredMoss(understanding) {
  const before = sentTo(
    "forest",
    withEdgeSolved(newGame()),
    understanding,
    (run) => ({
      tiles: run.tiles.map((tile) =>
        sameHex(tile.at, run.character.at)
          ? { ...tile, revealed: true, stock: { moss: 5 } }
          : tile,
      ),
      gatherRandom: gatherHit(),
      current: {
        activity: {
          kind: "rule",
          ruleId: 1,
          action: { kind: "gather", resource: "moss" },
        },
        startMinute: run.minute,
        endMinute: run.minute + 1,
        stepTo: null,
      },
    }),
  );
  const after = advanceMinutes(before, 1).state;
  assert.equal(after.run.character.backpack.moss, 1, "precondition: moss");
  return after;
}

/** The state after the minute of the first attack of the wolf. */
function attackedByWolf(understanding) {
  const before = sentTo(
    "forestDeep",
    { ...newGame(), solvedMaps: ["forest"] },
    understanding,
    () => ({ minute: 180, attackRandom: HIT, current: null }),
  );
  const result = advanceMinutes(before, 1);
  assert.ok(
    result.events.some((event) => event.kind === "attacked"),
    "precondition: the minute holds an attack",
  );
  return result.state;
}

/** How many times the Understanding of `state` holds „Zdrowie”. */
function healthHeld(state) {
  return state.understanding.conditions.filter((id) => id === "healthBelow")
    .length;
}

test("the first gathered moss brings „Zdrowie” before any attack, and the attack that follows does not bring it again", () => {
  // decision: D-128 "One thing may be revealed by more than one such event, and the first of them that happens reveals it."
  // decision: D-143 "„Zdrowie” comes with the first attack only where no gathered moss brought it before (D-121)."
  const moss = gatheredMoss(START);
  assert.ok(moss.discovery.conditions.includes("healthBelow"));
  const attacked = attackedByWolf(moss.understanding);
  assert.ok(attacked.discovery.conditions.includes("opponentHealthBelow"));
  assert.ok(!attacked.discovery.conditions.includes("healthBelow"));
  assert.equal(healthHeld(attacked), 1);
});

test("the first attack brings „Zdrowie” to one who has gathered no moss, and the moss that follows does not bring it again", () => {
  // decision: D-143 "The first attack of any creature brings „Uderz”, „Kopnij”, „Odskocz”, „Zdrowie” and „Zdrowie przeciwnika” into the Understanding"
  const attacked = attackedByWolf(START);
  assert.ok(attacked.discovery.conditions.includes("healthBelow"));
  const moss = gatheredMoss(attacked.understanding);
  assert.ok(!moss.discovery.conditions.includes("healthBelow"));
  assert.equal(healthHeld(moss), 1);
});

// An older saved game: the moss, the bandage and the wolf are known, the condition is not.
const OLDER = completeUnderstanding({
  actions: ["explore"],
  conditions: ["always"],
  items: ["moss", "bandage"],
  creatures: ["wolf"],
});

test("an older save that lacks „Zdrowie” gets it at the next gathered moss", () => {
  const state = gatheredMoss(OLDER);
  assert.ok(state.discovery.conditions.includes("healthBelow"));
});

test("an older save that lacks „Zdrowie” gets it at the next attack of a creature it knows", () => {
  const state = attackedByWolf(OLDER);
  assert.ok(state.discovery.conditions.includes("healthBelow"));
});
