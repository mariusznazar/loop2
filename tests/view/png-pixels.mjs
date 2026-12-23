// The pixels of the game's sprite files, for the tests of the scene, with no library of pictures.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { inflateSync } from "node:zlib";

const SPRITES = fileURLToPath(
  new URL("../../assets/sprites/", import.meta.url),
);

/**
 * Pixels of a PNG file of 8-bit RGBA or RGB, rows of [r, g, b, a] (a is 255 for RGB) by the chunks of
 * its text, no library.
 */
export function decodePng(file) {
  const bytes = readFileSync(join(SPRITES, file));
  assert.deepEqual(
    [...bytes.subarray(0, 8)],
    [137, 80, 78, 71, 13, 10, 26, 10],
  );
  const chunks = [];
  for (let at = 8; at < bytes.length;) {
    const length = bytes.readUInt32BE(at);
    chunks.push({
      type: bytes.toString("latin1", at + 4, at + 8),
      data: bytes.subarray(at + 8, at + 8 + length),
    });
    at += 12 + length;
  }
  const header = chunks[0].data;
  const width = header.readUInt32BE(0);
  const height = header.readUInt32BE(4);
  assert.equal(header[8], 8, "8 bits");
  assert.ok(header[9] === 6 || header[9] === 2, "RGBA or RGB");
  const bytesPerPixel = header[9] === 6 ? 4 : 3;
  const raw = inflateSync(
    Buffer.concat(chunks.filter((c) => c.type === "IDAT").map((c) => c.data)),
  );
  const stride = width * bytesPerPixel;
  const rows = [];
  for (let y = 0; y < height; y++) {
    const filter = raw[y * (stride + 1)];
    const line = Buffer.from(
      raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1)),
    );
    const above = y === 0 ? Buffer.alloc(stride) : rows[y - 1];
    for (let i = 0; i < stride; i++) {
      const left = i < bytesPerPixel ? 0 : line[i - bytesPerPixel];
      const up = above[i];
      const upLeft = i < bytesPerPixel ? 0 : above[i - bytesPerPixel];
      const predictor = [
        0,
        left,
        up,
        (left + up) >> 1,
        (() => {
          const p = left + up - upLeft;
          const [a, b, c] = [
            Math.abs(p - left),
            Math.abs(p - up),
            Math.abs(p - upLeft),
          ];
          return a <= b && a <= c ? left : b <= c ? up : upLeft;
        })(),
      ][filter];
      line[i] = (line[i] + predictor) & 255;
    }
    rows.push(line);
  }
  const pixels = rows.map((line) =>
    Array.from({ length: width }, (_, x) => [
      ...line.subarray(x * bytesPerPixel, x * bytesPerPixel + bytesPerPixel),
      ...(bytesPerPixel === 3 ? [255] : []),
    ]),
  );
  return { types: chunks.map((c) => c.type), width, height, pixels };
}
