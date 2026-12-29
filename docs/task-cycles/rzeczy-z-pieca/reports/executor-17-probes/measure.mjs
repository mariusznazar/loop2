// Final measurement: node measure.mjs <part>. Every cell is one `balance sweep` of the instrument.
import { execFileSync } from "node:child_process";
import { writeFileSync, appendFileSync, readFileSync, mkdirSync } from "node:fs";
import * as R from "../../tests/sim/reference-programs.mjs";
import { tinder } from "./tinder.mjs";
import { firstMap } from "./progs.mjs";
import { PRACTICE, LONG, FIRST } from "./lib.mjs";
import { skillsFor } from "../../balance/character.mjs";
const D = ".runs/executor-17/m"; mkdirSync(D, { recursive: true });
const part = process.argv[2], OUT = `.runs/executor-17/result-${part}.txt`;
writeFileSync(OUT, "");
const pairs = (o) => Object.entries(o).map(([k, v]) => `${k}=${v}`).join(",");
const ranksOf = (names) => Object.assign({ sharpening: 1 }, ...Object.values(skillsFor(R.slopeLongSwords, PRACTICE, names, "craftsman")).map((s) => s.ranks));
const without = (p) => ({ ...p, groups: p.groups.map((g) => ({ ...g, rules: g.rules.filter((r) => r.action.kind !== "sharpen") })) });
const splitting = (p, last) => { const q = structuredClone(p); const g = q.groups.find((g) => g.name === "Ruda"); const at = g.rules.findIndex((r) => r.action.kind === "chip");
  g.rules.splice(at, 0, { id: q.nextRuleId++, condition: last ? { connective: "all", parts: [R.itemAtLeast("sword", 1), R.itemAtLeast("ore", 4)] } : R.hereBelow("ore", 3), action: { kind: "split", resource: "ore" } }); return q; };
const uses = (tool, n) => { const f = `${D}/${tool}${n}.json`; writeFileSync(f, JSON.stringify({ ITEMS: { [tool]: { tool: { uses: n } } } })); return f; };
function cell(name, program, tool, { seeds = "1-500", ranks = {}, names = LONG, overlay } = {}) {
  const file = `${D}/${name.replaceAll(/[^a-zA-Z0-9]+/g, "-")}.json`;
  writeFileSync(file, JSON.stringify(program));
  const chest = pairs(Object.fromEntries(program.tripPlan.take.map(({ item, count }) => [item, count])));
  const args = ["balance/cli.mjs", "sweep", "--map", "slopeLong", "--program", file, "--seeds", seeds, "--chest", chest, "--practice", pairs(PRACTICE), "--ranks", pairs({ ...ranksOf(names), ...ranks }),
    "--gear", `mainHand=${tool},back=hideCarrier,torso=leatherTunic,head=fiberCap,legs=fiberLeggings`, ...(overlay ? ["--overlay", overlay] : [])];
  const s = JSON.parse(execFileSync("node", args, { encoding: "utf8" })).summary;
  appendFileSync(OUT, `${name} | ${seeds} | ${s.solved}/${s.runs} | ${s.solvedShare} % | ${s.solveMinute?.median ?? "-"} | ${Object.entries(s.deaths).map(([k, v]) => `${k} ${v.n}`).join(", ")} | cap ${s.capped}\n`);
  if (cell.n === undefined) { cell.n = 1; appendFileSync(OUT, `  command: node ${args.join(" ")}\n`); }
}
const TOOLS = [ ["pickaxe", R.slopeLongSwords, 30], ["ironPickaxe", R.slopeLongIronSwords, 50] ];
const st2 = [ ["flint", 1], ["rope", 6], ["club", 1], ["stone", 2], ["stick", 6], ["berry", 4] ];
for (const [tool, own, base] of TOOLS) {
  const nw = (P) => tinder({ tool, mode: "new", forge: 2, ...P });
  if (part === "base") {
    cell(`${tool} sharpen`, own, tool);
    cell(`${tool} no sharpening`, without(own), tool);
    cell(`${tool} new, 4 ropes 2 stones`, nw({ take: st2 }), tool);
    cell(`${tool} new, 4 ropes 6 berries`, nw({ extraRopes: 4, food: 6 }), tool);
    cell(`${tool} first map 2 swords 1 rope`, firstMap(2, 1, tool), tool, { names: FIRST });
    cell(`${tool} first map 2 swords 2 ropes`, firstMap(2, 2, tool), tool, { names: FIRST });
  }
  if (part === "split") {
    const ranks = { splitting: 1 };
    cell(`${tool} split sharpen`, splitting(own, true), tool, { ranks });
    cell(`${tool} split no sharpening`, splitting(without(own), false), tool, { ranks });
    cell(`${tool} split new, 4 ropes 2 stones`, nw({ take: st2, split: "chipFirst" }), tool, { ranks });
    cell(`${tool} split new, 4 ropes 6 berries`, nw({ extraRopes: 4, food: 6, split: "chipFirst" }), tool, { ranks });
    cell(`${tool} split new, 3 ropes 7 berries`, nw({ extraRopes: 3, food: 7, split: "chipFirst" }), tool, { ranks });
  }
  if (part === "branch") {
    const B = { sureBlow: { sureBlow: 3 }, quickBlow: { quickBlow: 2 }, lightHand: { lightHand: 2 }, richVein: { richVein: 1 } };
    for (const [b, ranks] of Object.entries(B)) for (const [n, p] of [ ["sharpen", own], ["no sharpening", without(own)] ]) cell(`${tool} ${b} ${n}`, p, tool, { ranks, seeds: "1-200" });
    const sturdy = { overlay: uses(tool, base + 15), seeds: "1-200", ranks: { richVein: 1 } };
    cell(`${tool} richVein sturdyTools sharpen`, own, tool, sturdy); cell(`${tool} richVein sturdyTools no sharpening`, without(own), tool, sturdy);
    if (tool === "ironPickaxe") { const t = { overlay: uses(tool, 60), seeds: "1-200" }; cell(`${tool} tempering sharpen`, own, tool, t); cell(`${tool} tempering no sharpening`, without(own), tool, t); }
  }
}
appendFileSync(OUT, "done\n");
