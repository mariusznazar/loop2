// Draws the drawings page with the whole frame and with the closer view, reads console errors and takes
// screenshots of the first fight-sized cells on a map with heat and on the first map.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { chromium } from "playwright-core";

const root = join(process.cwd(), "dist/drawings");
const out = join(process.cwd(), ".runs/executor-18");
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".json": "application/json" };
const server = createServer(async (request, response) => {
  let path = normalize(decodeURIComponent(request.url.split("?")[0])).replace(/^[\\/]+/, "");
  if (path === "" || path === ".") path = "index.html";
  try {
    const body = await readFile(join(root, path));
    response.writeHead(200, { "content-type": types[extname(path)] ?? "application/octet-stream" });
    response.end(body);
  } catch {
    response.writeHead(404).end();
  }
});
await new Promise((done) => server.listen(0, "127.0.0.1", done));
const browser = await chromium.launch();
try {
  for (const [name, view] of [ ["whole", null], ["close", { x: 36.75, y: 33.25, width: 262.5, height: 118.75 }] ]) {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    const messages = [];
    page.on("console", (message) => messages.push(`${message.type()} ${message.text()}`));
    page.on("pageerror", (error) => messages.push(`pageerror ${error.message}`));
    if (view) await page.addInitScript((given) => { globalThis.probeView = given; }, view);
    await page.goto(`http://127.0.0.1:${server.address().port}/index.html`);
    for (const map of ["first", "deadZone"]) {
      if (map !== "first") await page.getByLabel("Mapa").selectOption(map);
      await page.waitForTimeout(2500);
      const group = page.locator('.drawing-group[data-kind="creatures"]').first();
      await group.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);
      await page.locator("canvas[data-scale='2'], [data-scale='2']").first().screenshot({ path: join(out, `${name}-${map}-cell.png`) });
      await page.screenshot({ path: join(out, `${name}-${map}-page.png`) });
    }
    console.log(name, "cannot-draw:", await page.locator(".drawings-cannot").count(), "messages:", JSON.stringify(messages.filter((m) => /error|warn|shader/i.test(m)).slice(0, 8)));
    await page.close();
  }
} finally {
  await browser.close();
  server.close();
}
