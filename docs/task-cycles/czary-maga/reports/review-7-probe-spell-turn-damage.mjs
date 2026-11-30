// Probe of the reviewer of slice 7: a crafted turn of „Podmuch” or „Zawierucha” — spells that deal no
// damage (D-144, combat effect `endsInFlight` / `losesTurns` in the data) — written with a damage of 12,
// against the same crafted turn of „Załóż” and „Ucisk”, which the load refuses for a damage other than
// 0. Run from the worktree root after `npm run build`:
//   node .runs/task-cycles/czary-maga/reports/review-7-probe-spell-turn-damage.mjs
import { resolveCombat } from "../../../../dist/browser/sim/combat.js";
import { createCharacter, send, withSaveTime } from "../../../../dist/browser/sim/game.js";
import { loadSavedGame, savedGame } from "../../../../dist/browser/sim/saved-game.js";
import { programFromRules } from "../../../../tests/sim/program-fixture.mjs";
import { newKnowingGame, withEdgeSolved } from "../../../../tests/sim/understanding-fixture.mjs";

const REAL_MS = 1760000000000;
const KICKING = programFromRules({ condition: { kind: "always" }, action: { kind: "kick" } });
const state = createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state;
const sent = send(
  { ...state, programs: [{ ...state.programs[0], program: KICKING }] },
  { mapId: "forest", characterId: 1 },
  REAL_MS,
).state;
const result = resolveCombat(sent.run, "wolf", KICKING);
const base = JSON.parse(
  JSON.stringify(
    savedGame(
      withSaveTime(
        {
          ...sent,
          paused: true,
          run: {
            ...sent.run,
            lastCombat: { creatureId: "wolf", attackMinute: 0, resolveMinute: 0, result },
          },
        },
        REAL_MS + 60000,
      ),
    ),
  ),
);

function withTurn(action, damage) {
  const document = structuredClone(base);
  const { run } = document.game;
  run.character.skills.gustSpell = { practice: 30, ranks: { galeOpening: 1 } };
  run.lastCombat.result.exchanges.push({
    creatureAction: { kind: "dodge" },
    characterAction: {
      ruleId: 1,
      action,
      refill: false,
      damage,
      creatureHealth: 14,
      characterHealth: 100,
      broke: false,
    },
  });
  return document;
}

console.log("control, a kick dealing 3:", loadSavedGame(withTurn({ kind: "kick" }, 3)).ok);
console.log(
  "base, a dodge (deals none) with a damage of 12:",
  loadSavedGame(withTurn({ kind: "dodge" }, 12)).ok ? "LOADED" : "refused",
);
for (const action of [
  { kind: "gust" },
  { kind: "gale" },
  { kind: "equip", item: "stick" },
  { kind: "pressure", item: "bandage" },
]) {
  const loaded = loadSavedGame(withTurn(action, 12));
  console.log(
    `${action.kind} with a damage of 12:`,
    loaded.ok ? "LOADED" : `refused (${loaded.reason})`,
  );
}
// Controls: the same turns with a damage of 0, so a refusal above is the damage's alone.
for (const action of [
  { kind: "gust" },
  { kind: "gale" },
  { kind: "equip", item: "stick" },
  { kind: "pressure", item: "bandage" },
]) {
  const loaded = loadSavedGame(withTurn(action, 0));
  console.log(
    `${action.kind} with a damage of 0:`,
    loaded.ok ? "LOADED" : `refused (${loaded.reason})`,
  );
}
