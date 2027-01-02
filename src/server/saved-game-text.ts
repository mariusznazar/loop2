// The two forms of a game's text: the text the browser sends and reads, and the
// text the server keeps. A text of up to 64 KiB is kept as it is; a larger one
// is kept packed, as a JSON string of a marker and the gzip in base64, in the
// same column (D-1700). A game is an object, so no kept text of one begins as a
// string does. The server packs and unpacks and reads nothing of the game (D-07).
import { gunzipSync, gzipSync } from "node:zlib";

// The most bytes of a game's text, which is also the most a save body may hold
// once unpacked, and the most bytes the server stores of one player's game
// (D-104).
export const gameTextLimit = 512 * 1024;
const storedTextLimit = 64 * 1024;

const marker = "gzip:";

// The text to keep for a game's text, or null where the game is too large to
// keep: over the limit of a text, or still over the limit of the column packed.
export function storedTextOf(text: string): string | null {
  const bytes = Buffer.byteLength(text, "utf8");
  if (bytes > gameTextLimit) return null;
  if (bytes <= storedTextLimit) return text;
  const packed = JSON.stringify(marker + gzipSync(text).toString("base64"));
  return Buffer.byteLength(packed, "utf8") > storedTextLimit ? null : packed;
}

// The game's text of a kept text. Unpacking stops at the limit of a text, so a
// kept text made by other means cannot fill the memory.
export function gameTextOf(stored: string): string {
  if (!stored.startsWith(`"${marker}`)) return stored;
  const packed = (JSON.parse(stored) as string).slice(marker.length);
  return gunzipSync(Buffer.from(packed, "base64"), {
    maxOutputLength: gameTextLimit,
  }).toString("utf8");
}
