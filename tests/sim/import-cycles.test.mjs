// No files of the simulation depend on each other in a circle. Only the imports left in the running
// code count: each file is compiled alone with the options the game is built with, which
// drops an import of types, however it is written.
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join, posix } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));
const SIM = join(ROOT, "src", "browser", "sim");
const OPTIONS = ts.parseJsonConfigFileContent(
  ts.readConfigFile(join(ROOT, "tsconfig.browser.json"), ts.sys.readFile)
    .config,
  ts.sys,
  ROOT,
).options;

/** The files the compiled `source` of the file `name` imports; a fault for one that `files` lack. */
function importsOf(name, files) {
  const compiled = ts.transpileModule(files[name], {
    compilerOptions: OPTIONS,
    fileName: name,
  }).outputText;
  return ts
    .preProcessFile(compiled, true, true)
    .importedFiles.map(({ fileName }) => fileName)
    .filter((specifier) => specifier.startsWith("."))
    .map((specifier) => {
      const path = posix.join(posix.dirname(name), specifier);
      const target = path.replace(/\.js$/, ".ts");
      assert.ok(target in files, `${name} imports ${specifier}, no such file`);
      return target;
    });
}

/**
 * The groups of files that depend on each other in a circle, each with its files and every import
 * between two of them. `files` maps a path below the simulation to its source.
 */
function circles(files) {
  const imports = new Map(
    Object.keys(files)
      .sort()
      .map((name) => [name, [...new Set(importsOf(name, files))].sort()]),
  );
  const reached = new Map();
  const reachedFrom = (start) => {
    if (!reached.has(start)) {
      const seen = new Set();
      const next = [...imports.get(start)];
      while (next.length > 0) {
        const name = next.pop();
        if (seen.has(name)) continue;
        seen.add(name);
        next.push(...imports.get(name));
      }
      reached.set(start, seen);
    }
    return reached.get(start);
  };
  const grouped = new Set();
  const groups = [];
  for (const name of imports.keys()) {
    if (grouped.has(name)) continue;
    const group = [...imports.keys()].filter(
      (other) =>
        other === name ||
        (reachedFrom(name).has(other) && reachedFrom(other).has(name)),
    );
    group.forEach((member) => grouped.add(member));
    if (group.length === 1) continue;
    groups.push({
      files: group,
      imports: group.flatMap((from) =>
        imports
          .get(from)
          .filter((to) => group.includes(to))
          .map((to) => `${from} -> ${to}`),
      ),
    });
  }
  return groups;
}

/** The message of a failure: each group's files and the imports between them. */
function report(groups) {
  return groups
    .map(
      (group) =>
        `these files depend on each other in a circle: ${group.files.join(", ")}\n` +
        group.imports.join("\n"),
    )
    .join("\n\n");
}

test("files that import each other in a circle are named with every import between them", () => {
  const groups = circles({
    "a.ts": 'import { b } from "./data/b.js";\nexport const a = () => b;',
    "data/b.ts": 'import { c } from "../c.js";\nexport const b = () => c;',
    "c.ts":
      'import { a } from "./a.js";\nimport { b } from "./data/b.js";\nexport const c = () => [a, b];',
    "outside.ts": 'import { a } from "./a.js";\nexport const d = () => a;',
  });

  assert.equal(
    report(groups),
    [
      "these files depend on each other in a circle: a.ts, c.ts, data/b.ts",
      "a.ts -> data/b.ts",
      "c.ts -> a.ts",
      "c.ts -> data/b.ts",
      "data/b.ts -> c.ts",
    ].join("\n"),
  );
});

test("an import of types alone closes no circle, however it is written", () => {
  const back = [
    'import type { A } from "./a.js";\nexport const b: A = 1;',
    'import { type A } from "./a.js";\nexport const b: A = 1;',
    'import { A } from "./a.js";\nexport const b: A = 1;',
    'export const b: import("./a.js").A = 1;',
  ];
  for (const source of back)
    assert.deepEqual(
      circles({
        "a.ts":
          'import { b } from "./b.js";\nexport type A = number;\nexport const a = () => b;',
        "b.ts": source,
      }),
      [],
      source,
    );
});

test("no files of the simulation depend on each other in a circle", () => {
  // invariant: simulation-import-cycles
  const files = Object.fromEntries(
    readdirSync(SIM, { recursive: true })
      .map((name) => String(name).replaceAll("\\", "/"))
      .filter((name) => name.endsWith(".ts"))
      .map((name) => [name, readFileSync(join(SIM, name), "utf8")]),
  );
  // the files of game data are among those read
  assert.ok("data/items.ts" in files);

  const groups = circles(files);

  assert.equal(groups.length, 0, report(groups));
});
