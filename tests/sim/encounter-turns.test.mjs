// D-71, D-141: the turns of an attack under way, read ahead, are those the game resolves in M+5.
import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  advanceMinutes,
  createCharacter,
  send,
  setPaused,
  setProgram,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { switchProgram } from "../../dist/browser/sim/programs.js";
import { encounterTurns } from "../../dist/browser/sim/run-readouts.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { programFromRules } from "./program-fixture.mjs";
import { newKnowingGame } from "./understanding-fixture.mjs";

const ALWAYS = { kind: "always" };
const KICK = programFromRules({ condition: ALWAYS, action: { kind: "kick" } });
const DODGE = programFromRules({
  condition: ALWAYS,
  action: { kind: "dodge" },
});
// This real generator state draws 0.0074537..., below every chance of attack used here.
const HIT = 35;
const SAVED_MS = 1_760_000_000_000;
/** A map each creature attacks on; a creature added to the data needs its row here. */
const MAP_OF = {
  wolf: "forestDeep",
  bear: "forestLair",
  fox: "forestRavine",
};

/**
 * The game in the minute M of an attack on `mapId`, the program `program` running, M being one
 * minute after `before`, a minute past the cooldown of the map.
 */
function attacked(
  program = KICK,
  mapId = "forestDeep",
  before = MAPS[mapId].attackers[0].cooldownMinutes,
) {
  const game = setProgram(
    createCharacter(
      { ...newKnowingGame(), solvedMaps: Object.keys(MAPS) },
      "Ala",
    ).state,
    program,
  ).state;
  const sent = send(game, { mapId, characterId: 1 }, 1000).state;
  const state = advanceMinutes(
    {
      ...sent,
      run: {
        ...sent.run,
        minute: before,
        longestStreak: before,
        minutesByAction: { ...sent.run.minutesByAction, wait: before },
        attackRandom: HIT,
        current: {
          activity: { kind: "rule", ruleId: 1, action: { kind: "explore" } },
          startMinute: before - 5,
          endMinute: before + 30,
          stepTo: null,
        },
      },
    },
    1,
  ).state;
  assert.equal(state.run.activeCombat?.attackMinute, before + 1);
  return state;
}

/** What the game itself resolves the attack under way to, by passing its minutes. */
function played(state) {
  const {
    state: after,
    events,
    gearAfterTurns,
  } = advanceMinutes(
    state,
    state.run.activeCombat.resolveMinute - state.run.minute,
  );
  const { result } = after.run.lastCombat;
  assert.ok(result, "precondition: the game resolved the turns");
  assert.deepEqual(
    events.flatMap((e) => (e.kind === "combatExchange" ? [e.exchange] : [])),
    result.exchanges,
  );
  return { kind: "turns", result, gearAfterTurns };
}

/** The turns resolved on the map run as it stands, its remaining minutes not passed. */
function withoutTheMinutes(state) {
  return resolveCombat(
    state.run,
    state.run.activeCombat.creatureId,
    state.run.copy.program,
  );
}

/** Each minute of the attack from the one `state` stands in through the last before the turns. */
function* minutesOfAttack(state) {
  for (let at = state; at.run.activeCombat; at = advanceMinutes(at, 1).state)
    yield at;
}

test("every creature of the game has the turns the game resolves, from the attack on", () => {
  // decision: D-141 "An encounter is scheduled for five game minutes after its attack minute M, with its turns resolved together in M+5 using the program as it stands then, unless the map run completes earlier as D-71 gives, and the player reads their record afterwards"
  assert.deepEqual(Object.keys(CREATURES).sort(), Object.keys(MAP_OF).sort());
  for (const [creature, mapId] of Object.entries(MAP_OF)) {
    const state = attacked(KICK, mapId);
    assert.equal(state.run.activeCombat.creatureId, creature);
    const expected = played(state);
    const asked = [...minutesOfAttack(state)];
    assert.equal(asked.length, 5, creature);
    for (const at of [...asked, setPaused(state, true).state]) {
      const before = structuredClone(at);
      assert.deepEqual(encounterTurns(at), expected, creature);
      assert.deepEqual(at, before, creature);
    }
  }
});

test("a rule asking about the campfire reads it as the minutes of the attack leave it", () => {
  const program = programFromRules(
    {
      condition: { kind: "campfireLeftBelow", value: 8 },
      action: { kind: "kick" },
    },
    { condition: ALWAYS, action: { kind: "dodge" } },
  );
  const state = attacked(program);
  state.run.campfires = [{ at: state.run.character.at, minutesLeft: 10 }];
  const expected = played(state);
  assert.notDeepEqual(
    expected.result.exchanges,
    withoutTheMinutes(state).exchanges,
    "precondition: the answer changes during the attack",
  );
  assert.deepEqual(encounterTurns(state), expected);
});

test("a rule asking about a resource reads it as the renewal of the attack leaves it", () => {
  const program = programFromRules(
    {
      condition: { kind: "hereBelow", resource: "stick", value: 1 },
      action: { kind: "dodge" },
    },
    { condition: ALWAYS, action: { kind: "kick" } },
  );
  // Attack at 208: the sticks of Las — głębiej renew at 210, before the turns at 213.
  const state = attacked(program, "forestDeep", 207);
  // The condition reads the stock of a revealed tile.
  state.run.tiles = state.run.tiles.map((tile) => ({
    ...tile,
    revealed: true,
    stock: { ...tile.stock, stick: 0 },
  }));
  const expected = played(state);
  assert.notDeepEqual(
    expected.result.exchanges,
    withoutTheMinutes(state).exchanges,
    "precondition: the answer changes during the attack",
  );
  assert.deepEqual(encounterTurns(state), expected);
});

test("a change of the rules or of the program in an attack gives the whole encounter anew", () => {
  // decision: D-830 "It reads them from a function of the simulation that gives, at the attack, the turns the fight resolves to with the program as it stands, computed anew after every change of the program"
  // decision: D-141 "Editing the program during the encounter leaves its resolution minute, attack generator and cooldown intact, and resets solving progress as D-131 gives."
  const state = advanceMinutes(attacked(KICK), 2).state;
  const before = encounterTurns(state);
  const listed = {
    ...state,
    programs: [
      ...state.programs,
      { id: 2, name: "Unik", program: DODGE, contentRevision: 0 },
    ],
    nextProgramId: 3,
  };
  for (const [change, changed] of [
    ["rules", setProgram(state, DODGE).state],
    ["program", switchProgram(listed, 2).state],
  ]) {
    const expected = played(changed);
    assert.notDeepEqual(expected, before, change);
    assert.deepEqual(encounterTurns(changed), expected, change);
  }
});

test("a game saved and loaded in an attack gives the same turns", () => {
  const state = advanceMinutes(attacked(), 2).state;
  const expected = played(state);
  const loaded = loadSavedGame(
    JSON.parse(JSON.stringify(savedGame(withSaveTime(state, SAVED_MS)))),
  );
  assert.equal(loaded.ok, true);
  assert.deepEqual(encounterTurns(loaded.state), expected);
});

test("a discovery within the attack does not stop the reading short of the turns", () => {
  const state = attacked();
  // A chilled body and a condition the chill reveals not yet held: the next minute discovers it.
  state.run.body = { ...state.run.body, temperature: 30 };
  state.understanding = {
    ...state.understanding,
    conditions: state.understanding.conditions.filter(
      (condition) => condition !== "temperatureBelow",
    ),
  };
  const stopped = advanceMinutes(state, 5).state;
  assert.equal(stopped.run.minute, state.run.minute + 1, "precondition");
  assert.deepEqual(encounterTurns(state), played(stopped));
});

/** An attack in Las — głębiej, two beaten attacks held and the streak short of 540 by `short`. */
function nearSolving(short) {
  const state = attacked();
  state.run.defeatedAttacks = 2;
  state.run.streak = 540 - short;
  state.run.longestStreak = 540 - short;
  return state;
}

test("no turns take place where the map is solved before the last minute of the attack", () => {
  // decision: D-71 "In each game minute of combat the body, the return of nature energy and Otulina stand still, the streak grows, burning loses a minute and tiles renew, then in the last combat minute all combat turns resolve and take the nature energy of the combat spells they carry out, the creature's blows counting against Otulina with „Druga skóra”, their result and cooldown are recorded, a creature defeated in those turns adds a beaten attack and death ends the run before completion is checked; completion is checked in the earlier combat minutes too and ends the encounter with its attack description and no turns or outcome"
  const state = nearSolving(3);
  const after = advanceMinutes(state, 5).state;
  assert.equal(after.run.lastCombat.result, null, "precondition");
  assert.deepEqual(encounterTurns(state), { kind: "mapSolvedFirst" });
  assert.deepEqual(encounterTurns(after), { kind: "noEncounter" });
});

test("the turns take place where the map is solved in the last minute of the attack", () => {
  // decision: D-71 "In each game minute of combat the body, the return of nature energy and Otulina stand still, the streak grows, burning loses a minute and tiles renew, then in the last combat minute all combat turns resolve and take the nature energy of the combat spells they carry out, the creature's blows counting against Otulina with „Druga skóra”, their result and cooldown are recorded, a creature defeated in those turns adds a beaten attack and death ends the run before completion is checked; completion is checked in the earlier combat minutes too and ends the encounter with its attack description and no turns or outcome"
  const state = nearSolving(5);
  const expected = played(state);
  assert.ok(advanceMinutes(state, 5).state.run.completion, "precondition");
  assert.deepEqual(encounterTurns(state), expected);
});

test("a change of the rules that resets the solving progress brings the turns back", () => {
  // decision: D-131 "Of the edits of the copy a map run carries out, an edit after which the copy's rules or rule groups differ from those before it, the discard of the copy's unsaved changes included, sets"
  const changed = setProgram(nearSolving(3), DODGE).state;
  assert.deepEqual(encounterTurns(changed), played(changed));
});

test("no turns are given while no attack is under way", () => {
  const state = attacked();
  assert.deepEqual(encounterTurns(advanceMinutes(state, 5).state), {
    kind: "noEncounter",
  });
  assert.deepEqual(encounterTurns({ ...state, run: null }), {
    kind: "noEncounter",
  });
});

/** The attack under way, its end moved to `resolveMinute`, as a save changed by hand holds it. */
function endingAt(state, resolveMinute) {
  return {
    ...state,
    run: {
      ...state.run,
      activeCombat: { ...state.run.activeCombat, resolveMinute },
    },
  };
}

test("no turns are counted yet for a fight that ends farther away than a fight lasts", () => {
  // decision: D-830 "An attack whose end lies farther ahead than a fight lasts, which only a saved game state changed by hand holds (D-386), gets no turns from that function."
  const state = attacked();
  // A fight lasts five game minutes, so an end six minutes ahead is one too far.
  assert.deepEqual(encounterTurns(endingAt(state, state.run.minute + 6)), {
    kind: "notYet",
  });
});

test("a loaded save whose fight ends at a very far minute loads and is answered at once", () => {
  const state = endingAt(attacked(), Number.MAX_SAFE_INTEGER);
  const loaded = loadSavedGame(
    JSON.parse(JSON.stringify(savedGame(withSaveTime(state, SAVED_MS)))),
  );
  assert.equal(loaded.ok, true);
  // Passing the minutes up to the end of this fight would never finish.
  assert.deepEqual(encounterTurns(loaded.state), { kind: "notYet" });
});

test("the turns of one state are counted once", () => {
  const state = attacked();
  assert.equal(encounterTurns(state), encounterTurns(state));
});
