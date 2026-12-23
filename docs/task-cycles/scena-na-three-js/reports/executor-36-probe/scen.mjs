// node scen.mjs <out.js> — scenarios of the walk on one run-code file.
import { readFileSync, writeFileSync } from "node:fs";
const names = ["walkStart","walkDeath","walkDone","walkWolf","stick","req","deathCold","done","meeting","wolfRight","otulina","fireFull","turn","cutDone","cutDeath"];
const docs = Object.fromEntries(names.map((n) => [n, JSON.parse(readFileSync(`.runs/executor-36/acts/${n}.json`, "utf8"))]));
const only = process.argv[3]?.split(",");
writeFileSync(process.argv[2], `async (page) => {
  const docs = ${JSON.stringify(docs)};
  const only = ${JSON.stringify(only ?? null)};
  const dir = ".runs/executor-36/shots/sc";
  const out = {}; const lines = [];
  page.on("console", (m) => { const t = m.text(); if (m.type() === "error" || /scene-not-drawn|uncaught/.test(t)) lines.push(t.slice(0, 140)); });
  const read = () => page.evaluate(() => { const s = document.querySelector(".scene"); return { c: s?.querySelector("canvas") ? 1 : 0, still: s?.querySelector(".scene-still") ? 1 : 0, note: document.querySelector(".scene-note") ? 1 : 0, st: s?.dataset.standing ?? "-", h: s ? Math.round(s.getBoundingClientRect().height) : 0, win: document.querySelector(".end-window") ? 1 : 0 }; });
  const brief = async () => { const r = await read(); return "c" + r.c + " still" + r.still + " note" + r.note + " " + r.st + " h" + r.h + " win" + r.win; };
  const shot = (n) => page.locator(".scene").screenshot({ path: dir + "/" + n + ".png", timeout: 4000 }).then(() => n, () => "noshot");
  const wait = (ms) => page.waitForTimeout(ms);
  const load = async (name) => {
    await page.evaluate(() => { location.hash = "#/"; });
    await page.evaluate(async (saved) => { const now = await (await fetch("/api/saved-game")).json(); await fetch("/api/saved-game", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ version: saved.version, basedOn: now.save?.revision ?? 0, game: saved.game }) }); }, docs[name]);
    await page.reload();
  };
  const enter = async () => { await page.getByRole("link", { name: "Wróć do przejścia" }).click(); await page.locator(".scene").waitFor({ state: "attached" }); await wait(300); };
  const resume = async () => { const go = page.getByRole("button", { name: "Wznów" }).first(); if (await go.count()) await go.click(); };
  const home = () => page.getByRole("link", { name: "Siedziba" }).first().click();
  const closeWin = async () => { const x = page.locator(".end-window button", { hasText: "✕" }); if (await x.count()) { await x.first().click(); await wait(600); } };
  const loss = () => page.evaluate(() => { window.loop2Loss = document.querySelector(".scene canvas").getContext("webgl2").getExtension("WEBGL_lose_context"); window.loop2Loss.loseContext(); });
  const regain = () => page.evaluate(() => window.loop2Loss.restoreContext());
  const run = async (key, fn) => { if (only && !only.includes(key)) return; lines.length = 0; try { out[key] = await fn(); } catch (e) { out[key] = { failed: e.message.slice(0, 200) }; } out[key].lines = [...lines]; };
  await page.setViewportSize({ width: 1280, height: 900 });

  for (const n of ["walkStart","walkDeath","walkDone","walkWolf"]) await run(n, async () => {
    await load(n); await enter(); await resume(); const r = {};
    await wait(500); r.a = await brief(); await shot(n + "-a");
    await wait(700); r.b = await brief(); await shot(n + "-b");
    await wait(2500); r.c = await brief(); await shot(n + "-c"); await closeWin(); r.closed = await brief(); await shot(n + "-closed");
    return r;
  });
  await run("midWalk", async () => {
    const r = {};
    await load("turn"); await enter(); await resume(); for (let i = 0; i < 8; i++) { await wait(180); await shot("mw-" + i); }
    await load("turn"); await enter(); await resume(); await wait(550); await page.getByRole("button", { name: "Pauza" }).click(); await wait(100); await shot("mwp-a"); await wait(2000); await shot("mwp-b");
    await load("turn"); await enter(); await resume(); await wait(550); await page.emulateMedia({ reducedMotion: "reduce" }); await wait(120); await shot("mwr-a"); await wait(1500); await shot("mwr-b"); await page.emulateMedia({ reducedMotion: "no-preference" });
    await load("turn"); await enter(); await resume(); await wait(550); await home(); await wait(1200); await enter(); await shot("mwh-a"); await wait(1500); await shot("mwh-b");
    await load("turn"); await enter(); await resume(); await wait(550); const cdp = await page.context().newCDPSession(page); await shot("mwbg-before"); await cdp.send("Page.setWebLifecycleState", { state: "frozen" }); await new Promise((d) => setTimeout(d, 3000)); await cdp.send("Page.setWebLifecycleState", { state: "active" }); await wait(100); await shot("mwbg-a"); await wait(1200); await shot("mwbg-b");
    await load("turn"); await enter(); await resume(); await wait(550); await loss(); await wait(1500); await regain(); await wait(300); await shot("mwl-a");
    return r;
  });
  const enterWith = async (name, init) => { await load(name); await page.evaluate(init); await page.getByRole("link", { name: "Wróć do przejścia" }).click(); await page.locator(".scene").waitFor({ state: "attached" }); };
  const block = () => { window.loop2Decode = HTMLImageElement.prototype.decode; HTMLImageElement.prototype.decode = () => Promise.reject(new Error("blocked")); };
  const unblock = () => page.evaluate(() => { HTMLImageElement.prototype.decode = window.loop2Decode; });
  const nogl = () => { window.loop2Get = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (k, ...a) { return String(k).startsWith("webgl") ? null : window.loop2Get.call(this, k, ...a); }; };
  const regl = () => page.evaluate(() => { HTMLCanvasElement.prototype.getContext = window.loop2Get; });
  await run("blockedOnce", async () => { await enterWith("stick", block); await wait(800); const r = { before: await brief() }; await shot("bl-once-before"); await unblock(); await wait(3200); r.after = await brief(); await shot("bl-once-after"); return r; });
  await run("blockedAll", async () => { await enterWith("stick", block); await wait(4500); const r = { a: await brief() }; await shot("bl-all"); await unblock(); await home(); await enter(); await wait(800); r.next = await brief(); await shot("bl-next"); return r; });
  for (const n of ["deathCold", "done", "meeting"]) await run("blockedEnd_" + n, async () => { await enterWith(n, block); await wait(200); await resume(); await wait(3000); const r = { a: await brief() }; await closeWin(); r.closed = await brief(); await shot("bl-" + n); await unblock(); await home(); await enter(); await closeWin(); await wait(800); r.next = await brief(); await shot("bl-" + n + "-next"); return r; });
  for (const n of ["deathCold", "done", "meeting"]) await run("noGl_" + n, async () => { await enterWith(n, nogl); await wait(300); await resume(); await wait(3000); const r = { a: await brief() }; await closeWin(); r.closed = await brief(); await shot("ng-" + n); await regl(); await home(); await enter(); await closeWin(); await wait(800); r.next = await brief(); await shot("ng-" + n + "-next"); return r; });
  for (const n of ["cutDone", "cutDeath"]) await run(n, async () => {
    await load(n); await enter(); await resume(); const r = {};
    for (let i = 0; i < 9; i++) { await wait(120); await shot(n + "-" + i); r["s" + i] = await brief(); }
    await wait(2500); await closeWin(); await wait(300); await shot(n + "-z"); r.z = await brief(); return r;
  });
  await run("momentSwitches", async () => {
    const r = {};
    const untilDone = async () => { for (let i = 0; i < 80; i++) { const x = await read(); if (x.st === "completed" || x.st === "dead") return x; await wait(50); } };
    for (const n of ["done", "deathCold"]) {
      await load(n); await enter(); await resume(); await untilDone(); await page.emulateMedia({ reducedMotion: "reduce" }); await wait(150); r["rm_" + n] = await brief(); await page.emulateMedia({ reducedMotion: "no-preference" });
      await load(n); await enter(); await resume(); await untilDone(); await page.setViewportSize({ width: 1280, height: 420 }); await page.evaluate(() => scrollTo(0, document.body.scrollHeight)); await wait(3500); r["scroll_" + n] = await brief(); await page.setViewportSize({ width: 1280, height: 900 }); await closeWin(); await shot("ms-scroll-" + n);
      await load(n); await enter(); await resume(); await untilDone(); const cdp = await page.context().newCDPSession(page); await cdp.send("Page.setWebLifecycleState", { state: "frozen" }); await new Promise((d) => setTimeout(d, 3500)); await cdp.send("Page.setWebLifecycleState", { state: "active" }); await wait(300); r["bg_" + n] = await brief(); await closeWin(); await shot("ms-bg-" + n);
    }
    return r;
  });
  await run("walkPause", async () => {
    await load("walkStart"); await enter(); await resume(); await wait(500); await page.getByRole("button", { name: "Pauza" }).click(); const r = {};
    await wait(200); await shot("walkPause-a"); await wait(2500); await shot("walkPause-b"); r.p = await brief(); await resume(); await wait(2500); await shot("walkPause-c"); return r;
  });
  await run("reducedMotion", async () => {
    await load("walkStart"); await enter(); await resume(); const r = {};
    await wait(400); await page.emulateMedia({ reducedMotion: "reduce" }); await wait(150); await shot("rm-a"); r.a = await brief(); await wait(1500); await shot("rm-b"); await wait(3000); await shot("rm-c");
    await page.emulateMedia({ reducedMotion: "no-preference" }); await wait(600); await shot("rm-d"); r.d = await brief(); return r;
  });
  await run("backgroundTab", async () => {
    await load("walkStart"); await enter(); await resume(); await wait(300);
    const cdp = await page.context().newCDPSession(page);
    await page.evaluate(() => { Object.defineProperty(document, "visibilityState", { configurable: true, get: () => "hidden" }); Object.defineProperty(document, "hidden", { configurable: true, get: () => true }); document.dispatchEvent(new Event("visibilitychange")); });
    await cdp.send("Page.setWebLifecycleState", { state: "frozen" }); await new Promise((d) => setTimeout(d, 5000)); await cdp.send("Page.setWebLifecycleState", { state: "active" });
    await page.evaluate(() => { delete document.visibilityState; delete document.hidden; document.dispatchEvent(new Event("visibilitychange")); });
    const r = {}; await wait(150); await shot("bg-a"); r.a = await brief(); await wait(1500); await shot("bg-b"); return r;
  });
  await run("scrolledAway", async () => {
    await load("walkStart"); await enter(); await resume(); await page.setViewportSize({ width: 1280, height: 420 }); await page.evaluate(() => scrollTo(0, document.body.scrollHeight)); await wait(4000);
    const r = { top: await page.evaluate(() => Math.round(document.querySelector(".scene").getBoundingClientRect().bottom)) };
    await page.evaluate(() => scrollTo(0, 0)); await page.setViewportSize({ width: 1280, height: 900 }); await wait(200); await shot("scroll-a"); r.a = await brief(); return r;
  });
  await run("returnScreen", async () => {
    await load("stick"); await enter(); await resume(); await wait(1000); await home(); await wait(1500); await enter(); const r = { a: await brief() }; await shot("return-a"); return r;
  });
  await run("lossRegain", async () => {
    await load("stick"); await enter(); await resume(); await wait(1200); await page.getByRole("button", { name: "Pauza" }).click(); await wait(600); await shot("loss-before");
    const r = {}; await loss(); await wait(500); r.lost = await brief(); await shot("loss-lost"); await regain(); await wait(600); r.back = await brief(); await shot("loss-back"); return r;
  });
  for (const n of ["deathCold", "done", "meeting"]) await run("lost_" + n, async () => {
    await load(n); await enter(); await loss(); await wait(300); await resume(); const r = {};
    await wait(3000); r.lost = await brief(); await shot("lost-" + n); await regain(); await wait(400); r.back = await brief(); await closeWin(); await wait(300); r.closed = await brief(); await shot("lost-" + n + "-back"); await wait(1500); await shot("lost-" + n + "-back2"); return r;
  });
  for (const n of ["deathCold", "done"]) await run("hidden_" + n, async () => {
    await load(n); await enter(); await resume(); await wait(n === "done" ? 1150 : 2150); const r = { mid: await brief() }; await home(); await wait(1500); await enter(); r.back = await brief(); await closeWin(); r.closed = await brief(); await shot("hidden-" + n + "-back"); await wait(1500); await shot("hidden-" + n + "-back2"); return r;
  });
  for (const n of ["deathCold", "done", "meeting"]) await run("reduced_" + n, async () => {
    await page.emulateMedia({ reducedMotion: "reduce" }); await load(n); await enter(); await resume(); await wait(3200); const r = { a: await brief() }; await closeWin(); r.closed = await brief(); await shot("reduced-" + n); await page.emulateMedia({ reducedMotion: "no-preference" }); return r;
  });
  await run("restartInEnd", async () => {
    await load("deathCold"); await enter(); await resume(); await wait(3000); const r = { dead: await brief() };
    await page.getByRole("button", { name: "Restart" }).first().click(); await wait(800); const yes = page.getByRole("button", { name: /Restart|Tak/ }); r.after = await brief(); await shot("restart-a"); await wait(1000); await shot("restart-b"); return r;
  });
  await run("restartPause", async () => {
    await load("wolfRight"); await enter(); await resume(); await wait(2500); await page.getByRole("button", { name: "Pauza" }).click(); await wait(400); await shot("rp-before");
    await page.getByRole("button", { name: "Restart" }).first().click(); await wait(800); const r = { a: await brief(), dialog: (await page.locator("dialog[open]").allInnerTexts()).join("|").slice(0, 200) }; await shot("rp-after"); return r;
  });
  await run("loadPause", async () => {
    const r = {};
    for (const n of ["stick", "otulina", "fireFull", "req"]) { await load(n); await enter(); await wait(500); r[n] = await brief(); await shot("loadpause-" + n); }
    return r;
  });
  return JSON.stringify(out);
}`);
