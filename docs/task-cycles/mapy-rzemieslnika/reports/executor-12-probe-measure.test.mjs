// Measures the worst ground under the frost, as the comment of scene-frost-contrast.test.mjs gives.
import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { test } from "node:test";
import { chromium } from "playwright-core";
import { LAYOUTS, withLocalGame } from "../../tests/browser/local-game.mjs";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { createCharacter, newGame, send, withSaveTime } from "../../dist/browser/sim/game.js";

const tokens = readFileSync("src/browser/tokens.css", "utf8");
const token = (n) => new RegExp(`${n}: (#[0-9a-fA-F]{6});`).exec(tokens)[1];
const FROST = [token("--scene-frost-outline"), token("--scene-frost-fill")];
const STATES = ["streak0", "full", "completion", "coldDeath"];
const maps = process.env.MAPS_TO_MEASURE.split(",");
const out = process.env.OUT;
const game = withLocalGame();

function stateOf(mapId, kind, fire) {
  let state = createCharacter(newGame(), "Agent").state;
  state = { ...state, solvedMaps: Object.keys(MAPS).filter((m) => m !== mapId) };
  state = send(state, { mapId, characterId: 1 }, 0).state;
  const run = state.run;
  const minute = 3000;
  const full = kind === "full" || kind === "completion";
  const streak = full ? (MAPS[mapId].solving.streak ?? 0) : 0;
  let next = {
    ...run,
    minute,
    streak,
    longestStreak: streak,
    minutesByAction: { ...run.minutesByAction, wait: minute },
    body: { ...run.body, temperature: 37 },
    campfires: fire ? [{ at: run.character.at, minutesLeft: 200 }] : [],
    current: { activity: { kind: "wait" }, startMinute: minute, endMinute: minute + 1, stepTo: null },
  };
  if (kind === "completion")
    next = { ...next, completion: { minute }, current: null, deposited: [] };
  if (kind === "coldDeath")
    next = {
      ...next,
      body: { ...next.body, health: 0 },
      death: { minute, cause: "cold" },
      deathSettlement: { kind: "noPractice" },
      current: null,
    };
  if (kind === "completion") {
    const [character, ...rest] = state.team.characters;
    state = {
      ...state,
      solvedMaps: Object.keys(MAPS),
      team: { ...state.team, characters: [{ ...character, completedMaps: [...character.completedMaps, mapId] }, ...rest] },
    };
  }
  return { ...state, paused: true, discovery: null, run: next };
}

/** The pixel of the outer 16 scene pixels at which the better of the two frost colours is lowest. */
async function worstOf({ data, scale, frost }) {
  const bitmap = await createImageBitmap(await (await fetch(`data:image/png;base64,${data}`)).blob());
  const surface = new OffscreenCanvas(bitmap.width, bitmap.height).getContext("2d");
  surface.drawImage(bitmap, 0, 0);
  const { data: px, width, height } = surface.getImageData(0, 0, bitmap.width, bitmap.height);
  const lum = (r, g, b) => {
    const c = [r, g, b].map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  };
  const marks = frost.map((h) => lum(...[1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))));
  const ratio = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  const edge = 16 * scale;
  let worst = { ratio: 99 };
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      if (x >= edge && x < width - edge && y >= edge && y < height - edge) continue;
      const at = (y * width + x) * 4;
      const l = lum(px[at], px[at + 1], px[at + 2]);
      const best = Math.max(...marks.map((mark) => ratio(mark, l)));
      if (best < worst.ratio)
        worst = { ratio: best, x, y, hex: "#" + [0, 1, 2].map((i) => px[at + i].toString(16).padStart(2, "0")).join("") };
    }
  return { ...worst, width, height };
}

test("measure", { timeout: 1_800_000 }, async () => {
  const player = await game.newPlayer();
  const browser = await chromium.launch({
    args: ["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"],
  });
  const results = {};
  let renderer;
  try {
    const cookies = await player.cookies();
    for (const mapId of maps) {
      results[mapId] = {};
      for (const kind of STATES) {
        for (const fire of [false, true]) {
          const composed = stateOf(mapId, kind, fire);
          assert.ok(
            loadSavedGame(JSON.parse(JSON.stringify(savedGame(withSaveTime(composed, Date.now()))))).ok,
            `the composed ${mapId} ${kind} does not load`,
          );
          await player.putState(composed);
          for (const [layout, scale] of [["computer", 2], ["phone", 1]]) {
            const context = await browser.newContext({
              ...LAYOUTS[layout],
              deviceScaleFactor: 1,
              ignoreHTTPSErrors: true,
              storageState: cookies,
            });
            const page = await context.newPage();
            await page.goto(game.origin());
            const back = page.getByRole("link", { name: "Wróć do przejścia" });
            const canvas = page.locator(".scene canvas");
            const close = page.getByText("✕", { exact: true });
            await back.or(canvas).or(close).filter({ visible: true }).first().waitFor({ timeout: 8000 }).catch(async (error) => {
              console.log(await page.evaluate(() => document.body.innerText));
              throw error;
            });
            if (await back.isVisible()) await back.click();
            if (kind === "completion" || kind === "coldDeath") await close.click();
            await canvas.waitFor();
            await page.waitForTimeout(3500);
            renderer ??= await page.evaluate(() => {
              const gl = document.querySelector(".scene canvas").getContext("webgl2");
              const info = gl.getExtension("WEBGL_debug_renderer_info");
              return gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER);
            });
            assert.equal(await page.locator(".scene .scene-still").count(), 0, "still picture");
            await page.addStyleTag({
              content: "*{visibility:hidden!important;transition:none!important} .scene canvas{visibility:visible!important} .scene-picture{filter:none!important}",
            });
            for (let shot = 0; shot < (fire ? 6 : 2); shot++) {
              const png = await canvas.screenshot();
              if (shot === 0)
                writeFileSync(`${out}/${mapId}-${kind}-${layout}${fire ? "-fire" : ""}.png`, png);
              const worst = await page.evaluate(worstOf, { data: png.toString("base64"), scale, frost: FROST });
              assert.equal(worst.width, 336 * scale, "canvas width");
              const held = results[mapId][kind];
              if (!held || worst.ratio < held.ratio)
                results[mapId][kind] = { ...worst, layout, fire };
              await page.waitForTimeout(130);
            }
            await context.close();
          }
        }
        console.log(mapId, kind, JSON.stringify(results[mapId][kind]));
      }
    }
  } finally {
    await browser.close();
    writeFileSync(`${out}/results-${maps[0]}.json`, JSON.stringify({ renderer, frost: FROST, results }, null, 1));
    console.log(renderer);
  }
});
