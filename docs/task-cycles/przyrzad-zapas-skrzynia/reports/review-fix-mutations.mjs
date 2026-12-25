// Breaks balance/stock.mjs one way at a time and runs the tests of the stock against each break.
// Run from the root of a worktree of the head with its game built and its packages installed:
//   node <this file> <root of that worktree> [<name of one break>]
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = process.argv[2];
if (!root) throw new Error("give the root of the worktree");
const file = path.join(root, "balance/stock.mjs");
const source = readFileSync(file, "utf8");

const MUTANTS = {
  "need counted before the program takes its things": [
    [
      "if (need !== undefined) sent = bringingLacked(sent, need);",
      "if (need !== undefined) { const c = sent.team.chest; sent = bringingLacked({ ...sent, team: { ...sent.team, chest: { ...c, pieces: held } } }, need); sent = { ...sent, team: { ...sent.team, chest: c } }; }",
    ],
  ],
  "fed need without the supplier's Zabierz": [
    [
      "needOf(take, feed.target, feed.program.tripPlan.take)",
      "needOf(take, feed.target)",
    ],
  ],
  "fed need without the fill target": [
    [
      "needOf(take, feed.target, feed.program.tripPlan.take)",
      "needOf(take, feed.program.tripPlan.take)",
    ],
  ],
  "second attempt need without the program's Zabierz": [
    ["needOf(take, taken)", "needOf(take)"],
  ],
  "no second attempt": [ ["chestRoom({ pieces: first[order][at].chest }) === 0", "false"] ],
  "second attempt without the full chest": [
    ["chestRoom({ pieces: first[order][at].chest }) === 0", "true"],
  ],
  "second attempt though a first one completes": [
    ["!firstBest[at].complete &&", "true &&"],
  ],
  "fed attempts though a second attempt completes": [
    ["const tries = fedTries(open, nearest, candidates);", "const tries = fedTries(open, nearest.map((n) => ({ ...n, complete: false })), candidates);"],
  ],
  "fed attempts chosen by the first attempts alone": [
    ["  const again = candidates.flatMap(", "  globalThis.firstBest = firstBest;\n  const again = candidates.flatMap("],
    ["const tries = fedTries(open, nearest, candidates)", "const tries = fedTries(open, globalThis.firstBest, candidates)"],
  ],
  "candidate's runs of a fed attempt bring all": [
    [
      "ready: ready(source),\n      need,",
      "ready: ready(source),\n      need: source === candidate ? undefined : need,",
    ],
  ],
  "supplier's runs bring all": [
    [
      "ready: ready(source),\n      need,",
      "ready: ready(source),\n      need: source === candidate ? need : undefined,",
    ],
  ],
  "closing fill leaves out own items": [
    ["!ownItems.includes(entry) || lays(feed.mapId, entry.item)", "!ownItems.includes(entry)"],
  ],
  "closing fill of every item": [
    ["!ownItems.includes(entry) || lays(feed.mapId, entry.item)", "true"],
  ],
  "first attempt brings only what the chest lacks": [
    ["if (!lackedOnly) return lineOfRuns(takes, options);", ""],
  ],
};

try {
  for (const [name, changes] of Object.entries(MUTANTS)) {
    if (process.argv[3] && name !== process.argv[3]) continue;
    let text = source;
    for (const [from, to] of changes) {
      if (!text.includes(from)) throw new Error(`no place for: ${name}`);
      text = text.replace(from, () => to);
    }
    writeFileSync(file, text);
    const run = spawnSync(
      process.execPath,
      [
        "--test",
        "--test-concurrency=2",
        "tests/balance/progression-feed.test.mjs",
      ],
      { cwd: root, encoding: "utf8" },
    );
    const failed = [...new Set([...run.stdout.matchAll(/^✖ (.*) \([\d.]+ms\)$/gm)].map((m) => m[1]))];
    console.log(`${failed.length === 0 ? "SURVIVES" : "killed  "} ${name} (exit ${run.status})`);
    for (const each of failed) console.log(`    ${each.slice(0, 150)}`);
  }
} finally {
  writeFileSync(file, source);
}
