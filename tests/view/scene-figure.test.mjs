// A figure in one image of a described movement (D-711): the layers drawn out into pixels, on two
// figures and a thing made here, then on the game's figures and their files. A letter is a filled
// pixel, a dot an empty one.
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { test } from "node:test";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import { ARCHETYPE_FIGURES } from "../../dist/browser/sim/data/figures.js";
import { THINGS } from "../../dist/browser/sim/data/held-things.js";
import { ARCHETYPE_LAYERS } from "../../dist/browser/sim/data/worn-things.js";
import { MOVEMENTS, PLAYS } from "../../dist/browser/sim/data/movements.js";
import {
  figureLayers,
  lackedDrawings,
} from "../../dist/browser/view/scene-figure.js";
import {
  playedMovements,
  movementImage,
} from "../../dist/browser/view/scene-movement.js";
import {
  readyFigure,
  sceneFigure,
} from "../../dist/browser/view/scene-thing.js";
import { dressOf, readyFrame } from "../../dist/browser/view/worn-layers.js";
import { decodePng } from "./png-pixels.mjs";

const WIDTH = 14;
const HEIGHT = 14;

/** The pixels of the pictures made here, by the name of the file: a list of cells. */
const ART = {};

const picture = (file, ...cells) => {
  ART[file] = cells;
  const [{ length: height, 0: row }] = cells;
  return { file, width: row.length, height, frames: cells.length };
};

const at = (x, y) => ({ x, y });

const TORSO = picture(
  "torso",
  ["...", "...", "...", "..."],
  [".T.", "TTT", "TTT", "TTT"],
);
const TORSO_POINTS = {
  base: at(1, 3),
  neck: at(1, 0),
  nearShoulder: at(1, 1),
  farShoulder: at(1, 1),
  nearHip: at(0, 3),
  farHip: at(2, 3),
};

/** The drawings of an arm in one letter, the hand in another. */
const armOf = (file, arm, hand) => ({
  straight: {
    picture: picture(`${file}-straight`, [arm, arm, hand]),
    cell: 0,
    points: { pivot: at(0, 0), hand: at(0, 2) },
  },
  slanted: {
    picture: picture(`${file}-slanted`, [`${arm}..`, `.${arm}.`, `..${hand}`]),
    cell: 0,
    points: { pivot: at(0, 0), hand: at(2, 2) },
  },
});

/** The drawings of a leg, in cells with an empty column behind it and an empty row under it. */
const legOf = (file, leg) => ({
  straight: {
    picture: picture(`${file}-straight`, [
      `.${leg}.`,
      `.${leg}.`,
      `.${leg}.`,
      `.${leg}${leg}`,
      "...",
    ]),
    cell: 0,
    points: { pivot: at(1, 0) },
    box: { left: 1, top: 0, right: 2, bottom: 3 },
  },
  bent: {
    picture: picture(`${file}-bent`, [
      `.${leg}${leg}${leg}`,
      `...${leg}`,
      `...${leg}`,
      "....",
    ]),
    cell: 0,
    points: { pivot: at(1, 0) },
    box: { left: 1, top: 0, right: 3, bottom: 2 },
  },
});

/** A figure of six separate parts; its feet stand on row 12, with one row of the frame below. */
const PARTS = {
  drawnFacing: "right",
  frame: { width: WIDTH, height: HEIGHT },
  baseColumn: 6,
  sink: 1,
  torso: {
    upright: {
      picture: TORSO,
      cell: 1,
      points: TORSO_POINTS,
      box: { left: 0, top: 0, right: 2, bottom: 3 },
    },
  },
  parts: {
    farArm: armOf("far-arm", "B", "b"),
    farLeg: legOf("far-leg", "F"),
    nearLeg: legOf("near-leg", "N"),
    head: {
      level: {
        picture: picture("head", ["H.", "HH"]),
        cell: 0,
        points: { neck: at(0, 1) },
      },
    },
    nearArm: armOf("near-arm", "A", "a"),
  },
};

const bodyCell = (file, rows) => ({
  picture: picture(file, rows),
  cell: 0,
  points: {
    base: at(1, 3),
    neck: at(1, 1),
    nearShoulder: at(1, 2),
    farShoulder: at(1, 2),
    nearHip: at(0, 3),
    farHip: at(2, 3),
  },
  box: {
    left: 0,
    top: 0,
    right: rows[0].length - 1,
    bottom: rows.length - 1,
  },
});

const STANDING_BODY = bodyCell("body", ["SSS", "SSS", "SSS", "SSS", "S.S"]);

/** A figure of body cells, with only its arms drawn apart. */
const BODY = {
  ...PARTS,
  torso: { upright: STANDING_BODY },
  parts: { ...PARTS.parts, farLeg: null, nearLeg: null, head: null },
};

/** A thing held near its upper end, `g` its grip and `t` its far end. */
const CLUB = {
  picture: picture(
    "club",
    ["s...", "g...", "s...", "tt.."],
    ["s...", ".g..", "..s.", "...t"],
  ),
  straight: { cell: 0, grip: at(0, 1) },
  slanted: { cell: 1, grip: at(1, 1) },
};
const CLUBS = { club: CLUB };

const STANDING = {
  farArm: { drawing: "straight" },
  farLeg: { drawing: "straight" },
  nearLeg: { drawing: "straight" },
  torso: { drawing: "upright" },
  head: { drawing: "level" },
  nearArm: { drawing: "straight" },
};

const imageOf = (parts = {}, more = {}) => ({
  parts: { ...STANDING, ...parts },
  ...more,
});

/** Every pixel of a layer in the frame, mirrored and turned here by rows and columns of text. */
function pixelsOf({ picture: { file }, cell, x, y, turns, mirrored }) {
  let rows = ART[file][cell].map((row) => [...row]);
  if (mirrored) rows = rows.map((row) => row.toReversed());
  // Against the clock the last column comes to the top.
  for (let turn = 0; turn < turns; turn++)
    rows = rows[0].map((_, column) => rows.map((row) => row.at(-1 - column)));
  return rows.flatMap((row, down) =>
    row.flatMap((letter, right) =>
      letter === "." ? [] : [{ letter, x: x + right, y: y + down }],
    ),
  );
}

function drawn(layers) {
  const frame = Array.from({ length: HEIGHT }, () => Array(WIDTH).fill("."));
  for (const { letter, x, y } of layers.flatMap(pixelsOf)) frame[y][x] = letter;
  return frame.map((row) => row.join(""));
}

/** The whole frame, empty but for the rows given from `top` down. */
const frameWith = (top, rows) =>
  Array.from(
    { length: HEIGHT },
    (_, row) => rows[row - top] ?? ".".repeat(WIDTH),
  );

const layersOf = (figure, image, faces = "right", held = {}) =>
  figureLayers(figure, image, held, CLUBS, faces);

const KNEELING = imageOf({
  nearLeg: { drawing: "bent", turns: 3 },
  farLeg: { drawing: "bent" },
});
const LYING = imageOf({
  torso: { drawing: "upright", turns: 1 },
  head: { drawing: "level", turns: 1 },
  nearLeg: { drawing: "straight", turns: 1 },
  farLeg: { drawing: "straight", turns: 1 },
  nearArm: { drawing: "straight", turns: 1 },
  farArm: { drawing: "straight", turns: 1 },
});
const KICK = imageOf({ nearLeg: { drawing: "straight", turns: 1 } });

for (const [name, figure, image, expected] of [
  [
    "six parts standing",
    PARTS,
    imageOf(),
    frameWith(5, [
      "......H.......",
      "......HH......",
      ".....TAT......",
      ".....TAT......",
      ".....TaT......",
      ".....N.F......",
      ".....N.F......",
      ".....NNFF.....",
    ]),
  ],
  [
    "six parts kneeling",
    PARTS,
    KNEELING,
    frameWith(6, [
      "......H.......",
      "......HH......",
      ".....TAT......",
      ".....TAT......",
      ".....TaTFF....",
      ".....N...F....",
      "...NNN...F....",
    ]),
  ],
  [
    "six parts lying on the back",
    PARTS,
    LYING,
    frameWith(9, [
      ".........F....",
      "...HTTTFFF....",
      "..HHAAa..N....",
      "....TTTNNN....",
    ]),
  ],
  [
    "a body cell standing",
    BODY,
    imageOf(),
    frameWith(8, [
      ".....SSS......",
      ".....SSS......",
      ".....SAS......",
      ".....SAS......",
      ".....SaS......",
    ]),
  ],
  [
    "a body cell kneeling, with no cell of its own for it",
    BODY,
    KNEELING,
    frameWith(8, [
      ".....SSS......",
      ".....SSS......",
      ".....SAS......",
      ".....SAS......",
      ".....SaS......",
    ]),
  ],
  [
    "a body cell lying on the back",
    BODY,
    LYING,
    frameWith(10, ["...SSSSS......", "...SSAAa......", "...SSSSS......"]),
  ],
]) {
  test(`${name} has its lowest row on the line, and is mirrored whole facing left`, () => {
    assert.deepEqual(drawn(layersOf(figure, image)), expected);
    assert.deepEqual(
      drawn(layersOf(figure, image, "left")),
      expected.map((row) => [...row].toReversed().join("")),
    );
  });
}

/** The same figure with every cell drawn facing left. */
function drawnLeft(figure) {
  const turnedOver = ({ picture: source, points, box, ...cell }) => {
    const over = (x) => source.width - 1 - x;
    const file = `${source.file}-left`;
    ART[file] = ART[source.file].map((rows) =>
      rows.map((row) => [...row].toReversed().join("")),
    );
    return {
      ...cell,
      picture: { ...source, file },
      points: Object.fromEntries(
        Object.entries(points).map(([name, { x, y }]) => [
          name,
          at(over(x), y),
        ]),
      ),
      ...(box && {
        box: { ...box, left: over(box.right), right: over(box.left) },
      }),
    };
  };
  const all = (drawings) =>
    Object.fromEntries(
      Object.entries(drawings).map(([name, cell]) => [name, turnedOver(cell)]),
    );
  return {
    ...figure,
    drawnFacing: "left",
    torso: all(figure.torso),
    parts: Object.fromEntries(
      Object.entries(figure.parts).map(([part, drawings]) => [
        part,
        all(drawings),
      ]),
    ),
  };
}

test("a figure whose cells are drawn facing left looks and holds its thing as one drawn facing right", () => {
  const left = drawnLeft(PARTS);
  const things = { near: { drawing: "slanted", turns: 1 } };
  for (const { parts } of [imageOf(), KNEELING, LYING, KICK])
    for (const faces of ["right", "left"]) {
      const image = { parts, things, shift: { forward: 1, up: 0 } };
      const held = { near: "club" };
      assert.deepEqual(
        drawn(layersOf(left, image, faces, held)),
        drawn(layersOf(PARTS, image, faces, held)),
      );
    }
});

const only = (layer, wanted) => {
  const found = pixelsOf(layer).filter(({ letter }) => letter === wanted);
  assert.ok(found.length > 0, `${wanted} is in the layer`);
  return { x: found[0].x, y: found[0].y };
};

/** Where the far end of the thing lies from its grip, on a figure facing right, by quarter turns. */
const ENDS = {
  straight: [at(0, 2), at(2, 0), at(0, -2), at(-2, 0)],
  slanted: [at(2, 2), at(2, -2), at(-2, -2), at(-2, 2)],
};

for (const [drawing, ends] of Object.entries(ENDS))
  for (const [turns, end] of ends.entries())
    test(`a ${drawing} thing turned ${turns} times has its grip on the hand of either arm`, () => {
      // decision: D-711 "A held thing is a picture of its own, held by its grip at the hand."
      for (const faces of ["right", "left"])
        for (const [hand, arm, file, letter] of [
          ["near", "nearArm", "near-arm", "a"],
          ["far", "farArm", "far-arm", "b"],
        ])
          for (const pose of [
            { drawing: "straight" },
            { drawing: "slanted", turns: 1 },
            { drawing: "slanted", turns: 3 },
          ]) {
            const layers = layersOf(
              PARTS,
              imageOf(
                { [arm]: pose },
                { things: { [hand]: { drawing, turns } } },
              ),
              faces,
              { [hand]: "club" },
            );
            const order = layers.map(({ picture: { file: name } }) => name);
            const thingAt = order.indexOf("club");
            assert.equal(order[thingAt + 1], `${file}-${pose.drawing}`);
            const grip = only(layers[thingAt], "g");
            assert.deepEqual(grip, only(layers[thingAt + 1], letter));
            const far = pixelsOf(layers[thingAt]).filter(
              (pixel) =>
                pixel.letter === "t" &&
                pixel.x === grip.x + (faces === "right" ? end.x : -end.x) &&
                pixel.y === grip.y + end.y,
            );
            assert.equal(far.length, 1, "the far end points as the turns say");
          }
    });

test("a hand has a thing only where the image poses it and the play gives it", () => {
  const files = (image, held) =>
    layersOf(PARTS, image, "right", held).map(({ picture: { file } }) => file);
  const posed = imageOf({}, { things: { near: { drawing: "straight" } } });
  assert.ok(files(posed, { near: "club" }).includes("club"));
  assert.ok(!files(imageOf(), { near: "club" }).includes("club"));
  assert.ok(!files(posed, {}).includes("club"));
});

test("the parts lie from back to front in the usual order, or in the image's own", () => {
  const files = (image) =>
    layersOf(PARTS, image, "right", { near: "club" }).map(
      ({ picture: { file } }) => file,
    );
  const things = { near: { drawing: "straight" } };
  assert.deepEqual(files(imageOf({}, { things })), [
    "far-arm-straight",
    "far-leg-straight",
    "near-leg-straight",
    "torso",
    "head",
    "club",
    "near-arm-straight",
  ]);
  const order = ["nearArm", "head", "torso", "nearLeg", "farLeg", "farArm"];
  assert.deepEqual(files(imageOf({}, { things, order })), [
    "club",
    "near-arm-straight",
    "head",
    "torso",
    "near-leg-straight",
    "far-leg-straight",
    "far-arm-straight",
  ]);
});

test("the shift moves the figure off the line the way it faces, and up", () => {
  const shift = { forward: 2, up: 3 };
  for (const [faces, aside, torsoAt] of [
    ["right", 2, at(5, 6)],
    ["left", -2, at(6, 6)],
  ]) {
    const placed = (image) =>
      layersOf(PARTS, image, faces).map(({ x, y }) => ({ x, y }));
    assert.deepEqual(placed(imageOf())[3], torsoAt);
    assert.deepEqual(
      placed(imageOf({}, { shift })),
      placed(imageOf()).map(({ x, y }) => ({ x: x + aside, y: y - 3 })),
    );
  }
});

const movementOf = (...images) => ({
  kind: "described",
  images,
  beatMs: 100,
  repeats: false,
  still: 0,
  holds: {},
});
const lacked = (figure, held, ...images) =>
  lackedDrawings(figure, movementOf(...images), held, CLUBS);

test("each drawing a figure lacks is named once, and a part it does not draw apart never", () => {
  // decision: D-711 "A figure that lacks a drawing the movement needs looks as it does with no movement, never half drawn."
  const stooped = imageOf({
    torso: { drawing: "stooped" },
    head: { drawing: "bowed" },
    nearArm: { drawing: "bent" },
  });
  assert.deepEqual(lacked(PARTS, {}, imageOf(), stooped, stooped), [
    { part: "torso", drawing: "stooped" },
    { part: "head", drawing: "bowed" },
    { part: "nearArm", drawing: "bent" },
  ]);
  assert.deepEqual(lacked(BODY, {}, stooped), [
    { part: "torso", drawing: "stooped" },
    { part: "nearArm", drawing: "bent" },
  ]);
  assert.deepEqual(lacked(PARTS, {}, imageOf(), KNEELING), []);
  assert.equal(layersOf(PARTS, stooped), null);
});

test("a thing with no row is lacking only in the hand of an arm drawn apart", () => {
  const image = imageOf({}, { things: { near: { drawing: "straight" } } });
  assert.deepEqual(lacked(PARTS, { near: "club" }, image), []);
  assert.deepEqual(lacked(PARTS, { near: "spear" }, image), [
    { thing: "spear" },
  ]);
  assert.equal(layersOf(PARTS, image, "right", { near: "spear" }), null);
  const armless = { ...BODY, parts: { ...BODY.parts, nearArm: null } };
  assert.deepEqual(lacked(armless, { near: "spear" }, image), []);
  assert.deepEqual(
    layersOf(armless, image, "right", { near: "spear" }).map(
      ({ picture: { file } }) => file,
    ),
    ["far-arm-straight", "body"],
  );
});

/** A layer of a dress made here, its picture of the parts named by the layer alone. */
const dressed = (entry, name, ...parts) => ({
  entry,
  pictures: { parts: { file: name, width: 3, height: 5, frames: 2 } },
  parts,
  depths: [],
});

const DRESS_LAYERS = [
  dressed("secondHand", "shield", "farArm"),
  dressed(
    "body",
    "bare",
    "farArm",
    "farLeg",
    "nearLeg",
    "torso",
    "head",
    "nearArm",
  ),
  dressed("legs", "leggings", "farLeg", "nearLeg"),
  dressed("torso", "tunic", "farArm", "torso", "nearArm"),
  dressed("head", "cap", "head"),
  dressed("back", "carrier", "torso"),
];
const DRESS = { layers: DRESS_LAYERS, weapon: null };

const placeAndCell = ({ cell, x, y, turns, mirrored }) => ({
  cell,
  x,
  y,
  turns,
  mirrored,
});

test("each part wears the layers that cover it where the body's drawing lies, the held thing between the shield and the arm", () => {
  const things = {
    near: { drawing: "straight" },
    far: { drawing: "straight" },
  };
  const image = imageOf(KNEELING.parts, { things });
  const held = { near: "club", far: "club" };
  for (const faces of ["right", "left"]) {
    const [farClub, farArm, farLeg, nearLeg, torso, head, nearClub, nearArm] =
      layersOf(PARTS, image, faces, held);
    const worn = figureLayers(PARTS, image, held, CLUBS, faces, DRESS);
    assert.deepEqual(
      worn.map(({ picture: { file } }) => file),
      [
        ...["shield", "club", "bare", "tunic"],
        ...["bare", "leggings"],
        ...["bare", "leggings"],
        ...["bare", "tunic", "carrier"],
        ...["bare", "cap"],
        ...["club", "bare", "tunic"],
      ],
    );
    assert.deepEqual(
      worn.map(placeAndCell),
      [
        ...[farArm, farClub, farArm, farArm],
        ...[farLeg, farLeg],
        ...[nearLeg, nearLeg],
        ...[torso, torso, torso],
        ...[head, head],
        ...[nearClub, nearArm, nearArm],
      ].map(placeAndCell),
    );
  }
});

test("the weapon of the dress lies in the near hand, off its point by the image's shift, only where the image says how", () => {
  // decision: D-540 "A weapon is in the hand that strikes in every movement that leaves that hand free, as the game's data say of each movement, and is not seen while that hand gathers, works or holds another thing."
  const weapon = { id: "club", thing: CLUBS.club, hands: [] };
  const armed = { layers: DRESS_LAYERS, weapon };
  const clubOf = (image, held, dress, faces = "right") =>
    figureLayers(PARTS, image, held, CLUBS, faces, dress).filter(
      ({ picture }) => picture === CLUBS.club.picture,
    );
  const pose = { drawing: "straight" };
  const [held] = clubOf(
    imageOf(KNEELING.parts, { things: { near: pose } }),
    { near: "club" },
    DRESS,
  );
  const free = imageOf(KNEELING.parts, { weapon: pose });
  assert.deepEqual(clubOf(free, {}, armed), [held]);
  assert.deepEqual(clubOf(free, {}, DRESS), []);
  assert.deepEqual(clubOf(imageOf(KNEELING.parts), {}, armed), []);
  const shifted = imageOf(KNEELING.parts, {
    weapon: { ...pose, shift: { forward: 2, up: 3 } },
  });
  const [moved] = clubOf(shifted, {}, armed);
  assert.deepEqual([moved.x, moved.y], [held.x + 2, held.y - 3]);
  const [heldLeft] = clubOf(free, {}, armed, "left");
  const [movedLeft] = clubOf(shifted, {}, armed, "left");
  assert.deepEqual(
    [movedLeft.x, movedLeft.y],
    [heldLeft.x - 2, heldLeft.y - 3],
  );
});

test("a ready frame makes a figure of every layer of the dress, mirrored whole when it faces left", () => {
  const { craftsman } = ARCHETYPE_FIGURES;
  const dress = dressOf("craftsman", null);
  for (const [faces, mirrored] of [
    ["right", false],
    ["left", true],
  ]) {
    const place = { x: 10, y: 136, faces };
    const figure = readyFigure(craftsman, dress, 3, place);
    assert.ok(figure?.layers.length > 0);
    assert.deepEqual(figure, {
      ...place,
      width: 64,
      height: 64,
      sink: 0,
      grey: false,
      layers: readyFrame(dress, 3, mirrored),
    });
  }
});

test("a figure of a described movement is in colour and wears the dress it is given", () => {
  const image = imageOf();
  const place = { x: 10, y: 136, faces: "right" };
  const worn = sceneFigure(PARTS, image, {}, CLUBS, place, DRESS);
  assert.equal(worn.grey, false);
  assert.ok(worn.layers.some(({ picture: { file } }) => file === "cap"));
});

const spriteFiles = readdirSync(
  new URL("../../assets/sprites/", import.meta.url),
);

/** Whether a pixel of a cell is filled, read from the picture's file. */
function filledIn({ file, width, height, frames }, cell) {
  assert.ok(spriteFiles.includes(file), `${file} is in assets/sprites/`);
  const png = decodePng(file);
  assert.deepEqual([png.width, png.height], [width * frames, height], file);
  assert.ok(Number.isInteger(cell) && cell >= 0 && cell < frames, file);
  return (x, y) =>
    x >= 0 && x < width && png.pixels[y]?.[cell * width + x]?.[3] > 0;
}

function boundsOf({ width, height }, filled) {
  const columns = [...Array(width).keys()];
  const rows = [...Array(height).keys()];
  const usedColumns = columns.filter((x) => rows.some((y) => filled(x, y)));
  const usedRows = rows.filter((y) => columns.some((x) => filled(x, y)));
  return {
    left: usedColumns[0],
    top: usedRows[0],
    right: usedColumns.at(-1),
    bottom: usedRows.at(-1),
  };
}

/** The cells of a file of the game as text, a filled pixel as `#`. */
function textOf(source) {
  const { file, width, height, frames } = source;
  ART[file] ??= Array.from({ length: frames }, (_, cell) => {
    const filled = filledIn(source, cell);
    return Array.from({ length: height }, (_, y) =>
      Array.from({ length: width }, (_, x) => (filled(x, y) ? "#" : ".")).join(
        "",
      ),
    );
  });
}

/** Where one pixel of a layer's cell lies in the frame. */
function placeOf(layer, pixel) {
  const { width, height } = layer.picture;
  ART.mark = [
    Array.from({ length: height }, (_, y) =>
      Array.from({ length: width }, (_, x) =>
        x === pixel.x && y === pixel.y ? "m" : ".",
      ).join(""),
    ),
  ];
  return only({ ...layer, picture: { file: "mark" }, cell: 0 }, "m");
}

test("one description moves the mage, the craftsman and the figure of six parts, a thing in each hand and the feet on the line", () => {
  // decision: D-711 "A held thing is a picture of its own, held by its grip at the hand."
  // decision: D-710 "A character's movement is described in the game's data apart from any drawing, so one description moves every character"
  const posed = (near, far, legs = {}) =>
    imageOf(
      { nearArm: near, farArm: far, ...legs },
      {
        things: {
          near: { drawing: "slanted", turns: 1 },
          far: { drawing: "straight" },
        },
      },
    );
  const movement = movementOf(
    posed({ drawing: "straight" }, { drawing: "slanted" }),
    posed({ drawing: "slanted", turns: 1 }, { drawing: "straight", turns: 3 }),
    posed({ drawing: "straight", turns: 2 }, { drawing: "slanted" }, KNEELING),
  );
  const held = { near: "club", far: "club" };
  const { elementalMage, craftsman } = ARCHETYPE_FIGURES;
  // The row of the frame the lowest pixel stands in, written out: the last row of the 64 of the
  // sheets of the mage and the craftsman, and row 12 of the 14 of the figure made here.
  for (const [name, figure, feetRow] of [
    ["elementalMage", elementalMage, 63],
    ["craftsman", craftsman, 63],
    ["PARTS", PARTS, 12],
  ]) {
    assert.ok(figure, name);
    assert.deepEqual(lackedDrawings(figure, movement, held, CLUBS), [], name);
    const nearHands = [];
    for (const ms of [0, 100, 200]) {
      const image = movementImage(movement, ms);
      const hands = {};
      for (const faces of ["right", "left"]) {
        const layers = layersOf(figure, image, faces, held);
        for (const { picture: source } of layers)
          if (!(source.file in ART)) textOf(source);
        const clubs = layers.flatMap(({ picture: { file } }, place) =>
          file === "club" ? [place] : [],
        );
        assert.equal(clubs.length, 2, name);
        // From back to front the far hand comes first.
        hands[faces] = ["farArm", "nearArm"].map((arm, place) => {
          const { hand } = figure.parts[arm][image.parts[arm].drawing].points;
          const on = placeOf(layers[clubs[place] + 1], hand);
          assert.deepEqual(only(layers[clubs[place]], "g"), on, name);
          return on;
        });
        const standing = layers.filter(
          (_, place) => !clubs.includes(place) && !clubs.includes(place - 1),
        );
        const lowest = Math.max(
          ...standing.flatMap(pixelsOf).map(({ y }) => y),
        );
        assert.equal(lowest, feetRow, name);
      }
      assert.deepEqual(
        hands.left,
        hands.right.map(({ x, y }) => at(figure.frame.width - 1 - x, y)),
        name,
      );
      nearHands.push(hands.right[1]);
    }
    const [down, ahead, up] = nearHands;
    assert.ok(ahead.x > down.x && ahead.y < down.y, `${name} raises the hand`);
    assert.ok(up.x < ahead.x && up.y < down.y, `${name} lifts it overhead`);
  }
});

test("no play of the game's data lacks a drawing at any archetype", () => {
  const played = playedMovements(MOVEMENTS, PLAYS);
  for (const archetype of Object.keys(ARCHETYPES)) {
    const figure = ARCHETYPE_FIGURES[archetype];
    assert.ok(figure, `${archetype} has a figure`);
    for (const { id, movement, held } of played)
      assert.deepEqual(
        lackedDrawings(figure, movement, held, THINGS),
        [],
        `${archetype} ${id}`,
      );
  }
});

for (const [name, figure] of Object.entries(ARCHETYPE_FIGURES))
  test(`every cell of the figure ${name} is in its file, its points on filled pixels and its box around them`, () => {
    const cells = [
      ...Object.values(figure.torso),
      ...Object.values(figure.parts).flatMap((drawings) =>
        Object.values(drawings ?? {}),
      ),
    ];
    assert.ok(cells.length > 0);
    // The cells name the body's parts; the points and boxes are those of the body in its starting
    // clothes, whose parts pictures hold the same cells.
    const { start } = ARCHETYPE_LAYERS[name];
    for (const { picture: source, cell, points, box } of cells) {
      const layers = [source, ...Object.values(start).map((l) => l.parts)].map(
        (layer) => filledIn(layer, cell),
      );
      const filled = (x, y) => layers.some((holds) => holds(x, y));
      for (const [point, { x, y }] of Object.entries(points))
        assert.ok(filled(x, y), `${source.file} ${cell} ${point}`);
      if (box !== undefined)
        assert.deepEqual(box, boundsOf(source, filled), source.file);
    }
  });
