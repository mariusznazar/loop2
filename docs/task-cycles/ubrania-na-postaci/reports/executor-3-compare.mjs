// Compares the undressed figure laid from the new layer files with the finished files of 8f9d9abf.
import { readPicture, crop } from "../../.claude/skills/loop2-scene-art/image.mjs";

const ORDER = ["body", "start-legs", "start-torso", "start-head"];
const lay = (width, height, pictures) => {
  const data = new Uint8Array(width * height * 4);
  for (const picture of pictures)
    for (let at = 0; at < data.length; at += 4)
      if (picture[at + 3] !== 0) data.set(picture.subarray(at, at + 4), at);
  return data;
};
// Visible pixels must be equal; the colour of a clear pixel is not seen.
const differing = (one, two) => {
  let count = 0;
  for (let at = 0; at < one.length; at += 4)
    if (one[at + 3] !== two[at + 3] || (one[at + 3] !== 0 && [0, 1, 2].some((i) => one[at + i] !== two[at + i]))) count++;
  return count;
};
for (const character of ["mage", "craftsman"]) {
  const layers = ORDER.map((l) => readPicture(`assets/sprites/${character}-${l}.png`));
  let column = 0;
  for (const sheet of ["idle", "run", "death"]) {
    const base = readPicture(`.runs/executor-3/base-${character}-${sheet}.png`);
    let wrong = 0;
    for (let frame = 0; frame < base.width / 64; frame++, column++) {
      const stack = [];
      for (let depth = 0; depth < 6; depth++)
        for (const layer of layers) stack.push(crop(layer, column * 64, depth * 64, 64, 64, character).data);
      wrong += differing(lay(64, 64, stack), crop(base, frame * 64, 0, 64, 64, sheet).data);
    }
    console.log(character, sheet, "frames", base.width / 64, "differing pixels", wrong);
  }
  console.log(character, "columns laid", column, "of", layers[0].width / 64);
  const base = readPicture(`.runs/executor-3/base-${character}-parts.png`);
  const parts = ORDER.map((l) => readPicture(`assets/sprites/${character}-${l}-parts.png`));
  console.log(character, "parts", `${base.width}x${base.height}`, `${parts[0].width}x${parts[0].height}`, "differing pixels",
    differing(lay(base.width, base.height, parts.map((p) => p.data)), base.data));
}
