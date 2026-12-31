// The load of a saved game on Pustkowie and on Martwa strefa. The game states the game's own functions
// make there load back as they were, a manual map run and the map run of an earning loop, going on and
// ended; and on Martwa strefa, whose data suppress every spell tree of the mage, a document that holds what
// only the actions or the branches of a suppressed skill give there loads back as it stands, since the map's
// suppression is a limit of the simulation at the move, not of the load (D-213, D-386). The states
// are made by the game's functions: a character created, the maps that open the two maps solved, the
// program laid on the list, the character sent or put into an earning loop and its game minutes passed;
// the practice and the bought ranks of the character are written into the team's character, as the other
// tests of the saved game do, and a crafted document is a copy of one of those documents with one value
// changed. Each crafted value is also made in a document of the same kind of Las — jar, which suppresses
// nothing, so that the two maps take the same crafted value. The expectations come from D-58 („Otul” gives
// Otulina), D-69 and D-71 („Dorzuć” adds to the campfire there), D-146 („Podmuch” ends the encounter in
// flight), D-386 (the load admits every game state the game's own functions make) and D-213 (a crafted
// document is refused only where it is badly built) in foundations/decisions.md.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  advanceMinutes,
  createCharacter,
  newGame,
  send,
  setPaused,
  setProgram,
  settleDeath,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import {
  advanceLoopRun,
  endLoopRun,
  startLoop,
} from "../../dist/browser/sim/loop.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { putOnPiece } from "../../dist/browser/sim/gear.js";
import { programFromRules } from "./program-fixture.mjs";
import { fullUnderstanding, completedByAll } from "./understanding-fixture.mjs";

const REAL_MS = 1760000000000;
const SAVE_MS = REAL_MS + 60000;
const DEAD_ZONE = "deadZone";
const WASTELAND = "wasteland";
const RAVINE = "forestRavine";
const SOLVED = [
  "forestEdge",
  "forest",
  "forestPack",
  RAVINE,
  WASTELAND,
  DEAD_ZONE,
];
/** The eight spell trees of the mage, all of which Martwa strefa suppresses. */
const SPELL_TREES = [
  "flameSpell",
  "wrapSpell",
  "sparkSpell",
  "gustSpell",
  "senseSpell",
  "renewSpell",
  "emberSpell",
  "frostSpell",
];

const always = (action) => ({ condition: { kind: "always" }, action });
const fewer = (item, value, action) => ({
  condition: { kind: "itemBelow", item, value },
  action,
});
const holding = (item, action) => ({
  condition: { kind: "itemBelow", item, value: 1, opposite: true },
  action,
});
/** A program that lives through both maps, its rules of spells passed over on Martwa strefa. */
const LIVING = programFromRules(
  always({ kind: "wrap" }),
  always({ kind: "spark" }),
  always({ kind: "strike", item: "stick" }),
  always({ kind: "kick" }),
  {
    condition: { kind: "satietyBelow", value: 60 },
    action: { kind: "eat", item: "berry" },
  },
  fewer("berry", 5, { kind: "gather", resource: "berry" }),
  fewer("berry", 1, { kind: "walkTo", resource: "berry" }),
  fewer("stick", 4, { kind: "gather", resource: "stick" }),
  fewer("stick", 1, { kind: "walkTo", resource: "stick" }),
  always({ kind: "explore" }),
  always({ kind: "wander" }),
);
/**
 * A program that completes Martwa strefa: it strikes with a club, drops the loot and makes the bandages
 * the map asks for in the backpack from its moss. Its mage holds what `armed` puts on.
 */
const BANDAGING = programFromRules(
  always({ kind: "strike", item: "club" }),
  always({ kind: "kick" }),
  {
    condition: { kind: "satietyBelow", value: 60 },
    action: { kind: "eat", item: "berry" },
  },
  holding("wolfHide", { kind: "drop", item: "wolfHide" }),
  holding("wolfFang", { kind: "drop", item: "wolfFang" }),
  fewer("berry", 5, { kind: "gather", resource: "berry" }),
  fewer("berry", 1, { kind: "walkTo", resource: "berry" }),
  fewer("bandage", 6, { kind: "craft", item: "bandage" }),
  fewer("moss", 2, { kind: "gather", resource: "moss" }),
  fewer("bandage", 6, { kind: "walkTo", resource: "moss" }),
  always({ kind: "explore" }),
  always({ kind: "wander" }),
);
/** A program that only explores, so the character dies. */
const EXPLORING = programFromRules(always({ kind: "explore" }));
/** A program that crafts a campfire, which nothing on Martwa strefa lights. */
const BUILDING = programFromRules(
  always({ kind: "craftCampfire" }),
  fewer("stick", 6, { kind: "gather", resource: "stick" }),
  fewer("stick", 6, { kind: "walkTo", resource: "stick" }),
  always({ kind: "explore" }),
  always({ kind: "wander" }),
);

/** The practice and the ranks of the mage: a branch bought in most of the spell trees. */
const SKILLS = {
  oneHandedCombat: { practice: 300, ranks: { strongerStrike: 4 } },
  kicking: { practice: 30, ranks: { heavierKick: 2 } },
  sparkSpell: { practice: 130, ranks: { firstBlow: 1 } },
  gustSpell: { practice: 55, ranks: { galeOpening: 1 } },
  flameSpell: { practice: 14, ranks: { cleanFlame: 1 } },
  wrapSpell: { practice: 35, ranks: { secondSkin: 1 } },
};
/**
 * The bought „Wprawny krok”, whose shorter exploration shifts the activities off the grid of five
 * minutes, so that a walk can end in the minute in which Pustkowie's streak of 196 minutes completes it.
 */
const SHORT_EXPLORING = {
  exploration: { practice: 15, ranks: { practicedStep: 1 } },
};

/**
 * `state` with its mage holding a club and a hide shield, each put on from the chest with the game's own
 * act.
 */
function armed(state) {
  let next = {
    ...state,
    team: {
      ...state.team,
      chest: { ...state.team.chest, pieces: { club: 1, hideShield: 1 } },
      chestPieces: [pieceOfKind("club"), pieceOfKind("hideShield")],
    },
  };
  for (const [slot, item] of [
    ["mainHand", "club"],
    ["secondHand", "hideShield"],
  ]) {
    const result = putOnPiece(next, next.team.characters[0].id, slot, item);
    assert.equal(result.refusal, null, `precondition: ${item} put on`);
    next = result.state;
  }
  return next;
}

/**
 * A game that knows everything, with `program` on its list and „Ala”, the mage of `SKILLS` and `more`.
 * For `BANDAGING` alone she also holds what `armed` puts on.
 */
function ready(program, more = {}) {
  let state = {
    ...newGame(),
    understanding: fullUnderstanding(),
    solvedMaps: [...SOLVED],
  };
  state = setProgram(state, program).state;
  state = createCharacter(state, "Ala").state;
  const [character] = state.team.characters;
  const skills = { ...character.skills, ...SKILLS, ...more };
  const trained = completedByAll({
    ...state,
    team: { ...state.team, characters: [{ ...character, skills }] },
  });
  return program === BANDAGING ? armed(trained) : trained;
}

const ended = (run) => run.death !== null || run.completion !== null;

/** The game with Ala sent to `mapId`, seeded from `seed`. */
const sent = (program, mapId, seed = 0, more = {}) =>
  send(ready(program, more), { mapId, characterId: 1 }, REAL_MS + seed * 1000)
    .state;

/** The game with Ala in an earning loop on `mapId`, seeded from `seed`. */
const looping = (program, mapId, seed = 0) =>
  startLoop(ready(program), { mapId, characterId: 1 }, REAL_MS + seed * 1000)
    .state;

/** On each map the program that completes it. */
const COMPLETER = { [WASTELAND]: LIVING, [DEAD_ZONE]: BANDAGING };

/** On each map a seed from which its program of `COMPLETER` completes it. */
const COMPLETING = { [WASTELAND]: 2, [DEAD_ZONE]: 12 };

/** The manual map run of `state` passed minute by minute until `done` holds of it. */
function passed(state, done) {
  let current = state;
  for (let minute = 0; minute < 1500 && !done(current.run); minute += 1)
    current = advanceMinutes(current, 1).state;
  assert.ok(done(current.run), "precondition: the map run got there");
  return current;
}

/** The earning loop of `state` passed minute by minute until `done` holds of its map run. */
function loopPassed(state, done) {
  let current = state;
  for (
    let minute = 0;
    minute < 1500 && !done(current.loops[1].run);
    minute += 1
  )
    current = advanceLoopRun(current, 1, 1).state;
  assert.ok(done(current.loops[1].run), "precondition: the map run got there");
  return current;
}

/** A map run that goes on, past an encounter whose turns resolved. */
const fought = (run) =>
  !ended(run) && run.current !== null && Boolean(run.lastCombat?.result);

/**
 * A map run of `mapId` that goes on: on Martwa strefa past an encounter whose turns resolved, and on
 * Pustkowie, which no creature attacks, with an Otulina lasting.
 */
const underWay = (mapId) =>
  mapId === WASTELAND
    ? (run) => !ended(run) && run.current !== null && run.wrap !== null
    : fought;

/** The saved document of `state` as the page saves it: a map run that goes on paused. */
function documentOf(state) {
  const waiting =
    state.run && !ended(state.run) ? setPaused(state, true).state : state;
  return JSON.parse(JSON.stringify(savedGame(withSaveTime(waiting, SAVE_MS))));
}

function assertLoads(name, document) {
  assert.deepEqual(
    loadSavedGame(structuredClone(document)),
    { ok: true, state: document.game },
    name,
  );
}

function assertRefused(name, document) {
  let result;
  assert.doesNotThrow(() => {
    result = loadSavedGame(document);
  }, `${name}: the load threw`);
  assert.deepEqual(result, { ok: false, reason: "shape" }, name);
}

/** `document` with `change` made to a copy of its game. */
function changed(document, change) {
  const copy = structuredClone(document);
  change(copy.game);
  return copy;
}

// invariant: save-version
// Catches a load that refuses a game state the game itself makes on one of the two maps, such as one
// that refuses an Otulina, a spell tree's practice and bought ranks or a spell's rule in the copy because
// the map suppresses the spells, or that refuses the unlit campfire the character crafts there: the game
// would write a save that its own load discards, and the player would lose the progress.
test("the map runs the game makes on Pustkowie and on Martwa strefa, manual and of an earning loop, going on and ended, load back as they were", () => {
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make, so the game never writes a saved game state that its own load discards."
  for (const mapId of [WASTELAND, DEAD_ZONE]) {
    const going = passed(sent(LIVING, mapId), underWay(mapId));
    assertLoads(`${mapId}: a manual map run going on`, documentOf(going));

    const completer = COMPLETER[mapId];
    const completed = passed(sent(completer, mapId, COMPLETING[mapId]), ended);
    assert.ok(completed.run.completion, "precondition: completed");
    assertLoads(`${mapId}: a manual map run completed`, documentOf(completed));

    const died = settleDeath(passed(sent(EXPLORING, mapId), ended), SAVE_MS);
    assert.ok(died.state.run.death, "precondition: died");
    assertLoads(
      `${mapId}: a manual map run ended in death`,
      documentOf(died.state),
    );

    const loop = loopPassed(looping(LIVING, mapId), underWay(mapId));
    assertLoads(`${mapId}: an earning loop going on`, documentOf(loop));

    for (const [name, program, end, seed] of [
      ["a completion", completer, "completion", COMPLETING[mapId]],
      ["a death", EXPLORING, "death", 0],
    ]) {
      const over = loopPassed(looping(program, mapId, seed), ended);
      assert.ok(over.loops[1].run[end], `precondition: ${name}`);
      const next = endLoopRun(over, 1, SAVE_MS).state;
      assert.equal(
        next.loops[1].runNumber,
        2,
        "precondition: the loop goes on",
      );
      assertLoads(`${mapId}: an earning loop after ${name}`, documentOf(next));
    }
  }

  const built = passed(
    sent(BUILDING, DEAD_ZONE, 22),
    (run) => run.campfires.length > 0,
  );
  assert.equal(built.run.campfires[0].minutesLeft, 0, "precondition: unlit");
  assertLoads("a campfire crafted on Martwa strefa", documentOf(built));
});

// invariant: save-version
// Catches a load that refuses a manual map run completed in the very minute in which a walk ended: the
// completed map run keeps that walk as its last activity, its character standing on the tile the walk
// headed for, so the load would discard a save the game itself wrote.
test("a map run completed in the minute in which a walk ended loads back, and its walk heading elsewhere is refused whole as shape", () => {
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make, so the game never writes a saved game state that its own load discards."
  for (const [mapId, seed, more] of [
    [WASTELAND, 10, SHORT_EXPLORING],
    [DEAD_ZONE, 1827, {}],
  ]) {
    const completed = passed(sent(COMPLETER[mapId], mapId, seed, more), ended);
    const { run } = completed;
    assert.ok(run.completion, "precondition: completed");
    assert.equal(run.current.endMinute, run.completion.minute, "precondition");
    assert.deepEqual(
      run.current.stepTo,
      run.character.at,
      "precondition: the walk ended on the character's tile",
    );
    const document = documentOf(completed);
    assertLoads(mapId, document);
    // A walk that ends later than the completion has not moved the character yet.
    assertRefused(
      `${mapId}: the walk still going on its own tile`,
      changed(document, (game) => (game.run.current.endMinute += 1)),
    );
    assertRefused(
      `${mapId}: the ended walk heading to a tile beside the character`,
      changed(document, (game) => {
        const { at } = game.run.character;
        game.run.current.stepTo = game.run.tiles.find(
          (tile) => Math.abs(tile.at.q - at.q) === 1 && tile.at.r === at.r,
        ).at;
      }),
    );
  }
});

/** The activity of a rule with `action` started in the map run's minute, five minutes long. */
const doing = (run, action) => ({
  activity: { kind: "rule", ruleId: 1, action },
  startMinute: run.minute,
  endMinute: run.minute + 5,
  stepTo: null,
});

/** The first turn of the result with an action of the character, which `action` replaces. */
function cast(run, action, damage) {
  const turn = run.lastCombat.result.exchanges.find(
    (each) => each.characterAction !== null,
  );
  turn.characterAction = {
    ...turn.characterAction,
    action,
    refill: false,
    damage,
    broke: false,
    missed: false,
    reaction: null,
  };
}

/**
 * What only a suppressed skill gives, each a change of a map run that goes on past an encounter: the
 * activities of the spells and of „Dorzuć”, which starts only over a campfire a spell lit; an Otulina;
 * a campfire that burns and a burning item; practice of a spell tree; and in the result of the
 * encounter the turns of the spells of combat, the flight of „Podmuch”, an Otulina and practice of a
 * spell tree.
 */
const SPELL_LEAVES = {
  ...Object.fromEntries(
    [
      { kind: "wrap" },
      { kind: "sense", resource: "moss" },
      { kind: "renew", item: "club" },
      { kind: "lightCampfire" },
      { kind: "lightItem", item: "stick" },
      { kind: "feedCampfire", item: "stick" },
    ].map((action) => [
      `the activity „${action.kind}” going on`,
      (run) => (run.current = doing(run, action)),
    ]),
  ),
  "an Otulina of minutes": (run) =>
    (run.wrap = { kind: "timed", minutesLeft: 10 }),
  "an Otulina of blows": (run) =>
    (run.wrap = { kind: "lasting", blowsLeft: 2 }),
  "a campfire that burns": (run) =>
    run.campfires.push({
      at: { ...run.character.at },
      minutesLeft: 10,
      emberMinutesLeft: 0,
      embersUsed: false,
    }),
  "a burning item": (run) =>
    run.burningItems.push({
      item: "stick",
      at: { ...run.character.at },
      minutesLeft: 3,
    }),
  ...Object.fromEntries(
    SPELL_TREES.map((tree) => [
      `practice of ${tree}`,
      (run) => (run.practice[tree] = 1),
    ]),
  ),
  "a turn of „Iskra”": (run) => cast(run, { kind: "spark" }, 6),
  "a turn of „Podmuch”": (run) => cast(run, { kind: "gust" }, 0),
  "a turn of „Zawierucha”": (run) => cast(run, { kind: "gale" }, 0),
  "a turn of „Żar”": (run) => cast(run, { kind: "ember" }, 0),
  "a turn of „Szron”": (run) => cast(run, { kind: "frost" }, 0),
  "a flight by „Podmuch”": (run) => {
    const { result } = run.lastCombat;
    const turn = result.exchanges.at(-1);
    cast(
      { lastCombat: { result: { exchanges: [turn] } } },
      { kind: "gust" },
      0,
    );
    delete turn.characterAction.power;
    turn.characterAction.creatureHealth = 1;
    turn.creatureAction = null;
    result.outcome = "characterFled";
  },
  "an Otulina in the result": (run) =>
    (run.lastCombat.result.wrap = { kind: "timed", minutesLeft: 10 }),
  "practice of a spell tree in the result": (run) =>
    (run.lastCombat.result.practice.sparkSpell = 1),
};

/** The map runs of the saved documents: the manual one and that of an earning loop. */
const KINDS_OF_RUN = [
  [
    "a manual map run",
    (mapId) => passed(sent(LIVING, mapId), fought),
    (game) => game.run,
  ],
  [
    "a map run of an earning loop",
    (mapId) => loopPassed(looping(LIVING, mapId), fought),
    (game) => game.loops[1].run,
  ],
];

// invariant: save-version
// Catches a load that refuses or changes, on a map that suppresses a skill, what only that skill gives: the
// load keeps such a state as it stands, as on a map that suppresses nothing (D-213, D-386).
test("a map run on Martwa strefa that holds what only a suppressed skill gives loads back as it stands, as on Las — jar", () => {
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
  for (const [kind, make, runOf] of KINDS_OF_RUN) {
    const onDeadZone = documentOf(make(DEAD_ZONE));
    const onRavine = documentOf(make(RAVINE));
    assertLoads(`precondition: ${kind} on Martwa strefa`, onDeadZone);
    assertLoads(`precondition: ${kind} on Las — jar`, onRavine);
    for (const [name, change] of Object.entries(SPELL_LEAVES)) {
      assertLoads(
        `${kind} on Martwa strefa: ${name}`,
        changed(onDeadZone, (game) => change(runOf(game))),
      );
      assertLoads(
        `${kind} on Las — jar: ${name}`,
        changed(onRavine, (game) => change(runOf(game))),
      );
    }
  }
});

// invariant: save-version
// Catches a load that refuses or changes, on a map that suppresses a skill, game minutes counted to an action
// of that skill in the record of a manual map run, or practice of that skill gathered at an earning loop: the
// load keeps such a state as it stands, as on a map that suppresses nothing (D-213, D-386).
test("the minutes of a spell in the record of a manual map run on Martwa strefa, and practice of a spell tree gathered at its earning loop, load back as they stand", () => {
  /** One game minute of the record moved from „Eksploruj” to `kind`, so that the minutes still add up. */
  const moved = (kind) => (game) => {
    assert.ok(game.run.minutesByAction.explore > 0, "precondition: explored");
    game.run.minutesByAction.explore -= 1;
    game.run.minutesByAction[kind] += 1;
  };
  const onDeadZone = documentOf(passed(sent(LIVING, DEAD_ZONE), fought));
  const onRavine = documentOf(passed(sent(LIVING, RAVINE), fought));
  for (const kind of ["wrap", "sense", "renew", "lightCampfire", "lightItem"]) {
    assertLoads(
      `a minute of „${kind}” on Martwa strefa`,
      changed(onDeadZone, moved(kind)),
    );
    assertLoads(
      `a minute of „${kind}” on Las — jar`,
      changed(onRavine, moved(kind)),
    );
  }
  const gathered = (game) => (game.loops[1].practice.wrapSpell = 4);
  assertLoads(
    "practice of a spell tree at an earning loop on Martwa strefa",
    changed(
      documentOf(loopPassed(looping(LIVING, DEAD_ZONE), fought)),
      gathered,
    ),
  );
  assertLoads(
    "practice of a spell tree at an earning loop on Las — jar",
    changed(documentOf(loopPassed(looping(LIVING, RAVINE), fought)), gathered),
  );
});

const HOSTILE_VALUES = [
  null,
  true,
  0,
  -1,
  1.5,
  2 ** 53,
  "",
  "wrap",
  "characterFled",
  "wrapSpell",
  [],
  [null],
  {},
  { kind: "wrap" },
  { kind: "rule", ruleId: 1, action: { kind: "wrap" } },
  { kind: "sense" },
  { toString: 1, valueOf: 1 },
  { kind: { toString: 1, valueOf: 1 } },
  JSON.parse('{"__proto__":null}'),
  JSON.parse('{"wrapSpell":1,"__proto__":{}}'),
];

/** Each place under `value`, as the path of keys after `path` that leads to it. */
function placesIn(value, path) {
  if (typeof value !== "object" || value === null) return [];
  return Object.keys(value).flatMap((key) => [
    [...path, key],
    ...placesIn(value[key], [...path, key]),
  ]);
}

/** A copy of `document` with `edit` applied to the object holding the place `path` ends at. */
function editedAt(document, path, edit) {
  const copy = structuredClone(document);
  let holder = copy;
  for (const key of path.slice(0, -1)) holder = holder[key];
  edit(holder, path.at(-1));
  return copy;
}

// invariant: save-version
// Fault: a value at a place the load compares with what the map suppresses makes it throw something
// other than its own refusal, and the player gets „Spróbuj ponownie” for a damaged save for good.
test("no value a document can hold, at any place the load compares with the suppressed skills, throws out of the load", () => {
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
  const manual = changed(
    documentOf(passed(sent(LIVING, DEAD_ZONE), fought)),
    ({ run }) => {
      run.campfires.push({
        at: { ...run.character.at },
        minutesLeft: 0,
        emberMinutesLeft: 0,
        embersUsed: false,
      });
    },
  );
  const loop = documentOf(
    loopPassed(looping(LIVING, DEAD_ZONE), (run) => fought(run)),
  );
  loop.game.loops[1].practice = { exploration: 1 };
  assertLoads("precondition: the manual map run", manual);
  const inRun = [
    "mapId",
    "current",
    "wrap",
    "campfires",
    "burningItems",
    "practice",
  ];
  const result = ["lastCombat", "result"];
  const inResult = ["practice", "outcome", "exchanges", "wrap"];
  const runPlaces = (run) => [
    ...inRun.map((key) => [...run, key]),
    ...inResult.map((key) => [...run, ...result, key]),
  ];
  for (const [document, roots] of [
    [
      manual,
      [...runPlaces(["game", "run"]), ["game", "run", "minutesByAction"]],
    ],
    [
      loop,
      [
        ...runPlaces(["game", "loops", "1", "run"]),
        ["game", "loops", "1", "practice"],
      ],
    ],
  ]) {
    const valueAt = (path) =>
      path.reduce((holder, key) => holder[key], document);
    const places = roots.flatMap((root) => [
      root,
      ...placesIn(valueAt(root), root),
    ]);
    assert.ok(
      places.length >= 20,
      "precondition: the sweep reaches the places",
    );
    for (const path of places) {
      const label = path.join(".");
      for (const hostile of HOSTILE_VALUES)
        assert.doesNotThrow(
          () =>
            loadSavedGame(
              editedAt(document, path, (holder, key) => {
                holder[key] = structuredClone(hostile);
              }),
            ),
          label,
        );
      assert.doesNotThrow(
        () =>
          loadSavedGame(
            editedAt(document, path, (holder, key) => {
              delete holder[key];
            }),
          ),
        `${label} removed`,
      );
    }
  }
});
