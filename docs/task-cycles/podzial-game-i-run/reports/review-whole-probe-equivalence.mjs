// Probe: the same sequence of game commands on the build of the base and the build of the head
// gives the same results, compared as JSON at every step (the order of keys included).
// Usage: node probe-equivalence.mjs <base-root> <head-root> <reference-programs.mjs>
import { pathToFileURL } from "node:url";
import { writeFileSync } from "node:fs";

const [baseRoot, headRoot, refPath, outPath] = process.argv.slice(2);
const load = async (root, file) =>
  import(pathToFileURL(`${root}/dist/browser/sim/${file}`).href);

const base = await load(baseRoot, "game.js");
const head = await load(headRoot, "game.js");
const { MAPS } = await load(headRoot, "data/maps.js");
const { ACTIONS } = await load(headRoot, "data/actions.js");
const { CONDITIONS } = await load(headRoot, "data/conditions.js");
const { ITEMS } = await load(headRoot, "data/items.js");
const { CREATURES } = await load(headRoot, "data/creatures.js");
const { CAMPFIRE } = await load(headRoot, "data/campfire.js");
const { SKILLS } = await load(headRoot, "data/skills.js");
const refs = await import(pathToFileURL(refPath).href);

const programs = Object.entries(refs).filter(
  ([, value]) => value && typeof value === "object" && Array.isArray(value.groups),
);
const full = {
  trees: Object.keys(SKILLS),
  actions: Object.keys(ACTIONS),
  conditions: Object.keys(CONDITIONS),
  items: [...Object.keys(ITEMS), CAMPFIRE.id],
  creatures: Object.keys(CREATURES),
};
const STEPS = [1, 7, 60, 13, 240, 3];
const T0 = 1_000_000_000;

function attempt(fn) {
  try {
    return { ok: fn() };
  } catch (error) {
    return { error: `${error?.name}: ${error?.message}` };
  }
}

/** Runs one scenario on one build; gives the JSON of every step. */
function scenario(game, { mapId, realMs, program, understanding, solvedAll, cap }) {
  const trace = [];
  let state = game.newGame(0);
  if (understanding) state = { ...state, understanding };
  if (solvedAll) state = { ...state, solvedMaps: Object.keys(MAPS) };
  state = game.createCharacter(state, "Probe").state;
  if (program) {
    const set = attempt(() => game.setProgram(state, program));
    if (set.error) return [set.error];
    state = set.ok.state;
  }
  const sent = attempt(() => game.send(state, { mapId, characterId: 1 }, realMs));
  if (sent.error) return [sent.error];
  state = sent.ok.state;
  trace.push(JSON.stringify(sent.ok));
  let passed = 0;
  let i = 0;
  while (passed < cap) {
    const step = STEPS[i++ % STEPS.length];
    const result = game.advanceMinutes(state, step);
    trace.push(JSON.stringify(result));
    state = result.state;
    passed += step;
    const run = state.run;
    if (run.death) {
      const settled = game.settleDeath(state, T0 + passed * 1000);
      trace.push(JSON.stringify(settled));
      state = settled.state;
      break;
    }
    if (run.completion) {
      const settled = game.settleCompletion(state, T0 + passed * 1000);
      trace.push(JSON.stringify(settled));
      state = settled.state;
      trace.push(JSON.stringify(game.withSaveTime(state, T0 + passed * 1000)));
      const ended = game.end(state);
      trace.push(JSON.stringify(ended));
      break;
    }
    if (state.paused) {
      const resumed = game.setPaused(state, false);
      trace.push(JSON.stringify(resumed));
      state = resumed.state;
    }
  }
  return trace;
}

const lines = [];
// Steps of the head whose JSON holds each mark: what the probe reached.
const seen = Object.fromEntries(
  [
    '"kind":"mapRunCompleted"',
    '"kind":"discovered"',
    '"kind":"characterDied"',
    '"resurrectionRenewed"',
    '"resurrectionReady"',
    '"resurrectionUsed"',
    '"kind":"tileRevealed"',
    '"kind":"moved"',
    '"kind":"pieceBroke"',
    '"kind":"attacked"',
    '"kind":"combatEnded"',
    '"action":{"kind":"sense"',
    '"action":{"kind":"craft"',
    '"action":{"kind":"craftCampfire"',
    '"action":{"kind":"lightCampfire"',
    '"action":{"kind":"eat"',
    '"action":{"kind":"tend"',
    '"action":{"kind":"wrap"',
    '"action":{"kind":"gather"',
    '"action":{"kind":"equip"',
    '"action":{"kind":"drop"',
  ].map((key) => [key, 0]),
);
let scenarios = 0;
let differing = 0;
let steps = 0;
let refused = 0;
const mapIds = Object.keys(MAPS);
const plans = [];
for (const mapId of mapIds) {
  for (let seed = 1; seed <= 6; seed += 1) {
    plans.push({ mapId, realMs: seed * 7919, program: null, understanding: null, solvedAll: true, cap: 3000 });
    for (const [name, program] of programs)
      plans.push({ mapId, realMs: seed * 104729, program, understanding: full, solvedAll: true, cap: 2000, name });
  }
}
// The first map with nothing solved, so the first completion and its settlement are reached.
for (let seed = 1; seed <= 20; seed += 1)
  for (const [name, program] of programs)
    plans.push({ mapId: mapIds[0], realMs: seed * 15485863, program, understanding: full, solvedAll: false, cap: 2000, name });
for (let seed = 1; seed <= 20; seed += 1)
  plans.push({ mapId: mapIds[0], realMs: seed * 31337, program: null, understanding: null, solvedAll: false, cap: 3000 });

for (const plan of plans) {
  scenarios += 1;
  const a = scenario(base, plan);
  const b = scenario(head, plan);
  if (a.length === 1 && b.length === 1 && a[0] === b[0] && !a[0].startsWith("{")) refused += 1;
  steps += a.length;
  for (const line of b)
    for (const key of Object.keys(seen))
      if (line.includes(key)) seen[key] += 1;
  const n = Math.max(a.length, b.length);
  for (let k = 0; k < n; k += 1) {
    if (a[k] !== b[k]) {
      differing += 1;
      lines.push(`DIFF map=${plan.mapId} realMs=${plan.realMs} program=${plan.name ?? "default"} step=${k}`);
      lines.push(`  base: ${String(a[k]).slice(0, 400)}`);
      lines.push(`  head: ${String(b[k]).slice(0, 400)}`);
      break;
    }
  }
}
for (const [key, count] of Object.entries(seen)) lines.push(`seen ${count} ${key}`);
lines.push(`scenarios ${scenarios} refused-alike ${refused} steps ${steps} differing ${differing}`);
writeFileSync(outPath, lines.join("\n") + "\n", "utf8");
console.log(`scenarios ${scenarios} refused-alike ${refused} steps ${steps} differing ${differing}`);
