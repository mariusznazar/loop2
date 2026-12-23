import { crc32, deflateSync } from "node:zlib";
import { checkPng } from "../../../../scripts/png-check.mjs";

const SIG = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
const chunk = (type, data) => {
  const body = Buffer.concat([Buffer.from(type, "latin1"), data]);
  const n = Buffer.alloc(4), c = Buffer.alloc(4);
  n.writeUInt32BE(data.length);
  c.writeUInt32BE(crc32(body));
  return Buffer.concat([n, body, c]);
};
const ihdr = (w = 1, h = 1, depth = 8, kind = 6, il = 0) => {
  const d = Buffer.alloc(13);
  d.writeUInt32BE(w, 0);
  d.writeUInt32BE(h, 4);
  d.set([depth, kind, 0, 0, il], 8);
  return chunk("IHDR", d);
};
const png = (...c) => Buffer.concat([SIG, ...c]);
const idat = (raw) => chunk("IDAT", deflateSync(Buffer.from(raw)));
const end = chunk("IEND", Buffer.alloc(0));
const run = (label, bytes) => {
  const t = Date.now();
  try {
    checkPng(bytes, "probe.png");
    console.log("ACCEPTED", label);
  } catch (e) {
    console.log("refused ", label, "|", e.message.slice(0, 130), `(${Date.now() - t} ms)`);
  }
};

run("filter type 200 (PNG has 0-4 only)", png(ihdr(), idat([200, 1, 2, 3, 4]), end));
const secret = Buffer.from("hidden text in the filter bytes of a one pixel wide picture");
run("text carried as filter bytes", png(ihdr(1, secret.length), idat([...secret].flatMap((b) => [b, 0, 0, 0, 0])), end));
const pl = Buffer.alloc(768, "secret ");
run("depth 1 palette with 256 entries", png(ihdr(1, 1, 1, 3), chunk("PLTE", pl), idat([0, 0]), end));
run("RGBA with 768 bytes of suggested palette", png(ihdr(), chunk("PLTE", pl), idat([0, 1, 2, 3, 4]), end));
run("palette index beyond palette", png(ihdr(1, 1, 8, 3), chunk("PLTE", Buffer.alloc(3)), idat([0, 9]), end));
run("empty tRNS", png(ihdr(1, 1, 8, 3), chunk("PLTE", Buffer.alloc(3)), chunk("tRNS", Buffer.alloc(0)), idat([0, 0]), end));
run("max size header", png(ihdr(0x7fffffff, 0x7fffffff, 16, 6), idat([0]), end));
run("header 100000x100000, small data", png(ihdr(100000, 100000), idat([0]), end));
run("IEND with data", png(ihdr(), idat([0, 1, 2, 3, 4]), chunk("IEND", Buffer.from("x"))));
run("interlace method 2", png(ihdr(1, 1, 8, 6, 2), idat([0, 1, 2, 3, 4]), end));
