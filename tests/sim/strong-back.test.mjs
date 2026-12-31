// „Mocne plecy”, the branch of „Zbieranie małych przedmiotów” that raises the character's carrying
// capacity by a place of the backpack for each of its 8 ranks (D-64, D-379): who may buy it, what each
// reader of the height of the backpack then sees, and from when (D-200). Every number is written out.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  buyBranch,
  takeBackBranch,
} from "../../dist/browser/sim/branch-ranks.js";
import { backpackCap, newGear } from "../../dist/browser/sim/character.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  advanceMinutes,
  createCharacter,
  restart,
  send,
  setPaused,
  setProgram,
  settleDeath,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { extractionRefusal } from "../../dist/browser/sim/extraction.js";
import { reforged } from "../../dist/browser/sim/furnace.js";
import { finishGathering } from "../../dist/browser/sim/gathering.js";
import { startLoop } from "../../dist/browser/sim/loop.js";
import { lootBeaten } from "../../dist/browser/sim/loot.js";
import { chooseActivity } from "../../dist/browser/sim/program.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { skillProgress } from "../../dist/browser/sim/skills.js";
import { tripLoot } from "../../dist/browser/sim/trip.js";
import { waitedThings } from "../../dist/browser/sim/waited-things.js";
import { suppressedOn } from "../../dist/browser/sim/surroundings.js";
import { programFromRules } from "./program-fixture.mjs";
import { completedByAll, newKnowingGame } from "./understanding-fixture.mjs";

const T0 = 1_760_000_000_000;
const FOREST = { mapId: "forest", characterId: 1 };
const IDLE = programFromRules();

/** A knowing game whose Ala has `practice` in gathering and `ranks` of its branches. */
function game({ practice = 7800, ranks = {}, take = [], chest = {} } = {}) {
  const program = {
    ...IDLE,
    tripPlan: { take, bring: [], ...(take.length && { waitForAll: true }) },
  };
  let state = setProgram(newKnowingGame(), program).state;
  state = createCharacter(state, "Ala").state;
  state = completedByAll({ ...state, solvedMaps: ["forestEdge", "forest"] });
  const [ala] = state.team.characters;
  return {
    ...state,
    team: {
      ...state.team,
      chest: { pieces: chest },
      characters: [
        {
          ...ala,
          skills: {
            ...ala.skills,
            smallItemGathering: { practice, ranks },
          },
        },
      ],
    },
  };
}

const bought = (state, times) => {
  let next = state;
  for (let i = 0; i < times; i += 1)
    next = buyBranch(next, 1, "strongBack").state;
  return next;
};

/** The height of the backpack of the team's Ala on `mapId`. */
const heightOf = (state, mapId = "forest") =>
  backpackCap(state.team.characters[0], suppressedOn(mapId));

const rankOf = (state) =>
  state.team.characters[0].skills.smallItemGathering.ranks.strongBack ?? 0;

/** A character of a map run holding `rank` ranks and `backpack`, on the tile of a forest run. */
function running(rank, backpack) {
  const { run } = send(
    game({ ranks: rank ? { strongBack: rank } : {} }),
    FOREST,
    T0,
  ).state;
  return {
    ...run,
    character: {
      ...run.character,
      backpack: { ...run.character.backpack, ...backpack },
    },
  };
}

test("„Mocne plecy” opens at level 5 of gathering, which 280 gatherings reach", () => {
  // decision: D-496 "Each branch stands in the tier of the level of its character skill given after its name"
  assert.equal(rankOf(bought(game({ practice: 279 }), 1)), 0);
  assert.equal(rankOf(bought(game({ practice: 280 }), 1)), 1);
});

test("each of the 8 ranks adds a place to the backpack, 15 to 23, and 28 with the hide carrier", () => {
  // decision: D-64 "The carrying capacity of a new character is 15 places, and each rank the character holds of „Mocne plecy”, a branch of „Zbieranie małych przedmiotów”, raises it by 1, over 8 ranks up to 23."
  const heights = [];
  let state = game();
  for (let rank = 0; rank <= 8; rank += 1) {
    heights.push(heightOf(state));
    state = bought(state, 1);
  }
  assert.deepEqual(heights, [15, 16, 17, 18, 19, 20, 21, 22, 23]);
  assert.equal(rankOf(state), 8, "no ninth rank");
  const [ala] = state.team.characters;
  const carrying = { ...ala, gear: { ...newGear(), back: "hideCarrier" } };
  assert.equal(backpackCap(carrying, suppressedOn("forest")), 28);
});

test("the ranks cost 1, 1, 1, 1, 1, 2, 2 and 3 of the 15 points of the tree's thresholds", () => {
  // decision: D-379 "Each of the branches below gives the effect named too, and its ranks cost the points listed, in order"
  // decision: D-495 "„Zbieranie małych przedmiotów” gives a level and a point also at 1350, 1800, 2350, 3000, 3900, 5000, 6300 and 7800, in the same data."
  let state = game();
  const left = [];
  for (let rank = 0; rank <= 8; rank += 1) {
    left.push(
      skillProgress(state.team.characters[0].skills, "smallItemGathering")
        .points,
    );
    state = bought(state, 1);
  }
  assert.deepEqual(left, [15, 14, 13, 12, 11, 10, 8, 6, 3]);
  // The sixth rank of the 8 costs 2, so 6 points at 450 practice buy the first five and no more.
  assert.equal(rankOf(bought(game({ practice: 450 }), 8)), 5);
});

test("a saved character's practice above the new thresholds gives their points on the load", () => {
  const old = game({ practice: 1800, ranks: { keenEye: 3 } });
  const { state } = loadSavedGame(
    JSON.parse(JSON.stringify(savedGame(withSaveTime(old, T0)))),
  );
  // 9 of the thresholds reached, less the 3 points of the eye.
  assert.equal(
    skillProgress(state.team.characters[0].skills, "smallItemGathering").points,
    6,
  );
});

test("on a map that suppresses gathering the bought places are not there", () => {
  // decision: D-120 "On a map whose data list a character skill as suppressed, a character in a map run there uses neither the actions of that skill nor its branches"
  const state = bought(game(), 2);
  const kept = MAPS.forest.suppresses;
  MAPS.forest.suppresses = ["smallItemGathering"];
  try {
    assert.equal(heightOf(state), 15);
  } finally {
    MAPS.forest.suppresses = kept;
  }
  assert.equal(heightOf(state), 17);
});

test("the gathering, the loot, the list „Wynieś” and „Wolne miejsca w plecaku” take the raised height", () => {
  const full = running(2, { berry: 15 });
  const patrol = finishGathering(
    {
      mapId: "forest",
      tiles: full.tiles.map((tile) => ({
        ...tile,
        revealed: true,
        stock: { berry: 5 },
      })),
      character: full.character,
      gatherRandom: full.gatherRandom,
    },
    "berry",
    true,
    full.character.skills,
  );
  assert.equal(patrol.character.backpack.berry, 17, "gathering");

  const looted = lootBeaten(
    full.character,
    "wolf",
    1,
    suppressedOn("forest"),
    [],
  );
  assert.equal(
    looted.event.taken.reduce((sum, entry) => sum + entry.count, 0),
    2,
    "loot",
  );

  const carrying = running(2, { berry: 17 });
  assert.deepEqual(
    tripLoot(
      { ...carrying, bringPlan: [{ item: "berry", count: 40 }] },
      { pieces: {} },
      { ...MAPS.forest, carryOut: undefined },
    ),
    [{ item: "berry", count: 17 }],
    "the list „Wynieś”",
  );

  const ask = programFromRules({
    condition: { kind: "backpackRoomBelow", value: 2 },
    action: { kind: "wander" },
  });
  // 2 free places at 17 is not below 2; 1 free place is.
  assert.equal(chooseActivity(running(2, { berry: 15 }), ask).kind, "wait");
  assert.equal(chooseActivity(running(2, { berry: 16 }), ask).kind, "rule");
});

test("a rank bought in the pause of a map run waits for the next one, and „Restart” keeps the skills of the run it replaces", () => {
  // decision: D-200 "The player buys so also while a manual map run waits in a pause, or has ended and waits for „Restart” or „Zakończ”, and „Restart” then starts with the skills of the map run it replaces"
  // The list „Zabierz” asks for 16 berries, and the send leaves 15 in the chest: a whole set for the
  // next start at 15 places alone.
  const take = [{ item: "berry", count: 16 }];
  const sent = send(game({ take, chest: { berry: 30 } }), FOREST, T0).state;
  const paused = bought(setPaused(sent, true).state, 1);
  assert.equal(rankOf(paused), 1);
  assert.equal(backpackCap(paused.run.character, suppressedOn("forest")), 15);
  const again = restart(paused);
  assert.equal(again.events[0]?.kind, "mapRunEnded", "Restart works");
  assert.equal(
    backpackCap(again.state.run.character, suppressedOn("forest")),
    15,
  );
});

test("„Restart” after a death that took the ranks asks for the whole set of the backpack the character was left with", () => {
  // decision: D-200 "The player buys so also while a manual map run waits in a pause, or has ended and waits for „Restart” or „Zakończ”, and „Restart” then starts with the skills of the map run it replaces, or, after a death that took the character's practice and ranks, with what the character was left with"
  // The send takes 16 berries at 17 places and leaves 15: a whole set at 15 places, not at 17.
  const take = [{ item: "berry", count: 16 }];
  const two = game({ ranks: { strongBack: 2 }, take, chest: { berry: 31 } });
  // No use of the resurrection is left, so the death takes the practice and the ranks.
  const spent = {
    ...two,
    team: {
      ...two.team,
      resurrectionUsesSpent: 3,
      resurrectionNextReturnAtMs: T0 + 1,
    },
  };
  const sent = send(spent, FOREST, T0).state;
  assert.equal(sent.run.character.backpack.berry, 16);
  const dead = advanceMinutes(sent, 10_000).state;
  const settled = settleDeath(dead, T0).state;
  assert.equal(settled.run.deathSettlement.kind, "progressLost");
  const again = restart(settled);
  assert.equal(again.events[0]?.kind, "mapRunEnded", "Restart works");
  assert.equal(again.state.run.character.backpack.berry, 15);
});

test("at a character waiting for the whole set a rank bought or taken back changes the set at once", () => {
  // decision: D-200 "At a character whose earning loop waits for the things of its list „Zabierz” (D-179), a rank bought acts at once, as at any character at the camp."
  // decision: D-492 "At a character whose earning loop waits for the things of its list „Zabierz” (D-179), it stops acting at once, as at any character at the camp."
  const take = [{ item: "berry", count: 40 }];
  const state = startLoop(
    game({ take, chest: { berry: 2 } }),
    FOREST,
    T0,
  ).state;
  const needed = (at) => waitedThings(at, 1).map((thing) => thing.needed);
  assert.deepEqual(needed(state), [15]);
  const more = bought(state, 2);
  assert.deepEqual(needed(more), [17]);
  assert.deepEqual(needed(takeBackBranch(more, 1, "strongBack").state), [16]);
});

test("„Rozłup” and „Przekuj” count their room up to the raised height", () => {
  const holding = (rank, backpack) => ({
    at: { q: 0, r: 0 },
    traits: { carryingCapacity: 15 },
    skills: {
      smallItemGathering: {
        practice: 7800,
        ranks: rank ? { strongBack: rank } : {},
      },
    },
    gear: { ...newGear(), mainHand: "ironPickaxe" },
    gearPieces: {
      mainHand: { kind: "ironPickaxe", numbers: { uses: 50 }, wear: 0 },
    },
    backpack: { ore: 0, berry: 0, sword: 0, ...backpack },
    backpackPieces: [],
  });
  const split = { kind: "split", resource: "ore" };
  const refusal = (rank) =>
    extractionRefusal(
      holding(rank, { berry: 15 }),
      suppressedOn("forest"),
      4,
      split,
    );
  assert.equal(refusal(0), "plecak pełny");
  assert.equal(refusal(2), null);

  // A sword worn out among 15 pieces gives its place back and asks for 3 places of ore.
  const reforging = (rank) => {
    const character = {
      ...holding(rank, { berry: 14, sword: 1 }),
      backpackPieces: [
        { kind: "sword", numbers: { damage: 18, blows: 40 }, wear: 40 },
      ],
    };
    const furnace = { at: character.at, minutesLeft: 20 };
    return reforged({ mapId: "forest", furnace, character }, "sword");
  };
  assert.equal(reforging(0), null);
  assert.equal(reforging(2).backpack.ore, 3);
});
