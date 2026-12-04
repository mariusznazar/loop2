// Probe of the review of the whole change (D-458, D-23, D-145): two toporki put on from the chest on the screen
// Postać (putOnPiece), a manual map run of Las sent with them, its minutes run with a program that gathers
// sticks, and „Zakończ”. Run from the root of a checkout whose dist/ is
// built: node <this file> <root>. Prints ASCII only.
import { pathToFileURL } from "node:url";
const root = process.argv[2];
const load = (path) => import(pathToFileURL(`${root}/${path}`).href);
const { advanceMinutes, createCharacter, end, send } = await load("dist/browser/sim/game.js");
const { editProgram } = await load("dist/browser/sim/programs.js");
const { putOnPiece } = await load("dist/browser/sim/gear.js");
const { savedGame, loadSavedGame } = await load("dist/browser/sim/saved-game.js");
const { programFromRules } = await load("tests/sim/program-fixture.mjs");
const { newKnowingGame } = await load("tests/sim/understanding-fixture.mjs");
const H = "stoneHatchet";
const piece = (shortening, uses, wear) => ({ kind: H, numbers: { shortening, uses }, wear });
const created = createCharacter(newKnowingGame(), "Ala").state;
const rules = [
  { condition: { kind: "always" }, action: { kind: "gather", resource: "stick" } },
  { condition: { kind: "always" }, action: { kind: "explore" } },
  { condition: { kind: "always" }, action: { kind: "wander" } },
];
let state = editProgram(created, 1, { ...programFromRules(...rules), tripPlan: { take: [], bring: [] } }).state;
state = { ...state, solvedMaps: ["forestEdge", "forest"], team: { ...state.team, chest: { pieces: { [H]: 2 } }, chestPieces: [piece(4, 30, 27), piece(5, 31, 0)] } };
const check = (label, s) => {
  // The load of these states is not shown: the fixture's game is refused by the load even with no
  // toporek (control), so a load here is no evidence.
  console.log(label);
};
check("control, no toporek on", state);
let put = putOnPiece(state, 1, "pocket1", H);
console.log(`first toporek put on: ${!("refusal" in put) || put.refusal === undefined ? "yes" : put.refusal}`);
state = put.state;
put = putOnPiece(state, 1, "pocket3", H);
state = put.state;
const ala = state.team.characters.find((c) => c.id === 1);
console.log(`pockets: ${ala.gear.pocket1} ${ala.gear.pocket2} ${ala.gear.pocket3}`);
check("two toporki put on at the screen Postac", state);
state = send(state, { mapId: "forest", characterId: 1 }, 1_760_000_000_000).state;
check("sent", state);
let broke = 0;
for (let i = 0; i < 240 && state.run && !state.run.end; i += 1) {
  const result = advanceMinutes(state, 1);
  state = result.state;
  broke += (result.events ?? []).filter((e) => e.kind === "pieceBroke").length;
  if (i % 30 === 29) {
    const g = state.run.character;
    check(`minute ${state.run.minute}, pockets ${g.gear.pocket1}/${g.gearPieces.pocket1?.wear} ${g.gear.pocket3}/${g.gearPieces.pocket3?.wear}`, state);
  }
}
console.log(`break events: ${broke}`);
if (state.run) {
  state = end(state).state;
  check("after Zakoncz", state);
}
