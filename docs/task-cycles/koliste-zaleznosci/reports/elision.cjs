// Compare the imports the new test counts with the imports the built game keeps.
const ts = require(process.cwd() + "/node_modules/typescript");
const fs = require("fs"), path = require("path");
const root = "src/browser/sim";
const options = ts.parseJsonConfigFileContent(ts.readConfigFile("tsconfig.sim.json", ts.sys.readFile).config, ts.sys, process.cwd()).options;
const deps = (t) => [...new Set(ts.preProcessFile(t, true, true).importedFiles.map((i) => i.fileName))].sort().join(" ");
let n = 0, differ = 0;
for (const name of fs.readdirSync(root, { recursive: true }).map(String).filter((f) => f.endsWith(".ts"))) {
  const mine = ts.transpileModule(fs.readFileSync(path.join(root, name), "utf8"), { compilerOptions: options, fileName: name }).outputText;
  const built = fs.readFileSync(path.join("dist/browser/sim", name.replace(/\.ts$/, ".js")), "utf8");
  n++;
  if (deps(mine) !== deps(built)) { differ++; console.log(name, "|", deps(mine), "|", deps(built)); }
}
console.log("files", n, "differ", differ);
