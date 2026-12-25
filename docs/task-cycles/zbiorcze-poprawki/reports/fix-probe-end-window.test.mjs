// Probe: the end-of-run window on a phone with a sentence of a loss (D-286) standing above the screens.
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { send } from "../../dist/browser/sim/game.js";
import { CHARACTER_ID, knownTeam } from "../../tests/browser/known-game.mjs";
import { openGame, OPEN_SCREEN, settled, withLocalGame } from "../../tests/browser/local-game.mjs";
import { SCREENS } from "../../tests/browser/screens.mjs";
const openedBy = (id) => Object.values(MAPS).filter((map) => map.opensAfter === id).length;
const [WIDEST] = Object.keys(MAPS).sort((a, b) => openedBy(b) - openedBy(a));
const sent = send(knownTeam(), { mapId: WIDEST, characterId: CHARACTER_ID }, 0).state;
const state = { ...sent, run: { ...sent.run, completion: { minute: sent.run.minute }, current: null, deposited: [] } };
let player;
const game = withLocalGame(async () => { player = await game.newPlayer(); await player.putState(state); });
const LOSS = {
  none: null,
  short: ["Przepadło: patyk × 3."],
  carried: [
    "Gra ma nową wersję. Twoje postacie, skrzynka i programy zostały.",
    "Trwające wyprawy i pętle zostały zakończone.",
    "Drzewa z oddanymi punktami: Eksploracja (Mag żywiołów), Zbieranie (Mag żywiołów).",
    "Programy z elementami, które nie działają w tej wersji: Las — wataha, Zbocze.",
  ],
};
for (const height of [640, 740]) for (const [name, lines] of Object.entries(LOSS))
  test(`${height} ${name}`, async () => {
    await game.onPage({ layout: "phone", player }, async ({ page }) => {
      await page.setViewportSize({ width: 360, height });
      await openGame(page, game.origin(), SCREENS.run);
      await page.locator(`${OPEN_SCREEN} [role="dialog"]`).waitFor();
      if (lines) await page.evaluate((texts) => {
        const row = document.querySelector(".page-sentences");
        const box = document.createElement("div"); box.className = "page-loss";
        box.innerHTML = `<div class="page-notice" role="alert">${texts.map((t) => `<p class="page-notice-sentence">${t}</p>`).join("")}</div><button class="button">Zamknij</button>`;
        row.append(box);
      }, lines);
      if (process.env.WARN) await page.evaluate((n) => {
        const box = document.createElement("div");
        const texts = ["Plan wyprawy wejdzie przycięty: mapa wpuszcza najwyżej 12 sztuk.", "Mapa nie wpuszcza rzeczy z planu, które nie są z jej zamówienia."];
        box.innerHTML = texts.slice(0, n).map((t) => `<p class="trip-warning">${t}</p>`).join("");
        document.querySelector(".end-window-buttons").children[0].after(box);
      }, Number(process.env.WARN));
      await settled(page); await page.waitForTimeout(300);
      const got = await page.evaluate(() => {
        const r = (s) => { const b = document.querySelector(s).getBoundingClientRect(); return [Math.round(b.top), Math.round(b.bottom), Math.round(b.height)]; };
        return { window: r(".end-window"), report: r(".end-window-body"), buttons: r(".end-window-buttons"), page: document.documentElement.scrollHeight };
      });
      console.log("PROBE", height, name, JSON.stringify(got));
      if (height === 640) await page.screenshot({ path: `.runs/fix/shot-${process.env.SIDE}-${name}.png`, fullPage: true });
    });
  });
