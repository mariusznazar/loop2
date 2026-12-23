// The compiled modules of the drawings page for a test file. `npm run build` leaves the page's
// sources out, so each test process compiles `tsconfig.drawings.json` into a directory of its own,
// which goes when the process ends: tests that run at the same time never share a half-written file.
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));
mkdirSync(join(root, ".runs"), { recursive: true });
const directory = mkdtempSync(join(root, ".runs", "drawings-modules-"));
process.on("exit", () => rmSync(directory, { recursive: true, force: true }));

const compiled = spawnSync(
  process.execPath,
  [
    join(root, "node_modules/typescript-compiler/bin/tsc"),
    "-p",
    "tsconfig.drawings.json",
    "--outDir",
    directory,
  ],
  { cwd: root, encoding: "utf8" },
);
if (compiled.status !== 0)
  throw new Error(
    `The drawings page did not compile:\n${compiled.stdout}${compiled.stderr}`,
  );

/** The address of the directory that holds `drawings/`, `view/` and `sim/`. */
export const DRAWINGS_MODULES = pathToFileURL(`${directory}/`);
