import { readFileSync } from "node:fs";
import { crc32 } from "node:zlib";
import { checkPng } from "../../scripts/png-check.mjs";
const good = readFileSync(new URL("../../assets/sprites/fed-old-man.png", import.meta.url));
const chunk = (type, data) => {
  const body = Buffer.concat([Buffer.from(type), data]);
  const n = Buffer.alloc(4), c = Buffer.alloc(4);
  n.writeUInt32BE(data.length); c.writeUInt32BE(crc32(body));
  return Buffer.concat([n, body, c]);
};
const cases = {
  good,
  text: Buffer.concat([good.subarray(0, 33), chunk("tEXt", Buffer.from("a\0b")), good.subarray(33)]),
  tail: Buffer.concat([good, Buffer.from("<script>")]),
};
for (const [name, bytes] of Object.entries(cases)) {
  try { checkPng(bytes, "fed-old-man.png"); console.log(name, "taken"); }
  catch (error) { console.log(name, "refused:", error.message); }
}
