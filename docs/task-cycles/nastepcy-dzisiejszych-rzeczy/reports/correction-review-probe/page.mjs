import { chromium } from "playwright-core"; import { buildDrawings, serveDrawings } from "./scripts/drawings.mjs"; import { pathToFileURL } from "node:url";
await buildDrawings(pathToFileURL(process.cwd()+"/"));
const server = await serveDrawings(process.cwd().replaceAll("\\","/")+"/dist/drawings/");
const url = `http://127.0.0.1:${server.address().port}/rysunki/`;
const b = await chromium.launch({ args: ["--use-angle=d3d11","--enable-gpu","--ignore-gpu-blocklist"] });
try { const p = await b.newPage({ viewport: { width: 1440, height: 420 } }); const logs=[]; p.on("console",m=>logs.push(m.text())); p.on("pageerror",e=>logs.push(String(e)));
 await p.goto(url); await p.waitForTimeout(2500);
 const r = await p.evaluate(() => { const o={}; for (const h of document.querySelectorAll("h3")) if (["w\u0142\u00f3kno","zio\u0142o"].includes(h.textContent)) o[h.textContent.length+h.textContent[0]]=h.parentElement.innerText.replace(/\n/g,"|"); return { o, gaps: document.body.innerText.match(/[Bb]rakuje[^\n]*/g), foot: document.querySelector(".drawings-foot").innerText, width: document.documentElement.scrollWidth, credits: document.body.innerText.includes("Autorzy") }; });
 console.log(JSON.stringify(r).replace(/[^\x20-\x7e]/g,"?"), JSON.stringify(logs).slice(0,400));
 for (const [n,t] of [["fiber","w\u0142\u00f3kno"],["herb","zio\u0142o"]]) { await p.evaluate((t)=>{const h=[...document.querySelectorAll("h3")].find(e=>e.textContent===t);scrollTo(0,h.getBoundingClientRect().top+scrollY-62)},t); await p.waitForTimeout(600); await p.screenshot({path:`../pg-${n}.png`}); }
} finally { await b.close(); server.close(); }
