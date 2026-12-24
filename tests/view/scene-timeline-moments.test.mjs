// The moments in which time stands still, the light of the scene and the glow of Otulina, one time after
// another in milliseconds: the scene time for the warmth, the moment time for the effect of a moment.
// Every place, strength and length is written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import { restart } from "../../dist/browser/sim/game.js";
import { completeRevelation } from "../sim/understanding-fixture.mjs";
import {
  characterOf,
  doing,
  image,
  sceneOf,
  sent,
  withRun,
} from "./scene-timeline-fixture.mjs";

const EXPLORE = { kind: "explore" };
const STICKS = { kind: "gather", resource: "stick" };
const BERRY = { kind: "gather", resource: "berry" };

const near = (actual, expected, message) =>
  assert.ok(
    Math.abs(actual - expected) < 0.05,
    `${message}: expected ${expected}, got ${actual}`,
  );

const going = () => doing(EXPLORE);
const dying = (cause, state = doing(STICKS)) =>
  withRun(state, { death: { minute: 4, cause } });
const solved = () => withRun(doing(STICKS), { completion: { minute: 4 } });
const discovered = (found, state = doing(EXPLORE)) => ({
  ...state,
  paused: true,
  discovery: completeRevelation(found),
});
const DIED = { kind: "characterDied", minute: 4, cause: "cold" };
const SOLVED = { kind: "mapRunCompleted", minute: 4 };
const FOUND = (found) => ({
  kind: "discovered",
  minute: 4,
  ...completeRevelation(found),
});

/** A scene that drew `from` and reads at 1000 of scene time and 500 of moment time the moment `to`. */
const moment = (to, events, { from = going(), reducedMotion = false } = {}) =>
  sceneOf(from, { reducedMotion }).read(1000, to, events, 500);

/** What the scene shows `ms` of moment time after the moment began, the scene time standing. */
const after = (scene, ms) => scene.at(1000, 500 + ms);

// --- a discovery -----------------------------------------------------------------------------------

const THREE = {
  actions: ["explore", "wander"],
  items: ["stick"],
  conditions: ["always"],
};
const discovery = (options) =>
  moment(discovered(THREE), [FOUND(THREE)], options);
const places = (plaques) => plaques.map(({ x, y, opacity }) => [x, y, opacity]);
const LAST_PLAQUES = [
  [154, 56, 1],
  [176, 56, 1],
  [198, 56, 1],
];

test("the plaques of a discovery come out of the landscape one after another, 600 ms each and 150 ms apart", () => {
  // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
  const scene = discovery();
  const start = after(scene, 0);
  assert.deepEqual(
    start.elements.plaques.map(({ href }) => href),
    ["/icons/binoculars.svg", "/icons/hiking.svg", "/icons/wood-stick.svg"],
  );
  assert.deepEqual(places(start.elements.plaques), [
    [120, 50, 0],
    [265, 50, 0],
    [265, 50, 0],
  ]);
  // At the half of its time a plaque has come as far as „ease-out” of CSS gives, about 0.685 of the way.
  const [first, second, third] = after(scene, 300).elements.plaques;
  near(first.x, 143.3, "first x");
  near(first.y, 54.11, "first y");
  near(first.opacity, 0.685, "first opacity");
  assert.ok(second.opacity > 0 && second.opacity < first.opacity);
  assert.deepEqual([third.x, third.y, third.opacity], [265, 50, 0]);
  assert.equal(after(scene, 600).elements.plaques[0].opacity, 1);
  assert.ok(after(scene, 899).elements.plaques[2].opacity < 1);
  assert.deepEqual(places(after(scene, 900).elements.plaques), LAST_PLAQUES);
});

test("a discovery's effect ends with its last plaque: it moves until then and stands on its last image after", () => {
  // decision: D-317 "The three moments in which time stands still"
  const scene = discovery();
  for (const ms of [0, 899]) {
    assert.equal(after(scene, ms).momentEnds, 1400, `ends, ${ms}`);
    assert.equal(after(scene, ms).moves, true, `moves, ${ms}`);
  }
  for (const ms of [900, 60000]) {
    assert.equal(after(scene, ms).momentEnds, null, `ended, ${ms}`);
    assert.equal(after(scene, ms).moves, false, `still, ${ms}`);
    assert.deepEqual(places(after(scene, ms).elements.plaques), LAST_PLAQUES);
  }
  // „Wznów” takes the plaques away.
  scene.read(1000, going());
  assert.deepEqual(scene.at(1000).elements.plaques, []);
});

test("a discovery whose things have no icon shows no plaque and plays nothing", () => {
  // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
  const found = { conditions: ["always"], trees: ["exploration"] };
  const shown = after(moment(discovered(found), [FOUND(found)]), 0);
  assert.deepEqual(shown.elements.plaques, []);
  assert.deepEqual([shown.momentEnds, shown.moves], [null, false]);
});

test("a death or a completion in the game minute of a discovery shows no plaque", () => {
  // decision: D-322 "Where the map run ends in the game minute of a discovery"
  const found = { actions: ["explore"] };
  for (const state of [dying("hunger"), solved()]) {
    const scene = moment(discovered(found, state), [
      FOUND(found),
      DIED,
      SOLVED,
    ]);
    assert.deepEqual(after(scene, 0).elements.plaques, []);
  }
});

// --- a death ---------------------------------------------------------------------------------------

const death = (cause = "cold", options) =>
  moment(dying(cause), [{ ...DIED, cause }], options);
const fallen = (shown) => {
  const character = characterOf(shown);
  return [...image(character), character.grey];
};

test("a dead character falls in the frames of its death sheet, 160 ms each, and lies grey on the last", () => {
  // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
  const scene = death();
  assert.deepEqual(
    [0, 159, 160, 800, 959, 960, 9000].map((ms) => fallen(after(scene, ms))),
    [0, 0, 1, 5, 5, 5, 5].map((frame) => ["mage-death.png", frame, true]),
  );
  assert.equal(after(scene, 959).momentEnds, 1460);
  assert.equal(after(scene, 959).moves, true);
  assert.deepEqual(
    [after(scene, 960).momentEnds, after(scene, 960).moves],
    [null, false],
  );
});

const craftsman = (state) => ({
  ...state,
  team: {
    ...state.team,
    characters: state.team.characters.map((character) => ({
      ...character,
      archetypeId: "craftsman",
    })),
  },
});

test("the craftsman's fall lasts the eight frames of its own death sheet", () => {
  // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
  const scene = moment(craftsman(dying("cold")), [DIED], {
    from: craftsman(going()),
  });
  assert.equal(after(scene, 0).momentEnds, 1780);
  assert.deepEqual(image(characterOf(after(scene, 1120))), [
    "craftsman-death.png",
    7,
  ]);
});

test("a dead character falls toward the middle of the frame, whichever way it faced", () => {
  // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
  for (const [action, faces] of [
    [EXPLORE, "left"],
    [STICKS, "right"],
    [BERRY, "left"],
  ]) {
    const scene = moment(dying("cold", doing(action)), [DIED], {
      from: doing(action),
    });
    const character = characterOf(after(scene, 0));
    assert.deepEqual(
      [character.faces, character.mirrored],
      [faces, faces === "left"],
      action.resource ?? action.kind,
    );
  }
});

test("the cold layer comes in with the fall after a death of cold, and after no other", () => {
  // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
  const scene = death();
  assert.deepEqual(
    [0, 240, 480, 960, 9000].map((ms) => after(scene, ms).strengths.cold),
    [0, 0.25, 0.5, 1, 1],
  );
  for (const cause of ["hunger", "combat"])
    assert.equal(after(death(cause), 960).strengths.cold, 0, cause);
  for (const state of [going(), solved()])
    assert.equal(sceneOf(state).at(0).strengths.cold, 0);
});

// --- a completion ----------------------------------------------------------------------------------

const completion = (options) => moment(solved(), [SOLVED], options);
const speckAt = (shown, x) => shown.specks.find((speck) => speck.x === x);

test("the specks of a completion rise by whole pixels, each for 1800 ms after its delay, and go out", () => {
  // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
  const scene = completion();
  // The first speck, at 104 and 127, rises 12 with no delay; the second, at 110 and 131, 17 after 700.
  assert.deepEqual(speckAt(after(scene, 0), 104), {
    x: 104,
    y: 127,
  });
  assert.equal(speckAt(after(scene, 149), 104).y, 127);
  assert.equal(speckAt(after(scene, 150), 104).y, 126);
  assert.equal(speckAt(after(scene, 1799), 104).y, 116);
  assert.equal(speckAt(after(scene, 1800), 104), undefined);
  assert.equal(speckAt(after(scene, 699), 110), undefined);
  assert.deepEqual(speckAt(after(scene, 700), 110), {
    x: 110,
    y: 131,
  });
  assert.equal(after(scene, 900).specks.length, 24);
  assert.equal(after(scene, 2699).momentEnds, 3200);
  assert.equal(after(scene, 2699).moves, true);
  const last = after(scene, 2700);
  assert.deepEqual(
    [last.specks, last.momentEnds, last.moves],
    [[], null, false],
  );
});

test("a completion shows the character in colour in full gold", () => {
  // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
  const shown = after(completion(), 9000);
  assert.equal(characterOf(shown).grey, false);
  assert.equal(shown.strengths.gold, 1);
});

// --- when a moment plays ---------------------------------------------------------------------------

const MOMENTS = [
  ["a discovery", () => discovered(THREE), FOUND(THREE), [DIED, SOLVED]],
  ["a death", () => dying("cold"), DIED, [FOUND(THREE), SOLVED]],
  ["a completion", solved, SOLVED, [FOUND(THREE), DIED]],
];

/** What a scene shows of a moment that has played. */
const assertLastImage = (shown, name) => {
  assert.deepEqual([shown.momentEnds, shown.moves], [null, false], name);
  assert.deepEqual(shown.specks, [], name);
  if (name === "a discovery")
    assert.deepEqual(places(shown.elements.plaques), LAST_PLAQUES, name);
  if (name === "a death") {
    assert.deepEqual(fallen(shown), ["mage-death.png", 5, true], name);
    assert.equal(shown.strengths.cold, 1, name);
  }
};

test("a scene drawn first on a moment, or reading it with another moment's events, stands on its last image", () => {
  // decision: D-322 "Where the map run ends in the game minute of a discovery"
  // decision: D-317 "The three moments in which time stands still"
  for (const [name, state, , others] of MOMENTS) {
    assertLastImage(sceneOf(state()).at(0, 0), name);
    assertLastImage(after(moment(state(), others), 0), name);
  }
});

test("under reduced motion a moment shows its last image at once", () => {
  // decision: D-317 "The scene follows the system's setting for reduced motion"
  for (const [name, state, event] of MOMENTS)
    assertLastImage(
      after(moment(state(), [event], { reducedMotion: true }), 0),
      name,
    );
});

test("a redraw keeps a moment playing, a cut ends it, and neither plays it again", () => {
  // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
  for (const [name, state, event] of MOMENTS) {
    const scene = moment(state(), [event]).read(1000, state(), [], 600);
    assert.equal(after(scene, 100).moves, true, `${name}: a redraw`);
    scene.cut();
    assertLastImage(after(scene, 100), name);
    scene.read(1000, state(), [], 700);
    assertLastImage(after(scene, 200), name);
  }
});

test("the next moment of a kind, after the scene went on, plays", () => {
  // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
  const scene = death();
  scene.read(1000, going(), [], 3000);
  assert.equal(scene.at(1000, 3000).momentEnds, null);
  scene.read(1000, dying("cold"), [{ ...DIED }], 4000);
  assert.equal(scene.at(1000, 4000).momentEnds, 4960);
});

test("while a moment plays nothing but its effect differs from instant to instant", () => {
  // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
  const scene = completion();
  const [early, late] = [after(scene, 0), after(scene, 2000)];
  assert.ok(late.specks.length > 0, "the effect still plays");
  assert.notDeepEqual(early.specks, late.specks);
  assert.deepEqual(early.things, late.things);
  assert.deepEqual(early.strengths, late.strengths);
});

// --- short effects under reduced motion -----------------------------------------------------------

const carrying = (state, count) =>
  withRun(state, {
    character: {
      ...state.run.character,
      backpack: { ...state.run.character.backpack, stick: count },
    },
  });
const ENDED = {
  kind: "activityFinished",
  minute: 10,
  activity: { kind: "rule", ruleId: 1, action: STICKS },
};
const COMBAT = { creatureId: "wolf", attackMinute: 181, resolveMinute: 186 };
const fighting = () =>
  withRun(sent(), {
    current: null,
    minute: 181,
    activeCombat: COMBAT,
    lastCombat: { ...COMBAT, result: null },
  });
const fought = (outcome) =>
  withRun(sent(), {
    current: null,
    minute: 186,
    activeCombat: null,
    lastCombat: { ...COMBAT, result: { outcome } },
  });
const met = () => discovered({ archetypes: ["craftsman"] });

/** A scene under reduced motion that drew `from` and reads at 1000 the state and the events given. */
const still = (from, to, events = []) =>
  sceneOf(from, { reducedMotion: true }).read(1000, to, events);

test("under reduced motion the scene moves while a short effect stands, so that it is dropped, and not after", () => {
  // decision: D-317 "The scene follows the system's setting for reduced motion"
  const effects = {
    "the flight of an icon": () =>
      still(carrying(doing(STICKS), 0), carrying(doing(STICKS), 1), [ENDED]),
    "a cloud of dust": () =>
      still(carrying(doing(STICKS), 2), carrying(doing(STICKS), 2), [ENDED]),
    "the fall of a creature": () =>
      still(fighting(), fought("creatureDefeated"), [
        { kind: "combatEnded", minute: 186, outcome: "creatureDefeated" },
      ]),
    "the run off of a creature": () =>
      still(fighting(), fought("creatureDeparted"), [
        { kind: "combatEnded", minute: 186, outcome: "creatureDeparted" },
      ]),
    "the run off of a met archetype": () =>
      still(doing(STICKS), met()).read(1000, {
        ...met(),
        paused: false,
        discovery: null,
      }),
  };
  for (const [name, start] of Object.entries(effects)) {
    const scene = start();
    assert.equal(scene.at(1000).moves, true, name);
    assert.equal(scene.at(1299).moves, true, name);
    assert.equal(scene.at(1300).moves, false, name);
  }
  assert.equal(still(doing(STICKS), doing(EXPLORE)).at(1000).moves, false);
});

// --- the warmth and the gold---------------------------------------------------------------------------

const lit = (streak, patch = {}, state = {}) => ({
  ...withRun(going(), { streak, ...patch }),
  ...state,
});
const warmthAt = (scene, ms) => scene.at(ms).strengths.warmth;
const goldAt = (scene, ms) => scene.at(ms).strengths.gold;

test("the warmth goes from 0 at streak 0 to 1 at the required streak and stays there, and the gold is 1 only at a completion", () => {
  // decision: D-620 "Over that light the streak lays a slight warmth that grows evenly to the streak the map's condition asks for, and full warm gold comes only at a completion."
  assert.deepEqual(
    [0, 120, 240, 480, 700].map((streak) => {
      const scene = sceneOf(lit(streak));
      return [warmthAt(scene, 0), goldAt(scene, 0)];
    }),
    [
      [0, 0],
      [0.25, 0],
      [0.5, 0],
      [1, 0],
      [1, 0],
    ],
  );
  const full = lit(480, { completion: { minute: 480 } });
  assert.equal(warmthAt(sceneOf(full), 0), 1);
  assert.equal(goldAt(sceneOf(full), 0), 1);
});

test("a loss of the streak returns the warmth evenly over 2 s, and a rise meanwhile does not start it over", () => {
  // decision: D-620 "A loss of the streak takes the warmth back over 2 s, and in the player's pause and at a discovery the return waits until the scene goes on; at a death, at a completion, at the start of a map run, after „Restart” and after a load the light stands at once where it belongs."
  const scene = sceneOf(lit(480)).read(1000, lit(0));
  near(warmthAt(scene, 1000), 1, "starts where it was");
  near(warmthAt(scene, 1500), 0.75, "a quarter");
  near(warmthAt(scene, 2000), 0.5, "the half");
  scene.read(2000, lit(48));
  near(warmthAt(scene, 2000), 0.55, "the half of the way to the new goal");
  near(warmthAt(scene, 3000), 0.1, "there");
  near(warmthAt(scene, 9000), 0.1, "stays");
});

test("after a return has run out, a rise stands at once and the next loss returns again", () => {
  // decision: D-620 "A loss of the streak takes the warmth back over 2 s, and in the player's pause and at a discovery the return waits until the scene goes on; at a death, at a completion, at the start of a map run, after „Restart” and after a load the light stands at once where it belongs."
  const scene = sceneOf(lit(480)).read(1000, lit(0));
  scene.read(5000, lit(240));
  near(warmthAt(scene, 5000), 0.5, "the rise");
  scene.read(6000, lit(0));
  near(warmthAt(scene, 7000), 0.25, "half way of the new return");
});

test("a loss in the pause or at a discovery returns the warmth only where the scene goes on", () => {
  // decision: D-620 "A loss of the streak takes the warmth back over 2 s, and in the player's pause and at a discovery the return waits until the scene goes on; at a death, at a completion, at the start of a map run, after „Restart” and after a load the light stands at once where it belongs."
  for (const stop of [
    { paused: true },
    { paused: true, discovery: completeRevelation() },
  ]) {
    const scene = sceneOf(lit(480)).read(1000, lit(0, {}, stop));
    near(warmthAt(scene, 1000), 1, "held");
    scene.read(1000, lit(0));
    near(warmthAt(scene, 2000), 0.5, "half way from where the scene went on");
  }
});

test("a pause holds a return of the warmth where it is", () => {
  // decision: D-322 "While the player's pause holds a map run"
  const scene = sceneOf(lit(480)).read(1000, lit(0));
  scene.read(2000, lit(0, {}, { paused: true }));
  near(warmthAt(scene, 2000), 0.5, "held");
  assert.equal(scene.at(2000).moves, false);
});

test("at a death, a completion, a map run started, a cut and under reduced motion the warmth stands at once", () => {
  // decision: D-620 "A loss of the streak takes the warmth back over 2 s, and in the player's pause and at a discovery the return waits until the scene goes on; at a death, at a completion, at the start of a map run, after „Restart” and after a load the light stands at once where it belongs."
  const before = lit(480);
  const lost = (state, events = [], options = {}) =>
    sceneOf(before, options).read(1000, state, events);
  const stands = (scene, value, name) =>
    assert.equal(warmthAt(scene, 1000), value, name);
  stands(lost(lit(0, { death: { minute: 480, cause: "cold" } })), 0, "death");
  const completed = lost(lit(480, { completion: { minute: 480 } }));
  stands(completed, 1, "completion");
  assert.equal(goldAt(completed, 1000), 1);
  const restarted = restart(before);
  stands(lost(restarted.state, restarted.events), 0, "a map run started");
  stands(lost(lit(0)).cut(), 0, "a cut");
  stands(lost(lit(0), [], { reducedMotion: true }), 0, "reduced motion");
});

// --- the frost and the glow of Otulina -------------------------------------------------------------

const chilled = (temperature) =>
  withRun(going(), { body: { ...sent().run.body, temperature } });

test("the frost is none at 37 °C, 2 pixels at its start, 8 at 36 °C and the whole 16 at 35 °C and below, reading by reading", () => {
  // decision: D-372 "The scene shows frost on the edges of its frame"
  const scene = sceneOf(chilled(35));
  const read = (temperature) =>
    scene.read(0, chilled(temperature)).at(0).strengths.frost;
  assert.deepEqual(
    [34, 35, 35.5, 36, 36.5, 36.93, 37].map(read),
    [16, 16, 12, 8, 4, 2, 0],
  );
});

const LASTING = { kind: "timed", minutesLeft: 60 };
const wrapped = (wrap, patch = {}, state = {}) => ({
  ...doing(EXPLORE, { wrap, ...patch }),
  ...state,
});
const glowOf = (state) => sceneOf(state).at(0).glow;

test("the glow of Otulina stands around the character while Otulina lasts, at every stop too", () => {
  // decision: D-316 "While Otulina lasts the scene draws its lasting effect around the mage from the game state"
  // decision: D-317 "The effect that Otulina shows around the mage is no effect of an ordinary event: it lasts as long as Otulina lasts."
  // The mage's frame of 64 stands at 275 on the line 136 and faces right: the box of 48 by 58 begins 8
  // columns in and ends 12 under the line.
  const standing = { x: 283, y: 148, width: 48, height: 58, lying: false };
  for (const state of [
    wrapped(LASTING),
    wrapped({ kind: "lasting", blowsLeft: 2 }),
    wrapped(LASTING, {}, { paused: true }),
    wrapped(LASTING, {}, { paused: true, discovery: completeRevelation() }),
  ])
    assert.deepEqual(glowOf(state), standing);
  const solvedThere = sceneOf(wrapped(LASTING)).read(
    0,
    wrapped(LASTING, { completion: { minute: 4 } }),
  );
  assert.deepEqual(solvedThere.at(0).glow, standing, "at a completion");
  assert.equal(glowOf(wrapped(null)), null);
  const scene = sceneOf(wrapped(LASTING)).read(0, wrapped(null));
  assert.equal(scene.at(9000).glow, null, "gone at the reading that ends it");
});

test("a mage facing left glows from the same column, and a dead one round where it lies", () => {
  // decision: D-317 "The effect that Otulina shows around the mage is no effect of an ordinary event: it lasts as long as Otulina lasts."
  // From the right edge it walks left to the sticks: halfway there the box starts 8 columns in.
  const scene = sceneOf(wrapped(LASTING)).read(
    1000,
    doing(STICKS, { wrap: LASTING }),
  );
  const walking = scene.at(1320);
  assert.equal(characterOf(walking).faces, "left");
  assert.equal(walking.glow.x, characterOf(walking).x + 8);
  // Dead, at the right edge it falls to the left, its box 4 columns before the frame; at the sticks,
  // in the left half, to the right, 2 columns in. The box of 66 by 46 ends 12 under the line.
  const death = { death: { minute: 4, cause: "cold" } };
  const diedAt = (action) =>
    sceneOf(doing(action, { wrap: LASTING })).read(
      0,
      doing(action, { wrap: LASTING, ...death }),
    );
  assert.deepEqual(diedAt(EXPLORE).at(0).glow, {
    x: 271,
    y: 148,
    width: 66,
    height: 46,
    lying: true,
  });
  assert.equal(diedAt(STICKS).at(0).glow.x, 42 + 2);
});

test("the glow of Otulina around the craftsman has the boxes of its own figure", () => {
  // decision: D-317 "The effect that Otulina shows around the mage is no effect of an ordinary event: it lasts as long as Otulina lasts."
  // The boxes follow the craftsman's own drawing: each reaches about 18 pixels beyond its sides,
  // standing and lying.
  assert.deepEqual(glowOf(craftsman(wrapped(LASTING))), {
    x: 275 + 8,
    y: 148,
    width: 50,
    height: 55,
    lying: false,
  });
  const walking = sceneOf(craftsman(wrapped(LASTING)))
    .read(1000, craftsman(doing(STICKS, { wrap: LASTING })))
    .at(1320);
  assert.equal(characterOf(walking).faces, "left");
  assert.equal(walking.glow.x, characterOf(walking).x + 6);
  const death = { death: { minute: 4, cause: "cold" } };
  const diedAt = (action) =>
    sceneOf(craftsman(doing(action, { wrap: LASTING }))).read(
      0,
      craftsman(doing(action, { wrap: LASTING, ...death })),
    );
  assert.deepEqual(diedAt(EXPLORE).at(0).glow, {
    x: 275,
    y: 148,
    width: 67,
    height: 36,
    lying: true,
  });
  assert.equal(diedAt(STICKS).at(0).glow.x, 42 - 3);
});
