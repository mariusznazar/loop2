// Measures, in the built game with the drawing of the frost taken out, the colour of the outer 16
// pixels of the scene at which the better of the frost's outline and fill is lowest, for the four
// states of tests/view/scene-frost-contrast.test.mjs. Run from the worktree root after `npm run build`
// of a tree whose stage-overlay.ts draws the frost with the thickness 0.
import { spawn } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { createInterface } from "node:readline";
import { chromium, request } from "playwright-core";
import { createCharacter, send, withSaveTime } from "../../dist/browser/sim/game.js";
import { savedGame, loadSavedGame } from "../../dist/browser/sim/saved-game.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { offsetToAxial } from "../../dist/browser/sim/hex.js";
import { newKnowingGame } from "../../tests/sim/understanding-fixture.mjs";

const OUT = ".runs/executor-33";
const maps = process.argv.slice(2);
const tokens = readFileSync("src/browser/tokens.css", "utf8");
const token = (name) => new RegExp(`${name}: (#[0-9a-fA-F]{6});`).exec(tokens)[1];
const FROST = [token("--scene-frost-outline"), token("--scene-frost-fill")];

const STATES = ["streak0", "full", "completion", "death"];
const LAYOUTS = {
  computer: { viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 },
  phone: {
    viewport: { width: 360, height: 740 },
    deviceScaleFactor: 1,
    hasTouch: true,
    isMobile: true,
  },
};

function stateOf(mapId, kind, fire, place) {
  let game = createCharacter(newKnowingGame(), "Agent").state;
  game = { ...game, solvedMaps: Object.keys(MAPS).filter((id) => id !== mapId) };
  game = send(game, { mapId, characterId: 1 }, Date.now()).state;
  const map = MAPS[mapId];
  let run = game.run;
  const at =
    place !== "start"
      ? offsetToAxial(map.furnace.col, map.furnace.row)
      : run.character.at;
  const stock = Object.fromEntries(map.resources.map((r) => [r.id, r.stock]));
  run = {
    ...run,
    character: { ...run.character, at },
    tiles: run.tiles.map((tile) =>
      tile.at.q === at.q && tile.at.r === at.r
        ? { ...tile, revealed: true, stock }
        : tile,
    ),
    campfires: fire ? [{ at, minutesLeft: 200 }] : [],
    furnace:
      run.furnace && place === "furnace"
        ? { ...run.furnace, minutesLeft: 200 }
        : run.furnace,
  };
  const streak = map.solving.streak;
  if (kind === "full") run = { ...run, minute: streak, streak };
  if (kind === "completion")
    run = { ...run, minute: streak, streak, completion: { minute: streak } };
  if (kind === "death")
    run = {
      ...run,
      minute: 100,
      body: { ...run.body, temperature: 20, health: 0 },
      death: { minute: 100, cause: "cold" },
    };
  const kinds = Object.keys(run.minutesByAction);
  run = {
    ...run,
    longestStreak: run.streak,
    minutesByAction: { ...run.minutesByAction, [kinds[0]]: run.minute },
    deathSettlement: run.death ? { kind: "noPractice" } : null,
    deposited: run.completion ? [] : null,
  };
  if (run.completion)
    game = {
      ...game,
      solvedMaps: Object.keys(MAPS),
      team: {
        ...game.team,
        characters: game.team.characters.map((c) => ({
          ...c,
          completedMaps: [mapId],
        })),
      },
    };
  return { ...game, run };
}

async function startGame() {
  const child = spawn(process.execPath, ["scripts/local-start.mjs"], {
    stdio: ["ignore", "pipe", "pipe"],
  });
  const origin = await new Promise((resolve, reject) => {
    for (const stream of [child.stdout, child.stderr])
      createInterface({ input: stream }).on("line", (line) => {
        const address = /^Local game: (https:\S+)/.exec(line);
        if (address) resolve(address[1]);
      });
    child.once("exit", () => reject(new Error("the local game ended")));
  });
  return { origin, stop: () => child.kill() };
}

/** The worst pixel of the band, read from the PNG by the browser. */
const worstOf = ([base64, frost]) => {
  const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
  return createImageBitmap(new Blob([bytes], { type: "image/png" })).then(
    (image) => {
      const canvas = new OffscreenCanvas(image.width, image.height);
      const context = canvas.getContext("2d");
      context.drawImage(image, 0, 0);
      const { data } = context.getImageData(0, 0, image.width, image.height);
      const channel = (v) =>
        v / 255 <= 0.04045
          ? v / 255 / 12.92
          : ((v / 255 + 0.055) / 1.055) ** 2.4;
      const light = (r, g, b) =>
        0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
      const frosts = frost.map((hex) =>
        light(...[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))),
      );
      const band = Math.round((16 * image.width) / 336);
      let worst = { ratio: Infinity };
      for (let y = 0; y < image.height; y++)
        for (let x = 0; x < image.width; x++) {
          if (
            x >= band &&
            x < image.width - band &&
            y >= band &&
            y < image.height - band
          )
            continue;
          const at = (y * image.width + x) * 4;
          const rgb = [data[at], data[at + 1], data[at + 2]];
          const ground = light(...rgb);
          const ratio = Math.max(
            ...frosts.map(
              (f) =>
                (Math.max(f, ground) + 0.05) / (Math.min(f, ground) + 0.05),
            ),
          );
          if (ratio < worst.ratio)
            worst = {
              ratio,
              colour: "#" + rgb.map((v) => v.toString(16).padStart(2, "0")).join(""),
              x,
              y,
            };
        }
      return { ...worst, width: image.width, height: image.height };
    },
  );
};

const game = await startGame();
let browser;
const results = [];
try {
  browser = await chromium.launch({
    args: ["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"],
  });
  const client = await request.newContext({
    baseURL: game.origin,
    ignoreHTTPSErrors: true,
    extraHTTPHeaders: { Origin: game.origin },
  });
  const password = "a password for the measurement";
  await client.post("/api/accounts", {
    data: {
      email: "measure@example.test",
      password,
      passwordConfirmation: password,
    },
  });
  for (const mapId of maps)
    for (const kind of STATES)
      for (const fire of [false, true])
        for (const place of MAPS[mapId].furnace ? ["start", "furnace", "cold"] : ["start"]) {
          const document = savedGame(
            withSaveTime(stateOf(mapId, kind, fire, place), Date.now()),
          );
          const loaded = loadSavedGame(document);
          if (!loaded.ok) throw new Error(`refused ${kind} ${loaded.reason}`);
          const held = (await (await client.get("/api/saved-game")).json()).save;
          const reply = await client.put("/api/saved-game", {
            data: { ...document, basedOn: held?.revision ?? 0 },
          });
          if (reply.status() !== 200) throw new Error(await reply.text());
          for (const [layout, options] of Object.entries(LAYOUTS)) {
            const context = await browser.newContext({
              ...options,
              ignoreHTTPSErrors: true,
              storageState: await client.storageState(),
            });
            const page = await context.newPage();
            page.setDefaultTimeout(15000);
            await page.clock.install();
            await page.goto(`${game.origin}/`);
            // A loaded map run comes back paused, on its own screen.
            await page.locator(".scene canvas").waitFor({ state: "attached" });
            if (kind === "completion" || kind === "death") {
              await page.getByRole("dialog").waitFor();
              await page.keyboard.press("Escape");
            }
            await page.locator(".scene canvas").waitFor().catch(async (e) => { console.log("at", mapId, kind, fire, place, layout); await page.screenshot({ path: OUT + "/fail.png" }); throw e; });
            await page.clock.pauseAt(new Date(Date.now() + 60000));
            await page.locator(".scene canvas").waitFor();
            await page.clock.runFor(500);
            const skip = page.getByRole("button", { name: "Pomiń samouczek" });
            if (await skip.isVisible()) await skip.click();
            const resume = page.getByRole("button", { name: "Wznów" });
            if (await resume.isVisible()) await resume.click();
            // Two moments, so that a flame that flickers is seen twice.
            let worst = { ratio: Infinity };
            for (const [index, ms] of [2300, 370].entries()) {
              await page.clock.runFor(ms);
              await page.waitForTimeout(400);
              // Only the canvas: the elements of the page over the scene are no ground.
              await page.addStyleTag({
                content:
                  "body * { visibility: hidden !important } .scene canvas { visibility: visible !important }",
              });
              const png = await page.locator(".scene canvas").screenshot();
              const found = await page.evaluate(worstOf, [
                png.toString("base64"),
                FROST,
              ]);
              if (index === 0)
                writeFileSync(
                  `${OUT}/${mapId}-${kind}-${fire ? "fire" : "nofire"}-${place}-${layout}.png`,
                  png,
                );
              if (found.ratio < worst.ratio) worst = found;
            }
            const renderer = await page.evaluate(() => {
              const gl = document.querySelector(".scene canvas").getContext("webgl2");
              const info = gl.getExtension("WEBGL_debug_renderer_info");
              return gl.getParameter(info.UNMASKED_RENDERER_WEBGL);
            });
            results.push({ mapId, kind, fire, place, layout, ...worst, renderer });
            await context.close();
          }
        }
} finally {
  await browser?.close();
  game.stop();
}
writeFileSync(`${OUT}/measured.json`, JSON.stringify(results, null, 1));
for (const mapId of maps)
  console.log(
    mapId,
    STATES.map(
      (kind) =>
        results
          .filter((r) => r.mapId === mapId && r.kind === kind)
          .sort((a, b) => a.ratio - b.ratio)[0].colour,
    ).join(" "),
  );
