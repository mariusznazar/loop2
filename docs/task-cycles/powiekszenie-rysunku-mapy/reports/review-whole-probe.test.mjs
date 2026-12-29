// Probe of the review of the whole change. Copied to tests/browser/ of a worktree of the head and run
// there with `node --test tests/browser/review-whole-probe.test.mjs` after `npm run build`.
// On maps with all resources: the size of the large drawing while each tile is hovered, half the
// tiles revealed, and the phone drawing with its line under the bar of the tabs.
import { test } from "node:test";
import { writeFileSync } from "node:fs";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { send, setPaused } from "../../dist/browser/sim/game.js";
import { knownTeam, CHARACTER_ID } from "./known-game.mjs";
import { openGame, settled, withLocalGame } from "./local-game.mjs";
import { SCREENS } from "./screens.mjs";

function onMap(mapId) {
  const sent = send(knownTeam(), { mapId, characterId: CHARACTER_ID }, 0).state;
  const { run } = sent;
  const half = run.tiles.length / 2;
  const tiles = run.tiles.map((tile, i) => ({
    ...tile,
    revealed: tile.revealed || i < half,
  }));
  return setPaused({ ...sent, run: { ...run, tiles } }, true).state;
}
const area = (id) => onMap(id).run.tiles.length;
const res = (id) => MAPS[id].resources.length;
const all = Object.keys(MAPS);
const byLine = [...all].sort((a, b) => res(b) - res(a) || area(b) - area(a));
const byArea = [...all].sort((a, b) => area(b) - area(a) || res(b) - res(a));
const picked = [...new Set([byLine[0], byLine[1], byArea[0], all[0]])];
const out = [];
const say = (line) => {
  out.push(line);
  console.log(line);
};
say(all.map((id) => `${id}:${area(id)}t/${res(id)}r`).join(" "));
let player;
const game = withLocalGame(async () => {
  player = await game.newPlayer();
});

for (const mapId of picked)
  test(`probe ${mapId}`, async () => {
    await player.putState(onMap(mapId));
    say(`${mapId} (${MAPS[mapId].name}): ${area(mapId)} tiles, ${res(mapId)} resources`);
    for (const [w, h] of [[1280, 720], [1920, 1080]])
      await game.onPage({ layout: "computer", player }, async ({ page }) => {
        await page.setViewportSize({ width: w, height: h });
        await openGame(page, game.origin(), SCREENS.run);
        await page.getByRole("button", { name: "Powiększ" }).click();
        await settled(page);
        const keys = await page.evaluate(() =>
          [...document.querySelectorAll(".map-window [data-tile]")].map((t) => [
            t.getAttribute("data-tile"),
            t.classList.contains("revealed"),
          ]),
        );
        const seen = new Map();
        for (const [key, revealed] of keys) {
          await page
            .locator(`.map-window [data-tile="${key}"] polygon`)
            .hover({ force: true });
          const m = await page.evaluate(() => {
            const win = document.querySelector(".map-window");
            const tall = (s) => win.querySelector(s).getBoundingClientRect().height;
            const content = win.querySelector(".over-screen-content");
            return {
              draw: tall(".terrain-drawing"),
              line: tall(".tile-line"),
              text: win.querySelector(".tile-line").textContent,
              over: content.scrollHeight - content.clientHeight,
            };
          });
          const id = `${revealed ? "revealed" : "hidden"}: drawing ${m.draw.toFixed(1)} line ${m.line.toFixed(1)} overflow ${m.over}`;
          if (!seen.has(id)) seen.set(id, m.text);
        }
        for (const [id, text] of seen) say(`  ${w}x${h} ${id} „${text}”`);
        if (w === 1280)
          await page.screenshot({ path: `review-${mapId}.png` });
      });
    for (const [w, h] of [[360, 740], [360, 640], [700, 800], [1279, 1300]])
      await game.onPage({ layout: "phone", player }, async ({ page }) => {
        await page.setViewportSize({ width: w, height: h });
        await openGame(page, game.origin(), SCREENS.run);
        await page.locator(".run-phone-tabs button").nth(2).tap();
        await settled(page);
        const keys = await page.evaluate(() =>
          [...document.querySelectorAll(".world-map [data-tile].revealed")].map(
            (t) => t.getAttribute("data-tile"),
          ),
        );
        let worst = null;
        for (const key of keys) {
          await page
            .locator(`.world-map [data-tile="${key}"] polygon`)
            .tap({ force: true });
          const m = await page.evaluate(() => {
            const rect = (s) => document.querySelector(s).getBoundingClientRect();
            const draw = rect(".world-map .terrain-drawing");
            const line = rect(".world-map .tile-line");
            const bar = rect(".run-phone-tabs");
            return {
              need: bar.height + line.bottom - draw.top,
              bar: bar.height,
              draw: [draw.width, draw.height],
              place: rect(".world-drawing").width,
              line: line.height,
              text: document.querySelector(".world-map .tile-line").textContent,
            };
          });
          if (worst === null || m.need > worst.need) worst = m;
        }
        say(`  phone ${w}x${h} needs ${worst.need.toFixed(1)}: ${JSON.stringify(worst)}`);
      });
    writeFileSync("review-probe-out.txt", out.join("\n"));
  });
