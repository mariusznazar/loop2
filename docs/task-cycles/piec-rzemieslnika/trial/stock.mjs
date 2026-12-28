// The start `progression` gives the reference program on „Zbocze — stary piec”: skills, gear and chest of its stock.
// node <this file> <directory of saved results> [<gear,gear>] [<item:count,item:count>]; writes start.json beside this file.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
const at = (file) => import(pathToFileURL(`${process.cwd()}/${file}`));
const { measureProgression } = await at("balance/progression.mjs");
const { withThreads } = await at("balance/threads.mjs");
const { takeFingerprint } = await at("balance/fingerprint.mjs");
const { savedRecords } = await at("balance/lines.mjs");
const [, , saved, gearNames, takeText] = process.argv;
const R = await at("tests/sim/reference-programs.mjs");
if (gearNames) R.REFERENCE_PROGRAM_NEEDS.slopeFurnaceSword.gear = gearNames.split(",");
if (takeText)
  R.REFERENCE_PROGRAMS.slopeFurnaceSword.tripPlan.take = takeText.split(",").map((part) => {
    const [item, count] = part.split(":");
    return { item, count: Number(count) };
  });
const { keyOf } = await takeFingerprint();
const seen = [];
let stocks = 0;
await withThreads({ threads: 4, overlays: [] }, (measure) =>
  measureProgression({
    mapIds: ["slopeFurnace"], tuningSeeds: [90001, 90002, 90003, 90004, 90005], atOnce: 4,
    quick: {
      count: async (name, args, ...rest) => {
        const { mapId, program, seeds, skills, gear, chest } = args;
        if (name === "runSeeds" && mapId === "slopeFurnace") {
          const sword = JSON.stringify(program).includes('"sword"');
          if (sword) seen.push({ seeds, gear, chest, skills });
        } else stocks += 1;
        return measure.count(name, args, ...rest);
      },
      keyOf, lastBest: JSON.parse(readFileSync(`${saved}/last-best.json`, "utf8")), read: savedRecords(saved),
    },
  }));
writeFileSync(fileURLToPath(new URL("start.json", import.meta.url)), JSON.stringify(seen, null, 1));
const [{ gear, chest }] = seen;
console.log(stocks, Object.values(gear).filter(Boolean).join(" "), "|", JSON.stringify(chest));
