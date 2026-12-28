// The character of the scene in a movement described in the data (D-710, D-711), on movements and
// plays written here: when the movement plays and from which image, over readings, walks, stops and
// paces. The shift of an image tells it from the others: image 0 stands on its place, image 1 a pixel
// ahead of it. Times are milliseconds of the scene; a walk lasts 640 of them.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ARCHETYPE_FIGURES } from "../../dist/browser/sim/data/figures.js";
import { MOVEMENTS } from "../../dist/browser/sim/data/movements.js";
import { sceneDrawing } from "../../dist/browser/view/scene-picture.js";
import {
  doing,
  fileOf,
  onTile,
  sceneOf,
  waiting,
  withRun,
} from "./scene-timeline-fixture.mjs";

const EXPLORE = { kind: "explore" };
const WANDER = { kind: "wander" };
const EAT = { kind: "eat", item: "berry" };
const STICKS = { kind: "gather", resource: "stick" };
const MOSS = { kind: "gather", resource: "moss" };
const PATROL = { kind: "patrol", resource: "stick" };

const postureAt = (forward, up = 0) => ({
  parts: {
    farArm: { drawing: "straight" },
    farLeg: { drawing: "straight" },
    nearLeg: { drawing: "straight" },
    torso: { drawing: "upright" },
    head: { drawing: "level" },
    nearArm: { drawing: "bent", turns: 1 },
  },
  shift: { forward, up },
});

/** Three images of 100 ms each, the still one the last but one. */
const described = (more = {}) => ({
  kind: "described",
  images: [postureAt(0), postureAt(1), postureAt(2)],
  beatMs: 100,
  repeats: false,
  still: 1,
  holds: {},
  ...more,
});

const movements = {
  ...MOVEMENTS,
  once: described(),
  over: described({ repeats: true }),
  onTheWay: described({ when: "way" }),
  everywhere: described({ when: "both", repeats: true }),
  onceEverywhere: described({ when: "both" }),
  hold: described({
    images: [{ ...postureAt(0), things: { near: { drawing: "straight" } } }],
    still: 0,
    holds: { near: null },
  }),
};

const STONE = {
  picture: { file: "made-stone.png", width: 8, height: 8, frames: 1 },
  straight: { cell: 0, grip: { x: 4, y: 0 } },
  slanted: { cell: 0, grip: { x: 0, y: 0 } },
};

const sceneWith = (plays, first, more = {}) =>
  sceneOf(first, {
    ...more,
    movements: { movements, plays, things: { stone: STONE } },
  });

/** The state with the action under way until the game minute `end`, at the pace and minute given. */
const until = (end, action, { pace = 1, minute = 0, carry = 0 } = {}) => ({
  ...withRun(doing(action), {
    minute,
    current: {
      activity: { kind: "rule", ruleId: 1, action },
      startMinute: 0,
      endMinute: end,
      stepTo: null,
    },
  }),
  pace,
  realMsCarry: carry,
});

/** What the character is at an instant: the sheet that shows, or the place of its image. */
function showing(scene, ms) {
  const { character } = scene.at(ms);
  const file = fileOf(character);
  if (file !== "mage-parts") return file.split(".")[0];
  // The mage's torso, in a cell of 48 pixels, stands in the middle of its frame of 64, so its left
  // edge is off the eighth column by the shift of the image.
  const torso = ARCHETYPE_FIGURES.elementalMage.torso.upright;
  const body = character.layers.find(
    ({ picture, cell }) =>
      picture.file === "mage-body-parts.png" && cell === torso.cell,
  );
  return Math.abs(body.x - 8);
}

/** The drawing of a state that says where its doing leads the character, which no doing changes yet. */
function led(state) {
  const drawing = sceneDrawing(state);
  const goal = { kind: "at", place: { x: state.leadsTo, y: 136 } };
  return { ...drawing, mage: { ...drawing.mage, goal } };
}

const showings = (scene, times) => times.map((ms) => showing(scene, ms));

// --- the way and the place -------------------------------------------------------------------------

test("a movement of the way plays until the character arrives", () => {
  const scene = sceneWith(
    { explore: { movements: "onTheWay" } },
    doing(STICKS),
  ).read(1000, doing(EXPLORE));
  assert.deepEqual(showings(scene, [1000, 1100, 1250, 1639, 1640]), [
    0,
    1,
    2,
    2,
    "mage-idle",
  ]);
});

test("a movement of the place starts from its first image on arrival", () => {
  const scene = sceneWith(
    { explore: { movements: "once" } },
    doing(STICKS),
  ).read(1000, doing(EXPLORE));
  assert.deepEqual(showings(scene, [1000, 1639, 1640, 1739, 1740, 1840]), [
    "mage-run",
    "mage-run",
    0,
    0,
    1,
    2,
  ]);
  assert.equal(scene.at(1320).character.x, 158.5);
  assert.equal(scene.at(1700).character.x, 275);
});

test("a movement of both goes on over the arrival", () => {
  const scene = sceneWith(
    { explore: { movements: "everywhere" } },
    doing(STICKS),
  ).read(1000, doing(EXPLORE));
  assert.deepEqual(showings(scene, [1000, 1639, 1640, 1700]), [0, 0, 0, 1]);
});

test("a movement of the place starts with the doing where the character already stands there", () => {
  const scene = sceneWith(
    { patrol: { movements: "once" } },
    doing(STICKS),
  ).read(1000, doing(PATROL));
  assert.deepEqual(showings(scene, [999, 1000, 1100]), [0, 0, 1]);
});

test("a character stopped on the way starts the movement of the place where it stopped", () => {
  const scene = sceneWith({ eat: { movements: "once" } }, doing(STICKS))
    .read(1000, doing(EXPLORE))
    .read(1320, doing(EAT));
  assert.deepEqual(showings(scene, [1320, 1420, 1520]), [0, 1, 2]);
});

test("the way and the place take turns within one doing, each walk with an arrival of its own", () => {
  const patrol = doing(PATROL);
  const plays = {
    patrol: { movements: { way: "everywhere", place: "once" } },
  };
  const scene = sceneWith(plays, { ...patrol, leadsTo: 42 }, { drawn: led });
  scene.read(900, { ...patrol, leadsTo: 200 });
  assert.deepEqual(
    showings(scene, [900, 1000, 1539, 1540, 1640, 2000]),
    [0, 1, 0, 0, 1, 2],
  );
  scene.read(3000, { ...patrol, leadsTo: 80 });
  // The way counts from the start of the doing: 3000 is ten times the movement's 300 ms.
  assert.deepEqual(
    showings(scene, [3000, 3100, 3639, 3640, 3740, 3840]),
    [0, 1, 0, 0, 1, 2],
  );
});

// --- one doing after another -----------------------------------------------------------------------

test("a repeating movement goes on without a jump through the next doing that plays it", () => {
  const plays = { eat: { movements: "over" }, patrol: { movements: "over" } };
  const scene = sceneWith(plays, until(1, EAT));
  assert.deepEqual(showings(scene, [0, 100, 299, 300]), [0, 1, 2, 0]);
  scene.read(1000, until(2, EAT));
  // A start with the doing would show image 0 here.
  assert.deepEqual(showings(scene, [1000, 1099, 1100, 1200]), [1, 1, 2, 0]);
  scene.read(2050, until(3, EAT));
  assert.deepEqual(showings(scene, [2050, 2100]), [2, 0]);
});

test("a repeating movement of both goes on through a doing begun on the same walk", () => {
  const plays = {
    explore: { movements: "everywhere" },
    wander: { movements: "everywhere" },
  };
  const scene = sceneWith(plays, doing(STICKS))
    .read(1000, doing(EXPLORE))
    .read(1150, doing(WANDER));
  assert.deepEqual(showings(scene, [1150, 1200, 1640, 1700]), [1, 2, 0, 1]);
});

test("a repeating movement starts again after a walk, after another movement and after a wait", () => {
  const plays = { gather: { movements: "over" }, eat: { movements: "over" } };
  const walked = sceneWith(plays, doing(STICKS)).read(1050, doing(MOSS));
  assert.deepEqual(showings(walked, [1690, 1789, 1790]), [0, 0, 1]);
  const other = sceneWith(plays, doing(STICKS))
    .read(1000, doing(PATROL))
    .read(2050, doing(STICKS));
  assert.deepEqual(showings(other, [2050, 2149, 2150]), [0, 0, 1]);
  const waited = sceneWith(plays, until(1, EAT))
    .read(1000, waiting())
    .read(3050, until(4, EAT));
  assert.deepEqual(showings(waited, [3050, 3149, 3150]), [0, 0, 1]);
});

test("a repeating movement of both starts again with a doing that starts a walk", () => {
  const plays = {
    gather: { movements: "everywhere" },
    explore: { movements: "everywhere" },
  };
  const scene = sceneWith(plays, doing(STICKS)).read(1150, doing(EXPLORE));
  assert.deepEqual(showings(scene, [1150, 1250]), [0, 1]);
});

test("a movement that goes on from the doing before leaves the other one of its play its own start", () => {
  const plays = {
    eat: { movements: "over" },
    patrol: { movements: { way: "everywhere", place: "over" } },
  };
  const patrol = { ...doing(PATROL), leadsTo: 42 };
  const scene = sceneWith(plays, { ...doing(EAT), leadsTo: 42 }, { drawn: led })
    .read(1050, patrol)
    .read(1350, { ...patrol, leadsTo: 200 });
  assert.deepEqual(showings(scene, [1350, 1449, 1450]), [0, 0, 1]);
});

test("a map run started begins its movement anew", () => {
  const plays = { gather: { movements: "everywhere" } };
  const scene = sceneWith(plays, doing(STICKS)).read(1150, doing(STICKS), [
    { kind: "mapRunStarted", minute: 0 },
  ]);
  assert.deepEqual(showings(scene, [1150, 1250]), [0, 1]);
});

test("a movement that plays once starts again with each doing and stands on its last image between", () => {
  const scene = sceneWith({ eat: { movements: "once" } }, until(1, EAT));
  assert.deepEqual(showings(scene, [200, 300, 999]), [2, 2, 2]);
  scene.read(1000, until(2, EAT));
  assert.deepEqual(showings(scene, [1000, 1100, 1200]), [0, 1, 2]);
});

test("a reading of the same doing starts no movement again", () => {
  const scene = sceneWith({ eat: { movements: "once" } }, until(5, EAT)).read(
    150,
    until(5, EAT, { carry: 150 }),
  );
  assert.deepEqual(showings(scene, [150, 200]), [1, 2]);
});

// --- the time a movement is given ------------------------------------------------------------------

test("a movement that plays once passes whole in a short doing and stands on its last image", () => {
  // decision: D-710 "Given less time than its length, the whole movement goes faster, and given more it goes no slower"
  const plays = { eat: { movements: "once" } };
  // 3 minutes at 16× are 187.5 ms, so each image lasts 62.5.
  const short = sceneWith(plays, until(3, EAT, { pace: 16 }));
  assert.deepEqual(
    showings(short, [0, 62, 62.5, 124, 125, 187, 250]),
    [0, 0, 1, 1, 2, 2, 2],
  );
  const long = sceneWith(plays, until(60, EAT));
  assert.deepEqual(showings(long, [99, 100, 199, 200]), [0, 1, 1, 2]);
});

test("the time given is what is left of the doing at its first reading, at the pace of that reading", () => {
  const plays = { eat: { movements: "once" } };
  // Of 4 minutes, 1.6 have passed: 2.4 minutes at 16× are 150 ms, so each image lasts 50.
  const late = { pace: 16, minute: 1, carry: 600 };
  const scene = sceneWith(plays, until(4, EAT, late));
  assert.deepEqual(showings(scene, [49, 50, 99, 100]), [0, 1, 1, 2]);
  scene.read(60, until(4, EAT, { ...late, pace: 1 }));
  assert.deepEqual(showings(scene, [60, 99, 100]), [1, 1, 2]);
});

test("a movement that starts on arrival is given what the walk has left of the doing", () => {
  const scene = sceneWith(
    { explore: { movements: "once" } },
    doing(STICKS),
  ).read(1000, until(10, EXPLORE, { pace: 12.5 }));
  // The doing ends at 1800, 160 ms after the arrival at 1640.
  assert.deepEqual(
    showings(scene, [1640, 1693, 1694, 1746, 1747, 1800]),
    [0, 0, 1, 1, 2, 2],
  );
});

test("a repeating movement keeps its beat in a short doing", () => {
  // decision: D-710 "A described movement keeps the rhythm of its description, on the way too, in place of the beat of 160 ms (D-319), and that rhythm follows no pace"
  const scene = sceneWith(
    { eat: { movements: "over" } },
    until(3, EAT, { pace: 16 }),
  );
  assert.deepEqual(showings(scene, [62.5, 99, 100, 187]), [0, 0, 1, 1]);
});

// --- the same instant, a stop and reduced motion ---------------------------------------------------

test("the same instant asked twice is the same, whatever is asked between", () => {
  const scene = sceneWith({ eat: { movements: "over" } }, doing(EAT));
  const first = scene.at(150);
  scene.at(1000);
  assert.deepEqual(scene.at(150), first);
});

test("at a stop the scene time holds the movement, which goes on from there after it", () => {
  const plays = { eat: { movements: "once" } };
  const running = doing(EAT);
  const scene = sceneWith(plays, running).read(150, {
    ...running,
    paused: true,
  });
  assert.equal(showing(scene, 150), 1);
  assert.equal(scene.at(150).moves, false);
  scene.read(150, running);
  assert.deepEqual(showings(scene, [150, 199, 200]), [1, 1, 2]);
});

test("under reduced motion the character stands at its place at once, on the still image", () => {
  // decision: D-317 "The description of each movement (D-710) names the image the movement stands on under that setting."
  // decision: D-710 "The description gives the rhythm of the movement, whether it repeats, when it plays — on the way, at the place or both, and at the place where it says nothing — what each hand holds, and the image the movement stands on under the system's setting for reduced motion (D-317)."
  const plays = {
    explore: { movements: "once" },
    wander: { movements: "onTheWay" },
  };
  const scene = sceneWith(plays, doing(STICKS), { reducedMotion: true });
  scene.read(1000, until(1, EXPLORE, { pace: 16 }));
  for (const ms of [1000, 1100, 5000]) {
    assert.equal(showing(scene, ms), 1);
    assert.equal(scene.at(ms).character.x, 275);
  }
  scene.read(6000, doing(WANDER));
  assert.equal(showing(scene, 6000), "mage-idle");
});

// --- what the plays name ---------------------------------------------------------------------------

test("a play for a target serves that target alone", () => {
  const plays = {
    gather: { movements: "hold", targets: { moss: { movements: "once" } } },
  };
  assert.equal(showing(sceneWith(plays, doing(MOSS)), 100), 1);
  assert.equal(showing(sceneWith(plays, doing(STICKS)), 100), 0);
});

test("a play for a state that is no action moves the character", () => {
  // No state of the game brings such a doing yet, so the drawing is given one.
  const drawn = (state) => {
    const drawing = sceneDrawing(state);
    const hit = { kind: "hitTaken", target: null, endMinute: 10 };
    return { ...drawing, mage: { ...drawing.mage, doing: hit, leftMs: 150 } };
  };
  const scene = sceneWith({ hitTaken: { movements: "once" } }, doing(EXPLORE), {
    drawn,
  });
  assert.deepEqual(showings(scene, [0, 50, 100]), [0, 1, 2]);
});

test("the character turns to the prop in a described movement and holds the thing of the play", () => {
  const plays = {
    gather: { movements: "hold", things: { near: "stone" }, turnsToProp: true },
  };
  const { character } = sceneWith(plays, doing(MOSS)).at(100);
  assert.equal(character.faces, "left");
  assert.ok(character.layers.every(({ mirrored }) => mirrored));
  const files = character.layers.map(({ picture }) => picture.file);
  assert.ok(files.includes("made-stone.png"));
});

// --- the figure as one thing of the scene ----------------------------------------------------------

const withoutPlays = (state, more = {}) => sceneWith({}, state, more);

test("a figure that lacks a drawing of the movement is shown as with no play", () => {
  // decision: D-711 "A figure that lacks a drawing the movement needs looks as it does with no movement, never half drawn."
  const drawn = (state) => {
    const drawing = sceneDrawing(state);
    const { figure } = drawing.mage;
    const armless = { ...figure, parts: { ...figure.parts, nearArm: {} } };
    return { ...drawing, mage: { ...drawing.mage, figure: armless } };
  };
  const plays = {
    gather: { movements: "once", turnsToProp: true },
    explore: { movements: "everywhere" },
  };
  const scenes = [sceneWith(plays, doing(STICKS), { drawn })];
  scenes.push(withoutPlays(doing(STICKS)));
  for (const scene of scenes) scene.read(1000, doing(EXPLORE));
  const [lacking, plain] = scenes;
  for (const ms of [1000, 1200, 1640, 1900])
    assert.deepEqual(lacking.at(ms), plain.at(ms));
});

test("the badge and the glow stand where they stand for the sheets, whatever the layers do", () => {
  // decision: D-711 "The scene puts the figure of a described movement (D-710) together from the part drawings of its archetype, moved by whole pixels and turned by quarter turns alone, and the figure is one for its shadow, for the glow of Otulina and for the badge over its head."
  const leap = described({
    images: [postureAt(0), postureAt(9, 20), postureAt(-7, 3)],
  });
  const state = doing(EAT, { wrap: { kind: "timed", minutesLeft: 60 } });
  const leaping = sceneOf(state, {
    movements: {
      movements: { ...movements, leap },
      plays: { eat: { movements: "leap" } },
    },
  });
  const plain = withoutPlays(state).at(0);
  assert.notEqual(plain.glow, null);
  assert.notEqual(plain.elements.badge, null);
  for (const ms of [0, 100, 200]) {
    const shown = leaping.at(ms);
    assert.ok("layers" in shown.character);
    assert.deepEqual(shown.glow, plain.glow);
    assert.deepEqual(shown.elements.badge, plain.elements.badge);
  }
});

test("the figure of layers stands in the order of the things where the sheet does", () => {
  const lit = (state) =>
    withRun(state, {
      campfires: [{ at: state.run.character.at, minutesLeft: 90 }],
    });
  const { things, character } = sceneWith(
    { eat: { movements: "once" } },
    onTile(lit(doing(EAT)), { stick: 1, berry: 1, moss: 1, fiber: 1 }),
  ).at(100);
  assert.deepEqual(
    things.map((thing) => ("layers" in thing ? "figure" : fileOf(thing))),
    [
      "sticks.png",
      "berry-bush.png",
      "moss.png",
      "dry-grass.png",
      "fire.png",
      "figure",
    ],
  );
  assert.equal(things.at(-1), character);
  const { x, y, width, height, sink } = character;
  assert.deepEqual([x, y, width, height, sink], [144, 136, 64, 64, 0]);
});
