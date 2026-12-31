// The solving condition of a map may ask for pieces of an item in the backpack at the completion,
// alone or with the streak and the beaten attacks (D-136, D-71): a map run meets it only in the game
// minute in which its completion is checked with at least that many pieces of the item in the
// backpack, a piece in the gear counting for none (D-455), and a change of the program leaves it, the
// pieces being no progress. Each case lays it on a made-up map, the map of Las with the solving
// condition replaced, so that none depends on the maps of the data that ask for such pieces. Every
// number is written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import { composeRung, MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  advanceMinutes,
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import {
  meetsSolving,
  solvingRequirements,
} from "../../dist/browser/sim/solving.js";
import { programFromRules } from "./program-fixture.mjs";
import { newKnowingGame, withEdgeSolved } from "./understanding-fixture.mjs";

const forest = MAPS.forest;
// The first character a new game creates takes the id 1.
const IDS = { mapId: "forest", characterId: 1 };
const IDLE = programFromRules();
const HEALTHY = { temperature: 37, satiety: 100, health: 100 };

/** A made-up map: Las with the given solving condition. */
function mapAsking(solving) {
  return { ...forest, solving };
}

const TEN_STONES = { backpackItem: { item: "stone", count: 10 } };

/**
 * A map run of `map` at minute 0, healthy, its backpack holding `pieces` and nothing else, its gear
 * `gear` (every slot empty where none is given), with the other fields replaced by `fields`.
 */
function runWith(map, pieces, gear = {}, fields = {}) {
  const { run } = newMapRun(map, 3, IDLE, IDS);
  const empty = Object.fromEntries(
    Object.keys(run.character.backpack).map((id) => [id, 0]),
  );
  return {
    ...run,
    body: { ...HEALTHY },
    ...fields,
    character: {
      ...run.character,
      backpack: { ...empty, ...pieces },
      gear: { ...run.character.gear, ...gear },
    },
  };
}

/** The run with the activity `action` as its current one, ending in the next game minute. */
function endingNext(run, action) {
  return {
    ...run,
    current: {
      activity: { kind: "rule", ruleId: 1, action },
      startMinute: run.minute,
      endMinute: run.minute + 1,
      stepTo: null,
    },
  };
}

test("a map asking for 10 stones alone is completed in the game minute that finds 10 stones in the backpack, not with 9", () => {
  // decision: D-136 "The condition that solves a map stands in the map's data — a streak, a number of attacks beaten, a number of pieces of an item in the backpack at the completion, an amount of work the character did on the map, alone or together"
  const map = mapAsking(TEN_STONES);
  const met = stepMinute(runWith(map, { stone: 10 }), map, IDLE);
  assert.deepEqual(met.run.completion, { minute: 1 });
  assert.deepEqual(met.events.at(-1), { kind: "mapRunCompleted", minute: 1 });
  const short = stepMinute(runWith(map, { stone: 9 }), map, IDLE);
  assert.equal(short.run.completion, null);
  const above = stepMinute(runWith(map, { stone: 11 }), map, IDLE);
  assert.deepEqual(above.run.completion, { minute: 1 });
});

test("with a streak of 480 and 10 stones the map run completes in the minute the streak reaches 480, and not with 9 stones in the backpack in that minute", () => {
  // decision: D-136 "The condition that solves a map stands in the map's data — a streak, a number of attacks beaten, a number of pieces of an item in the backpack at the completion, an amount of work the character did on the map, alone or together"
  const map = mapAsking({ streak: 480, ...TEN_STONES });
  const complies = stepMinute(
    runWith(map, { stone: 10 }, {}, { streak: 479 }),
    map,
    IDLE,
  );
  assert.equal(complies.run.streak, 480);
  assert.deepEqual(complies.run.completion, { minute: 1 });
  const violates = stepMinute(
    runWith(map, { stone: 9 }, {}, { streak: 479 }),
    map,
    IDLE,
  );
  assert.equal(violates.run.streak, 480);
  assert.equal(violates.run.completion, null);
  const early = stepMinute(
    runWith(map, { stone: 10 }, {}, { streak: 478 }),
    map,
    IDLE,
  );
  assert.equal(early.run.streak, 479);
  assert.equal(early.run.completion, null);
});

test("a stone that left the backpack in the minute the streak is reached leaves the map run uncompleted, though 10 stood there the minute before", () => {
  // decision: D-136 "The condition that solves a map stands in the map's data — a streak, a number of attacks beaten, a number of pieces of an item in the backpack at the completion, an amount of work the character did on the map, alone or together"
  // decision: D-71 "Outside combat a game minute takes effect in this order: the character's body cools by the ambient temperature (D-58) and warms by what burns on its tile and by Otulina wherever the character stands, a minute of Otulina with no „Druga skóra” passing in that step, satiety falls, the nature energy of a well-fed mage comes back, up to its cap, health changes for cold and hunger or recovers, and the streak follows D-136; health at zero ends the map run in death at that point, otherwise burning loses a minute, tiles renew, the ending action takes effect, completion is checked"
  // The club is made of one stone, one stick and one rope, and the making ends in the next minute.
  const map = mapAsking({ streak: 480, ...TEN_STONES });
  const making = endingNext(
    runWith(map, { stone: 10, stick: 1, rope: 1 }, {}, { streak: 479 }),
    { kind: "craft", item: "club" },
  );
  assert.equal(solvingRequirements(making, map)[1].count, 10);
  const stepped = stepMinute(making, map, IDLE).run;
  assert.equal(stepped.character.backpack.stone, 9);
  assert.equal(stepped.streak, 480);
  assert.equal(stepped.completion, null);
});

test("pieces that come into the backpack after the streak was reached complete the map run in the next minute, and an earlier minute with 9 completed nothing", () => {
  // decision: D-136 "The condition that solves a map stands in the map's data — a streak, a number of attacks beaten, a number of pieces of an item in the backpack at the completion, an amount of work the character did on the map, alone or together"
  const map = mapAsking({ streak: 480, ...TEN_STONES });
  const waiting = stepMinute(
    runWith(map, { stone: 9 }, {}, { streak: 479 }),
    map,
    IDLE,
  ).run;
  assert.equal(waiting.streak, 480);
  assert.equal(waiting.completion, null);
  const filled = {
    ...waiting,
    character: {
      ...waiting.character,
      backpack: { ...waiting.character.backpack, stone: 10 },
    },
  };
  const next = stepMinute(filled, map, IDLE).run;
  assert.deepEqual(next.completion, { minute: 2 });
});

test("a piece in the gear is not counted: 2 sticks in the backpack and 1 in the main hand do not meet 3 sticks", () => {
  // decision: D-455 "The gear is no backpack: a piece in the gear takes no room of the backpack's cap (D-64), is counted by no condition „Zapas” and by no badge of the backpack on the screen of a map run (D-311)"
  // decision: D-136 "The condition that solves a map stands in the map's data — a streak, a number of attacks beaten, a number of pieces of an item in the backpack at the completion, an amount of work the character did on the map, alone or together"
  const map = mapAsking({ backpackItem: { item: "stick", count: 3 } });
  const gear = { mainHand: "stick" };
  const run = runWith(map, { stick: 2 }, gear);
  assert.equal(run.character.gear.mainHand, "stick", "precondition: in hand");
  const [requirement] = solvingRequirements(run, map);
  assert.equal(requirement.count, 2);
  assert.equal(requirement.met, false);
  assert.equal(meetsSolving(run, map), false);
  assert.equal(stepMinute(run, map, IDLE).run.completion, null);
  const filled = runWith(map, { stick: 3 }, gear);
  assert.equal(solvingRequirements(filled, map)[0].count, 3);
  assert.deepEqual(stepMinute(filled, map, IDLE).run.completion, {
    minute: 1,
  });
});

test("solvingRequirements gives the pieces in the backpack third, after the streak and the beaten attacks, with the item and the map run's count", () => {
  // decision: D-133 "During a map run the header shows a bar with numbers for the requirements present in the map's solving condition: „Passa {streak}/{required}” for a streak, „Pokonane napaści {count}/{required}” for beaten attacks and „{Przedmiot} w plecaku {count}/{required}” for pieces of an item in the backpack, such as „Kamień w plecaku {count}/{required}”, in that order when more than one is present"
  const map = mapAsking({
    streak: 480,
    defeatedAttacks: 2,
    ...TEN_STONES,
  });
  const run = runWith(
    map,
    { stone: 7 },
    {},
    { streak: 120, defeatedAttacks: 1 },
  );
  assert.deepEqual(solvingRequirements(run, map), [
    { kind: "streak", count: 120, required: 480, met: false },
    { kind: "defeatedAttacks", count: 1, required: 2, met: false },
    { kind: "backpackItem", item: "stone", count: 7, required: 10, met: false },
  ]);
  const complete = runWith(
    map,
    { stone: 10 },
    {},
    { streak: 480, defeatedAttacks: 2 },
  );
  assert.deepEqual(
    solvingRequirements(complete, map).map((requirement) => requirement.met),
    [true, true, true],
  );
  assert.equal(meetsSolving(complete, map), true);
  const lacking = runWith(
    map,
    { stone: 9 },
    {},
    { streak: 480, defeatedAttacks: 2 },
  );
  assert.equal(meetsSolving(lacking, map), false);
});

test("a map that asks the pieces alone gives that one requirement, and a map that does not ask them gives none of it", () => {
  // decision: D-133 "During a map run the header shows a bar with numbers for the requirements present in the map's solving condition: „Passa {streak}/{required}” for a streak, „Pokonane napaści {count}/{required}” for beaten attacks and „{Przedmiot} w plecaku {count}/{required}” for pieces of an item in the backpack, such as „Kamień w plecaku {count}/{required}”, in that order when more than one is present"
  const alone = runWith(mapAsking(TEN_STONES), { stone: 4 });
  assert.deepEqual(solvingRequirements(alone, mapAsking(TEN_STONES)), [
    { kind: "backpackItem", item: "stone", count: 4, required: 10, met: false },
  ]);
  const las = runWith(forest, { stone: 40 });
  assert.deepEqual(
    solvingRequirements(las, forest).map((requirement) => requirement.kind),
    ["streak"],
  );
});

test("a change of the program sets the streak to 0 and leaves the pieces in the backpack, so a requirement of pieces met before stays met", () => {
  // decision: D-136 "The condition that solves a map stands in the map's data — a streak, a number of attacks beaten, a number of pieces of an item in the backpack at the completion, an amount of work the character did on the map, alone or together"
  const map = mapAsking({ streak: 480, ...TEN_STONES });
  const exploring = programFromRules({
    condition: { kind: "always" },
    action: { kind: "explore" },
  });
  const wandering = programFromRules({
    condition: { kind: "always" },
    action: { kind: "wander" },
  });
  const made = createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state;
  const edited = setProgram(made, exploring).state;
  const sent = send(edited, { ...IDS }, 1760000000000).state;
  const running = advanceMinutes(sent, 10).state;
  const holding = {
    ...running,
    run: {
      ...running.run,
      character: {
        ...running.run.character,
        backpack: { ...running.run.character.backpack, stone: 10 },
      },
    },
  };
  assert.equal(holding.run.streak, 10, "precondition: a streak of 10");
  const changed = setProgram(holding, wandering).state.run;
  assert.equal(changed.streak, 0);
  assert.deepEqual(
    solvingRequirements(changed, map).map(({ count, met }) => ({ count, met })),
    [
      { count: 0, met: false },
      { count: 10, met: true },
    ],
  );
});

test("a rung keeps the pieces its opener asks, and a row cannot add that kind to an opener that lacks it", () => {
  // decision: D-464 "A rung has the same resources in the same order, the same attackers and the same kinds of solving condition as the map that opens it, which its row matches by identifier and by kind and changes in their numbers alone"
  const opener = mapAsking({ streak: 480, ...TEN_STONES });
  const row = (solving) => ({
    opensAfter: "forest",
    solving,
    solvingText: "",
    goalText: "",
    completionText: "",
  });
  assert.deepEqual(
    composeRung(opener, row({ streak: 540 }), "Las II").solving,
    { streak: 540, backpackItem: { item: "stone", count: 10 } },
  );
  assert.deepEqual(
    composeRung(
      opener,
      row({ backpackItem: { item: "stone", count: 12 } }),
      "Las II",
    ).solving,
    { streak: 480, backpackItem: { item: "stone", count: 12 } },
  );
  assert.throws(
    () => composeRung(forest, row(TEN_STONES), "Las II"),
    /backpackItem, which its opener lacks/,
  );
});

const WOLF_FANG = { backpackItem: { item: "wolfFang", count: 1 } };
const THROW_CLUB = programFromRules({
  condition: { kind: "always" },
  action: { kind: "throwWeapon", item: "club" },
});
const THROWER = {
  oneHandedCombat: { practice: 550, ranks: { weaponThrow: 1 } },
};

test("the fang of a wolf beaten in the game minute the fight resolves counts in that minute, so the pieces asked are met then", () => {
  // decision: D-71 "The loot of a creature beaten in those turns enters the backpack (D-480) before completion is checked."
  // decision: D-136 "The condition that solves a map stands in the map's data — a streak, a number of attacks beaten, a number of pieces of an item in the backpack at the completion, an amount of work the character did on the map, alone or together"
  // A wolf has 24 health, does not defend against a throw, and a club of 12 thrown deals twice its damage,
  // 24, so one throw beats it in its first turn; the wolf leaves one fang of its row.
  const { run } = newMapRun(
    mapAsking(WOLF_FANG),
    3,
    THROW_CLUB,
    { mapId: "forest", characterId: 1 },
    { skills: THROWER },
  );
  const base = runWith(
    mapAsking(WOLF_FANG),
    {},
    { mainHand: "club" },
    {
      body: { ...HEALTHY, health: 500 },
      activeCombat: {
        creatureId: "wolf",
        attackMinute: run.minute,
        resolveMinute: run.minute + 1,
      },
    },
  );
  const fighting = {
    ...base,
    character: {
      ...base.character,
      gearPieces: {
        ...base.character.gearPieces,
        mainHand: pieceOfKind("club"),
      },
    },
  };
  const map = mapAsking(WOLF_FANG);
  assert.equal(
    fighting.character.backpack.wolfFang,
    0,
    "precondition: no fang yet",
  );
  assert.equal(meetsSolving(fighting, map), false, "precondition: not met yet");
  const ended = stepMinute(fighting, map, THROW_CLUB).run;
  assert.equal(
    ended.lastCombat.result.outcome,
    "creatureDefeated",
    "precondition: the wolf beaten by the thrown club",
  );
  assert.equal(ended.character.backpack.wolfFang, 1);
  assert.deepEqual(ended.completion, { minute: fighting.minute + 1 });
});

// Catches a rung's row that changes the item of the pieces its opener asks for, not only their count.
test("a rung's row that asks for pieces of another item than its opener's is refused", () => {
  // decision: D-464 "A rung has the same resources in the same order, the same attackers and the same kinds of solving condition as the map that opens it, which its row matches by identifier and by kind and changes in their numbers alone"
  const opener = mapAsking({ streak: 480, ...TEN_STONES });
  const row = {
    opensAfter: "forest",
    solving: { backpackItem: { item: "rope", count: 10 } },
    solvingText: "",
    goalText: "",
    completionText: "",
  };
  assert.throws(
    () => composeRung(opener, row, "Las II"),
    /Las II asks for pieces of rope/,
  );
});
