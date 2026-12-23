// The pieces of a kind kept piece by piece through the chest and the ends of a map run: the start of a
// map run taking the pieces that came first to the chest, a completion bringing the pieces that came
// first to the backpack to the end of the chest, „Zakończ”, „Restart” and „Zatrzymaj” losing what was
// carried and giving the gear with its pieces as they stand, a death taking the gear's pieces and
// leaving the chest's, the merge of an earning loop sending a changed slot's piece to the chest last,
// and a judging starting its twelve runs with the same first pieces and taking none. The expectations
// come from D-179 and D-183 (the lists and the ends), D-474 (the order of arrival), D-145 and D-190
// (the wear that stays at a piece and the death that takes the gear), D-460 (the merge) and D-439 (the
// judging) in foundations/decisions.md; every piece, chest and backpack expected is written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  advanceMinutes,
  createCharacter,
  end,
  programOf,
  restart,
  send,
  settleDeath,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { judgeOnSeeds } from "../../dist/browser/sim/judging.js";
import {
  advanceLoopRun,
  catchUp,
  endLoopRun,
  passLoops,
  startLoop,
  stopLoop,
} from "../../dist/browser/sim/loop.js";
import { editProgram } from "../../dist/browser/sim/programs.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { mapRunEnded } from "../../dist/browser/sim/run-end.js";
import { programFromRules } from "./program-fixture.mjs";
import { newKnowingGame, completedByAll } from "./understanding-fixture.mjs";

/** A real moment of the browser's clock, in ms. */
const T0 = 1_760_000_000_000;
const ALA = 1;
const FOREST = { mapId: "forest", characterId: ALA };
const EXPLORE = { kind: "explore" };
const HEALTHY = { temperature: 37, satiety: 100, health: 100 };
/** One game minute from a death of cold: chilled, with health the next minute takes away. */
const DYING = { temperature: 30, satiety: 100, health: 0.1 };
const entry = (item, count) => ({ item, count });
const ALWAYS = { kind: "always" };

/** A piece of the club with the numbers given: written out, so one piece is told from another. */
const club = (damage, blows, wear = 0) => ({
  kind: "club",
  numbers: { damage, blows },
  wear,
});
const FIRST = club(11, 18);
const SECOND = club(12, 20, 7);
const THIRD = club(14, 23, 2);
/** The club in a hand: worn by 5 blows in the map run. */
const WORN = club(11, 18, 5);
/** A club of the chest, worn by 9 blows. */
const OLD = club(13, 22, 9);

const NO_GEAR = {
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
const NO_PIECES = { ...NO_GEAR };
const CLUB_IN_HAND = { ...NO_GEAR, mainHand: "club" };
const PIECE_IN_HAND = (piece) => ({ ...NO_PIECES, mainHand: piece });

/** A backpack of the counts given and none of any other item of the data. */
const backpackOf = (counts) => ({
  ...Object.fromEntries(Object.keys(ITEMS).map((id) => [id, 0])),
  ...counts,
});

/**
 * A knowing game with Ala in the team, Skraj lasu and Las solved, all three uses of the resurrection
 * left, the first program holding the trip plan given and the chest holding `chest` as counts and
 * `chestPieces` as pieces.
 */
function game({
  take = [],
  bring = [],
  chest = {},
  chestPieces = [],
  solvedMaps = ["forestEdge", "forest"],
} = {}) {
  let state = createCharacter(newKnowingGame(), "Ala").state;
  state = editProgram(state, 1, {
    ...programFromRules(),
    tripPlan: { take, bring },
  }).state;
  return completedByAll({
    ...state,
    solvedMaps,
    team: { ...state.team, chest: { pieces: { ...chest } }, chestPieces },
  });
}

const ala = (state) => state.team.characters.find((c) => c.id === ALA);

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

/** `run` with what its character carries changed by `change`: what the map run left. */
function leaving(run, change) {
  return { ...run, character: { ...run.character, ...change } };
}

/** The explore activity of a map run, ending in the next game minute. */
function endingNext(run) {
  return {
    activity: { kind: "rule", ruleId: 1, action: EXPLORE },
    startMinute: run.minute,
    endMinute: run.minute + 1,
    stepTo: null,
  };
}

/** A map run one game minute from its completion: healthy, the streak at 479 of the 480 of Las. */
const completingNext = (run) => ({
  ...run,
  body: { ...HEALTHY },
  streak: 479,
  current: endingNext(run),
});

/** A map run one game minute from a death of cold. */
const dyingNext = (run) => ({ ...run, body: { ...DYING } });

/** `state` with its manual map run changed by `change`, a function of the run. */
const manual = (state, change) => ({ ...state, run: change(state.run) });

/** `state` with the map run of Ala's earning loop changed by `change`, a function of the run. */
function looped(state, change) {
  const loop = state.loops[ALA];
  return {
    ...state,
    loops: { ...state.loops, [ALA]: { ...loop, run: change(loop.run) } },
  };
}

/** The earning loop of Ala passed one game minute to the end prepared, and that end taken at T0. */
function endedLoopRun(state) {
  const passed = advanceLoopRun(state, ALA, 1).state;
  assert.ok(
    passed.loops[ALA].run.death || passed.loops[ALA].run.completion,
    "precondition: the map run ended",
  );
  return endLoopRun(passed, ALA, T0).state;
}

/** `state` with `spent` uses of the resurrection spent, the next returning far beyond the cases. */
function withUses(state, spent) {
  return {
    ...state,
    team: {
      ...state.team,
      resurrectionUsesSpent: spent,
      resurrectionNextReturnAtMs: T0 + 10_000 * 60_000,
    },
  };
}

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

test("a send and a restart take into the backpack the pieces that came first to the chest, and leave the others there", () => {
  // decision: D-23 "Where the simulation picks among pieces of one kind, it takes the one that came first to the backpack or to the chest (D-474)."
  // decision: D-179 "Of the pieces of a kind kept piece by piece that a list names, „Zabierz” takes from the chest the pieces that came first to it"
  // decision: D-474 "The chest and the backpack keep the pieces of a kind kept piece by piece in the order they came into them, a piece that comes in taking the last place, and where the game itself picks a piece of such a kind it takes the first"
  const start = game({
    take: [entry("club", 2)],
    chest: { club: 3 },
    chestPieces: [FIRST, SECOND, THIRD],
  });
  const sent = send(start, FOREST, T0).state;
  assert.deepEqual(sent.run.character.backpackPieces, [FIRST, SECOND]);
  assert.equal(sent.run.character.backpack.club, 2);
  assert.deepEqual(sent.team.chestPieces, [THIRD]);
  assert.equal(sent.team.chest.pieces.club, 1);

  // A restart takes from the chest as it stands: the pieces carried before are lost, not given back.
  const oneAtATime = send(
    editProgram(start, 1, {
      ...programFromRules(),
      tripPlan: { take: [entry("club", 1)], bring: [] },
    }).state,
    FOREST,
    T0,
  ).state;
  assert.deepEqual(oneAtATime.run.character.backpackPieces, [FIRST]);
  const restarted = restart(oneAtATime).state;
  assert.deepEqual(restarted.run.character.backpackPieces, [SECOND]);
  assert.equal(restarted.run.character.backpack.club, 1);
  assert.deepEqual(restarted.team.chestPieces, [THIRD]);
  assert.equal(restarted.team.chest.pieces.club, 1);
});

test("the start of an earning loop's map run takes the pieces that came first to the chest, and so does each next map run", () => {
  // decision: D-179 "Of the pieces of a kind kept piece by piece that a list names, „Zabierz” takes from the chest the pieces that came first to it"
  const started = startLoop(
    game({
      take: [entry("club", 2)],
      chest: { club: 3 },
      chestPieces: [FIRST, SECOND, THIRD],
    }),
    FOREST,
    T0,
  ).state;
  assert.deepEqual(started.loops[ALA].run.character.backpackPieces, [
    FIRST,
    SECOND,
  ]);
  assert.deepEqual(started.team.chestPieces, [THIRD]);
  assert.equal(started.team.chest.pieces.club, 1);

  // The map run completes with nothing on the bring list, so what it carried is lost; the next map run
  // takes the one piece the chest still holds, the take list asking for two.
  const next = endedLoopRun(looped(started, completingNext));
  assert.equal(next.loops[ALA].completed, 1, "precondition: a completion");
  assert.deepEqual(next.loops[ALA].run.character.backpackPieces, [THIRD]);
  assert.equal(next.loops[ALA].run.character.backpack.club, 1);
  assert.deepEqual(next.team.chestPieces, []);
  assert.equal(next.team.chest.pieces.club ?? 0, 0);
});

test("a completion brings to the end of the chest the pieces that came first to the backpack, and the newer ones are lost", () => {
  // decision: D-179 "Of the pieces of a kind kept piece by piece that a list names, „Zabierz” takes from the chest the pieces that came first to it, and „Wynieś” brings to the chest the pieces that came first to the backpack, the newer pieces beyond the count of the list being lost"
  // decision: D-474 "At „Wynieś” the pieces that came first to the backpack go to the chest and the newer pieces beyond them are lost"
  const going = send(
    game({
      take: [entry("club", 3)],
      bring: [entry("club", 2)],
      chest: { club: 4 },
      chestPieces: [OLD, FIRST, SECOND, THIRD],
    }),
    FOREST,
    T0,
  ).state;
  assert.deepEqual(going.run.character.backpackPieces, [OLD, FIRST, SECOND]);
  const completed = advanceMinutes(manual(going, completingNext), 1).state;
  assert.ok(completed.run.completion, "precondition: the map run completed");
  assert.deepEqual(completed.run.deposited, [entry("club", 2)]);
  assert.deepEqual(completed.team.chestPieces, [THIRD, OLD, FIRST]);
  assert.equal(completed.team.chest.pieces.club, 3);
});

test("a completion of an earning loop's map run brings the same pieces, and the merge of a changed slot goes in before the loot", () => {
  // decision: D-179 "Of the pieces of a kind kept piece by piece that a list names, „Zabierz” takes from the chest the pieces that came first to it, and „Wynieś” brings to the chest the pieces that came first to the backpack, the newer pieces beyond the count of the list being lost"
  // decision: D-460 "At the end of a map run of an earning loop the character's gear is merged slot by slot: a slot the player changed since that map run started keeps the player's choice, and the piece the map run left in it goes to the chest, or is lost where the chest has no room, as loot beyond the free room of the chest is; any other slot takes what the map run left."
  // decision: D-460 "At the completion of that map run these pieces go into the chest first, and the loot takes only the room they leave."
  const started = startLoop(
    game({
      bring: [entry("club", 1)],
      chest: { club: 1 },
      chestPieces: [SECOND],
    }),
    FOREST,
    T0,
  ).state;
  // The player's choice in the main hand, a stick, is made after the start; the map run left a club
  // there and carries two pieces, of which the bring list names one.
  const prepared = looped(
    changing(started, {
      gear: { ...NO_GEAR, mainHand: "stick" },
      changedSlots: ["mainHand"],
    }),
    (run) =>
      completingNext(
        leaving(run, {
          gear: CLUB_IN_HAND,
          gearPieces: PIECE_IN_HAND(THIRD),
          backpack: backpackOf({ club: 2 }),
          backpackPieces: [OLD, FIRST],
        }),
      ),
  );
  const after = endedLoopRun(prepared);
  assert.equal(after.loops[ALA].completed, 1, "precondition: a completion");
  // The merge's piece goes in first, then the loot, the first piece of the backpack.
  assert.deepEqual(after.team.chestPieces, [SECOND, THIRD, OLD]);
  assert.equal(after.team.chest.pieces.club, 3);
  assert.equal(ala(after).gear.mainHand, "stick");
  assert.equal(ala(after).gearPieces.mainHand, null);
});

test("the merge of an earning loop sends the piece a changed slot's map run left to the chest as its last, and loses it where the chest is full", () => {
  // decision: D-460 "At the end of a map run of an earning loop the character's gear is merged slot by slot: a slot the player changed since that map run started keeps the player's choice, and the piece the map run left in it goes to the chest, or is lost where the chest has no room, as loot beyond the free room of the chest is; any other slot takes what the map run left."
  for (const [label, chest, chestPieces, expected] of [
    ["room", { club: 1 }, [OLD], [OLD, WORN]],
    ["no room", { berry: 60 }, [], []],
  ]) {
    const started = startLoop(game({ chest, chestPieces }), FOREST, T0).state;
    const prepared = looped(
      changing(started, {
        gear: { ...NO_GEAR, mainHand: "stick" },
        changedSlots: ["mainHand"],
      }),
      (run) =>
        completingNext(
          leaving(run, {
            gear: CLUB_IN_HAND,
            gearPieces: PIECE_IN_HAND(WORN),
          }),
        ),
    );
    const after = endedLoopRun(prepared);
    assert.equal(after.loops[ALA].completed, 1, `${label}: a completion`);
    assert.deepEqual(after.team.chestPieces, expected, label);
    assert.equal(after.team.chest.pieces.club ?? 0, expected.length, label);
    assert.equal(ala(after).gear.mainHand, "stick", label);
    assert.equal(ala(after).gearPieces.mainHand, null, label);
  }
});

test("„Zakończ”, „Restart” and „Zatrzymaj” lose the carried pieces and give the character its gear with the pieces as they stand, wear included", () => {
  // decision: D-183 "When „Zakończ” or „Restart” ends a map run before completion, or „Zatrzymaj” stops an earning loop in the middle of a map run, that map run's carried items — brought in, gathered or left by a beaten attack — are lost"
  // decision: D-183 "The gear of the character is no carried item: it stays with the character after each of these ends and comes back as it stood at the end of the map run"
  // decision: D-145 "The wear of a weapon kept piece by piece counts at the piece, which keeps it wherever it stands, in the main hand, the backpack or the chest"
  const entered = changing(
    game({
      take: [entry("club", 1)],
      chest: { club: 2 },
      chestPieces: [FIRST, SECOND],
    }),
    { gear: CLUB_IN_HAND, gearPieces: PIECE_IN_HAND(club(11, 18)) },
  );
  /** What the map run left: the club of the hand worn by 5 blows, and the piece it carried. */
  const worn = (run) =>
    leaving(run, { gear: CLUB_IN_HAND, gearPieces: PIECE_IN_HAND(WORN) });

  const going = manual(send(entered, FOREST, T0).state, worn);
  assert.deepEqual(going.run.character.backpackPieces, [FIRST], "precondition");
  const ended = end(going).state;
  assert.equal(ended.run, null);
  assert.equal(ala(ended).gear.mainHand, "club");
  assert.deepEqual(ala(ended).gearPieces, PIECE_IN_HAND(WORN));
  assert.deepEqual(ended.team.chestPieces, [SECOND]);
  assert.equal(ended.team.chest.pieces.club, 1);

  const restarted = restart(going).state;
  assert.deepEqual(ala(restarted).gearPieces, PIECE_IN_HAND(WORN));
  assert.deepEqual(restarted.run.character.gearPieces, PIECE_IN_HAND(WORN));
  assert.deepEqual(restarted.run.character.backpackPieces, [SECOND]);
  assert.deepEqual(restarted.team.chestPieces, []);

  const looping = looped(startLoop(entered, FOREST, T0).state, worn);
  assert.deepEqual(
    looping.loops[ALA].run.character.backpackPieces,
    [FIRST],
    "precondition",
  );
  const stopped = stopLoop(looping, ALA).state;
  assert.equal(stopped.loops[ALA], undefined);
  assert.equal(ala(stopped).gear.mainHand, "club");
  assert.deepEqual(ala(stopped).gearPieces, PIECE_IN_HAND(WORN));
  assert.deepEqual(stopped.team.chestPieces, [SECOND]);
  assert.equal(stopped.team.chest.pieces.club, 1);
});

test("a death that takes the gear loses the club in the hand and the carried pieces and leaves the chest's clubs as worn as they were, and one that leaves the gear gives the pieces back", () => {
  // decision: D-145 "The character holds the count of blows, one for each kind of weapon, which lasts between map runs"
  // decision: D-190 "The gear of a character, which is no part of what it carried (D-183), is taken by a death when the resurrection has no use left to spend on it, and by no other"
  const entered = (state) =>
    changing(state, {
      gear: CLUB_IN_HAND,
      gearPieces: PIECE_IN_HAND(club(11, 18)),
      wear: { ...ala(state).wear, stick: 4 },
    });
  const base = () => game({ chest: { club: 2 }, chestPieces: [OLD, SECOND] });
  /** The map run left the club of the hand worn, a piece carried, and 6 blows lost with the stick. */
  const left = (run) =>
    leaving(run, {
      gear: CLUB_IN_HAND,
      gearPieces: PIECE_IN_HAND(WORN),
      backpack: backpackOf({ club: 1 }),
      backpackPieces: [FIRST],
      wear: { ...run.character.wear, stick: 6 },
    });
  for (const [label, prepare, gear, pieces, stick] of [
    ["a use left", practised, CLUB_IN_HAND, PIECE_IN_HAND(WORN), 6],
    [
      "none left",
      (state) => withUses(practised(state), 3),
      NO_GEAR,
      NO_PIECES,
      0,
    ],
    [
      "no practice, none left",
      (state) => withUses(state, 3),
      NO_GEAR,
      NO_PIECES,
      0,
    ],
  ]) {
    // A manual map run.
    const dead = advanceMinutes(
      manual(send(entered(prepare(base())), FOREST, T0).state, (run) =>
        dyingNext(left(run)),
      ),
      1,
    ).state;
    assert.ok(dead.run.death, `${label}: precondition: the character died`);
    const settled = settleDeath(dead, T0).state;
    assert.deepEqual(ala(settled).gear, gear, label);
    assert.deepEqual(ala(settled).gearPieces, pieces, label);
    assert.equal(ala(settled).wear.stick, stick, `${label}: the stick's count`);
    assert.deepEqual(
      settled.team.chestPieces,
      [OLD, SECOND],
      `${label}: chest`,
    );

    // An earning loop's map run.
    const afterLoop = endedLoopRun(
      looped(startLoop(entered(prepare(base())), FOREST, T0).state, (run) =>
        dyingNext(left(run)),
      ),
    );
    assert.deepEqual(ala(afterLoop).gear, gear, `${label}: loop`);
    assert.deepEqual(ala(afterLoop).gearPieces, pieces, `${label}: loop`);
    assert.equal(ala(afterLoop).wear.stick, stick, `${label}: loop's stick`);
    assert.deepEqual(
      afterLoop.team.chestPieces,
      [OLD, SECOND],
      `${label}: loop chest`,
    );
    // Where the earning loop goes on, its next map run carries none of what the dead one did.
    if (afterLoop.loops[ALA])
      assert.deepEqual(afterLoop.loops[ALA].run.character.backpackPieces, []);
  }
});

test("a judging starts its twelve runs with the pieces that came first to the chest, the same in each, and takes none", () => {
  // decision: D-439 "The character enters each of the twelve runs with the take list of the program cut by what lies in the chest, by the height of the character's backpack (D-64) and by the map's entry cap and its list of items that do not go in (D-187), all twelve starting with the same equipment, and nothing leaves the chest."
  // decision: D-179 "Of the pieces of a kind kept piece by piece that a list names, „Zabierz” takes from the chest the pieces that came first to it"
  // A club that breaks at its first blow and deals none, and one that deals more than any creature holds.
  const useless = club(0, 1);
  const mighty = club(500, 500);
  const program = programFromRules(
    { condition: ALWAYS, action: { kind: "equip", item: "club" } },
    { condition: ALWAYS, action: { kind: "strike", item: "club" } },
  );
  const asked = { mapId: "forestDeep", characterId: ALA, programId: 1 };
  const stateWith = (chestPieces) => {
    const state = game({ chest: { club: chestPieces.length }, chestPieces });
    return editProgram(state, 1, {
      ...program,
      tripPlan: { take: [entry("club", 1)], bring: [] },
    }).state;
  };
  /** The map run of `seed` with the pieces given in its backpack, passed to its end or the cap. */
  function passed(state, backpackPieces, seed) {
    const map = MAPS.forestDeep;
    const character = ala(state);
    const reduced = programOf(
      state,
      state.programs[0].program,
      ALA,
      character.skills,
    );
    let run = newMapRun(
      map,
      seed,
      reduced,
      { mapId: "forestDeep", characterId: ALA },
      {
        traits: { ...character.traits },
        skills: character.skills,
        backpack: backpackOf({ club: backpackPieces.length }),
        gear: character.gear,
        wear: character.wear,
        backpackPieces,
        gearPieces: character.gearPieces,
      },
    ).run;
    while (!mapRunEnded(run) && run.minute < 4000)
      run = stepMinute(run, map, reduced).run;
    return run.death
      ? { kind: "death", cause: run.death.cause, minute: run.death.minute }
      : run.completion
        ? { kind: "solved" }
        : { kind: "undecided" };
  }
  const seeds = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  const state = stateWith([useless, mighty, mighty]);
  const before = structuredClone(state);
  const judging = judgeOnSeeds(state, asked);
  assert.deepEqual(
    judging.results,
    seeds.map((seed) => passed(state, [useless], seed)),
    "the first piece of the chest in each of the twelve runs",
  );
  // The precondition that makes the line above tell the pieces apart: another first piece, other lines.
  assert.notDeepEqual(
    judging.results,
    seeds.map((seed) => passed(state, [mighty], seed)),
    "precondition: the result depends on which piece is the first",
  );
  assert.deepEqual(state, before, "the chest is left as it was");
});

/** The open game over `minutes` whole minutes from `T0`, one call to `passLoops` for each. */
function openGame(state, minutes) {
  let current = state;
  let clock = T0;
  for (let minute = 0; minute < minutes; minute += 1) {
    const passed = passLoops(current, clock, clock + 60_000);
    current = passed.state;
    clock = passed.clockMs;
  }
  return current;
}

// A relation (D-240, the catch-up of the same game over the same span), so no value comes from today's run.
test("the catch-up gives the same character, chest and pieces as the open game through the end of a map run that moves pieces", () => {
  // decision: D-179 "Of the pieces of a kind kept piece by piece that a list names, „Zabierz” takes from the chest the pieces that came first to it, and „Wynieś” brings to the chest the pieces that came first to the backpack, the newer pieces beyond the count of the list being lost"
  for (const [label, prepare, minutes] of [
    ["a completion", completingNext, 300],
    ["a death with a use left", (run) => dyingNext(run), 300],
  ]) {
    const started = startLoop(
      game({
        take: [entry("club", 2)],
        bring: [entry("club", 1)],
        chest: { club: 3 },
        chestPieces: [FIRST, SECOND, THIRD],
      }),
      FOREST,
      T0,
    ).state;
    const prepared = looped(
      label === "a death with a use left" ? practised(started) : started,
      (run) =>
        prepare(
          leaving(run, {
            gear: CLUB_IN_HAND,
            gearPieces: PIECE_IN_HAND(WORN),
          }),
        ),
    );
    const state = withSaveTime(prepared, T0);
    const open = openGame(state, minutes);
    const caught = catchUp(state, T0 + minutes * 60_000).state;
    assert.equal(
      ala(caught).gearPieces.mainHand?.kind,
      "club",
      `${label}: precondition`,
    );
    assert.deepEqual(ala(open), ala(caught), `${label}: character`);
    assert.deepEqual(open.team.chest, caught.team.chest, `${label}: chest`);
    assert.deepEqual(
      open.team.chestPieces,
      caught.team.chestPieces,
      `${label}: pieces of the chest`,
    );
    assert.deepEqual(open.loops, caught.loops, `${label}: loops`);
  }
});
