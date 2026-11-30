// Measures once the clubs the seed 3 of the map run of Las draws for the makers of the two cases of
// tests/sim/pieces-run.test.mjs. Run from the worktree root: node .runs/task-cycles/przedmioty-jako-egzemplarze/reports/fix-whole-measure-clubs.mjs
import { SKILLS } from "../../../../dist/browser/sim/data/skills.js";
import { drawPiece } from "../../../../dist/browser/sim/pieces.js";
import { streamState } from "../../../../dist/browser/sim/random.js";
import { MAPS } from "../../../../dist/browser/sim/data/maps.js";
import { newMapRun } from "../../../../dist/browser/sim/run.js";
import { programFromRules } from "../../../../tests/sim/program-fixture.mjs";

const maker = (level, ranks = {}) => ({
  toolmaking: {
    practice: level === 1 ? 0 : SKILLS.toolmaking.thresholds[level - 2],
    ranks,
  },
});
for (const [level, ranks] of [
  [1, {}],
  [3, {}],
  [1, { strongBinding: 1 }],
  [3, { strongBinding: 2 }],
]) {
  const drawn = drawPiece("club", maker(level, ranks), streamState(3, "piece"));
  console.log(level, JSON.stringify(ranks), JSON.stringify(drawn));
}
// The second case: the character's skills at the start of the run as the game gives them.
const second = drawPiece("club", maker(1), streamState(3, "piece"));
console.log("seed 3, level 1", JSON.stringify(second));

// The second case of the test of the rank bought in a pause: the seed `send` gives the run, with the skills the character holds at its start.
import { createCharacter, newGame, send } from "../../../../dist/browser/sim/game.js";
import { fullUnderstanding, withEdgeSolved } from "../../../../tests/sim/understanding-fixture.mjs";
const state = createCharacter(withEdgeSolved(newGame()), "Ala").state;
const skilled = {
  ...state,
  understanding: fullUnderstanding(),
  team: {
    ...state.team,
    characters: state.team.characters.map((character) => ({
      ...character,
      skills: { toolmaking: maker(3).toolmaking },
    })),
  },
};
const sent = send(skilled, { mapId: "forest", characterId: 1 }, 1760000000003).state;
console.log("pause case seed", sent.run.seed, JSON.stringify(sent.run.character.skills));
console.log("pause case", JSON.stringify(drawPiece("club", sent.run.character.skills, streamState(sent.run.seed, "piece")).piece));
