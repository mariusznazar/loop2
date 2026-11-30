// Probe: the screen Postac passes the index of a chosen piece in the chest's pieces, computed at the
// last render; the store counts the time first (state-store.ts act), so a start of another map run in
// that reading, which takes the first clubs from the chest (takeTrip), shifts the indices, and the act
// puts on another piece than the cell the player touched (D-461: "choosing a cell moves that piece").
// Run from the worktree root after `npm run build`: node .runs/task-cycles/przedmioty-jako-egzemplarze/reports/review-decisions-stale-place-probe.mjs
import { createCharacter, newGame } from "../../../../dist/browser/sim/game.js";
import { gearPick, putOnPiece } from "../../../../dist/browser/sim/gear.js";
import { takeTrip } from "../../../../dist/browser/sim/trip.js";
import { MAPS } from "../../../../dist/browser/sim/data/maps.js";

const FIRST = { kind: "club", numbers: { damage: 9, blows: 22 }, wear: 0 };
const SECOND = { kind: "club", numbers: { damage: 15, blows: 18 }, wear: 3 };
const THIRD = { kind: "club", numbers: { damage: 11, blows: 20 }, wear: 0 };

const base = createCharacter(newGame(), "Anna").state;
const rendered = {
  ...base,
  team: { ...base.team, chest: { pieces: { club: 3 } }, chestPieces: [FIRST, SECOND, THIRD] },
};
// The player sees the pick and touches the cell of SECOND.
const cell = gearPick(rendered, 1, "mainHand").options.find(
  (option) => option.piece.numbers.damage === 15,
);
console.log("touched cell place", cell.place, "piece", JSON.stringify(cell.piece));
// Before the act, the clock's reading starts a map run of another character that takes one club.
const taken = takeTrip(
  { take: [{ item: "club", count: 1 }], bring: [] },
  rendered.team.chest,
  15,
  MAPS.forestEdge,
  rendered.team.chestPieces,
);
const flushed = {
  ...rendered,
  team: { ...rendered.team, chest: taken.chest, chestPieces: taken.chestPieces },
};
const acted = putOnPiece(flushed, 1, "mainHand", "club", { piece: cell.piece, place: cell.place });
const anna = acted.state.team.characters[0];
console.log("refusal", acted.refusal);
console.log("hand holds", JSON.stringify(anna.gearPieces.mainHand));
console.log("chest keeps", JSON.stringify(acted.state.team.chestPieces));
