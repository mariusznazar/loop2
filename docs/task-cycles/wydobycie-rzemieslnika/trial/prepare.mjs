// Builds the character `progression` measures „Zbocze — żleb” with and writes it to character.json beside this file:
// `node <this file> <directory of saved results>` from the worktree's root, with the game built. With `pit` after the
// directory: the character of the working „Zbocze — odkrywka” of working-pit.mjs, to character-pit.json; with `rung` that of „Zbocze — żleb II”, to character-rung.json.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
const at = (file) => import(pathToFileURL(`${process.cwd()}/${file}`));
const { measureProgression } = await at("balance/progression.mjs");
const { withThreads } = await at("balance/threads.mjs");
const { takeFingerprint } = await at("balance/fingerprint.mjs");
const { savedRecords } = await at("balance/lines.mjs");
const [, , saved, which] = process.argv;
const { PIT, pitOverlay } = await import("./working-pit.mjs");
const [mapId, file] = { pit: [PIT, "character-pit.json"], rung: ["slopeGully2", "character-rung.json"] }[which] ?? ["slopeGully", "character.json"];
const overlays = which === "pit" ? [await pitOverlay()] : [];
const { applyOverlay } = await at("balance/overlay.mjs");
overlays.forEach(applyOverlay);
const { keyOf } = await takeFingerprint();
const result = await withThreads({ threads: 2, overlays }, (measure) =>
  measureProgression({
    mapIds: [mapId],
    tuningSeeds: [1, 2, 3, 4, 5],
    atOnce: 2,
    quick: {
      count: measure.count,
      keyOf,
      lastBest: JSON.parse(readFileSync(`${saved}/last-best.json`, "utf8")),
      read: savedRecords(saved),
    },
  }),
);
const [map] = result.maps;
writeFileSync(fileURLToPath(new URL(file, import.meta.url)), JSON.stringify(map, null, 1));
console.log(JSON.stringify(result.numbers), JSON.stringify(map.practiceIn));
