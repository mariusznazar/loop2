// Expectations: D-191, D-193, D-194, D-197, D-198, D-374, D-379, D-495 and D-562 in foundations/decisions.md.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { BRANCHES, SKILLS } from "../../dist/browser/sim/data/skills.js";
import {
  advanceMinutes,
  createCharacter,
  end,
  newGame,
  restart,
  send,
  setPaused,
  setProgram,
} from "../../dist/browser/sim/game.js";
import {
  newMapRun,
  pickActivity,
  stepMinute,
} from "../../dist/browser/sim/run.js";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { actionFeasible } from "../../dist/browser/sim/program.js";
import { nextRandom } from "../../dist/browser/sim/random.js";
import { neighbours } from "../../dist/browser/sim/hex.js";
import {
  actionMinutes,
  bindingBlowsOf,
  branchRank,
  skillBonus,
  skillProgress,
  skillsGrowing,
} from "../../dist/browser/sim/skills.js";
import { buyBranch } from "../../dist/browser/sim/branch-ranks.js";
import { editorRepertoire } from "../../dist/browser/sim/understanding.js";
import { programFromRules } from "./program-fixture.mjs";
import { fullUnderstanding, withEdgeSolved } from "./understanding-fixture.mjs";
// The fox of this file, 24 health and bites of 3 and 8, is the one the fixture lays.
import "./small-fox-fixture.mjs";

const ids = { mapId: "forest", characterId: 1 };
const empty = programFromRules();
const program = (action) =>
  programFromRules({ condition: { kind: "always" }, action });
const ranks = (skill, purchased, practice = 1000) => ({
  [skill]: { practice, ranks: purchased },
});
// The weapon tree at practice 15 and the tool tree at 22 reach their fourth level, above which a level moves no number.
const trees = (weapon, tool) => ({
  weaponCrafting: { practice: 15, ranks: weapon },
  toolCrafting: { practice: 22, ranks: tool },
});
const base = (skills = {}) =>
  newMapRun(MAPS.forest, 1, empty, ids, { skills }).run;
function ready(action, skills = {}) {
  const run = base(skills);
  return {
    ...run,
    tiles: run.tiles.map((tile) => ({
      ...tile,
      revealed: true,
      stock: { stick: 12, berry: 8 },
    })),
    current: {
      activity: { kind: "rule", ruleId: 1, action },
      startMinute: 0,
      endMinute: 1,
      stepTo: null,
    },
  };
}
function landed(run) {
  return stepMinute(run, MAPS.forest, empty).run;
}
function randomBetween(low, high) {
  for (let value = 1; ; value += 1) {
    const draw = nextRandom(value).value;
    if (draw >= low && draw < high) return value;
  }
}
function headquarters() {
  const state = createCharacter(
    createCharacter(withEdgeSolved(newGame()), "Ala").state,
    "Ola",
  ).state;
  return {
    ...state,
    understanding: fullUnderstanding(),
    team: {
      ...state.team,
      characters: state.team.characters.map((character) => ({
        ...character,
        skills: Object.fromEntries(
          Object.keys(SKILLS).map((id) => [id, { practice: 1000, ranks: {} }]),
        ),
      })),
    },
  };
}

test("new characters own independent zero practice and empty ranks, with level one and no points", () => {
  // decision: D-191 "A character skill has one practice counter and one curve, and what is saved of it is its practice and the ranks of branches bought, its level, free points and every effect being computed from these two"
  const state = createCharacter(
    createCharacter(newGame(), "Ala").state,
    "Ola",
  ).state;
  const archetype = ARCHETYPES[state.team.characters[0].archetypeId];
  for (const id of archetype.predispositions) {
    assert.deepEqual(state.team.characters[0].skills[id], {
      practice: 0,
      ranks: {},
    });
    assert.notEqual(
      state.team.characters[0].skills[id],
      state.team.characters[1].skills[id],
    );
    assert.equal(skillProgress(state.team.characters[0].skills, id).level, 1);
    assert.equal(skillProgress(state.team.characters[0].skills, id).points, 0);
  }
});

test("all cumulative thresholds of D-495 grant exactly one point and level each, then stop", () => {
  // decision: D-495 "Five of these skills give a level and a point at two amounts more, in the same data"
  // decision: D-191 "A character skill has one practice counter and one curve, and what is saved of it is its practice and the ranks of branches bought, its level, free points and every effect being computed from these two"
  // decision: D-191 "Each level gives points that buy ranks of branches of its own tree, at prices that differ from branch to branch, and each next level needs more practice than the one before"
  // decision: D-495 "The twenty-two character skills give a level and a point at each of these amounts of practice"
  const expected = {
    smallItemGathering: [
      30, 80, 160, 280, 450, 680, 980, 1350, 1800, 2350, 3000, 3900, 5000, 6300,
      7800,
    ],
    campfireCrafting: [20, 55, 110, 190, 300, 450, 650, 900, 1200],
    flameSpell: [2, 6, 14, 30, 60],
    exploration: [15, 45, 100, 200, 340, 540, 820],
    oneHandedCombat: [15, 40, 100, 300, 550, 870],
    kicking: [10, 30, 60, 105],
    dodging: [4, 15, 35, 65, 110, 175],
    eating: [15, 40, 80, 140, 230, 360, 540],
    tending: [10, 28, 60, 110, 180, 275, 400, 560, 760],
    weaponCrafting: [3, 8, 15, 25, 40, 60, 85, 115],
    toolCrafting: [5, 12, 22, 35, 55, 80, 110, 145, 185],
    clothingCrafting: [3, 8, 15, 25, 40, 60, 85, 115, 150, 190],
    fireStriking: [2, 6, 14, 30, 60],
    wrapSpell: [5, 15, 35, 80, 140, 220],
    sparkSpell: [10, 30, 70, 130, 220],
    gustSpell: [5, 15, 30, 55, 90],
    senseSpell: [10, 30, 70, 130, 220, 340, 500, 710],
    renewSpell: [5, 15, 35, 80, 140, 220, 325],
    emberSpell: [5, 15, 30, 55, 90],
    frostSpell: [5, 15, 30, 55, 90],
    enchanting: [1, 3, 6, 10, 16, 24],
  };
  for (const [id, thresholds] of Object.entries(expected)) {
    thresholds.forEach((threshold, index) => {
      assert.equal(
        skillProgress(ranks(id, {}, threshold - 1), id).level,
        index + 1,
      );
      assert.deepEqual(skillProgress(ranks(id, {}, threshold), id), {
        level: index + 2,
        points: index + 1,
        next: thresholds[index + 1] ?? null,
      });
    });
    assert.equal(
      skillProgress(ranks(id, {}, 100000), id).points,
      thresholds.length,
    );
  }
});

test("the branches of „Zaklinanie przedmiotów” stand in tiers 1 to 5, with their prices and the points they give", () => {
  // decision: D-496 "„Zaklinanie przedmiotów” holds „Mocniejszy płomyk” 1, „Dłuższe ciepło” 2, „Żar w broni” 3, „Szron w broni” 4 and „Tańsze zaklinanie” 5, in the same data."
  // decision: D-793 "Each rank of a branch below gives the effect named, and the ranks of a branch cost the points listed, in order: „Mocniejszy płomyk” 1 more damage that „płomyk” takes off the creature's blow, prices 1, 1; „Dłuższe ciepło” 30 more minutes of the warmth of clothing, price 1. „Żar w broni” and „Szron w broni” cost 2 each and give no number"
  const enchanting = Object.entries(BRANCHES)
    .filter(([, branch]) => branch.skill === "enchanting")
    .map(([id, branch]) => [id, branch.tier, branch.costs]);
  assert.deepEqual(enchanting, [
    ["strongerWeaponFlame", 1, [1, 1]],
    ["longerClothingWarmth", 2, [1]],
    ["weaponEmber", 3, [2]],
    ["weaponFrost", 4, [2]],
    ["cheaperEnchanting", 5, [1, 1]],
  ]);
});

test("purchases charge successive costs in one skill, cannot overspend or exceed rank, and never affect another character", () => {
  // decision: D-191 "A character skill has one practice counter and one curve, and what is saved of it is its practice and the ranks of branches bought, its level, free points and every effect being computed from these two"
  // decision: D-191 "Each level gives points that buy ranks of branches of its own tree, at prices that differ from branch to branch, and each next level needs more practice than the one before"
  // decision: D-379 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order"
  let state = headquarters();
  const input = state;
  const original = structuredClone(state);
  for (let count = 0; count < 2; count++)
    state = buyBranch(state, 1, "neatConstruction").state;
  assert.equal(
    branchRank(state.team.characters[0].skills, "neatConstruction"),
    2,
  );
  assert.equal(
    skillProgress(state.team.characters[0].skills, "campfireCrafting").points,
    5,
  );
  state = buyBranch(state, 1, "neatConstruction").state;
  assert.equal(
    branchRank(state.team.characters[0].skills, "neatConstruction"),
    3,
  );
  assert.equal(
    skillProgress(state.team.characters[0].skills, "campfireCrafting").points,
    3,
  );
  assert.equal(buyBranch(state, 1, "neatConstruction").state, state);
  state = buyBranch(state, 1, "carefulFeeding").state;
  state = buyBranch(state, 1, "carefulFeeding").state;
  assert.equal(
    branchRank(state.team.characters[0].skills, "carefulFeeding"),
    2,
  );
  assert.equal(
    skillProgress(state.team.characters[0].skills, "campfireCrafting").points,
    1,
  );
  assert.equal(buyBranch(state, 1, "carefulFeeding").state, state);
  assert.deepEqual(state.team.characters[1], original.team.characters[1]);
  let kicking = buyBranch(headquarters(), 1, "heavierKick").state;
  kicking = buyBranch(kicking, 1, "heavierKick").state;
  assert.equal(branchRank(kicking.team.characters[0].skills, "heavierKick"), 2);
  assert.equal(buyBranch(kicking, 1, "heavierKick").state, kicking);
  let flame = buyBranch(headquarters(), 1, "cleanFlame").state;
  assert.equal(buyBranch(flame, 1, "cleanFlame").state, flame);
  assert.deepEqual(input, original);
});

test("Mocniejszy cios has four ranks at one point each, and its fifth purchase is refused", () => {
  // decision: D-379 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order"
  let state = headquarters();
  for (let count = 0; count < 4; count++)
    state = buyBranch(state, 1, "strongerStrike").state;
  assert.equal(
    branchRank(state.team.characters[0].skills, "strongerStrike"),
    4,
  );
  assert.equal(
    skillProgress(state.team.characters[0].skills, "oneHandedCombat").points,
    2,
  );
  assert.equal(buyBranch(state, 1, "strongerStrike").state, state);
});

// Catches a purchase let through while a manual map run goes on, the one wait in which the game
// still refuses it.
test("unknown trees, unknown characters, no skill and a manual map run that goes on refuse purchase", () => {
  // decision: D-200 "The player buys so also while a manual map run waits in a pause, or has ended and waits for „Restart” or „Zakończ”, and „Restart” then starts with the skills of the map run it replaces, or, after a death that took the character's practice and ranks, with what the character was left with, so not with a rank bought in that wait; while a manual map run goes on, neither paused nor ended, the game refuses a purchase"
  const state = headquarters();
  assert.equal(buyBranch(state, 99, "keenEye").state, state);
  const unknown = {
    ...state,
    understanding: { ...state.understanding, trees: [] },
  };
  assert.equal(buyBranch(unknown, 1, "keenEye").state, unknown);
  const absent = {
    ...state,
    team: {
      ...state.team,
      characters: [{ ...state.team.characters[0], skills: {} }],
    },
  };
  assert.equal(buyBranch(absent, 1, "keenEye").state, absent);
  const running = send(state, ids, 1).state;
  assert.equal(running.paused, false, "precondition: the map run goes on");
  assert.equal(buyBranch(running, 1, "keenEye").state, running);
  assert.equal(
    buyBranch(running, 2, "keenEye").state,
    running,
    "another character's purchase waits too while the map run goes on",
  );
});

// Catches the old refusal kept for a map run that waits in a pause, at a discovery, or after its end
// in a death or a completion, until „Restart” or „Zakończ”.
test("a purchase is taken while a manual map run waits in a pause or has ended in a death or a completion", () => {
  // decision: D-200 "The player buys so also while a manual map run waits in a pause, or has ended and waits for „Restart” or „Zakończ”"
  const running = send(headquarters(), ids, 1).state;
  for (const [name, waiting] of [
    ["a pause", setPaused(running, true).state],
    [
      "a completion",
      { ...running, run: { ...running.run, completion: { minute: 1 } } },
    ],
    [
      "a death",
      {
        ...running,
        run: { ...running.run, death: { minute: 1, cause: "cold" } },
      },
    ],
  ]) {
    for (const id of [1, 2]) {
      const bought = buyBranch(waiting, id, "keenEye").state;
      const character = bought.team.characters.find((each) => each.id === id);
      assert.equal(
        branchRank(character.skills, "keenEye"),
        1,
        `${name}: ${id}`,
      );
      assert.deepEqual(
        bought.run,
        waiting.run,
        `${name}: the map run stays as it was`,
      );
    }
  }
});

// Catches a rank bought in the wait that reaches the map run going on or the one „Restart” starts,
// and one that does not reach the next map run sent after „Zakończ”.
test("a rank bought while the map run waits leaves its skills as they were; „Restart” starts without it, and the next map run after „Zakończ” starts with it", () => {
  // decision: D-200 "The player buys a branch rank with „Kup” on the screen Postać, at a character in an earning loop too, and the rank acts from that character's next map run, the next map run of that earning loop included, while the map run going on keeps the skills of its start"
  // decision: D-200 "The player buys so also while a manual map run waits in a pause, or has ended and waits for „Restart” or „Zakończ”, and „Restart” then starts with the skills of the map run it replaces"
  const running = send(headquarters(), ids, 1).state;
  for (const [name, waiting] of [
    ["a pause", setPaused(running, true).state],
    [
      "a completion",
      { ...running, run: { ...running.run, completion: { minute: 1 } } },
    ],
  ]) {
    const bought = buyBranch(waiting, 1, "patrol").state;
    assert.equal(
      branchRank(bought.team.characters[0].skills, "patrol"),
      1,
      name,
    );
    assert.equal(branchRank(bought.run.character.skills, "patrol"), 0, name);
    const restarted = restart(bought).state;
    assert.equal(branchRank(restarted.run.character.skills, "patrol"), 0, name);
    assert.equal(
      branchRank(restarted.team.characters[0].skills, "patrol"),
      1,
      `${name}: the character keeps the rank`,
    );
    const next = send(end(restarted).state, ids, 2).state;
    assert.equal(branchRank(next.run.character.skills, "patrol"), 1, name);
  }
});

test("a rank gives its bonus only under the branch's own skill, and a rank of no branch gives none", () => {
  const skills = {
    smallItemGathering: { practice: 0, ranks: { keenEye: 1 } },
    exploration: { practice: 0, ranks: { keenEye: 1, noSuchBranch: 1 } },
  };
  assert.equal(skillBonus(skills, "gatherChance"), 0.05);
});

// decision: D-374 "An action shortened by bought branches or by a tool lasts at least one game minute."
// D-374: 3 - 2*2 is clamped to one minute.
test("every walking action with both ranks of Długi krok lasts at least one minute on a step of 3 minutes", () => {
  const skills = ranks("exploration", { longStep: 2 }, 200);
  const run = ready({ kind: "wander" }, skills);
  for (const action of [
    { kind: "wander" },
    { kind: "walkTo", resource: "stick" },
    { kind: "walkToCampfire" },
  ]) {
    const elsewhere = run.tiles.find(
      (tile) =>
        tile.at.q !== run.character.at.q || tile.at.r !== run.character.at.r,
    );
    const fixture = {
      ...run,
      tiles: run.tiles.map((tile) => ({
        ...tile,
        stepMinutes: 3,
        stock: tile === elsewhere ? { stick: 12 } : {},
      })),
      campfires: [{ at: elsewhere.at, minutesLeft: 0 }],
    };
    const picked = pickActivity(fixture, program(action)).run;
    assert.equal(picked.current.activity.action.kind, action.kind);
    assert.equal(picked.current.endMinute - picked.current.startMinute, 1);
  }
});

// D-374: a gathering shortened by a toporek of 12 minutes lasts one minute, not 10 - 12.
test("a gathering shortened by a toporek lasts at least one game minute", () => {
  // decision: D-374 "An action shortened by bought branches or by a tool lasts at least one game minute"
  const gear = Object.fromEntries(
    [
      "mainHand",
      "secondHand",
      "head",
      "torso",
      "legs",
      "pocket1",
      "pocket2",
      "pocket3",
      "back",
    ].map((slot) => [slot, null]),
  );
  const character = {
    gear: { ...gear, pocket1: "stoneHatchet" },
    gearPieces: {
      ...gear,
      pocket1: {
        kind: "stoneHatchet",
        numbers: { shortening: 12, uses: 30 },
        wear: 0,
      },
    },
  };
  assert.equal(actionMinutes(10, "gather", {}, "stick", character), 1);
});

test("numeric branches shorten exploration, crafting, both spells and eating at action start", () => {
  // decision: D-379 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order"
  for (const [action, skill, purchased, expected] of [
    [{ kind: "explore" }, "exploration", { practicedStep: 3 }, 11],
    [
      { kind: "craftCampfire" },
      "campfireCrafting",
      { neatConstruction: 2 },
      10,
    ],
    [{ kind: "lightCampfire" }, "flameSpell", { quickHand: 3 }, 2],
    [{ kind: "lightItem", item: "stick" }, "flameSpell", { quickHand: 3 }, 2],
    [{ kind: "eat", item: "berry" }, "eating", { quickMeal: 3 }, 2],
  ]) {
    const run = ready(action, ranks(skill, purchased));
    const fixture = {
      ...run,
      tiles: run.tiles.map((tile) => ({
        ...tile,
        revealed: action.kind !== "explore",
      })),
      character: {
        ...run.character,
        backpack: { ...run.character.backpack, stick: 6, berry: 1 },
      },
      campfires:
        action.kind === "lightCampfire"
          ? [{ at: run.character.at, minutesLeft: 0 }]
          : [],
    };
    const picked = pickActivity(fixture, program(action)).run;
    assert.equal(picked.current.endMinute, expected);
  }
});

test("meal and walking bonuses apply to their own actions when both are bought", () => {
  // decision: D-379 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order"
  // D-379: Szybki posiłek 1 shortens eating 5 - 1 = 4;
  // Długi krok 1 shortens walking 5 - 2 = 3, not both by their sum.
  const skills = {
    ...ranks("eating", { quickMeal: 1 }, 15),
    ...ranks("exploration", { longStep: 1 }, 15),
  };
  const run = base(skills);
  const fixture = {
    ...run,
    character: {
      ...run.character,
      backpack: { ...run.character.backpack, berry: 1 },
    },
  };
  const before = structuredClone(fixture);
  for (const [action, minutes] of [
    [{ kind: "eat", item: "berry" }, 4],
    [{ kind: "wander" }, 3],
  ]) {
    const started = pickActivity(fixture, program(action)).run;
    assert.equal(started.current.activity.action.kind, action.kind);
    assert.equal(
      started.current.endMinute - started.current.startMinute,
      minutes,
    );
  }
  assert.deepEqual(fixture, before);
});

test("send and restart take independent rank snapshots and a restart discards run practice", () => {
  // decision: D-200 "The player buys a branch rank with „Kup” on the screen Postać, at a character in an earning loop too, and the rank acts from that character's next map run, the next map run of that earning loop included, while the map run going on keeps the skills of its start"
  const hq = buyBranch(headquarters(), 1, "patrol").state;
  const before = structuredClone(hq);
  const sent = send(hq, ids, 1).state;
  assert.notEqual(sent.run.character.skills, hq.team.characters[0].skills);
  assert.notEqual(
    sent.run.character.skills.smallItemGathering.ranks,
    hq.team.characters[0].skills.smallItemGathering.ranks,
  );
  const changed = {
    ...sent,
    team: headquarters().team,
    run: { ...sent.run, practice: { smallItemGathering: 4 } },
  };
  const restarted = restart(changed).state;
  assert.equal(branchRank(restarted.run.character.skills, "patrol"), 1);
  assert.deepEqual(restarted.run.practice, {});
  assert.deepEqual(hq, before);
});

test("practice appears at the effect minute, once for all tiles of Zwiad, and never on an already revealed tile", () => {
  // decision: D-394 "The simulation keeps `actionFeasible`, the function that tells whether an action can start now"
  // decision: D-394 "A clean-up does not remove it because the game has no caller of it"
  // decision: D-193 "An action ending in effect adds one practice to the character skill its pair of verb and target grows, in the game minute of that effect, even if the effect includes several pieces or tiles"
  // decision: D-198 "With the bought branch „Zwiad”, exploration reveals the current tile and its neighbours together, while still requiring the current tile to be unrevealed"
  const run = base(ranks("exploration", { scout: 1 }));
  const started = pickActivity(run, program({ kind: "explore" })).run;
  let current = started;
  for (let minute = 0; minute < 19; minute++) current = landed(current);
  assert.deepEqual(current.practice, {});
  const finished = stepMinute(current, MAPS.forest, empty);
  assert.deepEqual(finished.run.practice, { exploration: 1 });
  assert.equal(
    finished.events.filter((event) => event.kind === "tileRevealed").length,
    7,
  );
  assert.equal(actionFeasible(finished.run, { kind: "explore" }), false);
});

test("gather miss grants none, an improved chance hits, and full hand respects stock and backpack limits", () => {
  // decision: D-64 "The backpack's cap counts the places that all its items take together"
  // decision: D-191 "A character skill grows by practice, which counts only its actions that ended in effect"
  // decision: D-193 "An action ending in effect adds one practice to the character skill its pair of verb and target grows, in the game minute of that effect, even if the effect includes several pieces or tiles"
  // decision: D-197 "„Pełna garść” likewise takes no more pieces than remain on the tile or fit in the backpack"
  // decision: D-379 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order"
  const action = { kind: "gather", resource: "stick" };
  const miss = { ...ready(action), gatherRandom: randomBetween(0.71, 0.74) };
  assert.deepEqual(landed(miss).practice, {});
  const improved = {
    ...miss,
    character: {
      ...miss.character,
      skills: ranks("smallItemGathering", { keenEye: 1 }),
    },
  };
  assert.equal(landed(improved).character.backpack.stick, 1);
  for (const [stock, carried, expected] of [
    [12, 0, 2],
    [1, 0, 1],
    [12, 14, 1],
    [12, 15, 0],
    [0, 0, 0],
  ]) {
    const run = ready(action, ranks("smallItemGathering", { fullHand: 1 }));
    const fixture = {
      ...run,
      gatherRandom: randomBetween(0, 0.7),
      tiles: run.tiles.map((tile) => ({ ...tile, stock: { stick: stock } })),
      character: {
        ...run.character,
        backpack: { ...run.character.backpack, berry: carried },
      },
    };
    const result = landed(fixture);
    assert.equal(result.character.backpack.stick, expected);
    assert.deepEqual(
      result.practice,
      expected ? { smallItemGathering: 1 } : {},
    );
  }
});

test("Obchód is guaranteed, lasts 40 minutes, takes at most 12, available stock and free space, and leaves random stream alone", () => {
  // decision: D-394 "The simulation keeps `actionFeasible`, the function that tells whether an action can start now"
  // decision: D-394 "A clean-up does not remove it because the game has no caller of it"
  // decision: D-64 "The backpack's cap counts the places that all its items take together"
  // decision: D-65 "A character carries out a gathering while its backpack has a free place under its cap"
  // decision: D-193 "An action ending in effect adds one practice to the character skill its pair of verb and target grows, in the game minute of that effect, even if the effect includes several pieces or tiles"
  // decision: D-197 "The gathering tree has the branch „Obchód”, which opens „Obchód — {zasób}”: a guaranteed batch of the chosen resource from the current tile, up to the amount in the data, the tile’s remaining stock and the backpack’s remaining capacity"
  // decision: D-379 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order"
  const action = { kind: "patrol", resource: "stick" };
  for (const [stock, carried, expected] of [
    [20, 0, 12],
    [3, 0, 3],
    [20, 13, 2],
    [0, 0, 0],
    [20, 15, 0],
  ]) {
    const run = ready(action, ranks("smallItemGathering", { patrol: 1 }));
    const fixture = {
      ...run,
      tiles: run.tiles.map((tile) => ({ ...tile, stock: { stick: stock } })),
      character: {
        ...run.character,
        backpack: { ...run.character.backpack, berry: carried },
      },
    };
    const result = landed(fixture);
    assert.equal(result.character.backpack.stick, expected);
    assert.equal(result.gatherRandom, run.gatherRandom);
    assert.deepEqual(
      result.practice,
      expected ? { smallItemGathering: 1 } : {},
    );
    const picked = pickActivity(fixture, program(action)).run;
    assert.equal(picked.current.activity.kind, expected ? "rule" : "wait");
    if (expected) assert.equal(picked.current.endMinute, 40);
  }
  assert.equal(actionFeasible(ready(action), action), false);
});

test("clean flame needs no stick but still costs ten energy; item lighting still needs its piece", () => {
  // decision: D-394 "The simulation keeps `actionFeasible`, the function that tells whether an action can start now"
  // decision: D-394 "A clean-up does not remove it because the game has no caller of it"
  // decision: D-63 "With the bought branch „Czysty płomień”, „Zapal — ognisko” requires and consumes no sticks and costs the nature energy of ordinary lighting"
  // decision: D-177 "A mage carries out a spell while its nature energy reaches the spell's price"
  // decision: D-175 "Each spell costs the mage nature energy"
  // decision: D-193 "An action ending in effect adds one practice to the character skill its pair of verb and target grows, in the game minute of that effect, even if the effect includes several pieces or tiles"
  const action = { kind: "lightCampfire" };
  const run = ready(action, ranks("flameSpell", { cleanFlame: 1 }));
  const fixture = {
    ...run,
    natureEnergy: 10,
    body: { ...run.body, satiety: 30 },
    campfires: [{ at: run.character.at, minutesLeft: 0 }],
  };
  assert.equal(actionFeasible(fixture, action), true);
  assert.equal(actionFeasible({ ...fixture, natureEnergy: 9 }, action), false);
  const result = landed(fixture);
  assert.equal(result.natureEnergy, 0);
  assert.equal(result.campfires[0].minutesLeft, 60);
  assert.equal(result.character.backpack.stick, 0);
  assert.deepEqual(result.practice, { flameSpell: 1 });
  assert.equal(
    actionFeasible(fixture, { kind: "lightItem", item: "stick" }),
    false,
  );
  assert.deepEqual(landed({ ...fixture, natureEnergy: 9 }).practice, {});
});

test("crafting, feeding, item lighting and eating grant one only when their effect lands, even eating at full satiety", () => {
  // decision: D-191 "A character skill grows by practice, which counts only its actions that ended in effect"
  // decision: D-193 "An action ending in effect adds one practice to the character skill its pair of verb and target grows, in the game minute of that effect, even if the effect includes several pieces or tiles"
  // decision: D-193 "Eating has its effect when the food is eaten, even at full satiety"
  // decision: D-379 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order"
  for (const [action, skill, pieces] of [
    [{ kind: "craftCampfire" }, "campfireCrafting", 6],
    [{ kind: "feedCampfire", item: "stick" }, "campfireCrafting", 1],
    [{ kind: "lightItem", item: "stick" }, "flameSpell", 1],
    [{ kind: "eat", item: "berry" }, "eating", 1],
  ]) {
    const { kind } = action;
    const run = ready(action, ranks("campfireCrafting", { carefulFeeding: 2 }));
    const fixture = {
      ...run,
      body: { ...run.body, satiety: 101 },
      character: {
        ...run.character,
        backpack: {
          ...run.character.backpack,
          [kind === "eat" ? "berry" : "stick"]: pieces,
        },
      },
      campfires:
        kind === "feedCampfire"
          ? [{ at: run.character.at, minutesLeft: 10 }]
          : [],
    };
    const result = landed(fixture);
    assert.deepEqual(result.practice, { [skill]: 1 });
    if (kind === "feedCampfire")
      assert.equal(result.campfires[0].minutesLeft, 39);
    if (kind === "eat") assert.equal(result.body.satiety, 100);
    assert.deepEqual(
      landed({ ...fixture, character: run.character }).practice,
      {},
    );
  }
});

test("combat practice counts damaging effects and each successful dodge, not a failed one", () => {
  // decision: D-1261 "A dodge of the character and a dodge of a creature succeed with a chance in percent that the game's data give, and nothing else of a fight is drawn."
  // decision: D-191 "A character skill grows by practice, which counts only its actions that ended in effect"
  // decision: D-193 "An action ending in effect adds one practice to the character skill its pair of verb and target grows, in the game minute of that effect, even if the effect includes several pieces or tiles"
  // decision: D-193 "Eating has its effect when the food is eaten, even at full satiety; a dodge has its effect when any blow of a creature missed by it, counted in the turn of that blow."
  // decision: D-379 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order"
  // The fox has no defence, so every blow of the character lands.
  const stick = {
    ...base(ranks("oneHandedCombat", { strongerStrike: 4 })),
    character: {
      ...base(ranks("oneHandedCombat", { strongerStrike: 4 })).character,
      backpack: { stick: 1, berry: 0, moss: 0, fiber: 0 },
    },
  };
  const hit = resolveCombat(
    stick,
    "fox",
    program({ kind: "strike", item: "stick" }),
  );
  assert.equal(hit.exchanges[0].characterAction.damage, 14);
  assert.deepEqual(hit.practice, { oneHandedCombat: 2 });
  const kick = resolveCombat(
    base(ranks("kicking", { heavierKick: 1 }, 20)),
    "fox",
    program({ kind: "kick" }),
  );
  assert.equal(kick.exchanges[0].characterAction.damage, 4);
  // 15 nature energy pays three dodges of 5. The draws of the seeds (D-1261): 1 succeeds in all three
  // rounds, 2 in the first and third, 24 in the third alone.
  const dodged = (seed) =>
    resolveCombat(
      { ...base(), seed, natureEnergy: 15 },
      "fox",
      program({ kind: "dodge" }),
    ).practice;
  assert.deepEqual(dodged(1), { dodging: 3 });
  assert.deepEqual(dodged(2), { dodging: 2 });
  assert.deepEqual(dodged(24), { dodging: 1 });
  // The first bite of 3 kills before any later dodge.
  const dead = resolveCombat(
    {
      ...base(),
      seed: 24,
      body: { temperature: 37, satiety: 100, health: 3 },
    },
    "fox",
    program({ kind: "dodge" }),
  );
  assert.deepEqual(dead.practice, {});
});

test("the combat resolution minute adds its successful strikes to the run's earlier practice", () => {
  // decision: D-144 "The character uses „Uderz — {rzecz}”, whose targets are the items the game's data describe as a weapon, the stick, the club, the stone knife, the spear and the fang knife, which requires the weapon it names in the main hand of its gear, taken there from the backpack where the hand is empty (D-457), is not carried out while another weapon stands in the hand, and deals the damage"
  // decision: D-193 "An action ending in effect adds one practice to the character skill its pair of verb and target grows, in the game minute of that effect, even if the effect includes several pieces or tiles"
  // decision: D-379 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order"
  // D-379: 6 + 4*2 = 14 damage, so two strikes defeat the 24-health wolf.
  // The two effects add to three earlier strikes, while seven gathers stay seven.
  const run = newMapRun(
    MAPS.forestDeep,
    1,
    empty,
    { ...ids, mapId: "forestDeep" },
    { skills: ranks("oneHandedCombat", { strongerStrike: 4 }, 300) },
  ).run;
  const fixture = {
    ...run,
    minute: 4,
    practice: { smallItemGathering: 7, oneHandedCombat: 3 },
    character: {
      ...run.character,
      backpack: { ...run.character.backpack, stick: 1 },
    },
    activeCombat: { creatureId: "wolf", attackMinute: 0, resolveMinute: 5 },
  };
  const before = structuredClone(fixture);
  const result = stepMinute(
    fixture,
    MAPS.forestDeep,
    program({ kind: "strike", item: "stick" }),
  );
  assert.equal(result.run.minute, 5);
  assert.equal(result.run.activeCombat, null);
  assert.equal(result.run.lastCombat.result.outcome, "creatureDefeated");
  assert.deepEqual(result.run.practice, {
    smallItemGathering: 7,
    oneHandedCombat: 5,
  });
  assert.deepEqual(fixture, before);
});

// A run that holds no mark pays even when its map has been solved since it started (D-194, D-214).
// A marked run pays nothing: tests/sim/trip.test.mjs.
test("completion pays this minute's practice once to the runner of a run begun before its map was solved; death and early exits pay nothing", () => {
  // decision: D-194 "A manual map run holds the practice it gathers separately by character skill and pays all of it once to the character making the run in the game minute of that character's first completion of its map (D-489), while a manual run of a map that character has already completed keeps its practice with the run"
  // decision: D-194 "A run cut short by „Restart” or „Zakończ” before completion leaves the character’s practice and bought ranks as they were"
  const sent = send(headquarters(), ids, 1).state;
  const fixture = {
    ...sent,
    solvedMaps: ["forest"],
    run: {
      ...sent.run,
      streak: 479,
      practice: { smallItemGathering: 7 },
      current: ready({ kind: "eat", item: "berry" }).current,
      character: {
        ...sent.run.character,
        backpack: { ...sent.run.character.backpack, berry: 1 },
      },
    },
  };
  const before = structuredClone(fixture);
  const result = advanceMinutes(fixture, 1).state;
  assert.ok(result.run.completion);
  assert.equal(
    result.team.characters[0].skills.smallItemGathering.practice,
    1007,
  );
  assert.equal(result.team.characters[0].skills.eating.practice, 1001);
  assert.equal(result.team.characters[1].skills.eating.practice, 1000);
  assert.equal(advanceMinutes(result, 100).state, result);
  assert.equal(end(result).state.team, result.team);
  for (const exited of [end(fixture).state, restart(fixture).state])
    assert.equal(
      exited.team.characters[0].skills.smallItemGathering.practice,
      1000,
    );
  const dying = {
    ...fixture,
    run: {
      ...fixture.run,
      body: { temperature: 34, satiety: 100, health: 0.1 },
    },
  };
  const dead = advanceMinutes(dying, 1).state;
  assert.ok(dead.run.death);
  assert.equal(
    dead.team.characters[0].skills.smallItemGathering.practice,
    1000,
  );
  assert.deepEqual(dead.run.practice, { smallItemGathering: 7 });
  assert.deepEqual(fixture, before);
});

test("Obchód is known with its tree but offered only in its owner's run; an unavailable rule stays and is skipped", () => {
  // decision: D-119 "A character's repertoire is computed from the Understanding through its archetype's predispositions and the branches the character has bought, and is never saved; an action or item of a bought branch is open only to the character that bought it"
  // decision: D-119 "That one computation is at once what the program editor offers and what the simulation lets the character carry out"
  // decision: D-120 "An archetype opens character skills, not actions: an action is open to a character when the character skill that its pair of verb and target grows is among the predispositions of the character's archetype and, for an action opened by a branch, the character has bought that branch"
  // decision: D-196 "Outside a map run the program editor offers the repertoire computed from the Understanding through the predispositions of every archetype the Understanding holds, all of them together; bought branches contribute no actions to that editor's offer"
  // decision: D-196 "During a map run, a manual map run that waits in a pause and one that has ended and waits for „Restart” or „Zakończ” included, both the copy editor and the saved-program editor of Programy use the repertoire of the map run's character, including the branches it had bought at the start of that map run"
  const hq = buyBranch(headquarters(), 1, "patrol").state;
  assert.ok(hq.understanding.actions.includes("patrol"));
  assert.equal(editorRepertoire(hq).actions.includes("patrol"), false);
  const programmed = setProgram(
    hq,
    programFromRules(
      {
        condition: { kind: "always" },
        action: { kind: "patrol", resource: "stick" },
      },
      { condition: { kind: "always" }, action: { kind: "wander" } },
    ),
  ).state;
  const owner = send(programmed, ids, 1).state;
  assert.equal(editorRepertoire(owner).actions.includes("patrol"), true);
  const other = send(programmed, { ...ids, characterId: 2 }, 1).state;
  assert.equal(editorRepertoire(other).actions.includes("patrol"), false);
  assert.equal(other.run.current.activity.ruleId, 2);
  assert.equal(other.run.copy.program.groups[0].rules[0].action.kind, "patrol");
});

test("scout discovers neighboring resources and the gathering tree with Obchód in the same paused minute", () => {
  // decision: D-193 "An action ending in effect adds one practice to the character skill its pair of verb and target grows, in the game minute of that effect, even if the effect includes several pieces or tiles"
  // decision: D-195 "A character skill tree with all its branches enters the Understanding in the game minute in which the player discovers the first action grown by that skill, together with any action a branch of that tree opens, and a tree whose first action the Understanding holds from the start enters with the first finished action of that skill"
  // decision: D-198 "Items on all tiles revealed in that game minute enter the Understanding together in its discovery pause"
  const hq = createCharacter(withEdgeSolved(newGame()), "Ala").state;
  const sent = send(hq, ids, 1).state;
  const run = base(ranks("exploration", { scout: 1 }));
  const neighbor = neighbours(run.tiles, run.character.at)[0];
  const fixture = {
    ...sent,
    run: {
      ...run,
      copy: sent.run.copy,
      // The fixture is a plain map run set in a game's map run: the record is the sent one's.
      longestStreak: sent.run.longestStreak,
      minutesByAction: sent.run.minutesByAction,
      enteredWith: sent.run.enteredWith,
      current: ready({ kind: "explore" }).current,
      tiles: run.tiles.map((tile) => ({
        ...tile,
        stock: tile === neighbor ? { fiber: 1 } : { stick: 1 },
      })),
    },
  };
  const result = advanceMinutes(fixture, 10);
  assert.equal(result.state.run.minute, 1);
  assert.equal(result.state.paused, true);
  // The first finished exploration also brings the tree of Eksploracja (D-195), and with it the
  // spell „Wyczuj” and its tree, which the first finished exploration reveals (D-121).
  assert.deepEqual(result.state.discovery.trees, [
    "exploration",
    "smallItemGathering",
    "senseSpell",
  ]);
  assert.ok(result.state.discovery.actions.includes("patrol"));
  assert.ok(result.state.discovery.actions.includes("sense"));
  assert.ok(result.state.understanding.items.includes("fiber"));
  assert.deepEqual(result.state.run.practice, { exploration: 1 });
});

// Catches the three trees of making, the tree of fire-striking, the tree of extraction and the tree of
// the furnace standing anywhere but after the trees the archetypes share and before the spell trees
// (D-379, D-479, D-560, D-953, D-995), a tree that grows „Wytwórz” with another item than the one the data of the recipes give it,
// and a craftsman's tree that the mage holds.
test("the six trees of the craftsman stand after the trees the archetypes share and before the spell trees, and the three of making grow „Wytwórz” with their own items", () => {
  const keys = Object.keys(SKILLS);
  const at = keys.indexOf("weaponCrafting");
  assert.deepEqual(keys.slice(at, at + 6), [
    "weaponCrafting",
    "toolCrafting",
    "clothingCrafting",
    "fireStriking",
    "extraction",
    "furnaceWork",
  ]);
  assert.equal(keys[at + 6], "flameSpell");
  assert.equal(SKILLS.weaponCrafting.name, "Wytwarzanie broni");
  assert.equal(SKILLS.toolCrafting.name, "Wytwarzanie narzędzi");
  assert.equal(SKILLS.clothingCrafting.name, "Wytwarzanie ubrań");
  assert.equal(
    ARCHETYPES.elementalMage.predispositions.includes("toolCrafting"),
    false,
  );
  assert.deepEqual(skillsGrowing("craft", "rope"), ["toolCrafting"]);
  assert.deepEqual(skillsGrowing("craft", "club"), ["weaponCrafting"]);
  assert.deepEqual(skillsGrowing("craft", "bandage"), ["tending"]);
});

test("„Mocne wiązanie” costs 1, 1 and 2 and „Sprawne ręce” 1 and 2 of the points of the weapon tree, every rank of „Mocne wiązanie” can be bought, and a rank that costs more than the points left is refused", () => {
  // decision: D-562 "Each rank of a branch of „Wytwarzanie broni” gives the effect below, and the ranks of a branch cost the points listed, in order: „Mocne wiązanie” +5 blows that a weapon the game's data mark for binding withstands, prices 1, 1, 2"
  // decision: D-562 "„Sprawne ręce” stands in each of the trees of weapons, of tools and of clothing and takes 2 minutes off the making of an item whose making the game's data count to that tree, prices 1, 2."
  const points = (state) =>
    skillProgress(state.team.characters[0].skills, "weaponCrafting").points;
  const start = headquarters();
  assert.equal(points(start), 8, "precondition: 1000 practice is eight points");
  let bound = buyBranch(start, 1, "strongBinding").state;
  assert.equal(points(bound), 7, "the first rank costs 1");
  bound = buyBranch(bound, 1, "strongBinding").state;
  assert.equal(points(bound), 6, "the second rank costs 1");
  bound = buyBranch(bound, 1, "strongBinding").state;
  assert.equal(points(bound), 4, "the third rank costs 2");
  assert.equal(
    bound.team.characters[0].skills.weaponCrafting.ranks.strongBinding,
    3,
  );
  let nimble = buyBranch(start, 1, "weaponNimbleHands").state;
  assert.equal(points(nimble), 7, "the first rank costs 1");
  nimble = buyBranch(nimble, 1, "weaponNimbleHands").state;
  assert.equal(points(nimble), 5, "the second rank costs 2");
  const low = (state, practice) => ({
    ...state,
    team: {
      ...state.team,
      characters: state.team.characters.map((character) => ({
        ...character,
        skills: {
          ...character.skills,
          weaponCrafting: { practice, ranks: {} },
        },
      })),
    },
  });
  // Practice 3 is the first threshold of the tree: one point, which the first rank uses up.
  const one = low(start, 3);
  assert.equal(points(one), 1, "precondition: practice 3 is one point");
  const first = buyBranch(one, 1, "strongBinding").state;
  assert.equal(points(first), 0, "the first rank costs 1");
  assert.equal(
    buyBranch(first, 1, "strongBinding").state,
    first,
    "the second rank costs more than the 0 points left",
  );
});

/** The game minutes one making of `item` takes from the start of the activity, for a character holding `skills`. */
function makingMinutes(item, skills) {
  const run = ready({ kind: "craft", item }, skills);
  const fixture = {
    ...run,
    character: {
      ...run.character,
      backpack: {
        ...run.character.backpack,
        fiber: 3,
        stone: 1,
        stick: 1,
        rope: 1,
        moss: 2,
      },
    },
  };
  const picked = pickActivity(fixture, program({ kind: "craft", item })).run;
  assert.equal(
    picked.current.activity.kind,
    "rule",
    `precondition: the making of ${item} starts`,
  );
  return picked.current.endMinute - picked.current.startMinute;
}

// Catches „Sprawne ręce” shortening every „Wytwórz”, the bandage's too, or none, or by the wrong
// number of minutes for a rank.
test("„Sprawne ręce” makes the rope and the club 2 minutes sooner for each rank and leaves the bandage as it was", () => {
  // decision: D-562 "„Sprawne ręce” stands in each of the trees of weapons, of tools and of clothing and takes 2 minutes off the making of an item whose making the game's data count to that tree, prices 1, 2."
  const nimble = (rank) =>
    trees({ weaponNimbleHands: rank }, { toolNimbleHands: rank });
  assert.deepEqual(
    [0, 1, 2].map((rank) => [
      makingMinutes("rope", nimble(rank)),
      makingMinutes("club", nimble(rank)),
      makingMinutes("bandage", nimble(rank)),
    ]),
    [
      [10, 15, 10],
      [8, 13, 10],
      [6, 11, 10],
    ],
  );
});

// Catches a bonus of blows given to a weapon by its name or to every weapon, a bonus that grows with
// the other branch of the tree, and one for an item whose row carries no mark.
test("„Mocne wiązanie” gives the club 5 blows more for each rank and the stick, the rope and the bandage none", () => {
  // decision: D-562 "Each rank of a branch of „Wytwarzanie broni” gives the effect below, and the ranks of a branch cost the points listed, in order: „Mocne wiązanie” +5 blows that a weapon the game's data mark for binding withstands, prices 1, 1, 2"
  const bound = (rank) => trees({ strongBinding: rank }, {});
  assert.deepEqual(
    [0, 1, 2, 3].map((rank) => bindingBlowsOf(bound(rank), "club")),
    [0, 5, 10, 15],
  );
  for (const item of ["stick", "rope", "bandage"])
    assert.equal(bindingBlowsOf(bound(3), item), 0, item);
  assert.equal(
    bindingBlowsOf(trees({ weaponNimbleHands: 2 }, {}), "club"),
    0,
    "the other branch of the tree gives no blows",
  );
  assert.equal(bindingBlowsOf({}, "club"), 0, "a character with no skill");
});

/** A weapon no map and no recipe of the game holds: the rope's words, a recipe of 3 minutes, the mark of binding. */
const TWIG = {
  name: "witka",
  plural: { few: "witki", many: "witek" },
  icon: "rope",
  revealedBy: { kind: "gathered", item: "fiber" },
  recipe: { uses: [{ item: "fiber", count: 1 }], minutes: 3 },
  weapon: { damage: 1 },
  binding: true,
};

// Catches a branch that names the rope or the club in the code of the simulation: a weapon laid in the
// data gets „Mocne wiązanie” by the mark of its row and „Sprawne ręce” by the pair of the tree, not
// before, and the shortening stops at the floor of one minute of D-374. Catches too the blows of the
// binding given to a marked item that is no weapon.
test("a weapon laid in the data gets „Mocne wiązanie” by its mark, a marked item that is no weapon none, and „Sprawne ręce” by its pair of the tree, with no change of the branches, and the making never lasts under one minute", () => {
  // decision: D-562 "Each rank of a branch of „Wytwarzanie broni” gives the effect below, and the ranks of a branch cost the points listed, in order: „Mocne wiązanie” +5 blows that a weapon the game's data mark for binding withstands"
  // decision: D-562 "„Mocne wiązanie” and „Sprawne ręce” take their targets from the game's data — the mark of binding of an item and the pairs of an action and a target that grow the tree — and not from names of items in the code, so a later item of these trees gets them by a row of data"
  // decision: D-374 "An action shortened by bought branches or by a tool lasts at least one game minute"
  assert.ok(!Object.hasOwn(ITEMS, "twig"), "precondition: no item twig");
  const pairs = SKILLS.weaponCrafting.grownBy;
  const pairCount = pairs.length;
  const both = (rank) =>
    trees(
      { strongBinding: rank, weaponNimbleHands: rank },
      { toolNimbleHands: rank },
    );
  ITEMS.twig = TWIG;
  try {
    assert.equal(
      actionMinutes(3, "craft", both(1), "twig"),
      3,
      "its pair is no pair of the tree yet",
    );
    assert.equal(bindingBlowsOf(both(2), "twig"), 10, "its mark carries");
    ITEMS.twig = { ...TWIG, weapon: undefined };
    assert.equal(bindingBlowsOf(both(2), "twig"), 0, "no weapon, no blows");
    pairs.push({ action: "craft", item: "twig" });
    assert.equal(actionMinutes(3, "craft", both(1), "twig"), 1);
    assert.equal(
      actionMinutes(3, "craft", both(2), "twig"),
      1,
      "3 − 2 × 2 is held at one minute",
    );
    assert.equal(actionMinutes(10, "craft", both(2), "rope"), 6);
  } finally {
    pairs.pop();
    delete ITEMS.twig;
  }
  assert.equal(
    pairs.length,
    pairCount,
    "the pairs of the tree are as they were",
  );
});
