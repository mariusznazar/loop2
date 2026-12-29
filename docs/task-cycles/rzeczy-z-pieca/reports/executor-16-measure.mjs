// Measures the worst ground under the frost on maps, in screenshots of the built game (D-271).
// Run from the worktree root after a build: node .runs/executor-16/measure.mjs <map>...
import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { createInterface } from "node:readline";
import { chromium } from "playwright-core";
import { createCharacter, newGame, send, withSaveTime } from "../../dist/browser/sim/game.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";

const maps = process.argv.slice(2);
const STATES = ["streak 0", "the full streak", "completion", "after a death of cold"];
const SIZES = {
  computer: { viewport: { width: 1280, height: 720 } },
  phone: { viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true },
};
const tokens = readFileSync("src/browser/tokens.css", "utf8");
const token = (name) => new RegExp(`${name}: (#[0-9a-fA-F]{6});`).exec(tokens)[1];
const lum = (r, g, b) => {
  const c = (v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4);
  return 0.2126 * c(r) + 0.7152 * c(g) + 0.0722 * c(b);
};
const rgb = (hex) => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16));
const frost = ["--scene-frost-outline", "--scene-frost-fill"].map((n) => lum(...rgb(token(n))));
const ratio = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
const better = (ground) => Math.max(...frost.map((f) => ratio(f, ground)));

function stateOf(mapId, state, place, fire) {
  let game = createCharacter(newGame(), "Agent").state;
  game = { ...game, solvedMaps: Object.keys(MAPS).filter((id) => id !== mapId) };
  game = send(game, { mapId, characterId: 1 }, 0).state;
  const run = structuredClone(game.run);
  // Warmer than the body starts, so that the game draws no frost and the ground is seen.
  run.body.temperature = 60;
  if (run.furnace) {
    if (place !== "away") run.character.at = { ...run.furnace.at };
    else run.character.at = { q: run.furnace.at.q + 1, r: run.furnace.at.r };
    run.furnace.minutesLeft = place === "burning" ? 200 : 0;
  }
  run.campfires = fire ? [{ ...{ at: { ...run.character.at } }, minutesLeft: 200 }] : [];
  if (state === "the full streak" || state === "completion") {
    run.minute = 240;
    run.minutesByAction.wait = 240;
    run.streak = 240;
    run.longestStreak = 240;
  }
  if (state === "completion") {
    run.completion = { minute: run.minute };
    run.deposited = [];
    game = { ...game, solvedMaps: [...game.solvedMaps, mapId] };
    game.team.characters[0].completedMaps.push(mapId);
  }
  if (state === "after a death of cold") {
    run.death = { minute: run.minute, cause: "cold" };
    run.deathSettlement = { kind: "noPractice" };
  }
  return { ...game, run, discovery: null, paused: true };
}

const child = spawn(process.execPath, ["scripts/local-start.mjs"], { stdio: ["ignore", "pipe", "pipe"] });
process.once("exit", () => child.kill());
const origin = await new Promise((resolve, reject) => {
  for (const stream of [child.stdout, child.stderr])
    createInterface({ input: stream }).on("line", (line) => {
      const match = /^Local game: (https:\S+)/.exec(line);
      if (match) resolve(match[1]);
    });
  child.once("exit", () => reject(new Error("the local game ended")));
});
const browser = await chromium.launch({
  args: ["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"],
});
const reader = await browser.newPage();
const headers = { Origin: origin };
let cookies = null;
const renderers = new Set();
let retaken = 0;
try {
  for (const [size, options] of Object.entries(SIZES).filter(([name]) => !process.env.SIZE || name === process.env.SIZE)) {
    const context = await browser.newContext({ ...options, deviceScaleFactor: 1, ignoreHTTPSErrors: true });
    if (cookies) await context.addCookies(cookies);
    else {
      const made = await context.request.post(`${origin}/api/accounts`, {
        headers,
        data: {
          email: "measure@example.test",
          password: "a password for the measure",
          passwordConfirmation: "a password for the measure",
        },
      });
      if (!made.ok()) throw new Error(`account ${made.status()}`);
      cookies = await context.cookies();
    }
    for (const mapId of maps) {
      for (const [index, state] of [...STATES.entries()].slice(Number(process.env.FROM ?? 0))) {
        let worst = null;
        for (const place of ["away", "cold", "burning"])
          for (const fire of [false, true]) {
            if (!MAPS[mapId].furnace && place !== "away") continue;
            const document = savedGame(withSaveTime(stateOf(mapId, state, place, fire), Date.now()));
            const loaded = loadSavedGame(document);
            if (!loaded.ok && loaded.reason) throw new Error(`refused ${loaded.reason}`);
            const held = await (await context.request.get(`${origin}/api/saved-game`)).json();
            const put = await context.request.put(`${origin}/api/saved-game`, {
              headers,
              data: { version: document.version, basedOn: held.save?.revision ?? 0, game: document.game },
            });
            if (!put.ok()) throw new Error(`save ${put.status()} ${await put.text()}`);
            const page = await context.newPage();
            const errors = [];
            page.on("console", (m) => /^(uncaught|saved-game-load|scene-not-drawn)/.test(m.text()) && errors.push(m.text()));
            await page.clock.install();
            await page.goto(origin);
            const back = page.getByRole("link", { name: "Wróć do przejścia" });
            const close = page.getByText("✕", { exact: true });
            await back.or(close).or(page.locator(".scene canvas")).filter({ visible: true }).first().waitFor();
            if (state === "completion" || state === "after a death of cold") await close.click();
            await page.clock.pauseAt(new Date(Date.now() + 60000));
            if (await back.isVisible()) await back.click();
            await page.locator(".scene canvas").waitFor();
            const going = state === "streak 0" || state === "the full streak";
            const resume = page.getByRole("button", { name: "Wznów" });
            if (going) await resume.click();
            else if (await resume.isVisible()) await resume.click();
            const laid = await page.locator(".scene canvas").boundingBox();
            await page.addStyleTag({
              content:
                "html,body{background:#ff00ff!important}*{visibility:hidden!important;transition:none!important}" +
                "dialog{display:none!important}" +
                ".scene canvas{visibility:visible!important;position:fixed!important;left:0!important;top:0!important;" +
                `width:${laid.width}px!important;height:${laid.height}px!important;` +
                "z-index:2147483647!important}",
            });
            for (let frame = 0; frame < 20; frame++) {
              await page.clock.runFor(250);
              await page.waitForTimeout(40);
              const canvas = page.locator(".scene canvas");
              const box = await canvas.boundingBox();
              if (box.x !== 0 || box.y !== 0) throw new Error(`canvas at ${box.x},${box.y}`);
              let png, found;
              for (let take = 0; take < 6; take++) {
              png = (await canvas.screenshot()).toString("base64");
              found = await reader.evaluate(async ({ png }) => {
                const bytes = Uint8Array.from(atob(png), (c) => c.charCodeAt(0));
                const image = await createImageBitmap(new Blob([bytes], { type: "image/png" }));
                const c = new OffscreenCanvas(image.width, image.height);
                const g = c.getContext("2d");
                g.drawImage(image, 0, 0);
                const { data, width, height } = g.getImageData(0, 0, image.width, image.height);
                const margin = Math.ceil((16 * width) / 336);
                const colours = new Set();
                for (let y = 0; y < height; y++)
                  for (let x = 0; x < width; x++)
                    if (x < margin || y < margin || x >= width - margin || y >= height - margin) {
                      const at = (y * width + x) * 4;
                      colours.add((data[at] << 16) | (data[at + 1] << 8) | data[at + 2]);
                    }
                return { width, height, colours: [...colours] };
              }, { png });
                if (!found.colours.includes(0xff00ff)) break;
                retaken++;
                if (take === 5) throw new Error(`the page shows through: ${mapId} ${state} frame ${frame}`);
                await page.waitForTimeout(150);
              }
              for (const value of found.colours) {
                const hex = `#${value.toString(16).padStart(6, "0")}`;
                const c = better(lum(...rgb(hex)));
                if (worst === null || c < worst.contrast)
                  worst = { hex, contrast: c, place, fire, frame, canvas: `${found.width}x${found.height}` };
              }
              if (worst.frame === frame && worst.place === place && worst.fire === fire)
                await canvas.screenshot({ path: `.runs/executor-16/${mapId}-${size}-${index}.png` });
            }
            const renderer = await page.evaluate(() => {
              const gl = document.querySelector(".scene canvas").getContext("webgl2");
              const info = gl.getExtension("WEBGL_debug_renderer_info");
              return gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER);
            });
            renderers.add(renderer);
            if (errors.length) throw new Error(errors.join("; "));
            await page.close();
          }
        console.log(JSON.stringify({ size, mapId, state, ...worst }));
      }
    }
    await context.close();
  }
  console.log(JSON.stringify([...renderers]), "retaken", retaken);
} finally {
  await browser.close();
  child.kill();
}
