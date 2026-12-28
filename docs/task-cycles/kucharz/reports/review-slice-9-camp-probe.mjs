import { campLanded } from "./head/dist/browser/sim/camp-landing.js";
for (const energy of [0, 40]) {
  const store = { chest: { pieces: { stick: 6, fiber: 2 } }, chestPieces: [], campfireMinutes: 100, leaveAtLeast: {} };
  const character = { id: 1, archetypeId: "elementalMage", skills: { flameSpell: { practice: 0, ranks: {} } } };
  const camp = { satiety: 80, natureEnergy: energy, pieceRandom: 1, flintRandom: 1,
    current: { action: { kind: "craft", item: "lantern" } } };
  const r = campLanded(store, character, camp);
  console.log(energy, JSON.stringify({ made: r.made, reason: r.reason, practice: r.practice,
    skill: r.character.skills.practice, chest: r.store.chest.pieces, pieces: r.store.chestPieces, energy: r.camp.natureEnergy }));
}
