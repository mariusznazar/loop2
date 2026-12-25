// A piece that leaves a map run is an ordinary piece (D-136 in foundations/decisions.md): the chest and
// the gear of a character outside a map run hold no mark of a piece made here, at every end of a map run
// and at a reset that closes the runs; the ended run keeps its own marks and counts, so its bar still
// reads as at the last minute (D-133). The cases lay an order of their own on Las, so that none
// depends on the order maps of the data, and write the marked pieces and the number of made cords into
// the map run by hand.
import assert from "node:assert/strict";
import { test } from "node:test";
import * as game from "../../dist/browser/sim/game.js";
import {
  advanceLoopRun,
  endLoopRun,
  startLoop,
  stopLoop,
} from "../../dist/browser/sim/loop.js";
import { countMadeHere } from "../../dist/browser/sim/made-here.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { resetByScope } from "../../dist/browser/sim/reset-scope.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { withLaidMap } from "./laid-map.mjs";
import { programFromRules } from "./program-fixture.mjs";
import { completedByAll, newKnowingGame } from "./understanding-fixture.mjs";

const T0 = 1_760_000_000_000;
const T1 = 1_760_100_000_000;

const ITEMS_ORDERED = ["stoneHatchet", "club", "rope"];

/** Las as an order: a map run completes after one minute with the pieces below. */
const ORDER = {
  solving: {
    streak: 1,
    madeHere: { items: ITEMS_ORDERED.map((item) => ({ item, count: 1 })) },
  },
};
const onOrder = (run) => () => withLaidMap("forest", ORDER, run);

/** Takes the hatchet and cords the chest holds into a map run, and brings them out again. */
const PLAN = {
  take: [
    { item: "stoneHatchet", count: 1 },
    { item: "rope", count: 2 },
  ],
  bring: [
    { item: "stoneHatchet", count: 1 },
    { item: "rope", count: 2 },
  ],
};

const made = (kind) => ({ ...pieceOfKind(kind), madeHere: true });

/** Ala (1) and Ola (2), both having completed Las, their program carrying PLAN. */
function team() {
  let state = newKnowingGame();
  state = game.createCharacter(state, "Ala").state;
  state = game.createCharacter(state, "Ola").state;
  state = completedByAll({ ...state, solvedMaps: ["forestEdge", "forest"] });
  const [first, ...rest] = state.programs;
  const program = { ...programFromRules(), tripPlan: PLAN };
  return { ...state, programs: [{ ...first, program }, ...rest] };
}

/** `run` holding a made hatchet in the backpack, a made club in the hand and two made cords. */
function withMade(run) {
  const { character } = run;
  return {
    ...run,
    madeHereCounts: { rope: 2 },
    character: {
      ...character,
      backpack: { ...character.backpack, stoneHatchet: 1, rope: 2 },
      backpackPieces: [made("stoneHatchet")],
      gear: { ...character.gear, mainHand: "club" },
      gearPieces: { ...character.gearPieces, mainHand: made("club") },
    },
  };
}

/** `state` with practice on the character `id`, so that its death spends a use of the resurrection. */
const practised = (state, id) => ({
  ...state,
  team: {
    ...state.team,
    characters: state.team.characters.map((character) =>
      character.id === id
        ? {
            ...character,
            skills: {
              ...character.skills,
              gathering: { practice: 1, ranks: {} },
            },
          }
        : character,
    ),
  },
});

const send = (state, characterId) =>
  game.send(
    state,
    { mapId: "forest", characterId, programId: state.programs[0].id },
    T0,
  ).state;

/** `state` with Ala on a manual map run of the order holding made things. */
function onRun(state) {
  const sent = send(state, 1);
  return { ...sent, run: withMade(sent.run) };
}

/** `state` with the character `id` in an earning loop of the order, its run holding made things. */
function inLoop(state, id) {
  const started = startLoop(
    state,
    { mapId: "forest", characterId: id },
    T0,
  ).state;
  const loop = started.loops[id];
  return {
    ...started,
    loops: { ...started.loops, [id]: { ...loop, run: withMade(loop.run) } },
  };
}

const characterOf = (state, id) =>
  state.team.characters.find((character) => character.id === id);

const piecesOf = ({ backpackPieces = [], gearPieces }) =>
  [...backpackPieces, ...Object.values(gearPieces)].filter(Boolean);

/** No piece of the chest or on a character carries the mark. */
function assertNoMarkOutside(state, name = "") {
  const outside = [
    ...state.team.chestPieces,
    ...state.team.characters.flatMap(piecesOf),
  ];
  assert.ok(outside.length > 0, `precondition: pieces came out ${name}`);
  for (const piece of outside)
    assert.equal("madeHere" in piece, false, `${piece.kind} ${name}`);
}

/** The run still marks its hatchet and club and counts its two cords. */
function assertRunKeeps(run) {
  assert.deepEqual(run.madeHereCounts, { rope: 2 });
  assert.deepEqual(run.character.backpackPieces, [made("stoneHatchet")]);
  assert.deepEqual(run.character.gearPieces.mainHand, made("club"));
}

/**
 * The next map run of the order takes the hatchet in by the trip plan and the club in the gear, and
 * counts none of them nor the cords.
 */
function assertNextRunCountsNothing(state, characterId) {
  // decision: D-136 "Work that a condition asks for counts only where the character did it on that map in that map run, so that a thing brought ready into the map run counts nothing toward it."
  const { run } = send({ ...state, run: null }, characterId);
  const { backpackPieces, gearPieces } = run.character;
  assert.ok(
    backpackPieces.some((piece) => piece.kind === "stoneHatchet"),
    "precondition: the trip plan took the hatchet",
  );
  assert.equal(
    gearPieces.mainHand?.kind,
    "club",
    "precondition: the club is in the gear",
  );
  for (const item of ITEMS_ORDERED)
    assert.equal(
      countMadeHere(run.character, run.madeHereCounts, item),
      0,
      item,
    );
}

test(
  "a completion of a manual map run leaves ordinary pieces in the chest and on the character, the ended run keeping its marks",
  onOrder(() => {
    const done = game.advanceMinutes(onRun(team()), 1).state;
    assert.ok(done.run.completion, "precondition: the map run completed");
    assert.equal(done.team.chestPieces.length, 1, "precondition: deposited");
    assertNoMarkOutside(done);
    assertRunKeeps(done.run);
    assertNextRunCountsNothing(done, 1);
  }),
);

test(
  "a completion of a map run of a loop leaves ordinary pieces in the chest and on the character",
  onOrder(() => {
    const ran = advanceLoopRun(inLoop(team(), 2), 2, 1).state;
    assert.ok(ran.loops[2].run.completion, "precondition: the run completed");
    const ended = endLoopRun(ran, 2, T0).state;
    assert.equal(ended.loops[2].completed, 1);
    assertNoMarkOutside(ended);
    const next = ended.loops[2].run;
    assert.ok(
      next.character.backpackPieces.length > 0 &&
        next.character.gearPieces.mainHand,
      "precondition: the next run of the loop took the pieces",
    );
    for (const item of ITEMS_ORDERED)
      assert.equal(
        countMadeHere(next.character, next.madeHereCounts, item),
        0,
        item,
      );
  }),
);

test(
  "„Zakończ” leaves an ordinary piece on the character",
  onOrder(() => {
    const ended = game.end(onRun(team())).state;
    assertNoMarkOutside(ended);
    assert.deepEqual(
      characterOf(ended, 1).gearPieces.mainHand,
      pieceOfKind("club"),
    );
  }),
);

test(
  "„Restart” leaves ordinary pieces on the character and in the new run",
  onOrder(() => {
    const restarted = game.restart(onRun(team())).state;
    assertNoMarkOutside(restarted);
    const { run } = restarted;
    assert.deepEqual(run.character.gearPieces.mainHand, pieceOfKind("club"));
    for (const item of ITEMS_ORDERED)
      assert.equal(
        countMadeHere(run.character, run.madeHereCounts, item),
        0,
        item,
      );
  }),
);

test(
  "a death with a use of the resurrection left gives an ordinary piece back, the ended run keeping its marks",
  onOrder(() => {
    const going = onRun(practised(team(), 1));
    const died = {
      ...going,
      run: { ...going.run, death: { minute: 3, cause: "cold" } },
    };
    const settled = game.settleDeath(died, T0).state;
    assert.equal(
      settled.run.deathSettlement.kind,
      "resurrectionUsed",
      "precondition: a use was spent",
    );
    assert.deepEqual(
      characterOf(settled, 1).gearPieces.mainHand,
      pieceOfKind("club"),
    );
    assertNoMarkOutside(settled);
    assertRunKeeps(settled.run);
  }),
);

test(
  "the stop of a loop leaves an ordinary piece on the character",
  onOrder(() => {
    const stopped = stopLoop(inLoop(team(), 2), 2).state;
    assertNoMarkOutside(stopped);
    assert.deepEqual(
      characterOf(stopped, 2).gearPieces.mainHand,
      pieceOfKind("club"),
    );
  }),
);

test(
  "the piece a run holds in a slot the player changed goes to the chest without the mark",
  onOrder(() => {
    const state = inLoop(team(), 2);
    const changed = {
      ...state,
      team: {
        ...state.team,
        characters: state.team.characters.map((character) =>
          character.id === 2
            ? { ...character, changedSlots: ["mainHand"] }
            : character,
        ),
      },
    };
    const stopped = stopLoop(changed, 2).state;
    assert.equal(characterOf(stopped, 2).gearPieces.mainHand, null);
    assert.deepEqual(stopped.team.chestPieces, [pieceOfKind("club")]);
  }),
);

test(
  "a reset of the maps alone leaves no mark of the closed runs in the chest or on a character, the save loads and a next run counts nothing",
  onOrder(() => {
    const state = inLoop(onRun(team()), 2);
    const { state: reset } = resetByScope(
      state,
      {
        characters: false,
        chest: false,
        maps: true,
        discoveries: false,
        programs: false,
      },
      T1,
    );
    assert.equal(
      reset.team.chestPieces.length,
      2,
      "precondition: both backpacks reached the chest",
    );
    assertNoMarkOutside(reset);
    const loaded = loadSavedGame(savedGame(game.withSaveTime(reset, T1)));
    assert.ok(loaded.ok, "the strict load takes the state");
    const again = { ...loaded.state, solvedMaps: ["forestEdge"] };
    assertNextRunCountsNothing(again, 1);
  }),
);
