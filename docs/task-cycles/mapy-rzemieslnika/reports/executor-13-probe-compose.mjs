// Composes saved games for the walk. Run from the worktree's root:
// node .runs/executor-13/compose.mjs <outDir>
import { pathToFileURL } from "node:url";
import { join } from "node:path";
import { writeFileSync } from "node:fs";

const root = process.cwd();
const imp = (p) => import(pathToFileURL(join(root, p)).href);
const game = await imp("dist/browser/sim/game.js");
const { savedGame, loadSavedGame } = await imp("dist/browser/sim/saved-game.js");
const { pieceOfKind } = await imp("dist/browser/sim/pieces.js");
const { MAPS } = await imp("dist/browser/sim/data/maps.js");
const { ARCHETYPES } = await imp("dist/browser/sim/data/archetypes.js");
const { makeState, buildSkills } = await imp("balance/engine.mjs");
const ref = await imp("tests/sim/reference-programs.mjs");
const out = process.argv[2];

const SOLVED = ["forestEdge", "forest", "forestDeep", "slope"];
const KEPT = ["flint", "stoneHatchet", "fiberCap", "fiberTunic", "fiberLeggings", "fangKnife"];
const chestOf = (counts) => ({
  chest: { pieces: { ...counts } },
  chestPieces: Object.entries(counts).flatMap(([k, n]) =>
    KEPT.includes(k) ? Array.from({ length: n }, () => pieceOfKind(k)) : [],
  ),
});
const skillsFor = (archetype, ranks = {}) => {
  const ids = ARCHETYPES[archetype].predispositions;
  return buildSkills(
    { practice: Object.fromEntries(ids.map((id) => [id, 3000])), ranks },
    archetype,
  );
};

/** A team of the mage „Ala” (id 1) and the craftsman „Kowal” (id 2), the Zbocze solved. */
function team(program, { chest = {}, gear = {}, mageGear = {} } = {}) {
  const ranks = { keenEye: 1, quickMeal: 1, quickFlint: 1 };
  const base = makeState({
    program,
    archetype: "craftsman",
    skills: skillsFor("craftsman", ranks),
    solvedMaps: SOLVED,
    gear,
  });
  const craftsman = { ...base.team.characters[0], id: 2, name: "Kowal" };
  const mage = makeState({ archetype: "elementalMage", solvedMaps: SOLVED, gear: mageGear })
    .team.characters[0];
  return {
    ...base,
    nextCharacterId: 3,
    team: {
      ...base.team,
      characters: [{ ...mage, id: 1, name: "Ala" }, craftsman],
      ...chestOf(chest),
    },
  };
}

const save = (name, state) => {
  const doc = savedGame(game.withSaveTime(state, Date.now()));
  const loaded = loadSavedGame(JSON.parse(JSON.stringify(doc)));
  if (!loaded.ok)
    throw new Error(`${name}: refused ${JSON.stringify(loaded).slice(0, 200)}`);
  writeFileSync(join(out, `${name}.json`), JSON.stringify(doc));
};

const orders = {
  forestGlade: "forestGladeRopes",
  slopeScree: "slopeScreeHatchets",
  slopePass: "slopePassClothes",
  forestWolfTrail: "forestWolfTrailKnives",
};
const ADV = (s, m) => {
  // advance in single minutes so a death or a completion stops at its own minute
  for (let i = 0; i < m && !s.run.completion && !s.run.death; i++)
    s = game.advanceMinutes(s, 1).state;
  return s;
};
const info = {};
const supplies = { flint: 2, stick: 40, berry: 40, rope: 12, fiber: 20, stone: 10, wolfFang: 3 };

for (const [mapId, id] of Object.entries(orders)) {
  const program = ref.REFERENCE_PROGRAMS[id];
  const base = team(program, { chest: supplies });
  let found = null;
  for (let t = 1; t <= 60 && !found; t++) {
    const realMs = 1760000000000 + t * 7919;
    const sent = game.send(base, { mapId, characterId: 2 }, realMs).state;
    const end = ADV(sent, 4000);
    if (end.run.completion) found = { realMs, sent, minute: end.run.completion.minute, seed: t };
  }
  if (!found) {
    info[mapId] = "no solving seed";
    continue;
  }
  info[mapId] = { seed: found.seed, completion: found.minute, take: program.tripPlan.take };
  save(`${mapId}-sent`, found.sent);
  save(`${mapId}-near`, ADV(found.sent, found.minute - 4));
}

/** A run of `characterId` under `program` advanced until its streak is `streak`, over seeds and programs. */
function untilStreak(programs, characterId, chest, streak) {
  for (const program of programs)
    for (let t = 1; t <= 20; t++) {
      let s = game.send(team(program, { chest }), { mapId: "slopeScree", characterId }, 1760000000000 + t * 7919).state;
      for (let i = 0; i < 3000 && !s.run.death && !s.run.completion; i++) {
        if (s.run.streak === streak) return s;
        s = game.advanceMinutes(s, 1).state;
      }
    }
  throw new Error("no run reaches the streak");
}

// Ready pieces brought by the mage to Zbocze — rumowisko, the streak a few minutes short.
{
  const names = Object.keys(ref.REFERENCE_PROGRAMS).filter((n) => ref.REFERENCE_PROGRAMS[n] && !Object.keys(orders).some((m) => orders[m] === n));
  const programs = names.map((n) => ({
    ...ref.REFERENCE_PROGRAMS[n],
    tripPlan: { take: [{ item: "stoneHatchet", count: 4 }, { item: "berry", count: 10 }], bring: [] },
  }));
  let found = null;
  for (const program of programs) {
    try { found = untilStreak([program], 1, { stoneHatchet: 4, berry: 40, stick: 40 }, 232); break; }
    catch {}
  }
  if (!found) throw new Error("mage: none");
  save("mage-ready", { ...found, paused: true });
}

// The craftsman holds four hatchets made on the map and a rule throws one away before the streak closes.
{
  let s = untilStreak([ref.REFERENCE_PROGRAMS.slopeScreeHatchets], 2, supplies, 225);
  const made = Array.from({ length: 4 }, () => ({ ...pieceOfKind("stoneHatchet"), madeHere: true }));
  const { character, copy } = s.run;
  const drop = {
    ...copy.program,
    groups: [{ id: 1, name: "Test", condition: { kind: "always" }, rules: [
      { id: 1, condition: { kind: "itemAtLeast", item: "stoneHatchet", value: 4 }, action: { kind: "drop", item: "stoneHatchet" } },
    ] }],
    nextGroupId: 2,
    nextRuleId: 2,
  };
  const others = character.backpackPieces.filter((p) => p.kind !== "stoneHatchet");
  s = {
    ...s,
    paused: true,
    ruleCounts: { 1: 0 },
    run: {
      ...s.run,
      copy: { ...copy, program: drop, base: drop },
      character: {
        ...character,
        backpack: { ...character.backpack, stoneHatchet: 4 },
        backpackPieces: [...others, ...made],
      },
    },
  };
  save("throw", s);
}

// Zbocze a few minutes short of its completion, for the window of the end with what it opens.
{
  let found = null;
  for (const id of ["slopeStoneKeeper", "slopeToporekKeeper", "slopeStoneCarrier", "slopeFlintCamp", "slopeBandages"]) {
    for (let t = 1; t <= 40 && !found; t++) {
      let s = game.send(team(ref.REFERENCE_PROGRAMS[id], { chest: { stick: 40, berry: 40, stone: 40, stoneHatchet: 1, flint: 2, fiberCap: 2, moss: 10, bandage: 6 }, gear: {} , mageGear: {}}), { mapId: "slope", characterId: 1 }, 1760000000000 + t * 7919).state;
      for (let i = 0; i < 4000 && !s.run.death && !s.run.completion; i++) s = game.advanceMinutes(s, 1).state;
      if (s.run.completion) {
        let r = game.send(team(ref.REFERENCE_PROGRAMS[id], { chest: { stick: 40, berry: 40, stone: 40, stoneHatchet: 1, flint: 2, fiberCap: 2, moss: 10, bandage: 6 } }), { mapId: "slope", characterId: 1 }, 1760000000000 + t * 7919).state;
        r = ADV(r, s.run.completion.minute - 4);
        found = r;
      }
    }
    if (found) break;
  }
  if (!found) throw new Error("slope: none");
  save("slope-near", found);
}

// A team at the camp with a plan that names listed materials, a mage and a craftsman with clothes on.
{
  const program = {
    ...ref.REFERENCE_PROGRAMS.emptyProgram,
    tripPlan: {
      take: ["fiber", "stone", "stick", "rope", "wolfFang", "berry"].map((item) => ({ item, count: 2 })),
      bring: [],
    },
  };
  const state = team(program, {
    chest: { ...supplies, stoneHatchet: 2, fiberCap: 2 },
    gear: { head: "fiberCap", pocket1: "stoneHatchet" },
    mageGear: { head: "fiberCap" },
  });
  save("camp", state);
}
console.log("ok");
