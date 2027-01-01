import { test } from "node:test";
import { writeFileSync } from "node:fs";
import { HINTS } from "../../dist/browser/sim/data/hints.js";
import { advanceJourney, setJourneyPaused } from "../../dist/browser/sim/journey.js";
import { journeyTile } from "../../dist/browser/sim/journey-tiles.js";
import { startJourney } from "../../dist/browser/sim/journey.js";
import { newJourneyWorld } from "../../dist/browser/sim/journey-world.js";
import { withSaveTime } from "../../dist/browser/sim/game.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { withLocalGame } from "./local-game.mjs";
import { knownGame } from "./known-game.mjs";
import { always, atCamp, T, tripProgram } from "../sim/journey-fixture.mjs";
const shown = (s) => ({ ...s, hints: { shown: Object.keys(HINTS), restored: false } });
let border, state;
const seen = {};
// A walk of the game itself, kept at the last minute before a step into another land.
outer: for (let seed = 1; seed < 400; seed++) {
  let s = startJourney(shown(atCamp(tripProgram({}, always({ kind: "wander" })))), { characterId: 1 }, T + seed).state;
  s = { ...s, journey: { ...s.journey, seed, world: newJourneyWorld(seed) } };
  for (let m = 0; m < 120; m++) {
    const n = advanceJourney(setJourneyPaused(s, false).state, 1).state;
    const a = s.journey.character.at, b = n.journey.character.at;
    if (n.journey.death) break;
    const x = journeyTile(seed, a).land, y = journeyTile(seed, b).land;
    if (x !== y) {
      const held = setJourneyPaused(s, true).state;
      const read = loadSavedGame(JSON.parse(JSON.stringify(savedGame(withSaveTime(held, Date.now())))));
      seen[JSON.stringify(read).slice(0, 80)] = 1;
      border = { seed, m, a, b, x, y }; state = held; break outer;
    }
    s = n;
  }
}
console.log("border", JSON.stringify(border), Object.keys(seen));
let p1, p2;
const game = withLocalGame(async () => {
  p1 = await game.newPlayer(); await p1.putState(state);
  p2 = await game.newPlayer(); await p2.putState(knownGame());
});
const withPage = async (player, body) => game.onPage({ layout: "computer" }, async ({ context }) => {
  const c = await context.browser().newContext({ viewport: { width: 1280, height: 720 }, ignoreHTTPSErrors: true, storageState: await player.cookies() });
  const page = await c.newPage(); page.on("console", (m) => { if (/uncaught|kind=/.test(m.text())) console.log("console", m.text()); });
  try { await body(page); } finally { await c.close(); }
});
test.skip("race", async () => withPage(p1, async (page) => {
  const html = "data:text/html,<script>window.low=9e15;const f=()=>{low=Math.min(low,Date.now())};f();setInterval(f,1)</script>";
  for (const order of ["old", "new"]) { let bad = 0;
    for (let i = 0; i < 60; i++) {
      const c = await page.context().browser().newContext(); const q = await c.newPage();
      if (order === "old") { await q.goto(html); await q.clock.install(); }
      else { await q.goto("about:blank"); await q.clock.install(); await q.goto(html); }
      await q.waitForTimeout(40);
      if (await q.evaluate(() => window.low) < 1e12) bad++;
      await c.close(); }
    console.log("race", order, bad, "of 60"); }
}));
test("journey step", async () => withPage(p1, async (page) => {
  const address = `${game.origin()}/#/postac/1/podroz`;
  await page.goto(`${game.origin()}/`); await page.locator(".game-view").waitFor();
  await page.goto("about:blank"); await page.clock.install(); await page.goto(address);
  await page.getByRole("button", { name: "Wznów" }).waitFor();
  await page.locator(".scene canvas").waitFor();
  const text = () => page.evaluate(() => document.querySelector(".journey-screen").innerText.slice(0, 160).replace(/\n/g, " | "));
  console.log("before", await text(), await page.evaluate(() => Date.now()) - Date.now());
  await page.clock.pauseAt(new Date(Date.now() + 60000));
  await page.getByRole("button", { name: "Wznów" }).click();
  const sizes = [];
  for (let i = 0; i < 60; i++) { await page.clock.runFor(50);
    const b = await page.locator(".scene").screenshot(i % 10 === 9 ? { path: `.runs/j${i}.png` } : {}); sizes.push(b.length); }
  console.log("sizes", sizes.join(" ")); console.log("after", await text());
  await page.clock.resume();
}));
test.skip("held clock", async () => withPage(p2, async (page) => {
  await page.goto(`${game.origin()}/#/przejscie`); await page.locator(".game-view").waitFor();
  console.log("url", page.url());
  await page.getByRole("link", { name: "Siedziba" }).first().click();
  const address = page.url(); const before = (await p2.readSave()).game;
  await page.goto("about:blank"); await page.clock.install(); await page.goto(address);
  const back = page.getByRole("link", { name: "Wróć do przejścia" }); await back.waitFor();
  await page.clock.pauseAt(new Date(Date.now() + 60000)); await back.click();
  await page.locator(".scene canvas").waitFor();
  await page.getByRole("button", { name: "Wznów" }).click();
  await page.clock.runFor(2300); await page.waitForTimeout(400);
  const a = await page.locator(".scene").screenshot(); const t1 = await page.evaluate(() => performance.now());
  await page.waitForTimeout(1000);
  const b = await page.locator(".scene").screenshot(); const t2 = await page.evaluate(() => performance.now());
  await page.clock.resume(); await page.waitForTimeout(3000);
  const after = (await p2.readSave()).game;
  console.log("equal", a.equals(b), t1 === t2, "chest same", JSON.stringify(before.team.chest) === JSON.stringify(after.team.chest), JSON.stringify(before.camp).slice(0, 200), JSON.stringify(after.camp).slice(0, 200), before.savedAtMs, after.savedAtMs);
}));
