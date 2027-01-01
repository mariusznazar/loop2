// The catalog's pure functions, tested without a browser. Importing the module must not touch the DOM.
// The expected values are written out by hand from the data of the regions and their maps and from the
// rules they follow; a made-up case changes one field of a map that keeps its identifier.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { REGIONS } from "../../dist/browser/sim/data/map-defs.js";
import {
  catalogLines,
  catalogLinesOf,
} from "../../dist/browser/view/catalog-lines.js";

const plain = (text) => ({ text, warning: false });
const warn = (text) => ({ text, warning: true });

// The rows of Las — the open maps' facts as the data gives them: the minutes without fire come from
// the ambient temperature (0 °C on Skraj lasu gives 83, −1 °C on Las 76, −6 °C on Las — głębiej, wataha and matecznik 53).
const edgeRow = {
  id: "forestEdge",
  name: "Skraj lasu",
  solved: false,
  icons: [],
  facts: [plain("8 h"), plain("bez ognia 83 min")],
};
const lairRow = {
  id: "forestLair",
  name: "Las — matecznik",
  solved: false,
  icons: ["bear"],
  facts: [
    plain("10 h"),
    plain("1 do pokonania"),
    warn("⊘ wnosisz 0"),
    plain("bez ognia 53 min"),
  ],
};
// The row of the map whose id is given, among the rows of a region: a case names its map by identifier,
// since the list grows with each rung of the data.
const rowOf = (rows, id) => rows.find((row) => row.id === id);

function input(overrides) {
  return {
    solvedMaps: [],
    query: "",
    view: "postep",
    recordOf: () => null,
    ...overrides,
  };
}

// D-325, D-466: a map whose solving condition asks pieces of an item in the backpack gives, in the old
// game's place, the fact „{n} × {Przedmiot}” — after the streak and the attacks to beat, before what the
// map takes — with the item's name from its data and its first letter capital. Zbocze stands in a region of
// its own, opened by Las — głębiej. A made-up condition on the lair (rope, three pieces) shows that the
// count and the name come from the data, that the fact keeps its place among the other facts, and that the
// record stays last. Catches the fact put after what the map takes or after the record, a lower-case name,
// the stone written into the code, and a map that asks no pieces given the fact.
test("the pieces to hold in the backpack stand as „{n} × {Przedmiot}” after the streak and the attacks to beat, before what the map takes, the name capital and from the data", () => {
  // decision: D-325 "„Co daje” and „Postęp” are lists, „Co daje” of the open maps grouped by the resources they give and „Postęp” of the open maps of each region in the order of the data with an empty place with no name after them for each map not yet opened, a row of either list being a link to `#/mapy/{map}` with the state circle, the name and the short demand of the map."
  const result = catalogLines(
    input({ solvedMaps: ["forestEdge", "forest", "forestDeep"] }),
  );
  assert.deepEqual(
    result.regions.map((region) => region.region),
    ["Las", "Zbocze", "Pustkowie", "Martwa strefa"],
    "each region stands by itself, in the order of the data",
  );
  assert.deepEqual(result.regions[1], {
    region: "Zbocze",
    header: "Zbocze · 0 z 18",
    count: "· 0 z 18",
    rows: [
      {
        id: "slope",
        name: "Zbocze",
        solved: false,
        icons: ["wolf"],
        facts: [
          plain("8 h"),
          plain("10 × Kamień"),
          plain("bez ognia 41 min"),
          plain("krok 8 min"),
        ],
      },
    ],
    empty: 17,
  });
  const ropeData = {
    ...MAPS,
    forestLair: {
      ...MAPS.forestLair,
      solving: {
        streak: 600,
        defeatedAttacks: 1,
        backpackItem: { item: "rope", count: 3 },
      },
    },
  };
  const lair = rowOf(
    catalogLinesOf(
      ropeData,
      REGIONS,
      input({
        solvedMaps: ["forestEdge", "forest", "forestDeep", "forestPack"],
        recordOf: () => 24,
      }),
    ).regions[0].rows,
    "forestLair",
  );
  assert.deepEqual(lair.facts, [
    plain("10 h"),
    plain("1 do pokonania"),
    plain("3 × Sznur"),
    warn("⊘ wnosisz 0"),
    plain("bez ognia 53 min"),
    { text: "niedźwiedź: 24 ze 66", warning: false, role: "text" },
  ]);
});

test("importing the catalog touches no DOM", () => {
  assert.equal(typeof globalThis.document, "undefined");
});

// D-325, D-149: „Postęp” gives each region of the data with its heading and its counter over all its maps
// in the data, a region with no open map included, which holds empty places alone, one for each of its maps
// not yet opened (twenty-five maps of Las, eighteen of Zbocze, seven of Pustkowie and three of Martwa strefa in the data; none of the last three
// is open before Las — głębiej is solved). Catches a region with no open map left out, a counter that
// counts only the open maps, and an empty place counted from the open maps.
test("„Postęp” gives every region of the data with its heading, a region with no open map with empty places alone", () => {
  // decision: D-325 "„Co daje” and „Postęp” are lists, „Co daje” of the open maps grouped by the resources they give and „Postęp” of the open maps of each region in the order of the data with an empty place with no name after them for each map not yet opened, a row of either list being a link to `#/mapy/{map}` with the state circle, the name and the short demand of the map."
  // decision: D-149 "In „Co daje” and „Postęp” such a map has no name and no row, „Postęp” showing an empty place with no name for it, and it counts in the counter of its region (D-325)"
  const result = catalogLines(input({ solvedMaps: [] }));
  assert.equal(result.view, "postep");
  assert.equal(result.counter, "0 rozwiązanych z 1 poznanej");
  assert.deepEqual(result.regions, [
    {
      region: "Las",
      header: "Las · 0 z 25",
      count: "· 0 z 25",
      rows: [edgeRow],
      empty: 24,
    },
    {
      region: "Zbocze",
      header: "Zbocze · 0 z 18",
      count: "· 0 z 18",
      rows: [],
      empty: 18,
    },
    {
      region: "Pustkowie",
      header: "Pustkowie · 0 z 7",
      count: "· 0 z 7",
      rows: [],
      empty: 7,
    },
    {
      region: "Martwa strefa",
      header: "Martwa strefa · 0 z 3",
      count: "· 0 z 3",
      rows: [],
      empty: 3,
    },
  ]);
  assert.equal(result.none, null);
});

// D-325: the facts of a row in the old game's order — the demand in whole hours, what the map
// takes with its „⊘” on the first only, the terrain. Catches a demand in the wrong unit, a „⊘” on each
// line, a zero cap dropped as unset, and the step given where it is the usual one.
test("the facts of a row keep the old order: the demand, what the map takes with the mark on the first, the terrain", () => {
  // decision: D-325 "„Co daje” and „Postęp” are lists, „Co daje” of the open maps grouped by the resources they give and „Postęp” of the open maps of each region in the order of the data with an empty place with no name after them for each map not yet opened, a row of either list being a link to `#/mapy/{map}` with the state circle, the name and the short demand of the map."
  const result = catalogLines(
    input({ solvedMaps: ["forestEdge", "forest", "forestDeep", "forestPack"] }),
  );
  // The rung Las — głębiej II stands before the lair, the jar after it, then Las — wataha II and last Las —
  // wykrot, the last two opened by Las — wataha (D-466); Zbocze, which the same solved maps open, stands in its own region, and so
  // does Pustkowie, which Las opens. The rungs' numbers are not pinned here: they are not settled yet, so the
  // case checks the identifiers and the order only. „Postęp” lists the solved maps among the open ones, in the
  // data's order.
  assert.deepEqual(
    result.regions.map((region) => region.rows.map((row) => row.id)),
    [
      [
        "forestEdge",
        "forest",
        "forestDeep",
        "forestPack",
        "forestDeep2",
        "forestCrossroads",
        "forestLair",
        "forestRavine",
        "forestPack2",
        "forestUprooted",
      ],
      ["slope"],
      ["wasteland"],
      [],
    ],
  );
  const las = result.regions[0].rows;
  assert.deepEqual(rowOf(las, "forestLair"), lairRow);
  // Las — rozstaje: 240 minutes of streak, read in hours, and 240 minutes of those fed, read in minutes as the
  // row of the lists names them (D-133); its minutes without fire are 57 at −5 °C (D-333).
  assert.deepEqual(rowOf(las, "forestCrossroads"), {
    id: "forestCrossroads",
    name: "Las — rozstaje",
    solved: false,
    icons: [],
    facts: [
      plain("4 h"),
      plain("240 min najedzeni wędrowcy"),
      plain("bez ognia 57 min"),
    ],
  });
  assert.deepEqual(
    ["forestEdge", "forest", "forestDeep", "forestPack"].map(
      (id) => rowOf(las, id).facts,
    ),
    [
      [plain("8 h"), plain("bez ognia 83 min")],
      [plain("8 h"), plain("bez ognia 76 min")],
      [plain("9 h"), plain("2 do pokonania"), plain("bez ognia 53 min")],
      [plain("9 h"), plain("6 do pokonania"), plain("bez ognia 53 min")],
    ],
  );
  assert.deepEqual(rowOf(las, "forestDeep").icons, ["fox"]);
  assert.deepEqual(rowOf(las, "forestRavine").icons, ["wolf"]);
  assert.deepEqual(
    ["forestEdge", "forest", "forestDeep", "forestPack"].map(
      (id) => rowOf(las, id).solved,
    ),
    [true, true, true, true],
  );
});

// D-325: the demand reads whole hours, and in minutes where the streak is not a whole number of
// hours; a step other than the usual one (the step most maps give, D-333) is named, with the rest of
// the terrain. Made-up numbers on Skraj lasu. Catches a rounded streak and a step named on every map.
test("a streak that is no whole number of hours reads in minutes, and a step that differs from the usual one is named", () => {
  // decision: D-333 "The usual step is the step most maps' data give, the first of the data's order on a tie"
  const data = {
    ...MAPS,
    forestEdge: { ...MAPS.forestEdge, solving: { streak: 90 }, stepMinutes: 9 },
  };
  const result = catalogLinesOf(data, REGIONS, input({ solvedMaps: [] }));
  assert.deepEqual(result.regions[0].rows[0].facts, [
    plain("90 min"),
    plain("bez ognia 83 min"),
    plain("krok 9 min"),
  ]);
});

// D-325, D-327: a resource that does not renew reads „nie wraca” as a warning, in place of the
// renewal; the tiles that hold it are the density times the tiles, rounded. A row of „Co daje” holds, besides,
// the facts of its map, which are the ones of the row of that map in „Postęp”. Catches a „+1 co” given to such
// a resource, a count that is floored, and a row that lacks the facts line or the attackers' icons.
test("„Co daje” gives the tiles that hold a resource, its stock, and „nie wraca” as a warning where it does not renew, with the facts of the map", () => {
  // decision: D-325 "A row of „Co daje” holds under the name of the map both the line of the facts of the map with its short demand, the same as the row of that map in „Postęp”, and the numbers of the resource of its group, how much of it the map holds and how fast it comes back."
  const data = {
    ...MAPS,
    forestEdge: {
      ...MAPS.forestEdge,
      resources: [{ id: "stick", density: 0.7, stock: 12 }],
    },
  };
  const result = catalogLinesOf(data, REGIONS, input({ view: "coDaje" }));
  assert.deepEqual(result.groups, [
    {
      resource: "stick",
      name: "patyk",
      icon: "stick",
      count: "1 mapa",
      rows: [
        {
          ...edgeRow,
          spread: "≈ 11 z 16 · po 12",
          renewal: { text: "nie wraca", warning: true },
        },
      ],
    },
  ]);
});

// The groups of „Co daje” go by the fewest open maps first, and within a group the solved maps come first;
// the counter counts the resources in reach. Solved Skraj lasu, open Las: moss and fiber (one map each)
// come before stick and berry (two each). The order is the styleguide rule "The screen Mapy", which no
// decision carries; of D-325 the case holds the row of Las under moss, with the line of its facts and the
// numbers of moss on it. Catches a sort
// by the most maps, a group with its open map above the solved one, a count of the wrong resources, and a
// row of „Co daje” without the facts of its map or the numbers of the resource of its group.
test("„Co daje” lists the resource the fewest open maps give first, the solved map first within a group", () => {
  // decision: D-325 "A row of „Co daje” holds under the name of the map both the line of the facts of the map with its short demand, the same as the row of that map in „Postęp”, and the numbers of the resource of its group, how much of it the map holds and how fast it comes back."
  const result = catalogLines(
    input({ view: "coDaje", solvedMaps: ["forestEdge"] }),
  );
  assert.equal(result.counter, "4 zasoby w zasięgu");
  assert.deepEqual(
    result.groups.map((group) => [group.name, group.icon, group.count]),
    [
      ["mech", "moss", "1 mapa"],
      ["włókno", "fiber", "1 mapa"],
      ["patyk", "stick", "2 mapy"],
      ["jagoda", "berry", "2 mapy"],
    ],
  );
  assert.deepEqual(result.groups[0].rows, [
    {
      id: "forest",
      name: "Las",
      solved: false,
      icons: [],
      facts: [plain("8 h"), plain("bez ognia 76 min")],
      spread: "≈ 6 z 16 · po 6",
      renewal: { text: "+1 co 60 min", warning: false },
    },
  ]);
  assert.deepEqual(
    result.groups[2].rows.map((row) => [row.id, row.solved, row.spread]),
    [
      ["forestEdge", true, "≈ 16 z 16 · po 12"],
      ["forest", false, "≈ 11 z 16 · po 12"],
    ],
  );
});

// D-325: a row of „Co daje” holds the line of the facts of its map, the same as the row of that map in
// „Postęp” — the demand, the attacks to beat, what the map takes, the terrain and the record of D-440 where
// the map's data name a creature for it — and the attackers' icons of that row. The relation is the
// requirement; the lair, with its record, is written out. Catches a facts line of „Co daje” that differs from
// the one of „Postęp”, the record left out of „Co daje”, and the icons left out.
test("every row of „Co daje” holds the facts and the icons of the row of its map in „Postęp”, the record of the lair included", () => {
  // decision: D-325 "A row of „Co daje” holds under the name of the map both the line of the facts of the map with its short demand, the same as the row of that map in „Postęp”, and the numbers of the resource of its group, how much of it the map holds and how fast it comes back."
  // decision: D-325 "A map whose data name a creature for the record shows the number of D-440 in its row."
  const open = input({
    solvedMaps: ["forestEdge", "forest", "forestDeep", "forestPack"],
    recordOf: () => 24,
  });
  const postep = catalogLines(open).regions.flatMap((region) => region.rows);
  const rows = catalogLines({ ...open, view: "coDaje" }).groups.flatMap(
    (group) => group.rows,
  );
  assert.ok(rows.length > 5, "a map stands under each resource it holds");
  for (const row of rows) {
    const same = rowOf(postep, row.id);
    assert.deepEqual(row.facts, same.facts, row.id);
    assert.deepEqual(row.icons, same.icons, row.id);
    assert.equal(row.name, same.name, row.id);
    assert.equal(row.solved, same.solved, row.id);
  }
  const lairs = rows.filter((row) => row.id === "forestLair");
  assert.ok(lairs.length > 0, "the lair holds a resource");
  for (const lair of lairs)
    assert.deepEqual(lair.facts, [
      ...lairRow.facts,
      { text: "niedźwiedź: 24 ze 66", warning: false, role: "text" },
    ]);
});

// D-325: the search finds the open maps whose name or whose resource's name holds the text, ignoring
// case, trimmed, and takes a Polish letter for the plain one, „ł” for „l” too: „glebiej” finds
// „głębiej”. An empty text finds all. Catches a search that tells a Polish letter from the plain one,
// one that does not trim, and one that finds a closed map.
test("the search finds open maps by name or resource, ignoring case, trimmed, with Polish letters taken for plain ones", () => {
  // decision: D-325 "The search finds the open maps by a fragment of the name of the map or of a resource, each Polish letter taken for plain, „ł” for „l”: in „Co daje” and „Postęp” the lists keep only the rows it finds, and in „Krainy” each circle it does not find stands dimmed."
  const solved = ["forestEdge", "forest"];
  const none = catalogLines(input({ solvedMaps: solved, query: "glebiejx" }));
  assert.deepEqual(none.regions, []);
  assert.equal(none.none, "Nic nie pasuje do „glebiejx”.");
  for (const query of ["  GŁĘBIEJ ", "glebiej"]) {
    const found = catalogLines(input({ solvedMaps: solved, query }));
    assert.equal(found.none, null);
    assert.deepEqual(
      found.regions.map((region) => region.rows.map((row) => row.id)),
      [["forestDeep"]],
      "a region the search finds no map in does not stand, Zbocze and Pustkowie with their empty places too",
    );
  }
  const all = catalogLines(input({ solvedMaps: [], query: "   " }));
  assert.deepEqual(all.regions[0].rows, [edgeRow]);
  assert.equal(all.none, null);
});

// D-325: the search finds a map by the name of its resource, and „Co daje” keeps only a group whose
// resource's name holds the text, with every map of that group; a map found by its own name stands in each
// group of its resources, and a group left with no row does not stand. Catches a group that lists maps whose
// name does not hold the text and whose resource name is another, a map found by its name that stands in one
// group alone, and a group left standing with no row.
test("the search by a resource's name keeps that resource's group and no other, and the search by a map's name keeps the map in each of its groups", () => {
  // decision: D-325 "The search finds the open maps by a fragment of the name of the map or of a resource, each Polish letter taken for plain, „ł” for „l”: in „Co daje” and „Postęp” the lists keep only the rows it finds, and in „Krainy” each circle it does not find stands dimmed."
  const result = catalogLines(
    input({ view: "coDaje", solvedMaps: [], query: "jagoda" }),
  );
  assert.deepEqual(
    result.groups.map((group) => [group.name, group.rows.map((row) => row.id)]),
    [["jagoda", ["forestEdge"]]],
  );
  const byName = catalogLines(
    input({ view: "coDaje", solvedMaps: [], query: "skraj" }),
  );
  assert.deepEqual(
    byName.groups.map((group) => [group.name, group.rows.map((row) => row.id)]),
    [
      ["patyk", ["forestEdge"]],
      ["jagoda", ["forestEdge"]],
    ],
  );
  const none = catalogLines(input({ view: "coDaje", query: "xyz" }));
  assert.deepEqual(none.groups, []);
  assert.equal(none.none, "Nic nie pasuje do „xyz”.");
});

// D-325: „Postęp” gives per region the open maps and one empty place with no name for each map not
// yet opened, none while a search is typed, and while a search is typed a region it finds no map in does
// not stand. Catches empty places counted from the open maps, or shown during a search, and a region
// with no found map left standing.
test("„Postęp” gives an empty place for each map not yet opened, and none while a search is typed", () => {
  // decision: D-325 "„Co daje” and „Postęp” are lists, „Co daje” of the open maps grouped by the resources they give and „Postęp” of the open maps of each region in the order of the data with an empty place with no name after them for each map not yet opened, a row of either list being a link to `#/mapy/{map}` with the state circle, the name and the short demand of the map."
  // decision: D-149 "In „Co daje” and „Postęp” such a map has no name and no row, „Postęp” showing an empty place with no name for it, and it counts in the counter of its region (D-325)"
  const searched = catalogLines(input({ solvedMaps: [], query: "skraj" }));
  assert.deepEqual(searched.regions, [
    {
      region: "Las",
      header: "Las · 0 z 25",
      count: "· 0 z 25",
      rows: [edgeRow],
      empty: 0,
    },
  ]);
});

// D-466: the three rungs of Las — głębiej stand in the data's order, after Las — wataha, with the fourth of
// them open once the third is solved; then Las — matecznik and the jar, then Las — wataha II, and last Las —
// wykrot, which Las — wataha opens too and which stands after the line of rungs of Las — wataha II. „Postęp” shows every open map of the data in that
// order, so the case takes it there. Zbocze, which Las — głębiej opens, stands in its region of its own.
// Catches a rung put right after its opener, or at the end of the region, a rung whose opener is not the one
// before it, the jar before the lair, Las — wataha II put before the jar, Las — wykrot put before Las —
// wataha II, and Zbocze counted in Las.
test("„Postęp” shows the rungs of Las in the data's order: Las — głębiej II to IV after Las — wataha, then the lair, the jar, Las — wataha II and Las — wykrot, and Zbocze in its region", () => {
  // decision: D-466 "A new map stands in the order of the game maps' data right after the last map that the map opening it already opens"
  const postep = catalogLines(
    input({
      view: "postep",
      solvedMaps: [
        "forestEdge",
        "forest",
        "forestDeep",
        "forestPack",
        "forestDeep2",
        "forestDeep3",
      ],
    }),
  );
  assert.equal(postep.counter, "6 rozwiązanych z 14 poznanych");
  assert.equal(postep.regions[0].header, "Las · 6 z 25");
  assert.equal(
    postep.regions[0].empty,
    13,
    "the thirteen maps not yet opened, Las — wyręb included, which stands after Las — głębiej IV, not solved, so it is not opened, and the two orders of Las, which Zbocze opens, each with its rung, Las — młodnik, which one of them opens, and the three maps after Las — wataha III",
  );
  assert.deepEqual(
    postep.regions[0].rows.map((row) => [row.id, row.solved]),
    [
      ["forestEdge", true],
      ["forest", true],
      ["forestDeep", true],
      ["forestPack", true],
      ["forestDeep2", true],
      ["forestDeep3", true],
      ["forestDeep4", false],
      ["forestCrossroads", false],
      ["forestLair", false],
      ["forestRavine", false],
      ["forestPack2", false],
      ["forestUprooted", false],
    ],
  );
  assert.equal(postep.regions[1].header, "Zbocze · 0 z 18");
  assert.deepEqual(
    postep.regions[1].rows.map((row) => [row.id, row.solved]),
    [["slope", false]],
  );
  assert.equal(
    postep.regions[1].empty,
    17,
    "the seventeen maps of Zbocze not yet opened: Zbocze — grań stands after Zbocze, which is not solved, so it is not opened",
  );
  assert.equal(postep.regions[2].header, "Pustkowie · 0 z 7");
  assert.deepEqual(
    postep.regions[2].rows.map((row) => [row.id, row.solved]),
    [["wasteland", false]],
  );
  assert.equal(
    postep.regions[2].empty,
    6,
    "the six maps of Pustkowie not yet opened: Pustkowie — legowisko stands after Pustkowie, which is not solved",
  );
  assert.deepEqual(
    [postep.regions[3].header, postep.regions[3].rows, postep.regions[3].empty],
    ["Martwa strefa · 0 z 3", [], 3],
    "Martwa strefa opens after Las — jar, which is not solved",
  );
});

// D-466: the three walls stand in their regions right after the map each opens, in the data's order:
// Las — wyręb after Las — głębiej IV, Pustkowie — legowisko after Pustkowie, Zbocze — grań after Zbocze.
// With each opener solved, the walls, Martwa strefa, which Las — jar opens, and the four order maps of the craftsman
// that Zbocze opens, stand on „Postęp” as open maps; the empty places left are the maps not yet opened of each
// region: nine in Las, eleven in Zbocze (Zbocze — żleb and Zbocze — hala, which slope opens, among its open maps), four in Pustkowie and two in Martwa strefa. Catches a wall or an order put at the end of
// its region where D-466 puts it elsewhere, or in another region.
// The opening after the wrong map is caught by the rung test above, which counts the empty places.
test("„Postęp” shows the three walls in their regions, each right after its opener, in the data's order", () => {
  // decision: D-466 "A new map stands in the order of the game maps' data right after the last map that the map opening it already opens"
  const postep = catalogLines(
    input({
      view: "postep",
      solvedMaps: [
        "forestEdge",
        "forest",
        "forestDeep",
        "forestPack",
        "forestDeep2",
        "forestDeep3",
        "forestDeep4",
        "slope",
        "wasteland",
        "forestLair",
        "forestRavine",
      ],
    }),
  );
  assert.equal(postep.counter, "11 rozwiązanych z 27 poznanych");
  assert.deepEqual(
    postep.regions.map((region) => region.header),
    [
      "Las · 9 z 25",
      "Zbocze · 1 z 18",
      "Pustkowie · 1 z 7",
      "Martwa strefa · 0 z 3",
    ],
  );
  assert.deepEqual(
    postep.regions.map((region) => [region.region, region.count]),
    [
      ["Las", "· 9 z 25"],
      ["Zbocze", "· 1 z 18"],
      ["Pustkowie", "· 1 z 7"],
      ["Martwa strefa", "· 0 z 3"],
    ],
  );
  assert.deepEqual(
    postep.regions.map((region) => region.rows.map((row) => row.id)),
    [
      [
        "forestEdge",
        "forest",
        "forestDeep",
        "forestPack",
        "forestDeep2",
        "forestDeep3",
        "forestDeep4",
        "forestClearcut",
        "forestCrossroads",
        "forestGlade",
        "forestWolfTrail",
        "forestLair",
        "forestRavine",
        "forestRavine2",
        "forestPack2",
        "forestUprooted",
      ],
      [
        "slope",
        "slopeRidge",
        "slope2",
        "slopeScree",
        "slopePass",
        "slopeGully",
        "slopeAlp",
      ],
      ["wasteland", "wastelandDen", "wasteland2"],
      ["deadZone"],
    ],
  );
  assert.deepEqual(
    postep.regions.map((region) => region.empty),
    [9, 11, 4, 2],
  );
});

// D-1351: Zbocze — chata stands in Zbocze after Zbocze III and before Zbocze — rumowisko, and Pustkowie — rozbity
// wóz in Pustkowie after Pustkowie III. Every map around them in the data is open in the case, so a place of
// either elsewhere in its region shows. Catches a map shown before its opener is solved or not shown after it,
// one in another region, and one at the end of the maps of its region.
test("„Postęp” shows Zbocze — chata once Las — rozstaje is solved and Pustkowie — rozbity wóz once Zbocze — chata is, each in its region in the data's order", () => {
  // decision: D-1351 "The solving of „Las — rozstaje” opens „Zbocze — chata”, and that of „Zbocze — chata” opens „Pustkowie — rozbity wóz”."
  // decision: D-1351 "In the order of the game maps' data „Zbocze — chata” stands right after „Las — rozstaje”, and „Pustkowie — rozbity wóz” right after „Zbocze — chata” and before „Las — polana”, as D-466 orders them."
  const before = [
    "forestEdge",
    "forest",
    "forestDeep",
    "slope",
    "slope2",
    "wasteland",
    "wasteland2",
  ];
  const idsOf = (solvedMaps) =>
    catalogLines(input({ solvedMaps }))
      .regions.slice(1, 3)
      .map((region) => region.rows.map((row) => row.id));
  const slopeStart = ["slope", "slopeRidge", "slope2", "slope3"];
  const slopeRest = ["slopeScree", "slopePass", "slopeGully", "slopeAlp"];
  const wasteland = ["wasteland", "wastelandDen", "wasteland2", "wasteland3"];
  assert.deepEqual(idsOf(before), [[...slopeStart, ...slopeRest], wasteland]);
  assert.deepEqual(idsOf([...before, "forestCrossroads"]), [
    [...slopeStart, "slopeHut", ...slopeRest],
    wasteland,
  ]);
  assert.deepEqual(idsOf([...before, "forestCrossroads", "slopeHut"]), [
    [...slopeStart, "slopeHut", ...slopeRest],
    [...wasteland, "wastelandWreck"],
  ]);
});

// D-325: the short demand of an order map and of its rung is its streak and the pieces to make on it, with the
// item's name from its data, or the kit's name where it asks several items. Catches an order of the data whose
// row lacks the pieces, names another item or count, or lists the items of the kit, and a rung that keeps the
// count of the map it grows from or drops its streak.
test("the rows of the four order maps of the craftsman that Zbocze opens and of their rungs read their streak and then what is to be made on them", () => {
  // decision: D-325 "„Co daje” and „Postęp” are lists, „Co daje” of the open maps grouped by the resources they give and „Postęp” of the open maps of each region in the order of the data with an empty place with no name after them for each map not yet opened, a row of either list being a link to `#/mapy/{map}` with the state circle, the name and the short demand of the map."
  const rows = catalogLines(
    input({
      solvedMaps: [
        "forestEdge",
        "forest",
        "forestDeep",
        "slope",
        "forestGlade",
        "slopeScree",
        "slopePass",
        "forestWolfTrail",
      ],
    }),
  ).regions.flatMap((region) => region.rows);
  assert.deepEqual(
    [
      "forestGlade",
      "forestGlade2",
      "slopeScree",
      "slopeScree2",
      "slopePass",
      "slopePass2",
      "forestWolfTrail",
      "forestWolfTrail2",
    ].map((id) => rowOf(rows, id).facts.slice(0, 2)),
    [
      [plain("4 h"), plain("8 × Sznur do zrobienia")],
      [plain("4 h"), plain("9 × Sznur do zrobienia")],
      [plain("4 h"), plain("4 × Toporek do zrobienia")],
      [plain("4 h"), plain("5 × Toporek do zrobienia")],
      [plain("4 h"), plain("komplet do zrobienia")],
      [plain("4 h"), plain("komplet do zrobienia")],
      [plain("4 h"), plain("5 × Nóż z kła do zrobienia")],
      [plain("4 h"), plain("6 × Nóż z kła do zrobienia")],
    ],
  );
});

// D-325: a region of the list given that holds no map in the data stands nowhere, with no heading over
// nothing, while the regions that hold maps stand whether they hold an open map or not. Catches a heading
// drawn over a region that has no map at all.
test("a region that holds no map in the data stands nowhere", () => {
  // decision: D-325 "„Co daje” and „Postęp” are lists, „Co daje” of the open maps grouped by the resources they give and „Postęp” of the open maps of each region in the order of the data with an empty place with no name after them for each map not yet opened, a row of either list being a link to `#/mapy/{map}` with the state circle, the name and the short demand of the map."
  const result = catalogLinesOf(
    MAPS,
    ["Las", "Inne"],
    input({ solvedMaps: ["forestEdge"] }),
  );
  assert.deepEqual(
    result.regions.map((region) => region.region),
    ["Las"],
  );
});

// D-325, D-440: the record stands among the facts of the row of the map whose data name a creature for
// it, last, as „{creature}: {n} z(e) {health}” in the role text, and nowhere before it exists. Catches a
// record in another place of the facts, one with no role of its own, and one drawn as „0” where none
// stands.
test("the record stands last among the facts of the row of the map that names a creature for it, with the creature's name and health from the data", () => {
  // decision: D-325 "A map whose data name a creature for the record shows the number of D-440 in its row."
  const open = input({
    solvedMaps: ["forestEdge", "forest", "forestDeep", "forestPack"],
  });
  const lairOf = (result) => rowOf(result.regions[0].rows, "forestLair");
  // The bear's health, 66, is the one of creatures.ts (D-1240). „ze 66”, not „z 66”: the number starts with
  // „sze”, so the rule of the screen Mapy (styleguide) gives „ze”.
  const withRecord = lairOf(catalogLines({ ...open, recordOf: () => 24 }));
  assert.deepEqual(withRecord.facts, [
    ...lairRow.facts,
    { text: "niedźwiedź: 24 ze 66", warning: false, role: "text" },
  ]);
  assert.deepEqual(
    lairOf(catalogLines({ ...open, recordOf: () => 0 })).facts.at(-1),
    { text: "niedźwiedź: 0 ze 66", warning: false, role: "text" },
    "a record of 0 after a judging that took nothing stands",
  );
  assert.deepEqual(
    lairOf(catalogLines(open)).facts,
    lairRow.facts,
    "no record, no fact and no „0”",
  );
  // A made-up creature for the record gives its own name and health, whatever the bear's are.
  const wolfData = {
    ...MAPS,
    forestLair: { ...MAPS.forestLair, recordCreature: "wolf" },
  };
  assert.equal(
    lairOf(
      catalogLinesOf(wolfData, REGIONS, { ...open, recordOf: () => 7 }),
    ).facts.at(-1).text,
    "wilk: 7 z 24",
  );
});

// D-325, D-440: the catalog asks for the record of a map only where its data name a creature for it, so
// no other row can show a number the cache holds under another map. Catches a row that shows a record
// for every map, and a lair whose data name no creature that shows one all the same.
test("the record is asked for only the map whose data name a creature for it, and a map that names none shows none", () => {
  // decision: D-325 "A map whose data name a creature for the record shows the number of D-440 in its row."
  const open = input({
    solvedMaps: ["forestEdge", "forest", "forestDeep", "forestPack"],
  });
  const asked = [];
  const everywhere = (mapId) => {
    asked.push(mapId);
    return 24;
  };
  const result = catalogLines({ ...open, recordOf: everywhere });
  const rows = result.regions[0].rows;
  assert.deepEqual(asked, ["forestLair"]);
  assert.deepEqual(
    rows
      .filter((row) => row.facts.some((fact) => fact.role === "text"))
      .map((row) => row.id),
    ["forestLair"],
  );
  const none = {
    ...MAPS,
    forestLair: { ...MAPS.forestLair, recordCreature: undefined },
  };
  const unnamed = catalogLinesOf(none, REGIONS, {
    ...open,
    recordOf: () => 24,
  });
  assert.deepEqual(
    rowOf(unnamed.regions[0].rows, "forestLair").facts,
    lairRow.facts,
  );
});

// D-325: the counter of „Postęp” declines by its number, as the counters of the screen Wiedza do (D-416): the
// open maps are „z 1 poznanej”, „z 2 poznanych”, and the solved ones „1 rozwiązana”, „2 rozwiązane”,
// „5 rozwiązanych”. The cases give one to twelve open maps; the rule for 12 and 22 is the shared one, tested in
// counted-name.test.mjs. Catches a „z 1 poznanych” and a „1 rozwiązanych”.
test("the counter of „Postęp” declines the open maps and the solved ones by their number", () => {
  // decision: D-416 "The counters of the screen decline by the number, as in loop: „1 drzewo”, „3 drzewa”, „8 drzew”, „1 gałąź”, „3 gałęzie”, „1 stopień”, „3 stopnie”"
  // decision: D-149 "In „Co daje” and „Postęp” such a map has no name and no row, „Postęp” showing an empty place with no name for it, and it counts in the counter of its region (D-325)"
  const cases = [
    [[], "0 rozwiązanych z 1 poznanej"],
    [["forestEdge"], "1 rozwiązana z 2 poznanych"],
    [["forestEdge", "forest"], "2 rozwiązane z 4 poznanych"],
    [["forestEdge", "forest", "forestDeep"], "3 rozwiązane z 8 poznanych"],
    [
      ["forestEdge", "forest", "forestDeep", "forestPack"],
      "4 rozwiązane z 12 poznanych",
    ],
  ];
  for (const [solvedMaps, postep] of cases)
    assert.equal(catalogLines(input({ solvedMaps })).counter, postep);
});

// D-325: Zbocze — żleb, opened by Zbocze, asks four hours without a change of the program and eight ore
// extracted on the map, and its rung Zbocze — żleb II, opened by it, asks nine of them with the same streak.
// Both stand in Zbocze's region, the rung after its opener. Their rows read the ore as „{n} × Ruda do
// wydobycia”, after the streak and before the terrain, as the other pieces do; the terrain is the opener's
// (−11 °C and, on the rung, −12 °C give 39 and 37 minutes without fire, the step of 8 minutes is the opener's). Catches the count of the
// other map, the ore fact put before the streak or after the terrain, and a rung row that keeps the count of
// its opener.
test("Zbocze — żleb and its rung Zbocze — żleb II hold „{n} × Ruda do wydobycia” among their facts, after the streak and before the terrain", () => {
  // decision: D-325 "„Co daje” and „Postęp” are lists, „Co daje” of the open maps grouped by the resources they give and „Postęp” of the open maps of each region in the order of the data with an empty place with no name after them for each map not yet opened, a row of either list being a link to `#/mapy/{map}` with the state circle, the name and the short demand of the map."
  const opened = input({
    solvedMaps: ["forestEdge", "forest", "forestDeep", "slope"],
  });
  const gully = rowOf(catalogLines(opened).regions[1].rows, "slopeGully");
  assert.deepEqual(gully.facts, [
    plain("4 h"),
    plain("8 × Ruda do wydobycia"),
    plain("bez ognia 39 min"),
    plain("krok 8 min"),
  ]);
  const rung = input({
    solvedMaps: ["forestEdge", "forest", "forestDeep", "slope", "slopeGully"],
  });
  const rungRow = rowOf(catalogLines(rung).regions[1].rows, "slopeGully2");
  assert.deepEqual(rungRow.facts, [
    plain("4 h"),
    plain("9 × Ruda do wydobycia"),
    plain("bez ognia 37 min"),
    plain("krok 8 min"),
  ]);
  assert.equal(rungRow.name, "Zbocze — żleb II");
});

// D-997, D-325: Zbocze — stary piec, which Zbocze — żleb opens, asks a streak of 240 minutes and one sword made
// there. Its row stands in Zbocze after the rung Zbocze — żleb II and Zbocze — hala, and reads the streak as 4 h, then the sword,
// then the terrain, its own air of −10 °C and Zbocze's step of 8 minutes, with the wolf's icon. Catches the map
// open before Zbocze — żleb is solved, the row put before the rung, a streak of another length, and the sword
// left out of the row or read as pieces to hold.
test("Zbocze — stary piec opens with Zbocze — żleb and its row reads the streak of 4 h and the sword to make", () => {
  // decision: D-325 "„Co daje” and „Postęp” are lists, „Co daje” of the open maps grouped by the resources they give and „Postęp” of the open maps of each region in the order of the data with an empty place with no name after them for each map not yet opened, a row of either list being a link to `#/mapy/{map}` with the state circle, the name and the short demand of the map."
  // decision: D-466 "Zbocze — stary piec, which Zbocze — żleb opens, stands after Zbocze — żleb II, the rung that Zbocze — żleb opened before it, right after Zbocze — hala, and before Las — matecznik."
  const solved = ["forestEdge", "forest", "forestDeep", "slope"];
  const before = catalogLines(input({ solvedMaps: solved })).regions[1].rows;
  assert.equal(rowOf(before, "slopeFurnace"), undefined);
  const rows = catalogLines(input({ solvedMaps: [...solved, "slopeGully"] }))
    .regions[1].rows;
  assert.deepEqual(
    rows.slice(-3).map((row) => row.id),
    ["slopeGully2", "slopeAlp", "slopeFurnace"],
  );
  assert.deepEqual(rows.at(-1), {
    id: "slopeFurnace",
    name: "Zbocze — stary piec",
    solved: false,
    icons: ["wolf"],
    facts: [
      plain("4 h"),
      plain("1 × Miecz do zrobienia"),
      plain("bez ognia 41 min"),
      plain("krok 8 min"),
    ],
  });
});

// D-325, D-133, D-466: Las — rozstaje, which Las — głębiej opens, is open once that map is solved, and it holds moss
// on its 25 tiles: 0.4 × 25 = 10 tiles, the stock 6 and the renewal of 60 minutes. Its row in „Co daje” carries the
// facts of its map, the requirement of those fed named beside the streak, and the numbers of moss on it. Catches
// a row of the rung left out of its group, a count taken on the wrong grid, and a requirement named as the streak.
test("„Co daje” holds Las — rozstaje under moss with the facts of its map, the fed named beside the streak, and the numbers of moss on it", () => {
  // decision: D-133 "The row of such a map in the lists of the screen Mapy names the requirement beside the streak, as „240 min najedzeni wędrowcy” or „360 min najedzone rysie”."
  // decision: D-325 "A row of „Co daje” holds under the name of the map both the line of the facts of the map with its short demand, the same as the row of that map in „Postęp”, and the numbers of the resource of its group, how much of it the map holds and how fast it comes back."
  const result = catalogLines(
    input({
      view: "coDaje",
      solvedMaps: ["forestEdge", "forest", "forestDeep"],
    }),
  );
  const moss = result.groups.find((group) => group.name === "mech");
  assert.ok(moss, "moss stands in reach of the open maps");
  assert.deepEqual(rowOf(moss.rows, "forestCrossroads"), {
    id: "forestCrossroads",
    name: "Las — rozstaje",
    solved: false,
    icons: [],
    facts: [
      plain("4 h"),
      plain("240 min najedzeni wędrowcy"),
      plain("bez ognia 57 min"),
    ],
    spread: "≈ 10 z 25 · po 6",
    renewal: { text: "+1 co 60 min", warning: false },
  });
});
