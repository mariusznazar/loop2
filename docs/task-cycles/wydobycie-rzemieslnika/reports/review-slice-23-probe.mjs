// Run from the root of the task's worktree: node <this file>
// Shows that a held variant holding one 20 x 20 drawing is accepted and cut into two 10 x 20 frames.
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { crc32, deflateSync } from "node:zlib";

const { readDrawingVariants } = await import(
  pathToFileURL(resolve("scripts/drawing-variants.mjs"))
);
const chunk = (type, data) => {
  const body = Buffer.concat([Buffer.from(type), data]);
  const out = Buffer.alloc(body.length + 8);
  out.writeUInt32BE(data.length, 0);
  body.copy(out, 4);
  out.writeUInt32BE(crc32(body), body.length + 4);
  return out;
};
const head = Buffer.alloc(13);
head.writeUInt32BE(20, 0);
head.writeUInt32BE(20, 4);
head[8] = 8;
head[9] = 6;
const png = Buffer.concat([
  Buffer.from("89504e470d0a1a0a", "hex"),
  chunk("IHDR", head),
  chunk("IDAT", deflateSync(Buffer.alloc(20 * 81))),
  chunk("IEND", Buffer.alloc(0)),
]);
mkdirSync(".runs", { recursive: true });
const dir = mkdtempSync(join(resolve(".runs"), "probe-held-"));
mkdirSync(join(dir, "things/held-pickaxe/X"), { recursive: true });
writeFileSync(join(dir, "things/held-pickaxe/X/picture.png"), png);
try {
  const known = { props: [], things: {}, held: { "held-pickaxe": 2 } };
  console.log(readDrawingVariants(dir, known)[0].files[0]);
} finally {
  rmSync(dir, { recursive: true, force: true });
}
