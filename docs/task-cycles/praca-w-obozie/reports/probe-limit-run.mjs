// Runs the sketch and today's catch-up: node probe-limit-run.mjs <repeats> [part of a case's name].
// PROBE_SIM = the compiled src/browser/sim, PROBE_TESTS = copies of three fixtures of tests/sim beside it.
import os from "node:os";
import { pathToFileURL } from "node:url";
import { isDeepStrictEqual } from "node:util";
import { FORMS, counters, newCamper } from "./probe-limit-sketch.mjs";

const sim = (p) =>
  import(pathToFileURL(`${process.env.PROBE_SIM}/${p}`).href);
const fix = (p) =>
  import(pathToFileURL(`${process.env.PROBE_TESTS}/${p}`).href);
const { createCharacter } = await sim("game.js");
const { catchUp, startLoop } = await sim("loop.js");
const { drawPiece } = await sim("pieces.js");
const { completedByAll, newKnowingGame } = await fix(
  "understanding-fixture.mjs",
);
const R = await fix("reference-programs.mjs");
const { all, always, any, craft, energyBelow, feedFire, fireLeftBelow } = R;
const { flintFire, eatItem, itemAtLeast, itemBelow, lightFire } = R;
const { program, satietyBelow } = R;

const T = 1_760_000_000_000;
const MINUTES = 43_200;
const fireAtLeast = (v) => ({ ...fireLeftBelow(v), opposite: true });
const feedWood = { kind: "feedCampfire", item: "firewood" };

// What every camp program starts with: eating by two rules, then the campfire by three.
const needs = (hungry, light) => [
  {
    name: "Jedzenie",
    rules: [
      [
        all(satietyBelow(hungry), itemAtLeast("driedBerry", 2)),
        eatItem("driedBerry"),
      ],
      [satietyBelow(32), eatItem("berry")],
    ],
  },
  {
    name: "Ogien",
    when: any(fireLeftBelow(180), itemAtLeast("firewood", 30)),
    rules: [
      [fireLeftBelow(1), light],
      [all(fireLeftBelow(120), itemAtLeast("firewood", 2)), feedWood],
      [fireLeftBelow(60), feedFire],
    ],
  },
];
const work = (hungry, light, rules) =>
  program({
    groups: [
      ...needs(hungry, light),
      { name: "Praca", when: fireAtLeast(5), rules },
    ],
  });
// Work whose first rules do not hold or cannot start, so that the pick goes deep into the list.
const MAGE = [
  work(62, lightFire, [
    [all(itemBelow("bandage", 1), itemAtLeast("moss", 30)), craft("bandage")],
    [itemBelow("poultice", 1), craft("poultice")],
    [itemBelow("driedBerry", 20), craft("driedBerry")],
    [always, craft("firewood")],
  ]),
  work(70, lightFire, [
    [all(itemBelow("firewood", 2), itemAtLeast("stick", 6)), craft("firewood")],
    [any(itemAtLeast("berry", 40), energyBelow(5)), craft("driedBerry")],
    [itemBelow("torch", 4), craft("torch")],
  ]),
  work(45, lightFire, [
    [itemAtLeast("herb", 10), craft("poultice")],
    [all(itemAtLeast("moss", 2), itemBelow("bandage", 8)), craft("bandage")],
  ]),
];
const CRAFTSMAN = [
  work(60, flintFire, [
    [all(itemBelow("rope", 2), itemAtLeast("fiber", 3)), craft("rope")],
    [itemBelow("flint", 2), craft("flint")],
    [itemBelow("fiberCap", 2), craft("fiberCap")],
  ]),
  work(50, flintFire, [
    [itemAtLeast("wolfHide", 5), craft("leatherTunic")],
    [itemBelow("rope", 9), craft("rope")],
  ]),
  work(35, flintFire, [
    [
      all(itemAtLeast("stone", 3), itemBelow("stoneKnife", 1)),
      craft("stoneKnife"),
    ],
    [always, craft("firewood")],
  ]),
];
// The most often a program can decide: feeding shortened to one minute, over and over.
const FEEDER = program({
  groups: [
    ...needs(60, lightFire),
    { name: "Praca", rules: a private note of the author },
  ],
});
// Crafts whose ingredients never come: the character stands and looks again.
const stuck = (light) =>
  work(60, light, [
    [itemBelow("driedBerry", 1), craft("driedBerry")],
    [all(itemBelow("torch", 9), itemAtLeast("moss", 1)), craft("whetstone")],
    [always, craft(light === lightFire ? "poultice" : "furTunic")],
  ]);

const FORAGE = program({
  bring: [
    ["berry", 13],
    ["stick", 2],
  ],
  groups: [
    { name: "Jedzenie", rules: a private note of the author },
    { name: "Otul", when: R.temperatureBelow(36.5), rules: a private note of the author },
    {
      name: "Zapasy",
      rules: [
        [always, R.explore],
        [itemBelow("stick", 2), R.gather("stick")],
        [itemBelow("berry", 13), R.gather("berry")],
        [itemBelow("berry", 13), R.walkTo("berry")],
        [itemBelow("berry", 13), R.wander],
        [itemBelow("stick", 2), R.walkTo("stick")],
      ],
    },
  ],
});
const LOOPS = {
  edge: ["forestEdge", FORAGE],
  forest: ["forest", R.forestSettled],
  deep: ["forestDeep", R.forestDeepBest],
};

const RANKS = {
  campfireCrafting: { carefulFeeding: 2 },
  eating: { quickMeal: 1, nourishingMeal: 1 },
  flameSpell: { quickHand: 1 },
  toolCrafting: { toolNimbleHands: 1, sturdyTools: 1 },
  weaponCrafting: { weaponNimbleHands: 1 },
  fireStriking: { slowFlint: 1 },
};
const COUNTED = {
  berry: 10,
  driedBerry: 4,
  stick: 8,
  firewood: 4,
  moss: 4,
  fiber: 8,
  stone: 4,
  rope: 3,
  herb: 1,
  wolfHide: 2,
  bandage: 2,
};
function baseChest() {
  let random = 77;
  const kinds = ["flint", "flint", "club", "fiberCap", "stoneHatchet"];
  const chestPieces = kinds.map((kind) => {
    const drawn = drawPiece(kind, null, random);
    random = drawn.state;
    return drawn.piece;
  });
  const single = { flint: 2, club: 1, fiberCap: 1, stoneHatchet: 1 };
  return { chest: { pieces: { ...COUNTED, ...single } }, chestPieces };
}

/** The program with a group of thirty rules before it, each read by the pick and none able to start. */
function longer(content) {
  const rules = Array.from({ length: 30 }, (_, k) => ({
    id: 100 + k,
    condition: all(itemBelow("torch", 9), any(satietyBelow(5), itemBelow("mushroom", 3 + k))),
    action: k % 2 ? eatItem("mushroom") : craft(k % 4 ? "driedBerry" : "torch"),
  }));
  for (const rule of rules)
    if (rule.action.kind === "craft") rule.condition = all(rule.condition, itemAtLeast("berry", 50));
  const first = { id: 50, name: "Dlugi", condition: always, rules };
  return { ...content, groups: [first, ...content.groups], nextGroupId: 51, nextRuleId: 200 };
}

function campProgram(role, i) {
  const mage = i % 2 === 0;
  if (role === "feeder") return FEEDER;
  if (role === "long") return longer((mage ? MAGE : CRAFTSMAN)[(i >> 1) % 3]);
  if (role === "stuck") return stuck(mage ? lightFire : flintFire);
  return (mage ? MAGE : CRAFTSMAN)[(i >> 1) % 3];
}

/** Practice and ranks of a camper. A looping character has none, so no death stops its loop. */
function skillsFor(role, skills) {
  if (role === "loop") return skills;
  return Object.fromEntries(
    Object.keys(skills).map((id) => {
      const quick = role === "feeder" && id === "campfireCrafting";
      const ranks = { ...RANKS[id], ...(quick ? { quickFeeding: 2 } : {}) };
      return [id, { practice: 60, ranks }];
    }),
  );
}

/** Twelve characters, mages and craftsmen by turns; `roleOf(i)` gives camp, feeder, stuck or loop. */
function game(roleOf, loopKind = "edge") {
  let state = newKnowingGame();
  for (let i = 0; i < 12; i += 1)
    state = createCharacter(
      state,
      `P${i}`,
      i % 2 && roleOf(i) !== "loop" ? "craftsman" : "elementalMage",
    ).state;
  const [mapId, loopProgram] = LOOPS[loopKind];
  const saved = (id, kind, content) => ({
    id,
    name: `${kind}${id}`,
    kind,
    program: content,
    contentRevision: 0,
  });
  const characters = state.team.characters.map((c, i) => ({
    ...c,
    skills: skillsFor(roleOf(i), c.skills),
  }));
  const seeds = (c) => [c.id, newCamper(c.id, c.id * 7919)];
  state = completedByAll({
    ...state,
    programs: [
      saved(1, "map", loopProgram),
      ...characters.map((_, i) =>
        saved(i + 2, "camp", campProgram(roleOf(i), i)),
      ),
    ],
    nextProgramId: 20,
    campPrograms: Object.fromEntries(characters.map((c, i) => [c.id, i + 2])),
    solvedMaps: ["forestEdge", "forest", "forestDeep"],
    team: { ...state.team, characters, ...baseChest() },
    fire: 0,
    leave: { berry: 3, stick: 2 },
    campers: Object.fromEntries(characters.map(seeds)),
  });
  for (const [i, c] of characters.entries())
    if (roleOf(i) === "loop")
      state = startLoop(
        state,
        { mapId, characterId: c.id, programId: 1 },
        T + c.id * 7919,
      ).state;
  return state;
}

const camp = () => "camp";
const half = (i) => (i % 4 < 2 ? "camp" : "loop");
const restock = baseChest();
const both = ["minute", "guard", "event"];
const CASES = [
  ["camp, endless", game(camp), { restock }, ["state", ...both]],
  ["camp, endless, map judge too", game(camp), { restock, alsoRealJudge: true }, both],
  ["camp, endless, one-minute feeding", game(() => "feeder"), { restock }, both],
  ["camp, real chest", game(camp), {}, ["state", ...both]],
  ["camp, real chest, map judge too", game(camp), { alsoRealJudge: true }, both],
  ["camp, endless, 30 rules more", game(() => "long"), { restock }, both],
  ["camp, real chest, 30 rules more", game(() => "long"), {}, both],
  ["camp, endless, half stand", game((i) => (i % 4 < 2 ? "stuck" : "camp")), { restock }, both],
  ["half loops edge, endless", game(half), { restock }, both],
  ["half loops edge, real chest", game(half), {}, both],
  ["half loops forest, endless", game(half, "forest"), { restock }, both],
];
const loopMinutes = (state) =>
  state.awayReport.reduce((n, line) => n + line.minutes, 0);
const load = () => `free ${(os.freemem() / 2 ** 30).toFixed(1)} GB`;
const seconds = (list) => list.map((t) => (t / 1000).toFixed(2)).join(" / ");
const repeats = Number(process.argv[2] ?? 3);
const only = process.argv[3] ?? "";

function timed(work_) {
  const times = [];
  let result;
  for (let k = 0; k < repeats; k += 1) {
    Object.assign(counters, { picks: 0, landings: 0, wakes: 0 });
    const from = performance.now();
    result = work_();
    times.push(performance.now() - from);
  }
  return { result, text: `${seconds(times)} s` };
}

console.log(
  `node ${process.version}, ${os.cpus()[0].model}, ${os.cpus().length} threads, ${load()}`,
);
for (const [name, state, options, forms] of CASES) {
  if (!name.includes(only)) continue;
  const ends = forms.map((form) => {
    const { result, text } = timed(() =>
      FORMS[form](state, T, MINUTES, options),
    );
    const { picks, landings, wakes } = counters;
    console.log(
      `${name} | ${form} | ${text} | picks ${picks} landings ${landings} wakes ${wakes} | ${load()}`,
    );
    return result;
  });
  const lines = Object.values(ends[0].campers).map((camper) => camper.line);
  const stood = lines
    .flatMap((line) => Object.entries(line.stops))
    .reduce((n, [why, m]) => n + (why.startsWith("void") ? 0 : m), 0);
  const passed = lines.reduce((n, line) => n + line.minutes, 0);
  const same = ends.every((end) => isDeepStrictEqual(end, ends[0]));
  console.log(
    `   same end ${same}; camp minutes ${passed}, stood ${stood}; loops left ${Object.keys(ends[0].loops).length}`,
  );
  if (process.env.PROBE_LINES)
    for (const line of lines) console.log("   ", JSON.stringify(line));
}
for (const kind of Object.keys(LOOPS)) {
  const name = `all loops ${kind}, today's catchUp`;
  if (!name.includes(only)) continue;
  const state = { ...game(() => "loop", kind), saveTimeMs: T };
  const { result, text } = timed(() => catchUp(state, T + MINUTES * 60_000));
  console.log(
    `${name} | ${text} | map runs ended ${result.events.length}, loop minutes ${loopMinutes(result.state)}, loops left ${Object.keys(result.state.loops).length} | ${load()}`,
  );
}

// Every reference program on its map for six days, brought to the 518 400 minutes of twelve characters
// in thirty days: a loop that stops early gives fewer minutes, so only the time of a minute compares.
if (only === "sweep") {
  const rows = [];
  for (const [id, content] of Object.entries(R.REFERENCE_PROGRAMS)) {
    LOOPS.sweep = [R.REFERENCE_PROGRAM_MAPS[id] ?? "forest", content];
    const mapId = LOOPS.sweep[0];
    const state = game(() => "camp");
    let looping = {
      ...state,
      saveTimeMs: T,
      team: {
        ...state.team,
        characters: state.team.characters.map((c) => ({ ...c, completedMaps: [mapId] })),
      },
    };
    for (const c of looping.team.characters)
      looping = startLoop(looping, { mapId, characterId: c.id, programId: 1 }, T + c.id).state;
    if (Object.keys(looping.loops).length === 0) {
      rows.push([-1, id, mapId, 0]);
      continue;
    }
    const from = performance.now();
    const after = catchUp(looping, T + 8640 * 60_000).state;
    const ms = performance.now() - from;
    rows.push([(ms / loopMinutes(after)) * 518.4, id, mapId, loopMinutes(after)]);
  }
  rows.sort((a, b) => b[0] - a[0]);
  for (const [s, id, mapId, minutes] of rows)
    console.log(`${s.toFixed(2)} s per 518400 minutes | ${id} on ${mapId} | from ${minutes} minutes`);
}
