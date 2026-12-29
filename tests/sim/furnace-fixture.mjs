// The game a test of a map with a furnace, or of its ore, starts from: one craftsman dressed and stocked
// for a reference program.
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { BRANCHES } from "../../dist/browser/sim/data/skills.js";
import { createCharacter, setProgram } from "../../dist/browser/sim/game.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { keptPieceByPiece } from "../../dist/browser/sim/piece-keeping.js";
import { buyBranch } from "../../dist/browser/sim/branch-ranks.js";
import { completedByAll, newKnowingGame } from "./understanding-fixture.mjs";

/** The character with `practice` and `ranks`, wearing each item of `gear` in the place it fits. */
function prepared(character, { practice, ranks, gear, moreUses }) {
  const skills = structuredClone(character.skills);
  for (const [skill, amount] of Object.entries(practice))
    skills[skill].practice = amount;
  for (const branch of ranks)
    skills[BRANCHES[branch].skill].ranks[branch] =
      BRANCHES[branch].costs.length;
  const slots = { ...character.gear };
  const gearPieces = { ...character.gearPieces };
  for (const item of gear) {
    const { fits } = ITEMS[item];
    const piece = keptPieceByPiece(item) ? pieceOfKind(item) : null;
    if (item === "ironPickaxe") piece.numbers.uses += moreUses;
    slots[fits] = item;
    gearPieces[fits] = piece;
  }
  return { ...character, skills, gear: slots, gearPieces };
}

/**
 * A game with `solvedMaps` solved whose craftsman has that practice, wears `gear` and has in the chest what
 * the trip plan of `program` takes. He buys every rank of the branches of `bought` that his practice
 * reaches and holds every rank of those of `ranks`, reached or not. An iron pickaxe in the gear has
 * `moreUses` beyond the uses of its kind.
 */
export function craftsmanGame({
  program,
  solvedMaps,
  practice,
  gear,
  bought = [],
  ranks = [],
  moreUses = 0,
}) {
  let state = setProgram(newKnowingGame(), program).state;
  state = createCharacter(state, "Kuba", "craftsman").state;
  const { take } = program.tripPlan;
  state = {
    ...state,
    solvedMaps,
    team: {
      ...state.team,
      chest: {
        pieces: Object.fromEntries(
          take.map(({ item, count }) => [item, count]),
        ),
      },
      chestPieces: take
        .filter(({ item }) => keptPieceByPiece(item))
        .map(({ item }) => pieceOfKind(item)),
      characters: [
        prepared(state.team.characters[0], {
          practice,
          ranks,
          gear,
          moreUses,
        }),
      ],
    },
  };
  for (const branch of bought)
    for (let rank = 0; rank < BRANCHES[branch].costs.length; rank += 1)
      state = buyBranch(state, 1, branch).state;
  return completedByAll(state);
}
