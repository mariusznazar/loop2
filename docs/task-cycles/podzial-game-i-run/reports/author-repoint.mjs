// Re-points the imports of names that leave game.js and run.js to the files they now live in.
// Usage: node .runs/author/repoint.mjs [--write]; prints each file it changes and the count.
import { execSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const MOVES = {
  game: {
    GameEvent: "run",
    NowAndNext: "now-next",
    NowLine: "now-next",
    NextLine: "now-next",
    RuleSigns: "run-readings",
    ruleSigns: "run-readings",
    nowAndNext: "run-readings",
    mapRunEnded: "run-end",
    resurrectionAt: "resurrection",
    resurrectionHasUse: "resurrection",
    teamAfterDeath: "resurrection",
    ResurrectionStock: "resurrection",
  },
  run: {
    mapRunEnded: "run-end",
    meetsSolving: "solving",
    solvingRequirements: "solving",
    SolvingRequirement: "solving",
    SolvingRequirementKind: "solving",
  },
};

const write = process.argv.includes("--write");
const files = execSync("git ls-files -- src balance scripts tests", {
  encoding: "utf8",
})
  .split("\n")
  .filter((f) => /\.(ts|tsx|mjs|js)$/.test(f));

const statement =
  /import\s+(type\s+)?\{([^}]*)\}\s*from\s*(["'])([^"']*?)\/(game|run)\.js\3;?/g;

function parseNames(body, allType) {
  return body
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .map((raw) => {
      const typed = allType || raw.startsWith("type ");
      const name = raw.replace(/^type\s+/, "");
      return { name, typed, raw: typed && !allType ? raw : raw };
    });
}

function render(names, prefix, target, quote) {
  const allType = names.every((n) => n.typed);
  const parts = names.map((n) =>
    allType ? n.name : n.typed ? `type ${n.name}` : n.name,
  );
  return `import ${allType ? "type " : ""}{ ${parts.join(", ")} } from ${quote}${prefix}/${target}.js${quote};`;
}

let changed = 0;
for (const file of files) {
  const text = readFileSync(file, "utf8");
  let out = text;
  const additions = {}; // target -> { prefix, quote, names[] }
  out = out.replace(statement, (whole, allType, body, quote, prefix, from) => {
    const names = parseNames(body, Boolean(allType));
    const stay = [];
    for (const n of names) {
      const target = MOVES[from][n.name];
      if (target === undefined) {
        stay.push(n);
        continue;
      }
      additions[target] ??= { prefix, quote, names: [] };
      if (!additions[target].names.some((m) => m.name === n.name))
        additions[target].names.push(n);
    }
    if (stay.length === names.length) return whole;
    const marker = `/*@@REPOINT ${from}@@*/`;
    return stay.length === 0
      ? marker
      : render(stay, prefix, from, quote) + marker;
  });
  if (out === text) continue;
  // Merge into an existing import of the target where one stands, else place it at the first marker.
  for (const [target, add] of Object.entries(additions)) {
    const existing = new RegExp(
      `import\\s+(type\\s+)?\\{([^}]*)\\}\\s*from\\s*(["'])${add.prefix.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\/${target}\\.js\\3;?`,
    );
    const found = out.match(existing);
    if (found) {
      const names = parseNames(found[2], Boolean(found[1]));
      for (const n of add.names)
        if (!names.some((m) => m.name === n.name)) names.push(n);
      out = out.replace(existing, render(names, add.prefix, target, found[3]));
    } else {
      const at = out.indexOf("/*@@REPOINT");
      // The marker stands at the end of the statement it replaced, or in its place: the new import
      // goes on a line of its own right after it.
      const line = render(add.names, add.prefix, target, add.quote);
      out = out.slice(0, at) + "/*@@NL@@*/" + line + out.slice(at);
    }
  }
  // A statement whose names all moved leaves its marker alone on its line: the line goes.
  out = out.replace(/^\/\*@@NL@@\*\/(.*)\/\*@@REPOINT (game|run)@@\*\/$/gm, "$1");
  out = out.replace(/^\/\*@@REPOINT (game|run)@@\*\/\r?\n/gm, "");
  out = out.replace(/\/\*@@NL@@\*\//g, "\n");
  out = out.replace(/\/\*@@REPOINT (game|run)@@\*\//g, "");
  changed += 1;
  console.log(file);
  if (write) writeFileSync(file, out);
}
console.log(`files: ${changed}`);
