// Working copy of the executor of Slice 14: composes a saved document for the walk of the scene. The
// character stands in the map run of Skraj lasu on its own tile, a campfire extinguished there, and a
// revealed tile with berries, so the program's rule "Rozbierz — ognisko" and then "Przywołaj — Jagoda"
// can end in the running product. It writes UTF-8 JSON to the path given as the first argument and
// prints only ASCII on stdout. Run it in the worktree's root after `npm run build`.
import { writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const root = process.cwd();
const sim = (name) => import(pathToFileURL(join(root, "dist", "browser", "sim", name)).href);
const fixtures = (name) => import(pathToFileURL(join(root, "tests", "sim", name)).href);

const { createCharacter, send, setProgram, withSaveTime } = await sim("game.js");
const { savedGame, loadSavedGame } = await sim("saved-game.js");
const { sameHex } = await sim("hex.js");
const { newKnowingGame, withEdgeSolved } = await fixtures("understanding-fixture.mjs");
const { programFromRules } = await fixtures("program-fixture.mjs");

const SENT = { mapId: "forestEdge", characterId: 1 };
const ALWAYS = { kind: "always" };

const SUMMON_ONLY = process.argv[3] === "summon";
const program = SUMMON_ONLY
  ? programFromRules({ condition: ALWAYS, action: { kind: "summon", resource: "berry" } })
  : programFromRules(
      { condition: ALWAYS, action: { kind: "dismantleCampfire" } },
      { condition: ALWAYS, action: { kind: "summon", resource: "berry" } },
    );
const base = setProgram(withEdgeSolved(newKnowingGame()), program);
const created = createCharacter(base.state, "Agent").state;
// The two branches the program's rules need, bought as the tests of the dismantling and the summoning
// buy them: their tree's practice and the rank of the branch (D-68, D-775).
const [hero] = created.team.characters;
const made = {
  ...created,
  team: {
    ...created.team,
    characters: [
      {
        ...hero,
        skills: {
          ...hero.skills,
          campfireCrafting: { practice: 110, ranks: { dismantling: 1 } },
          senseSpell: { practice: 110, ranks: { summoning: 1 } },
        },
      },
    ],
  },
};
let state = send(made, SENT, 1760000000000).state;

const run = state.run;
const here = run.character.at;
const tiles = run.tiles.map((tile) =>
  sameHex(tile.at, here)
    ? { ...tile, revealed: true, stock: { ...tile.stock, berry: 3 } }
    : tile,
);
state = {
  ...state,
  run: {
    ...run,
    tiles,
    campfires: SUMMON_ONLY ? [] : [{ at: { ...here }, minutesLeft: 0 }],
  },
};
const saved = savedGame(withSaveTime(state, Date.now()));
const check = loadSavedGame(saved);
writeFileSync(process.argv[2], `${JSON.stringify(saved)}\n`, "utf8");
process.stdout.write(`loads: ${check.ok}\n`);
if (!check.ok) process.stdout.write(`reason: ${JSON.stringify(check.reason ?? check.error ?? null)}\n`);
