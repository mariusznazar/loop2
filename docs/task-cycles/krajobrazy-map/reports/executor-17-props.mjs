// The still frames of the drawn layouts with the props of their map, the fire and the mage laid at their places.
import { readPicture, writePicture } from "../../.claude/skills/loop2-scene-art/image.mjs";
import { composeStill } from "../../scripts/scene-stills.mjs";
import { SCENE_KINDS, SCENE_LAYOUTS } from "../../dist/browser/sim/data/scene-landscape.js";
import { SCENE_PROPS, SCENE_FIRE, SCENE } from "../../dist/browser/sim/data/scene.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
const read = (f) => readPicture(`assets/sprites/${f}`);
const keys = [...process.argv[3].split(",")], S = 3;
const out = { width: 336 * S, height: (152 + 4) * S * keys.length, data: new Uint8Array(336 * S * (156 * S * keys.length) * 4) };
for (const [i, k] of keys.entries()) {
  const layout = SCENE_LAYOUTS[k];
  const frame = await composeStill({ layout, ground: SCENE_KINDS[layout.kind].ground, sky: [120, 140, 150], pictureOf: read, farScale: process.argv[4] ?? "perspective" });
  const map = Object.values(MAPS).find((m) => m.layout === k);
  const spots = [...map.resources.map(({ id }) => SCENE_PROPS[id]), SCENE_FIRE,
    { picture: { file: "mage-idle.png", width: 64, height: 64 }, place: { x: SCENE.clearingX, y: 136 } }];
  for (const { picture: p, place } of spots) {
    const im = read(p.file);
    for (let y = 0; y < p.height; y++) for (let x = 0; x < p.width; x++) {
      const s = (y * im.width + x) * 4; if (im.data[s + 3] < 128) continue;
      const Y = place.y - p.height + y, X = place.x + x; if (Y < 0 || Y > 151) continue;
      frame.data.set(im.data.subarray(s, s + 4), (Y * 336 + X) * 4);
    }
  }
  for (let y = 0; y < 152 * S; y++) for (let x = 0; x < 336 * S; x++) {
    const s = (Math.floor(y / S) * 336 + Math.floor(x / S)) * 4;
    out.data.set(frame.data.subarray(s, s + 4), ((y + i * 156 * S) * out.width + x) * 4);
  }
}
writePicture(process.argv[2], out);
