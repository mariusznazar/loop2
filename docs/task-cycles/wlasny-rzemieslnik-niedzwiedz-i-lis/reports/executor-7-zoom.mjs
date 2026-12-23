// Every frame of a motion of every variant, enlarged on the scene's snow and on a dark ground.
import { createRequire } from "node:module";
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const require = createRequire(
  "file:///the globally installed Playwright CLI",
);
const { chromium } = require("playwright");
const here = (name) => fileURLToPath(new URL(name, import.meta.url));
const dist = "../../dist/drawings/";
const variants = JSON.parse(await readFile(here(`${dist}variants.json`), "utf8"));
const browser = await chromium.launch({ headless: true, channel: "chrome" });
const page = await browser.newPage();

async function sheet(name, identifier, part, labels, zoom) {
  const rows = [];
  for (const label of labels) {
    const v = variants.find((v) => v.identifier === identifier && v.label === label);
    const f = v.files.find((f) => f.part === part);
    const bytes = await readFile(here(dist + f.address));
    rows.push({ label, ...f, src: `data:image/png;base64,${bytes.toString("base64")}` });
  }
  const data = await page.evaluate(
    async ({ rows, zoom }) => {
      const width = Math.max(...rows.map((r) => r.frames * (r.width * zoom + 6)));
      const height = rows[0].height * zoom + 6;
      const c = document.createElement("canvas");
      c.width = width + 70;
      c.height = rows.length * height;
      const pen = c.getContext("2d");
      pen.fillStyle = "#000";
      pen.fillRect(0, 0, c.width, c.height);
      pen.imageSmoothingEnabled = false;
      for (const [y, r] of rows.entries()) {
        const image = new Image();
        image.src = r.src;
        await image.decode();
        pen.fillStyle = "#fff";
        pen.fillText(r.label, 4, y * height + 20);
        for (let x = 0; x < r.frames; x++) {
          const left = 70 + x * (r.width * zoom + 6);
          pen.fillStyle = "#c2d0d1";
          pen.fillRect(left, y * height, r.width * zoom, r.height * zoom);
          pen.drawImage(image, x * r.width, 0, r.width, r.height, left, y * height, r.width * zoom, r.height * zoom);
          pen.fillStyle = "#fff";
          pen.fillText(String(x), left + 4, y * height + 12);
        }
      }
      return c.toDataURL();
    },
    { rows, zoom },
  );
  await writeFile(here(`zoom-${name}.png`), Buffer.from(data.split(",")[1], "base64"));
}

for (const part of ["run", "death", "bend"])
  await sheet(`craftsman-${part}`, "craftsman", part, ["1", "2", "3"], 4);
await sheet("craftsman-kaftan-death", "craftsman", "death", ["1-kaftan", "2-kaftan", "3-kaftan"], 4);
for (const animal of ["bear", "fox"])
  for (const part of ["run", "bite", "death"])
    await sheet(`${animal}-${part}`, animal, part, ["1", "2", "3"], 3);
await sheet("mage-death", "elementalMage", "death", ["2", "2-kaftan"], 4);
await sheet("mage-run", "elementalMage", "run", ["2", "2-kaftan"], 4);
await browser.close();
