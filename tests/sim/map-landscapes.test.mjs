// The words by which the data of a map name its place, the layout of its landscape, its time of day
// and its weather. The rows are checked as they stand, before composing, because a composed rung
// takes from its opener whatever its row left out (D-464).
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  LANDSCAPE_KINDS,
  LANDSCAPE_LAYOUTS,
  SCENE_TIMES,
  SCENE_WEATHERS,
} from "../../dist/browser/sim/data/landscape-words.js";
import { MAPS, ROWS, composeMaps } from "../../dist/browser/sim/data/maps.js";
import {
  SCENE_KINDS,
  SCENE_LAYOUTS,
} from "../../dist/browser/sim/data/scene-landscape.js";

const FALLING_SNOW = ["lightSnow", "heavySnow", "blizzard"];
const WARMEST_SNOW = 0;
/** The kinds of place whose ground bears no snow; on every other kind, one added later too, snow lies. */
const KINDS_WITHOUT_SNOW = ["wasteland", "den", "deadZone"];

const OWN_WORDS = [
  ["layout", LANDSCAPE_LAYOUTS],
  ["time", SCENE_TIMES],
  ["weather", SCENE_WEATHERS],
];

const isRung = (row) => !Object.hasOwn(row, "name");

/** The rows whose layout, time or weather is missing or unknown. */
function rowsWithoutWords(rows) {
  return Object.entries(rows).flatMap(([id, row]) =>
    OWN_WORDS.filter(
      ([field, words]) =>
        !Object.hasOwn(row, field) || !words.includes(row[field]),
    ).map(([field]) => `${id}: ${field}`),
  );
}

/** The first maps without a known kind and the rungs that give one. */
function rowsOfWrongKind(rows) {
  return Object.entries(rows)
    .filter(([, row]) =>
      isRung(row)
        ? Object.hasOwn(row, "kind")
        : !LANDSCAPE_KINDS.includes(row.kind),
    )
    .map(([id]) => id);
}

/** The composed maps with a word of the four that the data do not know. */
function mapsOfUnknownWords(maps) {
  const fields = [["kind", LANDSCAPE_KINDS], ...OWN_WORDS];
  return Object.entries(maps).flatMap(([id, map]) =>
    fields
      .filter(([field, words]) => !words.includes(map[field]))
      .map(([field]) => `${id}: ${field}`),
  );
}

const ELEMENT_LISTS = ["strips", "marks", "things", "walls"];

/** The maps whose kind the tables lack, or whose layout has no elements in them. */
function mapsWithoutLandscape(maps, kinds, layouts) {
  return Object.entries(maps).flatMap(([id, map]) => {
    const elements = ELEMENT_LISTS.flatMap(
      (list) => layouts[map.layout]?.[list] ?? [],
    );
    return [
      ...(Object.hasOwn(kinds, map.kind) ? [] : [`${id}: kind`]),
      ...(elements.length > 0 ? [] : [`${id}: layout`]),
    ];
  });
}

/** The maps that repeat the time and the weather of an earlier map of their kind. */
function repeatedLooks(maps) {
  const seen = new Set();
  return Object.entries(maps)
    .filter(([, { kind, time, weather }]) => {
      const look = `${kind} ${time} ${weather}`;
      const repeated = seen.has(look);
      seen.add(look);
      return repeated;
    })
    .map(([id]) => id);
}

/** The maps too warm for snow among those `snowy` picks. */
function warmMaps(maps, snowy) {
  return Object.entries(maps)
    .filter(([, map]) => snowy(map) && map.ambientTemperature > WARMEST_SNOW)
    .map(([id]) => id);
}

/** The maps on which snow falls although it is too warm for it. */
const warmFallingSnow = (maps) =>
  warmMaps(maps, ({ weather }) => FALLING_SNOW.includes(weather));

/** The maps on which snow lies although it is too warm for it. */
const warmLyingSnow = (maps) =>
  warmMaps(maps, ({ kind }) => !KINDS_WITHOUT_SNOW.includes(kind));

/** The names of the checks that find a fault in the rows or in the maps composed from them. */
function failing(rows, maps = composeMaps(rows)) {
  const found = {
    words: rowsWithoutWords(rows),
    kind: rowsOfWrongKind(rows),
    mapWords: mapsOfUnknownWords(maps),
    looks: repeatedLooks(maps),
    fallingSnow: warmFallingSnow(maps),
    lyingSnow: warmLyingSnow(maps),
  };
  return Object.keys(found).filter((check) => found[check].length > 0);
}

test("every row of the game gives known words, and each first map a kind that no rung gives", () => {
  // decision: D-553 "The data of a map name its time of day and its weather by a word alone"
  // decision: D-314 "The game's data give each map its kind"
  // decision: D-620 "The light and the weather of the scene come from the map: the game's data give each map one time of day and one weather"
  // decision: D-464 "A rung stands in the game maps' data as a row of its own that names the map that opens it and gives only those numbers of the map's data in which the rung differs from that map — the grid, the entrance, the ambient temperature, the game minutes to enter a tile, the density, stock and renewal of a resource, the chance and cooldown of an attacker, the solving condition and the caps of what is carried in and out — together with its layout of the landscape, its time of day and its weather"
  assert.deepEqual(rowsWithoutWords(ROWS), []);
  assert.deepEqual(rowsOfWrongKind(ROWS), []);
  assert.deepEqual(mapsOfUnknownWords(MAPS), []);
  assert.equal(Object.keys(MAPS).length, Object.keys(ROWS).length);
});

test("every map of the game has its kind and a layout with elements in the tables of the landscapes", () => {
  // decision: D-314 "The background of the scene shows the landscape of the kind of place the map is"
  assert.deepEqual(mapsWithoutLandscape(MAPS, SCENE_KINDS, SCENE_LAYOUTS), []);
});

test("a map with no kind or no elements of its layout in the tables is named", () => {
  const empty = { strips: [], marks: [], things: [], walls: [] };
  const layouts = {
    bog1: { ...empty, marks: [{}] },
    bog2: empty,
  };
  const maps = {
    drawn: { kind: "bog", layout: "bog1" },
    bare: { kind: "bog", layout: "bog2" },
    missing: { kind: "bog", layout: "bog3" },
    noKind: { layout: "bog1" },
  };
  assert.deepEqual(mapsWithoutLandscape(maps, { bog: {} }, layouts), [
    "bare: layout",
    "missing: layout",
    "noKind: kind",
  ]);
});

test("no two maps of one kind of the game have the same time together with the same weather", () => {
  // decision: D-621 "Two maps of one kind of place (D-314) never have the same time of day together with the same weather (D-620), while maps of different kinds may."
  assert.deepEqual(repeatedLooks(MAPS), []);
});

test("snow falls only on maps of the game at 0 °C or less", () => {
  // decision: D-1029 "The picture of a map shows what happens in the game"
  assert.deepEqual(warmFallingSnow(MAPS), []);
});

test("snow lies only on maps of the game at 0 °C or less", () => {
  // decision: D-1029 "The picture of a map shows what happens in the game"
  for (const kind of KINDS_WITHOUT_SNOW)
    assert.ok(LANDSCAPE_KINDS.includes(kind), `${kind} is a kind of the data`);
  assert.deepEqual(warmLyingSnow(MAPS), []);
});

const FIRST = {
  name: "Pole",
  kind: "forest",
  layout: "forest1",
  time: "noon",
  weather: "clear",
  ambientTemperature: -5,
  resources: [],
  solving: { streak: 1 },
};
const RUNG = {
  opensAfter: "field",
  layout: "forest1",
  time: "dusk",
  weather: "clear",
  solvingText: "warunek",
  goalText: "Cel.",
  completionText: "Pole II rozwiązane",
};

/** A made-up first map and its rung, with the changes a case makes to each. */
const madeUp = (first = {}, rung = {}) => ({
  field: { ...FIRST, ...first },
  fieldRung: { ...RUNG, ...rung },
});

/** The row without one of its fields. */
function without(row, field) {
  const copy = { ...row };
  delete copy[field];
  return copy;
}

test("a composed rung has the kind of its opener and the layout, time and weather of its row", () => {
  // decision: D-464 "A rung stands in the game maps' data as a row of its own that names the map that opens it"
  // decision: D-314 "The game's data give each map its kind, and maps of one kind share its landscape in a layout of their own."
  const { fieldRung } = composeMaps(
    madeUp({}, { layout: "forestEdge1", time: "night", weather: "fog" }),
  );
  const { kind, layout, time, weather } = fieldRung;
  assert.deepEqual(
    { kind, layout, time, weather },
    { kind: "forest", layout: "forestEdge1", time: "night", weather: "fog" },
  );
});

test("each check fails on made-up rows with its one fault", () => {
  assert.deepEqual(failing(madeUp()), [], "the made-up rows have no fault");
  assert.deepEqual(failing(madeUp({}, { layout: "nowhere" })), [
    "words",
    "mapWords",
  ]);
  assert.deepEqual(failing(madeUp({ time: "teatime" })), ["words", "mapWords"]);
  for (const field of ["layout", "time", "weather"]) {
    const rows = madeUp();
    rows.fieldRung = without(rows.fieldRung, field);
    assert.ok(failing(rows).includes("words"), `a rung without ${field}`);
  }
  assert.deepEqual(failing(madeUp({}, { kind: "forest" })), ["kind"]);
  assert.deepEqual(failing(madeUp({ kind: "swamp" })), ["kind", "mapWords"]);
  const noKind = madeUp();
  noKind.field = without(noKind.field, "kind");
  assert.deepEqual(failing(noKind), ["kind", "mapWords"]);
});

test("the same time and weather fail on two maps of one kind and pass on maps of different kinds", () => {
  // decision: D-621 "Two maps of one kind of place (D-314) never have the same time of day together with the same weather (D-620), while maps of different kinds may."
  assert.deepEqual(failing(madeUp({}, { time: "noon" })), ["looks"]);
  const other = { ...FIRST, kind: "ravine", opensAfter: "field" };
  assert.deepEqual(failing({ field: FIRST, grove: other }), []);
});

test("falling snow fails above 0 °C and passes at 0 °C, and other weather passes when warm", () => {
  const bare = (weather, ambientTemperature) =>
    failing(madeUp({ kind: "wasteland", weather, ambientTemperature }));
  for (const weather of ["lightSnow", "heavySnow", "blizzard"]) {
    assert.deepEqual(bare(weather, 1), ["fallingSnow"], weather);
    assert.deepEqual(bare(weather, 0), [], weather);
  }
  assert.deepEqual(bare("dust", 37), []);
});

test("a rung whose own temperature is above 0 °C fails where its opener's snow falls or lies", () => {
  const rung = { weather: "lightSnow", ambientTemperature: 1 };
  assert.deepEqual(failing(madeUp({}, rung)), ["fallingSnow", "lyingSnow"]);
});

test("lying snow fails above 0 °C and passes at 0 °C on every kind of place but Pustkowie, legowisko and Martwa strefa", () => {
  const snowless = ["wasteland", "den", "deadZone"];
  for (const kind of LANDSCAPE_KINDS) {
    assert.deepEqual(
      failing(madeUp({ kind, ambientTemperature: 1 })),
      snowless.includes(kind) ? [] : ["lyingSnow"],
      kind,
    );
    assert.deepEqual(
      failing(madeUp({ kind, ambientTemperature: 0 })),
      [],
      kind,
    );
  }
});
