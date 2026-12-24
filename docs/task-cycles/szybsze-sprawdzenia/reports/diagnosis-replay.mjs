// Replays recorded work on virtual threads with the order of `startPool` and the real `bestShareOf`.
// Usage: node replay.mjs <costs.jsonl> <seeds> <maps or 0 for all> , from the root of the tree.
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
const { bestShareOf } = await import(pathToFileURL(`${process.cwd()}/${process.env.BEST ?? "balance/best-share.mjs"}`));
const { MAPS } = await import(pathToFileURL(`${process.cwd()}/dist/browser/sim/data/maps.js`));
const [file, seedText, only] = process.argv.slice(2);
const N = Number(seedText);
const lines = readFileSync(file, "utf8").trim().split("\n").map((l) => JSON.parse(l));
const programs = new Map(), stock = new Map();
for (const l of lines) {
  if (l.kind === "stock") stock.set(l.mapId, l.batches);
  if (l.kind === "map" || l.kind === "opener") {
    const key = `${l.kind} ${l.mapId}`;
    if (!programs.has(key)) programs.set(key, []);
    programs.get(key).push(l);
  }
}
let maps = Object.keys(MAPS).filter((m) => (programs.get(`map ${m}`)?.length ?? 0) === Math.max(...[...programs.values()].map((p) => p.length)));
if (Number(only)) maps = maps.slice(0, Number(only));
const range = Array.from({ length: N }, (_, i) => i);
const cost = (p, seeds) => seeds.reduce((s, i) => s + p.ms[i % p.ms.length], 0);
const good = (p, seeds) => seeds.reduce((s, i) => s + Number(p.solved[i % p.solved.length]), 0);
/** Speed of all threads together with n busy; `flat` is one thread's work each. */
const speeds = { flat: (n) => n, shared: (n) => (n <= 1 ? n : n <= 8 ? 1 + ((n - 1) * 2.4) / 7 : 3.4) };
async function replay({ threads, cut, speed }) {
  const queues = [[], [], []];
  const busy = new Set();
  let clock = 0, work = 0, chainEnd = 0, idle = 0;
  const busyAt = { chain: 0, tail: 0 };
  let chain = true;
  const run = (ms, rank) => new Promise((resolve) => queues[rank].push({ left: ms, resolve, rank }));
  const chunks = (p, seeds, rank) => { const all = []; for (let f = 0; f < seeds.length; f += 25) all.push(run(cost(p, seeds.slice(f, f + 25)), rank)); return Promise.all(all); };
  const done = new Map();
  const tails = [];
  const work_ = (async () => {
    for (const m of maps) {
      const opener = MAPS[m].opensAfter;
      if (opener !== undefined && programs.has(`opener ${m}`))
        tails.push(done.get(opener).then(async () => {
          const rows = programs.get(`opener ${m}`);
          if (!cut) return Promise.all(rows.map((p) => chunks(p, range, 2)));
          await bestShareOf({ programIds: rows.map((_, i) => i), seeds: range, atOnce: threads,
            countSolved: async (i, seeds) => { await chunks(rows[i], seeds, 2); return good(rows[i], seeds); } });
        }));
      let end; done.set(m, new Promise((r) => { end = r; }));
      const me = (async () => {
        for (const batch of stock.get(m) ?? []) await Promise.all(batch.map((b) => run(b.ms, 0)));
        await Promise.all(programs.get(`map ${m}`).map((p) => chunks(p, range, 1)));
      })();
      await me; end();
    }
    chainEnd = clock; chain = false;
    await Promise.all(tails);
  })();
  let over = false; work_.then(() => { over = true; });
  for (;;) {
    await new Promise((r) => setImmediate(r));
    while (busy.size < threads) { const q = queues.find((x) => x.length); if (!q) break; const c = q.shift(); work += c.left; busy.add(c); }
    if (busy.size === 0) { if (over) break; continue; }
    const each = speed(busy.size) / busy.size;
    const dt = Math.min(...[...busy].map((c) => c.left)) / each;
    clock += dt; busyAt[chain ? "chain" : "tail"] += dt * busy.size; idle += dt * (threads - busy.size);
    for (const c of [...busy]) { c.left -= dt * each; if (c.left < 1e-6) { busy.delete(c); c.resolve(); } }
  }
  const s = (ms) => Math.round(ms / 1000);
  return `wall ${s(clock)} s, maps end at ${s(chainEnd)}, work ${s(work)} s, idle ${s(idle)} thread-s`;
}
console.log(`${maps.length} maps, ${N} seeds`);
for (const [name, speed] of Object.entries(speeds)) for (const threads of [1, 2, 4, 19]) for (const cut of [false, true])
  console.log(name, String(threads).padStart(2), cut ? "head" : "base", await replay({ threads, cut, speed }));
