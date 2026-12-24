import { writeFileSync } from "node:fs";
import * as G from "../../dist/browser/sim/game.js";
import * as H from "../../dist/browser/sim/data/hints.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { savedGame, loadSavedGame } from "../../dist/browser/sim/saved-game.js";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";
import { newKnowingGame } from "../../tests/sim/understanding-fixture.mjs";
const A = { kind: "always" };
const mapId = Object.keys(MAPS).find((m) => MAPS[m].attackers?.some((a) => a.id === "wolf"));
const make = (name, actions, enchantment) => {
  let s = G.createCharacter({ ...newKnowingGame(), solvedMaps: Object.keys(MAPS) }, "Ala").state;
  s = G.setProgram(s, programFromRules(...actions.map((action) => ({ condition: A, action })), { condition: A, action: { kind: "explore" } })).state;
  s.team.characters[0].skills.oneHandedCombat = { practice: 550, ranks: { weaponThrow: 1 } };
  s.team.characters[0].skills.kicking = { practice: 105, ranks: { pawKick: 1 } };
  s = G.send(s, { mapId, characterId: 1 }, Date.now()).state;
  const c = s.run.character;
  const piece = { kind: "club", numbers: { damage: 5, blows: 20 }, wear: 3, ...(enchantment && { enchantment }) };
  const m = s.run.minute;
  const run = { ...s.run, current: null, activeCombat: { creatureId: "wolf", attackMinute: m, resolveMinute: m + 5 },
    character: { ...c, gear: { ...c.gear, mainHand: "club" }, gearPieces: { ...c.gearPieces, mainHand: piece } } };
  const doc = JSON.parse(JSON.stringify(savedGame(G.withSaveTime({ ...s, paused: true, hints: { shown: Object.keys(H.HINTS), restored: false }, run }, Date.now()))));
  const l = loadSavedGame(doc); console.log(name, mapId, l.ok, l.reason, doc.version);
  writeFileSync(`.runs/merge/${name}.json`, JSON.stringify(doc));
};
make("throw", [{ kind: "throwWeapon", item: "club" }, { kind: "kick" }], { kind: "frost", value: 1 });
make("kick", [{ kind: "kickPaw" }, { kind: "kick" }]);
