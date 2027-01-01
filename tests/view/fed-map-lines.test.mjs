// What the page of a map and the row of the catalogue say of those fed on a map and of the recipe it
// gives (D-133, D-1094). Each case puts them in the data of a map of its choice.
// Every text is written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { REGIONS } from "../../dist/browser/sim/data/map-defs.js";
import { catalogLinesOf } from "../../dist/browser/view/catalog-lines.js";
import {
  fedCountLine,
  goalBars,
  rewardLine,
  terrainRows,
} from "../../dist/browser/view/map-lines.js";
import { MapPage } from "../../dist/browser/view/map-page.js";

const FED = { at: { col: 1, row: 1 }, people: ["oldMan", "girl"] };
const SOLVING = { streak: 240, fedStreak: 240, defeatedAttacks: 2 };
const FEEDING = { ...MAPS.forest, solving: SOLVING, fed: FED };
const TEACHING = { ...MAPS.forest, teaches: "mushroomsWithBerries" };

test("„Cel” has the bar of those fed right after the streak, with its numbers in the form of the streak's", () => {
  // decision: D-133 "Where the condition asks that those fed on the map stay fed (D-136), a bar named after those on the map, „Najedzeni wędrowcy” or „Najedzone rysie”, stands right after the streak, its numbers in the form of those of the streak."
  assert.deepEqual(
    goalBars(FEEDING).map(({ name, numbers }) => [name, numbers]),
    [
      ["Passa", "0 / 4 h"],
      ["Najedzeni wędrowcy", "0 / 4 h"],
      ["Pokonane napaści", "0 / 2"],
    ],
  );
});

test("the row of a map that asks for those fed names the requirement beside the streak, in minutes", () => {
  // decision: D-133 "The row of such a map in the lists of the screen Mapy names the requirement beside the streak, as „240 min najedzeni wędrowcy” or „360 min najedzone rysie”."
  const facts = catalogLinesOf({ ...MAPS, forest: FEEDING }, REGIONS, {
    solvedMaps: ["forestEdge"],
    query: "",
    view: "postep",
    recordOf: () => null,
  })
    .regions[0].rows.find((row) => row.id === "forest")
    .facts.map((fact) => fact.text);
  assert.deepEqual(facts.slice(0, 3), [
    "4 h",
    "240 min najedzeni wędrowcy",
    "2 do pokonania",
  ]);
});

test("the page says how many there are to feed, and nothing of it on a map without them", () => {
  // decision: D-1094 "The page of a map with those fed (D-1090) says how many there are to feed, as „Do nakarmienia: 2 wędrowców”"
  assert.equal(fedCountLine(FEEDING), "Do nakarmienia: 2 wędrowców");
  assert.equal(
    fedCountLine({ ...FEEDING, fed: { at: FED.at, people: ["girl"] } }),
    "Do nakarmienia: 1 wędrowiec",
  );
  assert.equal(fedCountLine(MAPS.forest), null);
});

test("„Teren” names those fed as it names a furnace", () => {
  // decision: D-1094 "The page of a map with those fed (D-1090) says how many there are to feed, as „Do nakarmienia: 2 wędrowców” or „Do nakarmienia: 2 rysie”, and its section „Teren” (D-327) names them as it names a furnace (D-1000), as „wędrowcy — widać od wejścia” or „rysie — widać od wejścia”, in the words of those who are on the map."
  const named = (map) =>
    terrainRows(map).filter((row) => row.label === "wędrowcy");
  assert.deepEqual(named(FEEDING), [
    { label: "wędrowcy", value: "widać od wejścia", note: null },
  ]);
  assert.deepEqual(named(MAPS.forest), []);
});

test("the page of a map that gives a recipe names it, and adds „poznany” once the Understanding holds the dish", () => {
  // decision: D-1094 "The page of a map that gives a recipe (D-1006) names the reward, as „Nagroda: przepis na grzyby z jagodami”, and adds „poznany” once the Understanding holds the dish. On the page of any other map none of this stands."
  assert.equal(
    rewardLine(TEACHING, ["berry"]),
    "Nagroda: przepis na grzyby z jagodami",
  );
  assert.equal(
    rewardLine(TEACHING, ["berry", "mushroomsWithBerries"]),
    "Nagroda: przepis na grzyby z jagodami · poznany",
  );
  assert.equal(rewardLine(MAPS.forest, ["mushroomsWithBerries"]), null);
});

test("the drawn page holds the count of those fed and the reward, solved or not", () => {
  // decision: D-1006 "The page of the map names the recipe it gives before the map is solved."
  const before = MAPS.forest;
  MAPS.forest = { ...FEEDING, teaches: "mushroomsWithBerries" };
  try {
    for (const [solved, knownItems, reward] of [
      [false, [], "Nagroda: przepis na grzyby z jagodami<"],
      [
        true,
        ["mushroomsWithBerries"],
        "Nagroda: przepis na grzyby z jagodami · poznany<",
      ],
    ]) {
      const markup = renderToStaticMarkup(
        createElement(MapPage, {
          mapId: "forest",
          solved,
          knownItems,
          somebody: false,
          record: null,
          side: null,
        }),
      );
      assert.ok(markup.includes("Do nakarmienia: 2 wędrowców<"));
      assert.ok(markup.includes(reward));
    }
  } finally {
    MAPS.forest = before;
  }
});

test("the page of „Las — wykrot” and its bar of the goal name the lynxes", () => {
  // decision: D-1093 "The action and the condition name all those fed by one word, „podopieczni”, the same on every map, while the words written for one map, as on its page, its goal and its drawing, name those who are on it, as „rysie” or „wędrowcy”."
  // decision: D-1094 "The page of a map with those fed (D-1090) says how many there are to feed, as „Do nakarmienia: 2 wędrowców” or „Do nakarmienia: 2 rysie”, and its section „Teren” (D-327) names them as it names a furnace (D-1000), as „wędrowcy — widać od wejścia” or „rysie — widać od wejścia”, in the words of those who are on the map."
  // decision: D-133 "Where the condition asks that those fed on the map stay fed (D-136), a bar named after those on the map, „Najedzeni wędrowcy” or „Najedzone rysie”, stands right after the streak, its numbers in the form of those of the streak."
  const map = MAPS.forestUprooted;
  assert.equal(fedCountLine(map), "Do nakarmienia: 2 rysie");
  assert.deepEqual(
    terrainRows(map).filter((row) => row.label === "rysie"),
    [{ label: "rysie", value: "widać od wejścia", note: null }],
  );
  assert.deepEqual(
    goalBars(map).map(({ name, numbers }) => [name, numbers]),
    [
      ["Passa", "0 / 6 h"],
      ["Najedzone rysie", "0 / 6 h"],
    ],
  );
});

test("the row of „Las — wykrot” in the lists names the lynxes fed, in minutes", () => {
  // decision: D-133 "The row of such a map in the lists of the screen Mapy names the requirement beside the streak, as „240 min najedzeni wędrowcy” or „360 min najedzone rysie”."
  const facts = catalogLinesOf(MAPS, REGIONS, {
    solvedMaps: ["forestPack"],
    query: "",
    view: "postep",
    recordOf: () => null,
  })
    .regions[0].rows.find((row) => row.id === "forestUprooted")
    .facts.map((fact) => fact.text);
  assert.deepEqual(facts.slice(0, 2), ["6 h", "360 min najedzone rysie"]);
});

test("the drawn page of „Las — wykrot” holds the count of the lynxes, their row of „Teren” and their bar", () => {
  // decision: D-1094 "The page of a map with those fed (D-1090) says how many there are to feed, as „Do nakarmienia: 2 wędrowców” or „Do nakarmienia: 2 rysie”, and its section „Teren” (D-327) names them as it names a furnace (D-1000), as „wędrowcy — widać od wejścia” or „rysie — widać od wejścia”, in the words of those who are on the map."
  const markup = renderToStaticMarkup(
    createElement(MapPage, {
      mapId: "forestUprooted",
      solved: false,
      knownItems: [],
      somebody: false,
      record: null,
      side: null,
    }),
  );
  assert.ok(markup.includes("Do nakarmienia: 2 rysie<"));
  assert.match(
    markup,
    />rysie<\/dt><dd class="map-page-value">widać od wejścia</,
  );
  assert.ok(markup.includes(">Najedzone rysie<"));
});

const COOK_PAGES = [
  {
    map: "Zbocze — chata",
    id: "slopeHut",
    opener: "forestCrossroads",
    count: "Do nakarmienia: 3 mieszkańców",
    named: "mieszkańcy",
    bar: "Najedzeni mieszkańcy",
    numbers: "0 / 2 h",
    fact: "120 min najedzeni mieszkańcy",
    streak: "2 h",
    reward: "Nagroda: przepis na pemikan",
  },
  {
    map: "Pustkowie — rozbity wóz",
    id: "wastelandWreck",
    opener: "slopeHut",
    count: "Do nakarmienia: 2 handlarzy",
    named: "handlarze",
    bar: "Najedzeni handlarze",
    numbers: "0 / 6 h",
    fact: "360 min najedzeni handlarze",
    streak: "6 h",
    reward: "Nagroda: przepis na polewkę ziołową",
  },
];

for (const each of COOK_PAGES) {
  // Breaks: a count, a row of „Teren”, a bar or a reward that takes the words of another group or dish.
  test(`the page of „${each.map}”, its bar of the goal and its row in the lists name those fed and its recipe`, () => {
    // decision: D-1094 "The page of a map with those fed (D-1090) says how many there are to feed, as „Do nakarmienia: 2 wędrowców” or „Do nakarmienia: 2 rysie”, and its section „Teren” (D-327) names them as it names a furnace (D-1000), as „wędrowcy — widać od wejścia” or „rysie — widać od wejścia”, in the words of those who are on the map."
    // decision: D-133 "Where the condition asks that those fed on the map stay fed (D-136), a bar named after those on the map, „Najedzeni wędrowcy” or „Najedzone rysie”, stands right after the streak, its numbers in the form of those of the streak."
    const map = MAPS[each.id];
    assert.equal(fedCountLine(map), each.count);
    assert.deepEqual(
      terrainRows(map).filter((row) => row.label === each.named),
      [{ label: each.named, value: "widać od wejścia", note: null }],
    );
    assert.deepEqual(
      goalBars(map).map(({ name, numbers }) => [name, numbers]),
      [
        ["Passa", each.numbers],
        [each.bar, each.numbers],
      ],
    );
    assert.equal(rewardLine(map, []), each.reward);
    const facts = catalogLinesOf(MAPS, REGIONS, {
      solvedMaps: [each.opener],
      query: "",
      view: "postep",
      recordOf: () => null,
    })
      .regions.flatMap((region) => region.rows)
      .find((row) => row.id === each.id)
      .facts.map((fact) => fact.text);
    assert.deepEqual(facts.slice(0, 2), [each.streak, each.fact]);
    const markup = renderToStaticMarkup(
      createElement(MapPage, {
        mapId: each.id,
        solved: false,
        knownItems: [],
        somebody: false,
        record: null,
        side: null,
      }),
    );
    for (const text of [each.count, each.bar, each.reward])
      assert.ok(markup.includes(`>${text}<`), text);
  });
}
