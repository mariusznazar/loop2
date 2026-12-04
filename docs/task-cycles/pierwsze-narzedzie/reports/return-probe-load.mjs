import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  advanceMinutes,
  end,
  createCharacter,
  newGame,
  restart,
  send,
  settleDeath,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { putOnPiece } from "../../dist/browser/sim/gear.js";
import {
  advanceLoopRun,
  endLoopRun,
  startLoop,
} from "../../dist/browser/sim/loop.js";
import { editProgram } from "../../dist/browser/sim/programs.js";
import { streamState } from "../../dist/browser/sim/random.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import {
  loadSavedGame,
  SAVED_GAME_VERSION,
  savedGame,
} from "../../dist/browser/sim/saved-game.js";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";
import { newKnowingGame, withEdgeSolved } from "../../tests/sim/understanding-fixture.mjs";

const REAL_MS = 1760000000000;
const SAVE_MS = REAL_MS + 60000;
const ALWAYS = { kind: "always" };
const KICKING = programFromRules({
  condition: ALWAYS,
  action: { kind: "kick" },
});

/** The gear that holds no piece: each of the eight slots of the data holding none. */
const NO_GEAR_PIECES = {
  mainHand: null,
  secondHand: null,
  head: null,
  torso: null,
  legs: null,
  pocket1: null,
  pocket2: null,
  pocket3: null,
};

/** A piece of the club with the damage, the blows it withstands and the blows it has borne given. */
const club = (damage, blows, wear) => ({
  kind: "club",
  numbers: { damage, blows },
  wear,
});

/** A document of `state` as the game saves it and the browser stores it: the text of JSON, parsed again. */
function documentOf(state) {
  return JSON.parse(JSON.stringify(savedGame(withSaveTime(state, SAVE_MS))));
}

/** Asserts that `state`, saved and loaded back, is the state the document holds. A manual map run going on comes back paused, so it is saved paused. */
function assertLoadsAlike(state, label) {
  const document = documentOf(
    state.run === null ? state : { ...state, paused: true },
  );
  assert.deepEqual(
    loadSavedGame(document),
    { ok: true, state: document.game },
    label,
  );
}

const ENTRY = (item, count) => ({ item, count });
const RULE = (action) => ({ condition: ALWAYS, action });

/**
 * A game that knows everything, with Ala, Skraj lasu and Las solved, Ala holding enough practice in
 * the tree of simple tools to repair clubs, the first program holding the trip plan given, and the
 * chest holding what `chest` counts and `chestPieces` lists.
 */
function gameWith({
  rules,
  take = [],
  bring = [],
  chest = {},
  chestPieces = [],
}) {
  const created = createCharacter(newKnowingGame(), "Ala").state;
  const state = editProgram(created, 1, {
    ...programFromRules(...rules),
    tripPlan: { take, bring },
  }).state;
  return {
    ...state,
    solvedMaps: ["forestEdge", "forest"],
    team: {
      ...state.team,
      chest: { pieces: { ...chest } },
      chestPieces,
      characters: state.team.characters.map((character) => ({
        ...character,
        skills: {
          ...character.skills,
          toolmaking: { practice: 35, ranks: { repair: 1 } },
        },
      })),
    },
  };
}

/** Runs `body` with Las solved by a streak of `streak` minutes in place of its 480, and the data as they were after it. */
function withShortForest(streak, body) {
  const original = MAPS.forest;
  MAPS.forest = { ...original, solving: { streak } };
  try {
    return body();
  } finally {
    MAPS.forest = original;
  }
}


const HATCHET = "stoneHatchet";
const worn = { kind: HATCHET, numbers: { shortening: 4, uses: 30 }, wear: 29 };
const RULES = [
  RULE({ kind: "equip", item: HATCHET }),
  RULE({ kind: "craft", item: HATCHET }),
  RULE({ kind: "gather", resource: "stick" }),
  RULE({ kind: "explore" }),
  RULE({ kind: "wander" }),
];

/** Walks the manual map run to its completion, loading each saved minute; what the toporki did on the way. */
function walk(streak) {
  return withShortForest(streak, () => {
    let state = send(
      gameWith({
        rules: RULES,
        take: [ENTRY(HATCHET, 1), ENTRY("stone", 2), ENTRY("stick", 2), ENTRY("rope", 2)],
        bring: [ENTRY(HATCHET, 2)],
        chest: { [HATCHET]: 1, stone: 2, stick: 2, rope: 2 },
        chestPieces: [worn],
      }),
      { mapId: "forest", characterId: 1 },
      REAL_MS,
    ).state;
    const seen = { made: 0, putOn: 0, broke: 0, worn: 0 };
    let before = state.run.character;
    let loaded = 0;
    while (!state.run.completion && !state.run.death && state.run.minute < 400) {
      state = advanceMinutes(state, 1).state;
      if (state.run.death) break;
      assertLoadsAlike(state, `minute ${state.run.minute}`);
      loaded += 1;
      const after = state.run.character;
      const was = before.gearPieces.pocket1;
      const is = after.gearPieces.pocket1;
      if (after.backpack[HATCHET] > before.backpack[HATCHET]) seen.made += 1;
      if (was === null && is !== null) seen.putOn += 1;
      if (was !== null && is === null) seen.broke += 1;
      if (was !== null && is !== null && is.wear > was.wear) seen.worn += 1;
      before = after;
    }
    console.log("streak", streak, "minutes loaded alike", loaded, "completion", JSON.stringify(state.run.completion), "death", JSON.stringify(state.run.death));
    console.log(" seen", JSON.stringify(seen));
    if (state.run.completion) {
      const ended = end(state).state;
      assertLoadsAlike(ended, "after the end");
      console.log(" after the end loads alike; pocket1", JSON.stringify(ended.team.characters[0].gearPieces.pocket1));
      console.log(" chest", JSON.stringify(ended.team.chestPieces));
    }
  });
}
walk(150);

withShortForest(60, () => {
  const base = gameWith({
    rules: [RULE({ kind: "gather", resource: "stick" }), RULE({ kind: "explore" }), RULE({ kind: "wander" })],
    chest: { [HATCHET]: 2 },
    chestPieces: [
      { kind: HATCHET, numbers: { shortening: 5, uses: 30 }, wear: 28 },
      { kind: HATCHET, numbers: { shortening: 2, uses: 27 }, wear: 0 },
    ],
  });
  let state = putOnPiece(base, 1, "pocket1", HATCHET).state;
  state = putOnPiece(state, 1, "pocket3", HATCHET).state;
  assertLoadsAlike(state, "two toporki put on");
  state = startLoop(state, { mapId: "forest", characterId: 1 }, REAL_MS).state;
  assertLoadsAlike(state, "the earning loop started");
  let loaded = 0;
  while (!state.loops[1].run.completion && !state.loops[1].run.death) {
    state = advanceLoopRun(state, 1, 1).state;
    if (state.loops[1].run.completion || state.loops[1].run.death) break;
    assertLoadsAlike(state, `loop minute ${state.loops[1].run.minute}`);
    loaded += 1;
  }
  console.log("loop minutes loaded alike", loaded, "completion", JSON.stringify(state.loops[1].run.completion));
  console.log(" map run pockets", JSON.stringify(state.loops[1].run.character.gearPieces));
  state = endLoopRun(state, 1, REAL_MS).state;
  assertLoadsAlike(state, "the merge");
  console.log(" after the merge loads alike", JSON.stringify(state.team.characters[0].gearPieces));
});
console.log("probe done");
