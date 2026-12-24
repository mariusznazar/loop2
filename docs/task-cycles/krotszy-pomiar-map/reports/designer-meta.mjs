import { createRequire } from "node:module";
const require = createRequire("<main checkout>/package.json");
const { buildSync } = require("esbuild");
const root = process.cwd();
const { metafile, warnings } = buildSync({ absWorkingDir: root, entryPoints: ["src/browser/sim/game.ts", "src/browser/sim/loop.ts", "src/browser/sim/trip.ts", "src/browser/sim/run-record.ts"], bundle: true, write: false, metafile: true, format: "esm", outdir: "x", logLevel: "silent" });
const names = Object.keys(metafile.inputs);
console.log(names.length, warnings.length, names.filter((n) => n.includes("saved-game") || n.includes("carried") || n.includes("landscape")).join(" "));
console.log(JSON.stringify(metafile.inputs["src/browser/sim/data/maps.ts"]));
