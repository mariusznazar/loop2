import { readPicture, writePicture } from "./copy/.claude/skills/loop2-scene-art/image.mjs";
const [file, mode] = process.argv.slice(2);
const p = readPicture(file);
let at = -1;
for (let i = 0; i < p.data.length / 4; i++) if ((p.data[i*4+3] !== 0) === (mode === "recolour")) { at = i; break; }
p.data.set([1, 250, 3, 255], at * 4);
writePicture(file, p);
console.log(file, mode, at % p.width, Math.floor(at / p.width));
