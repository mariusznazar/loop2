import { crc32, inflateSync } from "node:zlib";

// Tells whether the bytes of a file are a PNG image of pixels alone (D-271, D-273): the signature,
// then the chunks IHDR, PLTE, tRNS, IDAT and IEND and no other, each whole and with its right
// checksum, in the order PNG gives them, a colour kind and bit depth PNG knows, a palette no longer
// than the bit depth allows, and pixel data that inflates to exactly what the header asks, each row
// naming one of the five filters PNG has, with nothing after the stream and nothing after IEND.
// An interlaced picture counts its seven passes. It returns nothing for such bytes and throws an
// Error naming the file otherwise. It reads no picture: it only tells whether the bytes may be taken.

const SIGNATURE = [137, 80, 78, 71, 13, 10, 26, 10];
const PIXEL_CHUNKS = ["IHDR", "PLTE", "tRNS", "IDAT", "IEND"];
// Colour kind: channels of a pixel and the bit depths PNG allows with it.
const KINDS = new Map([
  [0, { channels: 1, depths: [1, 2, 4, 8, 16] }],
  [2, { channels: 3, depths: [8, 16] }],
  [3, { channels: 1, depths: [1, 2, 4, 8] }],
  [4, { channels: 2, depths: [8, 16] }],
  [6, { channels: 4, depths: [8, 16] }],
]);
// Adam7: the first column and row of each pass and the steps between its pixels.
const ADAM7 = [
  [0, 0, 8, 8],
  [4, 0, 8, 8],
  [0, 4, 4, 8],
  [2, 0, 4, 4],
  [0, 2, 2, 4],
  [1, 0, 2, 2],
  [0, 1, 1, 2],
];

export function checkPng(bytes, name) {
  const refuse = (reason) => {
    throw new Error(`${name} is no PNG image of pixels alone: ${reason}`);
  };
  const buffer = Buffer.from(bytes);
  if (!SIGNATURE.every((value, at) => buffer[at] === value))
    refuse("it has no PNG signature");

  const chunks = [];
  let ended = false;
  let at = 8;
  while (at < buffer.length) {
    if (ended) refuse("there are bytes after IEND");
    if (buffer.length - at < 12) refuse("a chunk is cut short");
    const length = buffer.readUInt32BE(at);
    if (length > buffer.length - at - 12) refuse("a chunk is cut short");
    const type = buffer.toString("latin1", at + 4, at + 8);
    if (!PIXEL_CHUNKS.includes(type)) refuse(`it holds the chunk ${type}`);
    const data = buffer.subarray(at + 8, at + 8 + length);
    const checksum = buffer.readUInt32BE(at + 8 + length);
    if (crc32(buffer.subarray(at + 4, at + 8 + length)) !== checksum)
      refuse(`the checksum of ${type} is wrong`);
    chunks.push({ type, data });
    if (type === "IEND") ended = true;
    at += 12 + length;
  }
  if (!ended) refuse("it has no IEND chunk");

  const types = chunks.map((chunk) => chunk.type);
  const count = (type) => types.filter((value) => value === type).length;
  for (const type of ["IHDR", "PLTE", "tRNS", "IEND"])
    if (count(type) > 1) refuse(`it holds more than one ${type}`);
  if (types[0] !== "IHDR") refuse("IHDR is not the first chunk");
  const first = types.indexOf("IDAT");
  if (first < 0) refuse("it has no IDAT chunk");
  if (types.lastIndexOf("IDAT") - first + 1 !== count("IDAT"))
    refuse("the IDAT chunks are not in one run");
  const plte = types.indexOf("PLTE");
  const trns = types.indexOf("tRNS");
  if (plte > first || trns > first) refuse("PLTE or tRNS comes after IDAT");
  if (plte >= 0 && trns >= 0 && trns < plte) refuse("tRNS comes before PLTE");
  if (chunks.at(-1).data.length !== 0) refuse("IEND is not empty");

  const header = chunks[0].data;
  if (header.length !== 13) refuse("IHDR has the wrong length");
  const width = header.readUInt32BE(0);
  const height = header.readUInt32BE(4);
  const [depth, kind, compression, filter, interlace] = header.subarray(8);
  if (width === 0 || height === 0 || width > 0x7fffffff || height > 0x7fffffff)
    refuse("the picture has no size PNG allows");
  const colour = KINDS.get(kind);
  if (colour === undefined) refuse(`the colour kind ${kind} is unknown`);
  if (!colour.depths.includes(depth))
    refuse(`the bit depth ${depth} does not fit the colour kind ${kind}`);
  if (compression !== 0 || filter !== 0 || interlace > 1)
    refuse("the header names a method PNG does not have");

  if (plte >= 0) {
    const palette = chunks[plte].data.length;
    if (kind === 0 || kind === 4)
      refuse(`a palette does not go with the colour kind ${kind}`);
    if (palette % 3 !== 0 || palette === 0 || palette > 768)
      refuse("the palette has no whole number of colours");
    if (palette / 3 > 2 ** depth)
      refuse("the palette has more colours than the bit depth allows");
  } else if (kind === 3) refuse("a picture of colour kind 3 has no palette");
  if (trns >= 0) {
    const alpha = chunks[trns].data.length;
    if (kind === 0 && alpha !== 2) refuse("tRNS does not hold one grey value");
    if (kind === 2 && alpha !== 6) refuse("tRNS does not hold one colour");
    if (kind === 3 && alpha > chunks[plte].data.length / 3)
      refuse("tRNS has more entries than the palette");
    if (kind === 4 || kind === 6)
      refuse(`tRNS does not go with the colour kind ${kind}`);
  }

  // Each pass is a block of rows, each row a filter byte and the pixels of the row in whole bytes.
  const bitsPerPixel = colour.channels * depth;
  const passes =
    interlace === 1
      ? ADAM7.map(([x0, y0, dx, dy]) => [
          Math.max(0, Math.ceil((width - x0) / dx)),
          Math.max(0, Math.ceil((height - y0) / dy)),
        ])
      : [[width, height]];
  // Each non-empty pass as [bytes of a row without its filter byte, number of rows].
  const blocks = passes
    .filter(([passWidth, passHeight]) => passWidth > 0 && passHeight > 0)
    .map(([passWidth, passHeight]) => [
      Math.ceil((passWidth * bitsPerPixel) / 8),
      passHeight,
    ]);
  const expected = blocks.reduce(
    (total, [rowBytes, rows]) => total + rows * (1 + rowBytes),
    0,
  );

  const stream = Buffer.concat(
    chunks.filter((chunk) => chunk.type === "IDAT").map((chunk) => chunk.data),
  );
  let inflated;
  try {
    inflated = inflateSync(stream, {
      info: true,
      maxOutputLength: expected + 1,
    });
  } catch (error) {
    if (error.code === "ERR_BUFFER_TOO_LARGE")
      refuse("the pixel data is longer than the header asks");
    refuse("the pixel data does not end where the header asks");
  }
  if (inflated.engine.bytesWritten !== stream.length)
    refuse("there are bytes after the pixel data");
  if (inflated.buffer.length > expected)
    refuse("the pixel data is longer than the header asks");
  if (inflated.buffer.length < expected)
    refuse("the pixel data is shorter than the header asks");
  // The first byte of each row names its filter, and PNG has the filters 0 to 4 only.
  let row = 0;
  for (const [rowBytes, rows] of blocks)
    for (let line = 0; line < rows; line++, row += 1 + rowBytes)
      if (inflated.buffer[row] > 4)
        refuse("a row names a filter PNG does not have");
}
