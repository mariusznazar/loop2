// Shared composer of the walk's game states.
import { writeFileSync } from "node:fs";
const R = new URL("../../", import.meta.url).href;
const sim = (n) => import(R + "dist/browser/sim/" + n);
export const G = await sim("game.js");
export const { savedGame, loadSavedGame } = await sim("saved-game.js");
export const { MAPS } = await sim("data/maps.js");
const { putOnPiece } = await sim("gear.js");
const { pieceOfKind } = await sim("pieces.js");
const { keptPieceByPiece } = await sim("piece-keeping.js");
const { HINTS } = await sim("data/hints.js");
const { understandingCounts } = await sim("knowledge-seen.js");
const { enchantWith } = await import(R + "balance/craftwork.mjs");
const { skillsFor } = await import(R + "balance/character.mjs");
export const P = await import(R + "tests/sim/reference-programs.mjs");
const { newKnowingGame } = await import(R + "tests/sim/understanding-fixture.mjs");

const ORDER = ["forestEdge", "forest", "forestDeep", "forestCrossroads"];
export const PRACTICE = Object.fromEntries(
  ["smallItemGathering","fire","cooking","melee","meleeCombat","walking","tending","armor"].map((k) => [k, 400]));

/** A game of one cook „Ola”: `gear`, `chest`, map `programs` and camp program. */
export function game({ gear = [], enchanted = {}, chest = {}, programs, camp = [], without = ["pemmican", "herbBroth"], solved = ORDER, branches = [], ranks }) {
  let s = newKnowingGame();
  s = { ...s, understanding: { ...s.understanding, items: s.understanding.items.filter((i) => !without.includes(i)) } };
  s = G.createCharacter(s, "Ola", "cook").state;
  const pieces = { ...chest }, chestPieces = [];
  for (const [i, n] of Object.entries(chest)) if (keptPieceByPiece(i)) for (let k = 0; k < n; k++) chestPieces.push(pieceOfKind(i));
  for (const i of gear) { pieces[i] = (pieces[i] ?? 0) + 1; if (keptPieceByPiece(i)) chestPieces.push(pieceOfKind(i)); }
  if (Object.keys(enchanted).length) pieces.wolfFang = (pieces.wolfFang ?? 0) + 1;
  const skills = ranks ?? skillsFor(Object.values(programs)[0], practiceOf(s), branches, "cook");
  s = { ...s, team: { ...s.team, chest: { ...s.team.chest, pieces }, chestPieces, characters: s.team.characters.map((c) => ({ ...c, skills })) } };
  const slotOf = { fiberCap: "head", fiberTunic: "torso", leatherTunic: "torso", fiberLeggings: "legs", hideShield: "offHand", fangKnife: "mainHand", club: "mainHand" };
  for (const i of gear) s = putOnPiece(s, 1, slotOf[i] ?? Object.keys(s.team.characters[0].gear).find((k) => s.team.characters[0].gear[k] === null), i).state;
  for (const [i, power] of Object.entries(enchanted)) {
    const made = enchantWith(s.team.characters[0], s.team.chest.pieces, i, power);
    s = { ...s, team: { ...s.team, chest: { ...s.team.chest, pieces: made.chest }, characters: [{ ...s.team.characters[0], gearPieces: made.gearPieces }] } };
  }
  const list = [...Object.entries(programs).map(([name, program]) => ({ name, kind: "map", program })), ...(camp.length ? [{ name: "Obóz — pemikan", kind: "camp", program: campProgram(camp) }] : [])]
    .map((e, i) => ({ id: i + 1, contentRevision: 1, ...e }));
  return { ...s, programs: list, nextProgramId: list.length + 1, mapPrograms: { 1: 1 }, campPrograms: camp.length ? { 1: list.length } : {},
    solvedMaps: solved, knowledgeSeen: understandingCounts(s.understanding), hints: { shown: Object.keys(HINTS), restored: false } };
}
const practiceOf = (s) => Object.fromEntries(Object.keys(s.team.characters[0].skills).map((k) => [k, 400]));
const campProgram = (rules) => ({ ...P.program({ groups: [{ name: "Obóz", rules }] }) });

export function play(s, mapId, T, programId = 1, max = 4000) {
  let st = G.send(s, { mapId, characterId: 1, programId }, T).state;
  const seen = [];
  for (let m = 0; m < max; m++) {
    const r = G.advanceMinutes(st, 1); st = r.state; seen.push(...r.events);
    if (st.run.completion || st.run.death) break;
    if (st.paused) st = G.setPaused(st, false).state;
  }
  return { st, seen };
}
export function write(name, s) {
  const doc = savedGame(G.withSaveTime(s, Date.now()));
  const back = loadSavedGame(doc);
  writeFileSync(new URL(`./${name}.json`, import.meta.url), JSON.stringify(doc));
  return back;
}
