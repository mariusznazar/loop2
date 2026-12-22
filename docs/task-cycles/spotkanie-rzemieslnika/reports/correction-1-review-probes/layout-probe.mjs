// Lays out the body row's rules from base and head at several widths in headless Chrome.
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
const root = process.argv[2], out = process.argv[3];
const show = (sha, f) => execFileSync("git", ["-C", root, "show", `${sha}:src/browser/${f}`], { encoding: "utf8", maxBuffer: 1e8 });
const html = show("8eb90e6e", "index.html");
const sheets = [...html.matchAll(/<link\b[^>]*>/g)].map((m) => m[0]).filter((t) => /rel="stylesheet"/.test(t)).map((t) => /href="\/([^"]+)"/.exec(t)[1]);
const cell = (n) => `<button type="button" class="button value-cell"><span class="value-cell-name">${n}</span><span class="value-cell-number">50</span><span class="value-cell-note">bez ognia 120 min</span></button>`;
const body = (four) => `<div class="body-row"><div class="body-cells${four ? "" : " three"}"><div class="body-cell-pair">${cell("Temperatura")}${cell("Sytość")}</div><div class="body-cell-pair">${cell("Zdrowie")}${four ? cell("Energia natury") : ""}</div></div></div>`;
const docs = [];
for (const sha of ["1d9176f5", "8eb90e6e"]) {
  const css = sheets.map((s) => show(sha, s)).join("\n");
  for (const four of [false, true])
    for (const [w, inner] of [[1280, 706], [1281, 500], [1600, 706], [1279, 600], [360, 344], [320, 296]])
      docs.push({ sha, four, w, inner, doc: `<!doctype html><html><head><style>${css}</style></head><body><div style="width:${inner}px">${body(four)}</div></body></html>` });
}
const page = `<!doctype html><meta charset=utf-8><pre id=o></pre><script>const D=${JSON.stringify(docs).replaceAll("<", "\\u003c")};(async()=>{const o=[];for(const d of D){const f=document.createElement("iframe");f.style.cssText="border:0;height:600px;width:"+d.w+"px";const p=new Promise(r=>f.onload=r);f.srcdoc=d.doc;document.body.append(f);await p;const r=n=>Math.round(n*100)/100;const base=f.contentDocument.querySelector(".body-cells").getBoundingClientRect();o.push([d.sha,d.four?"mage":"craft",d.w,d.inner,...[...f.contentDocument.querySelectorAll("button")].map(b=>{const q=b.getBoundingClientRect();return [r(q.x-base.x),r(q.y-base.y),r(q.width),r(q.height)].join("/")}),"rowH="+r(base.height)].join(" "));f.remove()}document.getElementById("o").textContent="BEGIN\\n"+o.join("\\n")+"\\nEND"})()</script>`;
const file = resolve(out, "layout-probe.html");
writeFileSync(file, page);
const dom = execFileSync("the installed browser", ["--headless=new", "--disable-gpu", `--user-data-dir=${resolve(out, "chrome")}`, "--virtual-time-budget=15000", "--dump-dom", "file:///" + file.replaceAll("\\", "/")], { encoding: "utf8", maxBuffer: 1e9 });
console.log(/BEGIN[\s\S]*?\nEND/.exec(dom.replaceAll("\r", ""))?.[0] ?? "no result");
