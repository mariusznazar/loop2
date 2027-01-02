// The counts of blows of the weapons counted in pieces, the stick's alone, a character holds from one map
// run to the next, and the wear of the piece of a weapon kept piece by piece, which the gear carries as it
// stands: a manual map run's completion, „Zakończ” and „Restart”, a death settled with a use of the
// resurrection or with none left, the map runs of an earning loop with a slot the player changed,
// „Zatrzymaj”, the catch-up against the open game, and a judging that starts from the counts and changes
// none. The expectations come from D-145 (the character holds the count of blows, one for each kind of
// weapon counted in pieces, between map runs, and a death that takes the gear sets every count to zero),
// D-471 (the wear of a piece counts at the piece), D-190 (which death takes the gear), D-460 (the merge of
// an earning loop's map run) and D-144 (the wolf's health and the club's damage, read from the data) in
// foundations/decisions.md; every count expected is written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import {
  advanceMinutes,
  createCharacter,
  end,
  restart,
  send,
  setPaused,
  setProgram,
  settleDeath,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { putOnPiece } from "../../dist/browser/sim/gear.js";
import { judgeAndRecord } from "../../dist/browser/sim/judging.js";
import {
  advanceLoopRun,
  catchUp,
  endLoopRun,
  passLoops,
  startLoop,
  stopLoop,
} from "../../dist/browser/sim/loop.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { programFromRules } from "./program-fixture.mjs";
import { REFERENCE_PROGRAMS } from "./reference-programs.mjs";
import { newKnowingGame, completedByAll } from "./understanding-fixture.mjs";
// The fox of this file, 24 health and bites of 3 and 8, is the one the fixture lays.
import "./small-fox-fixture.mjs";

/** A real moment of the browser's clock, in ms. */
const T0 = 1_760_000_000_000;
/** One real minute in ms: 60 s × 1000, a game minute of an earning loop (D-239). */
const MIN = 60_000;
const ALA = 1;
const FOREST = { mapId: "forest", characterId: ALA };
const EMPTY = programFromRules();
const EXPLORE = { kind: "explore" };
const HEALTHY = { temperature: 37, satiety: 100, health: 100 };
/** One game minute from a death of cold: chilled, with health the next minute takes away. */
const DYING = { temperature: 30, satiety: 100, health: 0.1 };

/** The counts of a new character, and of one whose gear a death took: no blow of the stick lost. */
const FRESH = { stick: 0 };
/** The counts Ala holds before a map run. */
const HELD = { stick: 5 };
/** The counts a map run leaves, below the stick's limit of 8 blows. */
const RUN_WORN = { stick: 3 };

/** The pieces of a gear holding none: the nine slots of the data, each holding none. */
const NO_GEAR_PIECES = {
  mainHand: null,
  secondHand: null,
  head: null,
  torso: null,
  legs: null,
  pocket1: null,
  pocket2: null,
  pocket3: null,
  back: null,
};

/** The gear of a new character: the nine slots of the data, each holding none. */
const EMPTY_GEAR = {
  mainHand: null,
  secondHand: null,
  head: null,
  torso: null,
  legs: null,
  pocket1: null,
  pocket2: null,
  pocket3: null,
  back: null,
};

/**
 * A knowing game with Ala (1) and Ola (2), the first program the empty one, Skraj lasu and Las solved,
 * all three uses of the resurrection left and the chest holding `chest`.
 */
function game(chest = {}) {
  let state = setProgram(newKnowingGame(), EMPTY).state;
  state = createCharacter(state, "Ala").state;
  state = createCharacter(state, "Ola").state;
  return completedByAll({
    ...state,
    solvedMaps: ["forestEdge", "forest"],
    team: { ...state.team, chest: { pieces: { ...chest } } },
  });
}

const ala = (state) =>
  state.team.characters.find((listed) => listed.id === ALA);

/** `state` with Ala changed by `change`. */
function changing(state, change) {
  return {
    ...state,
    team: {
      ...state.team,
      characters: state.team.characters.map((listed) =>
        listed.id === ALA ? { ...listed, ...change } : listed,
      ),
    },
  };
}

/** `state` with `spent` uses of the resurrection spent, the next returning far beyond the cases' moments. */
function withUses(state, spent) {
  return {
    ...state,
    team: {
      ...state.team,
      resurrectionUsesSpent: spent,
      resurrectionNextReturnAtMs: T0 + 10_000 * MIN,
    },
  };
}

/** No use left: all three spent. */
const noneLeft = (state) => withUses(state, 3);
/** One use left, the last: two spent. */
const lastLeft = (state) => withUses(state, 2);

/** `state` with Ala holding one practice in each skill: practice a death with no use left takes. */
function practised(state) {
  return changing(state, {
    skills: Object.fromEntries(
      Object.entries(ala(state).skills).map(([skill, held]) => [
        skill,
        { ...held, practice: held.practice + 1 },
      ]),
    ),
  });
}

/** `run` with its character's counts of blows at `wear`: what the map run's strikes left. */
const worn = (run, wear = RUN_WORN) => ({
  ...run,
  character: { ...run.character, wear: { ...wear } },
});

/** A map run one game minute from its completion: healthy, the streak at 479 of the 480 of Las. */
const completingNext = (run) => ({
  ...run,
  body: { ...HEALTHY },
  streak: 479,
  current: {
    activity: { kind: "rule", ruleId: 1, action: EXPLORE },
    startMinute: run.minute,
    endMinute: run.minute + 1,
    stepTo: null,
  },
});

/** A map run one game minute from a death of cold. */
const dyingNext = (run) => ({ ...run, body: { ...DYING } });

/** Ala, holding `HELD`, sent to Las at T0, her map run changed by `change`. */
function sentAla(state, change = (run) => run) {
  const sent = send(changing(state, { wear: HELD }), FOREST, T0).state;
  return { ...sent, run: change(sent.run) };
}

/** `state` with the map run of Ala's earning loop changed by `change`, a function of the run. */
function looped(state, change) {
  const loop = state.loops[ALA];
  return {
    ...state,
    loops: { ...state.loops, [ALA]: { ...loop, run: change(loop.run) } },
  };
}

/** Ala, holding `HELD`, in an earning loop of Las started at T0. */
const loopingAla = (state) =>
  startLoop(changing(state, { wear: HELD }), FOREST, T0).state;

/** The earning loop of Ala passed one game minute to the end prepared, and that end taken at T0. */
function endedLoopRun(state) {
  const passed = advanceLoopRun(state, ALA, 1).state;
  assert.ok(
    passed.loops[ALA].run.death || passed.loops[ALA].run.completion,
    "precondition: the map run ended",
  );
  return endLoopRun(passed, ALA, T0).state;
}

// Catches a completion that leaves the character's counts as they were where its gear did not change,
// and a send that starts a map run fresh or from anything but the character's counts.
test("a completion of a manual map run gives the character the counts the map run left, and „Zakończ”, „Restart” and the next map run keep them", () => {
  // decision: D-145 "The character holds the count of blows, one for each kind of weapon, which lasts between map runs, manual and in the earning loop, and through „Restart” and „Zakończ” as it stood at the end of the map run, a weapon in the hand wearing on from where the last piece of its kind left off"
  const going = sentAla(game());
  assert.deepEqual(going.run.character.wear, HELD, "the map run starts");
  const after = advanceMinutes(
    { ...going, run: completingNext(worn(going.run)) },
    1,
  ).state;
  assert.ok(after.run.completion, "precondition: the map run completed");
  assert.deepEqual(ala(after).gear, EMPTY_GEAR, "precondition: no gear");
  assert.deepEqual(ala(after).wear, RUN_WORN);
  const ended = end(after).state;
  assert.deepEqual(ala(ended).wear, RUN_WORN, "Zakończ");
  const next = send(ended, FOREST, T0 + MIN).state;
  assert.deepEqual(next.run.character.wear, RUN_WORN, "the next map run");
  const restarted = restart(after).state;
  assert.deepEqual(ala(restarted).wear, RUN_WORN, "Restart");
  assert.deepEqual(restarted.run.character.wear, RUN_WORN, "Restart's run");
});

// Catches a completion that leaves the character's counts as they were where its gear did not change, and
// one that writes the wear of the club's piece into a count, or takes the piece's wear out of the piece, as
// a program that strikes with the club leaves it.
test("a completion of a manual map run in which the stick alone wore gives the character its new count, and one in which the club alone wore leaves the count and carries the piece's wear", () => {
  // decision: D-145 "The character holds the count of blows, one for each kind of weapon, which lasts between map runs, manual and in the earning loop, and through „Restart” and „Zakończ” as it stood at the end of the map run, a weapon in the hand wearing on from where the last piece of its kind left off"
  // decision: D-471 "The wear of a piece, the blows, the minutes or the uses it has already borne, counts at the piece."
  const going = sentAla(game(), (run) =>
    completingNext(worn(run, { stick: 6 })),
  );
  const after = advanceMinutes(going, 1).state;
  assert.ok(after.run.completion, "the stick alone: precondition: completed");
  assert.deepEqual(ala(after).gear, EMPTY_GEAR, "precondition: no gear");
  assert.deepEqual(ala(after).wear, { stick: 6 }, "the stick alone wore");

  const holding = sentAla(game(), (run) => {
    const left = worn(run, HELD);
    return completingNext({
      ...left,
      character: {
        ...left.character,
        gear: { ...EMPTY_GEAR, mainHand: "club" },
        gearPieces: {
          ...NO_GEAR_PIECES,
          mainHand: { ...pieceOfKind("club"), wear: 12 },
        },
      },
    });
  });
  const clubbed = advanceMinutes(holding, 1).state;
  assert.ok(clubbed.run.completion, "the club alone: precondition: completed");
  assert.equal(ala(clubbed).gear.mainHand, "club");
  assert.equal(ala(clubbed).gearPieces.mainHand.wear, 12);
  assert.deepEqual(ala(clubbed).wear, HELD, "the club alone wore");
});

// Catches „Zakończ” or „Restart” before a completion setting a count to 0 or leaving the counts the
// character held before the map run.
test("„Zakończ” and „Restart” before a completion give the character the counts the map run holds, and „Restart”'s map run starts from them", () => {
  // decision: D-145 "The character holds the count of blows, one for each kind of weapon, which lasts between map runs, manual and in the earning loop, and through „Restart” and „Zakończ” as it stood at the end of the map run, a weapon in the hand wearing on from where the last piece of its kind left off"
  const before = sentAla(game(), worn);
  for (const [label, state] of [
    ["going", before],
    ["paused", setPaused(before, true).state],
  ]) {
    const ended = end(state).state;
    assert.equal(ended.run, null, label);
    assert.deepEqual(ala(ended).wear, RUN_WORN, label);
  }
  const restarted = restart(before).state;
  assert.deepEqual(ala(restarted).wear, RUN_WORN);
  assert.deepEqual(restarted.run.character.wear, RUN_WORN);
});

// Catches a death that takes the gear and leaves the counts, one that sets them to 0 while a use is
// left, and a character with no practice whose gear such a death takes keeping its counts.
test("a death of a manual map run that takes the gear sets every count to 0, a character with no practice included, and one that leaves the gear gives the map run's counts", () => {
  // decision: D-145 "The character holds the count of blows, one for each kind of weapon, which lasts between map runs, manual and in the earning loop, and through „Restart” and „Zakończ” as it stood at the end of the map run, a weapon in the hand wearing on from where the last piece of its kind left off; taking the weapon off on the screen Postać and „Załóż” leave the count as it stands, a break sets the count of its kind to zero, and a death that takes the gear (D-190) sets the count of every kind of weapon to zero."
  // decision: D-190 "The gear of a character, which is no part of what it carried (D-183), is taken by a death when the resurrection has no use left to spend on it, and by no other: a death that uses up the last use takes none of it, and the death of a character with no practice yet, which uses up no use, takes it when no use is left, though it takes nothing else besides what it carried."
  for (const [label, prepare, wear, kind] of [
    ["practice, a use left", practised, RUN_WORN, "resurrectionUsed"],
    [
      "practice, the last use",
      (state) => lastLeft(practised(state)),
      RUN_WORN,
      "resurrectionUsed",
    ],
    [
      "practice, none left",
      (state) => noneLeft(practised(state)),
      FRESH,
      "progressLost",
    ],
    ["no practice, a use left", (state) => state, RUN_WORN, "noPractice"],
    ["no practice, none left", noneLeft, FRESH, "noPractice"],
  ]) {
    const dead = advanceMinutes(
      sentAla(prepare(game()), (run) => dyingNext(worn(run))),
      1,
    ).state;
    assert.ok(dead.run.death, `${label}: precondition: the character died`);
    assert.deepEqual(ala(dead).wear, HELD, `${label}: unsettled`);
    const settled = settleDeath(dead, T0).state;
    assert.equal(settled.run.deathSettlement.kind, kind, `${label}: kind`);
    assert.deepEqual(ala(settled).wear, wear, label);
    assert.deepEqual(ala(end(settled).state).wear, wear, `${label}: Zakończ`);
    const restarted = restart(settled).state;
    assert.deepEqual(ala(restarted).wear, wear, `${label}: Restart`);
    assert.deepEqual(restarted.run.character.wear, wear, `${label}: new run`);
  }
});

// Catches an earning loop's map run starting fresh, a completion of it leaving the character's counts,
// a slot the player changed keeping the counts the character held, and a next map run starting fresh.
test("an earning loop's map run starts from the character's counts, and its completion gives the character the counts it left, whichever piece stands in a slot, for the next map run", () => {
  // decision: D-145 "The character holds the count of blows, one for each kind of weapon, which lasts between map runs, manual and in the earning loop, and through „Restart” and „Zakończ” as it stood at the end of the map run, a weapon in the hand wearing on from where the last piece of its kind left off"
  const stocked = game({ club: 1 });
  const started = loopingAla({
    ...stocked,
    team: { ...stocked.team, chestPieces: [pieceOfKind("club")] },
  });
  assert.deepEqual(started.loops[ALA].run.character.wear, HELD, "the start");
  const put = putOnPiece(started, ALA, "mainHand", "club");
  assert.equal(put.refusal, null, "precondition: the club was put on");
  for (const [label, state, mainHand] of [
    ["no slot changed", started, null],
    ["the main hand changed", put.state, "club"],
  ]) {
    const after = endedLoopRun(
      looped(state, (run) => completingNext(worn(run))),
    );
    assert.equal(after.loops[ALA].completed, 1, `${label}: precondition`);
    assert.equal(ala(after).gear.mainHand, mainHand, `${label}: precondition`);
    assert.deepEqual(ala(after).wear, RUN_WORN, label);
    assert.deepEqual(after.loops[ALA].run.character.wear, RUN_WORN, label);
  }
});

// Catches a death of an earning loop that takes the gear and leaves the counts, one that sets them to 0
// while a use is left, and a loop that goes on after such a death starting its next map run worn.
test("a death of an earning loop's map run that takes the gear sets every count to 0, a character with no practice included, and one that leaves the gear gives the map run's counts", () => {
  // decision: D-145 "The character holds the count of blows, one for each kind of weapon, which lasts between map runs, manual and in the earning loop, and through „Restart” and „Zakończ” as it stood at the end of the map run, a weapon in the hand wearing on from where the last piece of its kind left off; taking the weapon off on the screen Postać and „Załóż” leave the count as it stands, a break sets the count of its kind to zero, and a death that takes the gear (D-190) sets the count of every kind of weapon to zero."
  // decision: D-190 "The gear of a character, which is no part of what it carried (D-183), is taken by a death when the resurrection has no use left to spend on it, and by no other: a death that uses up the last use takes none of it, and the death of a character with no practice yet, which uses up no use, takes it when no use is left, though it takes nothing else besides what it carried."
  for (const [label, prepare, wear, goesOn] of [
    ["practice, a use left", practised, RUN_WORN, true],
    [
      "practice, the last use",
      (state) => lastLeft(practised(state)),
      RUN_WORN,
      true,
    ],
    [
      "practice, none left",
      (state) => noneLeft(practised(state)),
      FRESH,
      false,
    ],
    ["no practice, a use left", (state) => state, RUN_WORN, true],
    ["no practice, none left", noneLeft, FRESH, true],
  ]) {
    const after = endedLoopRun(
      looped(loopingAla(prepare(game())), (run) => dyingNext(worn(run))),
    );
    assert.equal(after.loops[ALA] !== undefined, goesOn, `${label}: loop`);
    assert.deepEqual(ala(after).wear, wear, label);
    if (goesOn)
      assert.deepEqual(after.loops[ALA].run.character.wear, wear, label);
  }
});

// Catches „Zatrzymaj” leaving the counts the character held before the map run it cut off.
test("„Zatrzymaj” gives the character the counts the map run holds", () => {
  // decision: D-145 "The character holds the count of blows, one for each kind of weapon, which lasts between map runs, manual and in the earning loop, and through „Restart” and „Zakończ” as it stood at the end of the map run, a weapon in the hand wearing on from where the last piece of its kind left off"
  const stopped = stopLoop(looped(loopingAla(game()), worn), ALA).state;
  assert.equal(stopped.loops[ALA], undefined, "precondition: stopped");
  assert.deepEqual(ala(stopped).wear, RUN_WORN);
});

/** The open game over `minutes` whole minutes from `T0`, one call to `passLoops` for each. */
function openGame(state, minutes) {
  let current = state;
  let clock = T0;
  for (let minute = 0; minute < minutes; minute += 1) {
    const passed = passLoops(current, clock, clock + MIN);
    current = passed.state;
    clock = passed.clockMs;
  }
  return current;
}

// invariant: catch-up-state
// D-240: a relation, so no value comes from today's run; the counts the empty program, which strikes
// nothing, ends with are written out.
test("the catch-up carries the counts through the map runs of an earning loop as the open game does, and sets them to 0 at a death that takes the gear", () => {
  // decision: D-145 "The character holds the count of blows, one for each kind of weapon, which lasts between map runs, manual and in the earning loop, and through „Restart” and „Zakończ” as it stood at the end of the map run, a weapon in the hand wearing on from where the last piece of its kind left off; taking the weapon off on the screen Postać and „Załóż” leave the count as it stands, a break sets the count of its kind to zero, and a death that takes the gear (D-190) sets the count of every kind of weapon to zero."
  for (const [label, prepare, minutes, wear] of [
    [
      "a completion, then a death of cold with no practice",
      (state) => looped(state, (run) => completingNext(worn(run))),
      300,
      RUN_WORN,
    ],
    [
      "covered deaths",
      (state) => practised(looped(state, (run) => dyingNext(worn(run)))),
      300,
      RUN_WORN,
    ],
    [
      "an uncovered death",
      (state) =>
        noneLeft(practised(looped(state, (run) => dyingNext(worn(run))))),
      2,
      FRESH,
    ],
    [
      "a death with no practice and no use",
      (state) => noneLeft(looped(state, (run) => dyingNext(worn(run)))),
      2,
      FRESH,
    ],
  ]) {
    const state = withSaveTime(prepare(loopingAla(game())), T0);
    const open = openGame(state, minutes);
    const caught = catchUp(state, T0 + minutes * MIN).state;
    assert.deepEqual(ala(caught).wear, wear, label);
    if (caught.loops[ALA])
      assert.deepEqual(caught.loops[ALA].run.character.wear, wear, label);
    assert.deepEqual(ala(open), ala(caught), `${label}: character`);
    assert.deepEqual(open.loops, caught.loops, `${label}: loops`);
  }
});

/** The program of Las — głębiej whose fights strike with the club alone, with no kick after it. */
const CLUB_FIGHTER = {
  ...REFERENCE_PROGRAMS.forestDeepDecent,
  groups: REFERENCE_PROGRAMS.forestDeepDecent.groups.map((group) =>
    group.name === "Walka"
      ? {
          ...group,
          rules: [
            { ...group.rules[0], action: { kind: "strike", item: "club" } },
          ],
        }
      : group,
  ),
};

/**
 * Ala with a club in her main hand, the piece of it worn by `clubWear` blows, judged with `CLUB_FIGHTER`
 * on Las — głębiej. The wear of a club is its piece's (D-471): she holds no count for the kind.
 */
function clubJudged(clubWear) {
  const state = changing(setProgram(game(), CLUB_FIGHTER).state, {
    gear: { ...EMPTY_GEAR, mainHand: "club" },
    gearPieces: {
      ...Object.fromEntries(
        Object.keys(EMPTY_GEAR).map((slot) => [slot, null]),
      ),
      mainHand: { ...pieceOfKind("club"), wear: clubWear },
    },
    wear: { stick: 2 },
  });
  const before = structuredClone(state);
  const judged = judgeAndRecord(state, {
    mapId: "forestDeep",
    characterId: ALA,
    programId: 1,
  });
  assert.equal(judged.state, state, "the very state");
  assert.deepEqual(state, before, "nothing of the state changed");
  return judged.judging.creatureDamage;
}

// Catches a judging whose runs start the club fresh, and one that writes the counts of a run back into
// the character.
test("a judging starts each of its twelve runs from the character's counts and changes none of them", () => {
  // decision: D-439 "Each of the twelve runs starts with the counts of blows the character holds outside a map run (D-145) as they stand, the same for all twelve, and the judging changes none of them."
  // decision: D-145 "The wear of a weapon kept piece by piece counts at the piece, which keeps it wherever it stands, in the main hand, the backpack or the chest, and the piece breaks at the limit of blows of its own, leaving the main hand"
  const blow = ITEMS.club.weapon.damage;
  const health = CREATURES.wolf.health;
  assert.ok(
    clubJudged(0).includes(health),
    "precondition: a fresh club wins a fight with the wolf in some seed",
  );
  // A club piece one blow from its limit breaks at its first strike, so no fight takes more than that blow.
  const damage = clubJudged(pieceOfKind("club").numbers.blows - 1);
  assert.ok(damage.includes(blow), "a fight in some seed");
  assert.ok(
    damage.every((taken) => taken === 0 || taken === blow),
    `each fight takes one blow of the club at most: ${damage.join(", ")}`,
  );
});
