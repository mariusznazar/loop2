// Compare each moved function, its comment included, between the base and the change.
const ts = require(process.cwd() + "/node_modules/typescript");
const fs = require("fs");
const read = (file, name) => {
  const text = fs.readFileSync(file, "utf8");
  const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true);
  const node = source.statements.find((s) => ts.isFunctionDeclaration(s) && s.name.text === name);
  return text.slice(node.getFullStart(), node.getEnd()).replace(/^\n+/, "");
};
const base = ".runs/author/base/src/browser/sim/", sim = "src/browser/sim/";
for (const [name, from, to] of [
  ["buyBranch", "skills.ts", "branch-ranks.ts"],
  ["takeBackBranch", "skills.ts", "branch-ranks.ts"],
  ["isObject", "programs.ts", "program-lookup.ts"],
  ["sameData", "programs.ts", "program-lookup.ts"],
  ["programById", "programs.ts", "program-lookup.ts"],
  ["keptPieceByPiece", "pieces.ts", "piece-keeping.ts"],
]) {
  const before = read(base + from, name), after = read(sim + to, name);
  console.log(name, before === after ? "identical" : "DIFFERS", before.length);
}
