import { serveDrawings } from "../../scripts/drawings.mjs";
import { chromium } from "playwright-core";
const server = await serveDrawings("dist/drawings/");
const url = `http://127.0.0.1:${server.address().port}/rysunki/`;
const b = await chromium.launch({ args: ["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"] });
try { const p = await b.newPage({ viewport: { width: 1440, height: 420 } }); await p.goto(url); await p.waitForTimeout(2500);
  console.log("gaps", await p.evaluate(() => document.body.innerText.match(/Brakuje[^\n]*/g)), await p.locator("select").first().evaluate((s) => [...s.options].map((o) => o.value).join()));
  for (const map of ["forest", "wasteland", "forestLair", "forestPack3", "slope"]) for (const [n, t] of [["fiber", "włókno"], ["herb", "zioło"]]) {
    await p.locator("select").first().selectOption(map); await p.waitForTimeout(900);
    await p.evaluate((t) => { const h = [...document.querySelectorAll("h3")].find((e) => e.textContent === t); scrollTo(0, h.getBoundingClientRect().top + scrollY - 62); }, t); await p.waitForTimeout(500);
    await p.screenshot({ path: `.runs/correction-author/shots/pg-${n}-${map}.png` }); }
  const foot = await p.evaluate(() => { scrollTo(0, 1e7); return document.body.innerText.slice(-160); }); console.log(foot);
} finally { await b.close(); server.close(); }
