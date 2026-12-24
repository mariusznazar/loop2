import { serveDrawings } from "../../scripts/drawings.mjs";
import { chromium } from "playwright-core";
const server = await serveDrawings("dist/drawings/");
const url = `http://127.0.0.1:${server.address().port}/rysunki/`;
const b = await chromium.launch({ args: ["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"] });
try {
  for (const [name, viewport] of [["wide", { width: 1280, height: 900 }], ["phone", { width: 360, height: 740 }]]) {
    const p = await b.newPage({ viewport }); const msgs = [];
    p.on("console", m => msgs.push(m.text())); p.on("pageerror", e => msgs.push(String(e)));
    await p.goto(url); await p.waitForTimeout(3000);
    const h = await p.evaluate(() => [...document.querySelectorAll("h2,h3")].map(e => [e.textContent, Math.round(e.getBoundingClientRect().top + scrollY)]));
    const gaps = await p.evaluate(() => document.body.innerText.match(/Brakuje[^\n]*/g));
    console.log(name, JSON.stringify(h), "gaps", gaps, "console", msgs, "sideways", await p.evaluate(() => document.documentElement.scrollWidth > innerWidth));
    if (name === "wide") { for (const [i,t] of ["patyk","jagoda","mech","pył","ognisko"].entries()) { const y = h.find(([x]) => x.toLowerCase().includes(t.toLowerCase()))?.[1]; console.log(t, y); if (y === undefined) continue; await p.evaluate(v => scrollTo(0, v - 10), y); await p.waitForTimeout(700); await p.screenshot({ path: `.runs/author/page-${i}.png` });
      if (i > 2) { await p.waitForTimeout(370); const a = await p.screenshot(); await p.waitForTimeout(330); const c = await p.screenshot(); console.log(t, "moves", !a.equals(c)); } } }
    await p.close();
  }
} finally { await b.close(); server.close(); }
