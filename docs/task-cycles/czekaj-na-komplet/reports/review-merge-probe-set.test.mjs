// Probe of the review of the merge: the wait for the whole set with the things of the furnace.
// Run from a built checkout of 2bfeea32b as tests/sim/probe-merge.test.mjs.
import assert from "node:assert/strict";
import { test } from "node:test";
import { createCharacter, setProgram } from "../../dist/browser/sim/game.js";
import { putOnPiece } from "../../dist/browser/sim/gear.js";
import { startLoop, passLoops } from "../../dist/browser/sim/loop.js";
import { judgeOnSeeds } from "../../dist/browser/sim/judging.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import {
  waitedLines,
  missingSetSentence,
} from "../../dist/browser/view/waiting-lines.js";
import { programFromRules } from "./program-fixture.mjs";
import { completedByAll, newKnowingGame } from "./understanding-fixture.mjs";

const T0 = 1_760_000_800_000;
const TAKE = ["breastplate", "ironPickaxe", "ore"].map((item) => ({
  item,
  count: 1,
}));

function game(chestPieces, ore) {
  const program = {
    ...programFromRules(),
    tripPlan: {
      take: TAKE,
      bring: [{ item: "ironPickaxe", count: 1 }],
      waitForAll: true,
    },
  };
  let state = setProgram(newKnowingGame(), program).state;
  state = createCharacter(state, "Ala", "craftsman").state;
  const pieces = { ore };
  for (const { kind } of chestPieces) pieces[kind] = (pieces[kind] ?? 0) + 1;
  return completedByAll({
    ...state,
    solvedMaps: Object.keys(MAPS),
    team: { ...state.team, chest: { pieces }, chestPieces },
  });
}

for (const mapId of [
  "forest",
  "slopeFurnace",
  "slopeLong",
  "slopeForge",
  "slopeGully",
]) {
  test(`the set, the wait, the save and the start on ${mapId}`, () => {
    const admitted = TAKE.map(({ item }) => item).filter(
      (item) => !(MAPS[mapId].keepsOut ?? []).includes(item),
    );
    const empty = startLoop(game([], 0), { mapId, characterId: 1 }, T0).state;
    const loop = empty.loops[1];
    console.log(
      mapId,
      admitted.join(","),
      waitedLines(empty, 1)
        .map((line) => line.text)
        .join(" | "),
    );
    assert.equal(loop.run === null, admitted.length > 0);
    assert.equal(waitedLines(empty, 1).length, admitted.length);
    const back = loadSavedGame(JSON.parse(JSON.stringify(savedGame({ ...empty, saveTimeMs: T0 }))));
    assert.equal(back.ok, true, JSON.stringify(back).slice(0, 200));
    if (admitted.length === 0) return;
    console.log(
      missingSetSentence(
        empty.programs[0].program.tripPlan,
        empty.team.chest,
        empty.team.characters[0],
        mapId,
      ),
    );
    const filled = {
      ...back.state,
      team: {
        ...back.state.team,
        chest: { pieces: { breastplate: 1, ironPickaxe: 1, ore: 1 } },
        chestPieces: [pieceOfKind("breastplate"), pieceOfKind("ironPickaxe")],
      },
    };
    const { run } = passLoops(filled, T0, T0 + 120_000).state.loops[1];
    assert.notEqual(run, null);
    for (const { item } of TAKE)
      assert.equal(
        run.character.backpack[item] ?? 0,
        admitted.includes(item) ? 1 : 0,
        item,
      );
    const judged = judgeOnSeeds(game([], 0), {
      mapId,
      characterId: 1,
      programId: 1,
    });
    assert.deepEqual(
      judged.equipment.map(({ item }) => item),
      admitted,
    );
  });
}

test("a waiting character puts the breastplate on at once and sets off in it", () => {
  let state = startLoop(
    game([pieceOfKind("breastplate")], 0),
    { mapId: "slopeForge", characterId: 1 },
    T0,
  ).state;
  assert.equal(state.loops[1].run, null);
  const put = putOnPiece(state, 1, "torso", "breastplate");
  assert.equal(put.refusal, null);
  assert.deepEqual(put.state.team.characters[0].changedSlots, []);
  state = {
    ...put.state,
    team: {
      ...put.state.team,
      chest: { pieces: { ironPickaxe: 1, ore: 1 } },
      chestPieces: [pieceOfKind("ironPickaxe")],
    },
  };
  const { run } = passLoops(state, T0, T0 + 120_000).state.loops[1];
  assert.equal(run.character.gear.torso, "breastplate");
  assert.equal(run.character.gearPieces.torso.numbers.reduction, 2);
});
