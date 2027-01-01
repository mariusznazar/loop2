// The list of what the drawings page shows: a pure function of the game's data and the variants found
// (D-600). Every place and crop is written out here in the scene's pixels: the frame is 336 × 152, the
// ground line 136, the middle of the waiting mage's frame column 176, and a crop 160 × 104 that ends
// on the lower edge of the frame and grows where a drawing with 8 pixels around it does not fit.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  picturesOfScene,
  SCENE_PICTURES,
} from "../../dist/browser/view/scene-pictures.js";
import { DRAWINGS_MODULES } from "./drawings-modules.mjs";

const { drawingsList, GAME_DRAWINGS } = await import(
  new URL("drawings/drawings-list.js", DRAWINGS_MODULES)
);
const { outfitsOf } = await import(
  new URL("drawings/outfit-choices.js", DRAWINGS_MODULES)
);

const MAGE = "elementalMage";

const sheet = (file, width = 64, height = 64, frames = 1) => ({
  file,
  width,
  height,
  frames,
});

/** A file of a variant, at the address the build serves it at. */
const file = (kind, identifier, label, part, width = 64, height = 64) => ({
  part,
  address: `sprite-variants/${kind}/${identifier}/${label}/${part}.png`,
  width,
  height,
  frames: 1,
});

/** A variant with these parts, all of one size. */
const variant = (kind, identifier, label, parts, width, height, sink) => ({
  kind,
  identifier,
  label,
  sink,
  files: parts.map((part) =>
    file(kind, identifier, label, part, width, height),
  ),
});

const MOTIONS = ["idle", "run", "death"];

/** A made-up kind of place with one picture, and a layout of it with that picture at these columns. */
const REED = sheet("bog-reed.png", 8, 16);
const bog = () => ({
  name: "Bagno",
  pictures: { reed: REED },
  ground: sheet("bog-ground.png", 32, 32),
  still: "bog-scene.png",
  mayLeave: {},
});
const bogLayout = (columns) => ({
  kind: "bog",
  strips: [],
  marks: [],
  things: columns.map((x) => ({ picture: REED, x, y: 100, mirrored: false })),
  walls: [],
  groundEnd: null,
  plaques: { left: { x: 1, y: 1 }, right: { x: 2, y: 1 } },
});

const groupOf = (list, kind, identifier) => {
  const group = list.find(
    (each) => each.kind === kind && each.identifier === identifier,
  );
  assert.ok(group, `no group ${kind}/${identifier}`);
  return group;
};

const rowOf = (group, key) => {
  const row = group.rows.find((each) => each.key === key);
  assert.ok(row, `no row ${key} of ${group.identifier}`);
  return row;
};

test("an invented character, thing and background in the data are on the list", () => {
  // decision: D-600 "The page shows everything the game's data give the scene to draw"
  const list = drawingsList(
    {
      ...GAME_DRAWINGS,
      characters: {
        ...GAME_DRAWINGS.characters,
        baker: { idle: sheet("baker-idle.png") },
      },
      props: {
        ...GAME_DRAWINGS.props,
        anvil: {
          picture: sheet("anvil.png", 20, 10),
          place: { x: 100, y: 130 },
        },
      },
      kinds: { ...GAME_DRAWINGS.kinds, bog: bog() },
      layouts: { ...GAME_DRAWINGS.layouts, bog1: bogLayout([]) },
      maps: {
        ...GAME_DRAWINGS.maps,
        mire: { name: "Trzęsawisko", kind: "bog", layout: "bog1" },
      },
    },
    [],
  );
  const background = groupOf(list, "landscapes", "bog");
  assert.equal(background.label, "Bagno");
  assert.deepEqual(background.rows[0].cells[0].loads, [
    { href: "/sprites/bog-ground.png", address: "/sprites/bog-ground.png" },
  ]);
  const baker = groupOf(list, "characters", "baker");
  assert.equal(baker.label, "baker");
  assert.equal(
    baker.rows[0].cells[0].drawing.picture.href,
    "/sprites/baker-idle.png",
  );
  const anvil = groupOf(list, "things", "anvil");
  assert.equal(anvil.label, "anvil");
  assert.deepEqual(anvil.rows[0].cells[0].loads, [
    { href: "/sprites/anvil.png", address: "/sprites/anvil.png" },
  ]);
});

const picture = (name) => sheet(name, 48, 40, 3);
const effect = (name) => ({
  picture: picture(name),
  anchor: { x: 24, y: 20 },
  images: [{ cell: 2, place: { way: 0, up: 0 }, beats: 2 }],
  beatMs: 50,
  repeats: false,
  still: 0,
});

/** The game's data with an animal, its movement, a spell, a sign and a weapon that no data hold. */
const invented = () => ({
  ...GAME_DRAWINGS,
  creatures: {
    ...GAME_DRAWINGS.creatures,
    newt: { idle: sheet("newt-idle.png", 64, 32) },
  },
  poses: { ...GAME_DRAWINGS.poses, newt: sheet("newt-poses.png", 64, 32, 2) },
  creatureMovements: {
    ...GAME_DRAWINGS.creatureMovements,
    newt: {
      wriggle: {
        images: [
          { sheet: "poses", frame: 1, shift: { forward: 3, up: 2 } },
          { sheet: "idle", frame: 0, beats: 2 },
        ],
        beatMs: 90,
        repeats: true,
        still: 1,
      },
    },
  },
  spells: {
    ...GAME_DRAWINGS.spells,
    hex: {
      castFrom: { forward: 0, up: 0 },
      steady: effect("hex-steady.png"),
      flash: { ...effect("hex-flash.png"), startsAtMs: 100 },
    },
  },
  signs: { ...GAME_DRAWINGS.signs, dazed: effect("daze.png") },
  things: {
    ...GAME_DRAWINGS.things,
    rake: {
      picture: sheet("rake.png", 20, 20, 2),
      straight: { cell: 0, grip: { x: 1, y: 1 } },
      slanted: { cell: 1, grip: { x: 1, y: 1 } },
    },
  },
  actions: {
    ...GAME_DRAWINGS.actions,
    hex: { label: "Klątwa", combat: { leaves: { kind: "dazed" } } },
  },
  names: {
    ...GAME_DRAWINGS.names,
    items: {
      ...GAME_DRAWINGS.names.items,
      rake: { name: "grabie", weapon: {} },
    },
  },
});

test("an invented movement of an invented animal is a row that moves on its own frames", () => {
  // decision: D-600 "The page shows everything the game's data give the scene to draw"
  const newt = groupOf(drawingsList(invented(), []), "creatures", "newt");
  assert.deepEqual(
    newt.rows.map((row) => row.label),
    ["postój", "wriggle"],
  );
  const [cell] = newt.rows[1].cells;
  const { images, beatMs, still } = cell.drawing.clip;
  assert.deepEqual([beatMs, still], [90, 1]);
  // Facing left, 3 pixels forward and 2 up from the middle of column 176 on the ground line.
  assert.deepEqual(
    images.map(({ sprites: [s], beats }) => [
      s.picture.href,
      s.frame,
      s.x,
      s.y,
      beats,
    ]),
    [
      ["/sprites/newt-poses.png", 1, 141, 134, undefined],
      ["/sprites/newt-idle.png", 0, 144, 136, 2],
    ],
  );
  assert.deepEqual(cell.loads.map(({ href }) => href).sort(), [
    "/sprites/newt-idle.png",
    "/sprites/newt-poses.png",
  ]);
});

test("a variant of an animal with no sheet of poses is a gap in a movement's row", () => {
  const list = drawingsList(invented(), [
    variant("creatures", "newt", "a", ["idle"], 64, 32),
  ]);
  const newt = groupOf(list, "creatures", "newt");
  const [, gap] = rowOf(newt, "does-wriggle").cells;
  assert.deepEqual(gap, { label: "a", missing: ["poses.png"] });
});

test("an invented spell, sign and weapon are rows, the weapon in both its drawings", () => {
  const list = drawingsList(invented(), []);
  const spells = groupOf(list, "things", "spells").rows.slice(-2);
  assert.deepEqual(
    spells.map((row) => [row.label, row.cells[0].loads[0].href]),
    [
      ["Klątwa · spokojny", "/sprites/hex-steady.png"],
      ["Klątwa · błysk", "/sprites/hex-flash.png"],
    ],
  );
  const signs = groupOf(list, "things", "signs");
  assert.equal(signs.rows.at(-1).label, "Klątwa");
  const rake = groupOf(list, "things", "weapons").rows.at(-1);
  assert.equal(rake.label, "grabie");
  const [{ sprites }] = rake.cells[0].drawing.clip.images;
  assert.deepEqual(
    sprites.map((s) => [s.picture.href, s.frame]),
    [
      ["/sprites/rake.png", 0],
      ["/sprites/rake.png", 1],
    ],
  );
});

// Catches a variant of a held picture that is read and shown nowhere, or in a row of another picture.
test("a variant of a held picture stands beside the game's drawing in each row that draws it", () => {
  const held = (identifier, label, width, height, frames) => ({
    kind: "things",
    identifier,
    label,
    files: [
      {
        ...file("things", identifier, label, "picture", width, height),
        frames,
      },
    ],
  });
  const list = drawingsList(GAME_DRAWINGS, [
    held("held-pickaxe", "B", 20, 20, 2),
    held("held-weapons", "w", 20, 20, 10),
    held("held-hammer", "h", 15, 15, 2),
    { kind: "things", identifier: "held-pickaxe", label: "C", files: [] },
  ]);
  const group = groupOf(list, "things", "weapons");
  const drawn = (key) =>
    rowOf(group, key).cells.map((cell) => [
      cell.label,
      cell.drawing?.clip.images[0].sprites.map((s) => [
        s.picture.href,
        s.frame,
      ]) ?? cell.missing,
    ]);
  const at = (identifier, label) =>
    `sprite-variants/things/${identifier}/${label}/picture.png`;
  assert.deepEqual(drawn("pickaxe"), [
    [
      "obecny",
      [
        ["/sprites/held-pickaxe.png", 0],
        ["/sprites/held-pickaxe.png", 1],
      ],
    ],
    [
      "B",
      [
        [at("held-pickaxe", "B"), 0],
        [at("held-pickaxe", "B"), 1],
      ],
    ],
    ["C", ["picture.png"]],
  ]);
  // The club takes the third and the fourth cell of the sheet the weapons share.
  assert.deepEqual(drawn("club")[1], [
    "w",
    [
      [at("held-weapons", "w"), 2],
      [at("held-weapons", "w"), 3],
    ],
  ]);
  // A thing of no hand that strikes has a row only where its picture has a variant.
  assert.deepEqual(
    drawn("hammer").map(([label]) => label),
    ["obecny", "h"],
  );
  assert.equal(rowOf(group, "hammer").label, "młotek");
});

// Catches a held thing that is no item and has no name of the page, so that its row shows the key.
test("every held thing with a variant has a row named by other than its key", () => {
  const variants = Object.values(GAME_DRAWINGS.things).map(({ picture }) => ({
    kind: "things",
    identifier: picture.file.replace(/\.png$/, ""),
    label: "v",
    files: [],
  }));
  const { rows } = groupOf(
    drawingsList(GAME_DRAWINGS, variants),
    "things",
    "weapons",
  );
  assert.equal(rows.length, Object.keys(GAME_DRAWINGS.things).length);
  assert.deepEqual(
    rows.filter((row) => row.label === row.key).map((row) => row.key),
    [],
  );
});

test("the page shows a row for each weapon and each picture of a spell and a sign of the game", () => {
  const list = drawingsList(GAME_DRAWINGS, []);
  const labels = (id) =>
    groupOf(list, "things", id).rows.map((row) => row.label);
  assert.deepEqual(labels("weapons"), [
    "patyk",
    "tłuk",
    "kamienny nóż",
    "włócznia",
    "nóż z kła",
    "miecz",
    "kilof",
    "żelazny kilof",
  ]);
  assert.equal(labels("spells").length, 10);
  assert.deepEqual(labels("spells").slice(0, 2), [
    "Iskra · spokojny",
    "Iskra · błysk",
  ]);
  // One sign for the lost turns, whichever spell took them, then those of the blows and the defences.
  assert.deepEqual(labels("signs"), [
    "Zawierucha, Szron",
    "Żar",
    "zwykły cios",
    "mocny cios",
    "unik",
    "kontratak",
  ]);
});

test("the names of the present data label the groups and their motions", () => {
  const list = drawingsList(GAME_DRAWINGS, []);
  const mage = groupOf(list, "characters", MAGE);
  assert.equal(mage.label, "Mag żywiołów");
  assert.deepEqual(
    mage.rows.map((row) => row.label),
    [
      "postój",
      "bieg",
      "śmierć",
      "Zbierz · patyk, Obchód · patyk",
      "Zbierz · jagoda, Obchód · jagoda",
      "Zbierz · mech, Obchód · mech",
      "Zbierz · włókno, Obchód · włókno",
      // The ore shares the stone's movement, so one row carries both.
      "Zbierz · kamień, Zbierz · ruda, Obchód · kamień, Obchód · ruda",
      "Zbierz · grzyb, Obchód · grzyb",
      "Zbierz · zioło, Obchód · zioło",
      "Eksploruj",
      "Wędruj",
      "Wyrzuć",
      "Wytwórz — ognisko",
      "Zapal — ognisko",
      "Skrzesaj — ognisko, Rozpal — piec",
      "Rozpal latarenką — ognisko",
      "Zasil, Dołóż do pieca, Rozdmuchaj — piec",
      "Zapal",
      "Skrzesaj",
      "Zjedz",
      "Nakarm",
      "Opatrz",
      "Opatrz · okład z ziół",
      "Załóż",
      "Wytwórz, Przekuj",
      "Napraw",
      "Naostrz",
      "Naostrz · kilof",
      "Naostrz · żelazny kilof",
      "Odłup, Rozłup",
      "Załataj",
      "Otul, Zaklnij płomykiem, Zaklnij żarem, Zaklnij szronem, Zaklnij ciepłem",
      "Wyczuj",
      "Odnów",
      "Uderz",
      "Uderz · patyk",
      "Uderz · tłuk",
      "Uderz · kamienny nóż",
      "Uderz · włócznia",
      "Uderz · nóż z kła",
      "Uderz · miecz",
      "Kopnij",
      "Odskocz",
      "Iskra",
      "Podmuch",
      "Zawierucha",
      "Żar",
      "Szron",
      "Ucisk",
      "Ucisk · opatrunek",
      "Ucisk · okład z ziół",
      "Przyjęty cios",
      "Zatrzymany cios",
      "Gotowość",
      "Rozbierz — ognisko",
      "Przywołaj",
      "Wielka odnowa",
      "Rzuć",
      "Rzuć · tłuk",
      "Rzuć · kamienny nóż",
      "Rzuć · włócznia",
      "Rzuć · nóż z kła",
      "Rzuć · miecz",
      "Ugotuj, Ugotuj w garnku",
      "Opraw",
    ],
  );
  const wolf = groupOf(list, "creatures", "wolf");
  assert.equal(wolf.label, "wilk");
  assert.equal(rowOf(wolf, "bite").label, "gryzienie");
  assert.deepEqual(
    wolf.rows.slice(4).map((row) => row.label),
    [
      "ukąszenie",
      "upadek",
      "nadbiega",
      "ucieka",
      "odrzucenie",
      "zatrzymane ukąszenie",
      "unik",
      "trafienie",
      "stracona tura",
      "groźba",
      "utrata równowagi",
    ],
  );
  assert.equal(groupOf(list, "things", "stick").label, "patyk");
  assert.equal(groupOf(list, "things", "dust").label, "pył");
  const forest = groupOf(list, "landscapes", "forest");
  assert.equal(forest.label, "Las");
  const backgrounds = (kind) =>
    groupOf(list, "landscapes", kind).rows[0].cells.map((cell) => cell.label);
  assert.deepEqual(backgrounds("forest"), [
    "Las",
    "Las — rozstaje",
    "Las — polana",
    "Las — polana II",
    "Las — młodnik",
  ]);
  assert.deepEqual(backgrounds("slope"), [
    "Zbocze",
    "Zbocze II",
    "Zbocze III",
    "Zbocze — chata",
    "Zbocze — rumowisko",
    "Zbocze — rumowisko II",
    "Zbocze — żleb",
    "Zbocze — żleb II",
    "Zbocze — hala",
    "Zbocze — stary piec",
    "Zbocze — długi stok",
    "Zbocze — kuźnia pod granią",
    "Zbocze — zamieć",
  ]);
  assert.deepEqual(backgrounds("ridge"), [
    "Zbocze — grań",
    "Zbocze — grań II",
    "Zbocze — grań III",
    "Zbocze — przełęcz",
    "Zbocze — przełęcz II",
  ]);
  assert.deepEqual(backgrounds("packGround"), [
    "Las — wataha",
    "Las — wilczy trop",
    "Las — wilczy trop II",
    "Las — wataha II",
    "Las — wataha III",
    "Las — naganka",
  ]);
  assert.deepEqual(backgrounds("lair"), [
    "Las — matecznik",
    "Las — wykrot",
    "Las — trzy niedźwiedzie",
  ]);
  const fire = groupOf(list, "things", "campfire");
  assert.equal(fire.label, "ognisko");
  assert.deepEqual(
    fire.rows.map((row) => row.label),
    ["pełny płomień", "mały płomień", "ognisko wygasłe"],
  );
});

test("a motion the page has no word for stands under its identifier", () => {
  const list = drawingsList(
    {
      ...GAME_DRAWINGS,
      characters: { baker: { knead: sheet("baker-knead.png") } },
    },
    [],
  );
  assert.equal(groupOf(list, "characters", "baker").rows[0].label, "knead");
});

test("two variants of a character stand in one row with the present drawing first", () => {
  const list = drawingsList(GAME_DRAWINGS, [
    variant("characters", MAGE, "b-10", MOTIONS),
    variant("characters", MAGE, "b-2", MOTIONS),
  ]);
  const { cells } = rowOf(groupOf(list, "characters", MAGE), "run");
  assert.deepEqual(
    cells.map((cell) => cell.label),
    ["obecny", "b-2", "b-10"],
  );
  assert.equal(cells[0].drawing.kind, "ready");
  assert.deepEqual(cells[0].drawing.columns, { first: 4, frames: 6 });
  assert.equal(
    cells[1].drawing.picture.href,
    `sprite-variants/characters/${MAGE}/b-2/run.png`,
  );
});

test("a motion a variant lacks is a gap that names the file, never the present drawing", () => {
  const list = drawingsList(GAME_DRAWINGS, [
    variant("characters", MAGE, "a", ["idle", "death"]),
  ]);
  const mage = groupOf(list, "characters", MAGE);
  assert.deepEqual(rowOf(mage, "run").cells[1], {
    label: "a",
    missing: ["run.png"],
  });
  assert.ok(rowOf(mage, "idle").cells[1].drawing);
});

test("a missing flame is a gap, and without the full flame the extinguished fire is one too", () => {
  const list = drawingsList(GAME_DRAWINGS, [
    variant("things", "campfire", "no-low", ["full"], 32, 32),
    variant("things", "campfire", "no-full", ["low"], 32, 32),
  ]);
  const fire = groupOf(list, "things", "campfire");
  const [full, low, out] = fire.rows;
  // The order of the labels: "no-full", then "no-low".
  assert.deepEqual(full.cells[1], { label: "no-full", missing: ["full.png"] });
  assert.deepEqual(out.cells[1], { label: "no-full", missing: ["full.png"] });
  assert.deepEqual(low.cells[2], { label: "no-low", missing: ["low.png"] });
  const gone = out.cells[2].drawing;
  assert.equal(gone.grey, true);
  assert.equal(gone.still, true);
  assert.equal(
    gone.picture.href,
    "sprite-variants/things/campfire/no-low/full.png",
  );
});

// Catches a row that shows one layout for the whole kind, another order of the maps, or a variant in
// the layout of another map than the first.
test("the backgrounds of a kind have a cell for each of its maps in the order of the data, and the variants after them in the first one's layout", () => {
  const list = drawingsList(
    {
      ...GAME_DRAWINGS,
      kinds: { bog: bog() },
      layouts: { bog1: bogLayout([10]), bog2: bogLayout([20, 30]) },
      maps: {
        far: { name: "Daleko", kind: "bog", layout: "bog2" },
        other: { name: "Gdzie indziej", kind: "fen", layout: "bog1" },
        near: { name: "Blisko", kind: "bog", layout: "bog1" },
        undrawn: { name: "Nigdzie", kind: "bog", layout: "bog3" },
      },
    },
    [variant("landscapes", "bog", "a", ["reed"], 4, 4)],
  );
  const [row, ...rest] = groupOf(list, "landscapes", "bog").rows;
  assert.equal(rest.length, 0);
  assert.deepEqual(
    row.cells.map((cell) => [
      cell.label,
      cell.drawing.landscape.layout.things.map((thing) => thing.x),
    ]),
    [
      ["Daleko", [20, 30]],
      ["Blisko", [10]],
      ["a", [20, 30]],
    ],
  );
  assert.equal(
    row.cells[2].drawing.landscape.layout.things[0].picture.file,
    "sprite-variants/landscapes/bog/a/reed.png",
  );
});

// Catches a background lit by the chosen map or by a clear noon, and a variant lit by another map than
// the one whose layout it stands in.
test("each background carries the hour of its own map, and a variant the one of the first map", () => {
  const night = { time: "night", weather: "blizzard" };
  const noon = { time: "noon", weather: "clear" };
  const list = drawingsList(
    {
      ...GAME_DRAWINGS,
      kinds: { bog: bog() },
      layouts: { bog1: bogLayout([10]), bog2: bogLayout([20]) },
      maps: {
        far: { name: "Daleko", kind: "bog", layout: "bog2", ...night },
        near: { name: "Blisko", kind: "bog", layout: "bog1", ...noon },
      },
    },
    [variant("landscapes", "bog", "a", ["reed"], 4, 4)],
  );
  const [row] = groupOf(list, "landscapes", "bog").rows;
  assert.deepEqual(
    row.cells.map((cell) => cell.drawing.hour),
    [night, noon, night],
  );
});

// Catches a background that asks the page for the pictures of its standing things alone, and a variant that
// keeps the present picture of another part.
test("a background hands over its whole layout and loads the pictures of every part, and a variant redraws them all", () => {
  const picture = (part) => sheet(`bog-${part}.png`, 8, 8);
  const layout = {
    ...bogLayout([10]),
    strips: [{ picture: picture("mist"), x: 60, y: 80, mirrored: false }],
    marks: [
      { picture: picture("pool"), x: 90, near: 130, far: 100, mirrored: true },
    ],
    walls: [
      { picture: picture("bank"), side: "left", y: 110, mirrored: false },
    ],
    groundEnd: 90,
  };
  const pictures = {
    reed: REED,
    mist: picture("mist"),
    pool: picture("pool"),
    bank: picture("bank"),
  };
  const list = drawingsList(
    {
      ...GAME_DRAWINGS,
      kinds: { bog: { ...bog(), pictures } },
      layouts: { bog1: layout },
      maps: { mire: { name: "Trzęsawisko", kind: "bog", layout: "bog1" } },
    },
    [variant("landscapes", "bog", "a", Object.keys(pictures), 4, 4)],
  );
  const [present, mine] = groupOf(list, "landscapes", "bog").rows[0].cells;
  assert.deepEqual(present.drawing.landscape.layout, layout);
  assert.deepEqual(
    present.loads.map(({ address }) => address).sort(),
    ["bank", "ground", "mist", "pool", "reed"].map(
      (part) => `/sprites/bog-${part}.png`,
    ),
  );
  const at = (part) => `sprite-variants/landscapes/bog/a/${part}.png`;
  assert.deepEqual(mine.loads.map(({ address }) => address).sort(), [
    "/sprites/bog-ground.png",
    ...["bank", "mist", "pool", "reed"].map(at),
  ]);
  const redrawn = (element, part) => ({
    ...element,
    picture: sheet(at(part), 4, 4),
  });
  assert.deepEqual(mine.drawing.landscape.layout, {
    ...layout,
    strips: [redrawn(layout.strips[0], "mist")],
    marks: [redrawn(layout.marks[0], "pool")],
    things: [redrawn(layout.things[0], "reed")],
    walls: [redrawn(layout.walls[0], "bank")],
  });
});

test("a landscape variant with a tree missing is a gap that names it", () => {
  const trees = ["pineLow", "pineLow2", "pineTall", "pineTall2", "saplingSnow"];
  const list = drawingsList(GAME_DRAWINGS, [
    variant("landscapes", "forest", "a", trees, 30, 60),
  ]);
  const [row] = groupOf(list, "landscapes", "forest").rows;
  // After the cells of the five maps of the forest.
  assert.deepEqual(row.cells[5], { label: "a", missing: ["treeSnow.png"] });
});

test("a landscape variant plants its trees at the places of the present one, on its snow", () => {
  const trees = [
    "pineLow",
    "pineLow2",
    "pineTall",
    "pineTall2",
    "saplingSnow",
    "treeSnow",
  ];
  const list = drawingsList(GAME_DRAWINGS, [
    variant("landscapes", "forest", "a", trees, 30, 60),
  ]);
  const group = groupOf(list, "landscapes", "forest");
  assert.deepEqual(group.crop, { x: 0, y: 0, width: 336, height: 152 });
  // The variant stands after the cells of the five maps of the forest.
  const [present, , , , , mine] = group.rows[0].cells;
  assert.equal(
    mine.drawing.landscape.kind.ground,
    present.drawing.landscape.kind.ground,
  );
  const first = mine.drawing.landscape.layout.things[0];
  assert.deepEqual(
    { x: first.x, y: first.y, mirrored: first.mirrored },
    { x: 194, y: 102, mirrored: false },
  );
  assert.deepEqual(first.picture, {
    file: "sprite-variants/landscapes/forest/a/pineTall2.png",
    width: 30,
    height: 60,
    frames: 1,
  });
  // The stage asks for the picture of a tree under `/sprites/`; the page loads it from its address.
  assert.ok(
    mine.loads.some(
      ({ href, address }) =>
        href === "/sprites/sprite-variants/landscapes/forest/a/pineTall2.png" &&
        address === "sprite-variants/landscapes/forest/a/pineTall2.png",
    ),
  );
});

test("a figure stands on column 176, a character on the ground line and a creature its sink below", () => {
  const list = drawingsList(GAME_DRAWINGS, [
    variant("characters", MAGE, "wide", MOTIONS, 80, 48),
    variant("creatures", "bear", "a", ["idle", "run", "bite", "death"], 64, 64),
  ]);
  const mage = rowOf(groupOf(list, "characters", MAGE), "idle").cells;
  assert.deepEqual([mage[0].drawing.x, mage[0].drawing.y], [144, 136]);
  assert.deepEqual([mage[1].drawing.x, mage[1].drawing.y], [136, 136]);
  const bear = rowOf(groupOf(list, "creatures", "bear"), "idle").cells;
  assert.equal(bear[0].drawing.y, 140);
  // A variant with no sink has 0, never the present creature's.
  assert.equal(bear[1].drawing.y, 136);
});

test("a creature the data give no sink stands on the ground line", () => {
  const list = drawingsList(
    {
      ...GAME_DRAWINGS,
      creatures: { newt: { idle: sheet("newt-idle.png", 64, 32) } },
    },
    [],
  );
  const newt = groupOf(list, "creatures", "newt");
  assert.equal(newt.rows[0].cells[0].drawing.y, 136);
});

test("the death of a character is grey and the fallen creature is not", () => {
  const list = drawingsList(GAME_DRAWINGS, []);
  const death = (kind, identifier) =>
    rowOf(groupOf(list, kind, identifier), "death").cells[0].drawing.grey;
  assert.equal(death("characters", MAGE), true);
  assert.equal(death("creatures", "wolf"), false);
});

test("the dust stands 3 pixels above the ground line, a prop and the fire at their places", () => {
  const list = drawingsList(GAME_DRAWINGS, [
    variant("things", "stick", "a", ["picture"], 31, 20),
  ]);
  const only = (identifier) => groupOf(list, "things", identifier);
  const place = (cell) => [cell.drawing.x, cell.drawing.y];
  assert.deepEqual(place(only("dust").rows[0].cells[0]), [168, 133]);
  assert.deepEqual(place(only("campfire").rows[0].cells[0]), [124, 132]);
  const [present, mine] = only("stick").rows[0].cells;
  assert.deepEqual(place(present), [80, 132]);
  // The same middle, column 91, and the same line.
  assert.deepEqual(place(mine), [75, 132]);
  assert.deepEqual(only("dust").crop, {
    x: 96,
    y: 48,
    width: 160,
    height: 104,
  });
  assert.deepEqual(only("stick").crop, {
    x: 11,
    y: 48,
    width: 160,
    height: 104,
  });
  // Moved only as far as the frame's edge asks: the moss has its middle at column 46.
  assert.deepEqual(only("moss").crop, { x: 0, y: 48, width: 160, height: 104 });
});

test("the crop of a group grows for a drawing that does not fit with 8 pixels around it", () => {
  const cropOf = (width, height) =>
    groupOf(
      drawingsList(GAME_DRAWINGS, [
        variant("characters", MAGE, "a", MOTIONS, width, height),
      ]),
      "characters",
      MAGE,
    ).crop;
  assert.deepEqual(cropOf(144, 80), { x: 96, y: 48, width: 160, height: 104 });
  assert.deepEqual(cropOf(200, 64), { x: 68, y: 48, width: 216, height: 104 });
  assert.deepEqual(cropOf(64, 120), { x: 96, y: 8, width: 160, height: 144 });
  assert.deepEqual(cropOf(400, 200), { x: 0, y: 0, width: 336, height: 152 });
});

test("the furnace is on the list cold and burning, each a frame of its file at its place in the scene", () => {
  // decision: D-600 "The page shows everything the game's data give the scene to draw"
  const furnace = groupOf(drawingsList(GAME_DRAWINGS, []), "things", "furnace");
  assert.equal(furnace.label, "piec");
  assert.deepEqual(
    furnace.rows.map((row) => {
      const [{ drawing, loads }] = row.cells;
      const [{ frame, x, y, ownLight }] = drawing.clip.images[0].sprites;
      return [row.label, loads.map(({ href }) => href), frame, x, y, ownLight];
    }),
    [
      ["zimny", ["/sprites/furnace.png"], 0, 283, 132, undefined],
      ["płonie", ["/sprites/furnace.png"], 1, 283, 132, true],
    ],
  );
});

test("each group of those fed stands under its name, with the background pictures it has before those of it", () => {
  // decision: D-600 "The page shows everything the game's data give the scene to draw"
  const list = drawingsList(GAME_DRAWINGS, []);
  const shown = (identifier) => {
    const group = groupOf(list, "things", identifier);
    return [
      group.label,
      group.rows.map((row) => {
        const [{ drawing, loads }] = row.cells;
        const [{ frame, x, y }] = drawing.clip.images[0].sprites;
        return [row.label, loads.map(({ href }) => href), frame, x, y];
      }),
    ];
  };
  assert.deepEqual(shown("wanderers"), [
    "wędrowcy",
    [
      ["pień", ["/sprites/fed-log.png"], 0, 192, 136],
      ["Starzec, najedzony", ["/sprites/fed-old-man.png"], 0, 196, 136],
      ["Starzec, głodny", ["/sprites/fed-old-man.png"], 1, 196, 136],
      ["Dziewczynka, najedzona", ["/sprites/fed-girl.png"], 0, 220, 136],
      ["Dziewczynka, głodna", ["/sprites/fed-girl.png"], 1, 220, 136],
    ],
  ]);
  assert.deepEqual(shown("lynxes"), [
    "rysie",
    [
      ["Rysica, najedzona", ["/sprites/fed-lynx.png"], 0, 210, 136],
      ["Rysica, głodna", ["/sprites/fed-lynx.png"], 1, 210, 136],
      ["Rysiątko, najedzone", ["/sprites/fed-lynx-kitten.png"], 0, 192, 136],
      ["Rysiątko, głodne", ["/sprites/fed-lynx-kitten.png"], 1, 192, 136],
    ],
  ]);
  assert.deepEqual(shown("residents"), [
    "mieszkańcy",
    [
      ["chata, okno świeci", ["/sprites/fed-hut.png"], 0, 194, 130],
      ["chata, okno ciemne", ["/sprites/fed-hut.png"], 1, 194, 130],
      ["Dziadek, najedzony", ["/sprites/fed-grandfather.png"], 0, 197, 136],
      ["Dziadek, głodny", ["/sprites/fed-grandfather.png"], 1, 197, 136],
      ["Matka, najedzona", ["/sprites/fed-mother.png"], 0, 220, 136],
      ["Matka, głodna", ["/sprites/fed-mother.png"], 1, 220, 136],
      ["Córka, najedzona", ["/sprites/fed-daughter.png"], 0, 244, 136],
      ["Córka, głodna", ["/sprites/fed-daughter.png"], 1, 244, 136],
    ],
  ]);
  const standing = ["/sprites/fed-standing-trader.png"];
  const sitting = ["/sprites/fed-sitting-trader.png"];
  assert.deepEqual(shown("traders"), [
    "handlarze",
    [
      ["wóz", ["/sprites/fed-wagon.png"], 0, 236, 148],
      ["Handlarz stojący, najedzony", standing, 0, 195, 136],
      ["Handlarz stojący, głodny", standing, 1, 195, 136],
      ["Handlarz siedzący, najedzony", sitting, 0, 217, 137],
      ["Handlarz siedzący, głodny", sitting, 1, 217, 137],
    ],
  ]);
  // Round the hut, whose middle is column 244.5, up to 8 pixels over its top, row 35.
  assert.deepEqual(groupOf(list, "things", "residents").crop, {
    x: 164,
    y: 27,
    width: 160,
    height: 125,
  });
  // Round the wagon, whose middle is column 278, widened to 8 pixels left of the standing trader, at
  // column 195, and moved to the right edge of the frame.
  assert.deepEqual(groupOf(list, "things", "traders").crop, {
    x: 154,
    y: 48,
    width: 182,
    height: 104,
  });
});

/**
 * The game's data with two groups of those fed that no data hold: „wydry” with a dam of two states and
 * „lisy” with no background, each with one of those fed left of the log of the wanderers.
 */
function withInventedGroups() {
  const one = (file, x) => ({
    picture: sheet(file, 20, 20, 2),
    place: { x, y: 136 },
  });
  const person = (name, group) => ({
    name,
    gender: "feminine",
    hungry: "głodna",
    group,
  });
  const { fed, names } = GAME_DRAWINGS;
  return {
    ...GAME_DRAWINGS,
    fed: {
      ...fed,
      backgrounds: {
        ...fed.backgrounds,
        otters: [
          {
            picture: sheet("dam.png", 60, 100, 2),
            place: { x: 100, y: 136 },
            frames: { fed: 0, hungry: 1 },
          },
        ],
        foxes: [],
      },
      people: {
        ...fed.people,
        otter: one("fed-otter.png", 170),
        vixen: one("fed-vixen.png", 100),
      },
    },
    names: {
      ...names,
      fedGroups: {
        ...names.fedGroups,
        otters: { name: "wydry" },
        foxes: { name: "lisy" },
      },
      fedPeople: {
        ...names.fedPeople,
        otter: person("Wydra", "otters"),
        vixen: person("Lisica", "foxes"),
      },
      fedBackgrounds: {
        ...names.fedBackgrounds,
        "dam.png": {
          name: "tama",
          states: { fed: "cała", hungry: "pęknięta" },
        },
      },
    },
  };
}

test("a background of two states of an invented group has a row for each state, and the crop of a group goes round what it shows", () => {
  // decision: D-600 "The page shows everything the game's data give the scene to draw"
  const list = drawingsList(withInventedGroups(), []);
  const otters = groupOf(list, "things", "otters");
  assert.deepEqual(
    otters.rows.map((row) => {
      const [{ drawing, loads }] = row.cells;
      const [{ frame, x, y }] = drawing.clip.images[0].sprites;
      return [row.label, loads.map(({ href }) => href), frame, x, y];
    }),
    [
      ["tama, cała", ["/sprites/dam.png"], 0, 100, 136],
      ["tama, pęknięta", ["/sprites/dam.png"], 1, 100, 136],
      ["Wydra, najedzona", ["/sprites/fed-otter.png"], 0, 170, 136],
      ["Wydra, głodna", ["/sprites/fed-otter.png"], 1, 170, 136],
    ],
  );
  // Round the dam, whose middle is column 130, up to 8 pixels over its 100 rows.
  assert.deepEqual(otters.crop, { x: 50, y: 28, width: 160, height: 124 });
  // Without a background round those fed alone, whose middle is column 110.
  assert.deepEqual(groupOf(list, "things", "foxes").crop, {
    x: 30,
    y: 48,
    width: 160,
    height: 104,
  });
  for (const group of ["wanderers", "lynxes"])
    assert.deepEqual(groupOf(list, "things", group).crop, {
      x: 134,
      y: 48,
      width: 160,
      height: 104,
    });
});

// Catches a background of the new kinds of place that shows another layout or another hour than its map's.
test("the backgrounds of the slope and of the wasteland hold the maps of the cook with their layout and hour", () => {
  const list = drawingsList(GAME_DRAWINGS, []);
  for (const [kind, map, layout, time, weather] of [
    ["slope", "Zbocze — chata", "slope13", "night", "lightSnow"],
    ["wasteland", "Pustkowie — rozbity wóz", "wasteland5", "dawn", "clear"],
  ]) {
    const [row] = groupOf(list, "landscapes", kind).rows;
    const cell = row.cells.find((each) => each.label === map);
    assert.ok(cell, `precondition: the cell of ${map}`);
    assert.deepEqual(cell.drawing.hour, { time, weather });
    assert.equal(cell.drawing.landscape.layout, GAME_DRAWINGS.layouts[layout]);
  }
});

test("every picture the scene loads is on the list", () => {
  // decision: D-600 "The page shows everything the game's data give the scene to draw"
  const shown = new Set(
    drawingsList(GAME_DRAWINGS, []).flatMap((group) =>
      group.rows.flatMap((row) =>
        row.cells.flatMap((cell) => cell.loads.map((load) => load.href)),
      ),
    ),
  );
  const missing = SCENE_PICTURES.map(
    (picture) => `/sprites/${picture.file}`,
  ).filter((href) => !shown.has(href));
  assert.deepEqual(missing, []);
});

test("each row carries the kind of its group, so a creature's run and a character's run stay apart", () => {
  const list = drawingsList(GAME_DRAWINGS, []);
  for (const group of list) {
    for (const row of group.rows) assert.equal(row.kind, group.kind);
  }
  assert.equal(
    rowOf(groupOf(list, "creatures", "wolf"), "run").kind,
    "creatures",
  );
  assert.equal(
    rowOf(groupOf(list, "characters", MAGE), "run").kind,
    "characters",
  );
});

/** One image with the torso upright, the near arm as given and the near thing. */
const image = (nearArm = "straight") => ({
  parts: {
    torso: { drawing: "upright" },
    head: { drawing: "level" },
    nearArm: { drawing: nearArm },
    farArm: { drawing: "straight" },
    nearLeg: { drawing: "straight" },
    farLeg: { drawing: "straight" },
  },
  things: { near: { drawing: "straight" } },
});

const movement = (holds = { near: "rod" }, images = [image()]) => ({
  kind: "described",
  images,
  beatMs: 100,
  repeats: false,
  still: 0,
  holds,
});

const thing = (name) => ({
  picture: sheet(name, 64, 64, 2),
  straight: { cell: 0, grip: { x: 1, y: 1 } },
  slanted: { cell: 1, grip: { x: 1, y: 1 } },
});

/** The game's data with these movements and plays, and two things a hand can hold. */
const moving = (movements, plays) => ({
  ...GAME_DRAWINGS,
  movements: { ...GAME_DRAWINGS.movements, ...movements },
  plays,
  things: { rod: thing("rod.png"), pan: thing("pan.png") },
});

/** The rows a character has after the three of its sheets. */
const movementRows = (data, variants = [], identifier = MAGE) =>
  groupOf(drawingsList(data, variants), "characters", identifier).rows.slice(3);

const labelsOf = (data) => movementRows(data).map((row) => row.label);

const SWING_AT_GATHER = [
  { swing: movement() },
  { gather: { movements: "swing" } },
];

// The layers the data give each character, by the ends of their files' names.
const LAYERS = [
  "body",
  "breastplate",
  "fiber-cap",
  "fiber-leggings",
  "fiber-tunic",
  "fur-tunic",
  "hide-carrier",
  "hide-shield",
  "leather-tunic",
  "start-head",
  "start-legs",
  "start-torso",
];

test("a movement added to the data is a row at each character, with both facings and all its pictures", () => {
  const data = moving(...SWING_AT_GATHER);
  for (const [identifier, character] of [
    [MAGE, "mage"],
    ["craftsman", "craftsman"],
  ]) {
    const rows = movementRows(data, [], identifier);
    assert.deepEqual(
      rows.map((row) => [row.kind, row.label]),
      [["characters", "Zbierz"]],
    );
    const [cell] = rows[0].cells;
    assert.equal(cell.label, "obecny");
    assert.equal(cell.drawing.kind, "movement");
    // Two frames of 64 side by side about column 176, on the ground line.
    assert.deepEqual(cell.drawing.stands, [
      { faces: "right", x: 112, y: 136 },
      { faces: "left", x: 176, y: 136 },
    ]);
    // The figure's own cells are the body's parts picture, one of the layers'.
    const layers = LAYERS.map((name) => `${character}-${name}-parts`);
    assert.deepEqual(
      cell.loads.map((load) => load.href).sort(),
      [
        "rod",
        "held-iron-pickaxe",
        "held-pickaxe",
        "held-sword",
        "held-weapons",
        ...layers,
      ]
        .map((name) => `/sprites/${name}.png`)
        .sort(),
    );
  }
  // An animal moves by its own descriptions alone.
  const wolf = groupOf(drawingsList(data, []), "creatures", "wolf");
  assert.ok(wolf.rows.every((row) => row.cells[0].drawing.kind !== "movement"));
});

test("one movement with two things gives two rows with two labels, in the order of the plays", () => {
  const data = moving(
    { swing: movement() },
    {
      gather: {
        movements: "swing",
        targets: { stick: { things: { near: "pan" } } },
      },
    },
  );
  assert.deepEqual(labelsOf(data), ["Zbierz", "Zbierz · patyk"]);
  const keys = movementRows(data).map((row) => row.key);
  assert.equal(new Set(keys).size, 2);
});

test("two doings that play one movement with the same things share a row", () => {
  const data = moving(
    { swing: movement() },
    { gather: { movements: "swing" }, hitTaken: { movements: "swing" } },
  );
  assert.deepEqual(labelsOf(data), ["Zbierz, Przyjęty cios"]);
});

test("the way and the place of one play are told apart, and named once where one movement plays both", () => {
  const two = moving(
    { swing: movement(), lift: movement() },
    { gather: { movements: { way: "swing", place: "lift" } } },
  );
  assert.deepEqual(labelsOf(two), ["Zbierz (w drodze)", "Zbierz (na miejscu)"]);
  const one = moving(
    { swing: movement() },
    { gather: { movements: { way: "swing", place: "swing" } } },
  );
  assert.deepEqual(labelsOf(one), ["Zbierz"]);
});

test("a variant of a character is a gap in a movement's row that names the part pictures", () => {
  const [row] = movementRows(moving(...SWING_AT_GATHER), [
    variant("characters", MAGE, "a", MOTIONS),
  ]);
  const [, gap] = row.cells;
  assert.equal(gap.label, "a");
  assert.equal(gap.drawing, undefined);
  assert.deepEqual(gap.missing, ["mage-body-parts.png"]);
});

test("a figure that lacks a drawing or a thing is a gap that names it", () => {
  const data = moving(
    {
      swing: movement({ near: "rod" }, [image("bent"), image()]),
      lift: movement({ near: "ladle" }),
    },
    { gather: { movements: { way: "swing", place: "lift" } } },
  );
  const mage = data.figures[MAGE];
  const { straight } = mage.parts.nearArm;
  const figures = {
    ...data.figures,
    [MAGE]: { ...mage, parts: { ...mage.parts, nearArm: { straight } } },
  };
  const rows = movementRows({ ...data, figures });
  assert.deepEqual(
    rows.map((row) => row.cells[0]),
    [
      { label: "obecny", missing: ["nearArm bent"] },
      { label: "obecny", missing: ["rzecz ladle"] },
    ],
  );
});

test("every picture the scene loads is on the list, also with a play that names a described movement", () => {
  const data = moving(
    { swing: movement() },
    {
      gather: {
        movements: "swing",
        targets: { stick: { things: { near: "pan" } } },
      },
    },
  );
  const set = picturesOfScene(data, data.figures).map(
    (picture) => `/sprites/${picture.file}`,
  );
  // Precondition: the play brings the parts and both things into the set.
  for (const name of ["mage-body-parts", "craftsman-body-parts", "rod", "pan"])
    assert.ok(set.includes(`/sprites/${name}.png`), name);
  const shown = new Set(
    drawingsList(data, []).flatMap((group) =>
      group.rows.flatMap((row) =>
        row.cells.flatMap((cell) => (cell.loads ?? []).map((l) => l.href)),
      ),
    ),
  );
  assert.deepEqual(
    set.filter((href) => !shown.has(href)),
    [],
  );
});

test("the ready motions of a character are figures of layers, and load every layer", () => {
  const mage = groupOf(drawingsList(GAME_DRAWINGS, []), "characters", MAGE);
  const ready = (key) => rowOf(mage, key).cells[0].drawing;
  assert.deepEqual(
    ["idle", "run", "death"].map((key) => [
      ready(key).kind,
      ready(key).columns.first,
      ready(key).columns.frames,
    ]),
    [
      ["ready", 0, 4],
      ["ready", 4, 6],
      ["ready", 10, 6],
    ],
  );
  assert.deepEqual(
    rowOf(mage, "idle")
      .cells[0].loads.map((load) => load.href)
      .sort(),
    [
      "held-iron-pickaxe",
      "held-pickaxe",
      "held-sword",
      "held-weapons",
      ...LAYERS.map((name) => `mage-${name}`),
    ].map((name) => `/sprites/${name}.png`),
  );
  assert.equal(ready("death").grey, true);
  assert.equal(ready("idle").grey, false);
});

test("a character the data give no layers is a gap in its ready motions, never a figure", () => {
  const data = {
    ...GAME_DRAWINGS,
    characters: { baker: GAME_DRAWINGS.characters[MAGE] },
  };
  const baker = groupOf(drawingsList(data, []), "characters", "baker");
  assert.deepEqual(rowOf(baker, "idle").cells[0], {
    label: "obecny",
    missing: ["warstwy"],
  });
});

test("the outfits are the starting clothes, each worn item with layers alone and one full outfit for each item of the torso", () => {
  const items = {
    hat: { name: "czapka", fits: "head" },
    coat: { name: "kaftan", fits: "torso" },
    bare: { name: "rzecz bez rysunku", fits: "legs" },
    hose: { name: "nogawice", fits: "legs" },
    breeches: { name: "portki", fits: "legs" },
    cloak: { name: "peleryna", fits: "torso" },
    pack: { name: "nosidło", fits: "back" },
    board: { name: "tarcza", fits: "secondHand" },
    rake: { name: "grabie", fits: "mainHand" },
  };
  const worn = Object.fromEntries(
    Object.keys(items)
      .filter((id) => id !== "bare")
      .map((id) => [id, {}]),
  );
  // The layers of the second character add nothing twice.
  const layers = { [MAGE]: { worn }, craftsman: { worn: { hat: {} } } };
  const data = {
    ...GAME_DRAWINGS,
    layers,
    names: { ...GAME_DRAWINGS.names, items },
  };
  const outfits = outfitsOf(data);
  const full = (torso) => ({
    head: "hat",
    torso,
    legs: "hose",
    secondHand: "board",
    back: "pack",
  });
  assert.deepEqual(
    outfits.map(({ label, gear }) => [label, gear]),
    [
      ["ubranie startowe", null],
      ["czapka", { head: "hat" }],
      ["kaftan", { torso: "coat" }],
      ["nogawice", { legs: "hose" }],
      ["portki", { legs: "breeches" }],
      ["peleryna", { torso: "cloak" }],
      ["nosidło", { back: "pack" }],
      ["tarcza", { secondHand: "board" }],
      ["komplet: kaftan", full("coat")],
      ["komplet: peleryna", full("cloak")],
    ],
  );
  assert.equal(new Set(outfits.map(({ key }) => key)).size, outfits.length);
});
