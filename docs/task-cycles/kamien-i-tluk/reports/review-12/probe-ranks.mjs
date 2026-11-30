// Review probe of Slice 12: the refusals for a rank taken refuse for the counts, not for another reason.
import { resolveCombat } from "../dist/browser/sim/combat.js";
import { ITEMS } from "../dist/browser/sim/data/items.js";
import { createCharacter, send, withSaveTime } from "../dist/browser/sim/game.js";
import { loadSavedGame, savedGame } from "../dist/browser/sim/saved-game.js";
import { programFromRules } from "../tests/sim/program-fixture.mjs";
import { newKnowingGame, withEdgeSolved } from "../tests/sim/understanding-fixture.mjs";
import { writeFileSync } from "node:fs";

const REAL_MS = 1760000000000;
const STICK = ITEMS.stick.weapon.blows;
const CLUB = ITEMS.club.weapon.blows;
const STRIKE = programFromRules({
  condition: { kind: "always" },
  action: { kind: "strike", item: "stick" },
});

function edge() {
  const s = createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state;
  const wear = { stick: STICK - 1, club: CLUB + 5 - 1 };
  const state = {
    ...s,
    programs: [{ ...s.programs[0], program: STRIKE }],
    team: {
      ...s.team,
      characters: s.team.characters.map((c) => ({
        ...c,
        wear,
        skills: { ...c.skills, toolmaking: { practice: 35, ranks: { strongBinding: 1 } } },
      })),
    },
  };
  const sent = send(state, { mapId: "forest", characterId: 1 }, REAL_MS).state;
  const run = {
    ...sent.run,
    character: { ...sent.run.character, backpack: { ...sent.run.character.backpack, stick: 1 } },
  };
  const result = resolveCombat(run, "wolf", STRIKE);
  return savedGame(
    withSaveTime(
      { ...sent, run: { ...run, lastCombat: { creatureId: "wolf", attackMinute: 0, resolveMinute: 0, result } } },
      REAL_MS + 60000,
    ),
  );
}
const lines = [];
function check(name, change) {
  const d = edge();
  change(d.game);
  const r = loadSavedGame(d);
  lines.push(`${name}: ${r.ok ? "ok" : JSON.stringify(r)}`);
}
check("unchanged", () => {});
check("team rank taken, team club lowered below the base limit", (g) => {
  g.team.characters[0].skills.toolmaking.ranks = {};
  g.team.characters[0].wear.club = CLUB - 1;
});
check("team rank taken alone", (g) => {
  g.team.characters[0].skills.toolmaking.ranks = {};
});
check("run rank taken, run and result clubs lowered", (g) => {
  g.run.character.skills.toolmaking.ranks = {};
  g.run.character.wear.club = CLUB - 1;
  g.run.lastCombat.result.wear.club = CLUB - 1;
});
check("run rank taken, only run club lowered", (g) => {
  g.run.character.skills.toolmaking.ranks = {};
  g.run.character.wear.club = CLUB - 1;
});
check("run rank taken alone", (g) => {
  g.run.character.skills.toolmaking.ranks = {};
});
check("team wear above run limit but below team limit (run rank taken, run/result lowered)", (g) => {
  g.run.character.skills.toolmaking.ranks = {};
  g.run.character.wear.club = 0;
  g.run.lastCombat.result.wear.club = 0;
});
writeFileSync(process.argv[2], lines.join("\n") + "\n", "utf8");
console.log(lines.length);
