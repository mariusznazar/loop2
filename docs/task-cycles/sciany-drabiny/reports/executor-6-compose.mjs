// Game states of the walk of Slice 6, made with functions of the built simulation, each printed as a
// saved document that the load admits. Run from the repository's root after `npm run build`:
//   node .runs/task-cycles/sciany-drabiny/reports/executor-6-compose.mjs wolf > .runs/state-wolf.json
//   node .runs/task-cycles/sciany-drabiny/reports/executor-6-compose.mjs completion > .runs/state-completion.json
import { createCharacter, newGame, send, withSaveTime } from "../../../../dist/browser/sim/game.js";
import { editProgram, emptyProgram } from "../../../../dist/browser/sim/programs.js";
import { loadSavedGame, savedGame } from "../../../../dist/browser/sim/saved-game.js";
import { programFromRules } from "../../../../tests/sim/program-fixture.mjs";
import { fullUnderstanding } from "../../../../tests/sim/understanding-fixture.mjs";

const always = { kind: "always" };

function team(...names) {
  let state = { ...newGame(), solvedMaps: ["forestEdge", "forest"] };
  for (const name of names) state = createCharacter(state, name).state;
  return state;
}

const withCharacter = (state, id, change) => ({
  ...state,
  team: {
    ...state.team,
    characters: state.team.characters.map((c) => (c.id === id ? change(c) : c)),
  },
});

// A map run on „Las — głębiej” with a wolf's turns resolving in minute 5, a character with a club in
// hand, 1 wolf's skin, 1 rope and 10 berries; the Understanding lacks the item of „Plecy” and „Wyrzuć”.
// A second character, „Tragarz”, stands at the camp with the item worn, a bare third one, „Goly”,
// beside it; the chest holds 40 berries.
function wolf() {
  let state = team("Agent", "Tragarz", "Goly");
  const understanding = fullUnderstanding();
  state = {
    ...state,
    understanding: {
      ...understanding,
      actions: understanding.actions.filter((a) => a !== "drop"),
      items: understanding.items.filter((i) => i !== "hideCarrier"),
    },
  };
  state = editProgram(state, 1, {
    ...programFromRules({ condition: always, action: { kind: "strike", item: "club" } }),
    tripPlan: { take: [{ item: "berry", count: 40 }], bring: [{ item: "berry", count: 40 }] },
  }).state;
  const club = { kind: "club", numbers: { damage: 12, blows: 20 }, wear: 0 };
  state = send(state, { mapId: "forestDeep", characterId: 1 }, 0).state;
  state = {
    ...state,
    team: { ...state.team, chest: { pieces: { berry: 40 } } },
  };
  state = withCharacter(state, 2, (c) => ({ ...c, gear: { ...c.gear, back: "hideCarrier" } }));
  const run = state.run;
  const attack = { creatureId: "wolf", attackMinute: 0, resolveMinute: 5 };
  return {
    ...state,
    run: {
      ...run,
      current: null,
      activeCombat: attack,
      lastCombat: { ...attack, result: null },
      tiles: run.tiles.map((tile) =>
        tile.at.q === run.character.at.q && tile.at.r === run.character.at.r
          ? { ...tile, revealed: true, stock: { stick: 40 } }
          : tile,
      ),
      character: {
        ...run.character,
        backpack: { ...run.character.backpack, rope: 1, wolfHide: 1, berry: 10 },
        gear: { ...run.character.gear, mainHand: "club" },
        gearPieces: { ...run.character.gearPieces, mainHand: club },
      },
    },
    paused: true,
  };
}

// A map run on „Las” of „Tragarz”, the item worn, 20 berries in the backpack, a streak one minute
// short of the solving condition, a bring list asking for 40 berries.
function completion() {
  let state = team("Tragarz");
  state = { ...state, understanding: fullUnderstanding() };
  state = editProgram(state, 1, {
    ...emptyProgram(),
    tripPlan: { take: [{ item: "berry", count: 40 }], bring: [{ item: "berry", count: 40 }] },
  }).state;
  state = { ...state, team: { ...state.team, chest: { pieces: { berry: 30 } } } };
  state = withCharacter(state, 1, (c) => ({ ...c, gear: { ...c.gear, back: "hideCarrier" } }));
  state = send(state, { mapId: "forest", characterId: 1 }, 0).state;
  const run = state.run;
  return {
    ...state,
    run: {
      ...run,
      minute: 479,
      streak: 479,
      longestStreak: 479,
      minutesByAction: { ...run.minutesByAction, wait: 479 },
      attackCooldownStart: 0,
      current: { activity: { kind: "wait" }, startMinute: 479, endMinute: 480, stepTo: null },
    },
    paused: true,
  };
}

const state = { wolf, completion }[process.argv[2]]();
const saved = savedGame(withSaveTime(state, Date.now()));
const loaded = loadSavedGame(saved);
if (!loaded.ok) throw new Error(`the game would not load it: ${loaded.reason}`);
process.stdout.write(`${JSON.stringify(saved)}\n`);
