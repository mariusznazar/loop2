// Reviewer's own check of the four fox sprite files against the pack's sheet.
// Usage: node check-fox.mjs <repo-root> <sheet.png>
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const [root, sheetPath] = process.argv.slice(2);
const { readPicture } = await import(
  pathToFileURL(join(root, ".claude/skills/loop2-scene-art/image.mjs")).href
);

const sheet = readPicture(sheetPath);
const F = 64;

function frameOf(pic, fx, fy) {
  const out = new Uint8Array(F * F * 4);
  for (let y = 0; y < F; y++)
    for (let x = 0; x < F; x++) {
      const s = ((fy * F + y) * pic.width + fx * F + x) * 4;
      out.set(pic.data.subarray(s, s + 4), (y * F + x) * 4);
    }
  return out;
}

function transform(frame, kind, shift) {
  const out = new Uint8Array(F * F * 4);
  for (let y = 0; y < F; y++)
    for (let x = 0; x < F; x++) {
      let sx = x;
      let sy = y - shift;
      if (sy < 0 || sy >= F) continue;
      if (kind === "vflip" || kind === "rot180") sy = F - 1 - sy;
      if (kind === "hflip" || kind === "rot180") sx = F - 1 - sx;
      const s = (sy * F + sx) * 4;
      out.set(frame.subarray(s, s + 4), (y * F + x) * 4);
    }
  return out;
}

function same(a, b) {
  for (let i = 0; i < a.length; i += 4) {
    const ta = a[i + 3] === 0;
    const tb = b[i + 3] === 0;
    if (ta && tb) continue;
    if (
      a[i] !== b[i] ||
      a[i + 1] !== b[i + 1] ||
      a[i + 2] !== b[i + 2] ||
      a[i + 3] !== b[i + 3]
    )
      return false;
  }
  return true;
}

// Opaque pixels lost when shifting: a match with a shift must not drop any opaque pixel.
function opaqueCount(frame) {
  let n = 0;
  for (let i = 3; i < frame.length; i += 4) if (frame[i] !== 0) n++;
  return n;
}

const sheetFrames = [];
for (let fy = 0; fy < 4; fy++)
  for (let fx = 0; fx < 4; fx++)
    sheetFrames.push({ name: `row${fy}col${fx}`, px: frameOf(sheet, fx, fy) });

const lines = [];
for (const file of ["fox-idle", "fox-run", "fox-bite", "fox-death"]) {
  const pic = readPicture(join(root, "assets/sprites", `${file}.png`));
  lines.push(`${file}: ${pic.width} x ${pic.height}`);
  for (let k = 0; k < pic.width / F; k++) {
    const target = frameOf(pic, k, 0);
    const found = [];
    for (const sf of sheetFrames)
      for (const kind of ["id", "vflip", "hflip", "rot180"])
        for (let shift = -4; shift <= 4; shift++) {
          const t = transform(sf.px, kind, shift);
          if (opaqueCount(t) !== opaqueCount(sf.px)) continue;
          if (same(t, target)) found.push(`${sf.name} ${kind} shift ${shift}`);
        }
    lines.push(
      `  frame ${k}: opaque ${opaqueCount(target)}; matches: ${found.join(" | ") || "NONE"}`,
    );
  }
  // colours of the file all present in the sheet
  const sheetColours = new Set();
  for (let i = 0; i < sheet.data.length; i += 4)
    if (sheet.data[i + 3] !== 0)
      sheetColours.add(sheet.data.subarray(i, i + 4).join(","));
  let foreign = 0;
  for (let i = 0; i < pic.data.length; i += 4)
    if (
      pic.data[i + 3] !== 0 &&
      !sheetColours.has(pic.data.subarray(i, i + 4).join(","))
    )
      foreign++;
  lines.push(`  pixels whose colour the sheet lacks: ${foreign}`);
}

// PNG chunk listing and header of each file
for (const file of ["fox-idle", "fox-run", "fox-bite", "fox-death"]) {
  const bytes = readFileSync(join(root, "assets/sprites", `${file}.png`));
  const sig = bytes.subarray(0, 8).toString("hex");
  const chunks = [];
  let at = 8;
  while (at < bytes.length) {
    const len = bytes.readUInt32BE(at);
    const type = bytes.subarray(at + 4, at + 8).toString("latin1");
    chunks.push(`${type}(${len})`);
    if (type === "IHDR") {
      const d = bytes.subarray(at + 8, at + 8 + len);
      chunks.push(
        `[w=${d.readUInt32BE(0)} h=${d.readUInt32BE(4)} depth=${d[8]} colour=${d[9]} compression=${d[10]} filter=${d[11]} interlace=${d[12]}]`,
      );
    }
    at += 12 + len;
  }
  lines.push(
    `${file}.png bytes ${bytes.length} signature ${sig} chunks ${chunks.join(" ")} trailing ${bytes.length - at}`,
  );
}
process.stdout.write(lines.join("\n") + "\n");
