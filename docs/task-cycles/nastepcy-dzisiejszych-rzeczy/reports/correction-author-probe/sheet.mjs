import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
const size = (f) => { const b = readFileSync(f); return [b.readUInt32BE(16), b.readUInt32BE(20)]; };
const V = "assets/sprite-variants/things/";
for (const kind of process.argv[2]?.split(",") ?? ["forest", "wasteland", "lair", "dead-zone"]) {
  const puts = [];
  const put = (f, mid, line) => { const [w, h] = size(f); puts.push("--put", `${f}@${Math.round(mid - w / 2)},${line - h}`); };
  ["assets/sprites/dry-grass.png", ...[1, 2, 3].map((n) => `${V}fiber/${n}/picture.png`)].forEach((f, i) => put(f, 24 + i * 26, 130));
  ["assets/sprites/herb.png", ...[1, 2, 3].map((n) => `${V}herb/${n}/picture.png`)].forEach((f, i) => put(f, 130 + i * 26, 130));
  put("assets/sprites/moss.png", 230, 130); put("assets/sprites/berry-bush.png", 256, 130); put("assets/sprites/sticks.png", 286, 130);
  execFileSync("node", [".claude/skills/loop2-scene-art/preview.mjs", "--scene", `assets/sprites/${kind}-scene.png`, "--crop", "8,100,296,36", "--scale", "5", "--out", `.runs/correction-author/plants/${kind}.png`, ...puts], { stdio: "inherit" });
}
