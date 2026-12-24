// Writes run-code scripts: walk-<n>.js. argv: origin, prefix (desktop|phone), then map:how ...
import { writeFileSync } from "node:fs";
import { knownTeam } from "../../tests/browser/known-game.mjs";
import { HINTS } from "../../dist/browser/sim/data/hints.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { newGame, createCharacter, send, withSaveTime, setPaused, advanceMinutes } from "../../dist/browser/sim/game.js";
import { savedGame, loadSavedGame } from "../../dist/browser/sim/saved-game.js";
const [origin, prefix, ...wanted] = process.argv.slice(2);
function stateOf(mapId, how) {
  const fresh = createCharacter(newGame(), "Agent").state;
  const base = how === "find" ? { ...fresh, solvedMaps: Object.keys(MAPS), hints: { shown: Object.keys(HINTS), restored: false } } : knownTeam();
  for (let seed = 1; seed < 60; seed++) {
    let s = send(base, { mapId, characterId: 1 }, seed).state; if (s.run === null) throw new Error("not sent");
    if (how === "plain") { s = advanceMinutes(s, 5).state; return lit(s); }
    for (let i = 0; i < 900; i++) { const next = advanceMinutes(s, 1).state; if (!next.run || next.run.death || next.run.completion) break;
      if (how === "find" && next.discovery) return s;
      if (how === "gather" && ["gather","patrol"].includes(next.run.current?.activity.action?.kind)) return lit(next);
      if (how === "fight" && next.run.activeCombat) return lit(next);
      s = next.discovery ? setPaused(next, false).state : next; }
  }
  throw new Error(`no ${how} on ${mapId}`);
}
const lit = (s) => ({ ...s, run: { ...s.run, campfires: [{ at: s.run.character.at, minutesLeft: 90 }] } });
const docs = {};
for (const arg of wanted) { const [m, how] = arg.split(":"); const s = setPaused(stateOf(m, how), true).state; const doc = savedGame(withSaveTime(s, Date.now())); const back = loadSavedGame(JSON.parse(JSON.stringify(doc))); console.log(arg, s.run.minute, JSON.stringify(back).slice(0, 60)); docs[arg] = doc; }
writeFileSync(".runs/merge-3/walk.js", `async (page) => {
  const docs = ${JSON.stringify(docs)}, done = [];
  const errors = []; page.on("console", (m) => { if (m.type() === "error") errors.push(m.text().slice(0, 200)); });
  await page.goto("${origin}/styles.css");
  const pass = "Agent-haslo-12345";
  done.push(await page.evaluate(async (pass) => (await fetch("/api/accounts", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: "agent${Date.now()}@example.test", password: pass, passwordConfirmation: pass }) })).status, pass));
  for (const [name, saved] of Object.entries(docs)) {
    const file = ".runs/merge-3/shots/${prefix}-" + name.replace(":", "-"), find = name.endsWith("find");
    await page.goto("${origin}/styles.css");
    const put = await page.evaluate(async (saved) => { const current = await (await fetch("/api/saved-game")).json();
      return (await fetch("/api/saved-game", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ version: saved.version, basedOn: current.save?.revision ?? 0, game: saved.game }) })).status; }, saved);
    await page.clock.install();
    const asked = []; const note = (q) => { if (q.url().includes("/sprites/")) asked.push(q.url().split("/").pop().split("?")[0]); }; page.on("request", note);
    let hold = true; await page.route(/sprites\\/(edge|deep|ravine|forest)-/, async (route) => { while (hold) await new Promise((r) => setTimeout(r, 50)); await route.continue(); });
    await page.goto("${origin}/#/mapy", { waitUntil: "commit" });
    const back = page.getByRole("link", { name: "Wróć do przejścia" });
    await back.waitFor({ timeout: 15000 });
    await page.clock.pauseAt(new Date(Date.now() + 60000));
    await back.click();
    await page.waitForTimeout(500);
    const before = await page.evaluate(() => [document.querySelectorAll(".scene canvas").length, document.querySelectorAll(".scene .scene-still").length]);
    await page.locator(".scene").screenshot({ path: file + "-still.png" });
    hold = false;
    await page.locator(".scene canvas").waitFor();
    await page.getByRole("button", { name: "Wznów" }).click();
    let at = 0;
    for (const wait of find ? [1080, 1200, 1350, 2100] : [400, 2300]) { await page.clock.runFor(wait - at); at = wait; await page.waitForTimeout(350); await page.locator(".scene").screenshot({ path: file + "-" + wait + ".png" }); }
    const seen = await page.evaluate(() => { const c = document.querySelector(".scene canvas"), gl = c.getContext("webgl2"), i = gl.getExtension("WEBGL_debug_renderer_info"), b = c.getBoundingClientRect(); return [gl.getParameter(i.UNMASKED_RENDERER_WEBGL), "still " + document.querySelectorAll(".scene .scene-still").length, b.width + "x" + b.height, innerWidth, document.documentElement.scrollWidth, (document.body.innerText.match(/Minuta[^\\n]*/) || [])[0]]; });
    done.push([name, put, before, seen, [...new Set(asked)].filter((n) => /^(edge|deep|forest|ravine)/.test(n)).join(" ")]);
    page.off("request", note); await page.unrouteAll({ behavior: "ignoreErrors" });
    await page.clock.resume();
  }
  return { done, errors };
}`);
