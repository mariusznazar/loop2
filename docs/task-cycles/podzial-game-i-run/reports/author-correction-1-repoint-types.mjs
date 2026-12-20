// Re-points the imports of the ten types that src/browser/sim/types.ts re-exported to the files they
// live in. Usage: node repoint-types.mjs [--write]; prints each file it changes and the count.
import { execSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { posix } from "node:path";

// The name and the file it lives in, relative to the directory of the simulation.
const MOVES = {
  ArchetypeId: "data/archetypes",
  CountedWeaponId: "data/items",
  ItemId: "data/items",
  WeaponId: "data/items",
  CreatureId: "data/creatures",
  GearSlot: "data/gear",
  MapId: "data/maps",
  Piece: "pieces",
  ResourceId: "data/resources",
  Traits: "data/traits",
};

const write = process.argv.includes("--write");
const files = execSync("git ls-files -- src balance scripts tests", {
  encoding: "utf8",
})
  .split("\n")
  .filter((f) => /\.(ts|tsx|mjs|js)$/.test(f));

const anyImport = /import\s+(type\s+)?\{([^}]*)\}\s*from\s*(["'])([^"']+)\3;?/g;

function parseNames(body, allType) {
  return body
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .map((raw) => ({
      name: raw.replace(/^type\s+/, ""),
      typed: allType || raw.startsWith("type "),
    }));
}

function render(names, spec, quote) {
  const allType = names.every((n) => n.typed);
  const parts = names.map((n) =>
    allType ? n.name : n.typed ? `type ${n.name}` : n.name,
  );
  return `import ${allType ? "type " : ""}{ ${parts.join(", ")} } from ${quote}${spec}${quote};`;
}

/** The path a relative specifier of `file` resolves to, without its extension. */
function resolved(file, spec) {
  if (!spec.startsWith(".")) return null;
  return posix.join(posix.dirname(file), spec).replace(/\.js$/, "");
}

function specifier(file, target) {
  let rel = posix.relative(posix.dirname(file), target) + ".js";
  if (!rel.startsWith(".")) rel = "./" + rel;
  return rel;
}

let changed = 0;
for (const file of files) {
  if (file === "src/browser/sim/types.ts") continue;
  const text = readFileSync(file, "utf8");
  const additions = {}; // resolved target -> names
  let out = text.replace(anyImport, (whole, allType, body, quote, spec) => {
    const at = resolved(file, spec);
    if (at === null || !/(^|\/)(src|dist)\/browser\/sim\/types$/.test(at))
      return whole;
    const simDir = posix.dirname(at);
    const names = parseNames(body, Boolean(allType));
    const stay = [];
    for (const n of names) {
      const target = MOVES[n.name];
      if (target === undefined) {
        stay.push(n);
        continue;
      }
      const abs = posix.join(simDir, target);
      additions[abs] ??= { quote, names: [] };
      if (!additions[abs].names.some((m) => m.name === n.name))
        additions[abs].names.push(n);
    }
    if (stay.length === names.length) return whole;
    const marker = "/*@@TYPES@@*/";
    return stay.length === 0 ? marker : render(stay, spec, quote) + marker;
  });
  if (out === text) continue;
  for (const [abs, add] of Object.entries(additions)) {
    let merged = false;
    out = out.replace(anyImport, (whole, allType, body, quote, spec) => {
      if (merged || resolved(file, spec) !== abs) return whole;
      merged = true;
      const names = parseNames(body, Boolean(allType));
      for (const n of add.names)
        if (!names.some((m) => m.name === n.name)) names.push(n);
      return render(names, spec, quote);
    });
    if (!merged) {
      const at = out.indexOf("/*@@TYPES@@*/");
      const line = render(add.names, specifier(file, abs), add.quote);
      out = out.slice(0, at) + "/*@@NL@@*/" + line + out.slice(at);
    }
  }
  out = out.replace(/^\/\*@@NL@@\*\/(.*)\/\*@@TYPES@@\*\/$/gm, "$1");
  out = out.replace(/^\/\*@@TYPES@@\*\/\r?\n/gm, "");
  out = out.replace(/\/\*@@NL@@\*\//g, "\n");
  out = out.replace(/\/\*@@TYPES@@\*\//g, "");
  changed += 1;
  console.log(file);
  if (write) writeFileSync(file, out);
}
console.log(`files: ${changed}`);
