// The proof by `sweep` of a rebuild of the simulation (.claude/skills/loop2-balance/SKILL.md, section
// "A rebuild of the simulation"): sweeps every reference program of one checkout on the seeds 1-500.
//
//   node sweep-all.mjs <checkout> <output directory> [jobs, 1-4, default 4]
//
// It builds the checkout once, derives each program's flags from that checkout's reference programs and
// data, writes `<id>.json` per program and `_flags.txt` with the flags of all of them, and skips the
// files already there. A directory holds the results of one state of a checkout only. Compare two
// directories with `cmp`, file by file.

import { execFileSync, spawn } from "node:child_process";
import { createHash } from "node:crypto";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  renameSync,
  writeFileSync,
} from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const [checkoutArg, outArg, jobsArg = "4"] = process.argv.slice(2);
if (!checkoutArg || !outArg)
  throw new Error("usage: node sweep-all.mjs <checkout> <outdir> [jobs]");
const checkout = path.resolve(checkoutArg);
const out = path.resolve(outArg);
const jobs = Math.min(4, Math.max(1, Number(jobsArg) || 4));
const SEEDS = "1-500";

const git = (...args) =>
  execFileSync("git", ["-C", checkout, ...args], {
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
  });
const changes = git("diff", "HEAD", "--", "src", "tests/sim", "balance", "scripts");
const state = `${git("rev-parse", "HEAD").trim()} ${createHash("sha256").update(changes).digest("hex").slice(0, 12)}\n`;
mkdirSync(out, { recursive: true });
const stateFile = path.join(out, "_state.txt");
if (existsSync(stateFile) && readFileSync(stateFile, "utf8") !== state)
  throw new Error(`${out} holds results of another state of a checkout`);
writeFileSync(stateFile, state);

execFileSync(process.execPath, ["scripts/build.mjs"], {
  cwd: checkout,
  stdio: "inherit",
});

const load = (file) => import(pathToFileURL(path.join(checkout, file)).href);
const {
  REFERENCE_PROGRAMS,
  REFERENCE_PROGRAM_MAPS,
  REFERENCE_PROGRAM_ARCHETYPES,
  REFERENCE_PROGRAM_NEEDS,
} = await load("tests/sim/reference-programs.mjs");
const { BRANCHES } = await load("dist/browser/sim/data/skills.js");
const { MAPS } = await load("dist/browser/sim/data/maps.js");
const { slotsOf } = await load("balance/character.mjs");

function flagsOf(id) {
  const program = REFERENCE_PROGRAMS[id];
  const map = REFERENCE_PROGRAM_MAPS[id];
  const needs = REFERENCE_PROGRAM_NEEDS[id] ?? {};
  const flags = [];

  // A craftsman's program on a map that another archetype measures.
  const measuredBy = MAPS[map].measuredBy ?? "elementalMage";
  if (
    REFERENCE_PROGRAM_ARCHETYPES[id] === "craftsman" &&
    measuredBy !== "craftsman"
  ) {
    const overlay = `.runs/craftsman-${map}.json`;
    mkdirSync(path.join(checkout, ".runs"), { recursive: true });
    writeFileSync(
      path.join(checkout, overlay),
      `${JSON.stringify({ MAPS: { [map]: { measuredBy: "craftsman" } } })}\n`,
    );
    flags.push("--overlay", overlay);
  }
  flags.push("--map", map, "--program", id, "--seeds", SEEDS);

  const used = new Set(
    program.groups.flatMap((group) => group.rules.map((r) => r.action.kind)),
  );
  const branches = new Set(needs.branches ?? []);
  for (const [branch, row] of Object.entries(BRANCHES))
    if (row.effect?.kind === "action" && used.has(row.effect.action))
      branches.add(branch);
  if (branches.size > 0)
    flags.push(
      "--ranks",
      [...branches].map((b) => `${b}=${BRANCHES[b].costs.length}`).join(","),
    );

  const gear = new Map();
  for (const item of needs.gear ?? []) {
    const slot = slotsOf(item).find((each) => !gear.has(each));
    if (slot === undefined) throw new Error(`${id}: no slot left for ${item}`);
    gear.set(slot, item);
  }
  if (gear.size > 0)
    flags.push("--gear", [...gear].map((pair) => pair.join("=")).join(","));

  const take = program.tripPlan.take;
  if (take.length > 0)
    flags.push("--chest", take.map((t) => `${t.item}=${t.count}`).join(","));
  return flags;
}

const all = Object.keys(REFERENCE_PROGRAMS).map((id) => [id, flagsOf(id)]);
writeFileSync(
  path.join(out, "_flags.txt"),
  all.map(([id, flags]) => `${id}: ${flags.join(" ")}\n`).join(""),
);

const queue = all.filter(([id]) => !existsSync(path.join(out, `${id}.json`)));
console.log(`${all.length} programs, ${queue.length} to sweep, ${jobs} jobs`);
const failed = [];
const start = Date.now();

function sweep([id, flags]) {
  const target = path.join(out, `${id}.json`);
  const part = `${target}.part`;
  return new Promise((resolve) => {
    const child = spawn(
      process.execPath,
      ["balance/cli.mjs", "sweep", ...flags, "--out", part],
      { cwd: checkout, stdio: ["ignore", "ignore", "pipe"] },
    );
    let errors = "";
    child.stderr.on("data", (chunk) => (errors += chunk));
    child.on("close", (code) => {
      if (code === 0) renameSync(part, target);
      else failed.push(id);
      const seconds = Math.round((Date.now() - start) / 1000);
      console.log(`${id} ${code === 0 ? "ok" : `FAILED ${errors}`} ${seconds}s`);
      resolve();
    });
  });
}

await Promise.all(
  Array.from({ length: jobs }, async () => {
    while (queue.length > 0) await sweep(queue.shift());
  }),
);
console.log(
  `done in ${Math.round((Date.now() - start) / 1000)}s, failed: ${failed.join(",") || "none"}`,
);
process.exitCode = failed.length > 0 ? 1 : 0;
