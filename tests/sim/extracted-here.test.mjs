// The count of the ore extracted on a map (D-136, D-131, D-474, D-484 in foundations/decisions.md): it
// keeps the rules of the count of made pieces. What ends it, what an edit of the trip plan leaves, and
// which ore leaves the backpack first. The cases lay a quarry on Las, apart from the maps of the game that
// ask for ore; every number is written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import * as game from "../../dist/browser/sim/game.js";
import { sameHex } from "../../dist/browser/sim/hex.js";
import * as programs from "../../dist/browser/sim/programs.js";
import { stepMinute } from "../../dist/browser/sim/run.js";
import { withLaidMap } from "./laid-map.mjs";
import { laidRun } from "./order-fixture.mjs";
import {
  addRule,
  editedProgram,
  programFromRules,
  renameFirstGroup,
} from "./program-fixture.mjs";
import { newKnowingGame, withEdgeSolved } from "./understanding-fixture.mjs";

const QUARRY = {
  solving: { streak: 100000, extractedHere: { item: "ore", count: 8 } },
};
const onQuarry = (run) => () => withLaidMap("forest", QUARRY, run);

const BASE = programFromRules({
  condition: { kind: "always" },
  action: { kind: "explore" },
});

/**
 * A map run of the quarry, its character under program 1; program 2 holds other rules and program 3
 * the rules of program 1. The chest holds `oreInChest` ores, which the trip plan takes.
 */
function onRun(oreInChest = 0) {
  const take = oreInChest ? [{ item: "ore", count: oreInChest }] : [];
  let state = withEdgeSolved(newKnowingGame());
  state = game.createCharacter(state, "Ala").state;
  state = game.setProgram(state, {
    ...structuredClone(BASE),
    tripPlan: { take, bring: [] },
  }).state;
  state = programs.createProgram(state).state;
  state = programs.createProgram(state).state;
  state = programs.editProgram(state, 3, structuredClone(BASE)).state;
  state = {
    ...state,
    team: { ...state.team, chest: { pieces: { ore: oreInChest } } },
  };
  return game.send(
    state,
    { mapId: "forest", characterId: 1, programId: 1 },
    1_760_000_000_000,
  ).state;
}

/** `state` whose map run holds `held` ores in the backpack, `counted` of them extracted there. */
const withOre = (state, held, counted) => ({
  ...state,
  run: {
    ...state.run,
    madeHereCounts: { ore: counted },
    character: {
      ...state.run.character,
      backpack: { ...state.run.character.backpack, ore: held },
    },
  },
});

/** The run after the minute that ends `action`. */
function stepped(run, action) {
  const ending = {
    ...run,
    current: {
      activity: { kind: "rule", ruleId: 1, action },
      startMinute: run.minute,
      endMinute: run.minute + 1,
      stepTo: null,
    },
  };
  return stepMinute(ending, MAPS.forest, BASE).run;
}

/** The ores of the backpack and how many of them count. */
const ores = (run) => [run.character.backpack.ore, run.madeHereCounts.ore ?? 0];

const DROP = { kind: "drop", item: "ore" };

test(
  "a change of rules or groups, a discard of it and every switch of program end the count of ore, the ore staying",
  onQuarry(() => {
    // decision: D-131 "Each such edit, discard and switch, the switch to a program that holds the same rules included, sets to zero also the count of the pieces made or extracted on the map (D-136)"
    const counted = withOre(onRun(), 3, 3);
    const changed = game.setProgram(
      counted,
      editedProgram(BASE, addRule),
    ).state;
    const steps = {
      "a rule added": changed,
      "a group renamed": game.setProgram(
        counted,
        editedProgram(BASE, renameFirstGroup),
      ).state,
      "a discard": programs.discardCopyChanges(withOre(changed, 3, 3)).state,
      "a switch to other rules": programs.switchProgram(counted, 2).state,
      "a switch to the same rules": programs.switchProgram(counted, 3).state,
    };
    for (const [name, state] of Object.entries(steps))
      assert.deepEqual(ores(state.run), [3, 0], name);
  }),
);

test(
  "an edit and a discard of the trip plan alone leave the count of ore",
  onQuarry(() => {
    // invariant: trip-plan-progress
    const counted = withOre(onRun(), 3, 2);
    const edited = game.setProgram(counted, {
      ...structuredClone(BASE),
      tripPlan: { take: [], bring: [{ item: "moss", count: 1 }] },
    }).state;
    assert.deepEqual(ores(edited.run), [3, 2], "the edit");
    const discarded = programs.discardCopyChanges(edited).state;
    assert.deepEqual(ores(discarded.run), [3, 2], "the discard");
  }),
);

test(
  "a new map run starts with no ore counted",
  onQuarry(() => {
    const restarted = game.restart(withOre(onRun(), 3, 3)).state;
    assert.deepEqual(restarted.run.madeHereCounts, {});
  }),
);

test(
  "ore brought in never counts, „Rozłup” counts two, and „Wyrzuć” throws the brought ore first",
  onQuarry(() => {
    // decision: D-474 "On a map that asks for pieces made or extracted there (D-136), „Wyrzuć — {rzecz}” takes a piece that does not count before one that counts, and among those the one that came first."
    // decision: D-484 "Of a counted item, such as the cord or the ore, it and every other action that takes pieces of that item out of the backpack there take those that do not count first."
    const sent = onRun(2).run;
    assert.deepEqual(ores(sent), [2, 0], "precondition: the plan took two");
    const { character } = sent;
    let run = {
      ...sent,
      tiles: sent.tiles.map((tile) =>
        sameHex(tile.at, character.at)
          ? { ...tile, revealed: true, stock: { ore: 2 } }
          : tile,
      ),
      character: {
        ...character,
        skills: {
          ...character.skills,
          extraction: { practice: 0, ranks: { splitting: 1 } },
        },
        gear: { ...character.gear, mainHand: "pickaxe" },
        gearPieces: {
          ...character.gearPieces,
          mainHand: { kind: "pickaxe", numbers: { uses: 30 }, wear: 0 },
        },
      },
    };
    run = stepped(run, { kind: "split", resource: "ore" });
    assert.deepEqual(ores(run), [4, 2], "split");
    for (const after of [
      [3, 2],
      [2, 2],
      [1, 1],
    ]) {
      run = stepped(run, DROP);
      assert.deepEqual(ores(run), after);
    }
  }),
);

test(
  "a whetstone takes the ore that does not count first and lowers the count only to the ore left",
  onQuarry(() => {
    // decision: D-484 "Of a counted item, such as the cord or the ore, it and every other action that takes pieces of that item out of the backpack there take those that do not count first."
    // decision: D-469 "A piece of a kind kept piece by piece carries numbers of its own, so that two swords are two different swords; a counted item, such as a stick or a berry, is a count of pieces alike, beside which a map run on a map that asks for pieces of that item made there, or of that material extracted there, keeps how many of them were made or extracted there (D-136)."
    // decision: D-136 "Of the pieces of an item made there, and of a material extracted there, it counts those the character still has at the completion, in the backpack or in the gear, so that a piece used up, broken or thrown away counts no more"
    for (const [held, counted, after] of [
      [4, 2, [2, 2]],
      [3, 2, [1, 1]],
      [2, 2, [0, 0]],
    ]) {
      const run = stepped(
        laidRun({
          map: MAPS.forest,
          items: { ore: held },
          counts: { ore: counted },
        }),
        { kind: "craft", item: "whetstone" },
      );
      assert.equal(run.character.backpack.whetstone, 1, "precondition: made");
      assert.deepEqual(ores(run), after, `${held} ores, ${counted} counted`);
    }
  }),
);
