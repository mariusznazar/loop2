// Composes the saved document of one map at the end of a solved run of its best reference program.
// Usage: node .runs/shots/compose.mjs <inputs.json> > state.json   (log lines go to standard error)
// The run is made by the game's own functions: `send` starts it, `advanceMinutes` passes its minutes,
// `settleCompletion` settles the renewal of the resurrection. Nothing here is product code.
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { join } from "node:path";
import { makeState, prerequisitesOf, runOnce } from "../../balance/engine.mjs";
import { REFERENCE_PROGRAMS } from "../../tests/sim/reference-programs.mjs";

const sim = join(process.cwd(), "dist", "browser", "sim");
const load = (name) => import(pathToFileURL(join(sim, name)).href);
const { send, advanceMinutes, settleCompletion, withSaveTime } = await load("game.js");
const { savedGame, loadSavedGame } = await load("saved-game.js");
const { BALANCE } = await load("data/balance.js");

const { mapId, programId, inputs } = JSON.parse(readFileSync(process.argv[2], "utf8"));
const state = makeState({
  program: REFERENCE_PROGRAMS[programId],
  skills: inputs.skills,
  gear: inputs.gear,
  gearPieces: inputs.gearPieces,
  chest: inputs.chest,
  chestPieces: inputs.chestPieces,
  solvedMaps: prerequisitesOf(mapId),
});
const characterId = state.team.characters[0].id;

let found = null;
for (let realMs = 1; realMs <= 400 && !found; realMs += 1) {
  const sent = send(state, { mapId, characterId }, realMs).state;
  const ended = advanceMinutes(sent, BALANCE.judgingCapMinutes).state;
  const run = ended.run;
  process.stderr.write(
    `realMs ${realMs} seed ${run.seed} minute ${run.minute} completion ${run.completion ? "yes" : "no"} death ${run.death ? run.death.cause : "no"}\n`,
  );
  if (run.completion) found = { ended, seed: run.seed };
}
if (!found) throw new Error("no solved run in 400 sends");

const engine = runOnce({ ...inputs, mapId, program: REFERENCE_PROGRAMS[programId], seed: found.seed });
process.stderr.write(`engine on the same seed: ${engine.outcome} at minute ${engine.minute}\n`);

const settled = settleCompletion(found.ended, Date.now()).state;
process.stderr.write(
  `settlement: ${JSON.stringify(settled.run.completionSettlement)} solvedMaps: ${JSON.stringify(settled.solvedMaps)}\n`,
);
const saved = savedGame(withSaveTime(settled, Date.now()));
const loaded = loadSavedGame(saved);
process.stderr.write(`loadSavedGame: ${loaded.kind ?? "state"}\n`);
process.stdout.write(`${JSON.stringify(saved)}\n`);
