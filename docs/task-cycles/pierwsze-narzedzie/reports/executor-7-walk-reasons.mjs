// Walk of slice 7: the reasons the rule rows show for „Załóż — Toporek” and „Ucisk — Opatrunek”,
// read from the built simulation (dist) through judgeProgram, the function the tests of the slice use.
import { MAPS } from "../../../../dist/browser/sim/data/maps.js";
import { judgeProgram } from "../../../../dist/browser/sim/program.js";
import { newMapRun } from "../../../../dist/browser/sim/run.js";
import { programFromRules } from "../../../../tests/sim/program-fixture.mjs";

const ALWAYS = { kind: "always" };
const WANDER = { kind: "wander" };
const KICK = { kind: "kick" };
const EQUIP_HATCHET = { kind: "equip", item: "stoneHatchet" };
const EQUIP_BANDAGE = { kind: "equip", item: "bandage" };
const PRESSURE_BANDAGE = { kind: "pressure", item: "bandage" };
const NO_GEAR = {
  mainHand: null,
  secondHand: null,
  head: null,
  torso: null,
  legs: null,
  pocket1: null,
  pocket2: null,
  pocket3: null,
};

function runWith(pieces, gear, health) {
  const program = programFromRules();
  const { run } = newMapRun(MAPS.forest, 3, program, {
    mapId: "forest",
    characterId: 1,
  });
  const empty = Object.fromEntries(
    Object.keys(run.character.backpack).map((id) => [id, 0]),
  );
  const next = {
    ...run,
    character: {
      ...run.character,
      backpack: { ...empty, ...pieces },
      gear: { ...NO_GEAR, ...gear },
    },
  };
  return health === undefined
    ? next
    : { ...next, body: { ...next.body, health } };
}

const cases = [
  {
    name: "toporek in pocket1, another in backpack",
    rule: EQUIP_HATCHET,
    pieces: { stoneHatchet: 1 },
    gear: { pocket1: "stoneHatchet" },
  },
  {
    name: "pocket1 toporek, pockets 2-3 bandages, another in backpack",
    rule: EQUIP_HATCHET,
    pieces: { stoneHatchet: 1 },
    gear: { pocket1: "stoneHatchet", pocket2: "bandage", pocket3: "bandage" },
  },
  {
    name: "pockets all bandages, toporek in backpack",
    rule: EQUIP_HATCHET,
    pieces: { stoneHatchet: 1 },
    gear: { pocket1: "bandage", pocket2: "bandage", pocket3: "bandage" },
  },
  {
    name: "pocket1 empty, no toporek anywhere",
    rule: EQUIP_HATCHET,
    pieces: {},
    gear: { pocket2: "bandage", pocket3: "bandage" },
  },
  {
    name: "pocket1 empty, toporek in backpack",
    rule: EQUIP_HATCHET,
    pieces: { stoneHatchet: 1 },
    gear: { pocket2: "bandage", pocket3: "bandage" },
  },
  {
    name: "pockets all bandages, bandage in backpack (Załóż — Opatrunek)",
    rule: EQUIP_BANDAGE,
    pieces: { bandage: 1 },
    gear: { pocket1: "bandage", pocket2: "bandage", pocket3: "bandage" },
  },
];

for (const c of cases) {
  const program = programFromRules(
    { condition: ALWAYS, action: c.rule },
    { condition: ALWAYS, action: WANDER },
  );
  const judged = judgeProgram(runWith(c.pieces, c.gear), program);
  console.log(
    JSON.stringify({
      case: c.name,
      rule1: judged.rules[1],
      winner: judged.winner?.id ?? null,
    }),
  );
}

// Ucisk in a combat turn: the rule row names the reason in the minutes of a fight.
const fightProgram = programFromRules(
  { condition: ALWAYS, action: PRESSURE_BANDAGE },
  { condition: ALWAYS, action: KICK },
);
const fightCases = [
  {
    name: "Ucisk at 40 health, pockets taken by other items, bandage in backpack",
    pieces: { bandage: 1 },
    gear: { pocket1: "stoneHatchet", pocket2: "poultice", pocket3: "poultice" },
    health: 40,
  },
  {
    name: "Ucisk at 40 health, pockets taken, no bandage anywhere",
    pieces: {},
    gear: { pocket1: "stoneHatchet", pocket2: "poultice", pocket3: "poultice" },
    health: 40,
  },
  {
    name: "Ucisk at 100 health, pockets taken, bandage in backpack",
    pieces: { bandage: 1 },
    gear: { pocket1: "stoneHatchet", pocket2: "poultice", pocket3: "poultice" },
    health: 100,
  },
  {
    name: "Ucisk at 40 health, pocket3 empty, bandage in backpack",
    pieces: { bandage: 1 },
    gear: { pocket1: "stoneHatchet", pocket2: "poultice" },
    health: 40,
  },
];
for (const c of fightCases) {
  const judged = judgeProgram(
    runWith(c.pieces, c.gear, c.health),
    fightProgram,
    { combat: { health: c.health, opponentHealth: 24 } },
  );
  console.log(
    JSON.stringify({
      case: c.name,
      rule1: judged.rules[1],
      winner: judged.winner?.id ?? null,
    }),
  );
}
