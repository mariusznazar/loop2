// Icon files as untrusted input (D-27, `icon-file-content`): the check is run on the real files
// and on made-up files holding each forbidden form, so that it can fail.
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  ICON_CREDITS,
  ICON_SOURCE_COMMIT,
  INTERFACE_ICONS,
} from "../../dist/browser/view/credits.js";
import * as maps from "../../dist/browser/sim/data/map-defs.js";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { PROGRAM_FUNCTIONS } from "../../dist/browser/sim/data/program-functions.js";
import { functionLook } from "../../dist/browser/view/icon-look.js";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { CAMPFIRE } from "../../dist/browser/sim/data/campfire.js";
import { FURNACE } from "../../dist/browser/sim/data/furnace.js";
import { FED_GROUPS } from "../../dist/browser/sim/data/fed-people.js";
import {
  CREATURES,
  MOVE_KINDS,
} from "../../dist/browser/sim/data/creatures.js";
import { SCENE_KINDS } from "../../dist/browser/sim/data/scene-landscape.js";
import { CreditsSection } from "../../dist/browser/view/credits-section.js";

const ICONS = fileURLToPath(new URL("../../assets/icons/", import.meta.url));

const NAMESPACES = [
  ' xmlns="http://www.w3.org/2000/svg"',
  ' xmlns:xlink="http://www.w3.org/1999/xlink"',
];

/** Returns the reasons an SVG text is not safe to draw; an empty list means it passes. */
function violations(svg) {
  let text = svg;
  for (const declaration of NAMESPACES) text = text.replace(declaration, "");
  const found = [];
  if (!/^\s*<svg[\s>]/.test(text)) found.push("not an svg document");
  if (/<script/i.test(text)) found.push("script element");
  if (/<foreignObject/i.test(text)) found.push("foreignObject element");
  if (/\son[a-z]+\s*=/i.test(text)) found.push("event attribute");
  if (/<!DOCTYPE/i.test(text)) found.push("document type declaration");
  if (/<!ENTITY/i.test(text)) found.push("entity declaration");
  if (/<\?xml-stylesheet/i.test(text)) found.push("style sheet instruction");
  if (/<style/i.test(text)) found.push("style element");
  if (/@import/i.test(text)) found.push("css import");
  if (/(?:xlink:)?href\s*=(?!\s*["'])/i.test(text)) found.push("unquoted href");
  for (const match of text.matchAll(/(?:xlink:)?href\s*=\s*(["'])(.*?)\1/gi)) {
    if (!match[2].startsWith("#")) found.push("href outside the file");
  }
  for (const match of text.matchAll(/url\(\s*(["']?)(.*?)\1\s*\)/gi)) {
    if (!match[2].startsWith("#")) found.push("url( outside the file");
  }
  if (/https?:|data:|\/\//i.test(text)) found.push("external reference");
  return found;
}

const files = readdirSync(ICONS).filter((name) => name.endsWith(".svg"));

test("every icon file passes the untrusted-input rules", () => {
  assert.ok(files.length > 0, "no icon files found");
  for (const name of files) {
    assert.deepEqual(violations(readFileSync(ICONS + name, "utf8")), [], name);
  }
});

const OPEN = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8">';
const CRAFTED = {
  "a script": `${OPEN}<script>alert(1)</script></svg>`,
  "an onload attribute": `<svg xmlns="http://www.w3.org/2000/svg" onload="alert(1)"></svg>`,
  "a foreignObject": `${OPEN}<foreignObject><div/></foreignObject></svg>`,
  "an external href": `${OPEN}<image href="https://example.com/a.png"/></svg>`,
  "an external xlink:href": `${OPEN}<use xlink:href="other.svg#a"/></svg>`,
  "an external url(": `${OPEN}<path style="fill:url(https://example.com/a)"/></svg>`,
  "a data: URI": `${OPEN}<image href="data:image/png;base64,AAAA"/></svg>`,
  "a protocol-relative address": `${OPEN}<path d="M0 0" data-x="//example.com"/></svg>`,
  "an xmlns with another value": '<svg xmlns="http://example.com/svg"></svg>',
  "a <!DOCTYPE": `${OPEN}<!DOCTYPE svg></svg>`,
  "an <!ENTITY": `${OPEN}<!ENTITY x SYSTEM "file.txt"></svg>`,
  "an <?xml-stylesheet": `${OPEN}<?xml-stylesheet type="text/css" href="#s"?></svg>`,
  "a <style element": `${OPEN}<style>path{fill:red}</style></svg>`,
  "an @import": `${OPEN}<path style="@import 'a.css'"/></svg>`,
  "an unquoted href": `${OPEN}<use href=other.svg#a /></svg>`,
  "an unquoted xlink:href": `${OPEN}<use xlink:href=other.svg#a /></svg>`,
};

for (const [form, svg] of Object.entries(CRAFTED)) {
  test(`the check rejects an svg holding ${form}`, () => {
    assert.notDeepEqual(violations(svg), []);
  });
}

test("the check passes an svg holding only the two allowed namespace declarations", () => {
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><use xlink:href="#a"/><path style="fill:url(#a)"/></svg>';
  assert.deepEqual(violations(svg), []);
});

// --- the two kinds of icon file: a sign from game-icons.net and the game's own drawing -----------

/** The one colour of the signs from game-icons.net, which the view draws as masks. */
const LIGHT = "#f4f4f5";
const OWN_HEAD =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges">';
const GRID = 16;

/**
 * The pixels of an own drawing: 16 rows of 16 places, each a colour or null. Throws where the text is
 * not an own drawing: the grid of 16 × 16 squares, one path for each colour made of rows of whole
 * squares inside the grid, no square drawn twice and no colour in two paths.
 */
function gridOf(svg) {
  const text = svg.trim();
  assert.ok(text.startsWith(OWN_HEAD), "the head of an own drawing");
  assert.ok(text.endsWith("</svg>"), "the end of an own drawing");
  const body = text.slice(OWN_HEAD.length, -"</svg>".length);
  const paths = [
    ...body.matchAll(/<path fill="(#[0-9a-f]{6})" d="([^"]*)"\/>/g),
  ];
  assert.equal(
    paths.map((path) => path[0]).join(""),
    body,
    "nothing stands beside the paths of an own drawing",
  );
  assert.ok(paths.length > 0, "an own drawing with no path");
  const colours = paths.map((path) => path[1]);
  assert.equal(new Set(colours).size, colours.length, "a colour in two paths");
  const grid = Array.from({ length: GRID }, () => Array(GRID).fill(null));
  for (const [, colour, d] of paths) {
    const runs = [...d.matchAll(/M(\d+) (\d+)h(\d+)v1h-(\d+)z/g)];
    assert.equal(
      runs.map((run) => run[0]).join(""),
      d,
      "a shape that is no row of squares",
    );
    for (const [x, y, width, back] of runs.map((run) =>
      run.slice(1).map(Number),
    )) {
      assert.equal(width, back, "a row of squares that does not close");
      assert.ok(
        width > 0 && x + width <= GRID && y < GRID,
        "a square outside the grid",
      );
      for (let at = x; at < x + width; at += 1) {
        assert.equal(grid[y][at], null, "a square drawn twice");
        grid[y][at] = colour;
      }
    }
  }
  return grid;
}

const OWN_SAMPLE = `${OWN_HEAD}<path fill="#6b4121" d="M6 2h1v1h-1zM3 11h10v1h-10z"/><path fill="#17110d" d="M3 0h4v1h-4z"/></svg>\n`;

test("the reading of an own drawing gives its squares and their colours", () => {
  const grid = gridOf(OWN_SAMPLE);
  assert.deepEqual(grid[0].slice(2, 8), [
    null,
    "#17110d",
    "#17110d",
    "#17110d",
    "#17110d",
    null,
  ]);
  assert.equal(grid[2][6], "#6b4121");
  assert.equal(grid.flat().filter((square) => square !== null).length, 15);
});

for (const [form, broken] of Object.entries({
  "another grid": OWN_SAMPLE.replace("0 0 16 16", "0 0 32 32"),
  "a curve": OWN_SAMPLE.replace("M3 0h4v1h-4z", "M3 0c1 1 2 2 3 3z"),
  "a square cut in half": OWN_SAMPLE.replace("M6 2h1", "M6.5 2h1"),
  "a square outside the grid": OWN_SAMPLE.replace(
    "M3 11h10v1h-10z",
    "M8 11h10v1h-10z",
  ),
  "a square drawn twice": OWN_SAMPLE.replace("M3 0h4v1h-4z", "M3 11h4v1h-4z"),
  "a colour with no value written": OWN_SAMPLE.replace(
    "#17110d",
    "currentColor",
  ),
  "another element": OWN_SAMPLE.replace("</svg>", "<circle r='1'/></svg>"),
}))
  test(`the reading of an own drawing refuses ${form}`, () => {
    assert.throws(() => gridOf(broken), assert.AssertionError);
  });

/** The signs of the interface, the only files from game-icons.net. */
const SIGNS = ["character", "magnifying-glass", "padlock"];
const stems = files.map((name) => name.replace(/\.svg$/, ""));
const svgOf = (stem) => readFileSync(`${ICONS}${stem}.svg`, "utf8");

test("every icon file but the three signs of the interface is an own drawing on the grid of 16 × 16 squares, in the colours written in it", () => {
  // decision: D-27 "The icon of a thing, a creature, an archetype, a building or an action is the product's own coloured drawing in pixels on a grid of 16 × 16"
  const own = stems.filter((stem) => !SIGNS.includes(stem));
  assert.ok(own.length > 0, "no own drawing found");
  for (const stem of own)
    assert.doesNotThrow(() => gridOf(svgOf(stem)), `${stem}.svg`);
});

test("each of the three signs of the interface is a light shape without a background: svg and path elements, allowed attributes only", () => {
  // decision: D-27 "The magnifying glass, the padlock and the bust of the interface are single-colour signs from game-icons.net."
  const allowed = ["xmlns", "viewBox", "d", "fill"];
  for (const stem of SIGNS) {
    const svg = svgOf(stem);
    const elements = new Set(
      [...svg.matchAll(/<([A-Za-z][\w:-]*)/g)].map((match) => match[1]),
    );
    assert.deepEqual([...elements].sort(), ["path", "svg"], stem);
    for (const match of svg.matchAll(/\s([A-Za-z][\w:-]*)\s*=/g))
      assert.ok(allowed.includes(match[1]), `${stem}: attribute ${match[1]}`);
    assert.doesNotMatch(svg, /d="M0 0h512v512H0z"/, `${stem}: background path`);
    const paths = [...svg.matchAll(/<path\b([^>]*)>/g)];
    assert.ok(paths.length > 0, stem);
    for (const path of paths)
      assert.match(
        path[1],
        new RegExp(`\\sfill="${LIGHT}"`),
        `${stem}: a path not filled ${LIGHT}`,
      );
  }
});

// --- what the icons of the game mean ----------------------------------------------------------------

/**
 * Every meaning of an icon in the game: what it stands for and the file it takes. An item that lies on
 * a map takes its icon from its resource row, so the two are one meaning (D-444).
 */
const MEANINGS = [
  ...Object.entries(ITEMS).map(([id, item]) => [`item ${id}`, item.icon]),
  ["campfire", CAMPFIRE.icon],
  ["extinguished campfire", CAMPFIRE.extinguished.icon],
  ["furnace", FURNACE.icon],
  ["function", PROGRAM_FUNCTIONS.icon],
  ...Object.entries(FED_GROUPS).map(([id, group]) => [
    `those fed ${id}`,
    group.icon,
  ]),
  ...Object.entries(ACTIONS).map(([id, action]) => [
    `action ${id}`,
    action.icon,
  ]),
  ...Object.entries(CREATURES).map(([id, creature]) => [
    `creature ${id}`,
    creature.icon,
  ]),
  ...Object.entries(MOVE_KINDS).map(([id, kind]) => [`move ${id}`, kind.icon]),
  ...Object.entries(ARCHETYPES).map(([id, archetype]) => [
    `archetype ${id}`,
    archetype.icon,
  ]),
  ...INTERFACE_ICONS.map((sign) => [`sign ${sign.icon}`, sign.icon]),
];

/** The meanings that may share one picture, each group with its reason (D-1060). */
const ALLOWED_REPEATS = [
  {
    meanings: [
      "action walkTo",
      "action walkToCampfire",
      "action walkToFurnace",
      "action walkToCamp",
    ],
    reason: "the same going, to another target",
  },
  {
    meanings: ["action craft", "action craftCampfire"],
    reason: "the same making, of another thing",
  },
  {
    meanings: ["action lightItem", "action lightCampfire"],
    reason: "the same lighting by a spell, of another thing",
  },
  {
    meanings: [
      "action flintItem",
      "action flintCampfire",
      "action lightFurnace",
    ],
    reason: "the same lighting with a flint, of another thing",
  },
  {
    meanings: ["action feedCampfire", "action feedFurnace"],
    reason: "the same adding of fuel, to another fire",
  },
  {
    meanings: ["those fed wanderers", "those fed traders"],
    reason:
      "the same people on the road: the human chose the present picture of them for both groups",
  },
];

/** The drawings reserved for planned things, by name: the text grids beside the skill's list. */
function reservedOf(markdown) {
  const found = {};
  for (const [, name, colours, rows] of markdown.matchAll(
    /^### (.+)\r?\n\r?\nColours: (.+)\r?\n\r?\n```text\r?\n([\s\S]*?)\r?\n```/gm,
  )) {
    const palette = Object.fromEntries(
      [...colours.matchAll(/`(.)` `(#[0-9a-f]{6})`/g)].map((match) => [
        match[1],
        match[2],
      ]),
    );
    const lines = rows.split(/\r?\n/);
    assert.equal(lines.length, GRID, `${name}: rows`);
    found[name] = lines.map((line) => {
      assert.equal(line.length, GRID, `${name}: ${line}`);
      return [...line].map((place) => {
        if (place === ".") return null;
        assert.ok(place in palette, `${name}: ${place} has no colour`);
        return palette[place];
      });
    });
  }
  return found;
}

const RESERVED_LIST = readFileSync(
  fileURLToPath(
    new URL(
      "../../.claude/skills/loop2-scene-art/reserved_icons.md",
      import.meta.url,
    ),
  ),
  "utf8",
);
const RESERVED = reservedOf(RESERVED_LIST);

/**
 * The groups of meanings that share one picture and stand in no allowed group, each as the sorted
 * names of its meanings. `pictures` holds pairs of a meaning and what its picture is made of.
 */
function repeatsBeyond(pictures, allowed) {
  const byPicture = new Map();
  for (const [meaning, picture] of pictures) {
    const key = JSON.stringify(picture);
    byPicture.set(key, [...(byPicture.get(key) ?? []), meaning]);
  }
  return [...byPicture.values()]
    .filter(
      (group) =>
        group.length > 1 &&
        !allowed.some(({ meanings }) =>
          group.every((meaning) => meanings.includes(meaning)),
        ),
    )
    .map((group) => group.sort());
}

/** What an icon file draws: its squares, or, for a sign of the interface, its text. */
const pictureOf = (stem) =>
  SIGNS.includes(stem) ? svgOf(stem) : gridOf(svgOf(stem));
const reservedPicturesOf = (reserved) =>
  Object.entries(reserved).map(([name, grid]) => [`reserved: ${name}`, grid]);

test("one picture has one meaning: no two things the game shows share a drawing beyond the allowed list, and none takes a drawing reserved for a planned thing", () => {
  // decision: D-1060 "One picture has one meaning"
  // decision: D-1060 "No two things, creatures, archetypes, buildings, actions, moves of a creature or signs of the interface share an icon (D-27), and none takes a picture reserved for a planned thing."
  assert.deepEqual(
    repeatsBeyond(
      [
        ...MEANINGS.map(([meaning, stem]) => [meaning, pictureOf(stem)]),
        ...reservedPicturesOf(RESERVED),
      ],
      ALLOWED_REPEATS,
    ),
    [],
  );
});

test("each allowed repeat has its reason and names meanings that do share one picture", () => {
  // decision: D-1060 "A repeat stands on a list of the allowed ones with its reason, such as one action with another target."
  const iconOf = Object.fromEntries(MEANINGS);
  for (const { meanings, reason } of ALLOWED_REPEATS) {
    assert.ok(reason.length > 0, meanings.join(", "));
    assert.ok(meanings.length > 1, meanings.join(", "));
    const icons = meanings.map((meaning) => {
      assert.ok(iconOf[meaning], `${meaning} is in the data`);
      return iconOf[meaning];
    });
    assert.equal(new Set(icons).size, 1, meanings.join(", "));
  }
});

// Breaks: a drawing left in the list, also one written in a form the reading of the list passes over.
test("no drawing is reserved for a planned thing", () => {
  assert.deepEqual(Object.keys(RESERVED), []);
  assert.doesNotMatch(RESERVED_LIST, /^(?:###|```|Colours:)/m);
});

/** A list with one drawing of its own, since the real list holds none to compare with. */
const MADE_LIST = `# A made list

### A flag

Colours: \`k\` \`#17110d\`, \`r\` \`#d8405c\`

\`\`\`text
krrr............
krrr............
${"k...............\n".repeat(14)}\`\`\`
`;

test("control: the comparison names a drawing under another file name, a reserved one and a group larger than its allowed one", () => {
  const stick = gridOf(svgOf(ITEMS.stick.icon));
  const flag = gridOf(
    `${OWN_HEAD}<path fill="#17110d" d="${Array.from({ length: GRID }, (_, y) => `M0 ${y}h1v1h-1z`).join("")}"/><path fill="#d8405c" d="M1 0h3v1h-3zM1 1h3v1h-3z"/></svg>`,
  );
  assert.deepEqual(
    repeatsBeyond(
      [
        ["item stick", stick],
        ["item staff", structuredClone(stick)],
        ["item banner", flag],
        ...reservedPicturesOf(reservedOf(MADE_LIST)),
      ],
      ALLOWED_REPEATS,
    ),
    [
      ["item staff", "item stick"],
      ["item banner", "reserved: A flag"],
    ],
  );
  const allowed = [{ meanings: ["a", "b"], reason: "one act" }];
  const shared = (...names) => names.map((name) => [name, stick]);
  assert.deepEqual(repeatsBeyond(shared("a", "b"), allowed), []);
  assert.deepEqual(repeatsBeyond(shared("a", "b", "c"), allowed), [
    ["a", "b", "c"],
  ]);
});

test("each icon the data and the interface name exists as a file, and each file is named by one of them", () => {
  // decision: D-27 "The game's icons are SVG files, kept in `assets/icons/` outside the directory the account and save server serves"
  const named = [...new Set(MEANINGS.map(([, icon]) => icon))];
  assert.deepEqual(named.sort(), [...stems].sort());
});

/** The signs of the announced moves as drawn by hand, `#` a pixel of the sign. */
const MOVE_SIGN_PATTERNS = {
  blow: {
    colours: ["#fff3b0", "#ffd84f", "#ff8f1f"],
    rows: [
      ".....#####......",
      ".....#####......",
      ".....#####......",
      ".....#####......",
      ".....#####......",
      "......###.......",
      "......###.......",
      "......###.......",
      "................",
      "......###.......",
      ".....#####......",
      ".....#####......",
      "......###.......",
    ],
  },
  strongBlow: {
    colours: ["#ff9aa8", "#d8405c", "#8f2440"],
    rows: [
      ".#####...#####..",
      ".#####...#####..",
      ".#####...#####..",
      ".#####...#####..",
      ".#####...#####..",
      "..###.....###...",
      "..###.....###...",
      "..###.....###...",
      "................",
      "..###.....###...",
      ".#####...#####..",
      ".#####...#####..",
      "..###.....###...",
    ],
  },
  guard: {
    colours: ["#d6efff", "#6ec4ff", "#2f74b5"],
    rows: [
      ".......##.......",
      ".....######.....",
      ".##############.",
      ".##############.",
      ".##############.",
      ".##############.",
      ".##############.",
      "..############..",
      "..############..",
      "...##########...",
      "....########....",
      ".....######.....",
      "......####......",
      ".......##.......",
    ],
  },
};

// Breaks: another shape, a plate or a dark edge round the sign, another colour, light from another side.
test("the icon of each kind of a move is its sign in three colours of its own, light from the top left, with no dark edge and no plate", () => {
  // decision: D-1243 "Each kind of move has a coloured sign of its own"
  assert.deepEqual(
    Object.keys(MOVE_KINDS).sort(),
    Object.keys(MOVE_SIGN_PATTERNS).sort(),
  );
  for (const [kind, { colours, rows }] of Object.entries(MOVE_SIGN_PATTERNS)) {
    const grid = gridOf(svgOf(MOVE_KINDS[kind].icon));
    const drawn = grid.map((row) =>
      row.map((square) => (square === null ? "." : "#")).join(""),
    );
    const blank = ".".repeat(GRID);
    // The pattern stands whole, one row below the top of the grid.
    assert.deepEqual(
      drawn,
      [blank, ...rows, ...Array(GRID - 1 - rows.length).fill(blank)],
      kind,
    );
    const [light, middle, dark] = colours;
    assert.deepEqual(
      [...new Set(grid.flat().filter(Boolean))].sort(),
      [...colours].sort(),
      kind,
    );
    const empty = (x, y) => (grid[y]?.[x] ?? null) === null;
    grid.forEach((row, y) =>
      row.forEach((square, x) => {
        if (square === null) return;
        const lit = empty(x, y - 1) || empty(x - 1, y);
        const shaded = empty(x, y + 1) || empty(x + 1, y);
        const expected = lit === shaded ? middle : lit ? light : dark;
        assert.equal(square, expected, `${kind} at ${x},${y}`);
      }),
    );
  }
});

/** The kind of plate of each action, by the table of the kinds; written by hand, not read from the data. */
const PLATE_OF = {
  move: [
    "explore",
    "wander",
    "walkTo",
    "walkToCampfire",
    "walkToFurnace",
    "walkToWanderers",
    "walkToCamp",
    "gather",
    "patrol",
    "chip",
    "split",
    "drop",
  ],
  crafting: ["craftCampfire", "craft", "repair", "sharpen", "patch", "reforge"],
  fire: [
    "lightCampfire",
    "lightItem",
    "flintCampfire",
    "flintItem",
    "lanternCampfire",
    "feedCampfire",
    "lightFurnace",
    "feedFurnace",
    "feed",
    "rekindleFurnace",
    "dismantleCampfire",
    "eat",
    "cookDish",
    "cookPot",
    "dress",
  ],
  combat: [
    "strike",
    "throwWeapon",
    "kick",
    "dodge",
    "pressure",
    "tend",
    "equip",
  ],
  spells: [
    "spark",
    "gust",
    "gale",
    "ember",
    "frost",
    "wrap",
    "sense",
    "summon",
    "renew",
    "greatRenewal",
    "enchantFlame",
    "enchantEmber",
    "enchantFrost",
    "enchantWarmth",
  ],
};

test("each action stands on the plate of its kind, and no action is left without one", () => {
  // decision: D-291 "The icon of an action stands on a plate in the colour of the kind of the action"
  // decision: D-40 "The five backgrounds of the plates mean the kind of an action"
  const kinds = Object.fromEntries(
    Object.entries(PLATE_OF).flatMap(([plate, ids]) =>
      ids.map((id) => [id, plate]),
    ),
  );
  assert.deepEqual(
    Object.fromEntries(
      Object.entries(ACTIONS).map(([id, action]) => [id, action.plate]),
    ),
    kinds,
  );
});

test("each plate the data name has its colour in the tokens and its class in the stylesheet", () => {
  const read = (path) =>
    readFileSync(
      fileURLToPath(new URL(`../../src/browser/${path}`, import.meta.url)),
      "utf8",
    );
  const [tokens, styles] = [read("tokens.css"), read("styles.css")];
  for (const plate of Object.keys(PLATE_OF)) {
    assert.match(tokens, new RegExp(`--plate-${plate}: #[0-9a-f]{6};`), plate);
    assert.match(
      styles,
      new RegExp(
        `\\.plate-${plate} \\{\\s*--plate-fill: var\\(--plate-${plate}\\);\\s*\\}`,
      ),
      plate,
    );
  }
});

// Breaks: a function drawn with another icon or on the plate of a kind of action, a plate with no rule
// in a stylesheet the game links, and a plate whose colour a plate of an action already has.
test("the icon of a function stands on a plate of its own, whose colour no plate of an action has", () => {
  // decision: D-291 "Every use of a function has one icon, the same for all functions, wherever the icon of an action stands, on the plate `plate-function` (D-40), which no kind of action has."
  assert.deepEqual(functionLook(), { icon: "function", plate: "function" });
  assert.match(
    gameStylesheetText(),
    /\.plate-function \{\s*--plate-fill: var\(--plate-function\);\s*\}/,
  );
  const tokens = readFileSync(
    fileURLToPath(new URL("../../src/browser/tokens.css", import.meta.url)),
    "utf8",
  );
  const plates = Object.fromEntries(
    [...tokens.matchAll(/--plate-([a-z]+): (#[0-9a-f]{6});/g)].map(
      ([, plate, colour]) => [plate, colour],
    ),
  );
  const { function: own, ...others } = plates;
  assert.ok(own, "the token --plate-function");
  for (const plate of Object.keys(PLATE_OF))
    assert.ok(others[plate], `the token --plate-${plate}`);
  assert.ok(!Object.values(others).includes(own), own);
});

/** The grey of a colour: the lightness l = 48 + 0.4 × (0.3 R + 0.59 G + 0.11 B), and (l + 5, l, l − 6). */
const GREY_SAMPLES = {
  "#000000": [53, 48, 42],
  "#ffffff": [155, 150, 144],
  "#ff0000": [83.6, 78.6, 72.6],
  "#00ff00": [113.18, 108.18, 102.18],
  "#0000ff": [64.22, 59.22, 53.22],
};

for (const page of ["index.html", "kitchen-sink/index.html"])
  test(`the filter of ${page} greys the drawing of an unavailable action to the darker grey of its lightness`, () => {
    // decision: D-291 "Where an action is unavailable, its drawing and its plate are both grey"
    const html = readFileSync(
      fileURLToPath(new URL(`../../src/browser/${page}`, import.meta.url)),
      "utf8",
    );
    const filter =
      /<filter id="icon-grey" color-interpolation-filters="sRGB">\s*<feColorMatrix\s+values="([^"]+)"\s*\/>\s*<\/filter>/.exec(
        html,
      );
    assert.ok(filter, "the filter stands in the page");
    const matrix = filter[1].trim().split(/\s+/).map(Number);
    assert.equal(matrix.length, 20);
    assert.deepEqual(matrix.slice(15), [0, 0, 0, 1, 0], "the shape stays");
    for (const [colour, grey] of Object.entries(GREY_SAMPLES)) {
      const channels = [1, 3, 5].map(
        (at) => Number.parseInt(colour.slice(at, at + 2), 16) / 255,
      );
      const input = [...channels, 1, 1];
      grey.forEach((expected, row) => {
        const value = input.reduce(
          (sum, channel, column) => sum + channel * matrix[row * 5 + column],
          0,
        );
        assert.ok(
          Math.abs(value * 255 - expected) < 0.5,
          `${colour}, channel ${row}: ${value * 255} for ${expected}`,
        );
      });
    }
  });

// --- the folded credits: a React section, read as markup, which needs no document ---------------

/** The section as markup; no `document` stands, as the section needs none. */
const sectionMarkup = () => renderToStaticMarkup(createElement(CreditsSection));

/** The text of a piece of markup: its tags dropped, its entities left as written. */
const textOfMarkup = (markup) => markup.replace(/<[^>]*>/g, "");

/** The `<li>` elements of the section's markup. */
const itemsOf = (markup) =>
  [...markup.matchAll(/<li>(.*?)<\/li>/g)].map((match) => match[1]);

test("the section credits the three signs of the interface, the magnifying glass, the padlock and the bust, one line each, and no own drawing", () => {
  // decision: D-27 "A section of credits, folded and opened with one click, stands on the login card as its last part, and the same section opens on Siedziba in a window over the screen (D-40) from the link „Autorzy grafiki”, the last thing of that screen; it credits each icon from game-icons.net with its title as game-icons.net gives it, its author, its page on game-icons.net and its licence, and says how the icon file differs from its source, and an own drawing has no credit."
  assert.match(ICON_SOURCE_COMMIT, /^[0-9a-f]{40}$/);
  assert.deepEqual(itemsOf(sectionMarkup()).map(textOfMarkup), [
    "szukanie mapy, zasobu albo rzeczy: „Magnifying glass icon”, Lorc, game-icons.net, CC BY 3.0, zmienione (bez tła, jasny kolor)",
    "kłódka mapy: „Padlock icon”, Lorc, game-icons.net, CC BY 3.0, zmienione (bez tła, jasny kolor)",
    "znak, że ktoś jest na mapie: „Character icon”, Delapouite, game-icons.net, CC BY 3.0, zmienione (bez tła, jasny kolor)",
  ]);
  assert.deepEqual(Object.keys(ICON_CREDITS).sort(), SIGNS);
});

test("the section is the row of a folded collapser named Autorzy grafiki with its caption, and the list of credits stays in the markup, hidden, which the collapser names", () => {
  // decision: D-27 "On the login card the section of credits stands folded under the row of its collapser (D-500), whose caption reads „Autorzy grafiki”."
  assert.equal(globalThis.document, undefined);
  const markup = sectionMarkup();
  const listId = /aria-controls="([^"]+)"/.exec(markup)?.[1];
  assert.ok(listId, "the collapser names the list it folds");
  assert.match(
    markup,
    new RegExp(
      `^<div class="credits-section"><div class="credits-row collapser-row"><button type="button" class="button collapser" aria-label="Autorzy grafiki" aria-expanded="false" aria-controls="${listId}"><svg [^>]*>.*?</svg></button><span class="credits-caption">Autorzy grafiki</span></div><ul class="credits" id="${listId}" hidden="">.*</ul></div>$`,
    ),
  );
  assert.doesNotMatch(markup, /<details|<summary/, "no details element");
  assert.doesNotMatch(markup, /\son[a-z]+=|<script/i, "no script");
});

// --- where the pictures in assets/sprites come from: each file has its source, each pack that asks, its line --

const SPRITES = fileURLToPath(
  new URL("../../assets/sprites/", import.meta.url),
);

/** The source of a picture drawn for this game, beside the packs; it owes no credit. */
const OWN_DRAWING = "the game's own drawings";

/**
 * Where the scene's pictures come from (D-271), the pack and the game's own drawings, and whether a
 * credit is asked for: Pixel Crawler asks for none but of a project with a saxophone solo, which the game
 * has not (environment fact pixel-crawler-terms), and the game's own drawings are of no pack.
 */
const SPRITE_PACKS = {
  "Pixel Crawler": { asksForCredit: false },
  [OWN_DRAWING]: { asksForCredit: false },
};

/**
 * The source of each PNG file directly in assets/sprites/: its pack, or the game's own drawings. A new
 * file is added here with what it was made from, which is how the credits come to be asked about it. The
 * own drawings of a kind of place do not stand here: the data of the kind name them (D-622).
 */
const PACK_OF_SPRITE = {
  "bear-bite.png": OWN_DRAWING,
  "bear-death.png": OWN_DRAWING,
  "bear-idle.png": OWN_DRAWING,
  "bear-poses.png": OWN_DRAWING,
  "bear-run.png": OWN_DRAWING,
  "berry-bush.png": OWN_DRAWING,
  "camp-clearing.png": "Pixel Crawler",
  "camp-signs.png": OWN_DRAWING,
  "chest.png": "Pixel Crawler",
  "cook-body-parts.png": OWN_DRAWING,
  "cook-body.png": OWN_DRAWING,
  "cook-breastplate-parts.png": OWN_DRAWING,
  "cook-breastplate.png": OWN_DRAWING,
  "cook-fiber-cap-parts.png": OWN_DRAWING,
  "cook-fiber-cap.png": OWN_DRAWING,
  "cook-fiber-leggings-parts.png": OWN_DRAWING,
  "cook-fiber-leggings.png": OWN_DRAWING,
  "cook-fiber-tunic-parts.png": OWN_DRAWING,
  "cook-fiber-tunic.png": OWN_DRAWING,
  "cook-fur-tunic-parts.png": OWN_DRAWING,
  "cook-fur-tunic.png": OWN_DRAWING,
  "cook-hide-carrier-parts.png": OWN_DRAWING,
  "cook-hide-carrier.png": OWN_DRAWING,
  "cook-hide-shield-parts.png": OWN_DRAWING,
  "cook-hide-shield.png": OWN_DRAWING,
  "cook-leather-tunic-parts.png": OWN_DRAWING,
  "cook-leather-tunic.png": OWN_DRAWING,
  "cook-start-head-parts.png": OWN_DRAWING,
  "cook-start-head.png": OWN_DRAWING,
  "cook-start-legs-parts.png": OWN_DRAWING,
  "cook-start-legs.png": OWN_DRAWING,
  "cook-start-torso-parts.png": OWN_DRAWING,
  "cook-start-torso.png": OWN_DRAWING,
  "craftsman-body-parts.png": OWN_DRAWING,
  "craftsman-body.png": OWN_DRAWING,
  "craftsman-breastplate-parts.png": OWN_DRAWING,
  "craftsman-breastplate.png": OWN_DRAWING,
  "craftsman-fiber-cap-parts.png": OWN_DRAWING,
  "craftsman-fiber-cap.png": OWN_DRAWING,
  "craftsman-fiber-leggings-parts.png": OWN_DRAWING,
  "craftsman-fiber-leggings.png": OWN_DRAWING,
  "craftsman-fiber-tunic-parts.png": OWN_DRAWING,
  "craftsman-fiber-tunic.png": OWN_DRAWING,
  "craftsman-fur-tunic-parts.png": OWN_DRAWING,
  "craftsman-fur-tunic.png": OWN_DRAWING,
  "craftsman-hide-carrier-parts.png": OWN_DRAWING,
  "craftsman-hide-carrier.png": OWN_DRAWING,
  "craftsman-hide-shield-parts.png": OWN_DRAWING,
  "craftsman-hide-shield.png": OWN_DRAWING,
  "craftsman-leather-tunic-parts.png": OWN_DRAWING,
  "craftsman-leather-tunic.png": OWN_DRAWING,
  "craftsman-start-head-parts.png": OWN_DRAWING,
  "craftsman-start-head.png": OWN_DRAWING,
  "craftsman-start-legs-parts.png": OWN_DRAWING,
  "craftsman-start-legs.png": OWN_DRAWING,
  "craftsman-start-torso-parts.png": OWN_DRAWING,
  "craftsman-start-torso.png": OWN_DRAWING,
  "dry-grass.png": OWN_DRAWING,
  "dust.png": OWN_DRAWING,
  "fight-signs.png": OWN_DRAWING,
  "fight-spells.png": OWN_DRAWING,
  "fire-small.png": OWN_DRAWING,
  "fire.png": OWN_DRAWING,
  "forest-ground.png": "Pixel Crawler",
  "forest-pine-low.png": "Pixel Crawler",
  "forest-pine-low2.png": "Pixel Crawler",
  "forest-pine-tall.png": "Pixel Crawler",
  "forest-pine-tall2.png": "Pixel Crawler",
  "forest-sapling-snow.png": "Pixel Crawler",
  "forest-scene.png": "Pixel Crawler",
  "forest-tree-snow.png": "Pixel Crawler",
  "fed-girl.png": OWN_DRAWING,
  "fed-log.png": OWN_DRAWING,
  "fed-lynx-kitten.png": OWN_DRAWING,
  "fed-lynx.png": OWN_DRAWING,
  "fed-old-man.png": OWN_DRAWING,
  "fed-grandfather.png": OWN_DRAWING,
  "fed-mother.png": OWN_DRAWING,
  "fed-daughter.png": OWN_DRAWING,
  "fed-standing-trader.png": OWN_DRAWING,
  "fed-sitting-trader.png": OWN_DRAWING,
  "fed-hut.png": OWN_DRAWING,
  "fed-wagon.png": OWN_DRAWING,
  "fox-bite.png": OWN_DRAWING,
  "fox-death.png": OWN_DRAWING,
  "fox-idle.png": OWN_DRAWING,
  "fox-poses.png": OWN_DRAWING,
  "fox-run.png": OWN_DRAWING,
  "furnace.png": OWN_DRAWING,
  "held-bandage.png": OWN_DRAWING,
  "held-bell.png": OWN_DRAWING,
  "held-belt.png": OWN_DRAWING,
  "held-berry-bite.png": OWN_DRAWING,
  "held-bowl.png": OWN_DRAWING,
  "held-burning-branch.png": OWN_DRAWING,
  "held-cloth-piece.png": OWN_DRAWING,
  "held-cord-ball.png": OWN_DRAWING,
  "held-corded-handle.png": OWN_DRAWING,
  "held-crowbar.png": OWN_DRAWING,
  "held-dowsing-rod.png": OWN_DRAWING,
  "held-dry-grass.png": OWN_DRAWING,
  "held-fire-steel.png": OWN_DRAWING,
  "held-ladle.png": OWN_DRAWING,
  "held-lantern.png": OWN_DRAWING,
  "held-hammer.png": OWN_DRAWING,
  "held-hatchet.png": OWN_DRAWING,
  "held-hearth-ring.png": OWN_DRAWING,
  "held-hearth-stone.png": OWN_DRAWING,
  "held-iron-pickaxe.png": OWN_DRAWING,
  "held-light-hoop.png": OWN_DRAWING,
  "held-light-orb.png": OWN_DRAWING,
  "held-light-ribbon.png": OWN_DRAWING,
  "held-needle.png": OWN_DRAWING,
  "held-palm-flame.png": OWN_DRAWING,
  "held-pickaxe.png": OWN_DRAWING,
  "held-plain-handle.png": OWN_DRAWING,
  "held-pot.png": OWN_DRAWING,
  "held-poultice.png": OWN_DRAWING,
  "held-sack.png": OWN_DRAWING,
  "held-split-log.png": OWN_DRAWING,
  "held-spyglass.png": OWN_DRAWING,
  "held-staff.png": OWN_DRAWING,
  "held-sword.png": OWN_DRAWING,
  "held-tinder-branch.png": OWN_DRAWING,
  "held-weapons.png": OWN_DRAWING,
  "held-whetstone.png": OWN_DRAWING,
  "held-wood-block.png": OWN_DRAWING,
  "herb.png": OWN_DRAWING,
  "login-backdrop.png": "Pixel Crawler",
  "mage-body-parts.png": OWN_DRAWING,
  "mage-body.png": OWN_DRAWING,
  "mage-breastplate-parts.png": OWN_DRAWING,
  "mage-breastplate.png": OWN_DRAWING,
  "mage-fiber-cap-parts.png": OWN_DRAWING,
  "mage-fiber-cap.png": OWN_DRAWING,
  "mage-fiber-leggings-parts.png": OWN_DRAWING,
  "mage-fiber-leggings.png": OWN_DRAWING,
  "mage-fiber-tunic-parts.png": OWN_DRAWING,
  "mage-fiber-tunic.png": OWN_DRAWING,
  "mage-fur-tunic-parts.png": OWN_DRAWING,
  "mage-fur-tunic.png": OWN_DRAWING,
  "mage-hide-carrier-parts.png": OWN_DRAWING,
  "mage-hide-carrier.png": OWN_DRAWING,
  "mage-hide-shield-parts.png": OWN_DRAWING,
  "mage-hide-shield.png": OWN_DRAWING,
  "mage-leather-tunic-parts.png": OWN_DRAWING,
  "mage-leather-tunic.png": OWN_DRAWING,
  "mage-start-head-parts.png": OWN_DRAWING,
  "mage-start-head.png": OWN_DRAWING,
  "mage-start-legs-parts.png": OWN_DRAWING,
  "mage-start-legs.png": OWN_DRAWING,
  "mage-start-torso-parts.png": OWN_DRAWING,
  "mage-start-torso.png": OWN_DRAWING,
  "moss.png": OWN_DRAWING,
  "mushrooms.png": OWN_DRAWING,
  "ore.png": OWN_DRAWING,
  "region-las.png": "Pixel Crawler",
  "region-martwa-strefa.png": OWN_DRAWING,
  "region-pustkowie.png": "Pixel Crawler",
  "region-zbocze.png": "Pixel Crawler",
  "sticks.png": OWN_DRAWING,
  "stones.png": OWN_DRAWING,
  "wolf-bite.png": OWN_DRAWING,
  "wolf-death.png": OWN_DRAWING,
  "wolf-idle.png": OWN_DRAWING,
  "wolf-poses.png": OWN_DRAWING,
  "wolf-run.png": OWN_DRAWING,
};

const spriteFiles = readdirSync(SPRITES, { withFileTypes: true })
  .filter((entry) => entry.isFile() && /\.png$/i.test(entry.name))
  .map((entry) => entry.name)
  .sort();

/** The files that a kind of place names in the data: its pictures, its tile and its still picture. */
const filesOfKind = ({ pictures, ground, still }) => [
  ...Object.values(pictures).map(({ file }) => file),
  ground.file,
  still,
];

/** The own drawings of the game: every file a kind of place names, but those of the forest, which is a pack's. */
const ownDrawings = (kinds) =>
  Object.entries(kinds)
    .filter(([id]) => id !== "forest")
    .flatMap(([, kind]) => filesOfKind(kind));

/** Where each sprite file comes from: the packs' files as listed, and the own drawings of the kinds. */
const originsOf = (kinds) => ({
  ...PACK_OF_SPRITE,
  ...Object.fromEntries(ownDrawings(kinds).map((file) => [file, OWN_DRAWING])),
});

/** The files of a pack that a kind of place other than the forest names. */
const packFilesOfOwnKinds = (kinds) =>
  ownDrawings(kinds).filter((file) => Object.hasOwn(PACK_OF_SPRITE, file));

/**
 * The pack of each sprite file as the list of the sprite files in README.md names it: point 2 of the
 * list ("First run") tells of the pack first and then, in one sentence, of the game's own drawings, and a file named
 * in a part comes from the source that part is about.
 */
function originsInReadme(readme) {
  const point = readme.match(/^2\. The graphics in `assets\/sprites\/`.*$/m);
  assert.ok(
    point,
    "README.md has no point 2 on the graphics in assets/sprites",
  );
  const packs = {};
  for (const sentence of point[0].split(
    /(?=The own drawings of the game are )/,
  )) {
    const named = sentence.startsWith("The own drawings of the game are ")
      ? [OWN_DRAWING]
      : Object.keys(SPRITE_PACKS).filter((pack) => sentence.includes(pack));
    assert.equal(named.length, 1, `packs named in: ${sentence.slice(0, 60)}`);
    for (const [, name] of sentence.matchAll(
      /`assets\/sprites\/([^`/]+\.png)`/g,
    ))
      packs[name] = named[0];
  }
  return packs;
}

const README = readFileSync(
  fileURLToPath(new URL("../../README.md", import.meta.url)),
  "utf8",
);

// invariant: sprite-credits
test("each PNG file directly in assets/sprites is assigned to a pack or to the game's own drawings, or named in the data as an own drawing of a kind of place, a file with no assignment fails naming it, and README.md names for each file the same origin", () => {
  // decision: D-271 "The game credits each pack whose licence asks for a credit as long as a picture of that pack, or one altered from it, stands in the game."
  assert.ok(spriteFiles.length > 0, "no sprite files found");
  const origins = originsOf(SCENE_KINDS);
  assert.deepEqual(
    spriteFiles.filter((name) => !Object.hasOwn(origins, name)),
    [],
    "files of assets/sprites with no pack assigned in PACK_OF_SPRITE and named by no kind of place",
  );
  for (const [name, pack] of Object.entries(PACK_OF_SPRITE))
    assert.ok(Object.hasOwn(SPRITE_PACKS, pack), `${name}: pack ${pack}`);
  assert.deepEqual(
    originsInReadme(README),
    origins,
    "the origin each sprite file has in the list of README.md, against PACK_OF_SPRITE and the kinds of place",
  );
});

// A kind of place that exists only for these tests, with own drawings.
const BOG = {
  pictures: { reed: { file: "bog-reed.png" } },
  ground: { file: "bog-ground.png" },
  still: "bog-scene.png",
};

// invariant: sprite-credits
test("a kind of place other than the forest names only own drawings, so a picture of a pack in it is refused", () => {
  // decision: D-271 "The landscapes of the scene, that of the forest (D-314) aside, are the game's own drawings"
  assert.deepEqual(packFilesOfOwnKinds(SCENE_KINDS), []);
  const withForest = (bog) => ({ ...SCENE_KINDS, bog });
  assert.deepEqual(packFilesOfOwnKinds(withForest(BOG)), []);
  assert.deepEqual(
    packFilesOfOwnKinds(
      withForest({
        ...BOG,
        pictures: { ...BOG.pictures, pine: { file: "forest-pine-low.png" } },
        ground: { file: "forest-ground.png" },
        still: "forest-scene.png",
      }),
    ),
    ["forest-pine-low.png", "forest-ground.png", "forest-scene.png"],
  );
});

// invariant: sprite-credits
test("the pictures, the tile and the still picture of a kind of place are own drawings by the data alone, and README.md has to name each of them as one", () => {
  const origins = originsOf({ ...SCENE_KINDS, bog: BOG });
  assert.notDeepEqual(originsInReadme(README), origins);
  const sentence =
    " The own drawings of the game are `assets/sprites/bog-reed.png`, `assets/sprites/bog-ground.png` and `assets/sprites/bog-scene.png`.";
  const named = README.replace(
    /^2\. The graphics in `assets\/sprites\/`.*$/m,
    (point) => point + sentence,
  );
  assert.deepEqual(originsInReadme(named), origins);
});

// invariant: sprite-credits
test("each region of the data has a picture file of its own in assets/sprites, those of Las, Zbocze and Pustkowie from the pack Pixel Crawler and that of Martwa strefa the game's own drawing", () => {
  // decision: D-271 "The picture of each region but Martwa strefa, on the screen Mapy and at the top of the page of a map"
  // decision: D-271 "The picture of the region Martwa strefa is the game's own drawing"
  // Precondition: the regions of the data are these four; the names of their files are the sample's, as the Choices of the task give them.
  assert.deepEqual(maps.REGIONS, [
    "Las",
    "Zbocze",
    "Pustkowie",
    "Martwa strefa",
  ]);
  assert.deepEqual(maps.REGION_PICTURES, {
    Las: "region-las.png",
    Zbocze: "region-zbocze.png",
    Pustkowie: "region-pustkowie.png",
    "Martwa strefa": "region-martwa-strefa.png",
  });
  const origins = {
    Las: "Pixel Crawler",
    Zbocze: "Pixel Crawler",
    Pustkowie: "Pixel Crawler",
    "Martwa strefa": OWN_DRAWING,
  };
  for (const region of maps.REGIONS) {
    const file = maps.REGION_PICTURES[region];
    assert.ok(
      existsSync(`${SPRITES}${file}`),
      `${region}: ${file} in assets/sprites`,
    );
    assert.equal(PACK_OF_SPRITE[file], origins[region], file);
  }
});

/** The packs that a file of `origins` comes from, that ask for a credit and that no line of `lines` names. */
const uncredited = (packs, origins, lines) =>
  [...new Set(Object.values(origins))].filter(
    (pack) =>
      packs[pack].asksForCredit &&
      !lines.some((line) => line.includes(`„${pack}”`)),
  );

// invariant: sprite-credits
test("each pack with a file in assets/sprites whose licence asks for a credit has a line among the credits of the section, and a pack without one fails by name", () => {
  // decision: D-271 "The game credits each pack whose licence asks for a credit as long as a picture of that pack, or one altered from it, stands in the game."
  const lines = itemsOf(sectionMarkup()).map(textOfMarkup);
  assert.deepEqual(
    uncredited(SPRITE_PACKS, originsOf(SCENE_KINDS), lines),
    [],
    "packs whose licence asks for a credit with no line among the credits of the section",
  );
  // No pack in use asks for a credit, so a made one shows that the check names a pack with no line.
  const packs = { ...SPRITE_PACKS, "Made pack": { asksForCredit: true } };
  const origins = { ...originsOf(SCENE_KINDS), "made.png": "Made pack" };
  assert.deepEqual(uncredited(packs, origins, lines), ["Made pack"]);
  const credited = [...lines, "Kurz: „Made pack”, Ala"];
  assert.deepEqual(uncredited(packs, origins, credited), []);
});

test("the section links each icon's page and the licence, each opening in a new tab without opener or referrer", () => {
  const pages = [
    "https://game-icons.net/1x1/lorc/magnifying-glass.html",
    "https://game-icons.net/1x1/lorc/padlock.html",
    "https://game-icons.net/1x1/delapouite/character.html",
  ];
  assert.deepEqual(
    itemsOf(sectionMarkup()).map((item) =>
      [...item.matchAll(/<a ([^>]*)>(.*?)<\/a>/g)].map((link) => link.slice(1)),
    ),
    pages.map((page) => [
      [
        `href="${page}" target="_blank" rel="noopener noreferrer"`,
        "game-icons.net",
      ],
      [
        'href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener noreferrer"',
        "CC BY 3.0",
      ],
    ]),
  );
});
