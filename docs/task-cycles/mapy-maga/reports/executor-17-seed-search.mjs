// The load of a saved game on Pustkowie and on Martwa strefa. The game states the game's own functions
// make there load back as they were, a manual map run and the map run of an earning loop, going on and
// ended; and on Martwa strefa, whose data suppress every spell tree of the mage, a document that holds what
// only the actions or the branches of a suppressed skill give there is refused whole as shape. The states
// are made by the game's functions: a character created, the maps that open the two maps solved, the
// program laid on the list, the character sent or put into an earning loop and its game minutes passed;
// the practice and the bought ranks of the character are written into the team's character, as the other
// tests of the saved game do, and a crafted document is a copy of one of those documents with one value
// changed. Each crafted value is also made in a document of the same kind of Las — jar, which suppresses
// nothing and loads it, so that the refusal comes from the map. The expectations come from D-120 (on a map
// that suppresses a skill the character uses neither its actions nor its branches), D-58 („Otul” gives
// Otulina), D-69 and D-71 („Dorzuć” adds to the campfire there), D-140 („Rozbłysk” acts first,
// „Zawierucha” is its branch), D-146 („Podmuch” ends the encounter in flight), D-386 (the load admits
// every game state the game's own functions make) and D-213 (a crafted document is refused) in
// foundations/decisions.md.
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
import { programFromRules } from "../../tests/sim/program-fixture.mjs";
import { fullUnderstanding } from "../../tests/sim/understanding-fixture.mjs";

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
/** The six spell trees of the mage, all of which Martwa strefa suppresses. */
const SPELL_TREES = [
  "flameSpell",
  "wrapSpell",
  "sparkSpell",
  "gustSpell",
  "senseSpell",
  "renewSpell",
];

const always = (action) => ({ condition: { kind: "always" }, action });
const fewer = (item, value, action) => ({
  condition: { kind: "itemBelow", item, value },
  action,
});
/** A program that lives through both maps, its rules of spells passed over on Martwa strefa. */
const LIVING = programFromRules(
  always({ kind: "wrap" }),
  always({ kind: "spark" }),
  always({ kind: "strike", item: "stick" }),
  always({ kind: "kick" }),
  { condition: { kind: "satietyBelow", value: 60 }, action: { kind: "eat" } },
  fewer("berry", 5, { kind: "gather", resource: "berry" }),
  fewer("berry", 1, { kind: "walkTo", resource: "berry" }),
  fewer("stick", 4, { kind: "gather", resource: "stick" }),
  fewer("stick", 1, { kind: "walkTo", resource: "stick" }),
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
  sparkSpell: { practice: 70, ranks: { firstBlow: 1 } },
  gustSpell: { practice: 30, ranks: { galeOpening: 1 } },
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

/** A game that knows everything, with `program` on its list and „Ala”, the mage of `SKILLS` and `more`. */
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
  return {
    ...state,
    team: { ...state.team, characters: [{ ...character, skills }] },
  };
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

/** On each map a seed from which the program that lives through both maps completes it. */
const COMPLETING = { [WASTELAND]: 2, [DEAD_ZONE]: 8 };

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


const found = [];
for (let seed = 0; seed < 3000 && found.length < 5; seed += 1) {
  let state = sent(LIVING, DEAD_ZONE, seed);
  for (let minute = 0; minute < 1500 && !ended(state.run); minute += 1) state = advanceMinutes(state, 1).state;
  const { run } = state;
  if (!run.completion || run.current === null || run.current.endMinute !== run.completion.minute || run.current.stepTo === null) continue;
  const { at } = run.character;
  if (run.current.stepTo.q !== at.q || run.current.stepTo.r !== at.r) continue;
  if (!run.tiles.some((tile) => Math.abs(tile.at.q - at.q) === 1 && tile.at.r === at.r)) continue;
  found.push(seed);
}
console.log("walk-end seeds on", DEAD_ZONE, found.join(","));
