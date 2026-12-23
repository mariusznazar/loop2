// Walk of the drawings page: serves dist/drawings/ and captures every motion of every figure.
import { createRequire } from "node:module";
import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { serveDrawings } from "../../scripts/drawings.mjs";

const require = createRequire(
  "file:///the globally installed Playwright CLI",
);
const { chromium } = require("playwright");
const out = (name) => fileURLToPath(new URL(name, import.meta.url));
const server = await serveDrawings(out("../../dist/drawings/"));
const url = `http://127.0.0.1:${server.address().port}/rysunki/`;
const browser = await chromium.launch({
  headless: true,
  channel: "chrome",
  args: ["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"],
});
const report = { url, console: [] };

async function open(viewport, phone) {
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: 1,
    hasTouch: phone,
    isMobile: phone,
  });
  const page = await context.newPage();
  page.on("console", (m) => report.console.push(`${m.type()} ${m.text()}`));
  page.on("pageerror", (e) => report.console.push(`pageerror ${e.message}`));
  await page.addInitScript(() => {
    window.gls = [];
    const get = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (kind, ...rest) {
      const got = get.call(this, kind, ...rest);
      if (kind === "webgl2" && got) window.gls.push(got);
      return got;
    };
  });
  await page.clock.install();
  await page.goto(url);
  await page.locator(".drawing-group canvas").first().waitFor();
  await page.waitForLoadState("networkidle");
  await page.clock.runFor(500);
  await page.clock.pauseAt(new Date(Date.now() + 60000));
  return { context, page };
}


// Index, heading, rows and labels of every group of figures, read from the page.
const groupsOf = (page) =>
  page.evaluate(() =>
    [...document.querySelectorAll(".drawing-group")]
      .map((group, index) => ({
        index,
        kind: group.dataset.kind,
        name: group.querySelector("h3").textContent,
        rows: [...group.querySelectorAll(".drawing-row")].map((row) => ({
          name: row.querySelector("h4")?.textContent,
          labels: [...row.querySelectorAll("figcaption")].map((f) => f.textContent),
          gaps: row.querySelectorAll(".drawing-gap").length,
        })),
      }))
      .filter((g) => g.kind === "characters" || g.kind === "creatures"),
  );

// ---- wide page: every distinct frame of every row, both sizes, into one sheet per motion
const wide = await open({ width: 3200, height: 1200 }, false);
const groups = await groupsOf(wide.page);
report.groups = groups;
await wide.page.addStyleTag({ content: ".app-main { max-width: none !important }" });
for (const group of groups) {
  for (let r = 0; r < group.rows.length; r++) {
    const row = wide.page
      .locator(".drawing-group")
      .nth(group.index)
      .locator(".drawing-row")
      .nth(r);
    await row.scrollIntoViewIfNeeded();
    await wide.page.waitForTimeout(150);
    await wide.page.clock.runFor(50);
    const seen = [];
    const order = [];
    for (let step = 0; step < 130; step++) {
      await wide.page.clock.runFor(40);
      const shot = await row.evaluate((node) =>
        [...node.querySelectorAll("canvas")].map((c) => c.toDataURL()),
      );
      const key = shot.join();
      let at = seen.findIndex((s) => s.key === key);
      if (at < 0) at = seen.push({ key, shot }) - 1;
      if (order.at(-1) !== at) order.push(at);
    }
    group.rows[r].distinct = seen.length;
    group.rows[r].order = order.slice(0, 24);
    const labels = group.rows[r].labels;
    for (const [sizeIndex, scale] of [[0, 1], [1, 2]]) {
      const data = await wide.page.evaluate(
        async ({ frames, labels, sizeIndex, scale }) => {
          const load = (src) =>
            new Promise((done) => {
              const i = new Image();
              i.onload = () => done(i);
              i.src = src;
            });
          const rows = await Promise.all(
            labels.map((_, cell) =>
              Promise.all(frames.map((f) => load(f[cell * 2 + sizeIndex]))),
            ),
          );
          const w = Math.min(rows[0][0].width, 100 * scale);
          const h = Math.min(rows[0][0].height, 80 * scale);
          const sheet = document.createElement("canvas");
          sheet.width = 60 + frames.length * (w + 4);
          sheet.height = labels.length * (h + 4);
          const pen = sheet.getContext("2d");
          pen.fillStyle = "#000";
          pen.fillRect(0, 0, sheet.width, sheet.height);
          rows.forEach((cells, y) => {
            pen.fillStyle = "#fff";
            pen.font = "12px sans-serif";
            pen.fillText(labels[y], 2, y * (h + 4) + h / 2);
            cells.forEach((image, x) => {
              pen.drawImage(
                image,
                Math.floor((image.width - w) / 2),
                image.height - h,
                w,
                h,
                60 + x * (w + 4),
                y * (h + 4),
                w,
                h,
              );
            });
          });
          return sheet.toDataURL();
        },
        { frames: seen.map((s) => s.shot), labels, sizeIndex, scale },
      );
      await writeFile(
        out(`sheet-${group.name}-${group.rows[r].name}-${scale}x.png`),
        Buffer.from(data.split(",")[1], "base64"),
      );
    }
  }
}
report.renderer = await wide.page.evaluate(() =>
  window.gls.map((gl) => {
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    return gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER);
  }),
);

// ---- the lowest opaque row and the frame edges of every sheet, against the present one
report.lines = await wide.page.evaluate(async () => {
  const variants = await (await fetch("variants.json")).json();
  const measure = async (address, width, height, frames) => {
    const image = new Image();
    image.src = address;
    await image.decode();
    const c = document.createElement("canvas");
    c.width = image.width;
    c.height = image.height;
    const pen = c.getContext("2d");
    pen.drawImage(image, 0, 0);
    return Array.from({ length: frames }, (_, f) => {
      const d = pen.getImageData(f * width, 0, width, height).data;
      let low = -1, high = height, left = width, right = -1;
      for (let y = 0; y < height; y++)
        for (let x = 0; x < width; x++)
          if (d[(y * width + x) * 4 + 3] > 0) {
            low = Math.max(low, y);
            high = Math.min(high, y);
            left = Math.min(left, x);
            right = Math.max(right, x);
          }
      return { below: height - 1 - low, top: high, left, right: width - 1 - right };
    });
  };
  const result = {};
  for (const v of variants.filter((v) => v.kind !== "things" && v.kind !== "landscapes"))
    for (const f of v.files)
      result[`${v.identifier}/${v.label}/${f.part}`] = {
        sink: v.sink ?? 0,
        frames: await measure(f.address, f.width, f.height, f.frames),
      };
  return result;
});
await wide.context.close();

// ---- a page 360 px wide and the computer layout: counts, layout and screenshots as seen
for (const [name, viewport, phone] of [
  ["phone", { width: 360, height: 740 }, true],
  ["desktop", { width: 1280, height: 720 }, false],
]) {
  const { context, page } = await open(viewport, phone);
  report[name] = await page.evaluate(() => ({
    width: document.documentElement.clientWidth,
    scrollsSideways:
      document.documentElement.scrollWidth > document.documentElement.clientWidth,
    gaps: document.querySelectorAll(".drawing-gap").length,
  }));
  for (const group of await groupsOf(page)) {
    for (let r = 0; r < group.rows.length; r++) {
      const cells = page
        .locator(".drawing-group")
        .nth(group.index)
        .locator(".drawing-row")
        .nth(r)
        .locator(".drawing-row-cells");
      await cells.evaluate((node) => node.scrollIntoView({ block: "center" }));
      // As many screenfuls of the strip as it takes to show every cell whole.
      const per = phone ? 1 : 3;
      const count = group.rows[r].labels.length;
      for (let at = 0; at < count; at += per) {
        await cells.evaluate((node, at) => {
          const cell = node.children[at];
          node.scrollLeft +=
            cell.getBoundingClientRect().left - node.getBoundingClientRect().left;
        }, at);
        await page.waitForTimeout(120);
        await page.clock.runFor(100);
        await page.screenshot({
          path: out(`${name}-${group.name}-${group.rows[r].name}-${at}.png`),
        });
      }
    }
  }
  await context.close();
}

await browser.close();
server.close();
await writeFile(out("walk.json"), JSON.stringify(report, null, 1));
console.log(JSON.stringify({ ...report, lines: undefined }, null, 1));
