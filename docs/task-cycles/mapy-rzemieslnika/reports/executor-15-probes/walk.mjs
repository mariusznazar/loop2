import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { startGame } from "./game.mjs";
import { near, RUNGS } from "./near.mjs";
import { createCharacter, send } from "../../dist/browser/sim/game.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { HINTS } from "../../dist/browser/sim/data/hints.js";
import { newKnowingGame } from "../../tests/sim/understanding-fixture.mjs";
const out = ".runs/executor-15/walk"; mkdirSync(out, { recursive: true });
const measure = (0, eval)(`(${readFileSync(".claude/skills/loop2-play/phone-measure.js", "utf8").replace(/^\s*\/\/.*$/gm, "").trim().replace(/;$/, "")})`);
const log = []; const say = (...a) => log.push(a.map((x) => (typeof x === "string" ? x : JSON.stringify(x))).join(" "));
const rungs = Object.keys(RUNGS);
const team = (solved) => { let s = createCharacter(newKnowingGame(), "Bartnik", "craftsman").state; return { ...s, hints: { shown: Object.keys(HINTS), restored: false }, solvedMaps: solved }; };
const only = process.argv[2]; const want = (n) => !only || only.includes(n);
const g = await startGame();
try {
  const openers = rungs.map((r) => MAPS[r].opensAfter);
  if (want("1")) {
    // 1: the opener not solved
    await g.put(team(Object.keys(MAPS).filter((id) => !rungs.includes(id) && !openers.includes(id))));
    for (const layout of ["computer", "phone"]) {
      const p = await g.page(layout); await p.goto(`${g.origin}/#/mapy`); await p.locator(".region-strips").first().waitFor();
      const r = await p.evaluate((ids) => ids.map((id) => document.querySelectorAll(`a[href="#/mapy/${id}"]`).length), rungs);
      say("CASE1 links to rungs, openers unsolved", layout, r, "openers", await p.evaluate((ids) => ids.map((id) => document.querySelectorAll(`a[href="#/mapy/${id}"]`).length), openers));
      for (const id of rungs.slice(0, 1)) { await p.goto(`${g.origin}/#/mapy/${id}`); await p.waitForTimeout(500); say("CASE1 by address", layout, await p.evaluate(() => location.hash + " | " + document.querySelector("main").innerText.slice(0, 160).replace(/\n/g, " / "))); }
      await p.context().close();
    }
  }
  if (want("2")) {
    await g.put(team(Object.keys(MAPS).filter((id) => !rungs.includes(id))));
    for (const layout of ["computer", "phone"]) {
      const p = await g.page(layout); await p.goto(`${g.origin}/#/mapy`); await p.locator(".region-strips").first().waitFor();
      for (const id of rungs) {
        await p.goto(`${g.origin}/#/mapy`);
        const link = p.locator(`.region-strips a[href="#/mapy/${id}"]`).first();
        await link.scrollIntoViewIfNeeded();
        say("CASE2 circle", layout, id, (await link.ariaSnapshot()).replace(/\n/g, " "));
        if (id === rungs[0] || id === "slopePass2") await p.screenshot({ path: `${out}/strip-${layout}-${id}.png` });
        if (layout === "phone") await link.tap(); else await link.click();
        await p.locator(".map-page-name").waitFor(); await p.waitForTimeout(250);
        const text = await p.locator(".map-page").innerText();
        say("CASE3 page", layout, id, await p.evaluate(() => location.hash));
        if (layout === "computer") say(text);
        for (const [n, t] of [["goal", MAPS[id].goalText], ["condition", MAPS[id].solvingText]]) say("  holds", n, text.includes(t));
        if (layout === "phone") { const m = await measure(p); say("  MEASURE", m); }
        await p.screenshot({ path: `${out}/page-${layout}-${id}.png`, fullPage: true });
      }
      await p.goto(`${g.origin}/#/mapy`); await p.getByRole("button", { name: /Co daje/ }).click(); await p.waitForTimeout(200);
      say("CASE4 Co daje", layout, await p.evaluate((ids) => ids.map((id) => [...document.querySelectorAll(`a[href="#/mapy/${id}"]`)].filter((a) => a.checkVisibility()).map((a) => (a.closest("li") ?? a).innerText.replace(/\s*\n\s*/g, " / "))[0]), rungs));
      if (layout === "phone") say("  MEASURE", await measure(p));
      say("console", layout, p.lines); await p.context().close();
    }
  }
  if (want("5")) {
    for (const map of rungs) {
      const n = near(map);
      for (const layout of ["computer", "phone"]) {
        await g.put(n.state);
        const p = await g.page(layout); await p.goto(`${g.origin}/#/postac/1/przejscie`); await p.locator(".scene canvas").waitFor();
        await p.waitForTimeout(400);
        say("CASE5 scene", map, layout, "seed", n.seed, "minute", n.state.run.minute, await p.evaluate(() => ({ still: document.querySelectorAll(".scene .scene-still").length, note: [...document.querySelectorAll(".scene-note")].map((e) => e.innerText), renderer: (() => { const gl = document.querySelector(".scene canvas").getContext("webgl2"); const x = gl.getExtension("WEBGL_debug_renderer_info"); return gl.getParameter(x.UNMASKED_RENDERER_WEBGL); })(), canvas: document.querySelector(".scene canvas").getBoundingClientRect().width })));
        await p.getByRole("button", { name: "Wznów" }).click();
        await p.waitForTimeout(700);
        await p.locator(".scene").screenshot({ path: `${out}/scene-${layout}-${map}.png` });
        await p.screenshot({ path: `${out}/run-${layout}-${map}.png` });
        if (layout === "phone") say("  MEASURE run", await measure(p));
        const dialog = p.getByRole("dialog"); await dialog.waitFor({ timeout: 15000 });
        await p.waitForTimeout(1200);
        const text = await dialog.innerText();
        say("CASE6 end", map, layout, "holds completion text", text.includes(MAPS[map].completionText), "|", text.slice(0, 700).replace(/\n+/g, " / "));
        if (layout === "phone") say("  MEASURE end", await measure(p));
        await p.screenshot({ path: `${out}/end-${layout}-${map}.png` });
        say("console", p.lines); await p.context().close();
      }
    }
  }
} catch (e) { say("ERROR", String(e.stack)); }
finally { await g.stop(); writeFileSync(`${out}/log-${only ?? "all"}.txt`, log.join("\n"), "utf8"); }
