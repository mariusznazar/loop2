// Slice 15: the two tables of To do, point 7, on the game's own resolveCombat.
// usage: node fights.mjs <1|2> <out.json> [--small]
import { writeFileSync } from "node:fs";
import { Worker, isMainThread, parentPort } from "node:worker_threads";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { newGear, newGearPieces, newBackpack } from "../../dist/browser/sim/character.js";

const THREADS = 4;
const always = { kind: "always" };
const conds = (kind, values) => values.map((value) => ({ kind, value }));
const range = (from, to, step) => {
  const out = [];
  for (let v = from; v <= to; v += step) out.push(v);
  return out;
};
const CREATURE_IDS = ["wolf", "fox", "bear"];
const NEW = { ember: 1, frost: 2 };

// ---- rule sets ----
const rulesOf = (conditions, actions) =>
  actions.flatMap((action) => conditions.map((condition) => ({ condition, action })));

function sets(job, small) {
  if (job.table === 1) {
    const actions = ["spark", "gale", "ember", "frost"].map((kind) => ({ kind }));
    const short = [
      always,
      ...conds("natureEnergyBelow", small ? [31, 71] : range(6, 96, 5)),
      ...conds("opponentHealthBelow", small ? [25] : [7, 13, 19, 25, 31, 37, 49, 61]),
      ...conds("healthBelow", small ? [66] : [94, 87, 80, 73, 66, 59, 52]),
    ];
    const long = [always, ...conds("natureEnergyBelow", small ? [31, 71] : range(11, 91, 10))];
    return [
      { rules: rulesOf(short, actions), lengths: [1, 2, 3] },
      { rules: rulesOf(long, actions), lengths: [4] },
    ];
  }
  const actions = [
    { kind: "strike", item: job.weapon },
    { kind: "kick" },
    { kind: "dodge" },
    ...job.spells.map((kind) => ({ kind })),
  ];
  const conditions = [
    always,
    ...conds("opponentHealthBelow", small ? [25] : [7, 13, 25, 37, 61]),
    ...conds("healthBelow", small ? [66] : [87, 66]),
  ];
  return [{ rules: rulesOf(conditions, actions), lengths: [1, 2, 3] }];
}

// ---- character states ----
const GALE = { gustSpell: { practice: 30, ranks: { galeOpening: 1 } } };
const S1 = {
  ...GALE,
  sparkSpell: { practice: 220, ranks: { strongerSpark: 3 } },
  emberSpell: { practice: 90, ranks: { strongerEmber: 2, longerEmber: 1 } },
  frostSpell: { practice: 90, ranks: { cheaperFrost: 2, longerFrost: 1 } },
};
const BRANCH_SETS = {
  none: [],
  parry: ["parry"],
  sweep: ["legSweep"],
  counter: ["counter"],
  all: ["parry", "legSweep", "counter"],
};
const TREE = {
  parry: ["oneHandedCombat", 550],
  legSweep: ["kicking", 105],
  counter: ["dodging", 65],
};

function baseRun(job) {
  let skills = job.state === "S0" ? GALE : S1;
  const options = {};
  if (job.table === 2) {
    skills = job.spells.length === 0 ? {} : { ...S1 };
    for (const branch of BRANCH_SETS[job.branches]) {
      const [tree, practice] = TREE[branch];
      skills = { ...skills, [tree]: { practice, ranks: { [branch]: 2 } } };
    }
    const gear = { ...newGear(), mainHand: job.weapon };
    const backpack = newBackpack();
    const gearPieces = newGearPieces();
    if (job.weapon === "stick") backpack.stick = 5;
    else gearPieces.mainHand = { kind: "spear", numbers: { damage: 14, blows: 16 }, wear: 0 };
    Object.assign(options, { gear, backpack, gearPieces });
  }
  const { run } = newMapRun(MAPS.forest, 1, program([]), { mapId: "forest", characterId: 1 }, { ...options, skills });
  if (run.body.health !== 100) throw new Error("health is not 100");
  return { ...run, natureEnergy: 100 };
}

function program(rules) {
  return {
    groups: [{ id: 1, name: "Program", condition: always, rules }],
    tripPlan: { take: [], bring: [] },
    nextGroupId: 2,
    nextRuleId: rules.length + 1,
  };
}

/** Negative where `a` is the better program: less health lost, then less energy, then found first. */
const order = (a, b) => a.lost - b.lost || a.spent - b.spent || a.order - b.order;
const better = (a, b) => (!a ? b : !b ? a : order(a, b) < 0 ? a : b);

let last = { key: "", run: null };
function cached(job) {
  const key = JSON.stringify(job);
  if (key !== last.key) last = { key, run: baseRun(job) };
  return last.run;
}

// ---- one chunk: every program of one length whose first rule is `first` ----
function chunk({ job, small, setIndex, length, first, offset }) {
  const { rules } = sets(job, small)[setIndex];
  const run = cached(job);
  const n = rules.length;
  const slots = Array.from({ length }, (_, i) => ({ id: i + 1, condition: null, action: null }));
  const held = program(slots);
  const digits = new Array(length).fill(0);
  digits[0] = first;
  // bests[mask]: the best program using exactly the new spells of `mask`
  const bests = [null, null, null, null];
  const total = n ** (length - 1);
  for (let i = 0; i < total; i++) {
    let rest = i;
    for (let d = length - 1; d > 0; d--) {
      digits[d] = rest % n;
      rest = Math.floor(rest / n);
    }
    let mask = 0;
    for (let d = 0; d < length; d++) {
      const r = rules[digits[d]];
      slots[d].condition = r.condition;
      slots[d].action = r.action;
      mask |= NEW[r.action.kind] ?? 0;
    }
    const result = resolveCombat(run, job.creature, held);
    if (result.outcome !== "creatureDefeated") continue;
    const lost = 100 - result.characterHealth;
    const spent = 100 - result.natureEnergy;
    const best = bests[mask];
    if (best && (best.lost < lost || (best.lost === lost && best.spent <= spent))) continue;
    const casts = {};
    for (const turn of result.exchanges) {
      const kind = turn.characterAction?.action.kind;
      if (kind) casts[kind] = (casts[kind] ?? 0) + 1;
    }
    bests[mask] = {
      lost,
      spent,
      order: offset + i,
      turns: result.exchanges.length,
      casts,
      program: digits.map((x) => rules[x]),
    };
  }
  return { bests, count: total };
}

const LABEL = { spark: "Iskra", gale: "Zawierucha", ember: "Żar", frost: "Szron", strike: "Uderz", kick: "Kopnij", dodge: "Odskocz" };
const WHEN = { natureEnergyBelow: "Energia natury poniżej", opponentHealthBelow: "Przeciwnik ma poniżej", healthBelow: "Zdrowie poniżej" };
const text = (rules) =>
  rules
    .map((r) => `${r.condition.kind === "always" ? "Zawsze" : `${WHEN[r.condition.kind]} ${r.condition.value}`} → ${LABEL[r.action.kind]}`)
    .join("; ");

function jobs(table) {
  const out = [];
  for (const creature of CREATURE_IDS) {
    if (table === 1) for (const state of ["S0", "S1"]) out.push({ table, creature, state });
    else
      for (const weapon of ["stick", "spear"])
        for (const spells of [[], ["spark", "gale"], ["spark", "gale", "ember", "frost"]])
          for (const branches of Object.keys(BRANCH_SETS)) out.push({ table, creature, weapon, spells, branches });
  }
  return out;
}

if (!isMainThread) {
  parentPort.on("message", (task) => parentPort.postMessage(chunk(task)));
} else {
  const table = Number(process.argv[2]);
  const out = process.argv[3];
  const small = process.argv.includes("--small");
  const workers = Array.from({ length: THREADS }, () => new Worker(new URL(import.meta.url)));
  const idle = [...workers];
  const queue = [];
  const next = () => {
    while (idle.length && queue.length) queue.shift()(idle.pop());
  };
  const run = (task) =>
    new Promise((resolve, reject) => {
      queue.push((w) => {
        const done = (m) => {
          w.off("error", reject);
          idle.push(w);
          next();
          resolve(m);
        };
        w.once("message", done);
        w.once("error", reject);
        w.postMessage(task);
      });
      next();
    });
  const started = Date.now();
  const rows = [];
  const only = process.argv.find((a) => a.startsWith("--creature="))?.split("=")[1];
  for (const job of jobs(table).filter((j) => !only || j.creature === only)) {
    const tasks = [];
    let offset = 0;
    sets(job, small).forEach(({ rules, lengths }, setIndex) => {
      for (const length of lengths)
        for (let first = 0; first < rules.length; first++) {
          tasks.push({ job, small, setIndex, length, first, offset });
          offset += rules.length ** (length - 1);
        }
    });
    const parts = await Promise.all(tasks.map(run));
    const exact = [0, 1, 2, 3].map((m) => parts.reduce((a, p) => better(a, p.bests[m]), null));
    const union = (...masks) => {
      const b = masks.reduce((a, m) => better(a, exact[m]), null);
      return b && { ...b, program: text(b.program) };
    };
    const count = parts.reduce((s, p) => s + p.count, 0);
    const row = {
      ...job,
      count,
      sets:
        table === 1
          ? { neither: union(0), noEmber: union(0, 2), noFrost: union(0, 1), all: union(0, 1, 2, 3) }
          : { all: union(0, 1, 2, 3) },
    };
    rows.push(row);
    console.log(
      [
        job.creature,
        job.state ?? `${job.weapon} ${job.spells.length} ${job.branches}`,
        count,
        Object.entries(row.sets).map(([k, b]) => `${k}=${b ? `${b.lost}/${b.spent}` : "-"}`).join(" "),
        `${Math.round((Date.now() - started) / 1000)}s`,
      ].join(" | "),
    );
  }
  writeFileSync(out, JSON.stringify(rows, null, 1));
  await Promise.all(workers.map((w) => w.terminate()));
}
