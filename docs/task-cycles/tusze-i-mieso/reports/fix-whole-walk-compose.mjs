// Composes the states of the walk and writes their saved documents. Argument: the output directory.
import { writeFileSync } from "node:fs";
import { advanceMinutes, createCharacter, send, setProgram, withSaveTime } from "../../dist/browser/sim/game.js";
import { startLoop } from "../../dist/browser/sim/loop.js";
import { savedGame, loadSavedGame } from "../../dist/browser/sim/saved-game.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import * as write from "../../tests/sim/reference-programs.mjs";
import { completedByAll, newKnowingGame } from "../../tests/sim/understanding-fixture.mjs";

const out = process.argv[2];
const now = Date.now();
const solvedMaps = Object.keys(MAPS);
function ready(program, pieces = {}, chestPieces = []) {
  let state = setProgram(newKnowingGame(), program).state;
  state = createCharacter(state, "Agent", "cook").state;
  state = completedByAll({ ...state, solvedMaps });
  return { ...state, team: { ...state.team, chest: { pieces }, chestPieces } };
}
function save(name, state, at = now) {
  const doc = savedGame(withSaveTime(state, at));
  const back = loadSavedGame(doc);
  if (!back.ok) throw new Error(`${name}: ${back.reason}`);
  writeFileSync(`${out}/${name}.json`, JSON.stringify(doc));
}

// A: the minute before a bear is beaten, with its carcass on „Wynieś” and a rule „Opraw”.
const bearMaps = Object.keys(MAPS).filter((id) => (MAPS[id].attackers ?? []).some((a) => a.id === "bear"));
const bearProgram = write.program({
  take: [ ["club", 1], ["furTunic", 1], ["berry", 10]],
  bring: [ ["bearCarcass", 1]],
  groups: [
    { name: "Walka", rules: [
      [write.healthBelow(40), write.dodge],
      [write.always, write.strikeWith("club")],
      [write.always, write.kick],
    ] },
    { name: "Reszta", rules: [
      [write.always, { kind: "equip", item: "club" }],
      [write.always, { kind: "equip", item: "furTunic" }],
      [write.itemAtLeast("bearCarcass", 1), { kind: "dress", item: "bearCarcass" }],
      [write.satietyBelow(50), write.eat],
      [write.always, write.explore],
      [write.always, write.wander],
    ] },
  ],
});
let found = null;
for (const mapId of bearMaps) {
  for (let seed = 0; seed < 60 && !found; seed += 1) {
    let state = ready(bearProgram, { club: 1, furTunic: 1, berry: 10 }, [pieceOfKind("club"), { ...pieceOfKind("furTunic") }]);
    state = send(state, { mapId, characterId: 1 }, now + seed * 104729).state;
    for (let minute = 0; minute < 600 && !state.run.death && !state.run.completed; minute += 1) {
      const next = advanceMinutes(state, 1).state;
      if (next.run.character.backpack.bearCarcass === 1) { found = { mapId, seed, minute, state }; break; }
      state = next;
    }
  }
  if (found) break;
}
console.log("bear", found && [found.mapId, found.seed, found.minute]);
if (found) save("bear", found.state);

// B: a chest of carcasses and a camp program „Opraw”, assigned to nobody yet.
let camp = ready(write.program({ take: [], bring: [], groups: [{ name: "Program", rules: [ [write.always, write.explore]] }] }), { wolfCarcass: 3 });
const dressing = write.program({ take: [], bring: [], groups: [{ name: "Program", rules: [ [write.always, { kind: "dress", item: "wolfCarcass" }]] }] });
camp = { ...camp, programs: [...camp.programs, { id: camp.nextProgramId, name: "Obóz", kind: "camp", program: dressing, contentRevision: 1 }],
  nextProgramId: camp.nextProgramId + 1, campPrograms: { 1: camp.nextProgramId } };
save("camp", camp);

// C: an earning loop on Las — wataha with a carcass on „Wynieś”, stamped hours back and now.
const loopProgram = write.program({
  take: [ ["club", 1], ["berry", 3]],
  bring: [ ["wolfCarcass", 1], ["berry", 5]],
  groups: [
    { name: "Walka", rules: [
      [write.healthBelow(40), write.dodge],
      [write.always, write.strikeWith("club")],
      [write.always, write.kick],
    ] },
    { name: "Reszta", rules: [
      [write.always, { kind: "equip", item: "club" }],
      [write.itemAtLeast("wolfCarcass", 1), { kind: "dress", item: "wolfCarcass" }],
      [write.satietyBelow(50), write.eat],
      [write.itemBelow("berry", 3), write.gather("berry")],
      [write.always, write.explore],
      [write.always, write.wander],
    ] },
  ],
});
let loop = ready(loopProgram, { club: 5, berry: 40 }, Array.from({ length: 5 }, () => pieceOfKind("club")));
loop = startLoop(loop, { mapId: "forestPack", characterId: 1 }, now).state;
if (!loop.loops) throw new Error("no loop");
save("loop", loop, now);
save("loop-back", loop, now - 6 * 3600 * 1000);

// D: a manual map run on Las — wataha whose rule „Opraw” has its carcass on no list.
const markProgram = write.program({
  take: [],
  bring: [],
  groups: [{ name: "Program", rules: [
    [write.always, { kind: "dress", item: "wolfCarcass" }],
    [write.always, write.explore],
    [write.always, write.wander],
  ] }],
});
save("mark", send(ready(markProgram), { mapId: "forestPack", characterId: 1 }, now).state);
