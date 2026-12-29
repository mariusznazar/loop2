// The whole set a program with „Czekaj na komplet” waits for (D-179): what it holds, what the chest is
// short of it, and no manual entry without it.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  createCharacter,
  restart,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import {
  sendTake,
  tripKomplet,
  tripMissing,
} from "../../dist/browser/sim/trip.js";
import { sendPlayer } from "../../dist/browser/sim/tutorial.js";
import { programFromRules } from "./program-fixture.mjs";
import { completedByAll, newKnowingGame } from "./understanding-fixture.mjs";

const entry = (item, count) => ({ item, count });

const TAKE = [entry("stick", 2), entry("flint", 1), entry("berry", 6)];
const FULL = { stick: 2, flint: 1, berry: 6 };

/** A knowing game with one character whose first program takes `take`, waiting for it or not. */
function game(pieces, { take = TAKE, waits = true } = {}) {
  let state = setProgram(newKnowingGame(), programFromRules()).state;
  state = createCharacter(state, "Ala").state;
  return completedByAll({
    ...state,
    programs: state.programs.map((listed) => ({
      ...listed,
      program: {
        ...listed.program,
        tripPlan: { take, bring: [], ...(waits && { waitForAll: true }) },
      },
    })),
    solvedMaps: ["forestEdge", "forest"],
    team: { ...state.team, chest: { pieces: { ...pieces } } },
  });
}

const onForest = { mapId: "forest", characterId: 1 };
const sendTo = (state) => send(state, onForest, 23);

/** A plan that waits for `take`. */
const waiting = (take) => ({ take, bring: [], waitForAll: true });

/** Asserts that the chosen action changed nothing and said nothing. */
function assertRefused(result, state) {
  assert.equal(result.state, state);
  assert.deepEqual(result.events, []);
}

test("a list of three things with one missing says which and how many, and neither a send nor „Restart” begins a map run", () => {
  // decision: D-179 "„Restart” of a program with „Czekaj na komplet” asks for the whole set as a manual entry does"
  const state = game({ stick: 2, berry: 6 });
  assert.deepEqual(
    tripMissing(
      state.programs[0].program.tripPlan,
      state.team.chest,
      15,
      MAPS.forest,
    ),
    [entry("flint", 1)],
  );
  assertRefused(sendTo(state), state);

  // Taken into the first map run, the komplet is no longer in the chest for the next one.
  const running = sendTo(game(FULL)).state;
  assert.ok(running.run);
  assertRefused(restart(running), running);
});

test("a short position counts what is missing, whatever „zostaw co najmniej” keeps, and not what the character wears", () => {
  // decision: D-179 "It is counted in the pieces the chest holds, whatever their wear and those „Zostaw co najmniej” keeps from the camp (D-1008) included, while what the character wears does not count."
  const plan = waiting(TAKE);
  const chest = { pieces: { stick: 2, flint: 1, berry: 2 } };
  assert.deepEqual(tripMissing(plan, chest, 15, MAPS.forest), [
    entry("berry", 4),
  ]);

  let state = game(FULL);
  state = {
    ...state,
    camp: { ...state.camp, leaveAtLeast: { berry: 6 } },
  };
  assert.ok(sendTo(state).state.run);

  const worn = game({ stick: 1, flint: 1, berry: 6 });
  worn.team.characters[0].gear.mainHand = "stick";
  assertRefused(sendTo(worn), worn);
});

test("the komplet is cut as an entry cuts the list: by the map's list, the backpack, the map's cap and the gone positions", () => {
  // decision: D-179 "The whole set waited for is the list „Zabierz” as it would go in if the chest held everything"
  const take = [
    entry("moss", 3),
    { gone: "tłuk", count: 2 },
    entry("stick", 4),
    entry("flint", 1),
    entry("berry", 6),
  ];
  const map = { ...MAPS.forest, keepsOut: ["moss"], carryIn: 6 };
  assert.deepEqual(tripKomplet(waiting(take), 15, map), [
    entry("stick", 4),
    entry("flint", 1),
    entry("berry", 1),
  ]);
  assert.deepEqual(tripKomplet(waiting(take), 5, map), [
    entry("stick", 4),
    entry("flint", 1),
  ]);
  const chest = { pieces: { stick: 4, flint: 1, berry: 1 } };
  assert.deepEqual(tripMissing(waiting(take), chest, 15, map), []);
  assert.deepEqual(sendTake(waiting(take), chest, 15, map), [
    entry("stick", 4),
    entry("flint", 1),
    entry("berry", 1),
  ]);
});

test("the item worn on „Plecy” raises the backpack, and with it the komplet", () => {
  const take = [entry("berry", 20)];
  const state = game({ berry: 15 }, { take });
  assert.ok(sendTo(state).state.run);
  state.team.characters[0].gear.back = "hideCarrier";
  assertRefused(sendTo(state), state);
});

test("a komplet of nothing is ready at once", () => {
  // decision: D-179 "Where nothing of the list is left, it is whole at once."
  const nothing = [{ gone: "tłuk", count: 2 }, entry("moss", 3)];
  const map = { ...MAPS.forest, keepsOut: ["moss"] };
  assert.deepEqual(tripMissing(waiting(nothing), { pieces: {} }, 15, map), []);
  const closed = { ...MAPS.forest, carryIn: 0 };
  assert.deepEqual(tripMissing(waiting(TAKE), { pieces: {} }, 15, closed), []);
});

test("one thing in two positions is counted once against the chest", () => {
  const plan = waiting([entry("berry", 4), entry("berry", 4)]);
  assert.deepEqual(
    tripMissing(plan, { pieces: { berry: 5 } }, 15, MAPS.forest),
    [entry("berry", 3)],
  );
});

test("a program without the switch misses nothing and enters with what there is", () => {
  const state = game({ stick: 1 }, { waits: false });
  const { tripPlan } = state.programs[0].program;
  assert.deepEqual(
    tripMissing(tripPlan, state.team.chest, 15, MAPS.forest),
    [],
  );
  const sent = sendTo(state).state;
  assert.equal(sent.run.character.backpack.stick, 1);
  assert.equal(restart(sent).state.run.character.backpack.stick, 0);
});

test("„Restart” goes by the switch of the program the map run carries, not the one on the list", () => {
  // decision: D-179 "„Restart” of a program with „Czekaj na komplet” asks for the whole set as a manual entry does, by the switch of the program the character has in that map run"
  const switched = (state, waits) => ({
    ...state,
    programs: state.programs.map((listed) => ({
      ...listed,
      program: {
        ...listed.program,
        tripPlan: { take: TAKE, bring: [], ...(waits && { waitForAll: true }) },
      },
    })),
  });
  const waitingRun = switched(sendTo(game(FULL)).state, false);
  assertRefused(restart(waitingRun), waitingRun);

  const free = switched(sendTo(game(FULL, { waits: false })).state, true);
  assert.notEqual(restart(free).state, free);
});

test("„Restart” does not count a thing of the gear that goes to the chest as the map run ends", () => {
  const take = [entry("stick", 1)];
  const sent = sendTo(game({ stick: 1 }, { take })).state;
  // The slot was changed during the map run, so the stick held there goes to the chest at its end.
  sent.team.characters[0].changedSlots = ["mainHand"];
  sent.run.character.gear.mainHand = "stick";
  assertRefused(restart(sent), sent);
});

// A first map run is paused for the tutorial, so a refused send has no map run to pause.
test("the player's send without the whole set changes nothing, also before the first map run", () => {
  const state = game({ stick: 2, berry: 6 });
  assertRefused(sendPlayer(state, onForest, 23), state);
});

test("„Restart” cuts the whole set by the backpack the next map run starts with", () => {
  const take = [entry("berry", 20)];
  const sent = sendTo(game({ berry: 40 }, { take })).state;
  // Fifteen went in, so 25 are left: enough for 15, short of the 20 the item on „Plecy” asks for.
  sent.team.chest.pieces.berry = 19;
  sent.run.character.gear.back = "hideCarrier";
  assertRefused(restart(sent), sent);
});

test("„Restart” cuts the whole set by the backpack of the map run's own character, wherever it stands in the team", () => {
  // decision: D-179 "„Restart” of a program with „Czekaj na komplet” asks for the whole set as a manual entry does"
  const take = [entry("berry", 20)];
  const team = createCharacter(game({ berry: 40 }, { take }), "Bo").state;
  const sent = send(team, { mapId: "forest", characterId: 2 }, 23).state;
  assert.equal(sent.run.character.id, 2, "precondition");
  // Enough for the 15 of the first character, short of the 20 the second asks for with its „Plecy”.
  sent.team.chest.pieces.berry = 19;
  sent.run.character.gear.back = "hideCarrier";
  assertRefused(restart(sent), sent);
});
