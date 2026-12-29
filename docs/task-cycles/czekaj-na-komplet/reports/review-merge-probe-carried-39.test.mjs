// Probe of the review of the merge: a version 39 save that holds the two things of the furnace in the
// chest and on a character is carried into version 40 with nothing lost. The chest and gear are edited.
import assert from "node:assert/strict";
import { test } from "node:test";
import { carriedSave } from "../../dist/browser/sim/carried-save.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { DOCUMENT_OF_39 } from "./carried-document-39.mjs";

test("the breastplate and the iron pickaxe of a version 39 save are carried", () => {
  const doc = structuredClone(DOCUMENT_OF_39);
  const { team } = doc.game;
  const before = structuredClone(team.chest.pieces);
  const plate = { ...pieceOfKind("breastplate"), wear: 7 };
  const pick = { ...pieceOfKind("ironPickaxe"), wear: 5 };
  team.chest.pieces.breastplate = 1;
  team.chest.pieces.ironPickaxe = 1;
  team.chestPieces.push(plate, pick);
  const { state, report } = carriedSave(doc, 1_760_000_100_000);
  assert.deepEqual(report.lost, []);
  assert.equal(before.breastplate ?? 0, 0);
  assert.equal(state.team.chest.pieces.breastplate, 1);
  assert.equal(state.team.chest.pieces.ironPickaxe, 1);
  assert.deepEqual(state.team.chestPieces.filter(({ kind }) => kind === "breastplate"), [plate]);
  assert.deepEqual(state.team.chestPieces.filter(({ kind }) => kind === "ironPickaxe"), [pick]);
});
