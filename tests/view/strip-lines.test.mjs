// The strip of each region on the screen Mapy, as pure functions, tested without a browser. The
// expected values are written out here from the maps' data and the geometry of the decisions; the
// module's own arithmetic is not repeated in the test.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  countBeyondRightEdge,
  somebodyBeyond,
  stripLines,
} from "../../dist/browser/view/strip-lines.js";

const TOTAL_MAPS = Object.keys(MAPS).length;

// The first three maps of Las, which the cases solve; the rest of the data stands unsolved.
const LAS_START = ["forestEdge", "forest", "forestDeep"];

// The archetypes a player knows before meeting anyone: the one the game creates.
const KNOWN = ["elementalMage"];

// The archetypes of a player who has met the cook on Las — głębiej, the map of LAS_START solved.
const KNOWS_COOK = ["elementalMage", "cook"];

// The map of the strip of Pustkowie that a case solves, with its opener solved before it.
const PUSTKOWIE_SOLVED = [
  "forestEdge",
  "forest",
  "wasteland",
  "wastelandDen",
  "wastelandDen2",
  "wasteland2",
  "wasteland3",
];

/** The region's strip out of a result, by its name. */
function regionOf(lines, region) {
  const strip = lines.regions.find((entry) => entry.region === region);
  assert.ok(strip, `no strip of the region ${region}`);
  return strip;
}

test("the regions stand in the order of the game's regions, each with its maps in the data's order", () => {
  const lines = stripLines([], "computer", KNOWN);
  assert.deepEqual(
    lines.regions.map((strip) => strip.region),
    ["Las", "Zbocze", "Pustkowie", "Martwa strefa"],
  );
  assert.deepEqual(
    regionOf(lines, "Las").circles.map((circle) => circle.id),
    [
      "forestEdge",
      "forest",
      "forestDeep",
      "forestPack",
      "forestDeep2",
      "forestDeep3",
      "forestDeep4",
      "forestClearcut",
      "forestClearcut2",
      "forestCrossroads",
      "forestGlade",
      "forestGlade2",
      "forestSaplings",
      "forestWolfTrail",
      "forestWolfTrail2",
      "forestLair",
      "forestRavine",
      "forestRavine2",
      "forestRavine3",
      "forestPack2",
      "forestPack3",
      "forestUprooted",
      "forestHunt",
      "forestThreeBears",
      "forestHides",
    ],
  );
});

// The circles of Las with KNOWS_COOK, the first three solved: the data of each, written out by hand.
const LAS_CIRCLES_KNOWS_COOK = [
  {
    id: "forestEdge",
    state: "solved",
    name: "Skraj lasu",
    icon: null,
    condition: null,
    somebody: false,
    x: 80,
    y: 72,
  },
  {
    id: "forest",
    state: "solved",
    name: "Las",
    icon: null,
    condition: null,
    somebody: false,
    x: 220,
    y: 124,
  },
  {
    id: "forestDeep",
    state: "solved",
    name: "Las — głębiej",
    icon: null,
    condition: null,
    somebody: false,
    x: 360,
    y: 72,
  },
  {
    id: "forestPack",
    state: "waiting",
    name: "Las — wataha",
    icon: "wolf",
    condition: null,
    somebody: false,
    x: 500,
    y: 124,
  },
  {
    id: "forestDeep2",
    state: "waiting",
    name: "Las — głębiej II",
    icon: "fox",
    condition: null,
    somebody: false,
    x: 640,
    y: 72,
  },
  {
    id: "forestDeep3",
    state: "padlock",
    name: null,
    icon: null,
    condition: "? · po: Las — głębiej II",
    somebody: false,
    x: 780,
    y: 124,
  },
  {
    id: "forestDeep4",
    state: "padlock",
    name: null,
    icon: null,
    condition: "?",
    somebody: false,
    x: 920,
    y: 72,
  },
  {
    id: "forestClearcut",
    state: "padlock",
    name: null,
    icon: null,
    condition: "?",
    somebody: false,
    x: 1060,
    y: 124,
  },
  {
    id: "forestClearcut2",
    state: "padlock",
    name: null,
    icon: null,
    condition: "?",
    somebody: false,
    x: 1200,
    y: 72,
  },
  {
    id: "forestCrossroads",
    state: "waiting",
    name: "Las — rozstaje",
    icon: null,
    condition: null,
    somebody: false,
    x: 1340,
    y: 124,
  },
  {
    id: "forestGlade",
    state: "padlock",
    name: null,
    icon: null,
    condition: "? · po: Zbocze",
    somebody: false,
    x: 1480,
    y: 72,
  },
  {
    id: "forestGlade2",
    state: "padlock",
    name: null,
    icon: null,
    condition: "?",
    somebody: false,
    x: 1620,
    y: 124,
  },
  {
    id: "forestSaplings",
    state: "padlock",
    name: null,
    icon: null,
    condition: "?",
    somebody: false,
    x: 1760,
    y: 72,
  },
  {
    id: "forestWolfTrail",
    state: "padlock",
    name: null,
    icon: null,
    condition: "? · po: Zbocze",
    somebody: false,
    x: 1900,
    y: 124,
  },
  {
    id: "forestWolfTrail2",
    state: "padlock",
    name: null,
    icon: null,
    condition: "?",
    somebody: false,
    x: 2040,
    y: 72,
  },
  {
    id: "forestLair",
    state: "padlock",
    name: null,
    icon: null,
    condition: "? · po: Las — wataha",
    somebody: false,
    x: 2180,
    y: 124,
  },
  {
    id: "forestRavine",
    state: "padlock",
    name: null,
    icon: null,
    condition: "? · po: Las — wataha",
    somebody: false,
    x: 2320,
    y: 72,
  },
  {
    id: "forestRavine2",
    state: "padlock",
    name: null,
    icon: null,
    condition: "?",
    somebody: false,
    x: 2460,
    y: 124,
  },
  {
    id: "forestRavine3",
    state: "padlock",
    name: null,
    icon: null,
    condition: "?",
    somebody: false,
    x: 2600,
    y: 72,
  },
  {
    id: "forestPack2",
    state: "padlock",
    name: null,
    icon: null,
    condition: "? · po: Las — wataha",
    somebody: false,
    x: 2740,
    y: 124,
  },
  {
    id: "forestPack3",
    state: "padlock",
    name: null,
    icon: null,
    condition: "?",
    somebody: false,
    x: 2880,
    y: 72,
  },
  {
    id: "forestUprooted",
    state: "padlock",
    name: null,
    icon: null,
    condition: "? · po: Las — wataha",
    somebody: false,
    x: 3020,
    y: 124,
  },
  {
    id: "forestHunt",
    state: "padlock",
    name: null,
    icon: null,
    condition: "?",
    somebody: false,
    x: 3160,
    y: 72,
  },
  {
    id: "forestThreeBears",
    state: "padlock",
    name: null,
    icon: null,
    condition: "?",
    somebody: false,
    x: 3300,
    y: 124,
  },
  {
    id: "forestHides",
    state: "padlock",
    name: null,
    icon: null,
    condition: "?",
    somebody: false,
    x: 3440,
    y: 72,
  },
];

// decision: D-331 "On the strip of a region in the tab „Krainy” of the screen Mapy the maps of the region stand as circles"
// decision: D-149 "A map whose opening map is still unsolved stands on the strip of its region in the tab „Krainy” as a circle"
// decision: D-134 "From the first completion of a map by any of the player's characters, the screen Mapy shows that map as solved"
test("each circle is solved, waiting or a padlock, with the name, the icon, the condition and the centre the data and the layout give", () => {
  const las = regionOf(stripLines(LAS_START, "computer", KNOWS_COOK), "Las");
  assert.deepEqual(las.circles, LAS_CIRCLES_KNOWS_COOK);
});

test("a region's counter counts every map of the data, the share is its solved part in percent, and the strip is as wide as its circles stand", () => {
  const las = regionOf(stripLines(LAS_START, "computer", KNOWN), "Las");
  assert.equal(las.solved, 3);
  assert.equal(las.total, 25);
  assert.equal(las.share, 300 / 25);
  assert.equal(las.dimmed, false);
  assert.equal(las.width, 3520);
});

// decision: D-331 "It opens so when the player enters the screen Mapy from another screen"
test("a strip opens at its first waiting map, and a strip where none waits at its last solved map", () => {
  const lines = stripLines(LAS_START, "computer", KNOWN);
  assert.equal(regionOf(lines, "Las").openAt, "forestPack");
  assert.equal(regionOf(lines, "Zbocze").openAt, "slope");
  const pustkowie = regionOf(
    stripLines(PUSTKOWIE_SOLVED, "phone", KNOWN),
    "Pustkowie",
  );
  assert.equal(pustkowie.openAt, "wasteland3");
});

// decision: D-149 "A map whose opening map is still unsolved stands on the strip of its region in the tab „Krainy” as a circle"
test("a region's circles of a solved opening map wait, and those after an unsolved one stand as padlocks with the condition that names it", () => {
  const zbocze = regionOf(stripLines(LAS_START, "computer", KNOWN), "Zbocze");
  assert.deepEqual(zbocze.circles, [
    {
      id: "slope",
      state: "waiting",
      name: "Zbocze",
      icon: "wolf",
      condition: null,
      somebody: true,
      x: 80,
      y: 72,
    },
    {
      id: "slopeRidge",
      state: "padlock",
      name: null,
      icon: null,
      condition: "? · po: Zbocze",
      somebody: false,
      x: 220,
      y: 124,
    },
    {
      id: "slopeRidge2",
      state: "padlock",
      name: null,
      icon: null,
      condition: "?",
      somebody: false,
      x: 360,
      y: 72,
    },
    {
      id: "slopeRidge3",
      state: "padlock",
      name: null,
      icon: null,
      condition: "?",
      somebody: false,
      x: 500,
      y: 124,
    },
    {
      id: "slope2",
      state: "padlock",
      name: null,
      icon: null,
      condition: "? · po: Zbocze",
      somebody: false,
      x: 640,
      y: 72,
    },
    {
      id: "slope3",
      state: "padlock",
      name: null,
      icon: null,
      condition: "?",
      somebody: false,
      x: 780,
      y: 124,
    },
    {
      id: "slopeHut",
      state: "padlock",
      name: null,
      icon: null,
      condition: "? · po: Las — rozstaje",
      somebody: false,
      x: 920,
      y: 72,
    },
    {
      id: "slopeScree",
      state: "padlock",
      name: null,
      icon: null,
      condition: "? · po: Zbocze",
      somebody: false,
      x: 1060,
      y: 124,
    },
    {
      id: "slopeScree2",
      state: "padlock",
      name: null,
      icon: null,
      condition: "?",
      somebody: false,
      x: 1200,
      y: 72,
    },
    {
      id: "slopePass",
      state: "padlock",
      name: null,
      icon: null,
      condition: "? · po: Zbocze",
      somebody: false,
      x: 1340,
      y: 124,
    },
    {
      id: "slopePass2",
      state: "padlock",
      name: null,
      icon: null,
      condition: "?",
      somebody: false,
      x: 1480,
      y: 72,
    },
    {
      id: "slopeGully",
      state: "padlock",
      name: null,
      icon: null,
      condition: "? · po: Zbocze",
      somebody: false,
      x: 1620,
      y: 124,
    },
    {
      id: "slopeGully2",
      state: "padlock",
      name: null,
      icon: null,
      condition: "?",
      somebody: false,
      x: 1760,
      y: 72,
    },
    {
      id: "slopeAlp",
      state: "padlock",
      name: null,
      icon: null,
      condition: "? · po: Zbocze",
      somebody: false,
      x: 1900,
      y: 124,
    },
    {
      id: "slopeFurnace",
      state: "padlock",
      name: null,
      icon: null,
      condition: "?",
      somebody: false,
      x: 2040,
      y: 72,
    },
    {
      id: "slopeLong",
      state: "padlock",
      name: null,
      icon: null,
      condition: "?",
      somebody: false,
      x: 2180,
      y: 124,
    },
    {
      id: "slopeForge",
      state: "padlock",
      name: null,
      icon: null,
      condition: "?",
      somebody: false,
      x: 2320,
      y: 72,
    },
    {
      id: "slopeBlizzard",
      state: "padlock",
      name: null,
      icon: null,
      condition: "?",
      somebody: false,
      x: 2460,
      y: 124,
    },
  ]);
});

test("the circle of Zbocze — chata waits once Las — rozstaje is solved, and that of Pustkowie — rozbity wóz once Zbocze — chata is, each a padlock before", () => {
  // decision: D-1351 "The solving of „Las — rozstaje” opens „Zbocze — chata”, and that of „Zbocze — chata” opens „Pustkowie — rozbity wóz”."
  const circleOf = (solved, region, id) => {
    const circle = regionOf(
      stripLines(solved, "computer", KNOWS_COOK),
      region,
    ).circles.find((entry) => entry.id === id);
    return [circle.state, circle.name, circle.condition];
  };
  const hut = (solved) => circleOf(solved, "Zbocze", "slopeHut");
  const wreck = (solved) => circleOf(solved, "Pustkowie", "wastelandWreck");
  assert.deepEqual(hut(LAS_START), ["padlock", null, "? · po: Las — rozstaje"]);
  assert.deepEqual(wreck(LAS_START), ["padlock", null, "?"]);
  const crossroads = [...LAS_START, "forestCrossroads"];
  assert.deepEqual(hut(crossroads), ["waiting", "Zbocze — chata", null]);
  assert.deepEqual(wreck(crossroads), [
    "padlock",
    null,
    "? · po: Zbocze — chata",
  ]);
  assert.deepEqual(wreck([...crossroads, "slopeHut"]), [
    "waiting",
    "Pustkowie — rozbity wóz",
    null,
  ]);
});

// decision: D-149 "Such a strip is dimmed by a darker layer on the picture of its region alone"
test("a strip of padlocks alone is dimmed, and the circles of Pustkowie and of Martwa strefa in the phone layout stand 96 px apart from 56 px", () => {
  const pustkowie = regionOf(stripLines([], "phone", KNOWN), "Pustkowie");
  assert.equal(pustkowie.dimmed, true);
  assert.equal(pustkowie.openAt, "wasteland");
  assert.equal(pustkowie.solved, 0);
  assert.equal(pustkowie.total, 7);
  assert.equal(pustkowie.share, 0);
  assert.equal(pustkowie.width, 688);
  assert.deepEqual(
    pustkowie.circles.map((circle) => [circle.id, circle.x, circle.y]),
    [
      ["wasteland", 56, 64.8],
      ["wastelandDen", 152, 111.6],
      ["wastelandDen2", 248, 64.8],
      ["wasteland2", 344, 111.6],
      ["wasteland3", 440, 64.8],
      ["wastelandWreck", 536, 111.6],
      ["wastelandHush", 632, 64.8],
    ],
  );
  const deadZone = regionOf(stripLines([], "phone", KNOWN), "Martwa strefa");
  assert.equal(deadZone.dimmed, true);
  assert.equal(deadZone.solved, 0);
  assert.equal(deadZone.total, 3);
  assert.deepEqual(
    deadZone.circles.map((circle) => [circle.id, circle.x, circle.y]),
    [
      ["deadZone", 56, 64.8],
      ["deadZone2", 152, 111.6],
      ["deadZone3", 248, 64.8],
    ],
  );
});

test("the solved circles of Pustkowie in the phone layout share its counter and its share", () => {
  const pustkowie = regionOf(
    stripLines(PUSTKOWIE_SOLVED, "phone", KNOWN),
    "Pustkowie",
  );
  assert.equal(pustkowie.solved, 5);
  assert.equal(pustkowie.total, 7);
  assert.equal(pustkowie.share, 500 / 7);
  assert.equal(pustkowie.dimmed, false);
  assert.deepEqual(
    pustkowie.circles
      .slice(5)
      .map((circle) => [circle.state, circle.condition]),
    [
      ["padlock", "?"],
      ["padlock", "?"],
    ],
  );
});

test("the circles whose centre stands beyond the right edge of a scrolled strip are counted, padlocks included", () => {
  const circles = regionOf(stripLines([], "phone", KNOWN), "Pustkowie").circles;
  assert.equal(countBeyondRightEdge(circles, 0, 360), 3);
  assert.equal(countBeyondRightEdge(circles, 100, 360), 2);
  // A circle whose centre stands on the edge itself is not beyond it.
  assert.equal(countBeyondRightEdge(circles, 0, 440), 2);
  assert.equal(countBeyondRightEdge(circles, 0, 1000), 0);
});

test("the tabs' counters read the waiting maps and the solved maps of all the data", () => {
  assert.deepEqual(stripLines(LAS_START, "computer", KNOWN).counters, {
    krainy: "5 czeka",
    postep: `3 z ${TOTAL_MAPS}`,
  });
  assert.deepEqual(stripLines([], "computer", KNOWN).counters, {
    krainy: "1 czeka",
    postep: `0 z ${TOTAL_MAPS}`,
  });
  assert.deepEqual(stripLines(Object.keys(MAPS), "phone", KNOWN).counters, {
    krainy: null,
    postep: `${TOTAL_MAPS} z ${TOTAL_MAPS}`,
  });
});

// decision: D-331 "The circle of an open map whose figure the player has not met (D-541)"
test("a solved or waiting circle of a map with an unmet figure says somebody is there, and a padlock and a met figure say nothing", () => {
  const somebodyOn = (solved, known) =>
    stripLines(solved, "computer", known)
      .regions.flatMap((strip) => strip.circles)
      .filter((circle) => circle.somebody)
      .map((circle) => circle.id);
  // The solved Las — głębiej has the cook unmet, so it says somebody is there too.
  assert.deepEqual(somebodyOn(LAS_START, KNOWN), ["forestDeep", "slope"]);
  assert.deepEqual(somebodyOn([...LAS_START, "slope"], KNOWN), [
    "forestDeep",
    "slope",
  ]);
  assert.deepEqual(somebodyOn(LAS_START, KNOWS_COOK), ["slope"]);
  assert.deepEqual(somebodyOn(LAS_START, ["elementalMage", "craftsman"]), [
    "forestDeep",
  ]);
  assert.deepEqual(
    somebodyOn(LAS_START, ["elementalMage", "craftsman", "cook"]),
    [],
  );
  // Before the opening map is solved, the map stands as a padlock.
  assert.deepEqual(somebodyOn([], KNOWN), []);
});

// decision: D-331 "At each edge of a strip beyond which the centre of such a circle stands"
test("at each edge the nearest circle with somebody whose centre stands beyond it is picked", () => {
  const circle = (id, x, somebody = true) => ({ id, x, somebody });
  const circles = [
    circle("a", 80),
    circle("b", 220),
    circle("c", 360, false),
    circle("d", 500),
    circle("e", 900),
    circle("f", 1000),
  ];
  const at = (left, width) => {
    const found = somebodyBeyond(circles, left, width);
    return [found.left?.id ?? null, found.right?.id ?? null];
  };
  assert.deepEqual(at(300, 400), ["b", "e"]);
  assert.deepEqual(at(0, 1200), [null, null]);
  // A centre on an edge itself is not beyond it.
  assert.deepEqual(at(220, 280), ["a", "e"]);
});
