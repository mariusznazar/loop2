// Probe: a mage with „Rozbłysk” attacked in a map run; the turns resolve through stepMinute, the game
// state is saved and loaded. Run from the worktree root after `npm run build`:
//   node .runs/executor-24/probe-flare-run.mjs
import { advanceMinutes, createCharacter, send, withSaveTime } from "../../dist/browser/sim/game.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { combatText } from "../../dist/browser/view/combat-line.js";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";
import { newKnowingGame, withEdgeSolved } from "../../tests/sim/understanding-fixture.mjs";

const program = (kind) =>
  programFromRules({ condition: { kind: "always" }, action: { kind } });

for (const kind of ["kick", "gust"]) {
  const made = createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state;
  const rules = program(kind);
  const sent = send(
    { ...made, programs: [{ ...made.programs[0], program: rules }] },
    { mapId: "forest", characterId: 1 },
    1760000000000,
  ).state;
  const combat = { creatureId: "wolf", attackMinute: 0, resolveMinute: 5 };
  let run = {
    ...sent.run,
    character: {
      ...sent.run.character,
      skills: {
        ...sent.run.character.skills,
        sparkSpell: { practice: 70, ranks: { firstBlow: 1 } },
      },
    },
    current: null,
    activeCombat: combat,
    lastCombat: { ...combat, result: null },
  };
  const after = advanceMinutes({ ...sent, paused: false, run }, 5).state;
  run = after.run;
  const result = run.lastCombat.result;
  const state = { ...after, paused: true };
  const document = JSON.parse(JSON.stringify(savedGame(withSaveTime(state, 1760000060000))));
  const loaded = loadSavedGame(document);
  console.log(
    JSON.stringify({
      kind,
      activeCombat: run.activeCombat,
      outcome: result.outcome,
      characterFirst: result.characterFirst,
      turns: result.exchanges.length,
      lastCreatureAction: result.exchanges.at(-1).creatureAction,
      firstCharacterHealth: result.exchanges[0].characterAction?.characterHealth,
      defeatedAttacks: run.defeatedAttacks,
      bodyHealth: run.body.health,
      loaded: loaded.ok ? "ok" : loaded.reason,
      loadedFirst: loaded.ok ? loaded.state.run.lastCombat.result.characterFirst : null,
    }),
  );
  console.log(combatText(run.lastCombat));
}
