import { chromium } from "playwright-core";
import { fileURLToPath } from "node:url";
import { serveDrawings } from "./scripts/drawings.mjs";
const server = await serveDrawings(
  fileURLToPath(new URL("dist/drawings/", import.meta.url)),
);
const url = `http://127.0.0.1:${server.address().port}/rysunki/`;
const browser = await chromium.launch({
  args: ["--use-angle=d3d11", "--enable-gpu"],
});
const say = (o) => console.log(JSON.stringify(o));
const cases = [
  ["computer", { viewport: { width: 1280, height: 800 } }],
  ["phone", { viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true }],
  ["reduced", { viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" }],
];
try {
  for (const [name, o] of cases) {
    const page = await browser.newPage(o);
    const lines = [];
    page.on("console", (m) => lines.push(`${m.type()}: ${m.text()}`));
    page.on("pageerror", (e) => lines.push(`pageerror ${e.message}`));
    page.on("requestfailed", (r) => lines.push(`failed ${r.url()}`));
    page.on("response", (r) => r.status() >= 400 && lines.push(`${r.status()} ${r.url()}`));
    await page.addInitScript(() => {
      const get = HTMLCanvasElement.prototype.getContext;
      window.__gl = [];
      HTMLCanvasElement.prototype.getContext = function (k, ...a) {
        const c = get.call(this, k, ...a);
        if (k === "webgl2" && c && !window.__gl.includes(c)) window.__gl.push(c);
        return c;
      };
    });
    await page.goto(url);
    await page.waitForSelector("canvas[data-scale]");
    await page.waitForTimeout(1500);
    say({
      name,
      ...(await page.evaluate(() => {
        const gl = window.__gl.find((c) => !c.isContextLost());
        const i = gl?.getExtension("WEBGL_debug_renderer_info");
        return {
          card: gl && i ? gl.getParameter(i.UNMASKED_RENDERER_WEBGL) : null,
          live: window.__gl.filter((c) => !c.isContextLost()).length,
          width: [document.documentElement.scrollWidth, innerWidth],
          groups: document.querySelectorAll(".drawing-group").length,
          canvases: document.querySelectorAll("canvas[data-scale]").length,
          rows: [...document.querySelectorAll(".drawing-group")]
            .slice(0, 1)
            .flatMap((g) =>
              [...g.querySelectorAll(".drawing-row")].map((r) => {
                const c = [...r.querySelectorAll("figure")];
                const s = r.querySelector(".drawing-row-cells");
                return [
                  r.querySelector("h4")?.textContent,
                  c.map((x) => x.querySelector("figcaption").textContent + ":" + (x.querySelector(".drawing-gap")?.textContent ?? "ok")),
                  new Set(c.map((x) => Math.round(x.getBoundingClientRect().top))).size,
                  s.scrollWidth,
                  s.clientWidth,
                ];
              }),
            ),
          cannot: document.querySelectorAll(".drawings-cannot").length,
          credits: document.querySelectorAll(".drawings-credits li").length,
        };
      })),
    });
    // How many different pictures each small canvas shows within a second.
    say(
      await page.evaluate(async () => {
        const out = {};
        for (const c of document.querySelectorAll("canvas[data-scale='1']")) {
          c.scrollIntoView({ block: "center", inline: "center" });
          await new Promise((r) => setTimeout(r, 120));
          const seen = new Set();
          let blank = true;
          for (let i = 0; i < 9; i++) {
            const d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data;
            let h = 0;
            for (let j = 0; j < d.length; j += 4) {
              h = (h * 31 + d[j] + d[j + 1] * 3 + d[j + 2] * 7) | 0;
              if (d[j] !== d[0] || d[j + 1] !== d[1]) blank = false;
            }
            seen.add(h);
            await new Promise((r) => setTimeout(r, 110));
          }
          const group = c.closest(".drawing-group").querySelector("h3").textContent;
          const row = c.closest(".drawing-row").querySelector("h4")?.textContent ?? "";
          const cell = c.closest("figure").querySelector("figcaption").textContent;
          out[`${group}/${row}/${cell}`] = blank ? "BLANK" : seen.size;
        }
        return out;
      }),
    );
    await page.evaluate(() => scrollTo(0, 0));
    await page.waitForTimeout(400);
    await page.screenshot({ path: `shot-${name}.png` });
    if (name === "computer") {
      const state = async (when) =>
        say({
          when,
          ...(await page.evaluate(() => ({
            cannot: [...document.querySelectorAll(".drawings-cannot")].map((e) => e.textContent),
            hidden: [...document.querySelectorAll(".drawings-section")].every((e) => e.hidden),
            foot: !!document.querySelector(".drawings-foot"),
            live: window.__gl.filter((c) => !c.isContextLost()).length,
          }))),
        });
      await page.evaluate(() => {
        window.__x = window.__gl
          .filter((c) => !c.isContextLost())
          .map((c) => c.getExtension("WEBGL_lose_context"));
        window.__x.forEach((e) => e.loseContext());
      });
      await page.waitForTimeout(500);
      await state("lost");
      await page.evaluate(() => window.__x.forEach((e) => e.restoreContext()));
      await page.waitForTimeout(1000);
      await state("regained");
      await page.locator("button", { hasText: "wymagana" }).click();
      await page.waitForTimeout(500);
      await page.screenshot({ path: "shot-tint.png" });
      await state("tinted");
    }
    say({ name, lines: [...new Set(lines)].slice(0, 10) });
    await page.close();
  }
} finally {
  await browser.close();
  server.close();
}
