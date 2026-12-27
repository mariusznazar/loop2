// The working „Zbocze — odkrywka” of the trial of prices (slice 28), for task 15: the data of the map, its program and
// the cases of the trial. The map stands in the memory of prepare.mjs and compare.mjs alone, after every map of the
// game, and never in the game's data. The working directory is the worktree's root, with the game built.
import { pathToFileURL } from "node:url";
const at = (file) => import(pathToFileURL(`${process.cwd()}/${file}`));

export const PIT = "workingPit";
export const PIT_ORES = 7;

/** The row of the map: the numbers the game's data give „Zbocze — żleb”, with what the pit changes. */
export async function pitRow() {
  const { slopeGully } = (await at("dist/browser/sim/data/maps.js")).MAPS;
  return {
    ...structuredClone(slopeGully),
    name: "Zbocze — odkrywka",
    ambientTemperature: 7,
    resources: [...structuredClone(slopeGully.resources), { id: "stone", density: 0.5, stock: 15 }],
    solving: { streak: 240, extractedHere: { item: "ore", count: PIT_ORES } },
    solvingText:
      "240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 7 rud wydobytych na tej mapie, które postać ma w chwili rozwiązania",
    goalText:
      "Cztery godziny bez jednej zmiany programu i siedem rud odłupanych ze skały, od której trzeba odchodzić po kamień.",
    completionText: "Zbocze — odkrywka rozwiązane",
    opensAfter: "slope",
    keepsOut: ["ore", "pickaxe", "whetstone", "stone"],
    measuredBy: "craftsman",
  };
}

/**
 * The overlay that adds the map, with the numbers a setting changes in the built game: `asCommitted`, or parts such as
 * `w5 p35 m30`: w uses of the whetstone, p uses of the pickaxe, m minutes of its making, r ropes it takes.
 */
export async function pitOverlay(setting = "asCommitted") {
  const overlay = { MAPS: { [PIT]: await pitRow() } };
  if (setting === "asCommitted") return overlay;
  const { pickaxe } = (await at("dist/browser/sim/data/items.js")).ITEMS;
  const of = Object.fromEntries(setting.split(" ").map((part) => {
    const match = /^([wpmr])([\d.]+)$/.exec(part);
    if (match === null) throw new Error(`setting of the pit: ${part}`);
    return [match[1], Number(match[2])];
  }));
  overlay.ITEMS = {
    ...(of.w && { whetstone: { tool: { uses: of.w } } }),
    pickaxe: {
      ...(of.p && { tool: { uses: of.p } }),
      recipe: {
        minutes: of.m ?? pickaxe.recipe.minutes,
        uses: pickaxe.recipe.uses.map(({ item, count }) => ({ item, count: item === "rope" ? (of.r ?? count) : count })),
      },
    },
  };
  return overlay;
}

/**
 * Turns the program of „Zbocze — żleb” into one that walks for the stone. `group` gives a group of its rules by name.
 * One that sharpens takes `most` stones at a time and chips only while he holds one, so that he goes for the next
 * before the pickaxe breaks. One that makes new pickaxes instead (`make`) does the same with the two stones a pickaxe
 * takes, for as long as he has a rope for it.
 */
export function fetchStones(R, group, most, ores, make = false) {
  const { itemBelow, itemAtLeast, all, any, gather, chip, walkTo } = R;
  const lacks = itemBelow("ore", ores);
  const useful = make ? [itemAtLeast("rope", 1)] : [];
  const least = make ? 2 : 1;
  const ready = make ? any(itemAtLeast("stone", least), itemBelow("rope", 1)) : itemAtLeast("stone", least);
  group("Materiał").rules = [
    { condition: all(lacks, ...useful, itemBelow("stone", most)), action: gather("stone") },
    { condition: all(lacks, ready), action: chip("ore") },
  ];
  const rules = group("Droga").rules;
  const place = rules.findIndex(({ action }) => action.kind === "walkTo" && action.resource === "ore");
  rules.splice(place, 1,
    { condition: all(lacks, ...useful, itemBelow("stone", least)), action: walkTo("stone") },
    { condition: all(lacks, ready), action: walkTo("ore") });
}

// The cases. The places of a list are the flint, 8 sticks, the berries (4 where not said) and the ropes.
const SPLIT = { splitting: 1 };
const both = (each) => [
  { ...each, name: `no branch, ${each.name}` },
  ...["finish", "always"].map((split) => ({ ...each, name: `splitting (${split}), ${each.name}`, ranks: SPLIT, split })),
];
const walks = (fetch, berries) => ({ name: `sharpens, ${fetch} at a time, ${berries} berries`, fetch, berries, sharpen: true });
const makes = (fetch, ropes, berries) =>
  ({ name: `new pickaxes, ${ropes} ropes, ${fetch} stones at a time, ${berries} berries`, fetch, ropes, berries, make: true });
export const PIT_SUITES = {
  pit: [
    ...both({ name: "does not sharpen", fetch: 2 }),
    // 13, 15 and 16 places.
    ...both(walks(2, 4)), ...both(walks(2, 6)), ...both(walks(2, 7)),
    // 15 places: 2 ropes, or 3 with a berry fewer; 16 places: 3 ropes.
    ...both(makes(2, 2, 4)), ...both(makes(4, 2, 4)),
    ...both(makes(2, 3, 3)), ...both(makes(4, 3, 3)),
    ...both(makes(2, 3, 4)), ...both(makes(4, 3, 4)),
    { name: "a whetstone made, 4 berries", sharpen: true, craftWhet: "early" },
    { name: "a whetstone made, 6 berries", sharpen: true, craftWhet: "early", berries: 6 },
    { name: "a whetstone made, 7 berries", sharpen: true, craftWhet: "early", berries: 7 },
  ],
  // Told without a condition.
  pitTold: [
    ...[1, 3, 4].map((fetch) => walks(fetch, 6)),
    { name: "a whetstone made after stones fetched, 6 berries", fetch: 2, sharpen: true, craftWhet: "early", berries: 6 },
    { name: "sharpens and makes a new pickaxe, 1 rope, 5 berries", fetch: 2, sharpen: true, make: true, ropes: 1, berries: 5 },
    // More ropes: 16 and 17 places.
    ...both(makes(2, 4, 3)), ...both(makes(2, 4, 4)), ...both(walks(2, 8)),
  ],
  // The comparisons at other prices, told: 16 places.
  pitPrices: [
    ...both(walks(2, 7)).slice(0, 2),
    ...both(makes(2, 3, 4)), ...both(makes(4, 3, 4)),
    { name: "a whetstone made, 7 berries", sharpen: true, craftWhet: "early", berries: 7 },
    { name: "a whetstone made after stones fetched, 6 berries", fetch: 2, sharpen: true, craftWhet: "early", berries: 6 },
  ],
};
