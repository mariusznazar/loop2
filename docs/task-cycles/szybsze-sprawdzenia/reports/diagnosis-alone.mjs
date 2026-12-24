import { readFileSync } from "node:fs";
import { bestShareOf } from "../../../../balance/best-share.mjs";
const rows = {}; for (const l of readFileSync(".runs/task-cycles/szybsze-sprawdzenia/reports/diagnosis-costs.jsonl", "utf8").trim().split("\n").map((x) => JSON.parse(x))) if (l.kind === "opener") (rows[l.mapId] ??= []).push(l);
for (const threads of [4, 19]) { let idleAll = 0, workAll = 0, worst = 0;
  for (const programs of Object.values(rows)) {
    let clock = 0, work = 0, over = false; const queue = [], busy = new Set();
    bestShareOf({ programIds: programs.map((_, i) => i), seeds: Array.from({ length: 500 }, (_, i) => i), atOnce: threads,
      countSolved: (i, seeds) => new Promise((r) => queue.push({ ms: seeds.reduce((s, x) => s + programs[i].ms[x % 20], 0), r: () => r(seeds.reduce((s, x) => s + Number(programs[i].solved[x % 20]), 0)) })) }).then(() => { over = true; });
    for (;;) { await new Promise((r) => setImmediate(r)); while (busy.size < threads && queue.length) { const c = queue.shift(); c.end = clock + c.ms; work += c.ms; busy.add(c); } if (!busy.size) { if (over) break; continue; } const c = [...busy].sort((a, b) => a.end - b.end)[0]; clock = c.end; busy.delete(c); c.r(); }
    const idle = clock * threads - work; idleAll += idle; workAll += work; worst = Math.max(worst, idle);
  }
  console.log(`${threads} threads, each comparison alone: work ${Math.round(workAll / 1000)} s, idle ${Math.round(idleAll / 1000)} thread-s over ${Object.keys(rows).length} comparisons, most in one ${Math.round(worst / 1000)}`);
}
