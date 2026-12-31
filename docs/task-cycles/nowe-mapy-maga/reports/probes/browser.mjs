// One headless Chrome on the local start of this worktree; puts composed states and enters their runs.
import { createRequire } from "node:module";
import { readFileSync, existsSync } from "node:fs";
import os from "node:os";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { newGame, createCharacter, send, withSaveTime, setPaused, setProgram } from "../../dist/browser/sim/game.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { HINTS } from "../../dist/browser/sim/data/hints.js";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { CONDITIONS } from "../../dist/browser/sim/data/conditions.js";
import { SKILLS } from "../../dist/browser/sim/data/skills.js";
export { MAPS, setPaused, send, setProgram };
const { chromium } = createRequire("package.json")("playwright-core");
export const ORIGIN = readFileSync(".runs/author/local.log", "utf8").match(/https:\/\/127\.0\.0\.1:\d+/)[0];
export function known() {
  let st = createCharacter(newGame(), "Agent").state;
  const u = { trees: Object.keys(SKILLS), actions: Object.keys(ACTIONS), conditions: Object.keys(CONDITIONS), items: [...Object.keys(ITEMS), "campfire"], creatures: Object.keys(CREATURES), archetypes: Object.keys(ARCHETYPES) };
  st = { ...st, understanding: { ...st.understanding, ...u }, hints: { shown: Object.keys(HINTS), restored: false }, solvedMaps: Object.keys(MAPS) };
  return { ...st, knowledgeSeen: Object.fromEntries(Object.keys(st.knowledgeSeen).map((k) => [k, u[k].length])) };
}
export async function open({ phone = false } = {}) {
  while (os.freemem() / 2 ** 30 < 6) { console.log("waiting for memory"); await new Promise((r) => setTimeout(r, 10000)); }
  const browser = await chromium.launch({ headless: true, channel: "chrome", args: ["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"] });
  const auth = ".runs/author/auth.json", saved = existsSync(auth);
  const context = await browser.newContext({ ...(saved ? { storageState: JSON.parse(readFileSync(auth, "utf8")) } : {}), ignoreHTTPSErrors: true, viewport: phone ? { width: 360, height: 740 } : { width: 1280, height: 720 }, ...(phone ? { hasTouch: true, isMobile: true } : {}) });
  const email = `a${Date.now()}@example.test`, password = "agentagentagent", h = { headers: { Origin: ORIGIN } };
  if (!saved) { const r = await context.request.post(ORIGIN + "/api/accounts", { ...h, data: { email, password, passwordConfirmation: password } });
  if (!r.ok()) throw new Error("account " + r.status()); }
  const page = await context.newPage(), errors = [];
  page.on("console", (m) => { if (/^(uncaught|saved-game-load|scene-not-drawn)/.test(m.text()) || (m.type() === "error" && !/401/.test(m.text()))) errors.push(m.text()); });
  page.on("pageerror", (e) => errors.push("pageerror " + e.message));
  await page.goto(ORIGIN);
  if (await page.getByLabel("Adres e-mail").count()) {
    await page.getByLabel("Adres e-mail").fill(email); await page.getByLabel("Hasło", { exact: true }).fill(password);
    await page.locator("form").getByRole("button", { name: "Zaloguj się" }).click();
    await page.getByRole("link", { name: "Mapy" }).first().waitFor();
  }
  await context.storageState({ path: auth });
  async function put(state) {
    const d = JSON.parse(JSON.stringify(savedGame(withSaveTime(state, Date.now()))));
    const back = loadSavedGame(d);
    if (!back.ok) throw new Error("refused " + JSON.stringify(back).slice(0, 300));
    await page.goto("about:blank");
    const cur = await (await context.request.get(ORIGIN + "/api/saved-game")).json();
    const rep = await context.request.put(ORIGIN + "/api/saved-game", { ...h, data: { version: d.version, basedOn: cur.save?.revision ?? 0, game: d.game } });
    if (!rep.ok()) throw new Error("put " + rep.status());
  }
  async function enter(state) {
    await put(state);
    await page.goto(ORIGIN + "/#/");
    const back = page.getByRole("link", { name: "Wróć do przejścia" });
    await back.waitFor({ timeout: 15000 }); await back.click();
    await page.locator(".scene canvas").waitFor({ state: "attached", timeout: 15000 });
  }
  return { browser, context, page, errors, put, enter };
}
