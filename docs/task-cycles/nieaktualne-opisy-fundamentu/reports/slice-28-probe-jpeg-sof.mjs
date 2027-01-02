import { readFileSync, readdirSync } from "node:fs";
const dir = process.argv[2];
const files = readdirSync(dir).filter((f) => f.endsWith(".jpeg")).sort();
const seen = new Map();
for (const f of files) {
  const b = readFileSync(`${dir}/${f}`);
  let i = 2;
  let info = null;
  while (i < b.length) {
    if (b[i] !== 0xff) { i++; continue; }
    const m = b[i + 1];
    if (m === 0xd8 || m === 0x01 || (m >= 0xd0 && m <= 0xd7) || m === 0xff) { i += 1; continue; }
    const len = b.readUInt16BE(i + 2);
    if (m >= 0xc0 && m <= 0xc2 && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) {
      const h = b.readUInt16BE(i + 5), w = b.readUInt16BE(i + 7), n = b[i + 9];
      const comps = [];
      for (let c = 0; c < n; c++) {
        const p = i + 10 + c * 3;
        comps.push({ id: b[p], h: b[p + 1] >> 4, v: b[p + 1] & 15 });
      }
      info = { marker: m.toString(16), w, h, comps: comps.map((c) => `${c.id}:${c.h}x${c.v}`).join(" ") };
      break;
    }
    i += 2 + len;
  }
  const key = JSON.stringify(info);
  seen.set(key, (seen.get(key) ?? 0) + 1);
}
for (const [k, v] of seen) console.log(v, k);
console.log("frames", files.length);
