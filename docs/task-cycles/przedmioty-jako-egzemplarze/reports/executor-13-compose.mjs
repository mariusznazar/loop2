// Composes two saved documents with clubs of different numbers; prints JSON of { idle, running }.
import { pathToFileURL } from "node:url";
import { join } from "node:path";
const sim = join(process.cwd(), "dist", "browser", "sim");
const load = (name) => import(pathToFileURL(join(sim, name)).href);
const { newGame, createCharacter, send, withSaveTime } = await load("game.js");
const { putOnPiece } = await load("gear.js");
const { paidPractice } = await load("skills.js");
const { savedGame, loadSavedGame } = await load("saved-game.js");

let state = createCharacter(newGame(), "Agent").state;
const club = (damage, blows, wear) => ({
  kind: "club",
  numbers: { damage, blows },
  wear,
});
state = {
  ...state,
  understanding: { ...state.understanding, trees: ["toolmaking"] },
  team: {
    ...state.team,
    chest: { pieces: { club: 3, stick: 4, berry: 6, rope: 2, moss: 3, fiber: 5 } },
    chestPieces: [club(14, 22, 6), club(11, 19, 0), club(17, 27, 2)],
  },
};
const character = state.team.characters[0];
state = {
  ...state,
  team: {
    ...state.team,
    characters: [
      { ...character, skills: paidPractice(character.skills, { toolmaking: 400 }) },
    ],
  },
};
const put = putOnPiece(state, 1, "mainHand", "club", 0);
if (put.refusal) throw new Error(`put on refused: ${JSON.stringify(put.refusal)}`);
state = put.state;
const idle = savedGame(withSaveTime(state, Date.now()));
const running = savedGame(
  withSaveTime(send(state, { mapId: "forestEdge", characterId: 1 }, 0).state, Date.now()),
);
for (const doc of [idle, running]) {
  const loaded = loadSavedGame(doc);
  if (!loaded.ok) throw new Error(`refused: ${JSON.stringify(loaded)}`);
}
process.stdout.write(JSON.stringify({ idle, running }));
