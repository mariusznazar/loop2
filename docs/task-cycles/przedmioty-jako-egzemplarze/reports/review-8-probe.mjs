// Probe of the review of slice 8: hostile values at the agreement of counts, slots and pieces.
// Run from the worktree root after a build: node .runs/review-8/probe.mjs
import { createCharacter, send, withSaveTime } from "../../dist/browser/sim/game.js";
import { putOnPiece } from "../../dist/browser/sim/gear.js";
import { editProgram } from "../../dist/browser/sim/programs.js";
import { savedGame, loadSavedGame } from "../../dist/browser/sim/saved-game.js";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";
import { newKnowingGame } from "../../tests/sim/understanding-fixture.mjs";

const T0 = 1_760_000_000_000;
const club = (damage, blows, wear = 0) => ({ kind: "club", numbers: { damage, blows }, wear });
let state = createCharacter(newKnowingGame(), "Ala").state;
state = editProgram(state, 1, {
  ...programFromRules(),
  tripPlan: { take: [{ item: "club", count: 1 }], bring: [] },
}).state;
state = {
  ...state,
  solvedMaps: ["forestEdge", "forest"],
  team: {
    ...state.team,
    chest: { pieces: { club: 3 } },
    chestPieces: [club(12, 20, 3), club(13, 22), club(11, 18, 9)],
  },
};
state = putOnPiece(state, 1, "mainHand", "club").state;
state = send(state, { mapId: "forest", characterId: 1 }, T0).state;
const base = JSON.parse(JSON.stringify(savedGame(withSaveTime({ ...state, paused: true }, T0))));
const first = loadSavedGame(base);
console.log("base", first.ok);

const hostile = [
  "1", -1, 1.5, 2 ** 53, Infinity, NaN, null, true, [], {}, 61, 1e400,
];
const places = {
  "chest count": (g) => g.team.chest.pieces,
  "run backpack count": (g) => g.run.character.backpack,
};
let bad = 0;
const tryLoad = (label, doc) => {
  try {
    const r = loadSavedGame(doc);
    if (r.ok || r.reason !== "shape") {
      bad++;
      console.log("ADMITTED or other reason:", label, JSON.stringify(r).slice(0, 80));
    }
  } catch (error) {
    bad++;
    console.log("THREW:", label, error.message);
  }
};
for (const [place, at] of Object.entries(places))
  for (const value of hostile) {
    const doc = structuredClone(base);
    at(doc.game).club = value;
    tryLoad(`${place} = ${String(value)}`, doc);
  }
// __proto__ as a key of the chest's counts, beside the club and in its place.
for (const replace of [false, true]) {
  const doc = structuredClone(base);
  const pieces = doc.game.team.chest.pieces;
  if (replace) delete pieces.club;
  Object.defineProperty(pieces, "__proto__", { value: 3, enumerable: true, writable: true, configurable: true });
  tryLoad(`chest __proto__ (replace ${replace})`, doc);
}
// Gear slot and pieces: hostile slot values beside a club piece, and hostile pieces beside a club slot.
for (const holder of ["team", "run"]) {
  const gearOf = (g) => (holder === "team" ? g.team.characters[0] : g.run.character);
  for (const value of ["club ", "Club", 1, {}, [], "constructor", "__proto__", "toString"]) {
    const doc = structuredClone(base);
    gearOf(doc.game).gear.mainHand = value;
    tryLoad(`${holder} gear mainHand = ${JSON.stringify(value)}`, doc);
  }
  for (const value of [{}, [], 1, "club", { kind: "stick", numbers: { damage: 1, blows: 2 }, wear: 0 }, { kind: "club", numbers: { damage: 1, blows: 2 }, wear: 2 }]) {
    const doc = structuredClone(base);
    gearOf(doc.game).gearPieces.mainHand = value;
    tryLoad(`${holder} gearPieces mainHand = ${JSON.stringify(value)}`, doc);
  }
  // A club slot in a pocket beside the main hand's.
  const doc = structuredClone(base);
  gearOf(doc.game).gear.pocket1 = "club";
  gearOf(doc.game).gearPieces.pocket1 = club(12, 20);
  tryLoad(`${holder} club and its piece in a pocket`, doc);
}
// The pieces moved between holders: chest count kept, piece moved to the run's backpack.
{
  const doc = structuredClone(base);
  doc.game.run.character.backpackPieces.push(doc.game.team.chestPieces.pop());
  tryLoad("a piece moved from chest to backpack, counts unchanged", doc);
}
console.log(bad === 0 ? "all refused as shape, none thrown" : `${bad} not refused as shape`);
