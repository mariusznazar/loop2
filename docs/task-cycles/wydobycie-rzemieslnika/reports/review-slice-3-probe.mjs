// Run from a worktree of 53e63d9e after `npm run build`: node <this file> <worktree root>
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const root = process.argv[2];
const load = async (path) => import(pathToFileURL(join(root, path)).href);
const { loadSavedGame } = await load("dist/browser/sim/saved-game.js");
const { DOCUMENT } = await load("tests/sim/saved-game-fixture.mjs");

const set = (value) => (run) => (run.extractionRandom = value);
const cases = {
  unchanged: () => {},
  absent: (run) => delete run.extractionRandom,
  inherited: (run) => {
    delete run.extractionRandom;
    Object.setPrototypeOf(run, { extractionRandom: 5 });
  },
  getterThrows: (run) =>
    Object.defineProperty(run, "extractionRandom", {
      enumerable: true,
      get: () => {
        throw new Error("boom");
      },
    }),
  undefinedValue: set(undefined),
  nullValue: set(null),
  text: set("1"),
  boolean: set(true),
  boxed: set(new Number(1)),
  valueOf: set({ valueOf: () => 1 }),
  list: set([1]),
  bigint: set(1n),
  nan: set(NaN),
  infinity: set(Infinity),
  negative: set(-1),
  fraction: set(1.5),
  twoTo32: set(2 ** 32),
  max: set(2 ** 32 - 1),
  zero: set(0),
};
for (const [name, change] of Object.entries(cases)) {
  const document = structuredClone(DOCUMENT);
  change(document.game.run);
  try {
    const result = loadSavedGame(document);
    console.log(name, result.ok ? "loaded" : result.reason);
  } catch (error) {
    console.log(name, "THREW", error.message);
  }
}
