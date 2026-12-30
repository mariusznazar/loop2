import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { createCharacter, send, withSaveTime } from "../../dist/browser/sim/game.js";
import { newKnowingGame } from "../../tests/sim/understanding-fixture.mjs";

const created = createCharacter(newKnowingGame(), "Ala", "cook").state;
const { state } = send(created, { mapId: "forestEdge", characterId: 1 }, 1000);
const document = JSON.parse(JSON.stringify(savedGame(withSaveTime(state, 1000))));
console.log("with the key:", loadSavedGame(document).ok);
let taken = 0;
const strip = (value) => {
  if (value === null || typeof value !== "object") return;
  if ("mushroomsWithBerries" in value) taken += delete value.mushroomsWithBerries;
  Object.values(value).forEach(strip);
};
strip(document);
console.log("keys taken:", taken, "without the key:", loadSavedGame(document).reason);
