// Saved games for the walk after the merge: "team" (cook, craftsman, mage; all maps solved, the cook
// completed only the first), "light" (the same, the cook on a run of the map Las by a cold campfire
// with a lantern) and "meet" (a mage alone who has not met the cook).
import { writeFileSync } from "node:fs";
const sim = "../../dist/browser/sim";
const { createCharacter, send, setProgram, withSaveTime, newGame } = await import(`${sim}/game.js`);
const { MAPS } = await import(`${sim}/data/maps.js`);
const { offsetToAxial, sameHex } = await import(`${sim}/hex.js`);
const { savedGame, loadSavedGame } = await import(`${sim}/saved-game.js`);
const { newKnowingGame } = await import("../../tests/sim/understanding-fixture.mjs");
const { programFromRules } = await import("../../tests/sim/program-fixture.mjs");

const write = (name, state) => {
  const saved = savedGame(withSaveTime(state, Date.now()));
  const back = loadSavedGame(saved);
  console.log(name, back.ok, back.reason ?? "");
  writeFileSync(new URL(`./${name}.json`, import.meta.url), JSON.stringify(saved), "utf8");
};

let team = newKnowingGame();
team = createCharacter(team, "Kuba", "cook").state;
team = createCharacter(team, "Rzemek", "craftsman").state;
team = createCharacter(team, "Mag", "elementalMage").state;
const all = Object.keys(MAPS);
team = {
  ...team,
  solvedMaps: all,
  team: {
    ...team.team,
    characters: team.team.characters.map((c) => ({
      ...c,
      completedMaps: c.archetypeId === "cook" ? ["forestEdge"] : all,
    })),
  },
};
write("team", team);

const sent = send(team, { mapId: "forest", characterId: 1 }, 0).state;
const run = sent.run;
const entrance = offsetToAxial(MAPS.forest.entrance.col, MAPS.forest.entrance.row);
const program = programFromRules({ condition: { kind: "always" }, action: { kind: "lanternCampfire" } });
const programmed = setProgram(sent, program).state;
const held = programmed.run;
write("light", {
  ...programmed,
  run: {
    ...held,
    campfires: [{ at: entrance, minutesLeft: 0 }],
    tiles: held.tiles.map((t) => (sameHex(t.at, held.character.at) ? { ...t, revealed: true } : t)),
    character: {
      ...held.character,
      backpack: { ...held.character.backpack, stick: 2, lantern: 1 },
      backpackPieces: [{ kind: "lantern", numbers: { minutes: 360 }, wear: 0 }],
    },
  },
});

let meet = newKnowingGame();
meet = {
  ...meet,
  understanding: {
    ...meet.understanding,
    archetypes: ["elementalMage"],
    actions: meet.understanding.actions.filter((id) => id !== "lanternCampfire"),
    items: meet.understanding.items.filter((id) => id !== "lantern"),
  },
  solvedMaps: ["forestEdge", "forest"],
};
meet = createCharacter(meet, "Mag", "elementalMage").state;
write("meet", meet);
const exploring = setProgram(send(meet, { mapId: "forestDeep", characterId: 1 }, 0).state, programFromRules({ condition: { kind: "always" }, action: { kind: "explore" } })).state;
write("meetrun", exploring);
