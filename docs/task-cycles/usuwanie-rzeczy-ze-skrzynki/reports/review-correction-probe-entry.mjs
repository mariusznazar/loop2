import { createCharacter, newGame } from "../../dist/browser/sim/game.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import * as P from "../../dist/browser/sim/pieces.js";
import { createHeadquartersEntry } from "../../dist/browser/view/headquarters-entry.js";
let state = createCharacter(newGame(1), "Ala").state;
const pieces = {}, chestPieces = [];
for (const id of Object.keys(ITEMS)) {
  if (P.keptPieceByPiece(id)) { try { const p = { kind: id, wear: 0, numbers: Object.fromEntries(P.pieceNumberNames(id).map((n) => [n, 20])) }; chestPieces.push(p); pieces[id] = 1; } catch (e) { console.log(id, e.message); } }
  else pieces[id] = 3;
}
state = { ...state, team: { ...state.team, chest: { pieces }, chestPieces } };
let view;
const store = { get: () => state, moment: () => 1_800_000_000_000, act(b) { b((r) => { state = r.state; view.drawResult(); }); }, actWithoutCatchUp() {} };
view = createHeadquartersEntry({ store }).build();
document.body.append(view.element);
window.redraw = () => view.drawResult();
