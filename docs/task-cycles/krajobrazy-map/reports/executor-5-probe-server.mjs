import { build } from "esbuild";
import { createServer } from "node:http";
import { readFile, writeFile } from "node:fs/promises";
const d = ".runs/executor-5";
const roots = { new: d + "/../../src/browser", base: d + "/base/src/browser", equal: d + "/equal/src/browser" };
for (const [name, root] of Object.entries(roots)) {
  await build({ entryPoints: [d + "/probe.ts"], outfile: `${d}/web/${name}.js`, bundle: true, format: "esm", alias: { "@v": root }, define: { OLD: String(name === "base") }, logLevel: "error" });
  await writeFile(`${d}/web/${name}.html`, `<!doctype html><link rel=stylesheet href=/tokens.css><body><script type=module src=/${name}.js></script>`);
}
const types = { js: "text/javascript", css: "text/css", html: "text/html", png: "image/png" };
createServer(async (q, r) => { try { const p = q.url.split("?")[0]; const b = await readFile(d + "/web" + p); r.setHeader("content-type", types[p.split(".").pop()] ?? "text/plain"); r.end(b); } catch { r.statusCode = 404; r.end(); } }).listen(0, "127.0.0.1", function () { console.log("port " + this.address().port); });
