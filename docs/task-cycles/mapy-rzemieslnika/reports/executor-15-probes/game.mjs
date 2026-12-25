// Starts the built game and one browser drawing with the graphics card, for the probes of this directory.
import { spawn } from "node:child_process";
import { createInterface } from "node:readline";
import { chromium, request } from "playwright-core";
import { withSaveTime } from "../../dist/browser/sim/game.js";
import { savedGame, loadSavedGame } from "../../dist/browser/sim/saved-game.js";
const root = process.cwd();
export async function startGame() {
  const child = spawn(process.execPath, ["scripts/local-start.mjs"], { cwd: root, stdio: ["ignore", "pipe", "inherit"] });
  process.once("exit", () => child.kill());
  const origin = await new Promise((ok, no) => {
    createInterface({ input: child.stdout }).on("line", (l) => { const m = /^Local game: (https:\S+)/.exec(l); if (m) ok(m[1]); });
    child.once("exit", () => no(new Error("game ended")));
  });
  const browser = await chromium.launch({ headless: true, args: ["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"] });
  const client = await request.newContext({ baseURL: origin, ignoreHTTPSErrors: true, extraHTTPHeaders: { Origin: origin } });
  const secret = "a password for the tests";
  const r = await client.post("/api/accounts", { data: { email: "agent@example.test", password: secret, passwordConfirmation: secret } });
  if (r.status() !== 201) throw new Error(await r.text());
  const put = async (state) => {
    const held = (await (await client.get("/api/saved-game")).json()).save;
    const doc = savedGame(withSaveTime(state, Date.now()));
    const reply = await client.put("/api/saved-game", { data: { ...doc, basedOn: held?.revision ?? 0 } });
    if (reply.status() !== 200) throw new Error(await reply.text());
  };
  const LAYOUTS = {
    computer: { viewport: { width: 1280, height: 900 } },
    phone: { viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true },
  };
  const page = async (layout, more = {}) => {
    const context = await browser.newContext({ ...LAYOUTS[layout], deviceScaleFactor: 1, ignoreHTTPSErrors: true, storageState: await client.storageState(), ...more });
    context.setDefaultTimeout(15000);
    const p = await context.newPage();
    p.lines = [];
    p.on("console", (m) => p.lines.push(`${m.type()}: ${m.text()}`));
    p.on("pageerror", (e) => p.lines.push(`pageerror: ${e}`));
    return p;
  };
  return { origin, put, page, async stop() { await client.dispose(); await browser.close(); child.kill(); } };
}
