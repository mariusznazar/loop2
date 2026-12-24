// Composes the grid of the held weapons: ten cells of 20 x 20 in a row. A drawing is written without
// its outline; every empty pixel beside a filled one (not across a corner) becomes outline.
import { writeFileSync } from "node:fs";

const SIZE = 20;
const COLOURS = {
  o: "#1f1710", // outline
  w: "#634219", // wood, shade
  W: "#9c794d", // wood, light
  r: "#c2a86b", // cord
  s: "#6d7680", // stone, shade
  S: "#b4bcc0", // stone, light
  b: "#e6ddc0", // bone, light
  B: "#a8997a", // bone, shade
};

/** Lines of pixels: [x, y, key]. */
const rows = (...art) =>
  art.flatMap((row, y) =>
    [...row].flatMap((key, x) => (key === "." ? [] : [ [x, y, key] ])),
  );

// In the order of the sheet: each weapon straight, then slanted. `grip` is a pixel of the drawing.
const DRAWINGS = [
  [
    "stick straight",
    [0, 2],
    rows("W..", "W..", "W..", "w..", "W..", "W.w", "Ww.", "W..", "w..", "W..", "W.."),
  ],
  [
    "stick slanted",
    [2, 2],
    rows(
      "W........",
      ".Ww......",
      "..Ww.....",
      "...Ww....",
      "....Ww.w.",
      ".....Ww..",
      "......Ww.",
      ".......Ww",
      "........W",
    ),
  ],
  [
    "club straight",
    [2, 1],
    rows(
      "..W..",
      "..W..",
      "..w..",
      "..W..",
      "..W..",
      ".rrr.",
      ".SSs.",
      "SSSss",
      "SSsss",
      ".sss.",
    ),
  ],
  [
    "club slanted",
    [1, 1],
    rows(
      "W.........",
      ".Ww.......",
      "..Ww......",
      "...Ww.....",
      "....rr....",
      "....rSSS..",
      ".....SSSs.",
      ".....SSss.",
      "......ss..",
    ),
  ],
  [
    "stone knife straight",
    [1, 1],
    rows(".w.", ".W.", ".w.", "rrr", ".Ss", ".Ss", ".Ss", ".S."),
  ],
  [
    "stone knife slanted",
    [1, 1],
    rows(
      "w......",
      ".Ww....",
      "..wr...",
      "..rSS..",
      "....Ss.",
      ".....Ss",
      "......S",
    ),
  ],
  [
    "spear straight",
    [1, 5],
    rows(
      ".W.",
      ".W.",
      ".W.",
      ".W.",
      ".W.",
      ".w.",
      ".W.",
      ".W.",
      ".W.",
      ".W.",
      ".W.",
      ".W.",
      ".w.",
      "rrr",
      "SSs",
      "SSs",
      ".S.",
    ),
  ],
  [
    "spear slanted",
    [4, 4],
    rows(
      "W.............",
      ".W............",
      "..W...........",
      "...W..........",
      "....W.........",
      ".....w........",
      "......W.......",
      ".......W......",
      "........W.....",
      ".........rr...",
      ".........rSS..",
      "..........SSs.",
      "...........sS.",
      ".............S",
    ),
  ],
  [
    "fang knife straight",
    [0, 1],
    rows("w..", "W..", "w..", "rr.", "bB.", "bB.", ".bB", "..b"),
  ],
  [
    "fang knife slanted",
    [1, 1],
    rows(
      "w......",
      ".Ww....",
      "..wr...",
      "..rbb..",
      "....bB.",
      "....bbB",
      ".....bb",
    ),
  ],
];

const sheet = Array.from({ length: SIZE }, () =>
  Array(SIZE * DRAWINGS.length).fill("."),
);
DRAWINGS.forEach(([name, grip, pixels], cell) => {
  const width = Math.max(...pixels.map(([x]) => x)) + 1;
  const height = Math.max(...pixels.map(([, y]) => y)) + 1;
  if (width + 2 > SIZE || height + 2 > SIZE) throw new Error(`${name} too big`);
  const [left, top] = [
    Math.floor((SIZE - width) / 2),
    Math.floor((SIZE - height) / 2),
  ];
  const filled = new Map(pixels.map(([x, y, key]) => [`${x},${y}`, key]));
  if (!filled.has(grip.join(","))) throw new Error(`${name}: grip is empty`);
  for (let y = 0; y < SIZE; y++)
    for (let x = 0; x < SIZE; x++) {
      const [px, py] = [x - left, y - top];
      const at = (dx, dy) => filled.get(`${px + dx},${py + dy}`);
      const key =
        at(0, 0) ?? (at(1, 0) || at(-1, 0) || at(0, 1) || at(0, -1) ? "o" : ".");
      sheet[y][cell * SIZE + x] = key;
    }
  console.log(`${name}: cell ${cell}, grip ${left + grip[0]},${top + grip[1]}`);
});

writeFileSync(
  process.argv[2],
  [
    ...Object.entries(COLOURS).map(([key, colour]) => `${key} ${colour}`),
    "---",
    ...sheet.map((row) => row.join("")),
    "",
  ].join("\n"),
);
