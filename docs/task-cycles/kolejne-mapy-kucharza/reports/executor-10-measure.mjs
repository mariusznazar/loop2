// The ground under the frost of scene-frost-contrast.test.mjs, measured in the built game: for each map and
// each of the four states, the pixel within the outer 16 pixels of the scene at which the better of the
// frost's outline and fill is lowest.
// Stands in <task worktree>/.runs/<directory>/, beside the slice's worktree wt-10 with a built dist/:
//   node measure.mjs <out.json> <id of a map with those fed>...
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { test } from "node:test";
import { HINTS } from "../wt-10/dist/browser/sim/data/hints.js";
import { MAPS } from "../wt-10/dist/browser/sim/data/maps.js";
import { fedTile } from "../wt-10/dist/browser/sim/fed.js";
import {
  advanceMinutes,
  createCharacter,
  send,
  setPaused,
  settleDeath,
  withSaveTime,
} from "../wt-10/dist/browser/sim/game.js";
import { loadSavedGame, savedGame } from "../wt-10/dist/browser/sim/saved-game.js";
import { chromium } from "../wt-10/node_modules/playwright-core/index.mjs";
import { openGame, withLocalGame } from "../wt-10/tests/browser/local-game.mjs";
import { newKnowingGame } from "../wt-10/tests/sim/understanding-fixture.mjs";

// The browser draws with the graphics card.
const launch = chromium.launch.bind(chromium);
chromium.launch = () =>
  launch({ args: ["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"] });

const [out, ...maps] = process.argv.slice(2);
const tokens = readFileSync(new URL("../wt-10/src/browser/tokens.css", import.meta.url), "utf8");
const token = (name) => new RegExp(`${name}: (#[0-9a-fA-F]{6});`).exec(tokens)[1];
const frost = [token("--scene-frost-outline"), token("--scene-frost-fill")];
const SHOTS = 4;
const MINUTE = 1000;
const HIDE =
  "body * { visibility: hidden !important } .scene, .scene-picture, .scene-canvas-place, .scene canvas { visibility: visible !important } .scene-badge-carrier, .scene-badge-carrier *, .scene-flight-plaque, .scene-discovery-plaque { display: none !important }";

/** A run on the tile of those fed or on another, with every resource that may lie there, body at 38 °C. */
function runState(mapId, where, fire, change = {}) {
  let state = createCharacter(newKnowingGame(), "Agent").state;
  state = {
    ...state,
    solvedMaps: Object.keys(MAPS),
    hints: { shown: Object.keys(HINTS), restored: false },
  };
  state = send(state, { mapId, characterId: 1 }, 0).state;
  const { run } = state;
  const fed = fedTile(run);
  const same = (a, b) => a.q === b.q && a.r === b.r;
  const at = where === "fed" ? fed : run.tiles.find((tile) => !same(tile.at, fed)).at;
  const stock = Object.fromEntries(
    MAPS[mapId].resources
      .filter((resource) => where !== "fed" || !resource.offFedTile)
      .map((resource) => [resource.id, resource.stock]),
  );
  const tiles = run.tiles.map((tile) =>
    same(tile.at, at) ? { ...tile, revealed: true, stock } : tile,
  );
  return {
    ...state,
    run: {
      ...run,
      tiles,
      character: { ...run.character, at },
      minute: MINUTE,
      current: { ...run.current, startMinute: MINUTE, endMinute: MINUTE + 1 },
      minutesByAction: { ...run.minutesByAction, wait: MINUTE },
      body: { ...run.body, temperature: 38, ...change.body },
      campfires: fire
        ? [{ at, minutesLeft: 60, emberMinutesLeft: 0, embersUsed: false }]
        : [],
      ...change.run,
    },
  };
}

const warm = (state) => ({
  ...state,
  run: { ...state.run, body: { ...state.run.body, temperature: 38 } },
});

/** The four states, in the order of STATES of the test. */
function states(mapId, where, fire) {
  const { streak, fedStreak } = MAPS[mapId].solving;
  const nearly = { streak: streak - 1, longestStreak: streak - 1, fedStreak: fedStreak - 1, longestFedStreak: fedStreak - 1 };
  const completed = advanceMinutes(runState(mapId, where, fire, { run: nearly }), 1).state;
  if (completed.run.completion === null) throw new Error("not completed");
  const dying = runState(mapId, where, fire, { body: { temperature: 20, health: 0.0001 } });
  const died = settleDeath(advanceMinutes(dying, 1).state, Date.now()).state;
  if (died.run.death?.cause !== "cold") throw new Error("no death of cold");
  return [
    // Hunger takes health each minute, so the streak stays 0 while the clock runs.
    runState(mapId, where, fire, { body: { satiety: 0 } }),
    runState(mapId, where, fire, { run: { streak, longestStreak: streak } }),
    warm(completed),
    warm(died),
  ];
}

/** In the page: the worst pixel of the outer 16 pixels of the scene of one screenshot. */
async function worst({ data, frost }) {
  const image = new Image();
  image.src = `data:image/png;base64,${data}`;
  await image.decode();
  const { width, height } = image;
  const context = new OffscreenCanvas(width, height).getContext("2d");
  context.drawImage(image, 0, 0);
  const pixels = context.getImageData(0, 0, width, height).data;
  const scale = width / 336;
  const channel = (byte) => {
    const value = byte / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  };
  const luminance = (r, g, b) => 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
  const marks = frost.map((hex) =>
    luminance(...[1, 3, 5].map((at) => Number.parseInt(hex.slice(at, at + 2), 16))),
  );
  const edge = 16 * scale;
  let found = { ratio: Infinity };
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      if (x >= edge && x < width - edge && y >= edge && y < height - edge) continue;
      const at = (y * width + x) * 4;
      const rgb = [pixels[at], pixels[at + 1], pixels[at + 2]];
      const ground = luminance(...rgb);
      const ratio = Math.max(
        ...marks.map((mark) => (Math.max(mark, ground) + 0.05) / (Math.min(mark, ground) + 0.05)),
      );
      if (ratio < found.ratio)
        found = { ratio, colour: `#${rgb.map((each) => each.toString(16).padStart(2, "0")).join("")}`, x: x / scale, y: y / scale, width };
    }
  return found;
}

const game = withLocalGame();

test("measure", { timeout: 1_700_000 }, async () => {
  mkdirSync("shots", { recursive: true });
  const player = await game.newPlayer();
  const results = {};
  let renderer;
  for (const mapId of maps) {
    results[mapId] = Array.from({ length: 4 }, () => ({ ratio: Infinity }));
    for (const where of ["fed", "off"])
      for (const fire of [false, true])
        for (const [index, made] of states(mapId, where, fire).entries()) {
          const state = setPaused(made, true).state ?? made;
          const saved = { ...savedGame(withSaveTime(state, Date.now())), revision: 1 };
          const check = loadSavedGame(JSON.parse(JSON.stringify(saved)));
          if (!check.ok) throw new Error(`refused ${index} ${where} ${fire} ${check.reason}`);
          await player.putState(state);
          for (const layout of ["computer", "phone"])
            await game.onPage({ layout, player }, async ({ page }) => {
              await page.emulateMedia({ reducedMotion: "no-preference" });
              await openGame(page, game.origin(), { kind: "run", characterId: 1 });
              if (index >= 2) {
                await page.locator(".end-window button").first().click();
                await page.locator(".end-window").waitFor({ state: "hidden" });
              }
              await page.locator(".scene canvas").waitFor();
              renderer ??= await page.evaluate(() => {
                const gl = document.querySelector(".scene canvas").getContext("webgl2");
                return gl.getParameter(gl.getExtension("WEBGL_debug_renderer_info").UNMASKED_RENDERER_WEBGL);
              });
              if (index < 2) {
                await page.getByRole("button", { name: "Wznów" }).first().click();
                await page.waitForFunction(() => document.querySelector(".scene").dataset.standing === "going");
              }
              await page.addStyleTag({ content: HIDE });
              await page.waitForTimeout(600);
              for (let shot = 0; shot < SHOTS; shot++) {
                const png = await page.locator(".scene").screenshot();
                const found = await page.evaluate(worst, { data: png.toString("base64"), frost });
                if (found.width !== (layout === "phone" ? 336 : 672)) throw new Error(`size ${found.width}`);
                if (found.ratio < results[mapId][index].ratio)
                  results[mapId][index] = { ...found, where, fire, layout, shot, standing: await page.locator(".scene").getAttribute("data-standing") };
                await page.waitForTimeout(500);
              }
            });
        }
    console.log(mapId, JSON.stringify(results[mapId].map(({ colour }) => colour)));
    writeFileSync(out, JSON.stringify({ renderer, results }, null, 1));
  }
});
