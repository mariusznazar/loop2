// Reviewer 24 probe: fights with „Rozbłysk” for programs the slice's tests do not use, each result
// saved by the game and loaded back. Run from the worktree root after `npm run build`:
//   node .runs/task-cycles/czary-maga/reports/review-24-probe-flare.mjs
import { resolveCombat } from "../../../../dist/browser/sim/combat.js";
import { createCharacter, send, withSaveTime } from "../../../../dist/browser/sim/game.js";
import { loadSavedGame, savedGame } from "../../../../dist/browser/sim/saved-game.js";
import { programFromRules } from "../../../../tests/sim/program-fixture.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../../../../tests/sim/understanding-fixture.mjs";

const REAL_MS = 1760000000000;
const FLARE = { practice: 70, ranks: { firstBlow: 1 } };
const GALE = { practice: 30, ranks: { galeOpening: 1 } };

function caseOf(name, kinds, extraSkills, energy) {
  const program = programFromRules(
    ...kinds.map((kind) => ({
      condition: { kind: "always" },
      action: { kind },
    })),
  );
  const state = createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state;
  const sent = send(
    { ...state, programs: [{ ...state.programs[0], program }] },
    { mapId: "forest", characterId: 1 },
    REAL_MS,
  ).state;
  const character = {
    ...sent.run.character,
    skills: { ...sent.run.character.skills, ...extraSkills },
  };
  const run = { ...sent.run, character, natureEnergy: energy ?? sent.run.natureEnergy };
  const result = resolveCombat(run, "wolf", program);
  const document = JSON.parse(
    JSON.stringify(
      savedGame(
        withSaveTime(
          {
            ...sent,
            paused: true,
            run: {
              ...run,
              lastCombat: { creatureId: "wolf", attackMinute: 0, resolveMinute: 0, result },
            },
          },
          REAL_MS + 60000,
        ),
      ),
    ),
  );
  const loaded = loadSavedGame(document);
  console.log(
    JSON.stringify({
      name,
      outcome: result.outcome,
      characterFirst: result.characterFirst,
      turns: result.exchanges.length,
      creature: result.exchanges.map((e) => e.creatureAction?.kind ?? null).join(","),
      character: result.exchanges.map((e) => e.characterAction?.action.kind ?? null).join(","),
      health: result.characterHealth,
      energy: result.natureEnergy,
      load: loaded.ok ? "ok" : loaded.reason,
    }),
  );
}

caseOf("flare, no rule (empty program)", [], { sparkSpell: FLARE });
caseOf("flare, Iskra", ["spark"], { sparkSpell: FLARE }, 100);
caseOf("flare, Zawierucha only", ["gale"], { sparkSpell: FLARE, gustSpell: GALE }, 100);
caseOf("no flare, Zawierucha only", ["gale"], { gustSpell: GALE }, 100);
caseOf("flare, Podmuch at 5 energy (none paid)", ["gust", "kick"], { sparkSpell: FLARE }, 5);
