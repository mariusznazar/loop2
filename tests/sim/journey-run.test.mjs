// The course of a journey, from the start at the camp to its end: the world of its seed, the order of a
// minute at the border of two lands, the return to the camp with the loot, a death, „Zakończ”,
// „Restart”, „Pauza” and the pause of a discovery. The worlds are those of the seeds written here, and
// each test that rests on one checks first that the world still draws what the test needs.
import assert from "node:assert/strict";
import { test } from "node:test";
import { bodyMinute } from "../../dist/browser/sim/body.js";
import { newGear } from "../../dist/browser/sim/character.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { setProgram } from "../../dist/browser/sim/game.js";
import {
  advanceJourney,
  endJourney,
  passJourneyTime,
  restartJourney,
  setJourneyPaused,
  settleJourneyDeath,
  startJourney,
} from "../../dist/browser/sim/journey.js";
import { journeyTile } from "../../dist/browser/sim/journey-tiles.js";
import { isRevealed } from "../../dist/browser/sim/journey-world.js";
import { actionRefusal, judgeProgram } from "../../dist/browser/sim/program.js";
import { suppressedHere } from "../../dist/browser/sim/surroundings.js";
import {
  characterReach,
  newUnderstanding,
} from "../../dist/browser/sim/understanding.js";
import {
  aboutToEnter,
  always,
  atCamp,
  nobodyAttacks,
  practised,
  rule,
  setOff,
  T,
  toItsEnd,
  tripProgram,
  withJourney,
} from "./journey-fixture.mjs";

const CAMP = { q: 0, r: 0 };
const EXPLORE = { kind: "explore" };
const WANDER = { kind: "wander" };
const TO_CAMP = { kind: "walkToCamp" };
const WRAP = { kind: "wrap" };
const fewer = (item, value) => ({ kind: "itemBelow", item, value });
const enough = (item, value) => ({ ...fewer(item, value), opposite: true });
const gather = (resource) => ({ kind: "gather", resource });

/** Gathers moss and berries on the way, eats, and goes back to the camp with three pieces of moss. */
const THERE_AND_BACK = tripProgram(
  { bring: [{ item: "moss", count: 9 }] },
  rule(enough("moss", 3), TO_CAMP),
  always(EXPLORE),
  rule({ kind: "satietyBelow", value: 60 }, { kind: "eat", item: "berry" }),
  rule(fewer("moss", 3), gather("moss")),
  rule(fewer("berry", 6), gather("berry")),
  always(WANDER),
);
/** The real moment whose seed leads that program over the border of two lands and back. */
const OVER_THE_BORDER = T + 120_000;

/** The farthest tile from the camp, in tiles of the hex grid, that the character of `states` stood on. */
const farthestOf = (states) =>
  Math.max(
    ...states.map(({ journey }) => {
      const { q, r } = journey.character.at;
      return (Math.abs(q) + Math.abs(r) + Math.abs(q + r)) / 2;
    }),
  );

const landOf = ({ journey }) =>
  journeyTile(journey.seed, journey.character.at).land;

test("a program leads the character from the camp over the border of two lands and back, and its loot goes to the chest", (t) => {
  // decision: D-1530 "A journey ends well only when the character walks back to the camp, any step onto the tile of the camp ending it, and each such return brings its loot to the chest."
  nobodyAttacks(t);
  // decision: D-71 "On a journey the return to the camp is checked in place of completion, so a death of cold or hunger in that game minute is a death."
  // decision: D-1010 "After a journey that ended with the return to the camp, „Zakończ” brings the character back with the satiety and nature energy at the end of the journey."
  const start = atCamp(THERE_AND_BACK, { moss: 1 });
  const gone = setOff(start, OVER_THE_BORDER);
  const { states, events, last } = toItsEnd(gone);
  assert.ok(
    states.some((state) => landOf(state) !== "forest"),
    "precondition: the journey leaves the land of its start",
  );
  const { journey } = last;
  assert.deepEqual(journey.character.at, CAMP);
  assert.equal(journey.death, null);
  assert.deepEqual(journey.completion, { minute: journey.minute });
  assert.deepEqual(events.at(-1), {
    kind: "returnedToCamp",
    minute: journey.minute,
  });
  const brought = journey.character.backpack;
  assert.equal(brought.moss, 3);
  assert.ok(brought.berry > 0, "precondition: a thing off the list „Wynieś”");
  assert.deepEqual(journey.deposited, [{ item: "moss", count: 3 }]);
  assert.equal(last.team.chest.pieces.moss, 4);
  assert.equal(last.team.chest.pieces.berry ?? 0, 0, "the rest is lost");

  // The return solves no map and gives back no use of the resurrection; it pays the practice of the
  // journey and raises both records of its character alone.
  assert.ok(Object.keys(journey.practice).length > 0, "precondition: practice");
  const farthest = farthestOf(states);
  const [ala, ola] = start.team.characters;
  const skills = Object.fromEntries(
    Object.entries(ala.skills).map(([id, held]) => [
      id,
      { ...held, practice: held.practice + (journey.practice[id] ?? 0) },
    ]),
  );
  assert.deepEqual(last.team.characters, [
    { ...ala, skills, farthest, farthestReturn: farthest },
    ola,
  ]);
  assert.deepEqual(last.solvedMaps, start.solvedMaps);
  assert.equal(
    last.team.resurrectionUsesSpent,
    start.team.resurrectionUsesSpent,
  );
  assert.equal(advanceJourney(last, 5).state, last, "no minute after the end");

  const ended = endJourney(last);
  assert.deepEqual(ended.events, [{ kind: "journeyEnded" }]);
  assert.equal(ended.state.journey, undefined);
  const { satiety, natureEnergy } = ended.state.camp.characters[1];
  assert.notEqual(satiety, 100);
  assert.deepEqual(
    { satiety, natureEnergy },
    { satiety: journey.body.satiety, natureEnergy: journey.natureEnergy },
  );
  assert.equal(ended.state.team.chest.pieces.moss, 4, "paid in once");
});

test("a step of „Wędruj” onto the camp tile ends the journey, and the chest takes of „Wynieś” what it has room for", () => {
  // decision: D-1530 "A journey ends well only when the character walks back to the camp, any step onto the tile of the camp ending it, and each such return brings its loot to the chest."
  const full = atCamp(THERE_AND_BACK);
  const heap = setOff(full);
  const { character, minute } = heap.journey;
  const loaded = withJourney(aboutToEnter(heap, 1, { q: 1, r: 0 }, CAMP), {
    character: {
      ...character,
      at: { q: 1, r: 0 },
      backpack: { ...character.backpack, moss: 5 },
    },
  });
  const chest = { ...full.team.chest, pieces: { stick: 58 } };
  const crowded = { ...loaded, team: { ...loaded.team, chest } };
  assert.equal(
    crowded.journey.current.activity.action.kind,
    "wander",
    "precondition: the step is one of „Wędruj”",
  );
  const { state } = advanceJourney(crowded, 1);
  assert.deepEqual(state.journey.completion, { minute: minute + 1 });
  // The chest has 60 places, so two pieces of the five fit.
  assert.equal(state.team.chest.pieces.moss, 2);
  assert.deepEqual(state.journey.deposited, [{ item: "moss", count: 2 }]);
});

test("a program that never turns back leads to a death, which costs what a death on a map costs", (t) => {
  nobodyAttacks(t);
  // decision: D-190 "The death of a character with practice uses up one use while any is left"
  // decision: D-1010 "After a death on a journey, or „Zakończ” before its end, the character comes back with those it left the camp with."
  const start = practised(
    atCamp(
      tripProgram(
        {
          take: [{ item: "stick", count: 4 }],
          bring: [{ item: "stick", count: 4 }],
        },
        always(WANDER),
      ),
      { stick: 5 },
    ),
  );
  const before = {
    ...start,
    camp: {
      ...start.camp,
      characters: {
        1: { ...campEntry(start), satiety: 55, natureEnergy: 10 },
      },
    },
  };
  const { states, last, events } = toItsEnd(setOff(before));
  assert.equal(last.journey.death.cause, "cold");
  assert.equal(events.at(-1).kind, "characterDied");
  assert.equal(last.journey.completion, null);

  const settled = settleJourneyDeath(last, T + 5).state;
  assert.deepEqual(settled.journey.deathSettlement, {
    kind: "resurrectionUsed",
    usesSpent: 1,
  });
  assert.equal(settled.team.resurrectionUsesSpent, 1);
  assert.equal(settled.team.chest.pieces.stick, 1, "the backpack is lost");
  const [ala0, ola0] = start.team.characters;
  assert.deepEqual(settled.team.characters, [
    { ...ala0, farthest: farthestOf(states) },
    ola0,
  ]);
  assert.equal(settleJourneyDeath(settled, T + 9).state, settled, "once");

  const { satiety, natureEnergy } =
    endJourney(settled).state.camp.characters[1];
  assert.deepEqual(
    { satiety, natureEnergy },
    { satiety: 55, natureEnergy: 10 },
  );

  const usesGone = {
    ...last,
    team: {
      ...last.team,
      resurrectionUsesSpent: 3,
      resurrectionNextReturnAtMs: T + 9_000_000,
    },
  };
  const lost = settleJourneyDeath(usesGone, T + 5).state;
  assert.equal(lost.journey.deathSettlement.kind, "progressLost");
  const [ala] = lost.team.characters;
  assert.ok(Object.values(ala.skills).every(({ practice }) => practice === 0));
  assert.deepEqual(ala.gear, newGear());
  // „Restart” then sets off with what the death left, not with the skills the journey set off with.
  const again = restartJourney(lost, T + 10).state.journey;
  assert.deepEqual(again.character.skills, ala.skills);
});

/** `state` with a journey of character 2 that wears a stick, a minute before it enters the camp tile. */
function olaBesideTheCamp(state) {
  const gone = aboutToEnter(setOff(state, T, 2), 1, { q: 1, r: 0 }, CAMP);
  const { character } = gone.journey;
  const gear = { ...character.gear, mainHand: "stick" };
  return withJourney(gone, { character: { ...character, gear } });
}

test("the return leaves the gear at the character of the journey, and „Restart” sends that very one off again", () => {
  const start = practised(atCamp(THERE_AND_BACK));
  const { state } = advanceJourney(olaBesideTheCamp(start), 1);
  assert.ok(state.journey.completion, "precondition: the return");
  const [ala, ola] = state.team.characters;
  assert.equal(ola.gear.mainHand, "stick");
  assert.deepEqual(ala, start.team.characters[0]);
  assert.deepEqual(endJourney(state).state.team.characters, [ala, ola]);

  const again = restartJourney(state, T + 1);
  const { journey } = again.state;
  assert.equal(journey.character.id, 2);
  assert.equal(journey.character.gear.mainHand, "stick");
  assert.deepEqual(again.events.slice(0, 2), [
    { kind: "journeyEnded" },
    { kind: "journeyStarted", seed: journey.seed },
  ]);
});

test("a death with no use of the resurrection left takes the gear of the journey's character alone, and neither „Zakończ” nor „Restart” gives it back", () => {
  const start = practised(atCamp(THERE_AND_BACK));
  const dying = withJourney(olaBesideTheCamp(start), {
    body: { temperature: 30, satiety: 50, health: 0.1 },
  });
  const usesGone = {
    ...dying,
    team: {
      ...dying.team,
      resurrectionUsesSpent: 3,
      resurrectionNextReturnAtMs: T + 9_000_000,
    },
  };
  const { state: died } = advanceJourney(usesGone, 1);
  const lost = settleJourneyDeath(died, T + 5).state;
  assert.equal(lost.journey.deathSettlement?.kind, "progressLost");
  const [ala, ola] = lost.team.characters;
  assert.deepEqual(ala, start.team.characters[0]);
  assert.ok(Object.values(ola.skills).every(({ practice }) => practice === 0));
  assert.deepEqual(ola.gear, newGear());
  assert.deepEqual(endJourney(lost).state.team.characters, [ala, ola]);
  const again = restartJourney(lost, T + 10).state;
  assert.deepEqual(again.team.characters, [ala, ola]);
  assert.equal(again.journey.character.id, 2);
  assert.deepEqual(again.journey.character.gear, newGear());
});

function campEntry(state) {
  return {
    satiety: 100,
    natureEnergy: 100,
    seed: 1,
    pieceRandom: 11,
    flintRandom: 13,
    cookingRandom: 12,
    dressingRandom: 14,
    dish: null,
    current: null,
    stop: null,
    ...state.camp.characters[1],
  };
}

test("a death of cold or hunger in the minute of the entry onto the camp tile is a death", () => {
  // decision: D-71 "On a journey the return to the camp is checked in place of completion, so a death of cold or hunger in that game minute is a death."
  const gone = setOff(practised(atCamp(THERE_AND_BACK)));
  const entering = aboutToEnter(gone, 1, { q: 1, r: 0 }, CAMP);
  for (const [cause, body] of [
    ["cold", { temperature: 30, satiety: 50, health: 0.1 }],
    ["hunger", { temperature: 37, satiety: 10, health: 0.1 }],
  ]) {
    const { state } = advanceJourney(withJourney(entering, { body }), 1);
    assert.equal(state.journey.death?.cause, cause);
    assert.equal(state.journey.completion, null);
    assert.equal(state.journey.deposited, null);
  }

  const alive = withJourney(entering, {
    body: { temperature: 30, satiety: 50, health: 50 },
  });
  const back = advanceJourney(alive, 1).state.journey;
  assert.equal(back.death, null);
  assert.ok(back.completion);
});

// Seed 1: a tile of Las beside one of Pustkowie and one beside Martwa strefa.
const SEED = 1;
const COLD_FOREST = { q: -10, r: -14 };
const WASTELAND = { q: -9, r: -14 };
const FOREST = { q: -13, r: -14 };
const DEAD_ZONE = { q: -14, r: -13 };

test("precondition: the tiles at the borders lie in the lands and the cold the tests need", () => {
  const drawn = [COLD_FOREST, WASTELAND, FOREST, DEAD_ZONE].map((at) => {
    const { land, temperature } = journeyTile(SEED, at);
    return [land, temperature];
  });
  assert.deepEqual(drawn, [
    ["forest", -6],
    ["wasteland", -19],
    ["forest", -3],
    ["deadZone", 37],
  ]);
});

// Catches the temperature taken from one tile for the whole journey, or from the tile entered already in
// the minute of the step.
test("in the minute of the entry the body cools by the tile left, and from the next one by the tile entered", () => {
  // decision: D-58 "On a journey the body is cooled by the temperature of the tile on which the character stands."
  // decision: D-387 "These numbers are requirements of the game, held in its data (D-18), that tests of the simulation may expect: the body starts at 37.0 °C, 100 satiety and 100 health, which are also its caps; in a game minute outside combat it cools, with no clothing worn (D-58), by 0.0004 × d + 0.00004 × d² °C, where d is the degrees by which the ambient temperature of its map, or on a journey of the tile on which it stands, lies below 20 °C (D-58)"
  const gone = setOff(atCamp(tripProgram({}, always(WANDER))));
  const before = withJourney(aboutToEnter(gone, SEED, COLD_FOREST, WASTELAND), {
    body: { temperature: 37, satiety: 90, health: 100 },
  });
  const entered = advanceJourney(before, 1).state;
  assert.deepEqual(entered.journey.character.at, WASTELAND);
  // 26 degrees below 20 °C: 0.0004 × 26 + 0.00004 × 26² = 0.03744.
  assert.equal(entered.journey.body.temperature, 36.96256);
  const next = advanceJourney(entered, 1).state;
  // 39 degrees below 20 °C: 0.0004 × 39 + 0.00004 × 39² = 0.07644.
  assert.equal(next.journey.body.temperature, 36.88612);
});

/** The journey's rules as they are judged where its character stands now. */
function judged(state) {
  const { journey, understanding } = state;
  const reach = characterReach(
    understanding,
    "elementalMage",
    journey.character.skills,
    suppressedHere(journey),
  );
  return judgeProgram(journey, journey.copy.program, { reach });
}

// Catches the program's rules read once at the start of the journey, or only after the next pick.
test("in the minute of the entry the character picks by the land entered, and so are the rules judged", () => {
  // decision: D-120 "On a journey the skills of the land in which the character stands are suppressed, together with the power of enchanted things where that land suppresses „Zaklinanie przedmiotów”."
  const gone = setOff(atCamp(tripProgram({}, always(WRAP), always(WANDER))));
  const picked = (from, to) => {
    const before = aboutToEnter(gone, SEED, from, to);
    const rested = withJourney(before, { wrap: null, natureEnergy: 100 });
    const { state, events } = advanceJourney(rested, 1);
    const started = events.find(({ kind }) => kind === "activityStarted");
    return { state, before: rested, action: started.activity.action.kind };
  };
  const intoDeadZone = picked(FOREST, DEAD_ZONE);
  assert.equal(intoDeadZone.action, "wander");
  assert.equal(judged(intoDeadZone.before).rules[1].bar, "go");
  assert.deepEqual(judged(intoDeadZone.state).rules[1], {
    bar: "blocked",
    reason: "wygaszone na tej mapie",
  });
  assert.deepEqual(intoDeadZone.state.journey.ruleCounts, {
    1: gone.journey.ruleCounts[1],
    2: gone.journey.ruleCounts[2] + 1,
  });

  const outOfIt = picked(DEAD_ZONE, FOREST);
  assert.equal(outOfIt.action, "wrap");
  assert.equal(judged(outOfIt.before).rules[1].bar, "blocked");
  assert.notEqual(
    judged(outOfIt.state).rules[1].reason,
    "wygaszone na tej mapie",
  );
  // The step into Pustkowie, which suppresses nothing, takes nothing away.
  assert.equal(picked(COLD_FOREST, WASTELAND).action, "wrap");
});

test("two journeys from one state with one seed and one program go the same way minute by minute, however the span is split", () => {
  const start = atCamp(THERE_AND_BACK);
  const first = toItsEnd(setOff(start, OVER_THE_BORDER));
  const second = toItsEnd(setOff(start, OVER_THE_BORDER));
  assert.ok(first.states.length > 100, "precondition: a long journey");
  assert.deepEqual(second.states, first.states);
  assert.deepEqual(second.events, first.events);
  const { minute } = first.last.journey;
  const whole = advanceJourney(setOff(start, OVER_THE_BORDER), minute + 50);
  assert.deepEqual(whole.state, first.last);
});

test("each start draws a new world, and the character starts on the camp tile with the skills of that moment", () => {
  // decision: D-1160 "Every start of a journey draws a new world, a „Restart” included."
  const state = practised(atCamp(THERE_AND_BACK));
  const started = startJourney(state, { characterId: 1 }, T);
  const { journey, lastSeed } = started.state;
  assert.deepEqual(started.events[0], {
    kind: "journeyStarted",
    seed: journey.seed,
  });
  assert.equal(journey.seed, lastSeed);
  assert.equal(journey.world.seed, journey.seed);
  assert.notEqual(journey.seed, state.lastSeed);
  assert.notEqual(setOff(state, T + 1).journey.seed, journey.seed);
  assert.deepEqual(journey.character.at, CAMP);
  assert.equal(journey.minute, 0);
  assert.deepEqual(journey.body, {
    temperature: 37,
    satiety: 100,
    health: 100,
  });
  assert.deepEqual(journey.character.skills, state.team.characters[0].skills);

  const again = restartJourney(started.state, T).state;
  assert.notEqual(again.journey.seed, journey.seed);
  assert.equal(again.journey.minute, 0);
});

test("„Zabierz” is cut by the chest and the backpack alone, and „Wynieś” is the list of the start", () => {
  // decision: D-179 "The backpack is the cap on both sides, a map may add a stricter cap of its own down to zero"
  assert.equal(MAPS.wasteland.carryIn, 10, "precondition: a cap of a map");
  assert.ok(MAPS.deadZone.keepsOut.includes("bandage"), "precondition");
  const program = tripProgram(
    {
      take: [
        { item: "bandage", count: 3 },
        { item: "stick", count: 99 },
      ],
      bring: [{ item: "stick", count: 2 }],
    },
    always(WANDER),
  );
  const gone = setOff(atCamp(program, { bandage: 2, stick: 99 }));
  const { backpack } = gone.journey.character;
  assert.equal(backpack.bandage, 2);
  assert.equal(backpack.stick, 13, "up to the 15 pieces of the backpack");
  assert.equal(gone.team.chest.pieces.stick, 86);
  assert.deepEqual(gone.journey.bringPlan, [{ item: "stick", count: 2 }]);
  assert.deepEqual(gone.journey.enteredWith, [
    { item: "stick", count: 13 },
    { item: "bandage", count: 2 },
  ]);
});

test("with „Czekaj na komplet” and a shortage neither a start nor „Restart” changes anything", () => {
  const program = tripProgram(
    { take: [{ item: "stick", count: 3 }], waitForAll: true },
    always(WANDER),
  );
  const short = atCamp(program, { stick: 2 });
  assert.deepEqual(startJourney(short, { characterId: 1 }, T), {
    state: short,
    events: [],
  });
  const gone = setOff(atCamp(program, { stick: 5 }));
  assert.equal(gone.journey.character.backpack.stick, 3);
  const refused = restartJourney(gone, T);
  assert.equal(refused.state, gone);
  assert.deepEqual(refused.events, []);
});

test("the program of the start becomes the character's map program", () => {
  // decision: D-170 "The program with which a character sets off on a journey becomes its map program too, as at the entry onto a map."
  const state = atCamp(THERE_AND_BACK);
  const [first] = state.programs;
  const second = { ...first, id: 77, name: "Drugi" };
  const two = { ...state, programs: [first, second], nextProgramId: 78 };
  const gone = startJourney(two, { characterId: 1, programId: 77 }, T).state;
  assert.equal(gone.mapPrograms[1], 77);
  assert.equal(gone.lastEnteredProgram, 77);
  assert.equal(gone.journey.copy.programId, 77);
  assert.throws(
    () => startJourney(two, { characterId: 1, programId: 5 }, T),
    /no map program/,
  );
});

test("„Zakończ” in the middle loses the backpack and the practice, uses no resurrection and brings the gear back", () => {
  // decision: D-1530 "„Zakończ” and „Restart” cost what they cost on a game map (D-183)."
  // decision: D-183 "When „Zakończ” or „Restart” ends a map run before completion, or „Zatrzymaj” stops an earning loop in the middle of a map run, that map run's carried items — brought in, gathered or left by a beaten attack — are lost."
  const program = tripProgram(
    {
      take: [{ item: "stick", count: 3 }],
      bring: [{ item: "stick", count: 3 }],
    },
    always(WANDER),
  );
  const start = practised(atCamp(program, { stick: 3 }));
  // decision: D-1010 "After a death on a journey, or „Zakończ” before its end, the character comes back with those it left the camp with."
  const entry = { ...campEntry(start), satiety: 55, natureEnergy: 10 };
  const camp = { ...start.camp, characters: { 1: entry } };
  const gone = advanceJourney(setOff({ ...start, camp }), 12).state;
  const { character } = gone.journey;
  const geared = withJourney(gone, {
    practice: { exploration: 4 },
    character: {
      ...character,
      gear: { ...character.gear, mainHand: "stick" },
    },
  });
  const { state } = endJourney(geared);
  assert.equal(state.journey, undefined);
  assert.equal(state.camp.characters[1].satiety, 55);
  assert.equal(state.camp.characters[1].natureEnergy, 10);
  assert.equal(state.team.chest.pieces.stick, 0);
  assert.equal(state.team.resurrectionUsesSpent, 0);
  const [ala] = state.team.characters;
  assert.equal(ala.gear.mainHand, "stick");
  assert.deepEqual(ala.skills, start.team.characters[0].skills);

  // „Restart” does the same and takes the gear along.
  const again = restartJourney(geared, T).state;
  assert.equal(again.team.characters[0].gear.mainHand, "stick");
  assert.equal(again.journey.character.gear.mainHand, "stick");
  assert.equal(again.journey.character.backpack.stick, 0);
});

test("„Restart” keeps the copy of the program with its unsaved changes and takes the skills the character holds, also after the return", () => {
  // decision: D-200 "„Restart” of a journey takes the skills the character has at that moment, the ranks bought on the way included."
  const gone = setOff(practised(atCamp(THERE_AND_BACK)));
  const { copy } = gone.journey;
  const changed = tripProgram({}, always(WANDER));
  const edited = withJourney(aboutToEnter(gone, 1, { q: 1, r: 0 }, CAMP), {
    copy: { ...copy, program: changed },
  });
  const returned = advanceJourney(edited, 1).state;
  assert.ok(returned.journey.completion, "precondition: the return");
  const [ala, ola] = returned.team.characters;
  const trained = {
    ...returned,
    team: {
      ...returned.team,
      characters: [
        {
          ...ala,
          skills: {
            ...ala.skills,
            exploration: { practice: 50, ranks: { longStep: 1 } },
          },
        },
        ola,
      ],
    },
  };
  const again = restartJourney(trained, T + 1).state;
  assert.deepEqual(again.journey.copy.program, changed);
  assert.deepEqual(
    again.journey.character.skills,
    trained.team.characters[0].skills,
    "the skills of the team, the ranks bought on the way and the practice paid included",
  );
  assert.equal(again.journey.completion, null);
});

test("a discovery enters the Understanding and stops the journey in a pause until „Wznów”", () => {
  // decision: D-1550 "It stands still under „Pauza”, while the game is closed and from a new discovery until the player goes on, and a sign seen on every screen tells of a discovery, a return and a death."
  // decision: D-122 "When something is discovered in a map run the player starts, the map run stops in the same pause as after „Pauza”"
  const knowing = atCamp(tripProgram({}, always(EXPLORE)));
  const state = { ...knowing, understanding: newUnderstanding() };
  const stopped = passJourneyTime(setOff(state), 3_600_000).state;
  const { journey } = stopped;
  assert.equal(journey.paused, true);
  assert.equal(journey.completion ?? journey.death, null);
  assert.ok(journey.discovery.actions.length > 0);
  for (const action of journey.discovery.actions)
    assert.ok(stopped.understanding.actions.includes(action), action);
  assert.equal(stopped.paused, state.paused, "the pause of a map run");
  assert.equal(passJourneyTime(stopped, 9000).state, stopped);
  const resumed = setJourneyPaused(stopped, false).state;
  assert.equal(resumed.journey.discovery, null);
  assert.ok(
    passJourneyTime(resumed, 9000).state.journey.minute > journey.minute,
  );
});

test("real time passes to a journey in parts as in one, by the pace of journeys", () => {
  const gone = setOff(atCamp(tripProgram({}, always(WANDER))));
  const whole = passJourneyTime({ ...gone, journeyPace: 2 }, 6500).state;
  assert.ok(whole.journey.minute > 0);
  let parts = { ...gone, journeyPace: 2 };
  for (let i = 0; i < 13; i += 1) parts = passJourneyTime(parts, 500).state;
  assert.deepEqual(parts, whole);
  assert.equal(passJourneyTime(gone, Number.NaN).state, gone);
  assert.throws(() => advanceJourney(gone, 1.5), RangeError);
});

test("„Wędruj” goes to a tile not yet revealed beside it", (t) => {
  nobodyAttacks(t);
  // decision: D-375 "„Wędruj” takes the character onto a neighbouring tile of the map: onto one of the neighbours not yet revealed where the character's tile has any, and onto any neighbour otherwise"
  const gone = setOff(atCamp(tripProgram({}, always(EXPLORE), always(WANDER))));
  const { states, events } = toItsEnd(gone);
  const steps = events.filter(({ kind }) => kind === "moved").length;
  assert.ok(steps > 5, "precondition: a way of several steps");
  for (const { journey } of states) {
    const { current, character, world } = journey;
    if (current?.stepTo && current.startMinute === journey.minute) {
      const beside = [
        [0, -1],
        [1, -1],
        [-1, 0],
        [1, 0],
        [-1, 1],
        [0, 1],
      ].map(([q, r]) => ({ q: character.at.q + q, r: character.at.r + r }));
      assert.ok(
        !isRevealed(world, current.stepTo) ||
          beside.every((at) => isRevealed(world, at)),
      );
    }
  }
});

// Catches a feeding or a walk to those fed that looks for the map of a journey, which has none.
test("a journey has nobody to feed: „Nakarm”, raw meat too, and „Idź — podopieczni” say so", () => {
  // decision: D-380 "At „Nakarm” „nie ma tu podopiecznych” stands before „tego tu nie jedzą”, and both stand before the lack of the portion."
  const { journey } = setOff(
    atCamp(
      tripProgram(
        { take: [{ item: "meat", count: 1 }] },
        always({ kind: "explore" }),
      ),
      { meat: 1 },
    ),
  );
  assert.equal(journey.character.backpack.meat, 1, "precondition");
  for (const action of [
    { kind: "feed", item: "meat" },
    { kind: "feed", item: "stew" },
    { kind: "walkToWanderers" },
  ])
    assert.equal(
      actionRefusal(journey, action),
      "nie ma tu podopiecznych",
      JSON.stringify(action),
    );
});

test("the changing of the saved program by setProgram leaves the copy of the journey", () => {
  const gone = setOff(atCamp(THERE_AND_BACK));
  const other = tripProgram({}, always(EXPLORE));
  const { state } = setProgram(gone, other);
  assert.deepEqual(state.journey, gone.journey);
});

test("the body of a journey is that of a map run in the same cold", () => {
  const gone = setOff(
    atCamp(tripProgram({}, always({ kind: "eat", item: "berry" }))),
  );
  const { temperature } = journeyTile(gone.journey.seed, CAMP);
  const passed = advanceJourney(gone, 1).state;
  assert.deepEqual(
    passed.journey.body,
    bodyMinute(gone.journey.body, 0, { ambientTemperature: temperature }).body,
  );
});
