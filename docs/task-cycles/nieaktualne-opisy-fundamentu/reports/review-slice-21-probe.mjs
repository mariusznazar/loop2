// Copies crafted names with the base and the head version of copyStaticFiles.
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { pathToFileURL } from "node:url";

const here = import.meta.dirname.replaceAll("\\", "/");
const versions = {
  base: "./old/static-files.mjs",
  head: "../../scripts/static-files.mjs",
};
const names = [
  "a#b",
  "a%b",
  "a%41b",
  "..%2f..%2fescape",
  "..%5c..%5cescape",
  "%2e%2e",
  "a b",
  "za\u017c\u00f3\u0142\u0107",
  "a%00b",
  "a%23b#%3f",
];
const dirs = [
  ["src/browser", ".css", ""],
  ["assets/fonts", ".woff2", "fonts"],
  ["assets/icons", ".svg", "icons"],
];
for (const [version, file] of Object.entries(versions)) {
  const { copyStaticFiles } = await import(file);
  for (const name of names) {
    // The root itself holds marks, as the directory of a checkout may.
    const base = `${here}/tree #%41`;
    rmSync(base, { recursive: true, force: true });
    for (const [dir, ending] of dirs) {
      mkdirSync(`${base}/${dir}`, { recursive: true });
      writeFileSync(`${base}/${dir}/${name}${ending}`, dir + name);
    }
    mkdirSync(`${base}/node_modules/three`, { recursive: true });
    writeFileSync(`${base}/node_modules/three/LICENSE`, "L");
    const root = pathToFileURL(`${base}/`);
    let result;
    try {
      await copyStaticFiles(root, new URL("dist/p/", root));
      const count = readdirSync(`${base}/dist`, {
        recursive: true,
        withFileTypes: true,
      }).filter((entry) => entry.isFile()).length;
      const whole = dirs.every(([dir, ending, target]) => {
        const path = `${base}/dist/p/${target}/${name}${ending}`;
        return existsSync(path) && readFileSync(path, "utf8") === dir + name;
      });
      result = whole && count === 4 ? "whole, nothing else" : "WRONG";
    } catch (error) {
      result = `fails ${error.code ?? error.name}`;
    }
    console.log(version, JSON.stringify(name), result);
    rmSync(base, { recursive: true, force: true });
  }
}
