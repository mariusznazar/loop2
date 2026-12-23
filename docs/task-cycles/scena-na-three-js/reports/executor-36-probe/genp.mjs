// node gen.mjs <out.js> <shotdir> <mode> <names...>  — one run-code file that walks the named states.
import { readFileSync, writeFileSync } from "node:fs";
const [out, dir, mode, ...names] = process.argv.slice(2);
const docs = Object.fromEntries(names.map((n) => [n, JSON.parse(readFileSync(`.runs/executor-36/${process.env.ACTS ?? "acts"}/${n}.json`, "utf8"))]));
const body = `async (page) => {
  const docs = ${JSON.stringify(docs)};
  const out = {};
  const errors = [];
  const onConsole = (m) => { if (m.type() === "error" || m.type() === "warning") errors.push(m.text().slice(0, 160)); };
  const onPage = (e) => errors.push("pageerror " + e.message.slice(0, 160));
  page.on("console", onConsole); page.on("pageerror", onPage);
  const read = () => page.evaluate(() => {
    const s = document.querySelector(".scene");
    const c = s?.querySelector("canvas");
    return { canvas: !!c, still: !!s?.querySelector(".scene-still"), note: !!document.querySelector(".scene-note"),
      standing: s?.dataset.standing ?? null, h: s ? Math.round(s.getBoundingClientRect().height) : 0, w: s ? Math.round(s.getBoundingClientRect().width) : 0,
      badge: document.querySelector(".scene-badge-words")?.textContent ?? null,
      flight: !!document.querySelector(".scene-flight-plaque"), plaques: document.querySelectorAll(".scene-discovery-plaque").length,
      window: !!document.querySelector(".end-window") };
  });
  for (const [name, saved] of Object.entries(docs)) {
    errors.length = 0;
    try {
      await page.evaluate(() => { location.hash = "#/"; }); out.__page = await page.evaluate(() => ({ w: innerWidth, touch: navigator.maxTouchPoints }));
      await page.evaluate(async (saved) => {
        for (let i = 0; i < 4; i++) {
          const now = await (await fetch("/api/saved-game")).json();
          const r = await fetch("/api/saved-game", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ version: saved.version, basedOn: now.save?.revision ?? 0, game: saved.game }) });
          if (r.status === 200) return;
        }
        throw new Error("not saved");
      }, saved);
      await page.reload();
      await page.getByRole("link", { name: "Wróć do przejścia" }).click({ timeout: 5000 });
      await page.locator(".scene").waitFor({ timeout: 5000 });
      await page.waitForTimeout(300);
      const skip = page.getByRole("button", { name: "Pomiń samouczek" }); if (await skip.count()) await skip.click();
      const go = page.getByRole("button", { name: "Wznów" }).first();
      if (await go.count()) await go.click({ timeout: 3000 });
      const samples = [];
      let shot = 0;
      for (let i = 0; i < ${mode === "quick" ? 8 : 14}; i++) {
        await page.waitForTimeout(350);
        const s = await read(); samples.push(s);
        if (s.h && (i === 1 || i === 4 || i === ${mode === "quick" ? 7 : 13}) && !(s.window)) { await page.locator(".scene").screenshot({ path: "${dir}/" + name + "-" + (shot++) + ".png", timeout: 4000 }).catch((e) => errors.push("shot " + e.message.slice(0, 80))); }
      }
      let after = null;
      const close = page.locator(".end-window button", { hasText: "✕" });
      if (await close.count()) { await close.first().click({ timeout: 3000 }); await page.waitForTimeout(500); const a = await read(); after = { canvas: a.canvas, still: a.still, standing: a.standing, h: a.h }; if (a.h) await page.locator(".scene").screenshot({ path: "${dir}/" + name + "-9after.png", timeout: 4000 }); }
      const uniq = (k) => [...new Set(samples.map((s) => String(s[k])))];
      out[name] = { canvas: uniq("canvas"), still: uniq("still"), note: uniq("note"), standing: uniq("standing"), badge: uniq("badge"), flight: samples.some((s) => s.flight), plaques: Math.max(...samples.map((s) => s.plaques)), window: samples.map((s) => s.window ? 1 : 0).join(""), size: uniq("w") + "x" + uniq("h"), errors: [...errors], after };
    } catch (e) { out[name] = { failed: e.message.slice(0, 200), errors: [...errors] }; }
  }
  page.off("console", onConsole); page.off("pageerror", onPage);
  out.__renderer = await page.evaluate(() => { const c = document.querySelector(".scene canvas"); if (!c) return null; const gl = c.getContext("webgl2"); const i = gl.getExtension("WEBGL_debug_renderer_info"); return gl.getParameter(i ? i.UNMASKED_RENDERER_WEBGL : gl.RENDERER) + " still=" + !!document.querySelector(".scene .scene-still") + " sideScroll=" + (document.documentElement.scrollWidth > innerWidth); }); return JSON.stringify(out);
}`;
writeFileSync(out, body);
