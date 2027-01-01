// The map lines' pure functions, tested without a browser. Importing the module must not touch
// the DOM.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  attackerLines,
  capLines,
  fedCountLine,
  goalBars,
  goalSentence,
  holdRow,
  keptOutSentence,
  orderSentence,
  resourceLines,
  rewardLine,
  sendMaps,
  solvingSentence,
  stateTag,
  terrainRows,
} from "../../dist/browser/view/map-lines.js";

// The made-up cases below change one field of Las or Las — głębiej, so each case names the field.
const {
  deadZone,
  forestCrossroads,
  forestEdge,
  forest,
  forestDeep,
  forestLair,
  forestRavine,
  slope,
} = MAPS;

/** A row of the table „Teren”, with no note unless given. */
const row = (label, value, note = null) => ({ label, value, note });

test("importing the map lines touches no DOM: Node has no document and the import succeeded", () => {
  assert.equal(typeof globalThis.document, "undefined");
  assert.equal(typeof sendMaps, "function");
});

// D-327: the short sentence of „Cel” is written by hand in each map's data, and it
// gives the hours of the streak and the attacks to beat of the map's own solving condition: 480 minutes are
// eight hours, 540 nine and 600 ten; Las — głębiej asks two beaten attacks of the fox, Las — wataha six and
// Las — matecznik one of the bear. The beaten attacks of Las — jar are a free number of its data (D-449), so
// its sentence is read from its data. Catches a sentence taken from another map, and the long solving text
// in its place.
test("the short sentence of each map's demand comes from its data and gives the hours and the attacks of its condition", () => {
  // decision: D-327 "„Cel” holds the short sentence of what the map demands, written by hand in its data"
  assert.deepEqual(
    [
      "forestEdge",
      "forest",
      "forestDeep",
      "forestPack",
      "slope",
      "forestLair",
      "forestRavine",
    ].map(goalSentence),
    [
      "Osiem godzin bez jednej zmiany programu.",
      "Osiem godzin bez jednej zmiany programu.",
      "Dziewięć godzin bez zmiany programu i dwa pokonane lisy.",
      "Dziewięć godzin bez zmiany programu i sześć pokonanych wilków.",
      "Osiem godzin bez jednej zmiany programu, z dziesięcioma kamieniami w plecaku.",
      "Dziesięć godzin bez zmiany programu i jeden pokonany niedźwiedź.",
      forestRavine.goalText,
    ],
  );
});

test("the condition sentence is the solving text of the map's data alone, since the page names the map at its top", () => {
  // decision: D-133 "The page of each open map shows the sentence of its solving condition from the map's data in its section „Cel”, under the bars of its requirements (D-327), as „480 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu”."
  assert.equal(
    solvingSentence("forest"),
    "480 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu",
  );
});

test("the list of maps hides maps until their prerequisites are solved; the editor keeps its full map list", () => {
  // decision: D-397 "A new game opens the map Skraj lasu, and solving it opens Las"
  // decision: D-388 "Las is a grid of 4 × 4 tiles"
  // decision: D-149 "The same availability determined from the game’s solved maps governs sending in the simulation, and a map that requires an unsolved opening map refuses a send."
  // decision: D-466 "A new map stands in the order of the game maps' data right after the last map that the map opening it already opens"
  // decision: D-466 "The maps that one map opens stand in the order in which they were added, and the line of rungs that grows from a map stands after the maps that map opened before the line began and after their lines of rungs, so a line of rungs may stand apart from the map it grows from: the maps of Las stand as Skraj lasu, Las, Las — głębiej, Las — wataha, Las — głębiej II, Las — głębiej III, Las — głębiej IV, Las — wyręb, Las — wyręb II, Las — rozstaje, Las — polana, Las — polana II, Las — młodnik, Las — wilczy trop, Las — wilczy trop II, Las — matecznik, Las — jar, Las — jar II, Las — jar III, Las — wataha II, Las — wataha III, Las — wykrot, Las — naganka, Las — trzy niedźwiedzie and Las — łowisko, the rungs of Las — głębiej standing after Las — wataha, which it opened before them, and those of Las — wataha after Las — jar, the last map that Las — wataha opened before them, and the maps behind it; and Zbocze, of the region „Zbocze”, which Las — głębiej opens, stands in the data after Pustkowie III and before Las — matecznik."
  // decision: D-1351 "The solving of „Las — rozstaje” opens „Zbocze — chata”, and that of „Zbocze — chata” opens „Pustkowie — rozbity wóz”."
  // decision: D-1351 "In the order of the game maps' data „Zbocze — chata” stands right after „Las — rozstaje”, and „Pustkowie — rozbity wóz” right after „Zbocze — chata” and before „Las — polana”, as D-466 orders them."
  // The data's order of D-466 and D-1351 for all 53 maps of the data, the rungs of D-464 and D-465 included; the two maps
  // of ore, Zbocze — hala, which Zbocze opens too, and the three maps with a furnace stand after forestWolfTrail2 and before
  // forestLair; Las — rozstaje, which Las — głębiej opens, stands right after Zbocze III, the last of Zbocze's rungs,
  // and the two maps that open one after the other behind it, Zbocze — chata and Pustkowie — rozbity wóz, stand right after it.
  assert.deepEqual(sendMaps(), [
    "forestEdge",
    "forest",
    "forestDeep",
    "forestPack",
    "forestDeep2",
    "forestDeep3",
    "forestDeep4",
    "forestClearcut",
    "forestClearcut2",
    "wasteland",
    "wastelandDen",
    "wastelandDen2",
    "wasteland2",
    "wasteland3",
    "slope",
    "slopeRidge",
    "slopeRidge2",
    "slopeRidge3",
    "slope2",
    "slope3",
    "forestCrossroads",
    "slopeHut",
    "wastelandWreck",
    "forestGlade",
    "forestGlade2",
    "forestSaplings",
    "slopeScree",
    "slopeScree2",
    "slopePass",
    "slopePass2",
    "forestWolfTrail",
    "forestWolfTrail2",
    "slopeGully",
    "slopeGully2",
    "slopeAlp",
    "slopeFurnace",
    "slopeLong",
    "slopeForge",
    "forestLair",
    "forestRavine",
    "deadZone",
    "deadZone2",
    "deadZone3",
    "forestRavine2",
    "forestRavine3",
    "forestPack2",
    "forestPack3",
    "forestUprooted",
    "forestHunt",
    "forestThreeBears",
    "wastelandHush",
    "forestHides",
    "slopeBlizzard",
  ]);
  assert.deepEqual(sendMaps([]), ["forestEdge"]);
  assert.deepEqual(sendMaps(["forestEdge"]), ["forestEdge", "forest"]);
  // Las opens Las — głębiej and Pustkowie.
  assert.deepEqual(sendMaps(["forestEdge", "forest"]), [
    "forestEdge",
    "forest",
    "forestDeep",
    "wasteland",
  ]);
  // Las — głębiej opens Las — wataha, the rung Las — głębiej II, Zbocze and Las — rozstaje, in the data's order.
  assert.deepEqual(sendMaps(["forestEdge", "forest", "forestDeep"]), [
    "forestEdge",
    "forest",
    "forestDeep",
    "forestPack",
    "forestDeep2",
    "wasteland",
    "slope",
    "forestCrossroads",
  ]);
  // Las — wataha opens Las — matecznik, Las — jar, the rung Las — wataha II and Las — wykrot, and they stand
  // after Zbocze and Las — rozstaje in the data's order.
  assert.deepEqual(
    sendMaps(["forestEdge", "forest", "forestDeep", "forestPack"]),
    [
      "forestEdge",
      "forest",
      "forestDeep",
      "forestPack",
      "forestDeep2",
      "wasteland",
      "slope",
      "forestCrossroads",
      "forestLair",
      "forestRavine",
      "forestPack2",
      "forestUprooted",
    ],
  );
  // Las — rozstaje opens Zbocze — chata alone, and Zbocze — chata opens Pustkowie — rozbity wóz; both stand right
  // after Las — rozstaje.
  const crossroadsSolved = [
    "forestEdge",
    "forest",
    "forestDeep",
    "forestCrossroads",
  ];
  const withCrossroadsOpen = [
    "forestEdge",
    "forest",
    "forestDeep",
    "forestPack",
    "forestDeep2",
    "wasteland",
    "slope",
    "forestCrossroads",
  ];
  assert.deepEqual(sendMaps(crossroadsSolved), [
    ...withCrossroadsOpen,
    "slopeHut",
  ]);
  assert.deepEqual(sendMaps([...crossroadsSolved, "slopeHut"]), [
    ...withCrossroadsOpen,
    "slopeHut",
    "wastelandWreck",
  ]);
  // Each rung opens the next one only once the one before it is solved.
  assert.deepEqual(
    sendMaps(["forestEdge", "forest", "forestDeep", "forestDeep2"]),
    [
      "forestEdge",
      "forest",
      "forestDeep",
      "forestPack",
      "forestDeep2",
      "forestDeep3",
      "wasteland",
      "slope",
      "forestCrossroads",
    ],
  );
  assert.deepEqual(
    sendMaps([
      "forestEdge",
      "forest",
      "forestDeep",
      "forestDeep2",
      "forestDeep3",
    ]),
    [
      "forestEdge",
      "forest",
      "forestDeep",
      "forestPack",
      "forestDeep2",
      "forestDeep3",
      "forestDeep4",
      "wasteland",
      "slope",
      "forestCrossroads",
    ],
  );
  // Each wall stands after the map that opens it, in the data's order: Las — wyręb after Las — głębiej IV,
  // Pustkowie — legowisko after Pustkowie, Zbocze — grań after Zbocze; Martwa strefa waits for Las — jar.
  // The rungs that open with them stand in the same order: Pustkowie II after Pustkowie, Zbocze II after
  // Zbocze, and Las — wataha II after Las — wataha. The four order maps of the craftsman that Zbocze opens
  // stand after Zbocze II and before Las — matecznik.
  assert.deepEqual(
    sendMaps([
      "forestEdge",
      "forest",
      "forestDeep",
      "forestPack",
      "forestDeep2",
      "forestDeep3",
      "forestDeep4",
      "wasteland",
      "slope",
    ]),
    [
      "forestEdge",
      "forest",
      "forestDeep",
      "forestPack",
      "forestDeep2",
      "forestDeep3",
      "forestDeep4",
      "forestClearcut",
      "wasteland",
      "wastelandDen",
      "wasteland2",
      "slope",
      "slopeRidge",
      "slope2",
      "forestCrossroads",
      "forestGlade",
      "slopeScree",
      "slopePass",
      "forestWolfTrail",
      "slopeGully",
      "slopeAlp",
      "forestLair",
      "forestRavine",
      "forestPack2",
      "forestUprooted",
    ],
  );
});

// D-327: beside the name of the map stands the tag of its state, „✓ rozwiązana” in `positive` once the map is
// solved and „● czeka” in `accent` before. Catches the two tags swapped, a tag in the other role (the
// violation the entry names is „czeka” in `positive`), and the tick or the dot left out.
test("the tag of the page is „✓ rozwiązana” in positive once the map is solved and „● czeka” in accent before", () => {
  // decision: D-327 "The page of a map opens with the picture of the map's region (D-272), on which stand the name of the map at the size of the title of a screen, beside it the tag of its state, „✓ rozwiązana” in `positive` once solved and „● czeka” in `accent` before, and under it the name of the region."
  assert.deepEqual(stateTag(true), { text: "✓ rozwiązana", role: "positive" });
  assert.deepEqual(stateTag(false), { text: "● czeka", role: "accent" });
});

// The bars of „Cel” (D-327, D-133): one for each requirement of the solving condition, in the order and with
// the names of the bar in the header of a map run — „Passa”, „Pokonane napaści” and „{Przedmiot} w
// plecaku” — with „0 / {required}”, the streak in hours, or in minutes where it is not a whole number of
// hours (480 minutes are 8 h, 540 are 9 h, and 90 stay 90 min). Zbocze asks a streak and 10 stones, Las —
// głębiej a streak and two beaten attacks; the club and the stick are made-up here as the items of a
// condition. Catches a streak in the wrong unit, a bar for a requirement the condition lacks or a missing
// one, the bars out of the order of the header, and a name that differs from the header's.
test("the bars of „Cel” give each requirement of the condition with its name and „0 / {required}”, in the order of the header", () => {
  // decision: D-327 "„Cel” holds the short sentence of what the map demands, written by hand in its data, under it a bar for each requirement of the solving condition, its track in `highlight`, with its name and „0 / {required}”, in the order and with the names of the bar in the header of a map run (D-133), the streak in hours, or in minutes where it is not a whole number of hours, the pieces of an item with the item's icon and „w tej samej minucie, w której domyka się passa — zapas trzeba utrzymać, nie zdobyć raz”"
  const bar = (name, numbers) => ({ name, numbers });
  assert.deepEqual(goalBars(forest), [bar("Passa", "0 / 8 h")]);
  assert.deepEqual(goalBars(forestDeep), [
    bar("Passa", "0 / 9 h"),
    bar("Pokonane napaści", "0 / 2"),
  ]);
  assert.deepEqual(goalBars(slope), [
    bar("Passa", "0 / 8 h"),
    bar("Kamień w plecaku", "0 / 10"),
  ]);
  assert.deepEqual(goalBars({ ...forest, solving: { streak: 90 } }), [
    bar("Passa", "0 / 90 min"),
  ]);
  const all = {
    ...forest,
    solving: {
      streak: 540,
      defeatedAttacks: 4,
      backpackItem: { item: "club", count: 3 },
    },
  };
  assert.deepEqual(goalBars(all), [
    bar("Passa", "0 / 9 h"),
    bar("Pokonane napaści", "0 / 4"),
    bar("Tłuk w plecaku", "0 / 3"),
  ]);
  assert.deepEqual(
    goalBars({
      ...forest,
      solving: { backpackItem: { item: "stick", count: 12 } },
    }),
    [bar("Patyk w plecaku", "0 / 12")],
  );
  assert.deepEqual(goalBars({ ...forest, solving: {} }), []);
});

// D-327: where the solving condition asks pieces of an item in the backpack, „Cel” holds under the bars a
// row of them with the item's icon, „{n} × {przedmiot} w plecaku” as the styleguide writes it, and the
// sentence of the same minute under it; the item's name and icon come from its data. Zbocze asks 10
// stones. Catches the count given alone, with no item, the sentence of the minute left out, and an icon or a
// name taken from another item.
test("the page of Zbocze holds the row „10 × kamień w plecaku” with the stone's icon, and under it the sentence of the minute of the streak", () => {
  // decision: D-327 "„Cel” holds the short sentence of what the map demands, written by hand in its data, under it a bar for each requirement of the solving condition, its track in `highlight`, with its name and „0 / {required}”, in the order and with the names of the bar in the header of a map run (D-133), the streak in hours, or in minutes where it is not a whole number of hours, the pieces of an item with the item's icon and „w tej samej minucie, w której domyka się passa — zapas trzeba utrzymać, nie zdobyć raz”"
  assert.deepEqual(holdRow(slope), {
    icon: "stone",
    text: "10 × kamień w plecaku",
    sentence:
      "w tej samej minucie, w której domyka się passa — zapas trzeba utrzymać, nie zdobyć raz",
  });
});

// D-327: the row takes the item and the count from the map's own condition, so another item and another
// count give another row, and a map whose condition asks no pieces has none. The club is made-up here as
// the item of a condition: the pieces alone, with no streak, still give the row. Catches an item or a
// count fixed in the code, and a row for a condition that asks none.
test("the row of the pieces in the backpack follows the item and the count of the condition, and a condition that asks none gives no row", () => {
  // decision: D-327 "„Cel” holds the short sentence of what the map demands, written by hand in its data, under it a bar for each requirement of the solving condition, its track in `highlight`, with its name and „0 / {required}”, in the order and with the names of the bar in the header of a map run (D-133), the streak in hours, or in minutes where it is not a whole number of hours, the pieces of an item with the item's icon and „w tej samej minucie, w której domyka się passa — zapas trzeba utrzymać, nie zdobyć raz”"
  const asking = (solving) => ({ ...slope, solving });
  assert.deepEqual(
    holdRow(asking({ streak: 90, backpackItem: { item: "club", count: 3 } })),
    {
      icon: "club",
      text: "3 × tłuk w plecaku",
      sentence:
        "w tej samej minucie, w której domyka się passa — zapas trzeba utrzymać, nie zdobyć raz",
    },
  );
  assert.equal(
    holdRow(asking({ backpackItem: { item: "stick", count: 12 } })).text,
    "12 × patyk w plecaku",
  );
  for (const map of [forestEdge, forest, forestDeep, forestRavine, forestLair])
    assert.equal(holdRow(map), null, map.name);
});

// D-327: the grid, the entrance, the step and the minutes without fire with the temperature as their
// note. Catches a grid with its sides swapped, the entrance word the wrong way round, a note on the step
// the data gives, and wrong minutes without fire.
test("the table „Teren” gives the grid, the entrance, the step and the minutes without fire", () => {
  // decision: D-327 "„Teren” holds the grid, the entry, the step, with „— drożej niż zwykle” or „— taniej niż zwykle” beside a step other than the usual one, and the minutes without fire with the temperature of the surroundings (D-333)."
  assert.deepEqual(terrainRows(forest), [
    row("siatka", "4 × 4"),
    row("wejście", "stałe"),
    row("krok", "5 min"),
    row("bez ognia", "76 min", " — otoczenie \u22121 °C"),
  ]);
  assert.deepEqual(terrainRows(forestDeep), [
    row("siatka", "5 × 5"),
    row("wejście", "losowe"),
    row("krok", "5 min"),
    row("bez ognia", "53 min", " — otoczenie \u22126 °C"),
  ]);
});

// A temperature below zero is written with the minus sign „−” (U+2212), not with a hyphen.
test("a temperature of the surroundings below zero is written with the minus sign", () => {
  // decision: D-327 "„Teren” holds the grid, the entry, the step, with „— drożej niż zwykle” or „— taniej niż zwykle” beside a step other than the usual one, and the minutes without fire with the temperature of the surroundings (D-333)."
  const rows = terrainRows({ ...forest, ambientTemperature: -5 });
  assert.equal(rows.at(-1).note, " — otoczenie \u22125 °C");
});

// D-327: a step above the usual one (5 minutes, the step most maps of the data give) costs more, one
// below it costs less, and the note stands apart from the value, as the renewal of a resource does. At
// 20 °C and above the body does not cool, so the minutes without fire are left out.
// Catches a note on the usual step, a note with the wrong direction, a note left in the value instead of
// standing apart, and a minutes row for a map that does not cool the body.
test("a step above the usual costs more, one below costs less, the note standing apart, and a map that does not cool leaves the minutes out", () => {
  // decision: D-18 "The game's content — game maps, items, creatures, character skills and their numbers — stands in data files"
  // decision: D-327 "„Teren” holds the grid, the entry, the step, with „— drożej niż zwykle” or „— taniej niż zwykle” beside a step other than the usual one, and the minutes without fire with the temperature of the surroundings (D-333)."
  // decision: D-333 "The minutes without fire are the game minutes that a body"
  // decision: D-58 "A character's body cools in each game minute outside combat by more, the further the game map's ambient temperature lies below 20 °C"
  assert.deepEqual(
    terrainRows({ ...forest, stepMinutes: 9 })[2],
    row("krok", "9 min", " — drożej niż zwykle"),
  );
  assert.deepEqual(
    terrainRows({ ...forest, stepMinutes: 2 })[2],
    row("krok", "2 min", " — taniej niż zwykle"),
  );
  assert.deepEqual(terrainRows({ ...forest, ambientTemperature: 20 }), [
    row("siatka", "4 × 4"),
    row("wejście", "stałe"),
    row("krok", "5 min"),
  ]);
});

// D-327: each resource with its icon from the data, its name, the tiles that hold it (density times the
// tiles, rounded to the nearest whole: 0.7 × 16 = 11.2, 0.4 × 16 = 6.4, 0.7 × 25 = 17.5, 0.6 × 25 = 15, and 1 × 16 = 16 on
// every tile), its stock and its renewal.
// Catches a floored count, a renewal given the wrong minutes, the icon of another resource or none, and a
// resource whose line is missing.
test("each resource gives its icon, name, the tiles that hold it, its stock and its renewal", () => {
  // decision: D-18 "The game's content — game maps, items, creatures, character skills and their numbers — stands in data files"
  // decision: D-327 "„Co tu jest” holds each resource with its icon, name, approximate number of tiles that hold it, stock and renewal, or „nie odnawia się” in `warning`"
  // decision: D-333 "The minutes without fire are the game minutes that a body"
  const renews = (minutes) => ({
    text: `+1 co ${minutes} min`,
    warning: false,
  });
  assert.deepEqual(resourceLines(forest), [
    {
      id: "stick",
      icon: "stick",
      name: "patyk",
      spread: "≈ 11 z 16 kafelków · po 12",
      renewal: renews(30),
    },
    {
      id: "berry",
      icon: "berry",
      name: "jagoda",
      spread: "≈ 8 z 16 kafelków · po 8",
      renewal: renews(40),
    },
    {
      id: "moss",
      icon: "moss",
      name: "mech",
      spread: "≈ 6 z 16 kafelków · po 6",
      renewal: renews(60),
    },
    {
      id: "fiber",
      icon: "fiber",
      name: "włókno",
      spread: "≈ 6 z 16 kafelków · po 6",
      renewal: renews(60),
    },
  ]);
  assert.deepEqual(resourceLines(forestEdge), [
    {
      id: "stick",
      icon: "stick",
      name: "patyk",
      spread: "≈ 16 z 16 kafelków · po 12",
      renewal: renews(30),
    },
    {
      id: "berry",
      icon: "berry",
      name: "jagoda",
      spread: "≈ 16 z 16 kafelków · po 8",
      renewal: renews(40),
    },
  ]);
  assert.deepEqual(resourceLines(forestDeep)[0], {
    id: "stick",
    icon: "stick",
    name: "patyk",
    spread: "≈ 15 z 25 kafelków · po 12",
    renewal: renews(30),
  });
  const [sticks] = forest.resources;
  assert.equal(
    resourceLines({ ...forestDeep, resources: [sticks] })[0].spread,
    "≈ 18 z 25 kafelków · po 12",
  );
  assert.deepEqual(resourceLines({ ...forest, resources: [] }), []);
});

// D-327: a resource that does not renew says „nie odnawia się” apart, in warning, in place of the
// renewal. Catches a „+1 co” given to such a resource, and the words left in the text instead of
// standing apart.
test("a resource that does not renew says so apart, in warning, in place of its renewal", () => {
  // decision: D-18 "The game's content — game maps, items, creatures, character skills and their numbers — stands in data files"
  // decision: D-327 "„Co tu jest” holds each resource with its icon, name, approximate number of tiles that hold it, stock and renewal, or „nie odnawia się” in `warning`"
  const map = {
    ...forest,
    resources: [{ id: "moss", density: 0.4, stock: 6 }],
  };
  assert.deepEqual(resourceLines(map), [
    {
      id: "moss",
      icon: "moss",
      name: "mech",
      spread: "≈ 6 z 16 kafelków · po 6",
      renewal: { text: "nie odnawia się", warning: true },
    },
  ]);
});

// D-327, D-142: the creature's name, which the page draws in `danger` apart from the rest, its health and the
// blow of its strongest move (D-1240); its chance per minute, its cooldown and its mean gap: 54 + 1 / 0.028 =
// 89.7, so 90 minutes for the fox of Las — głębiej, and 45 + 1 / 0.034 = 74.4, so 74 for the wolf of Las — jar.
// Catches a wrong creature field, a name left in the line of health and blow, a cooldown or gap left out, and
// a mean gap that counts the chance alone.
test("an attacker gives its icon, name, health and blow, and its chance, quiet time and mean gap", () => {
  // decision: D-327 "„Co tu jest” holds each resource with its icon, name, approximate number of tiles that hold it, stock and renewal, or „nie odnawia się” in `warning`, and after them each creature that attacks there with its icon, its name in `danger`, its health and blow, the chance of an attack in a minute, the quiet time and one total number, the mean gap between attacks counted with it, and, at the creature a map's data name for the record, the number of D-440."
  // decision: D-333 "The minutes without fire are the game minutes that a body"
  assert.deepEqual(attackerLines(forestDeep), [
    {
      icon: "fox",
      name: "lis",
      strength: "30 zdrowia · cios 10",
      odds: "2,8 % szansy na minutę, 54 min spokoju od wejścia i po każdej walce — średnio co ≈ 90 min",
    },
  ]);
  assert.deepEqual(attackerLines(forestRavine), [
    {
      icon: "wolf",
      name: "wilk",
      strength: "24 zdrowia · cios 10",
      odds: "3,4 % szansy na minutę, 45 min spokoju od wejścia i po każdej walce — średnio co ≈ 74 min",
    },
  ]);
  assert.deepEqual(attackerLines(forest), []);
});

// D-327, D-440: at the creature the map's data name for the record the line of the record stands, with its
// number of the most health a judging took, once a judging has made one; the bear of Las — matecznik is
// that creature, the wolf of Las — jar is not, and no number given means no line, before the first
// judging. Catches the record on every attacker, a record before any judging, and the record of a map
// that names no creature for it.
test("the record stands at the creature the map's data name for it alone, and only once a judging made one", () => {
  // decision: D-327 "„Co tu jest” holds each resource with its icon, name, approximate number of tiles that hold it, stock and renewal, or „nie odnawia się” in `warning`, and after them each creature that attacks there with its icon, its name in `danger`, its health and blow, the chance of an attack in a minute, the quiet time and one total number, the mean gap between attacks counted with it, and, at the creature a map's data name for the record, the number of D-440."
  assert.equal(attackerLines(forestLair, 24)[0].record, "niedźwiedź: 24 ze 66");
  assert.equal(attackerLines(forestLair, null)[0].record, undefined);
  assert.equal(attackerLines(forestLair)[0].record, undefined);
  assert.equal(attackerLines(forestRavine, 24)[0].record, undefined);
});

// D-327: a part the map lacks gives nothing: a map with no requirement gives no bar, with no attacker no
// creature line, with no resource no resource line and with no cap and no suppressed skill no line of
// „Odbiera”. Catches a part drawn empty, such as „Odbiera” standing with no line on a map with no cap.
test("a part the map lacks gives nothing: no bar, no resource, no creature and no line of „Odbiera”", () => {
  // decision: D-327 "Each number of the page comes from the map's data through the functions of D-333, and a part the map lacks stands nowhere."
  const bare = {
    ...forest,
    solving: {},
    resources: [],
    attackers: [],
    suppresses: [],
  };
  assert.deepEqual(goalBars(bare), []);
  assert.deepEqual(resourceLines(bare), []);
  assert.deepEqual(attackerLines(bare, 24), []);
  assert.deepEqual(capLines(bare), []);
});

// D-327: the chance in Polish notation with at most one decimal (1.5 % with a comma, 0.0123 becomes
// 1,2 %); the mean gap rounds to whole minutes: 180 + 1 / 0.015 = 246.67 gives 247, and
// 180 + 1 / 0.0123 = 261.30 gives 261. Catches a point for the comma, a second decimal, and a gap
// left unrounded.
test("the chance is written with a decimal comma and at most one decimal, and the mean gap rounds", () => {
  // decision: D-18 "The game's content — game maps, items, creatures, character skills and their numbers — stands in data files"
  // decision: D-333 "The minutes without fire are the game minutes that a body"
  const wolfAt = (chancePerMinute) => ({
    ...forestDeep,
    attackers: [{ id: "wolf", chancePerMinute, cooldownMinutes: 180 }],
  });
  assert.equal(
    attackerLines(wolfAt(0.015))[0].odds,
    "1,5 % szansy na minutę, 180 min spokoju od wejścia i po każdej walce — średnio co ≈ 247 min",
  );
  assert.equal(
    attackerLines(wolfAt(0.0123))[0].odds,
    "1,2 % szansy na minutę, 180 min spokoju od wejścia i po każdej walce — średnio co ≈ 261 min",
  );
});

// D-327: both caps stand apart, each in warning; a zero cap counts as a cap, and a map with no cap
// that suppresses no skill gives no line. Catches a zero cap dropped as if unset, a cap line without its
// warning role, and such a map getting a line.
test("the entry and exit caps stand apart, each in warning; a zero cap counts; no cap and no suppressed skill give no line", () => {
  // decision: D-18 "The game's content — game maps, items, creatures, character skills and their numbers — stands in data files"
  // decision: D-327 "On a map with a cap, a list of items that do not go in (D-187) or a skill it suppresses, the section „Odbiera” stands after „Teren” and „Co tu jest”, with the entry cap and the exit cap, each in `warning`."
  assert.deepEqual(capLines(forest), []);
  assert.deepEqual(capLines({ ...forest, carryIn: 0, carryOut: 12 }), [
    { text: "wnosisz najwyżej 0", warning: true },
    { text: "wynosisz najwyżej 12", warning: true },
  ]);
  assert.deepEqual(capLines({ ...forest, carryOut: 7 }), [
    { text: "wynosisz najwyżej 7", warning: true },
  ]);
});

// D-327: after the caps stands a line „gasi:” in warning for each skill the map suppresses, with the
// skill's name from the data, in the order of the map's data; Martwa strefa has no cap and has such
// lines, after the sentence of the things it keeps out. Catches a map with no cap getting no line, a
// line above a cap or without its warning role, a skill named by its identifier and the lines put in the
// order of the skills' data.
test("each skill the map suppresses gives a line „gasi:” in warning after the caps, in the order of the map's data, also with no cap", () => {
  // decision: D-327 "„Odbiera” holds after the caps „gasi: {umiejętność}” in `warning` for each skill the map suppresses, named from the data."
  assert.deepEqual(capLines(deadZone), [
    {
      text: "Na tę mapę nie wniesiesz: opatrunek, mech, okład z ziół, zioło.",
      warning: true,
    },
    { text: "gasi: Rzucanie czaru Płomyk", warning: true },
    { text: "gasi: Rzucanie czaru Otulina", warning: true },
    { text: "gasi: Rzucanie czaru Iskra", warning: true },
    { text: "gasi: Rzucanie czaru Podmuch", warning: true },
    { text: "gasi: Rzucanie czaru Wyczucie", warning: true },
    { text: "gasi: Rzucanie czaru Odnowa", warning: true },
    { text: "gasi: Rzucanie czaru Żar", warning: true },
    { text: "gasi: Rzucanie czaru Szron", warning: true },
    { text: "gasi: Zaklinanie przedmiotów", warning: true },
    { text: "zaklęte rzeczy działają tu jak zwykłe", warning: true },
  ]);
  const capped = {
    ...forest,
    carryIn: 0,
    carryOut: 12,
    suppresses: ["renewSpell", "eating"],
  };
  assert.deepEqual(capLines(capped), [
    { text: "wnosisz najwyżej 0", warning: true },
    { text: "wynosisz najwyżej 12", warning: true },
    { text: "gasi: Rzucanie czaru Odnowa", warning: true },
    { text: "gasi: Jedzenie", warning: true },
  ]);
});

// Catches the line of the enchanted things left out, written before a line „gasi:”, without its warning
// role, or on a map that suppresses other skills alone.
test("a map that suppresses enchanting reads after all its lines „gasi:” that enchanted things act as plain ones", () => {
  // decision: D-327 "On a map that suppresses „Zaklinanie przedmiotów” „Odbiera” holds after the lines „gasi:” the line „zaklęte rzeczy działają tu jak zwykłe”, in `warning` too."
  assert.deepEqual(
    capLines({ ...forest, suppresses: ["enchanting", "eating"] }),
    [
      { text: "gasi: Zaklinanie przedmiotów", warning: true },
      { text: "gasi: Jedzenie", warning: true },
      { text: "zaklęte rzeczy działają tu jak zwykłe", warning: true },
    ],
  );
  assert.deepEqual(capLines({ ...forest, suppresses: ["eating"] }), [
    { text: "gasi: Jedzenie", warning: true },
  ]);
});

// D-327, D-325: Zbocze — żleb, which Zbocze opens, asks four hours without a change of the program and eight
// ore extracted on the map; its rung Zbocze — żleb II asks nine. Their texts are written in their data, the
// bars of „Cel” name the extracted ore as „Wydobyte tutaj: ruda” with its count in the same way as the streak
// and the attacks, and the wolf of the map gives its chance, its quiet time and its mean gap (240 + 1 / 0.004
// = 490 minutes). Catches a short sentence or a solving text taken from the other rung, a bar for the ore left
// out or named as the pieces in the backpack, and a chance or a mean gap written wrongly.
test("Zbocze — żleb and its rung hold their texts, their ore bar and their wolf from their data", () => {
  // decision: D-327 "„Cel” holds the short sentence of what the map demands, written by hand in its data, under it a bar for each requirement of the solving condition, its track in `highlight`, with its name and „0 / {required}”, in the order and with the names of the bar in the header of a map run (D-133), the streak in hours, or in minutes where it is not a whole number of hours, the pieces of an item with the item's icon and „w tej samej minucie, w której domyka się passa — zapas trzeba utrzymać, nie zdobyć raz”"
  assert.equal(
    goalSentence("slopeGully"),
    "Cztery godziny bez jednej zmiany programu i osiem rud odłupanych ze skały, na której nie ma czym ostrzyć.",
  );
  assert.equal(
    goalSentence("slopeGully2"),
    "Cztery godziny bez jednej zmiany programu i dziewięć rud odłupanych ze skały, na której nie ma czym ostrzyć.",
  );
  assert.equal(
    solvingSentence("slopeGully"),
    "240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 8 rud wydobytych na tej mapie, które postać ma w chwili rozwiązania",
  );
  assert.deepEqual(
    goalBars(MAPS.slopeGully).map(({ name, numbers }) => [name, numbers]),
    [
      ["Passa", "0 / 4 h"],
      ["Wydobyte tutaj: ruda", "0 / 8"],
    ],
  );
  assert.deepEqual(
    attackerLines(MAPS.slopeGully).map(({ name, strength, odds }) => [
      name,
      strength,
      odds,
    ]),
    [
      [
        "wilk",
        "24 zdrowia · cios 10",
        "0,4 % szansy na minutę, 240 min spokoju od wejścia i po każdej walce — średnio co ≈ 490 min",
      ],
    ],
  );
});

// D-327: the resources of Zbocze — żleb on its 5 × 5 tiles: ore on half of them, which does not renew, and
// the sticks and berries of 0.4 of them, each renewing on its own minutes. 0.5 × 25 = 12.5 rounds to 13, and
// 0.4 × 25 = 10. Catches a count floored or taken on the wrong grid, a renewal of ore given a number, and the
// minutes of the berries given to the sticks.
test("Zbocze — żleb holds its ore, which does not renew, beside sticks and berries on its 5 × 5 tiles", () => {
  // decision: D-327 "„Co tu jest” holds each resource with its icon, name, approximate number of tiles that hold it, stock and renewal, or „nie odnawia się” in `warning`, and after them each creature that attacks there with its icon, its name in `danger`, its health and blow, the chance of an attack in a minute, the quiet time and one total number, the mean gap between attacks counted with it, and, at the creature a map's data name for the record, the number of D-440."
  assert.deepEqual(
    resourceLines(MAPS.slopeGully).map(({ id, spread, renewal }) => [
      id,
      spread,
      renewal,
    ]),
    [
      [
        "ore",
        "≈ 13 z 25 kafelków · po 15",
        { text: "nie odnawia się", warning: true },
      ],
      [
        "stick",
        "≈ 10 z 25 kafelków · po 8",
        { text: "+1 co 40 min", warning: false },
      ],
      [
        "berry",
        "≈ 10 z 25 kafelków · po 6",
        { text: "+1 co 50 min", warning: false },
      ],
    ],
  );
});

// D-997, D-327: Zbocze — stary piec asks a streak of 240 minutes and one sword made there. „Cel” holds its
// sentences, a bar for the streak, one for the sword with the sword's icon and under them the sentence of the
// same minute. Catches a text taken from another map, a streak of another length, the sword's bar left out or
// named as a piece in the backpack, another count, and the sentence of the minute left out.
test("Zbocze — stary piec holds its texts, its streak of 4 h and one sword to make there from its data", () => {
  // decision: D-327 "„Cel” holds the short sentence of what the map demands, written by hand in its data, under it a bar for each requirement of the solving condition, its track in `highlight`, with its name and „0 / {required}”, in the order and with the names of the bar in the header of a map run (D-133), the streak in hours, or in minutes where it is not a whole number of hours, the pieces of an item with the item's icon and „w tej samej minucie, w której domyka się passa — zapas trzeba utrzymać, nie zdobyć raz”"
  // decision: D-997 "A map with a furnace asks in its solving condition for a time of survival too, a streak (D-136), beside what is made at the furnace."
  assert.equal(
    goalSentence("slopeFurnace"),
    "Cztery godziny bez jednej zmiany programu i miecz z rudy, zrobiony w starym piecu, który trzeba rozpalić i podtrzymywać.",
  );
  assert.equal(
    solvingSentence("slopeFurnace"),
    "240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 1 miecz zrobiony na tej mapie, który postać ma w chwili rozwiązania",
  );
  assert.deepEqual(goalBars(MAPS.slopeFurnace), [
    { name: "Passa", numbers: "0 / 4 h" },
    { name: "Zrobione tutaj: miecz", numbers: "0 / 1", icon: "sword" },
  ]);
  assert.equal(
    orderSentence(MAPS.slopeFurnace),
    "w tej samej minucie, w której domyka się passa — zapas trzeba utrzymać, nie zdobyć raz",
  );
});

// D-327, D-1000: „Teren” of Zbocze — stary piec names the furnace after its grid, entry, step and minutes without
// fire, „Co tu jest” gives its ore (0.75 × 25 = 18.75 rounds to 19, three pieces to a tile, not renewing), sticks
// and berries (0.4 × 25 = 10) and its wolf (240 + 1 / 0.004 = 490 minutes between attacks), and the page says
// that swords, ore and iron pickaxes do not go in. Catches the furnace left out of „Teren”, the numbers of
// another map or of the data before the tuning, and a kept-out list without the sword, the ore or the iron
// pickaxe.
test("Zbocze — stary piec names its furnace in „Teren”, gives its tuned resources and wolf and keeps out swords, ore and iron pickaxes", () => {
  // decision: D-1000 "On the page of a map whose data place a furnace the section „Teren” (D-327) names the furnace, and on the page of any other map nothing of a furnace stands."
  // decision: D-327 "„Co tu jest” holds each resource with its icon, name, approximate number of tiles that hold it, stock and renewal, or „nie odnawia się” in `warning`, and after them each creature that attacks there with its icon, its name in `danger`, its health and blow, the chance of an attack in a minute, the quiet time and one total number, the mean gap between attacks counted with it, and, at the creature a map's data name for the record, the number of D-440."
  assert.deepEqual(terrainRows(MAPS.slopeFurnace), [
    row("siatka", "5 × 5"),
    row("wejście", "losowe"),
    row("krok", "8 min", " — drożej niż zwykle"),
    row("bez ognia", "41 min", " — otoczenie \u221210 °C"),
    row("piec", "widać od wejścia"),
  ]);
  assert.deepEqual(
    resourceLines(MAPS.slopeFurnace).map(({ id, spread, renewal }) => [
      id,
      spread,
      renewal.text,
    ]),
    [
      ["ore", "≈ 19 z 25 kafelków · po 3", "nie odnawia się"],
      ["stick", "≈ 10 z 25 kafelków · po 8", "+1 co 40 min"],
      ["berry", "≈ 10 z 25 kafelków · po 6", "+1 co 50 min"],
    ],
  );
  assert.deepEqual(
    attackerLines(MAPS.slopeFurnace).map(({ name, odds }) => [name, odds]),
    [
      [
        "wilk",
        "0,4 % szansy na minutę, 240 min spokoju od wejścia i po każdej walce — średnio co ≈ 490 min",
      ],
    ],
  );
  assert.equal(
    keptOutSentence(MAPS.slopeFurnace),
    "Na tę mapę nie wniesiesz: miecz, ruda, żelazny kilof.",
  );
});

// Las — rozstaje (forestCrossroads, D-466, D-1094): its two requirements, the streak and the fed, read as its
// goals; its terrain on 5 × 5 tiles at −5 °C with the step of the usual 5 minutes and the fed on their tile;
// its resources on the 25 tiles, rounded; and its sentences and what the page names of it: the reward, the
// count of those fed, and the items that may not be brought. The expected values are written out by hand: the
// minutes without fire follow from the body's cooling (D-58, D-333): 37 °C less 0.035 °C a minute, below 35 °C
// from the 58th minute, so 57 minutes.
test("the goals of Las — rozstaje are its two requirements, a streak of 4 h and the fed beside it, and its sentences come from its data", () => {
  // decision: D-133 "Where the condition asks that those fed on the map stay fed (D-136), a bar named after those on the map, „Najedzeni wędrowcy” or „Najedzone rysie”, stands right after the streak, its numbers in the form of those of the streak."
  // decision: D-327 "„Cel” holds the short sentence of what the map demands, written by hand in its data"
  assert.equal(
    goalSentence("forestCrossroads"),
    "Cztery godziny bez jednej zmiany programu i z wędrowcami najedzonymi przez cztery godziny z rzędu.",
  );
  assert.equal(
    solvingSentence("forestCrossroads"),
    "240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 240 minut z rzędu, przez które żaden wędrowiec nie jest głodny",
  );
  assert.deepEqual(goalBars(forestCrossroads), [
    { name: "Passa", numbers: "0 / 4 h" },
    { name: "Najedzeni wędrowcy", numbers: "0 / 4 h" },
  ]);
  assert.equal(holdRow(forestCrossroads), null, "no pieces to hold on it");
  assert.deepEqual(
    attackerLines(forestCrossroads),
    [],
    "no creature attacks there",
  );
});

test("the terrain of Las — rozstaje gives its grid, its entrance, its usual step, the minutes without fire at −5 °C and the fed on their tile", () => {
  // decision: D-1094 "The page of a map with those fed (D-1090) says how many there are to feed, as „Do nakarmienia: 2 wędrowców” or „Do nakarmienia: 2 rysie”, and its section „Teren” (D-327) names them as it names a furnace (D-1000), as „wędrowcy — widać od wejścia” or „rysie — widać od wejścia”, in the words of those who are on the map."
  // decision: D-333 "The minutes without fire are the game minutes that a body, from its starting temperature and with no warmth, goes through on that map before the game minute in which it is first chilled, and the item stands only where the map cools the body below the threshold of chill; the tiles that hold a resource are its density times the tiles of the grid, rounded to the nearest whole; the mean gap between attacks is the cooldown of the attack plus the reciprocal of its chance in a game minute, rounded to a whole minute (D-142). The usual step is the step most maps' data give, the first of the data's order on a tie."
  assert.deepEqual(terrainRows(forestCrossroads), [
    row("siatka", "5 × 5"),
    row("wejście", "losowe"),
    row("krok", "5 min"),
    row("bez ognia", "57 min", " — otoczenie \u22125 °C"),
    row("wędrowcy", "widać od wejścia"),
  ]);
  // 0.7, 0.5 and 0.4 of the 25 tiles: 17.5 rounds to 18, 12.5 to 13 and 10; the stock and the renewal come from its data.
  assert.deepEqual(
    resourceLines(forestCrossroads).map(({ id, spread, renewal }) => [
      id,
      spread,
      renewal,
    ]),
    [
      [
        "berry",
        "≈ 18 z 25 kafelków · po 8",
        { text: "+1 co 40 min", warning: false },
      ],
      [
        "stick",
        "≈ 13 z 25 kafelków · po 8",
        { text: "+1 co 40 min", warning: false },
      ],
      [
        "moss",
        "≈ 10 z 25 kafelków · po 6",
        { text: "+1 co 60 min", warning: false },
      ],
    ],
  );
});

test("the page of Las — rozstaje names those to feed, what may not be brought and the reward of its recipe, with „poznany” once the dish is known", () => {
  // decision: D-1094 "The page of a map with those fed (D-1090) says how many there are to feed, as „Do nakarmienia: 2 wędrowców” or „Do nakarmienia: 2 rysie”, and its section „Teren” (D-327) names them as it names a furnace (D-1000), as „wędrowcy — widać od wejścia” or „rysie — widać od wejścia”, in the words of those who are on the map."
  // decision: D-1094 "The page of a map that gives a recipe (D-1006) names the reward, as „Nagroda: przepis na grzyby z jagodami”, and adds „poznany” once the Understanding holds the dish."
  // decision: D-188 "On a map whose data list items that do not go in (D-187), the section „Odbiera” of its page (D-327) holds „Na tę mapę nie wniesiesz: {rzeczy}.” with the whole list."
  assert.equal(fedCountLine(forestCrossroads), "Do nakarmienia: 2 wędrowców");
  assert.equal(fedCountLine(forest), null, "no one to feed on Las");
  assert.equal(
    keptOutSentence(forestCrossroads),
    "Na tę mapę nie wniesiesz: jagoda, suszona jagoda, grzyb, zupa jagodowa, gorący wywar z mchu, grzyby z jagodami, gulasz, pemikan, polewka ziołowa, tusza wilka, tusza niedźwiedzia, mięso, suszone mięso.",
  );
  assert.deepEqual(capLines(forestCrossroads), [
    {
      text: "Na tę mapę nie wniesiesz: jagoda, suszona jagoda, grzyb, zupa jagodowa, gorący wywar z mchu, grzyby z jagodami, gulasz, pemikan, polewka ziołowa, tusza wilka, tusza niedźwiedzia, mięso, suszone mięso.",
      warning: true,
    },
  ]);
  assert.equal(
    rewardLine(forestCrossroads, []),
    "Nagroda: przepis na grzyby z jagodami",
  );
  assert.equal(
    rewardLine(forestCrossroads, ["mushroomsWithBerries"]),
    "Nagroda: przepis na grzyby z jagodami · poznany",
  );
  assert.equal(
    rewardLine(forest, []),
    null,
    "a map that gives no recipe names none",
  );
});
