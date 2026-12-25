import path from "node:path";
import { pathToFileURL } from "node:url";
const root = path.resolve(process.argv[2]);
const load = (file) => import(pathToFileURL(path.join(root, file)).href);
const { runCommand } = await load("balance/cli.mjs");
const { measureRow } = await load("balance/check-map.mjs");
const { REFERENCE_PROGRAMS } = await load("tests/sim/reference-programs.mjs");
const out = [];
for (const [map, program] of [["forest", "forestBest"], ["forestDeep", "forestBest"], ["forestEdge", "forestBest"]]) {
  const options = { map, program, seeds: [1, 2, 3, 4, 5], chest: { stick: 8, berry: 8 }, practice: { eating: 20 } };
  for (const command of ["sweep", "loop"]) out.push((await runCommand(command, options)).printed);
  out.push((await runCommand("trace", { ...options, seeds: [2] })).printed);
  out.push(JSON.stringify(measureRow({ mapId: map, programLabel: "P", program: REFERENCE_PROGRAMS[program], sweepSeeds: [1, 2, 3], loopSeeds: [1] })));
}
out.push((await runCommand("campaign", { player: "edge-daily-best", seeds: [1] })).printed);
process.stdout.write(out.join("\n"));
