// The closing of the outings of a carried or reset game: what comes back from the manual map run and
// the earning loops, what is paid, and what finds no room in the chest (D-546).
import assert from "node:assert/strict";
import { test } from "node:test";
import { closedOutings } from "../../dist/browser/sim/closed-outings.js";
import {
  newBackpack,
  newGear,
  newGearPieces,
} from "../../dist/browser/sim/character.js";
import { createCharacter, send } from "../../dist/browser/sim/game.js";
import { startJourney } from "../../dist/browser/sim/journey.js";
import { startLoop } from "../../dist/browser/sim/loop.js";
import { newWear } from "../../dist/browser/sim/wear.js";
import { completedByAll, newKnowingGame } from "./understanding-fixture.mjs";

/** A real moment of the browser's clock, in ms. */
const T0 = 1_760_000_000_000;
/** The renewal of one spent use of the resurrection, 240 real minutes in ms (D-190). */
const RENEWAL_MS = 14_400_000;
const NOTHING = { counts: {}, pieces: [] };

const club = (damage) => ({
  kind: "club",
  numbers: { damage, blows: 20 },
  wear: 1,
});

/** Ala (1) and Ola (2) with Las solved and completed by both, the chest holding `chest`. */
function team(chest = {}) {
  let state = newKnowingGame();
  state = createCharacter(state, "Ala").state;
  state = createCharacter(state, "Ola").state;
  return completedByAll({
    ...state,
    solvedMaps: ["forestEdge", "forest", "forestDeep"],
    team: { ...state.team, chest: { pieces: chest } },
  });
}

/** `state` with Ala on a manual map run of Las whose character holds what `held` gives. */
function onRun(state, held = {}, run = {}) {
  const sent = send(state, { mapId: "forest", characterId: 1 }, T0).state;
  return {
    ...sent,
    run: {
      ...sent.run,
      ...run,
      character: { ...sent.run.character, ...held },
    },
  };
}

/** `state` with the character `id` on a journey whose character holds what `held` gives. */
function onJourney(state, id, held = {}, journey = {}) {
  const gone = startJourney(state, { characterId: id }, T0).state;
  assert.ok(gone.journey, "precondition: the character set off");
  return {
    ...gone,
    journey: {
      ...gone.journey,
      ...journey,
      character: { ...gone.journey.character, ...held },
    },
  };
}

/** `state` with the character `id` in an earning loop whose map run holds what `held` gives. */
function inLoop(state, id, held = {}, loop = {}, run = {}) {
  const started = startLoop(
    state,
    { mapId: "forest", characterId: id },
    T0,
  ).state;
  const made = started.loops[id];
  return {
    ...started,
    loops: {
      ...started.loops,
      [id]: {
        ...made,
        ...loop,
        run: {
          ...made.run,
          ...run,
          character: { ...made.run.character, ...held },
        },
      },
    },
  };
}

/** `state` with the team's character `id` changed by `change`. */
function changing(state, id, change) {
  return {
    ...state,
    team: {
      ...state.team,
      characters: state.team.characters.map((character) =>
        character.id === id ? { ...character, ...change } : character,
      ),
    },
  };
}

const backpack = (held) => ({ ...newBackpack(), ...held });
const gear = (held) => ({ ...newGear(), ...held });
const gearPieces = (held) => ({ ...newGearPieces(), ...held });
const characterOf = (closed, id) =>
  closed.team.characters.find((character) => character.id === id);

// decision: D-546 "The manual map run and the earning loops of a carried game (D-206) end: every character gets its gear back as at the end of a map run, the contents of each backpack go to the chest as far as it has room"
test("a map run going on with three sticks and room for two puts two in the chest and names one", () => {
  const state = onRun(team({ berry: 58 }), {
    backpack: backpack({ stick: 3 }),
  });
  const closed = closedOutings(state, NOTHING, T0);
  assert.deepEqual(closed.team.chest.pieces, { berry: 58, stick: 2 });
  assert.deepEqual(closed.lost, { stick: 1 });
});

// decision: D-546 "The manual map run and the earning loops of a carried game (D-206) end: every character gets its gear back as at the end of a map run, the contents of each backpack go to the chest as far as it has room, whatever the trip plan and the map's exit cap give"
test("a map run going on brings its whole backpack with an empty bring list and gives gear and wear back", () => {
  const state = onRun(
    team(),
    {
      backpack: backpack({ berry: 40, club: 1 }),
      backpackPieces: [club(7)],
      gear: gear({ mainHand: "club" }),
      gearPieces: gearPieces({ mainHand: club(9) }),
      wear: { ...newWear(), stoneKnife: 4 },
    },
    { bringPlan: [], practice: { gathering: 5 } },
  );
  const closed = closedOutings(state, NOTHING, T0);
  const ala = characterOf(closed, 1);
  assert.deepEqual(closed.team.chest.pieces, { berry: 40, club: 1 });
  assert.deepEqual(closed.team.chestPieces, [club(7)]);
  assert.equal(ala.gear.mainHand, "club");
  assert.deepEqual(ala.gearPieces.mainHand, club(9));
  assert.equal(ala.wear.stoneKnife, 4);
  assert.deepEqual(closed.lost, {});
  // The practice of a manual map run going on is lost.
  assert.deepEqual(ala.skills, state.team.characters[0].skills);
});

// decision: D-546 "A manual map run that had already ended in a completion or a death gives nothing back a second time, and a completion or a death not yet settled is settled first, at the moment of the carrying."
test("a completed map run gives nothing back and its unsettled completion returns a use", () => {
  const state = onRun(
    team({ berry: 1 }),
    { backpack: backpack({ stick: 3 }), gear: gear({ mainHand: "stick" }) },
    { completion: { minute: 10 }, solvedMapRun: false },
  );
  const spent = {
    ...state,
    team: {
      ...state.team,
      resurrectionUsesSpent: 1,
      resurrectionNextReturnAtMs: T0 + RENEWAL_MS,
    },
  };
  const closed = closedOutings(spent, NOTHING, T0);
  assert.deepEqual(closed.team.chest.pieces, { berry: 1 });
  assert.equal(characterOf(closed, 1).gear.mainHand, null);
  assert.equal(closed.team.resurrectionUsesSpent, 0);
  assert.equal(closed.team.resurrectionNextReturnAtMs, null);
});

// decision: D-546 "A manual map run that had already ended in a completion or a death gives nothing back a second time, and a completion or a death not yet settled is settled first, at the moment of the carrying."
test("a death not yet settled is settled at the given moment and the backpack stays lost", () => {
  const practised = changing(team(), 1, {
    skills: { ...team().team.characters[0].skills, gathering: practice(1) },
  });
  const state = onRun(
    practised,
    { backpack: backpack({ stick: 3 }), gear: gear({ mainHand: "stick" }) },
    { death: { minute: 3, cause: "cold" } },
  );
  const closed = closedOutings(state, NOTHING, T0);
  assert.equal(closed.team.resurrectionUsesSpent, 1);
  assert.equal(closed.team.resurrectionNextReturnAtMs, T0 + RENEWAL_MS);
  assert.equal(characterOf(closed, 1).gear.mainHand, "stick");
  assert.deepEqual(closed.team.chest.pieces, {});

  const settled = closedOutings(
    {
      ...state,
      run: {
        ...state.run,
        deathSettlement: { kind: "resurrectionUsed", usesSpent: 1 },
      },
    },
    NOTHING,
    T0,
  );
  assert.equal(settled.team.resurrectionUsesSpent, 0);
  assert.equal(characterOf(settled, 1).gear.mainHand, null);
});

/** A skill with `points` of practice and no rank. */
function practice(points) {
  return { practice: points, ranks: {} };
}

// decision: D-546 "The manual map run and the earning loops of a carried game (D-206) end: every character gets its gear back as at the end of a map run, the contents of each backpack go to the chest as far as it has room, whatever the trip plan and the map's exit cap give, and each loop pays the practice waiting in it, that of its map run going on included"
test("a loop pays its waiting practice with that of its run and gives gear and backpack back", () => {
  const skills = { gathering: practice(10) };
  const started = inLoop(
    changing(team(), 2, { skills }),
    2,
    {
      backpack: backpack({ berry: 4 }),
      gear: gear({ mainHand: "stick" }),
    },
    { practice: { gathering: 3 } },
    { practice: { gathering: 2 } },
  );
  const closed = closedOutings(started, NOTHING, T0);
  assert.equal(characterOf(closed, 2).skills.gathering.practice, 15);
  assert.equal(characterOf(closed, 2).gear.mainHand, "stick");
  assert.deepEqual(closed.team.chest.pieces, { berry: 4 });
});

test("a loop whose run ended in a death pays only the practice of its finished runs", () => {
  const skills = { gathering: practice(10) };
  const state = inLoop(
    changing(team(), 2, { skills }),
    2,
    {},
    { practice: { gathering: 3 } },
    { practice: { gathering: 2 }, death: { minute: 3, cause: "cold" } },
  );
  const closed = closedOutings(state, NOTHING, T0);
  assert.equal(characterOf(closed, 2).skills.gathering.practice, 13);
});

test("practice that would pass the largest safe integer stops at it", () => {
  const skills = { gathering: practice(Number.MAX_SAFE_INTEGER - 1) };
  const state = inLoop(
    changing(team(), 2, { skills }),
    2,
    {},
    { practice: { gathering: Number.MAX_SAFE_INTEGER } },
    { practice: { gathering: 5 } },
  );
  const closed = closedOutings(state, NOTHING, T0);
  assert.equal(
    characterOf(closed, 2).skills.gathering.practice,
    Number.MAX_SAFE_INTEGER,
  );
});

test("what two backpacks lose of one item is named with a count that stops at the largest safe integer", () => {
  let state = inLoop(team({ berry: 60 }), 1, {
    backpack: backpack({ stick: Number.MAX_SAFE_INTEGER }),
  });
  state = inLoop(state, 2, { backpack: backpack({ stick: 3 }) });
  const closed = closedOutings(state, NOTHING, T0);
  assert.deepEqual(closed.lost, { stick: Number.MAX_SAFE_INTEGER });
});

// decision: D-546 "The chest takes first the gear that finds no place on a character, then the backpack of the manual map run, then that of a journey, then those of the loops in the order of the characters"
test("room goes to the given gear and changed slots, then the manual backpack, then the loops in order", () => {
  let state = onRun(team({ berry: 55 }), {
    backpack: backpack({ moss: 2 }),
  });
  state = createCharacter(state, "Ela").state;
  state = completedByAll(state);
  // Ela's loop starts before Ola's: the order is the team's, not the order of the starts.
  state = inLoop(state, 3, { backpack: backpack({ stone: 2 }) });
  state = inLoop(state, 2, {
    backpack: backpack({ fiber: 2 }),
    gear: gear({ mainHand: "stick" }),
  });
  state = changing(state, 2, { changedSlots: ["mainHand"] });
  const closed = closedOutings(state, { counts: { rope: 1 }, pieces: [] }, T0);
  // Room for 5: the given rope, Ola's stick of the changed slot, 2 moss, 1 of Ola's fiber.
  assert.deepEqual(closed.team.chest.pieces, {
    berry: 55,
    rope: 1,
    stick: 1,
    moss: 2,
    fiber: 1,
  });
  assert.deepEqual(closed.lost, { fiber: 1, stone: 2 });
  assert.equal(characterOf(closed, 2).gear.mainHand, null);
  assert.deepEqual(characterOf(closed, 2).changedSlots, []);
});

// decision: D-546 "The chest takes first the gear that finds no place on a character, then the backpack of the manual map run, then that of a journey, then those of the loops in the order of the characters"
test("the backpack of a journey enters the chest after that of the manual map run and before those of the loops", () => {
  let state = onRun(team({ berry: 55 }), {
    backpack: backpack({ moss: 2 }),
  });
  state = completedByAll(createCharacter(state, "Ela").state);
  state = inLoop(state, 2, { backpack: backpack({ fiber: 2 }) });
  state = onJourney(state, 3, { backpack: backpack({ stone: 4 }) });
  const closed = closedOutings(state, NOTHING, T0);
  assert.deepEqual(closed.team.chest.pieces, { berry: 55, moss: 2, stone: 3 });
  assert.deepEqual(closed.lost, { stone: 1, fiber: 2 });
});

// decision: D-546 "A journey that goes on ends at the carrying as a safe return to the camp, with both records raised, its practice paid, the camp tile's too if saved before the records, and no use of the resurrection taken"
test("a journey that goes on gives its gear back, its whole backpack whatever „Wynieś” says, and no practice", () => {
  const state = onJourney(
    team(),
    1,
    {
      backpack: backpack({ berry: 3, club: 1 }),
      backpackPieces: [club(7)],
      gear: gear({ mainHand: "club" }),
      gearPieces: gearPieces({ mainHand: club(9) }),
    },
    { bringPlan: [], practice: { exploration: 5 } },
  );
  const closed = closedOutings(state, NOTHING, T0);
  const ala = characterOf(closed, 1);
  assert.deepEqual(closed.team.chest.pieces, { berry: 3, club: 1 });
  assert.deepEqual(closed.team.chestPieces, [club(7)]);
  assert.deepEqual(ala.gearPieces.mainHand, club(9));
  assert.deepEqual(ala.skills, state.team.characters[0].skills);
  assert.equal(closed.team.resurrectionUsesSpent, 0);
});

// invariant: death-settled-once
test("a journey that returned or whose death is settled gives nothing at its closing, and a death not settled is settled on the team the run left", () => {
  const held = { backpack: backpack({ stone: 4 }) };
  const death = { minute: 0, cause: "cold" };
  const ends = {
    returned: { completion: { minute: 0 }, deposited: [] },
    "settled before": {
      death,
      deathSettlement: { kind: "resurrectionUsed", usesSpent: 1 },
    },
  };
  for (const [name, end] of Object.entries(ends)) {
    const state = onJourney(team(), 1, held, end);
    const closed = closedOutings(state, NOTHING, T0);
    assert.deepEqual(closed.team, state.team, name);
    assert.deepEqual(closed.lost, {}, name);
  }
  // Both die: each death takes a use of its own.
  const practised = (state, id) => {
    const { skills } = state.team.characters.find((each) => each.id === id);
    const exploration = { ...skills.exploration, practice: 50 };
    return changing(state, id, { skills: { ...skills, exploration } });
  };
  let state = practised(practised(team(), 1), 2);
  state = onRun(state, held, { death });
  state = onJourney(state, 2, held, { death });
  const closed = closedOutings(state, NOTHING, T0);
  assert.equal(closed.team.resurrectionUsesSpent, 2);
  assert.deepEqual(closed.team.chest.pieces, {});
  assert.deepEqual(closed.lost, {});
});

test("a chest over its capacity takes nothing and loses nothing", () => {
  const state = onRun(team({ berry: 70 }), {
    backpack: backpack({ stick: 1 }),
  });
  const closed = closedOutings(state, NOTHING, T0);
  assert.deepEqual(closed.team.chest.pieces, { berry: 70 });
  assert.deepEqual(closed.lost, { stick: 1 });
});

test("pieces kept one by one go in first come, as far as there is room", () => {
  const state = onRun(team({ berry: 59 }), {
    backpack: backpack({ club: 2 }),
    backpackPieces: [club(7), club(9)],
  });
  const closed = closedOutings(state, NOTHING, T0);
  assert.deepEqual(closed.team.chestPieces, [club(7)]);
  assert.deepEqual(closed.lost, { club: 1 });
});

// decision: D-546 "An outing of a character that was itself lost gives its gear and its backpack to the chest and pays no practice"
test("an outing of a character the team lost gives its gear and backpack to the chest", () => {
  let state = onRun(team(), {
    backpack: backpack({ moss: 1 }),
    gear: gear({ mainHand: "club" }),
    gearPieces: gearPieces({ mainHand: club(7) }),
  });
  state = inLoop(
    state,
    2,
    { backpack: backpack({ stone: 1 }), gear: gear({ pocket1: "bandage" }) },
    { practice: { gathering: 3 } },
  );
  const lost = { ...state, team: { ...state.team, characters: [] } };
  const closed = closedOutings(lost, NOTHING, T0);
  assert.deepEqual(closed.team.chest.pieces, {
    club: 1,
    bandage: 1,
    moss: 1,
    stone: 1,
  });
  assert.deepEqual(closed.team.chestPieces, [club(7)]);
  assert.deepEqual(closed.team.characters, []);
});

test("a lost character's run that ended in an unsettled death gives its gear and no backpack", () => {
  const state = onRun(
    team(),
    {
      backpack: backpack({ moss: 1 }),
      gear: gear({ mainHand: "stick" }),
    },
    { death: { minute: 3, cause: "cold" } },
  );
  const lost = { ...state, team: { ...state.team, characters: [] } };
  const closed = closedOutings(lost, NOTHING, T0);
  assert.deepEqual(closed.team.chest.pieces, { stick: 1 });
});

test("with no outing the given gear alone goes to the chest and the state is not changed", () => {
  const state = team({ berry: 1 });
  const before = structuredClone(state);
  const closed = closedOutings(
    state,
    { counts: { club: 1 }, pieces: [club(3)] },
    T0,
  );
  assert.deepEqual(closed.team.chest.pieces, { berry: 1, club: 1 });
  assert.deepEqual(closed.team.chestPieces, [club(3)]);
  assert.deepEqual(state, before);
});

/** Ala on a journey that reached 6 tiles and holds practice, her records standing at 4 and 2. */
function onPaidJourney() {
  const state = onJourney(
    changing(team(), 1, { farthest: 4, farthestReturn: 2 }),
    1,
    {},
    { farthest: 6, practice: { exploration: 3 } },
  );
  return state;
}

const held = (closed, id) => {
  const { farthest, farthestReturn, skills } = characterOf(closed, id);
  return [farthest, farthestReturn, skills.exploration.practice];
};

// decision: D-1530 "A journey going on when a saved game state is carried to a new version (D-206) ends as if the character had returned: with its loot, its practice and both its records."
test("the journey the carrying ends pays its practice and raises both records of its character", () => {
  const closed = closedOutings(onPaidJourney(), NOTHING, T0, 1);
  assert.deepEqual(held(closed, 1), [6, 6, 3]);
  assert.deepEqual(held(closed, 2), [0, 0, 0]);
});

// decision: D-1530 "A reset (D-402) closes a journey as it closes a manual map run, with no practice and no record of a return."
test("a journey a reset ends pays no practice and raises no record", () => {
  const closed = closedOutings(onPaidJourney(), NOTHING, T0);
  assert.deepEqual(held(closed, 1), [4, 2, 0]);
});
