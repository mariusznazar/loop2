// Probe of the fix of I-1: the act of a touched cell after the chest shifted since the render.
// Run from the worktree root after `npm run build`: node .runs/task-cycles/przedmioty-jako-egzemplarze/reports/review-decisions-fix-probe.mjs
import { createCharacter, newGame } from "../../../../dist/browser/sim/game.js";
import { gearPick, putOnPiece } from "../../../../dist/browser/sim/gear.js";
import { takeTrip } from "../../../../dist/browser/sim/trip.js";
import { MAPS } from "../../../../dist/browser/sim/data/maps.js";

const A = { kind: "club", numbers: { damage: 9, blows: 22 }, wear: 0 };
const B = { kind: "club", numbers: { damage: 15, blows: 18 }, wear: 3 };
const C = { kind: "club", numbers: { damage: 11, blows: 20 }, wear: 0 };
const D = { kind: "club", numbers: { damage: 13, blows: 21 }, wear: 1 };

const base = createCharacter(newGame(), "Anna").state;
function chest(pieces) {
  const count = pieces.length;
  return {
    ...base,
    team: { ...base.team, chest: { pieces: count ? { club: count } : {} }, chestPieces: pieces.map((p) => structuredClone(p)) },
  };
}
function takeFront(state, n) {
  const t = takeTrip({ take: [{ item: "club", count: n }], bring: [] }, state.team.chest, 15, MAPS.forestEdge, state.team.chestPieces);
  return { ...state, team: { ...state.team, chest: t.chest, chestPieces: t.chestPieces } };
}
function show(label, rendered, at, after) {
  const cell = gearPick(rendered, 1, "mainHand").options[at];
  let line;
  try {
    const r = putOnPiece(after, 1, "mainHand", "club", { piece: cell.piece, place: cell.place });
    const hand = r.state.team.characters[0].gearPieces.mainHand;
    line = `refusal=${r.refusal} touched=${JSON.stringify(cell.piece.numbers)}/${cell.piece.wear} hand=${hand ? JSON.stringify(hand.numbers) + "/" + hand.wear : "none"} chest=${r.state.team.chestPieces.length} counts=${JSON.stringify(r.state.team.chest.pieces)} changes=${r.state.team.characters[0].gearChanges} same=${r.state === after}`;
  } catch (e) {
    line = `THROW ${e.constructor.name}: ${e.message}`;
  }
  console.log(label.padEnd(34), line);
}
const four = chest([A, B, C, D]);
show("shift by one, touched 2nd (B)", four, 1, takeFront(four, 1));
show("shift by two, touched 3rd (C)", four, 2, takeFront(four, 2));
show("shift by two, touched 4th (D)", four, 3, takeFront(four, 2));
show("touched gone (A taken)", four, 0, takeFront(four, 1));
const equal = chest([A, B, A, C]);
show("equal clubs, touched 3rd (A), shift 1", equal, 2, takeFront(equal, 1));
show("equal clubs, touched 3rd (A), no shift", equal, 2, equal);
show("no shift, touched 2nd", four, 1, four);
const emptied = chest([]);
show("chest emptied, touched 2nd", four, 1, emptied);
// Hostile or malformed choices: a bare place (old signature), a null piece, a wild place.
for (const [label, chosen] of [
  ["bare number 1", 1],
  ["piece null", { piece: null, place: 1 }],
  ["place NaN", { piece: B, place: NaN }],
  ["place -1", { piece: B, place: -1 }],
  ["place 1e9", { piece: B, place: 1e9 }],
  ["place '__proto__'", { piece: B, place: "__proto__" }],
  ["piece without numbers", { piece: { kind: "club", wear: 3 }, place: 1 }],
]) {
  try {
    const r = putOnPiece(four, 1, "mainHand", "club", chosen);
    const hand = r.state.team.characters[0].gearPieces.mainHand;
    console.log(label.padEnd(34), `refusal=${r.refusal} hand=${hand ? JSON.stringify(hand.numbers) : "none"}`);
  } catch (e) {
    console.log(label.padEnd(34), `THROW ${e.constructor.name}: ${e.message}`);
  }
}
