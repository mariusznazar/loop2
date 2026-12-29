// The first furnace map and slopeLong with one character: the same practice, gear and branches.
import * as R from "../../tests/sim/reference-programs.mjs";
import { sweep, seedRange } from "../../balance/engine.mjs";
import { skillsFor } from "../../balance/character.mjs";
import { PRACTICE, LONG, FIRST, line } from "./lib.mjs";
const own = R.slopeLongSwords;
// The program of slopeLong that wants one sword: the numbers of swords and ropes alone differ.
const one = structuredClone(own);
const swap = (c) => c.parts ? { ...c, parts: c.parts.map(swap) } : c.item === "sword" ? { ...c, value: 1 } : c;
one.groups = one.groups.map((g) => ({ ...g, condition: swap(g.condition), rules: g.rules.map((r) => ({ ...r, condition: swap(r.condition) })) }));
one.tripPlan.take.find((t) => t.item === "rope").count = 1;
const run = (name, mapId, program, names, practice = PRACTICE) => {
  const chest = Object.fromEntries(program.tripPlan.take.map(({ item, count }) => [item, count]));
  const skills = skillsFor(program, practice, names, "craftsman");
  console.log(line(name, sweep({ mapId, program, chest, gear: { mainHand: "pickaxe", back: "hideCarrier", torso: "leatherTunic", head: "fiberCap", legs: "fiberLeggings" }, skills, seeds: seedRange(1, +process.argv[2]) })));
};
const EARLIER = { ...PRACTICE, smallItemGathering: 666, eating: 273, fireStriking: 127, toolCrafting: 46 };
run("slopeLong, long program 2sw EARLIER", "slopeLong", own, LONG, EARLIER);
run("first map, its program, its branches", "slopeFurnace", R.slopeFurnaceSword, FIRST, EARLIER);
run("first map, its program, LONG", "slopeFurnace", R.slopeFurnaceSword, LONG);
run("first map, long program 1 sword", "slopeFurnace", one, LONG);
run("first map, long program 1sw EARLIER", "slopeFurnace", one, LONG, EARLIER);
run("slopeLong, long program 2 swords", "slopeLong", own, LONG);
