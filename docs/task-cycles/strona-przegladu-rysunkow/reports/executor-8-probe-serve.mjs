import { createServer } from "node:http"; import { readFileSync } from "node:fs"; import { build } from "esbuild";
await build({ entryPoints: [".runs/executor-8/probe.ts"], bundle: true, format: "esm", outfile: ".runs/executor-8/probe.js" });
createServer((q, r) => { const u = q.url.split("?")[0];
  const f = u === "/" ? null : u === "/probe.js" ? ".runs/executor-8/probe.js" : u === "/tokens.css" ? "src/browser/tokens.css" : /^\/sprites\/[\w-]+\.png$/.test(u) ? "assets" + u : undefined;
  if (f === undefined) { r.writeHead(404); return r.end(); }
  r.setHeader("content-type", f === null ? "text/html" : f.endsWith("js") ? "text/javascript" : f.endsWith("css") ? "text/css" : "image/png");
  r.end(f === null ? '<!doctype html><link rel=stylesheet href=/tokens.css><body><script type=module src=/probe.js></script>' : readFileSync(f)); }).listen(0, "127.0.0.1", function () { console.log("PORT " + this.address().port); });
