// Draws the catalog of the built game with the real stylesheets in Chromium and measures a long name.
import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { chromium } from "playwright-core";
import { createCharacter, newGame } from "./dist/browser/sim/game.js";
globalThis.window = { innerWidth: 360, addEventListener() {}, removeEventListener() {} , matchMedia: () => ({matches:true})};
globalThis.document = { documentElement: { clientWidth: 360 } };
const { MapCatalog } = await import("./dist/browser/view/map-catalog.js");
const css = ["tokens", "styles", "maps-screen", "character-portrait", "standing-figure"].map((n) => readFileSync(`src/browser/${n}.css`, "utf8")).join("\n");
const measure = eval(readFileSync("../../../.claude/skills/loop2-play/phone-measure.js", "utf8").replace(/^\/\/.*$/gm, "").trim().replace(/;$/, ""));
let s = createCharacter(newGame(), process.argv[2] ?? "K".repeat(60)).state;
s = createCharacter(s, "Ola").state;
const c = s.team.characters;
const browser = await chromium.launch({ headless: true });
for (const [w, h] of [[360, 740], [1280, 720]]) for (const tab of ["krainy", "postep"]) for (const viewerId of [null, c[0].id]) {
  globalThis.window.innerWidth = w; globalThis.document.documentElement.clientWidth = w;
  const html = renderToString(createElement(MapCatalog, { solvedMaps: ["forestEdge"], archetypes: [], tab, query: "", onTab() {}, onQuery() {}, recordOf: () => null, who: { characters: c, viewerId, onViewer() {} } }));
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  await page.setContent(`<!doctype html><style>${css}</style><body><main class="app-main"><div class="screen maps-screen card-stack">${html}</div></main>`);
  const m = await measure(page);
  console.log(w, tab, viewerId === null ? "team" : "character", "page scrollWidth", await page.evaluate(() => document.documentElement.scrollWidth), "sideways", m.scrollsToTheSide, "over", JSON.stringify(m.textOverItsFrame.slice(0, 4)));
  await page.close();
}
await browser.close();
