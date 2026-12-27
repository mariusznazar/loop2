// Hand-made faults in the built loop.js of the working copy, each run against tests/sim/catch-up.test.mjs.
import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
const file = "head/dist/browser/sim/loop.js";
const source = readFileSync(file, "utf8");
const faults = [
  ["tie to the later on the list", "candidate.minute < (next?.minute ?? Infinity)", "candidate.minute <= (next?.minute ?? Infinity) && candidate.minute !== Infinity"],
  ["list order, not time", "candidate.minute < (next?.minute ?? Infinity)", "!next && candidate.minute < Infinity"],
  ["the stop's line counts the whole span", "(stop?.minute ?? span.minutes)", "span.minutes"],
  ["own change taken from all ends", "passed.ends.filter((end) => end.characterId === id)", "passed.ends"],
  ["covered never marked", 'own.some((end) => end.kind === "covered")', "false"],
  ["covered marked at any end", 'own.some((end) => end.kind === "covered")', "own.length > 0"],
  ["open game marks a stop as away", "stoppedLine(line, generation, false)", "stoppedLine(line, generation, true)"],
  ["events dropped", "events.push(...taken.events);", ""],
  ["moment one minute late", "fromMs + minute * MS_PER_LOOP_MINUTE", "fromMs + (minute + 1) * MS_PER_LOOP_MINUTE"],
  ["covered death writes a stop in the open game", 'if (kind !== "stopped")', 'if (kind !== "stopped" && kind !== "covered")'],
];
for (const [name, from, to] of faults) {
  if (source.split(from).length !== 2) { console.log("NOT APPLIED", name, source.split(from).length - 1); continue; }
  writeFileSync(file, source.replace(from, to));
  const run = spawnSync("node", ["--test", "tests/sim/catch-up.test.mjs"], { cwd: "head", encoding: "utf8", timeout: 60000 });
  console.log(run.status === 0 ? "SURVIVED" : "caught", "|", name, "|", (run.stdout.match(/^ℹ fail \d+/m) ?? ["no summary"])[0].slice(2));
}
writeFileSync(file, source);
