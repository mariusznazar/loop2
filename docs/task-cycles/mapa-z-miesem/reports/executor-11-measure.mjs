// Measures the four ground colours of „Las — wykrot” for scene-frost-contrast.test.mjs, the way the
// comment of that test gives for the latest maps: the clock running, the body at 38 °C (no frost),
// what stands over the canvas hidden, 4 screenshots of each state with and without a campfire, at
// both sizes of the scene; of every pixel within the outer 16 pixels of the scene, the colour at
// which the better of the outline and the fill of the frost is lowest.
import { readFileSync, writeFileSync } from "node:fs";
import { test } from "node:test";
import { chromium } from "playwright-core";
import { createCharacter, send } from "../../dist/browser/sim/game.js";
import { HINTS } from "../../dist/browser/sim/data/hints.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { withSaveTime } from "../../dist/browser/sim/game.js";
import { newKnowingGame } from "../../tests/sim/understanding-fixture.mjs";
import { LAYOUTS, withLocalGame } from "../../tests/browser/local-game.mjs";

let browser;
const launch = chromium.launch.bind(chromium);
chromium.launch = async () => {
  browser = await launch({
    args: ["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"],
  });
  return browser;
};

const game = withLocalGame();
const MAP = "forestUprooted";
const SHOTS = 4;
const STATES = ["streak 0", "the full streak", "completion", "after a death of cold"];

const tokens = readFileSync("src/browser/tokens.css", "utf8");
const frost = ["--scene-frost-outline", "--scene-frost-fill"].map(
  (name) => new RegExp(`${name}: (#[0-9a-fA-F]{6});`).exec(tokens)[1],
);

/** The state of a map run of the measured map in one of the four states, with a fire or none. */
export function stateOf(name, fire) {
  const team = createCharacter(newKnowingGame(), "Agent").state;
  const completed = name === "completion";
  const maps = ["forestEdge", "forest", "forestDeep", "forestPack"];
  const solvedMaps = completed ? [...maps, MAP] : maps;
  const home = {
    ...team,
    hints: { shown: Object.keys(HINTS), restored: false },
    solvedMaps,
    team: {
      ...team.team,
      characters: team.team.characters.map((character) => ({
        ...character,
        completedMaps: completed ? solvedMaps : maps,
      })),
    },
  };
  const characterId = home.team.characters[0].id;
  const sent = send(home, { mapId: MAP, characterId }, 0);
  if (sent.state.run === null) throw new Error(`not sent: ${sent.refusal}`);
  const { run } = sent.state;
  const streak = name === "the full streak" || completed ? 360 : 0;
  const fedStreak = completed ? 360 : 0;
  const ended = {
    "streak 0": {},
    "the full streak": {},
    completion: {
      completion: { minute: streak },
      current: null,
      deposited: [],
      solvedMapRun: true,
      characterCompletedMap: true,
    },
    "after a death of cold": {
      death: { minute: streak, cause: "cold" },
      deathSettlement: { kind: "noPractice" },
      current: null,
    },
  }[name];
  return {
    ...sent.state,
    run: {
      ...run,
      // The counts of the streak cannot pass the minutes of the run, which the record sums by kind.
      minute: streak,
      streak,
      fedStreak,
      longestStreak: streak,
      longestFedStreak: fedStreak,
      minutesByAction: { ...run.minutesByAction, wait: streak },
      body: { ...run.body, temperature: 38 },
      campfires: fire
        ? [
            {
              at: run.character.at,
              minutesLeft: 60,
              emberMinutesLeft: 0,
              embersUsed: false,
            },
          ]
        : [],
      ...ended,
    },
  };
}

/** The worst pixel of the frame `width` pixels wide of a screenshot. */
function worstOf(reader, png, width) {
  return reader.evaluate(
    async ({ png, width, frost }) => {
      const image = new Image();
      image.src = `data:image/png;base64,${png}`;
      await image.decode();
      const canvas = new OffscreenCanvas(image.width, image.height);
      const context = canvas.getContext("2d");
      context.drawImage(image, 0, 0);
      const { data } = context.getImageData(0, 0, image.width, image.height);
      const channel = (value) => {
        const share = value / 255;
        return share <= 0.04045
          ? share / 12.92
          : ((share + 0.055) / 1.055) ** 2.4;
      };
      const luminance = (r, g, b) =>
        0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
      const effects = frost.map((hex) =>
        luminance(
          ...[1, 3, 5].map((at) => Number.parseInt(hex.slice(at, at + 2), 16)),
        ),
      );
      let worst = { contrast: Infinity };
      for (let y = 0; y < image.height; y++)
        for (let x = 0; x < image.width; x++) {
          if (
            x >= width &&
            y >= width &&
            x < image.width - width &&
            y < image.height - width
          )
            continue;
          const at = (y * image.width + x) * 4;
          const rgb = [data[at], data[at + 1], data[at + 2]];
          const ground = luminance(...rgb);
          const contrast = Math.max(
            ...effects.map(
              (effect) =>
                (Math.max(effect, ground) + 0.05) /
                (Math.min(effect, ground) + 0.05),
            ),
          );
          if (contrast < worst.contrast)
            worst = {
              contrast,
              colour: `#${rgb.map((v) => v.toString(16).padStart(2, "0")).join("")}`,
              x,
              y,
            };
        }
      return worst;
    },
    { png, width, frost },
  );
}

test("measure the ground of the map", { timeout: 900_000 }, async () => {
  const player = await game.newPlayer();
  const worst = {};
  const facts = new Set();
  const reader = await browser.newPage();
  for (const name of STATES)
    for (const fire of [false, true])
      for (const layout of ["computer", "phone"]) {
        const state = stateOf(name, fire);
        const loaded = loadSavedGame(
          JSON.parse(JSON.stringify(savedGame(withSaveTime(state, Date.now())))),
        );
        facts.add(`loaded ${name}: ${Object.keys(loaded).join()} ${loaded.refusal ?? ""} ${loaded.state?.run ? "run" : "no run"}`);
        console.log([...facts].at(-1));
        await player.putState(state);
        const held = await player.readSave();
        const again = loadSavedGame(JSON.parse(JSON.stringify(held)));
        console.log("held", held.version, held.revision, again.ok, again.reason ?? "", Object.keys(held));
        const context = await browser.newContext({
          ...LAYOUTS[layout],
          deviceScaleFactor: 1,
          ignoreHTTPSErrors: true,
          storageState: await player.cookies(),
        });
        const page = await context.newPage();
        await page.goto(`${game.origin()}/#/postac/1/przejscie`);
        if (name === "completion" || name === "after a death of cold")
          await page.getByText("✕", { exact: true }).click();
        await page
          .locator(".scene canvas")
          .waitFor()
          .catch(async (error) => {
            await page.screenshot({ path: ".runs/executor-11/failed.png" });
            console.log(page.url(), (await page.locator("body").innerText()).slice(0, 500));
            throw error;
          });
        const resume = page.getByRole("button", { name: "Wznów" });
        if (!fire) await page.waitForTimeout(0);
        if ((await resume.count()) > 0 && (await resume.first().isEnabled()))
          await resume.first().click();
        await page.waitForTimeout(3500);
        for (let shot = 0; shot < SHOTS; shot++) {
          const read = await page.evaluate(() => {
            const canvas = document.querySelector(".scene canvas");
            for (const element of document.querySelectorAll("body *"))
              if (element !== canvas && !element.contains(canvas))
                element.style.visibility = "hidden";
            canvas.scrollIntoView({ block: "center" });
            const gl = canvas.getContext("webgl2");
            const info = gl.getExtension("WEBGL_debug_renderer_info");
            const box = canvas.getBoundingClientRect();
            return {
              renderer: gl.getParameter(info.UNMASKED_RENDERER_WEBGL),
              still: document.querySelector(".scene .scene-still") !== null,
              css: [box.width, box.height],
              drawn: [canvas.width, canvas.height],
              scene: document.querySelector(".scene").className,
            };
          });
          facts.add(`${layout} ${JSON.stringify(read)}`);
          const png = await page.locator(".scene canvas").screenshot();
          if (shot === 0)
            writeFileSync(
              `.runs/executor-11/${layout}-${name.replaceAll(" ", "-")}-${fire ? "fire" : "none"}.png`,
              png,
            );
          // The outer 16 pixels of the scene, in the pixels of the screenshot.
          const scale = Math.round(read.css[0] / 336);
          const found = await worstOf(reader, png.toString("base64"), 16 * scale);
          if (!worst[name] || found.contrast < worst[name].contrast)
            worst[name] = { ...found, layout, fire };
          await page.waitForTimeout(700);
        }
        await context.close();
        console.log(name, fire, layout, JSON.stringify(worst[name]));
      }
  writeFileSync(
    ".runs/executor-11/measured.json",
    JSON.stringify({ worst, facts: [...facts] }, null, 2),
  );
});
