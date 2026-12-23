// node docs/task-cycles/wlasny-mag-i-wilk/reports/reviewer-7-bare-probe.mjs <root of a tree of 6aa75d70>
// Lists each pixel of the bare torso that no garment covers in the finished frames of mage 3.
import { pathToFileURL } from "node:url";
const root = pathToFileURL(process.argv[2] + "/").href;
const { readFigure } = await import(root + "scripts/mage-materials.mjs");
const { joinFigure } = await import(root + "scripts/mage-sprites.mjs");
for (const worn of [ [], ["kaftan"]]) {
  const figure = readFigure(process.argv[2] + "/assets/sprite-sources/mage-3");
  for (const { layers } of figure.drawings.get("torso").values())
    for (let i = 0; i < layers.body.data.length; i += 4)
      if (layers.body.data[i + 3]) layers.body.data.set([255, 0, 255], i);
  for (const [name, { width, data }] of Object.entries(joinFigure(figure, worn).sheets))
    for (let i = 0; i < data.length; i += 4)
      if (data[i + 3] && data[i] === 255 && data[i + 1] === 0 && data[i + 2] === 255) {
        const x = (i / 4) % width;
        console.log(worn[0] ?? "plain", name, "frame", Math.floor(x / 64) + 1, "at", x % 64, Math.floor(i / 4 / width));
      }
}
