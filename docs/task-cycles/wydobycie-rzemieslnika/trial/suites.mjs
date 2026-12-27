// The cases by suite. A case names what the list holds (flint 1 always; sticks 8 and berries 4 where it does not say),
// whether the program sharpens, makes pickaxes or a whetstone, and the ranks laid over the character's own.
const both = (name, each) => [
  { ...each, name: `${name}: does not sharpen`, sharpen: false },
  { ...each, name: `${name}: sharpens`, sharpen: true },
];
const STURDY = { sturdyTools: 3 };
const SPLIT = { splitting: 1 };
const STONES = 6;
export const SUITES = {
  // The narrowest comparisons, played for every setting.
  key: [
    ...[4, 5, 6, 7].map((stones) => ({ name: `s${stones}`, stones, sharpen: true })),
    { name: "wb", whetstones: 1, sharpen: true },
    { name: "wb7", whetstones: 1, berries: 7, sharpen: true },
    { name: "s3", stones: 3, sharpen: true },
    { name: "s3wm", stones: 3, sharpen: true, craftWhet: "early" },
    { name: "wm", sharpen: true, craftWhet: "early" },
    { name: "wm7", sharpen: true, craftWhet: "early", berries: 7 },
    { name: "rvst-", stones: STONES, ranks: { richVein: 1, ...STURDY } },
    { name: "rvst+", stones: STONES, sharpen: true, ranks: { richVein: 1, ...STURDY } },
    { name: "np", stones: 4, ropes: 2, make: true },
    { name: "npsp", stones: 4, ropes: 2, make: true, ranks: SPLIT, split: "finish" },
    { name: "s6sp", stones: 6, sharpen: true, ranks: SPLIT, split: "finish" },
  ],
  // How many stones are best; from 8 on the berries give up their places (the backpack holds 20).
  stones: [
    ...[0, 1, 2, 3, 4, 5, 6, 7].map((stones) => ({ name: `${stones} stones`, stones, sharpen: true })),
    { name: "8 stones, 3 berries", stones: 8, berries: 3, sharpen: true },
    { name: "9 stones, 2 berries", stones: 9, berries: 2, sharpen: true },
  ],
  sharpening: [
    ...both("maker of level 1", { stones: STONES, makerLevel: 1 }),
    ...both("maker of level 4", { stones: STONES }),
    ...both("sturdyTools full", { stones: STONES, ranks: STURDY }),
    ...both("sureBlow full", { stones: STONES, ranks: { sureBlow: 3 } }),
    ...both("quickBlow full", { stones: STONES, ranks: { quickBlow: 2 } }),
    ...both("lightHand full", { stones: STONES, ranks: { lightHand: 2 } }),
    ...both("splitting, not used", { stones: STONES, ranks: SPLIT }),
    ...both("splitting, for the last two", { stones: STONES, ranks: SPLIT, split: "finish" }),
    ...both("splitting, always", { stones: STONES, ranks: SPLIT, split: "always" }),
    ...both("richVein", { stones: STONES, ranks: { richVein: 1 } }),
    ...both("richVein and sturdyTools full", { stones: STONES, ranks: { richVein: 1, ...STURDY } }),
  ],
  // Equal places: 6 stones, or 4 stones and 2 ropes; 9 places with two berries fewer.
  newPickaxes: [
    { name: "6 stones: sharpens", stones: 6, sharpen: true },
    { name: "4 stones and 2 ropes: new pickaxes", stones: 4, ropes: 2, make: true },
    { name: "9 stones, 2 berries: sharpens", stones: 9, berries: 2, sharpen: true },
    { name: "6 stones and 3 ropes, 2 berries: new pickaxes", stones: 6, ropes: 3, berries: 2, make: true },
    ...["finish", "always"].flatMap((split) => [
      { name: `splitting (${split}), 6 stones: sharpens`, stones: 6, sharpen: true, ranks: SPLIT, split },
      { name: `splitting (${split}), 4 stones and 2 ropes: new pickaxes`, stones: 4, ropes: 2, make: true, ranks: SPLIT, split },
      { name: `splitting (${split}), 9 stones, 2 berries: sharpens`, stones: 9, berries: 2, sharpen: true, ranks: SPLIT, split },
      { name: `splitting (${split}), 6 stones and 3 ropes, 2 berries: new pickaxes`, stones: 6, ropes: 3, berries: 2, make: true, ranks: SPLIT, split },
    ]),
  ],
  whetstone: [
    { name: "3 stones", stones: 3, sharpen: true },
    { name: "3 stones and a whetstone made, late", stones: 3, sharpen: true, craftWhet: "late" },
    { name: "3 stones and a whetstone made, early", stones: 3, sharpen: true, craftWhet: "early" },
    { name: "a whetstone made, no stone", sharpen: true, craftWhet: "early" },
    { name: "a whetstone made, no stone, 7 berries", sharpen: true, craftWhet: "early", berries: 7 },
    { name: "1 whetstone brought", whetstones: 1, sharpen: true },
    { name: "1 whetstone brought, 7 berries", whetstones: 1, berries: 7, sharpen: true },
    { name: "1 whetstone and 2 stones brought", whetstones: 1, stones: 2, sharpen: true },
    { name: "2 whetstones brought", whetstones: 2, sharpen: true },
  ],
  // One and two whetstones from home, each with the stones and berries that fit the 20 places beside it.
  home: [
    { name: "home: 6 stones", stones: 6, sharpen: true },
    { name: "home: 7 stones", stones: 7, sharpen: true },
    ...[ [1, 6, 3], [2, 5, 2]].flatMap(([whetstones, most, mostWithBerries]) => [4, 7].flatMap((berries) =>
      Array.from({ length: (berries === 4 ? most : mostWithBerries) + 1 }, (_, stones) => (
        { name: `home: ${whetstones} whetstone${whetstones > 1 ? "s" : ""}, ${stones} stones, ${berries} berries`, whetstones, stones, berries, sharpen: true })))),
  ],
  // The working „odkrywka”: stone lies on the map and none is brought.
  quarry: [
    ...[1, 2, 3, 4].map((fetch) => ({ name: `fetches ${fetch} at a time`, fetch, sharpen: true })),
    { name: "fetches 2 at a time, 7 berries", fetch: 2, berries: 7, sharpen: true },
    { name: "a whetstone made", sharpen: true, craftWhet: "early" },
    { name: "a whetstone made, 7 berries", sharpen: true, craftWhet: "early", berries: 7 },
  ],
  // Told without a condition.
  told: [
    { name: "the reference program: sharpens and makes a new pickaxe", stones: 6, ropes: 1, sharpen: true, make: true },
    { name: "the reference program without sharpening", stones: 6, ropes: 1, make: true },
    ...both("sureBlow 1, lightHand 2, richVein", { stones: STONES, ranks: { sureBlow: 1, lightHand: 2, richVein: 1 } }),
    ...both("lightHand 2, richVein", { stones: STONES, ranks: { lightHand: 2, richVein: 1 } }),
    ...both("lightHand 2 and sturdyTools full", { stones: STONES, ranks: { lightHand: 2, ...STURDY } }),
  ],
};
