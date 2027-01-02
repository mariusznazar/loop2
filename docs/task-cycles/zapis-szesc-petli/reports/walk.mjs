// The trial of a large account in a real browser: node .runs/author/walk.mjs <chromium|firefox> <origin> [firefox executable]
import { chromium, request } from "playwright-core";
// The installed build of Firefox is that of an older playwright-core, kept by another checkout.
const { firefox } = (await import("<playwright-core of another checkout of this computer>/index.js")).default;
import { gunzipSync } from "node:zlib";
import { largeSave } from "../../tests/sim/large-save-fixture.mjs";
import { createCharacter, newGame, withSaveTime } from "../../dist/browser/sim/game.js";
import { savedGame } from "../../dist/browser/sim/saved-game.js";

const [, , engine, origin, executablePath] = process.argv;
const password = "a password for the trial";
const email = `trial-${engine}-${Date.now() % 100000}@example.test`;
const say = (...words) => console.log(engine, ...words);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const own = await request.newContext({ baseURL: origin, ignoreHTTPSErrors: true, extraHTTPHeaders: { Origin: origin } });
const made = await own.post("/api/accounts", { data: { email, password, passwordConfirmation: password } });
say("account", made.status());
const document = largeSave();
// The save is of this moment, so the loops catch up on little.
document.game.saveTimeMs = Date.now();
const put = await own.fetch("/api/saved-game", { method: "PUT", data: { ...document, basedOn: 0 } });
say("seeded, plain JSON as a tab of an older version sends it:", put.status(), Buffer.byteLength(JSON.stringify(document.game)), "bytes of game");
const read = async () => (await (await own.get("/api/saved-game")).json()).save;

const browser = await (engine === "chromium" ? chromium.launch({ args: ["--ignore-certificate-errors"] }) : firefox.launch({ executablePath, headless: true }));
say("browser", browser.version());
const state = await own.storageState();
async function open() {
  const context = await browser.newContext({ ignoreHTTPSErrors: true, storageState: state, viewport: { width: 1280, height: 720 }, reducedMotion: "reduce" });
  await context.addInitScript(() => {
    document.addEventListener("visibilitychange", () => console.log("visibility", document.visibilityState), true);
    const send = globalThis.fetch;
    globalThis.fetch = (path, init) => {
      if (init?.method === "PUT") console.log("PUT handed to fetch", document.visibilityState, init.headers["Content-Encoding"] ?? "plain", init.keepalive, init.body.length);
      return send(path, init);
    };
  });
  const page = await context.newPage();
  page.on("console", (m) => { if (/^(visibility|PUT handed)/.test(m.text())) say("  page:", m.text()); });
  const seen = { sent: [], lines: [] };
  page.on("console", (message) => { if (/^(uncaught|saved-game-load) /.test(message.text())) seen.lines.push(message.text()); });
  page.on("pageerror", (error) => seen.lines.push(String(error)));
  page.on("request", (sent) => {
    if (sent.method() !== "PUT") return;
    const body = sent.postDataBuffer();
    const packed = sent.headers()["content-encoding"] === "gzip";
    seen.sent.push({ packed, bytes: body?.length, unpacked: body && packed ? gunzipSync(body).length : body?.length });
  });
  await page.goto(`${origin}/#/postac/7/podroz`);
  await page.getByRole("button", { name: "Wznów" }).first().waitFor({ timeout: 20000 }).catch(async (error) => { say("URL", page.url(), "TEXT", (await page.locator("body").innerText()).slice(0, 1500), "LINES", JSON.stringify(seen.lines)); throw error; });
  for (let i = 0; i < 12; i += 1) {
    const window = page.getByRole("button", { name: /^(Rozumiem|Pomiń samouczek|Zamknij|✕)$/ }).filter({ visible: true }).first();
    if ((await window.count()) === 0) break;
    await window.click();
    await sleep(300);
  }
  return { context, page, seen };
}
const visible = (page, text) => page.getByText(text).filter({ visible: true }).count();
const minuteShown = async (page) => /minuta (\d+)/i.exec(await page.locator("body").innerText())?.[1];

const first = await open();
say("minute shown on load:", await minuteShown(first.page), "server:", (await read()).game.journey.minute);
await first.page.getByRole("button", { name: "Wznów" }).first().click();
await sleep(1500);
const afterAct = await read();
await sleep(6000);
const shown = Number(await minuteShown(first.page));
const before = await read();
say("at the act: revision", afterAct.revision, "minute", afterAct.game.journey.minute, "| just before closing: revision", before.revision, "server minute", before.game.journey.minute, "shown", shown);
await first.page.close({ runBeforeUnload: true });
await sleep(3000);
const closed = await read();
say("after closing the tab: revision", closed.revision, "server minute", closed.game.journey.minute, "loops", Object.keys(closed.game.loops).length, "characters", closed.game.team.characters.length, "bytes", Buffer.byteLength(JSON.stringify(closed.game)));
say("saves sent:", JSON.stringify(first.seen.sent));
say("lines:", JSON.stringify(first.seen.lines));
await first.context.close();

const second = await open();
say("reopened: minute shown", await minuteShown(second.page), "server", closed.game.journey.minute, "lines", JSON.stringify(second.seen.lines), "failed-save sentence", await visible(second.page, "Nie udało się zapisać"));
const again = await read();
const same = (key) => JSON.stringify(again.game[key]) === JSON.stringify(closed.game[key]);
say("the server's game after reopening: journey same", same("journey"), "programs same", same("programs"), "revision", again.revision);
await second.context.close();

// A server that takes no gzip: the page's way out, in the same browser.
const third = await open();
let refused = 0;
const reports = [];
await third.page.route("**/api/saved-game", async (route) => {
  const sent = route.request();
  if (sent.method() === "PUT" && sent.headers()["content-encoding"] === "gzip") {
    refused += 1;
    await route.fulfill({ status: 415, contentType: "application/json", body: '{"error":"JSON required"}' });
  } else await route.continue();
});
third.page.on("request", (sent) => { if (sent.url().endsWith("/api/browser-failure")) reports.push(sent.postData()); });
const held = await read();
await third.page.getByRole("button", { name: "Wznów" }).first().click();
await sleep(2000);
say("large account against a refusal: refused", refused, "sentence shown", await visible(third.page, "Nie udało się zapisać"), "broke sentence", await visible(third.page, "Coś w grze się zepsuło"), "revision", held.revision, "->", (await read()).revision);
say("reports", JSON.stringify(reports), "lines", JSON.stringify(third.seen.lines));
await third.context.close();
// A small account against the same refusal.
const small = await request.newContext({ baseURL: origin, ignoreHTTPSErrors: true, extraHTTPHeaders: { Origin: origin } });
await small.post("/api/accounts", { data: { email: `small-${email}`, password, passwordConfirmation: password } });
const made2 = savedGame(withSaveTime(createCharacter(newGame(), "Ala").state, Date.now()));
say("small seeded", (await small.fetch("/api/saved-game", { method: "PUT", data: { ...made2, basedOn: 0 } })).status());
const context = await browser.newContext({ ignoreHTTPSErrors: true, storageState: await small.storageState() });
const page = await context.newPage();
const lines = [];
const encodings = [];
const reported = [];
page.on("console", (m) => { if (/^(uncaught|saved-game-load) /.test(m.text())) lines.push(m.text()); });
page.on("request", (sent) => {
  if (sent.url().endsWith("/api/browser-failure")) reported.push(sent.postData());
  if (sent.method() === "PUT") encodings.push(sent.headers()["content-encoding"] ?? "plain");
});
await page.route("**/api/saved-game", async (route) => {
  const sent = route.request();
  if (sent.method() === "PUT" && sent.headers()["content-encoding"] === "gzip")
    await route.fulfill({ status: 415, contentType: "application/json", body: '{"error":"JSON required"}' });
  else await route.continue();
});
await page.goto(`${origin}/#/programy`);
const copy = page.getByRole("button", { name: "Kopiuj", exact: true });
await copy.click();
await sleep(1500);
await copy.click();
await sleep(1500);
const kept = (await (await small.get("/api/saved-game")).json()).save;
say("small account against a refusal: sent", JSON.stringify(encodings), "revision", kept.revision, "programs", kept.game.programs.length, "failed sentence", await visible(page, "Nie udało się zapisać"), "broke sentence", await visible(page, "Coś w grze się zepsuło"));
say("reports", JSON.stringify(reported), "lines", JSON.stringify(lines));
await page.screenshot({ path: `.runs/author/fallback-${engine}.png` });
await context.close();
await browser.close();
await own.dispose();
