// A game state above the limits of the balance data, which a lowered number of the data or a crafted
// document leaves and the load takes as it stands (D-213), is borne by the simulation through the next
// steps of play (D-386): no step throws, and no number of the state, of the events or of what the
// simulation reckons from the state — the free room of the chest and of a backpack, what a completion
// would bring out, the uses of the resurrection left, the levels and points of the skills — is `NaN`,
// infinite or below zero. A state above a limit reads as full or exhausted: a chest at or above its
// capacity takes no piece more, and a backpack at or above its height takes none more in its map run.
//
// Each case takes the document the game's own functions wrote — Ala in a manual map run of Las, Ola in an
// earning loop of Las, both with a stick in the hand and programs that gather berries — and raises the
// numbers of one limit far above it in a copy; the last case raises all of them at once. The limits, as
// the data give them today: the chest takes 60 pieces, the backpack 15, the team has 3 uses of its
// resurrection, „Kontra” has two prices, a stick withstands 8 blows, nature energy tops at 100, and an
// Otulina lasts at most 130 minutes, or 3 blows with „Druga skóra”, which Ola has not bought. The steps
// of play: the catch-up of the earning loop after the save, the manual map run going on with its
// gatherings, a fight with the wolf, the earning loop going on, Ola's stick taken off during it, so that
// the end of its map run gives that stick to the chest, a completion of each map run depositing into the
// chest, the end of the manual map run, a piece put on and taken off, a rank bought, a death settled and
// the stop of the earning loop.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  backpackCap,
  backpackCount,
  backpackRoom,
} from "../../dist/browser/sim/character.js";
import { BALANCE } from "../../dist/browser/sim/data/balance.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  advanceMinutes,
  createCharacter,
  end,
  send,
  setPaused,
  settleCompletion,
  settleDeath,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import {
  resurrectionAt,
  resurrectionHasUse,
} from "../../dist/browser/sim/resurrection.js";
import { putOnPiece, takeOffPiece } from "../../dist/browser/sim/gear.js";
import {
  catchUp,
  passLoops,
  startLoop,
  stopLoop,
} from "../../dist/browser/sim/loop.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { skillProgress } from "../../dist/browser/sim/skills.js";
import { buyBranch } from "../../dist/browser/sim/branch-ranks.js";
import {
  chestRoom,
  pieceCount,
  tripLoot,
} from "../../dist/browser/sim/trip.js";
import { programFromRules } from "./program-fixture.mjs";
import { completedByAll, newKnowingGame } from "./understanding-fixture.mjs";

const MINUTE_MS = 60000;
const REAL_MS = 1760000000000;
const SAVE_MS = REAL_MS + MINUTE_MS;
const FOREST = "forest";
const ALA = 1;
const OLA = 2;
const entry = (item, count) => ({ item, count });

/**
 * Explores where no berry lies on the tile, gathers berries otherwise, and strikes with the stick in a
 * fight; takes and brings sticks and berries.
 */
const GATHERING = {
  ...programFromRules(
    {
      condition: { kind: "hereBelow", resource: "berry", value: 1 },
      action: { kind: "explore" },
    },
    {
      condition: { kind: "always" },
      action: { kind: "gather", resource: "berry" },
    },
    {
      condition: { kind: "always" },
      action: { kind: "strike", item: "stick" },
    },
  ),
  tripPlan: {
    take: [entry("stick", 2), entry("berry", 3)],
    bring: [entry("berry", 9), entry("stick", 8)],
  },
};

/**
 * The rules of `GATHERING` taking nothing in, so that what the end of a map run of the earning loop gives
 * the chest is not hidden by what the next map run takes from it.
 */
const BRINGING = {
  ...GATHERING,
  tripPlan: { take: [], bring: GATHERING.tripPlan.bring },
};

/** A piece of the hide shield, a kind kept piece by piece. */
const shield = () => ({
  kind: "hideShield",
  numbers: { reduction: 2, blows: 100 },
  wear: 0,
});

/**
 * Ala in a manual map run of Las with `GATHERING` and Ola in an earning loop of Las with `BRINGING`, both
 * having completed it, each with a stick of the chest in the hand; Ala with the practice of eating that
 * buys „Szybki posiłek”.
 */
function playedState() {
  let state = { ...newKnowingGame(), solvedMaps: ["forestEdge", FOREST] };
  state = createCharacter(state, "Ala").state;
  state = createCharacter(state, "Ola").state;
  state = completedByAll(state);
  const [ala, ola] = state.team.characters;
  const eating = { ...ala.skills.eating, practice: 15 };
  state = {
    ...state,
    programs: [
      { ...state.programs[0], program: GATHERING },
      {
        id: 2,
        name: "Wynoszenie",
        kind: "map",
        program: BRINGING,
        contentRevision: 0,
      },
    ],
    nextProgramId: 3,
    team: {
      ...state.team,
      chest: { pieces: { stick: 10, berry: 10 } },
      characters: [{ ...ala, skills: { ...ala.skills, eating } }, ola],
    },
  };
  state = putOnPiece(state, ALA, "mainHand", "stick").state;
  state = putOnPiece(state, OLA, "mainHand", "stick").state;
  state = send(
    state,
    { mapId: FOREST, characterId: ALA, programId: 1 },
    REAL_MS,
  ).state;
  return startLoop(
    state,
    { mapId: FOREST, characterId: OLA, programId: 2 },
    REAL_MS,
  ).state;
}

/** The saved document of `state`, paused, as the page saves it. */
function documentOf(state) {
  const paused = setPaused(state, true).state;
  return JSON.parse(JSON.stringify(savedGame(withSaveTime(paused, SAVE_MS))));
}

/** The document the game wrote, which every case changes. */
const BASE = documentOf(playedState());

/** `BASE` with `change` made to a copy of its game. */
function changed(change) {
  const copy = structuredClone(BASE);
  change(copy.game);
  return copy;
}

/** The game state `document` loads into, asserted to be exactly the game it holds. */
function loaded(document, name) {
  assert.deepEqual(
    loadSavedGame(structuredClone(document)),
    { ok: true, state: document.game },
    `precondition: ${name} loads as it stands`,
  );
  return structuredClone(document.game);
}

/**
 * The map runs of `state`, each with its bring plan and with the key and number that tell whether a later
 * state still holds the same one.
 */
function runsOf(state) {
  const runs = [];
  if (state.run)
    runs.push({
      key: "the manual map run",
      run: state.run,
      bring: state.run.bringPlan,
      number: 0,
    });
  for (const [id, loop] of Object.entries(state.loops))
    runs.push({
      key: `the map run of the earning loop of ${id}`,
      run: loop.run,
      bring: loop.program.tripPlan.bring,
      number: loop.runNumber,
    });
  return runs;
}

/** What the simulation reckons from `state` at the real moment `nowMs`. */
function reckoned(state, nowMs) {
  return {
    resurrection: resurrectionAt(state.team, nowMs),
    chestRoom: chestRoom(state.team.chest),
    skills: state.team.characters.map((character) =>
      Object.fromEntries(
        Object.keys(character.skills).map((id) => [
          id,
          skillProgress(character.skills, id),
        ]),
      ),
    ),
    runs: runsOf(state).map(({ run, bring }) => ({
      backpackRoom: backpackRoom(run.character),
      bringsOut: tripLoot(
        { bringPlan: bring, character: run.character },
        state.team.chest,
        MAPS[run.mapId],
      ),
    })),
  };
}

/** The keys of a place on the map, whose numbers may lie below zero. */
const PLACE_KEYS = new Set(["q", "r"]);

/** Asserts that every number in `value` is finite and, but for a place on the map, 0 or above. */
function assertSound(value, where) {
  if (typeof value === "number") {
    assert.ok(Number.isFinite(value), `${where} is ${value}`);
    assert.ok(value >= 0, `${where} is ${value}`);
    return;
  }
  if (value === null || typeof value !== "object") return;
  for (const [key, child] of Object.entries(value)) {
    if (PLACE_KEYS.has(key) && typeof child === "number")
      assert.ok(Number.isFinite(child), `${where}.${key} is ${child}`);
    else assertSound(child, `${where}.${key}`);
  }
}

/**
 * Asserts that a step from `before` to `after` filled nothing full: a chest at or above its capacity holds
 * no more pieces after it, and a backpack at or above its height none more while its map run goes on.
 */
function assertKeptFull(before, after, where) {
  const held = pieceCount(before.team.chest.pieces);
  if (held >= BALANCE.chestCapacity)
    assert.ok(
      pieceCount(after.team.chest.pieces) <= held,
      `${where}: the chest of ${held} pieces took more`,
    );
  const later = runsOf(after);
  for (const { key, run, number } of runsOf(before)) {
    const same = later.find(
      (listed) =>
        listed.key === key &&
        listed.number === number &&
        listed.run.seed === run.seed &&
        listed.run.minute >= run.minute,
    );
    const carried = backpackCount(run.character.backpack);
    if (same && carried >= backpackCap(run.character))
      assert.ok(
        backpackCount(same.run.character.backpack) <= carried,
        `${where}: ${key}'s backpack of ${carried} pieces took more`,
      );
  }
}

/** `result` with the completion it holds settled at `nowMs`, the events of both kept. */
function completionSettled(result, nowMs) {
  const settled = settleCompletion(result.state, nowMs);
  return {
    state: settled.state,
    events: [...result.events, ...settled.events],
  };
}

/** `run` with its streak one game minute short of the 480 that solve Las. */
const nearSolved = (run) => ({ ...run, streak: 479 });

/**
 * Plays the steps of play from `state`, the game a document loaded into, asserting after each that the
 * step threw nothing, that the state, its events and what the simulation reckons from it are sound
 * (`assertSound`) and that it filled nothing full (`assertKeptFull`). Returns the last state.
 */
function playThrough(state, name) {
  let clockMs = SAVE_MS;
  const steps = [
    [
      "the catch-up of the earning loop after the save",
      (current) => {
        const passed = catchUp(current, SAVE_MS + 30 * MINUTE_MS);
        clockMs = passed.clockMs;
        return passed;
      },
    ],
    [
      "the manual map run going on for 30 game minutes",
      (current) => advanceMinutes(current, 30),
    ],
    [
      "a fight with the wolf, beaten",
      (current) => {
        const { minute } = current.run;
        const attacked = {
          ...current,
          run: {
            ...current.run,
            activeCombat: {
              creatureId: "wolf",
              attackMinute: minute,
              resolveMinute: minute + 1,
            },
          },
        };
        const result = advanceMinutes(attacked, 1);
        assert.equal(
          result.state.run.lastCombat?.result?.outcome,
          "creatureDefeated",
          `precondition: ${name}: the wolf was beaten`,
        );
        return result;
      },
    ],
    [
      "the earning loop going on for 30 game minutes",
      (current) => {
        const passed = passLoops(current, clockMs, clockMs + 30 * MINUTE_MS);
        clockMs = passed.clockMs;
        return passed;
      },
    ],
    [
      "Ola's stick taken off during the earning loop",
      (current) => {
        const result = takeOffPiece(current, OLA, "mainHand");
        // A full chest, or one above its capacity, keeps the stick in the hand (D-460).
        assert.equal(
          result.refusal,
          chestRoom(current.team.chest) > 0 ? null : "chestFull",
          `precondition: ${name}: the stick came off where the chest had room`,
        );
        return result;
      },
    ],
    [
      "the completion of the manual map run",
      (current) => {
        const result = completionSettled(
          advanceMinutes({ ...current, run: nearSolved(current.run) }, 1),
          clockMs,
        );
        assert.ok(
          result.state.run.completion,
          `precondition: ${name}: the manual map run completed`,
        );
        return result;
      },
    ],
    [
      "the completion of the earning loop's map run",
      (current) => {
        const loop = current.loops[OLA];
        const passed = passLoops(
          {
            ...current,
            loops: {
              ...current.loops,
              [OLA]: { ...loop, run: nearSolved(loop.run) },
            },
          },
          clockMs,
          clockMs + MINUTE_MS,
        );
        clockMs = passed.clockMs;
        assert.ok(
          passed.state.loops[OLA].completed > loop.completed,
          `precondition: ${name}: the earning loop's map run completed`,
        );
        return passed;
      },
    ],
    ["the end of the manual map run", (current) => end(current)],
    [
      "a stick put on and taken off",
      (current) => {
        const on = putOnPiece(current, ALA, "mainHand", "stick").state;
        return takeOffPiece(on, ALA, "mainHand");
      },
    ],
    [
      "a rank bought",
      (current) =>
        buyBranch(buyBranch(current, ALA, "quickMeal").state, ALA, "counter"),
    ],
    [
      "a death settled",
      (current) => {
        const sent = send(
          current,
          { mapId: FOREST, characterId: ALA },
          clockMs,
        ).state;
        const starving = {
          ...sent,
          run: {
            ...sent.run,
            body: { ...sent.run.body, satiety: 0, health: 0.5 },
          },
        };
        const died = advanceMinutes(starving, 5);
        assert.ok(
          died.state.run.death,
          `precondition: ${name}: the starving character died`,
        );
        const settled = settleDeath(died.state, clockMs);
        return {
          state: settled.state,
          events: [...died.events, ...settled.events],
        };
      },
    ],
    ["the stop of the earning loop", (current) => stopLoop(current, OLA)],
  ];
  let current = state;
  assertSound(
    { state: current, reckoned: reckoned(current, clockMs) },
    `${name}, loaded`,
  );
  for (const [step, play] of steps) {
    const where = `${name}, ${step}`;
    const result = play(current);
    assertSound(
      { ...result, reckoned: reckoned(result.state, clockMs) },
      where,
    );
    assertKeptFull(current, result.state, where);
    current = result.state;
  }
  return current;
}

/** Asserts that `BASE` changed by `change` loads as it stands and is borne through the steps of play. */
function assertBorne(name, change) {
  playThrough(
    loaded(BASE, "the document the game wrote"),
    "precondition: the document the game wrote",
  );
  playThrough(loaded(changed(change), name), name);
}

const chestAbove = (game) => {
  game.team.chest.pieces.berry = 1000;
  game.team.chest.pieces.hideShield = 61;
  game.team.chestPieces = Array.from({ length: 61 }, shield);
};

const backpacksAbove = (game) => {
  game.run.character.backpack.berry = 1000;
  game.run.character.backpack.hideShield = 50;
  game.run.character.backpackPieces = Array.from({ length: 50 }, shield);
  game.loops[OLA].run.character.backpack.berry = 1000;
};

const resurrectionAbove = (game) => {
  game.team.resurrectionUsesSpent = 5;
  game.team.resurrectionNextReturnAtMs = SAVE_MS + 3 * 60 * MINUTE_MS;
};

const ranksAbove = (game) => {
  const [ala, ola] = game.team.characters;
  ala.skills.dodging = { practice: 65, ranks: { counter: 3 } };
  ala.skills.oneHandedCombat = { practice: 0, ranks: { strongerStrike: 4 } };
  ola.skills.dodging = { practice: 15, ranks: { counter: 1 } };
};

const blowsAbove = (game) => {
  for (const character of game.team.characters) character.wear.stick = 1000;
  game.run.character.wear.stick = 1000;
  game.loops[OLA].run.character.wear.stick = 1000;
};

const natureEnergyAbove = (game) => {
  game.run.natureEnergy = 150;
  game.loops[OLA].run.natureEnergy = 150;
};

const otulinaAbove = (game) => {
  game.run.wrap = { kind: "timed", minutesLeft: 1000 };
  // Ola bought no „Druga skóra”, so the data give her no Otulina of blows at all.
  game.loops[OLA].run.wrap = { kind: "lasting", blowsLeft: 50 };
};

// Catches a free room of the chest reckoned below zero from a chest above its capacity, in what a
// completion brings out and at the end of a map run, and a chest above its capacity taking a piece more.
test("a chest above its capacity is borne through the steps of play and takes no piece more", () => {
  // invariant: over-limit-game-state
  // decision: D-386 "The simulation keeps the limits of the balance data at the move that would pass them, not the load, and a game state above such a limit reads as full or exhausted."
  assertBorne("a chest of 1000 berries and 61 shields", chestAbove);
});

// Catches a free room of a backpack reckoned below zero from a backpack above its height, at a gathering,
// at the loot of a fight and in what a completion brings out, and such a backpack taking a piece more.
test("backpacks above their height are borne through the steps of play and take no piece more", () => {
  // invariant: over-limit-game-state
  // decision: D-386 "The simulation keeps the limits of the balance data at the move that would pass them, not the load, and a game state above such a limit reads as full or exhausted."
  assertBorne("backpacks of 1000 berries and 50 shields", backpacksAbove);
});

// Catches uses of the resurrection left reckoned below zero from uses spent above the data's number.
test("uses of the resurrection spent above the data's number leave none and are borne through the steps of play", () => {
  // invariant: over-limit-game-state
  // decision: D-386 "Uses spent above the number of uses in the balance data, in the team or in the settlement of a death, leave none to spend and make no refusal of the load"
  const state = loaded(changed(resurrectionAbove), "5 uses spent");
  assert.equal(resurrectionAt(state.team, SAVE_MS).usesLeft, 0);
  assert.equal(resurrectionHasUse(state.team, SAVE_MS), false);
  assertBorne("5 uses spent", resurrectionAbove);
});

// Catches points of a skill reckoned below zero from ranks above the prices of their branch, points
// spent above the thresholds of practice or a rank above the level of its tier, and a purchase that
// throws on them.
test("ranks above the prices, the practice and the tiers of the data are borne through the steps of play", () => {
  // invariant: over-limit-game-state
  assertBorne(
    "ranks beyond the prices, the practice and the tiers",
    ranksAbove,
  );
});

// Catches a count of blows at or above the stick's limit that throws or reckons a number below zero at a
// strike or at the end of a map run.
test("blows lost above a stick's limit are borne through the steps of play", () => {
  // invariant: over-limit-game-state
  assertBorne("1000 blows lost by every stick", blowsAbove);
});

// Catches nature energy above its cap that throws or reckons a number below zero in a game minute or a
// fight.
test("nature energy above its cap is borne through the steps of play", () => {
  // invariant: over-limit-game-state
  assertBorne("150 of nature energy", natureEnergyAbove);
});

// Catches an Otulina longer, or of more blows, than the data give that throws or reckons a number below zero
// as it wears off.
test("an Otulina longer or of more blows than the data give is borne through the steps of play", () => {
  // invariant: over-limit-game-state
  assertBorne("an Otulina of 1000 minutes and one of 50 blows", otulinaAbove);
});

// Catches a step of play that bears each limit alone and throws or reckons a number below zero where all
// of them stand above at once.
test("a game state with every limit of the data passed at once is borne through the steps of play", () => {
  // invariant: over-limit-game-state
  // decision: D-386 "The simulation keeps the limits of the balance data at the move that would pass them, not the load, and a game state above such a limit reads as full or exhausted."
  assertBorne("every limit passed", (game) => {
    for (const change of [
      chestAbove,
      backpacksAbove,
      resurrectionAbove,
      ranksAbove,
      blowsAbove,
      natureEnergyAbove,
      otulinaAbove,
    ])
      change(game);
  });
});
