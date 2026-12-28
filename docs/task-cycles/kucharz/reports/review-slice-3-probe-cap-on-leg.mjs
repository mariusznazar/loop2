// Run from the probe copy: draws one pixel of the cap into a leg's cell of its material.
import { readPicture, writePicture } from "./probe/.claude/skills/loop2-scene-art/image.mjs";
import { readFileSync } from "node:fs";
const dir = new URL("./probe/assets/sprite-sources/cook/", import.meta.url);
const { cells } = JSON.parse(readFileSync(new URL("parts.json", dir), "utf8"));
const cell = cells.find((c) => c.part === "nearLeg");
const file = new URL("fiber-cap.png", dir);
const { fileURLToPath } = await import("node:url");
const p = readPicture(fileURLToPath(file));
const [x, y] = [cell.at[0] * 48 + cell.points.pivot[0], cell.at[1] * 48 + cell.points.pivot[1] + 2];
p.data.set([255, 0, 255, 255], (y * p.width + x) * 4);
writePicture(fileURLToPath(file), p);
