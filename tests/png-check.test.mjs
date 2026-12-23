import assert from "node:assert/strict";
import { test } from "node:test";
import { crc32, deflateSync } from "node:zlib";
import { checkPng } from "../scripts/png-check.mjs";

const SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

// One chunk as the file holds it: its length, its type, its data and the checksum of type and data.
function chunk(type, data, checksum = null) {
  const body = Buffer.concat([Buffer.from(type, "latin1"), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(checksum ?? crc32(body));
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  return Buffer.concat([length, body, crc]);
}

function header({
  width = 1,
  height = 1,
  depth = 8,
  kind = 6,
  interlace = 0,
} = {}) {
  const data = Buffer.alloc(13);
  data.writeUInt32BE(width, 0);
  data.writeUInt32BE(height, 4);
  data.set([depth, kind, 0, 0, interlace], 8);
  return chunk("IHDR", data);
}

// A picture of 1 by 1 pixels of RGBA: a filter byte and four channels.
const PIXEL = deflateSync(Buffer.from([0, 10, 20, 30, 255]));
const IEND = chunk("IEND", Buffer.alloc(0));

// The 33 bytes of the 3 by 3 interlaced picture, with the filter byte of its second pass row set.
// That row starts at byte 4, after the first pass's row of 4 bytes.
function interlacedRows(filter) {
  const data = Buffer.alloc(33);
  data[4] = filter;
  return data;
}

function picture(...chunks) {
  return Buffer.concat([SIGNATURE, ...chunks]);
}

// Whether the check accepts the bytes: it returns nothing, and it throws a refusal naming the file.
function refusalOf(bytes) {
  try {
    checkPng(bytes, "probe.png");
  } catch (error) {
    return error;
  }
  return null;
}

// Each case is refused, and the refusal names the file.
function assertRefused(cases) {
  for (const [what, bytes] of Object.entries(cases)) {
    const refusal = refusalOf(bytes);
    assert.ok(refusal, `${what} is accepted`);
    assert.match(
      refusal.message,
      /probe\.png/,
      `${what} is refused without the file name`,
    );
  }
}

test("a PNG of pixels alone is accepted", () => {
  // decision: D-271 "A sprite file holds pixels alone"
  assert.equal(
    checkPng(picture(header(), chunk("IDAT", PIXEL), IEND), "probe.png"),
    undefined,
  );
});

test("pixels alone in several IDAT chunks in a row are accepted", () => {
  // decision: D-271 "A sprite file holds pixels alone"
  const half = PIXEL.length >> 1;
  const bytes = picture(
    header(),
    chunk("IDAT", PIXEL.subarray(0, half)),
    chunk("IDAT", PIXEL.subarray(half)),
    IEND,
  );
  assert.equal(checkPng(bytes, "probe.png"), undefined);
});

test("a palette picture with PLTE and tRNS in their places is accepted", () => {
  // decision: D-271 "A sprite file holds pixels alone"
  const palette = chunk("PLTE", Buffer.from([0, 0, 0, 255, 255, 255]));
  const alpha = chunk("tRNS", Buffer.from([0]));
  const indexed = deflateSync(Buffer.from([0, 1]));
  const bytes = picture(
    header({ width: 1, height: 1, depth: 8, kind: 3 }),
    palette,
    alpha,
    chunk("IDAT", indexed),
    IEND,
  );
  assert.equal(checkPng(bytes, "probe.png"), undefined);
});

test("an interlaced picture is accepted and counts its seven passes", () => {
  // decision: D-271 "A sprite file holds pixels alone"
  // A 3 by 3 picture of RGB, 8 bits: the passes hold 4, 4, 7, 8 and 10 bytes of rows with a filter
  // byte each, 33 in all; a picture of the same size not interlaced holds 3 rows of 10 bytes, 30.
  const passes = deflateSync(Buffer.alloc(33));
  const bytes = picture(
    header({ width: 3, height: 3, kind: 2, interlace: 1 }),
    chunk("IDAT", passes),
    IEND,
  );
  assert.equal(checkPng(bytes, "probe.png"), undefined);
  const flat = picture(
    header({ width: 3, height: 3, kind: 2, interlace: 1 }),
    chunk("IDAT", deflateSync(Buffer.alloc(30))),
    IEND,
  );
  assert.notEqual(refusalOf(flat), null);
});

test("chunks and pixel data that are more than pixels are refused, naming the file", () => {
  // decision: D-271 "A sprite file holds pixels alone"
  const cases = {
    "a text chunk": picture(
      header(),
      chunk("tEXt", Buffer.from("Comment\0x")),
      chunk("IDAT", PIXEL),
      IEND,
    ),
    "a colour profile": picture(
      header(),
      chunk("iCCP", Buffer.from("p\0\0x")),
      chunk("IDAT", PIXEL),
      IEND,
    ),
    "a chunk with a bad checksum": picture(
      header(),
      chunk("IDAT", PIXEL, 1),
      IEND,
    ),
    "the header after the pixels": picture(
      chunk("IDAT", PIXEL),
      header(),
      IEND,
    ),
    "the end before the pixels": picture(header(), IEND, chunk("IDAT", PIXEL)),
    "a palette after the pixels": picture(
      header(),
      chunk("IDAT", PIXEL),
      chunk("PLTE", Buffer.alloc(3)),
      IEND,
    ),
    "a truncated file": picture(header(), chunk("IDAT", PIXEL), IEND).subarray(
      0,
      -5,
    ),
    "pixel data too short": picture(
      header(),
      chunk("IDAT", deflateSync(Buffer.from([0, 1, 2, 3]))),
      IEND,
    ),
    "pixel data too long": picture(
      header(),
      chunk("IDAT", deflateSync(Buffer.from([0, 1, 2, 3, 4, 5]))),
      IEND,
    ),
    "bytes after the stream": picture(
      header(),
      chunk("IDAT", Buffer.concat([PIXEL, Buffer.from([7, 7])])),
      IEND,
    ),
    "bytes after IEND": picture(
      header(),
      chunk("IDAT", PIXEL),
      IEND,
      Buffer.from([0]),
    ),
    "a chunk after IEND": picture(
      header(),
      chunk("IDAT", PIXEL),
      IEND,
      chunk("tEXt", Buffer.from("a\0b")),
    ),
    "a colour kind PNG does not know": picture(
      header({ kind: 5 }),
      chunk("IDAT", PIXEL),
      IEND,
    ),
    "a bit depth that the colour kind does not have": picture(
      header({ depth: 4, kind: 2 }),
      chunk("IDAT", PIXEL),
      IEND,
    ),
  };
  assertRefused(cases);
});

test("a file without its end or pixels, with a bad filter or a second header, is refused, naming the file", () => {
  // decision: D-271 "A sprite file holds pixels alone"
  const cases = {
    "no IEND": picture(header(), chunk("IDAT", PIXEL)),
    "no IDAT": picture(header(), IEND),
    "a filter byte PNG does not have": picture(
      header(),
      chunk("IDAT", deflateSync(Buffer.from([200, 10, 20, 30, 255]))),
      IEND,
    ),
    "an interlaced row with filter byte 5": picture(
      header({ width: 3, height: 3, kind: 2, interlace: 1 }),
      chunk("IDAT", deflateSync(interlacedRows(5))),
      IEND,
    ),
    "a second header": picture(header(), header(), chunk("IDAT", PIXEL), IEND),
    "the interlaced pixel data too short": picture(
      header({ width: 3, height: 3, kind: 2, interlace: 1 }),
      chunk("IDAT", deflateSync(Buffer.alloc(32))),
      IEND,
    ),
  };
  assertRefused(cases);
});

test("palettes, transparency and header values that PNG does not allow are refused, naming the file", () => {
  // decision: D-271 "A sprite file holds pixels alone"
  const cases = {
    "two palettes": picture(
      header({ kind: 3 }),
      chunk("PLTE", Buffer.alloc(3)),
      chunk("PLTE", Buffer.alloc(3)),
      chunk("IDAT", deflateSync(Buffer.from([0, 0]))),
      IEND,
    ),
    "two transparency chunks": picture(
      header({ kind: 3 }),
      chunk("PLTE", Buffer.alloc(3)),
      chunk("tRNS", Buffer.from([0])),
      chunk("tRNS", Buffer.from([0])),
      chunk("IDAT", deflateSync(Buffer.from([0, 0]))),
      IEND,
    ),
    "pixel data split by a palette": picture(
      header({ kind: 3 }),
      chunk("IDAT", deflateSync(Buffer.from([0, 0])).subarray(0, 2)),
      chunk("PLTE", Buffer.alloc(3)),
      chunk("IDAT", deflateSync(Buffer.from([0, 0])).subarray(2)),
      IEND,
    ),
    "a transparency chunk before the palette": picture(
      header({ kind: 3 }),
      chunk("tRNS", Buffer.from([0])),
      chunk("PLTE", Buffer.alloc(3)),
      chunk("IDAT", deflateSync(Buffer.from([0, 0]))),
      IEND,
    ),
    "an end chunk with data": picture(
      header(),
      chunk("IDAT", PIXEL),
      chunk("IEND", Buffer.from([1])),
    ),
    "a header of the wrong length": picture(
      chunk("IHDR", Buffer.alloc(12)),
      chunk("IDAT", PIXEL),
      IEND,
    ),
    "a picture of no width": picture(
      header({ width: 0 }),
      chunk("IDAT", PIXEL),
      IEND,
    ),
    "a compression method PNG does not have": picture(
      chunk("IHDR", Buffer.from([0, 0, 0, 1, 0, 0, 0, 1, 8, 6, 1, 0, 0])),
      chunk("IDAT", PIXEL),
      IEND,
    ),
    "an interlace method PNG does not have": picture(
      chunk("IHDR", Buffer.from([0, 0, 0, 1, 0, 0, 0, 1, 8, 6, 0, 0, 2])),
      chunk("IDAT", PIXEL),
      IEND,
    ),
    "a palette in a grey picture": picture(
      header({ kind: 0 }),
      chunk("PLTE", Buffer.alloc(3)),
      chunk("IDAT", deflateSync(Buffer.from([0, 0]))),
      IEND,
    ),
    "a palette that is no whole number of colours": picture(
      header({ kind: 3 }),
      chunk("PLTE", Buffer.alloc(2)),
      chunk("IDAT", deflateSync(Buffer.from([0, 0]))),
      IEND,
    ),
    "a palette of more colours than the bit depth allows": picture(
      header({ kind: 3, depth: 1 }),
      chunk("PLTE", Buffer.alloc(9)),
      chunk("IDAT", deflateSync(Buffer.from([0, 0]))),
      IEND,
    ),
    "an indexed picture with no palette": picture(
      header({ kind: 3 }),
      chunk("IDAT", deflateSync(Buffer.from([0, 0]))),
      IEND,
    ),
    "a grey transparency of the wrong size": picture(
      header({ kind: 0 }),
      chunk("tRNS", Buffer.alloc(4)),
      chunk("IDAT", deflateSync(Buffer.from([0, 0]))),
      IEND,
    ),
    "a colour transparency of the wrong size": picture(
      header({ kind: 2 }),
      chunk("tRNS", Buffer.alloc(2)),
      chunk("IDAT", deflateSync(Buffer.from([0, 0, 0, 0]))),
      IEND,
    ),
    "a transparency with more entries than the palette": picture(
      header({ kind: 3 }),
      chunk("PLTE", Buffer.alloc(3)),
      chunk("tRNS", Buffer.alloc(2)),
      chunk("IDAT", deflateSync(Buffer.from([0, 0]))),
      IEND,
    ),
    "a transparency in an RGBA picture": picture(
      header(),
      chunk("tRNS", Buffer.alloc(1)),
      chunk("IDAT", PIXEL),
      IEND,
    ),
  };
  assertRefused(cases);
});

test("bytes that are no PNG at all are refused, naming the file", () => {
  // decision: D-271 "A sprite file holds pixels alone"
  for (const bytes of [
    Buffer.alloc(0),
    Buffer.from("not a picture at all, just text"),
    Buffer.from([137, 80]),
  ]) {
    const refusal = refusalOf(bytes);
    assert.ok(refusal, "bytes that are no PNG are accepted");
    assert.match(refusal.message, /probe\.png/);
  }
});
