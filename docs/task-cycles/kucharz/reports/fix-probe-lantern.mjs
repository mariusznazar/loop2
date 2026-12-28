const { readPicture, pixelAt } = await import("../../../../.claude/skills/loop2-scene-art/image.mjs");
const p = readPicture(new URL("../../../../assets/sprites/held-lantern.png", import.meta.url).pathname.slice(1));
console.log(p.width, p.height);
for (const left of [0, 14]) {
  console.log("cell", left / 14);
  for (let y = 0; y < p.height; y++) {
    let line = "";
    for (let x = 0; x < 14 && left + x < p.width; x++) line += pixelAt(p, left + x, y)[3] ? "#" : ".";
    console.log(y, line);
  }
}
