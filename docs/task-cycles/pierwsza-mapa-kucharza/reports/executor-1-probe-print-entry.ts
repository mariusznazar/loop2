// Throwaway probe: prints the actions table with its keys and the composed maps as JSON,
// so that the output before and after the move can be compared byte for byte.
import { writeFileSync } from "node:fs";
import { ACTIONS } from "../../src/browser/sim/data/actions.ts";
import { MAPS } from "../../src/browser/sim/data/maps.ts";

const dir = process.env.PRINT_DIR as string;
writeFileSync(
  `${dir}/actions.json`,
  JSON.stringify({ keys: Object.keys(ACTIONS), actions: ACTIONS }),
);
writeFileSync(`${dir}/maps.json`, JSON.stringify(MAPS));
