import { sweep, seedRange } from "../../balance/engine.mjs";
import { skillsFor } from "../../balance/character.mjs";
import { trace } from "../../balance/trace.mjs";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
export { MAPS, ITEMS, seedRange };
export const PRACTICE = {"exploration":40,"smallItemGathering":691,"campfireCrafting":11,"eating":282,"oneHandedCombat":111,"toolCrafting":49,"fireStriking":131,"clothingCrafting":10,"weaponCrafting":11,"extraction":23,"furnaceWork":7};
export const LONG = ["longStep", "keenEye", "fullHand", "warmMeal", "strongerStrike", "slowFlint", "dryTinder"];
export const FIRST = ["keenEye", "quickMeal", "quickFlint"];
const setup = (program, { tool = "pickaxe", ranks = {}, uses = 0, map = "slopeLong", names = LONG, shield = false, bare = false }) => {
  const chest = {};
  for (const { item, count } of program.tripPlan.take) chest[item] = (chest[item] ?? 0) + count;
  const gear = { mainHand: tool, back: "hideCarrier", ...(bare ? {} : { torso: "leatherTunic", head: "fiberCap", legs: "fiberLeggings" }), ...(shield ? { secondHand: "hideShield" } : {}) };
  const skills = skillsFor(program, PRACTICE, names, "craftsman");
  skills.toolCrafting.ranks.sharpening = 1;
  const own = { extraction: ["sureBlow","quickBlow","lightHand","splitting","richVein"] };
  skills.extraction.ranks = {};
  for (const [b, n] of Object.entries(ranks)) (own.extraction.includes(b) ? skills.extraction : b === "sturdyTools" ? skills.toolCrafting : skills.furnaceWork).ranks[b] = n;
  const piece = pieceOfKind(tool); piece.numbers.uses += uses;
  return { mapId: map, program, chest, gear, gearPieces: { mainHand: piece }, skills };
};
export const measure = (program, o = {}) => sweep({ ...setup(program, o), seeds: o.seeds ?? seedRange(1, 100) });
export const tr = (program, seed, o = {}) => trace({ ...setup(program, o), seed }).lines;
export const line = (name, { summary: s }) =>
  `${name.padEnd(34)} ${String(s.solvedShare).padStart(5)}%  med ${s.solveMinute?.median ?? "-"}  deaths ${JSON.stringify(Object.fromEntries(Object.entries(s.deaths).map(([k, v]) => [k, v.n])))} cap ${s.capped}`;
export const detail = (x) => [x.seed, x.outcome, x.cause, x.minute, "minH", Math.round(x.minHealth), "rev", x.tilesRevealed, JSON.stringify(x.minutesBy).replaceAll('"',''), "ore", x.backpack.ore, "sw", x.backpack.sword, "st", x.backpack.stone, x.gear.mainHand, x.gear.torso, "atk", x.attacks, "streak", x.longestStreak].join(" ");
