// Measures the worst ground under the frost (method: comment above STATES in
// tests/view/scene-frost-contrast.test.mjs). Run from the worktree root after `npm run build`:
//   node <this file> <map> [<map> ...]
// Starts the local game itself, one headless browser, and changes only the running page: the
// draw of the stage overlay (frost and specks) returns at once.
import { spawn } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright-core";

const out = dirname(fileURLToPath(import.meta.url));
const shots = join(out, "shots");
mkdirSync(shots, { recursive: true });
const load = (name) =>
  import(pathToFileURL(join(process.cwd(), "dist", "browser", "sim", name)).href);
const { newGame, createCharacter, send, passRealTime, withSaveTime } = await load("game.js");
const { savedGame, loadSavedGame } = await load("saved-game.js");
const { MAPS } = await load("data/maps.js");
const { BALANCE } = await load("data/balance.js");
const { CAMPFIRE } = await load("data/campfire.js");

const tokens = readFileSync("src/browser/tokens.css", "utf8");
const token = (name) => new RegExp(`${name}: (#[0-9a-fA-F]{6});`).exec(tokens)[1];
const FROST = [token("--scene-frost-outline"), token("--scene-frost-fill")];
const STATES = ["s0", "full", "completion", "death"];

function compose(mapId, state, fire) {
  let game = createCharacter(newGame(), "Agent").state;
  game = { ...game, solvedMaps: Object.keys(MAPS).filter((id) => id !== mapId) };
  game = send(game, { mapId, characterId: 1 }, Date.now()).state;
  const required = MAPS[mapId].solving.streak ?? 0;
  let run = game.run;
  // A streak cannot outrun the minute, and the record counts every minute once.
  const streaked = {
    ...run,
    minute: required,
    streak: required,
    longestStreak: required,
    minutesByAction: { ...run.minutesByAction, wait: required },
    current: null,
  };
  if (state === "full") run = { ...streaked, current: { ...run.current, startMinute: required, endMinute: required + run.current.endMinute } };
  if (state === "completion") {
    run = { ...streaked, completion: { minute: required }, deposited: [] };
    game = {
      ...game,
      solvedMaps: [...game.solvedMaps, mapId],
      team: {
        ...game.team,
        characters: game.team.characters.map((c) => ({ ...c, completedMaps: [mapId] })),
      },
    };
  }
  game = { ...game, run, paused: true };
  if (state === "death") {
    run = {
      ...run,
      body: { ...run.body, temperature: BALANCE.body.chilledBelow - 10, health: 0.1 },
    };
    game = passRealTime({ ...game, run, paused: false }, 1000).state;
    if (game.run.death?.cause !== "cold") throw new Error(`${mapId}: no death of cold`);
    game = { ...game, run: { ...game.run, deathSettlement: { kind: "noPractice" } } };
  }
  if (fire)
    game = {
      ...game,
      run: {
        ...game.run,
        campfires: [{ at: game.run.character.at, minutesLeft: CAMPFIRE.burnMinutes }],
      },
    };
  const saved = savedGame(withSaveTime(game, Date.now()));
  const read = loadSavedGame(saved);
  if (!read.ok) throw new Error(`${mapId} ${state} fire=${fire}: refused ${read.reason}`);
  return saved;
}

const server = spawn(process.execPath, ["scripts/local-start.mjs"], {
  stdio: ["ignore", "pipe", "inherit"],
});
let browser;
try {
  const base = await new Promise((done, fail) => {
    let text = "";
    server.stdout.on("data", (chunk) => {
      text += chunk;
      const found = /Local game: (https:\S+)/.exec(text);
      if (found) done(found[1].replace(/\/$/, ""));
    });
    server.on("exit", () => fail(new Error(`server ended: ${text}`)));
  });
  browser = await chromium.launch({
    headless: true,
    args: ["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"],
  });
  const common = { ignoreHTTPSErrors: true, deviceScaleFactor: 1 };
  const contexts = {
    large: await browser.newContext({ ...common, viewport: { width: 1280, height: 720 } }),
  };
  const api = contexts.large.request;
  const headers = { Origin: base };
  const password = "measure-frost-ground-1";
  const made = await api.post(`${base}/api/accounts`, {
    headers,
    data: { email: "agent@example.test", password, passwordConfirmation: password },
  });
  if (made.status() !== 201) throw new Error(`account: ${made.status()} ${await made.text()}`);
  contexts.small = await browser.newContext({
    ...common,
    viewport: { width: 360, height: 740 },
    hasTouch: true,
    isMobile: true,
    storageState: await contexts.large.storageState(),
  });
  let patched = 0;
  for (const context of Object.values(contexts))
    await context.route("**/main.js", async (route) => {
      const response = await route.fetch();
      const body = await response.text();
      const draw = /draw\(\{strengths:\w+,specks:\w+\}\)\{/g;
      if (body.match(draw)?.length !== 1) throw new Error("overlay draw not found once");
      patched += 1;
      await route.fulfill({ response, body: body.replace(draw, "$&return;") });
    });

  const analyser = await (await browser.newContext()).newPage();
  const worstOf = (png, scale) =>
    analyser.evaluate(
      async ({ data, scale, frost }) => {
        const image = new Image();
        image.src = `data:image/png;base64,${data}`;
        await image.decode();
        const { width, height } = image;
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const context = canvas.getContext("2d");
        context.drawImage(image, 0, 0);
        const pixels = context.getImageData(0, 0, width, height).data;
        const channel = (v) =>
          v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4;
        const lum = (r, g, b) => 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
        const inks = frost.map((hex) =>
          lum(...[1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16))),
        );
        const band = 16 * scale;
        let worst = { ratio: Infinity };
        let frostPixels = 0;
        for (let y = 0; y < height; y++)
          for (let x = 0; x < width; x++) {
            if (x >= band && x < width - band && y >= band && y < height - band) continue;
            const at = (y * width + x) * 4;
            const colour = `#${[0, 1, 2].map((i) => pixels[at + i].toString(16).padStart(2, "0")).join("")}`;
            if (frost.includes(colour)) frostPixels++;
            const ground = lum(pixels[at], pixels[at + 1], pixels[at + 2]);
            const ratio = Math.max(
              ...inks.map((ink) => (Math.max(ink, ground) + 0.05) / (Math.min(ink, ground) + 0.05)),
            );
            if (ratio < worst.ratio)
              worst = { ratio, colour, x: Math.floor(x / scale), y: Math.floor(y / scale) };
          }
        return { ...worst, frostPixels, width, height };
      },
      { data: png.toString("base64"), scale, frost: FROST },
    );

  const results = [];
  let renderer = null;
  for (const mapId of process.argv.slice(2))
    for (const state of STATES)
      for (const fire of [false, true])
        for (const [size, context] of Object.entries(contexts)) {
          const name = `${mapId}-${state}-${fire ? "fire" : "nofire"}-${size}`;
          const saved = compose(mapId, state, fire);
          const current = await (await api.get(`${base}/api/saved-game`)).json();
          const put = await api.put(`${base}/api/saved-game`, {
            headers,
            data: { version: saved.version, basedOn: current.save?.revision ?? 0, game: saved.game },
          });
          if (put.status() !== 200) throw new Error(`${name}: put ${put.status()} ${await put.text()}`);
          const page = await context.newPage();
          try {
            await page.clock.install();
            await page.goto(base);
            const back = page.getByRole("link", { name: "Wróć do przejścia" });
            const canvas = page.locator(".scene canvas");
            await back.or(canvas).first().waitFor({ state: "attached" });
            await page.clock.pauseAt(new Date(Date.now() + 60000));
            if (!(await canvas.count())) await back.click();
            await canvas.waitFor({ state: "attached" });
            await page.clock.runFor(500);
            await page.waitForTimeout(300);
            const skip = page.getByRole("button", { name: "Pomiń samouczek" });
            if (await skip.count()) await skip.first().click();
            if (state === "s0" || state === "full") {
              await page.getByRole("button", { name: "Wznów" }).first().click();
            } else {
              const close = page.getByRole("button", { name: /✕|×|zamknij/i });
              await page.clock.runFor(200);
              if (await close.count()) await close.first().click();
              for (let i = 0; i < 16; i++) {
                await page.clock.runFor(500);
                await page.waitForTimeout(30);
              }
            }
            await canvas.waitFor();
            await canvas.scrollIntoViewIfNeeded();
            await page.addStyleTag({
              content:
                "body * { visibility: hidden !important } .scene-canvas-place, .scene-canvas-place canvas { visibility: visible !important }",
            });
            const scale = size === "large" ? 2 : 1;
            // A fractional place in the page makes the screenshot one line taller: pin the canvas.
            const box = await canvas.boundingBox();
            if (Math.round(box.width) !== 336 * scale || Math.round(box.height) !== 152 * scale)
              throw new Error(`${name}: box ${box.width}x${box.height}`);
            await page.addStyleTag({
              content: `.scene-canvas-place canvas { position: fixed !important; left: 0 !important; top: 0 !important; width: ${336 * scale}px !important; height: ${152 * scale}px !important }`,
            });
            let worst = null;
            let frostPixels = 0;
            const seen = new Set();
            for (let frame = 0; frame < 8; frame++) {
              await page.clock.runFor(130);
              await page.waitForTimeout(150);
              const png = await canvas.screenshot();
              seen.add(png.toString("base64"));
              const read = await worstOf(png, scale);
              if (read.width !== 336 * scale || read.height !== 152 * scale)
                throw new Error(`${name}: ${read.width}x${read.height}`);
              frostPixels += read.frostPixels;
              if (worst === null || read.ratio < worst.ratio) {
                worst = read;
                writeFileSync(join(shots, `${name}.png`), png);
              }
            }
            if (await page.locator(".scene .scene-still").count()) throw new Error(`${name}: still`);
            renderer ??= await page.evaluate(() => {
              const gl = document.querySelector(".scene canvas").getContext("webgl2");
              const info = gl.getExtension("WEBGL_debug_renderer_info");
              return gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER);
            });
            const row = { mapId, state, fire, size, colour: worst.colour, ratio: worst.ratio, x: worst.x, y: worst.y, frostPixels, frames: seen.size };
            results.push(row);
            console.log(name, worst.colour, worst.ratio.toFixed(3), `${worst.x},${worst.y}`, frostPixels, seen.size);
          } catch (error) {
            await page.screenshot({ path: join(shots, `failed-${name}.png`) }).catch(() => {});
            throw error;
          } finally {
            await page.close();
          }
        }
  writeFileSync(
    join(out, `results-${process.argv.slice(2).join("-")}.json`),
    JSON.stringify({ renderer, patched, results }, null, 1),
  );
  console.log("renderer", renderer, "patched", patched);
  for (const mapId of process.argv.slice(2))
    console.log(
      mapId,
      STATES.map((state) =>
        results
          .filter((r) => r.mapId === mapId && r.state === state)
          .reduce((a, b) => (b.ratio < a.ratio ? b : a)),
      )
        .map((r) => `${r.colour} ${r.ratio.toFixed(2)}`)
        .join(" | "),
    );
} finally {
  await browser?.close();
  server.kill();
}
