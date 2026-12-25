// Review probe: body pixels the starting clothes hide and the item does not, and PNG chunks and alpha.
import { readFileSync } from "node:fs";
import { coloursOf, hex, readPicture } from "../../.claude/skills/loop2-scene-art/image.mjs";

const A = "assets";

function chunks(path) {
  const bytes = readFileSync(path);
  const found = [];
  let at = 8;
  while (at < bytes.length) {
    const length = bytes.readUInt32BE(at);
    found.push(bytes.toString("latin1", at + 4, at + 8));
    at += 12 + length;
  }
  return `${found.join(",")}${at === bytes.length ? "" : " TRAILING"}`;
}

for (const who of ["mage", "craftsman"]) {
  for (const [item, start] of [["fiber-cap", "start-head"], ["fiber-leggings", "start-legs"]]) {
    for (const path of [
      `${A}/sprite-sources/${who}/${item}.png`,
      `${A}/sprites/${who}-${item}.png`,
      `${A}/sprites/${who}-${item}-parts.png`,
    ]) {
      const picture = readPicture(path);
      let soft = 0;
      for (let i = 3; i < picture.data.length; i += 4)
        if (picture.data[i] !== 0 && picture.data[i] !== 255) soft++;
      console.log(path.slice(A.length), picture.width, picture.height, chunks(path), "soft", soft, "colours", coloursOf(picture).size ?? coloursOf(picture).length);
    }
    const [body, under, over] = ["body", start, item].map((name) => readPicture(`${A}/sprites/${who}-${name}-parts.png`));
    for (let cell = 0; cell < body.width / 48; cell++) {
      const bare = new Map();
      for (let y = 0; y < 48; y++)
        for (let x = 0; x < 48; x++) {
          const i = (y * body.width + cell * 48 + x) * 4;
          if (body.data[i + 3] && under.data[i + 3] && !over.data[i + 3]) {
            const colour = hex(body.data.subarray(i, i + 3));
            bare.set(colour, (bare.get(colour) ?? 0) + 1);
          }
        }
      if (bare.size) console.log(`  ${who} ${item} cell ${cell}`, [...bare].map(([c, n]) => `${c}x${n}`).join(" "));
    }
  }
}
