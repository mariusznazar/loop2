// The settings tried: each a patch of the game's data, laid in memory over the built game (balance/overlay.mjs).
// A name lists what the setting gives beside the data as they stood before the tuning:
// w whetstone uses, p pickaxe uses, t temperature, o ore asked, c chance of a wolf in 1000 minutes,
// k density of sticks, b density of berries, d density of ore, q density of stone laid on the map (the working „odkrywka”).
const BEFORE = { w: 4, p: 30, t: 7, o: 8, c: 4, k: 0.5, b: 0.4, d: 0.5, q: 0 };
// The rung starts from what slice 27 chose, with its nine ores.
const RUNG = { ...BEFORE, w: 6, k: 0.4, o: 9 };
const settingOfNumbers = ({ w, p, t, o, c, k, b, d, q }, mapId) => ({
  ITEMS: { whetstone: { tool: { uses: w } }, pickaxe: { tool: { uses: p } } },
  MAPS: {
    [mapId]: {
      ambientTemperature: t,
      resources: [
        { id: "ore", density: d, stock: 15 },
        { id: "stick", density: k, stock: 8, renewMinutes: 40 },
        { id: "berry", density: b, stock: 6, renewMinutes: 50 },
        ...(q > 0 ? [{ id: "stone", density: q, stock: 15 }] : []),
      ],
      attackers: [{ id: "wolf", chancePerMinute: c / 1000, cooldownMinutes: 240 }],
      solving: { extractedHere: { count: o } },
    },
  },
});
/** A setting by its name, such as `w5 t6.5`; `before` for the data before the tuning, `asCommitted` for those of the build. */
export function settingOf(name, mapId = "slopeGully") {
  const base = mapId === "slopeGully" ? BEFORE : RUNG;
  if (name === "asCommitted") return {};
  if (name === "before") return settingOfNumbers(BEFORE, mapId);
  const numbers = name.split(" ").map((part) => {
    const match = /^([a-z])([\d.]+)$/.exec(part);
    if (match === null || !(match[1] in BEFORE)) throw new Error(`setting: ${part}`);
    return [match[1], Number(match[2])];
  });
  return settingOfNumbers({ ...base, ...Object.fromEntries(numbers) }, mapId);
}
