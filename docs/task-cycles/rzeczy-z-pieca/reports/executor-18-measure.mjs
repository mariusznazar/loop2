// Working measurement of slice 18: iron pickaxe in hand, with and without sharpening.
import { buildSkills, runSeeds, seedRange } from "../../balance/engine.mjs";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { BRANCHES } from "../../dist/browser/sim/data/skills.js";
import * as P from "../../tests/sim/reference-programs.mjs";

const PRACTICE = { toolCrafting: 46, smallItemGathering: 666, eating: 273, fireStriking: 127 };
const SLOTS = { ironPickaxe: "mainHand", hideCarrier: "back", leatherTunic: "torso", fiberCap: "head", fiberLeggings: "legs" };

const ironize = (program, sharpening) => {
  let nextRuleId = program.nextRuleId;
  const groups = program.groups.map((group) => ({
    ...group,
    rules: group.rules.flatMap((rule) => {
      const { kind, item } = rule.action;
      if (kind === "sharpen" && !sharpening) return [];
      if ((kind !== "equip" && kind !== "sharpen") || item !== "pickaxe") return [rule];
      const iron = JSON.parse(JSON.stringify(rule).replaceAll('"pickaxe"', '"ironPickaxe"'));
      return [iron, { ...rule, id: nextRuleId++ }];
    }),
  }));
  return { ...program, groups, nextRuleId };
};

const maps = [
  ["slopeGully", P.slopeGullyOre, "slopeGullyOre"],
  ["slopeGully2", P.slopeGullyNineOre, "slopeGullyNineOre"],
  ["slopeFurnace", P.slopeFurnaceSword, "slopeFurnaceSword"],
];
const settings = { none: {}, tempering: { tempering: 2 }, richVein: { richVein: 1 } };
const uses = Number(process.argv[2] ?? ITEMS.ironPickaxe.tool.uses);
const seeds = seedRange(1, Number(process.argv[3] ?? 500));

for (const [mapId, program, id] of maps) {
  const { gear, branches } = P.REFERENCE_PROGRAM_NEEDS[id];
  const worn = gear.map((item) => (item === "pickaxe" ? "ironPickaxe" : item));
  for (const [name, extra] of Object.entries(settings)) {
    const ranks = Object.fromEntries(["sharpening", ...branches].map((b) => [b, BRANCHES[b].costs.length]));
    Object.assign(ranks, extra);
    const piece = { kind: "ironPickaxe", numbers: { uses: uses + (extra.tempering ? 10 : 0) }, wear: 0 };
    const row = [];
    for (const sharpening of [true, false]) {
      const variant = ironize(program, sharpening);
      const chest = Object.fromEntries(variant.tripPlan.take.map(({ item, count }) => [item, count]));
      const results = runSeeds({
        mapId, program: variant, seeds, archetype: "craftsman",
        skills: buildSkills({ practice: PRACTICE, ranks }, "craftsman"),
        gear: Object.fromEntries(worn.map((item) => [SLOTS[item], item])),
        gearPieces: { mainHand: piece },
        chest, capMinutes: 4000,
      });
      row.push((100 * results.filter((r) => r.outcome === "solved").length / seeds.length).toFixed(1));
    }
    console.log(`${uses} ${mapId} ${name}: with ${row[0]} % / without ${row[1]} %`);
  }
}
