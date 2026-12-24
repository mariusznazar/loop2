// Every fight of a grid of programs, branches, creatures and starting energies, saved and loaded strictly.
import { writeFileSync } from "node:fs";
import { isDeepStrictEqual } from "node:util";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { createCharacter, send, setPaused, withSaveTime } from "../../dist/browser/sim/game.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { buyBranch } from "../../dist/browser/sim/skills.js";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";
import { newKnowingGame, withEdgeSolved } from "../../tests/sim/understanding-fixture.mjs";

const rule = (kind) => ({ condition: { kind: "always" }, action: { kind } });
const BRANCHES = {
  none: [],
  first: ["firstBlow"],
  all: ["strongerEmber", "strongerEmber", "emberFeeding", "longerFrost", "brittleIce", "strongerSpark", "galeOpening"],
  allFirst: ["firstBlow", "strongerEmber", "strongerEmber", "emberFeeding", "longerFrost", "strongerSpark", "galeOpening", "counter"],
};
const KINDS = ["ember", "frost", "gale", "spark", "gust", "kick", "dodge"];
const programs = [];
for (const a of KINDS) for (const b of KINDS) for (const c of KINDS) if (a !== b && b !== c && a !== c) programs.push([a, b, c]);
const seen = { fights: 0, fire: 0, fireFirst: 0, fireFirstActed: 0, byCharacter: 0, byCharacterFirst: 0, endsWithDeath: 0, refused: 0 };
for (const branches of Object.values(BRANCHES)) {
  let state = createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state;
  state = { ...state, team: { ...state.team, characters: state.team.characters.map((c) => ({ ...c, skills: Object.fromEntries(Object.entries(c.skills).map(([id, s]) => [id, { ...s, practice: 400 }])) })) } };
  for (const branch of branches) {
    const next = buyBranch(state, 1, branch).state;
    if (next === state) throw new Error(`not bought: ${branch}`);
    state = next;
  }
  for (const kinds of programs) {
    const program = programFromRules(...kinds.map(rule));
    const sent = send({ ...state, programs: [{ ...state.programs[0], program }] }, { mapId: "forest", characterId: 1 }, 1760000000000).state;
    for (const creature of ["wolf", "fox", "bear"]) for (const natureEnergy of [100, 45]) for (const health of [100, 20]) {
      const run = { ...sent.run, natureEnergy, character: { ...sent.run.character, health } };
      const result = resolveCombat(run, creature, program);
      const lastCombat = { creatureId: creature, attackMinute: run.minute, resolveMinute: run.minute, result };
      const paused = setPaused({ ...sent, run: { ...sent.run, lastCombat } }, true).state;
      const document = JSON.parse(JSON.stringify(savedGame(withSaveTime(paused, 1760000060000))));
      const loaded = loadSavedGame(document);
      if (!loaded.ok) seen[loaded.reason] = (seen[loaded.reason] ?? 0) + 1;
      const last = result.exchanges.at(-1);
      seen.fights++;
      if (last.creatureEffects?.burn?.creatureHealth === 0) { seen.fire++; if (result.characterFirst) { seen.fireFirst++; if (last.characterAction) seen.fireFirstActed++; } if (last.creatureEffects.burn.ends) seen.endsWithDeath++; }
      else if (result.outcome === "creatureDefeated" && last.characterAction) { seen.byCharacter++; if (result.characterFirst) seen.byCharacterFirst++; }
      if (!loaded.ok || !isDeepStrictEqual(loaded.state, document.game)) seen.refused++;
    }
  }
}
writeFileSync(new URL("sweep.txt", import.meta.url), JSON.stringify(seen, null, 1));
