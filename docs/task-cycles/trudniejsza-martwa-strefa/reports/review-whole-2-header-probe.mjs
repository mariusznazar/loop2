import { test } from "node:test";
import { writeFileSync } from "node:fs";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { send, setPaused } from "../../dist/browser/sim/game.js";
import { knownTeam } from "./known-game.mjs";
import { openGame, settled, withLocalGame } from "./local-game.mjs";
const game = withLocalGame();
const read = (page) => page.evaluate(() => {
  const h = document.querySelector(".run-header");
  const tops = [...h.children].map((e) => [e.textContent.slice(0, 40), Math.round(e.getBoundingClientRect().top + e.getBoundingClientRect().height / 2)]);
  return { height: Math.round(h.getBoundingClientRect().height), tops };
});
const set = (page, minute, suffix, narrow, name) => page.evaluate(([minute, suffix, narrow, name]) => {
  document.body.style.paddingRight = narrow ? "15px" : "";
  const h = document.querySelector(".run-header");
  h.querySelector(".run-header-back").textContent = "\u2190 " + name;
  h.querySelector(".run-header-clock").textContent = "Minuta " + minute + suffix;
  const walk = document.createTreeWalker(h.querySelector(".run-header-solving"), NodeFilter.SHOW_TEXT);
  for (let n = walk.nextNode(); n; n = walk.nextNode())
    n.data = n.data.replace(/\b\d+\/(\d+)/, (_, r) => Math.max(1, Math.floor(r / 2)) + "/" + r);
  return h.querySelector(".run-header-solving").textContent;
}, [minute, suffix, narrow, name]);
test("header", async () => {
  const player = await game.newPlayer();
  const out = [];
  const ids = Object.keys(MAPS).filter((id) => Object.keys(MAPS[id].solving).length > 1);
  for (const mapId of ids) {
    await player.putState(setPaused(send(knownTeam(), { mapId, characterId: 1 }, 0).state, true).state);
    await game.onPage({ layout: "computer", player }, async ({ page }) => {
      await openGame(page, game.origin(), { kind: "run", characterId: 1 });
      const row = { map: MAPS[mapId].name };
      for (const name of ["Ala", "Agent", "Magdalena"])
        for (const narrow of [false, true])
          for (const suffix of [" (pauza)", ""]) {
            row.bars = await set(page, 300, suffix, narrow, name);
            await page.evaluate((s) => { const b = document.querySelector(".run-header > .button.main"); b.textContent = s === "" ? "\u23f8 Pauza" : "\u25b6 Wzn\u00f3w"; }, suffix);
            await settled(page);
            row[name + (narrow ? "/scrollbar" : "") + (suffix ? "/paused" : "/running")] = (await read(page)).height;
          }
      out.push(row);
    });
  }
  writeFileSync("../header2.json", out.map((o) => JSON.stringify(o)).join("\n"));
});
