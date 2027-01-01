import assert from "node:assert/strict";
import { test } from "node:test";
import {
  advanceMinutes,
  createCharacter,
  end,
  newGame,
  passRealTime,
  restart,
  send,
  setPace,
  setPaused,
  setProgram,
  settleCompletion,
  settleDeath,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { markHintShown } from "../../dist/browser/sim/hints.js";
import { sendPlayer } from "../../dist/browser/sim/tutorial.js";
import {
  createProgram,
  deleteProgram,
  editProgram,
  emptyProgram,
  pickProgram,
} from "../../dist/browser/sim/programs.js";
import {
  loadSavedGame,
  SAVED_GAME_VERSION,
  savedGame,
} from "../../dist/browser/sim/saved-game.js";
import { buyBranch } from "../../dist/browser/sim/branch-ranks.js";
import { programFromRules } from "./program-fixture.mjs";
import { DOCUMENTS } from "./saved-game-documents.mjs";
import {
  DOCUMENT,
  editedAt,
  HEADQUARTERS,
  HOSTILE_VALUES,
  MINUTES_BY_ACTION,
  placesIn,
  RUN_RECORD,
  SEEN,
} from "./saved-game-fixture.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
  completedByAll,
} from "./understanding-fixture.mjs";
import { frozen as deepFreeze } from "./frozen.mjs";

/**
 * `counts` with the six items of the catalog at none (D-478, D-479): the dried berry, the mushroom,
 * the firewood, the torch, the herb and the poultice, and with the six items of the loot and the weapons
 * (D-121, D-128, D-144, D-145): the wolf's skin and fang, the bear's fur, the stone knife, the spear and the
 * fang knife, and with the six of the clothing and the shield (D-121, D-456, D-469): the fibre cap, tunic and
 * leggings, the leather tunic, the fur tunic and the hide shield, with the breastplate and the six
 * dishes, and with the two carcasses, the meat and the dried meat (D-480, D-1311). A backpack of
 * the saved game holds every item of the data, so the counts of a backpack written out here gain these;
 * the chest may hold any subset of the items.
 */
const withCatalogItems = (counts) => ({
  ...counts,
  driedBerry: 0,
  mushroom: 0,
  firewood: 0,
  torch: 0,
  herb: 0,
  poultice: 0,
  wolfHide: 0,
  wolfFang: 0,
  bearFur: 0,
  wolfCarcass: 0,
  bearCarcass: 0,
  meat: 0,
  driedMeat: 0,
  stoneKnife: 0,
  spear: 0,
  fangKnife: 0,
  sword: 0,
  fiberCap: 0,
  fiberTunic: 0,
  fiberLeggings: 0,
  leatherTunic: 0,
  furTunic: 0,
  hideShield: 0,
  breastplate: 0,
  berrySoup: 0,
  mossBrew: 0,
  mushroomsWithBerries: 0,
  stew: 0,
  pemmican: 0,
  herbBroth: 0,
});

/** `backpack` with the counts of „nosidło ze skóry”, of the things of extraction and of the lantern at none. */
const withCarrierCount = (backpack) => ({
  ...backpack,
  hideCarrier: 0,
  ore: 0,
  pickaxe: 0,
  ironPickaxe: 0,
  whetstone: 0,
  lantern: 0,
});
// The document of the current version is written out below as it stands, `DOCUMENT` with a manual
// map run and `HEADQUARTERS` with none, and each earlier version has a small document of its own
// further down, which the load refuses as another version whatever its game holds.
//
// `DOCUMENT` fills every optional branch of the game state: the chest with the pieces of the kinds
// kept piece by piece, the Understanding, the report's chest and trip lists, programs of content
// revision 0 and above, an earning loop whose two counts stand above 0 with the run below the longest,
// a map run with a campfire, a burning item, a combat record, a copy whose program was deleted, a
// discovery held, counts beside the copy's rules, and a character with an empty gear; a flight and a
// lost turn in a combat record, an Otulina of minutes and one of blows, hints of the tutorial counted
// as shown and brought back, and counts of the screen Wiedza; a working dish in the manual map run and
// at the camp, the streams of cooking and of dressing of each, the six dishes counted in each
// backpack, all at none but one stew, one „pemikan” and one „polewka ziołowa” in the backpack of the last
// combat's result, and the embers of a campfire and of the camp (D-1024). `HEADQUARTERS` holds the
// counts beside a program of the list, which a game state holds only outside a map run, and an earning
// loop in a combat going on, with no manual map run, no hint shown and none brought back. Their map runs are written paused, so the load's
// pause changes nothing in them. A change of the game state's shape makes the
// load refuse these documents; they are rewritten only together with a raised version, or while no
// saved game state of the current version exists anywhere. The furnace of their map runs is null, as their
// maps place none (D-993), and so are those fed, whom their maps lack (D-1090); `saved-game-documents.mjs`
// holds a document with a furnace and one with those fed, which `saved-game-fed.test.mjs` reads.

/** A tile of Las — głębiej, whose game minutes to enter a tile are 5; `q` written out by hand. */
function tile(col, row, q, revealed, stock) {
  return { col, row, at: { q, r: row }, revealed, stepMinutes: 5, stock };
}

const PROGRAM_1 = {
  groups: [
    {
      id: 1,
      name: "Program",
      condition: { kind: "always" },
      rules: [
        { id: 1, condition: { kind: "always" }, action: { kind: "explore" } },
      ],
    },
  ],
  nextGroupId: 2,
  nextRuleId: 2,
  tripPlan: { take: [], bring: [] },
};

/** A program of the earliest versions of the saved game, which has no trip plan. */
const OLD_PROGRAM = {
  groups: PROGRAM_1.groups,
  nextGroupId: 2,
  nextRuleId: 2,
};

/** `backpack` holding the three items of the current version beside its own: the stone, the rope and the club. */
const withNewItems = (backpack, stone = 0, rope = 0, club = 0) => ({
  ...backpack,
  stone,
  rope,
  club,
});

/** A piece of the club with its damage, the blows it withstands and the blows it has borne (D-471). */
const clubPiece = (damage, blows, wear) => ({
  kind: "club",
  numbers: { damage, blows },
  wear,
});

/** The empty gear: each of the nine slots the data has, in their order, holding none (D-456). */
const EMPTY_GEAR = {
  mainHand: null,
  secondHand: null,
  head: null,
  torso: null,
  legs: null,
  pocket1: null,
  pocket2: null,
  pocket3: null,
  back: null,
};

/** The pieces of a gear holding none, in each of its nine slots (D-456, D-469). */
const NO_GEAR_PIECES = { ...EMPTY_GEAR };

/** A list of conditions joined with „wszystkie”, and one joined with „którykolwiek” (D-491). */
const allOf = (...parts) => ({ connective: "all", parts });
const anyOf = (...parts) => ({ connective: "any", parts });

/**
 * A condition whose lists stand `depth` deep, the list at the top counting as the first: each list
 * holds the one inside it beside an „Zawsze”, so the innermost stands at `depth` (D-491).
 */
function listsDeep(depth) {
  let value = { kind: "always" };
  for (let level = 0; level < depth; level += 1)
    value = allOf(value, { kind: "always" });
  return value;
}

/** A new game with the character „Ala” and Las open to her, no hint shown. */
const newAlaGame = () =>
  createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state;

const START_MS = 1_760_000_000_000;

/** The start of Ala's map run on Las that the player makes. */
const startOnForest = (state) =>
  sendPlayer(state, { mapId: "forest", characterId: 1 }, START_MS).state;

/** The document the game saves of `state`, stamped with its save time as every save is (D-248). */
const saveOf = (state) => savedGame(withSaveTime(state, START_MS));

/**
 * The document the game saves of the first map run of a new game, begun by the player's start at its
 * first game minute in the pause of „Pauza”, and marked as begun paused for the tutorial (D-519).
 */
const FIRST_RUN = saveOf(startOnForest(newAlaGame()));

test("the windows of the archetypes counted as shown are saved and loaded with the other hints", () => {
  const shown = ["headquartersSteps", "craftsmanWindow", "cookWindow"];
  const state = shown.reduce(markHintShown, newAlaGame());
  const loaded = loadSavedGame(saveOf(state));
  assert.equal(loaded.ok, true);
  assert.deepEqual(loaded.state.hints, { shown, restored: false });
});

test("a map run the game starts, told nothing else, has a character with nature energy and no figure on its map", () => {
  assert.equal(FIRST_RUN.game.run.hasNatureEnergy, true);
  assert.equal(FIRST_RUN.game.run.figure, null);
});

test("a document of the current version loads into the state it describes", () => {
  // decision: D-992 "Besides the actions and conditions above, a camp program holds „Ugotuj — {potrawa}” and „Ugotuj w garnku — {potrawa}” with every dish, on its list of actions after „Wytwórz”, and the condition „Działanie potrawy” in the group „Ciało”; the program check takes them, and the load counts them among these lists."
  // decision: D-206 "A saved game state carries the version number of its shape, and the game loads whole only a saved game state whose version is the game's current one"
  // decision: D-482 "A hint counts as shown once it has stood on the screen, and the steps of a screen together once the player has gone past the last of them or skipped them; a hint shown does not come back in that game on any device unless the player brings the hints back (D-280), the game state holding which hints were shown, once for the game and not for each character."
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
  const { copy } = DOCUMENT.game.run;
  for (const program of [copy.program, copy.base])
    assert.ok(
      program.groups.some((group) =>
        group.condition.parts?.some((part) => "parts" in part),
      ),
      "precondition: the copy and its base hold a group with a bracket",
    );
  assert.ok(
    DOCUMENT.game.understanding.conditions.includes("itemBelow") &&
      DOCUMENT.game.programs
        .flatMap((entry) => entry.program.groups)
        .flatMap((group) => group.rules)
        .some(
          (rule) =>
            rule.condition.kind === "itemBelow" && rule.condition.opposite,
        ),
    "precondition: the Understanding holds „Zapas” and a rule „Zapas co najmniej”",
  );
  // The six branches that are no number (D-772), the actions and the condition they open in a
  // program, a branch with ranks of „Kopanie”, and „Zawierucha” and „Rzuć” in a fight, so the load below
  // has them to give back.
  const [alaOfDocument] = DOCUMENT.game.team.characters;
  const bought = Object.values(alaOfDocument.skills).flatMap((skill) =>
    Object.keys(skill.ranks),
  );
  for (const branch of [
    "dismantling",
    "warmMeal",
    "vigilance",
    "weaponThrow",
    "summoning",
    "greatRenewing",
    "heavierKick",
  ])
    assert.ok(bought.includes(branch), `precondition: ${branch} is bought`);
  const rules = DOCUMENT.game.programs.flatMap((entry) =>
    entry.program.groups.flatMap((group) => group.rules),
  );
  for (const kind of [
    "dismantleCampfire",
    "gale",
    "throwWeapon",
    "summon",
    "greatRenewal",
  ])
    assert.ok(
      rules.some((rule) => rule.action.kind === kind),
      `precondition: a program holds ${kind}`,
    );
  assert.ok(
    rules.some((rule) => rule.condition.kind === "attackPossibleWithin"),
    "precondition: a program holds „Czas do możliwej napaści”",
  );
  const fought = DOCUMENT.game.run.lastCombat.result.exchanges.map(
    (turn) => turn.characterAction?.action.kind,
  );
  assert.ok(fought.includes("gale") && fought.includes("throwWeapon"));
  const second = DOCUMENT.game.programs.find((entry) => entry.id === 3);
  const [, night] = second.program.groups;
  assert.ok(
    second.program.groups[0].rules.some((rule) => rule.condition.opposite) &&
      night.condition.parts[0].opposite &&
      night.condition.parts[1].parts[0].opposite,
    "precondition: a rule, a group's condition and a bracket hold a second direction",
  );
  assert.deepEqual(loadSavedGame(structuredClone(DOCUMENT)), {
    ok: true,
    state: DOCUMENT.game,
  });
  assert.deepEqual(loadSavedGame(structuredClone(HEADQUARTERS)), {
    ok: true,
    state: HEADQUARTERS.game,
  });
});

test("a document of the current version with the furnaces of its map runs loads with them", () => {
  // invariant: save-version
  const document =
    DOCUMENTS["a run by the furnace of its map and a loop by one"];
  assert.deepEqual(loadSavedGame(structuredClone(document)), {
    ok: true,
    state: document.game,
  });
});

test("the current version is the one the document of the current version is written with", () => {
  assert.equal(SAVED_GAME_VERSION, DOCUMENT.version);
});

// The `save` the server hands back: exactly `version`, `revision` and `game` (D-204).
test("the server's save of the current version loads into the game it holds, its revision left out", () => {
  // decision: D-206 "A saved game state carries the version number of its shape, and the game loads whole only a saved game state whose version is the game's current one"
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
  const save = {
    version: SAVED_GAME_VERSION,
    revision: 3,
    game: structuredClone(DOCUMENT.game),
  };
  assert.deepEqual(loadSavedGame(save), { ok: true, state: DOCUMENT.game });
  // D-206: 57 is the current version since the raise, so 56, 55, 54, 53, 52, 51, 50, 49, 48, 47, 46, 45, 44, 43, 42, 41, 40, 39, 38, 37, 36, 35, 34, 33, 32, 31, 30, 29, 28, 27,
  // 26, 25, 24, 23, 22, 21, 20, 19 and 14 are other ones.
  for (const version of [56, 55, 54, 53, 52, 51]) {
    assert.deepEqual(loadSavedGame({ ...save, version }), {
      ok: false,
      reason: "version",
    });
  }
  assert.deepEqual(loadSavedGame({ ...save, version: 50 }), {
    ok: false,
    reason: "version",
  });
  assert.deepEqual(loadSavedGame({ ...save, version: 49 }), {
    ok: false,
    reason: "version",
  });
  assert.deepEqual(loadSavedGame({ ...save, version: 48 }), {
    ok: false,
    reason: "version",
  });
  assert.deepEqual(loadSavedGame({ ...save, version: 47 }), {
    ok: false,
    reason: "version",
  });
  assert.deepEqual(loadSavedGame({ ...save, version: 46 }), {
    ok: false,
    reason: "version",
  });
  assert.deepEqual(loadSavedGame({ ...save, version: 45 }), {
    ok: false,
    reason: "version",
  });
  assert.deepEqual(loadSavedGame({ ...save, version: 44 }), {
    ok: false,
    reason: "version",
  });
  assert.deepEqual(loadSavedGame({ ...save, version: 43 }), {
    ok: false,
    reason: "version",
  });
  assert.deepEqual(loadSavedGame({ ...save, version: 42 }), {
    ok: false,
    reason: "version",
  });
  assert.deepEqual(loadSavedGame({ ...save, version: 41 }), {
    ok: false,
    reason: "version",
  });
  assert.deepEqual(loadSavedGame({ ...save, version: 40 }), {
    ok: false,
    reason: "version",
  });
  assert.deepEqual(loadSavedGame({ ...save, version: 39 }), {
    ok: false,
    reason: "version",
  });
  assert.deepEqual(loadSavedGame({ ...save, version: 38 }), {
    ok: false,
    reason: "version",
  });
  assert.deepEqual(loadSavedGame({ ...save, version: 37 }), {
    ok: false,
    reason: "version",
  });
  assert.deepEqual(loadSavedGame({ ...save, version: 36 }), {
    ok: false,
    reason: "version",
  });
  assert.deepEqual(loadSavedGame({ ...save, version: 35 }), {
    ok: false,
    reason: "version",
  });
  assert.deepEqual(loadSavedGame({ ...save, version: 34 }), {
    ok: false,
    reason: "version",
  });
  assert.deepEqual(loadSavedGame({ ...save, version: 33 }), {
    ok: false,
    reason: "version",
  });
  assert.deepEqual(loadSavedGame({ ...save, version: 32 }), {
    ok: false,
    reason: "version",
  });
  assert.deepEqual(loadSavedGame({ ...save, version: 31 }), {
    ok: false,
    reason: "version",
  });
  assert.deepEqual(loadSavedGame({ ...save, version: 30 }), {
    ok: false,
    reason: "version",
  });
  assert.deepEqual(loadSavedGame({ ...save, version: 28 }), {
    ok: false,
    reason: "version",
  });
  assert.deepEqual(loadSavedGame({ ...save, version: 29 }), {
    ok: false,
    reason: "version",
  });
  assert.deepEqual(loadSavedGame({ ...save, version: 27 }), {
    ok: false,
    reason: "version",
  });
  assert.deepEqual(loadSavedGame({ ...save, version: 26 }), {
    ok: false,
    reason: "version",
  });
  assert.deepEqual(loadSavedGame({ ...save, version: 25 }), {
    ok: false,
    reason: "version",
  });
  assert.deepEqual(loadSavedGame({ ...save, version: 24 }), {
    ok: false,
    reason: "version",
  });
  assert.deepEqual(loadSavedGame({ ...save, version: 23 }), {
    ok: false,
    reason: "version",
  });
  assert.deepEqual(loadSavedGame({ ...save, version: 22 }), {
    ok: false,
    reason: "version",
  });
  assert.deepEqual(loadSavedGame({ ...save, version: 21 }), {
    ok: false,
    reason: "version",
  });
  assert.deepEqual(loadSavedGame({ ...save, version: 20 }), {
    ok: false,
    reason: "version",
  });
  assert.deepEqual(loadSavedGame({ ...save, version: 19 }), {
    ok: false,
    reason: "version",
  });
  assert.deepEqual(loadSavedGame({ ...save, version: 14 }), {
    ok: false,
    reason: "version",
  });
});

test("a count of the Wiedza from 0 up to the length of its list loads, and the document saved by the game gives it back", () => {
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make, so the game never writes a saved game state that its own load discards."
  const lengths = {
    trees: 19,
    actions: 23,
    conditions: 10,
    items: 8,
    creatures: 1,
  };
  const none = { trees: 0, actions: 0, conditions: 0, items: 0, creatures: 0 };
  for (const seen of [none, lengths, SEEN]) {
    const loaded = loadSavedGame(
      changed((document) => (document.game.knowledgeSeen = { ...seen })),
    );
    assert.equal(loaded.ok, true);
    assert.deepEqual(loaded.state.knowledgeSeen, seen);
  }
  const state = changed(() => {}).game;
  assert.deepEqual(loadSavedGame(savedGame(state)), { ok: true, state });
});

/** A copy of `document` with `change` made to it. */
function changed(change, document = DOCUMENT) {
  const copy = structuredClone(document);
  change(copy);
  return copy;
}

/** The solved maps a document needs for its map run's map to count as solved: the maps before it and its own. */
function solvingItsMap(document) {
  document.game.solvedMaps = ["forestEdge", "forest", "forestDeep"];
}

/** The map run's map solved, and completed by Ala, the character of that map run (D-489). */
function completingItsMap(document) {
  solvingItsMap(document);
  document.game.team.characters[0].completedMaps = [
    ...document.game.solvedMaps,
  ];
}

/**
 * The document's map run ended in a death in its game minute, settled as `settlement` gives; by
 * default the death spent the third of the data's three uses, the document holding two spent before
 * it, so three are spent after it and none is left (D-190). The game no longer holds what only a map
 * run going on holds.
 */
function dead(
  document,
  settlement = { kind: "resurrectionUsed", usesSpent: 3 },
) {
  document.game.paused = false;
  document.game.discovery = null;
  document.game.realMsCarry = 0;
  document.game.run.death = { minute: 212, cause: "cold" };
  document.game.run.deathSettlement = settlement;
  // The outing is null while no run has ended with a fault (`RuleFaults`), and these documents end without one.
  document.game.ruleFaults = { rules: {}, outing: null };
}

/**
 * The document's map run completed its map, unsolved when the run started, in its game minute, with
 * the empty deposit; the game no longer holds what only a map run going on holds.
 */
function firstCompletion(document) {
  completingItsMap(document);
  document.game.paused = false;
  document.game.realMsCarry = 0;
  document.game.run.completion = { minute: 212 };
  document.game.ruleFaults = { rules: {}, outing: null };
  document.game.run.deposited = [];
}

/** A value nested `depth` arrays deep. */
function nested(depth) {
  let value = 1;
  for (let level = 0; level < depth; level += 1) value = [value];
  return value;
}

/** Freezes a value and everything it holds, so a write to it throws in strict code. */
function assertRefused(name, document, reason) {
  let result;
  assert.doesNotThrow(() => {
    result = loadSavedGame(document);
  }, `${name}: the load threw`);
  assert.deepEqual(result, { ok: false, reason }, name);
}

test("a map run that goes on comes back paused, at its game minute, pace and carried real time", () => {
  // decision: D-212 "A manual map run of a loaded saved game state that goes on comes back at the game minute of the save, paused, with the pace of the save, and the player resumes it with „Wznów”"
  const going = changed((document) => {
    document.game.paused = false;
    document.game.discovery = null;
  });
  const loaded = loadSavedGame(going);
  assert.equal(loaded.ok, true);
  assert.equal(loaded.state.paused, true);
  assert.equal(loaded.state.run.minute, 212);
  assert.equal(loaded.state.pace, 8);
  assert.equal(loaded.state.realMsCarry, 437.5);
  assert.deepEqual(loaded.state, { ...going.game, paused: true });
});

// Catches a load that drops the mark of a map run begun paused for the tutorial, or sets it on a map run
// the player started running, so that a reload takes a later map run for the first or the first for a
// later one.
// invariant: save-version
test("a map run begun paused for the tutorial comes back with its mark, and one begun running without it", () => {
  // decision: D-519 "A map run that the player's start began in the pause of the first paragraph carries a mark of it, which the saved game keeps"
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make, so the game never writes a saved game state that its own load discards"
  const first = FIRST_RUN.game;
  assert.deepEqual(
    [first.run.pausedForTutorial, first.run.minute, first.paused],
    [true, 0, true],
    "precondition: the first map run waits in the pause of its first minute, marked",
  );
  assert.deepEqual(loadSavedGame(structuredClone(FIRST_RUN)), {
    ok: true,
    state: first,
  });
  const later = saveOf(
    startOnForest(markHintShown(newAlaGame(), "firstRunWindow")),
  );
  assert.equal(
    later.game.run.pausedForTutorial,
    false,
    "precondition: a later map run begins running, unmarked",
  );
  // A later map run paused at its first game minute holds no mark: the pause is the player's.
  const pausedAtOnce = saveOf(setPaused(later.game, true).state);
  assert.deepEqual(loadSavedGame(structuredClone(pausedAtOnce)), {
    ok: true,
    state: pausedAtOnce.game,
  });
});

// Catches a load that takes a mark of the pause for the tutorial on a map run the player has resumed:
// such a document, which no game writes, would bring the window and the steps back on that map run.
// invariant: save-version
test("a map run marked as begun paused for the tutorial while the game is not paused is refused whole as shape", () => {
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
  assertRefused(
    "a mark on a map run at its first minute that is not paused",
    changed((document) => (document.game.paused = false), FIRST_RUN),
    "shape",
  );
  const resumedAndPaused = changed((document) => {
    document.game.paused = false;
    document.game.run.pausedForTutorial = false;
  }, FIRST_RUN);
  assert.deepEqual(
    loadSavedGame(resumedAndPaused),
    { ok: true, state: { ...resumedAndPaused.game, paused: true } },
    "the same map run unmarked loads, paused as D-212 gives",
  );
});

test("a map run that ended comes back as it ended", () => {
  // decision: D-212 "A manual map run of a loaded saved game state that goes on comes back at the game minute of the save, paused, with the pace of the save, and the player resumes it with „Wznów”; one that ended in a completion or in the character's death comes back with its screen after its end, with „Restart”, „Zakończ” and the copy open to editing as D-62, D-132 and D-173 give, and with the end-of-run window (D-368) open again, holding all it held but „Ostatnie minuty”, which stand only where the chronicle holds the entries (D-339)"
  // Each kind of settlement of a death (D-190, D-216); Ala's generation is 2 in the document.
  const died = changed((document) => dead(document));
  assert.deepEqual(loadSavedGame(died), { ok: true, state: died.game });
  const lost = changed((document) =>
    dead(document, { kind: "progressLost", generation: 2 }),
  );
  assert.deepEqual(loadSavedGame(lost), { ok: true, state: lost.game });
  // D-216: the number of that death stays, however far the character has gone on since.
  const earlier = changed((document) => {
    dead(document, { kind: "progressLost", generation: 2 });
    document.game.team.characters[0].generation = 5;
  });
  assert.deepEqual(loadSavedGame(earlier), { ok: true, state: earlier.game });
  // D-190: the death of a character with no practice leaves everything as it was.
  const bare = changed((document) => dead(document, { kind: "noPractice" }));
  assert.deepEqual(loadSavedGame(bare), { ok: true, state: bare.game });
  const completed = changed((document) => {
    document.game.paused = false;
    document.game.realMsCarry = 0;
    completingItsMap(document);
    document.game.run.completion = { minute: 212 };
    document.game.ruleFaults = { rules: {}, outing: null };
    // Out of the frozen bring list, in its order, each at most its count (D-179).
    document.game.run.deposited = [
      { item: "berry", count: 2 },
      { item: "stick", count: 4 },
    ];
  });
  assert.deepEqual(loadSavedGame(completed), {
    ok: true,
    state: completed.game,
  });
  // D-190: the first completion of a map is settled, or not yet, and then the clock's next reading settles it.
  for (const completionSettlement of [
    null,
    { kind: "resurrectionRenewed" },
    { kind: "resurrectionReady" },
  ]) {
    const settled = changed((document) => {
      firstCompletion(document);
      document.game.run.completionSettlement = completionSettlement;
    });
    assert.deepEqual(
      loadSavedGame(settled),
      { ok: true, state: settled.game },
      `${completionSettlement?.kind}`,
    );
  }
});

// invariant: solved-map-manual-run
test("a map run of a map its character has completed comes back marked, and its completion with the empty deposit", () => {
  // decision: D-214 "A manual map run is judged by the state when it starts, both whether its character has completed its map, which decides whether it pays practice (D-489), and whether the map is solved, which decides whether its completion returns a use of the resurrection (D-190), and it stays so to its end, on the screen after its end and after a load."
  const marked = changed((document) => {
    completingItsMap(document);
    document.game.run.solvedMapRun = true;
    document.game.run.characterCompletedMap = true;
  });
  assert.deepEqual(loadSavedGame(marked), {
    ok: true,
    state: { ...marked.game, paused: true },
  });
  const completed = changed((document) => {
    completingItsMap(document);
    document.game.paused = false;
    document.game.realMsCarry = 0;
    document.game.run.solvedMapRun = true;
    document.game.run.characterCompletedMap = true;
    document.game.run.completion = { minute: 212 };
    document.game.ruleFaults = { rules: {}, outing: null };
    document.game.run.deposited = [];
  });
  assert.deepEqual(loadSavedGame(completed), {
    ok: true,
    state: completed.game,
  });
  // A run of a map another character solved: the map's mark alone.
  const solvedByAnother = changed((document) => {
    solvingItsMap(document);
    document.game.run.solvedMapRun = true;
  });
  assert.deepEqual(loadSavedGame(solvedByAnother), {
    ok: true,
    state: { ...solvedByAnother.game, paused: true },
  });
  // A run begun before its map was solved and completed after it: unmarked, solved since.
  const first = changed((document) => {
    completingItsMap(document);
    document.game.paused = false;
    document.game.realMsCarry = 0;
    document.game.run.completion = { minute: 212 };
    document.game.ruleFaults = { rules: {}, outing: null };
    document.game.run.deposited = [];
  });
  assert.deepEqual(loadSavedGame(first), { ok: true, state: first.game });
});

test("a map run moving the character to a neighbouring tile loads with the move", () => {
  const moving = changed((document) => {
    document.game.run.current = {
      activity: { kind: "rule", ruleId: 1, action: { kind: "wander" } },
      startMinute: 210,
      endMinute: 215,
      stepTo: { q: 2, r: 1 },
    };
  });
  assert.deepEqual(loadSavedGame(moving), { ok: true, state: moving.game });
});

test("the load changes nothing passed to it, and the state it gives shares nothing with it", () => {
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
  const before = structuredClone(DOCUMENT);
  const frozen = deepFreeze(structuredClone(DOCUMENT));
  assert.equal(loadSavedGame(frozen).ok, true);
  assert.deepEqual(frozen, before);
  const refused = changed((document) => (document.game.pace = 3));
  const refusedBefore = structuredClone(refused);
  assertRefused("a refused frozen document", deepFreeze(refused), "shape");
  assert.deepEqual(refused, refusedBefore);
  const passed = structuredClone(DOCUMENT);
  const { state } = loadSavedGame(passed);
  passed.game.run.tiles[0].stock.stick = 1;
  passed.game.programs[0].program.groups[0].rules.pop();
  passed.game.team.characters[0].traits.carryingCapacity = 3;
  passed.game.run.copy.base.groups[0].rules[1].condition.value = 2;
  passed.game.run.minutesByAction.explore = 1;
  passed.game.run.enteredWith[0].count = 1;
  passed.game.run.enteredWith.pop();
  passed.game.team.characters[0].gear.mainHand = null;
  passed.game.team.characters[1].changedSlots.push("head");
  passed.game.run.character.gear.pocket1 = null;
  passed.game.loops[2].run.character.gear.mainHand = "stick";
  passed.game.team.characters[0].wear.stick = 0;
  passed.game.run.character.wear.stick = 0;
  passed.game.loops[2].run.character.wear.stick = 0;
  passed.game.run.lastCombat.result.wear.stick = 0;
  passed.game.run.lastCombat.result.exchanges[0].characterAction.broke = false;
  passed.game.team.chestPieces[0].wear = 0;
  passed.game.run.character.backpackPieces[0].numbers.blows = 30;
  passed.game.loops[2].run.character.gearPieces.mainHand.numbers.damage = 1;
  passed.game.run.lastCombat.result.backpackPieces.pop();
  passed.game.hints.shown.pop();
  assert.deepEqual(state, DOCUMENT.game);
});

// invariant: save-version
test("the team's moment of the next return below zero loads, as it is a safe integer of any sign", () => {
  // decision: D-386 "A moment of real time that the game state stores, the save time and the moment the next spent use of the account's resurrection returns, is a safe integer of milliseconds of any sign, which the load takes without comparing it with any clock; the function that stamps a save time, the function that settles a death and the function that settles the first completion of a map refuse a moment that is no safe integer with a RangeError, and the last two read no moment where there is nothing to settle"
  const before = changed((document) => {
    document.game.team.resurrectionNextReturnAtMs = -1500;
  });
  const loaded = loadSavedGame(before);
  assert.equal(loaded.ok, true);
  assert.equal(loaded.state.team.resurrectionNextReturnAtMs, -1500);
});

// invariant: save-version
test("the faults of rules load as they stand: each reason, a waited time still counting, and a map run that ended with its outing", () => {
  const loaded = loadSavedGame(DOCUMENT);
  assert.equal(loaded.ok, true);
  assert.deepEqual(loaded.state.ruleFaults, DOCUMENT.game.ruleFaults);
  const ended = changed((document) => {
    dead(document);
    document.game.ruleFaults = {
      rules: { 1: { reason: "threshold", waitedMs: 15000 } },
      outing: { map: "forestDeep", character: document.game.run.character.id },
    };
  });
  assert.deepEqual(
    loadSavedGame(ended).state.ruleFaults,
    ended.game.ruleFaults,
  );
});

test("a game with no map run and no faults loads, a fault with no map run and no outing is refused as shape, and a mark with its outing loads", () => {
  const headquarters = (faults) =>
    changed((document) => (document.game.ruleFaults = faults), HEADQUARTERS);
  assert.equal(
    loadSavedGame(headquarters({ rules: {}, outing: null })).ok,
    true,
  );
  assertRefused(
    "a fault below 15 000 ms with no map run",
    headquarters({
      rules: { 1: { reason: "covered", waitedMs: 7500 } },
      outing: null,
    }),
    "shape",
  );
  assertRefused(
    "a fault at 15 000 ms with no map run and no outing",
    headquarters({
      rules: { 1: { reason: "covered", waitedMs: 15000 } },
      outing: null,
    }),
    "shape",
  );
  // After „Zakończ” no map run stands, the counts stay beside their program, and the mark keeps its outing.
  const afterEnd = headquarters({
    rules: { 1: { reason: "covered", waitedMs: 15000 } },
    outing: {
      map: "forestDeep",
      character: HEADQUARTERS.game.team.characters[0].id,
    },
  });
  assert.deepEqual(
    loadSavedGame(afterEnd).state.ruleFaults,
    afterEnd.game.ruleFaults,
  );
  // With no run, the map and the character of the outing are checked against the data and the team alone.
  const absentCharacter = 9;
  assert.equal(
    HEADQUARTERS.game.team.characters.some((c) => c.id === absentCharacter),
    false,
  );
  assertRefused(
    "an outing of a map the data lack, with no map run",
    headquarters({
      rules: { 1: { reason: "covered", waitedMs: 15000 } },
      outing: {
        map: "nowhere",
        character: HEADQUARTERS.game.team.characters[0].id,
      },
    }),
    "shape",
  );
  assertRefused(
    "an outing of a character the team lacks, with no map run",
    headquarters({
      rules: { 1: { reason: "covered", waitedMs: 15000 } },
      outing: { map: "forestDeep", character: absentCharacter },
    }),
    "shape",
  );
});

test("a document of another version is refused as version, whatever its game holds", () => {
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
  // D-206: 57 is the current version, so 56 and the earlier ones stand in for another one.
  for (const version of [
    0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
    21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39,
    40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, -1,
  ]) {
    assertRefused(
      `version ${version}`,
      { ...structuredClone(DOCUMENT), version },
      "version",
    );
  }
  assertRefused(
    "version 16 of another shape",
    { version: 16, game: "Las" },
    "version",
  );
  assertRefused(
    "version 16 with an archetype absent from the data",
    changed((document) => {
      document.version = 16;
      document.game.team.characters[1].archetypeId = "fireMage";
    }),
    "version",
  );
});

const HINTS = { shown: ["headquartersSteps"], restored: false };
const PROGRAMS = [{ id: 1, name: "Program", kind: "map", program: PROGRAM_1 }];
const PROGRAMS_WITH_REVISION = [{ ...PROGRAMS[0], contentRevision: 0 }];

/** A small document of each version of the saved game before the current one, each under its version. */
const DOCUMENT_OF_VERSION = {
  1: {
    version: 1,
    game: { programs: [{ ...PROGRAMS[0], program: OLD_PROGRAM }] },
  },
  2: {
    version: 2,
    game: { programs: [{ ...PROGRAMS[0], program: OLD_PROGRAM }] },
  },
  3: { version: 3, game: { programs: PROGRAMS } },
  4: { version: 4, game: { programs: PROGRAMS } },
  5: { version: 5, game: { programs: PROGRAMS } },
  6: { version: 6, game: { programs: PROGRAMS } },
  7: { version: 7, game: { programs: PROGRAMS } },
  8: { version: 8, game: { programs: PROGRAMS } },
  9: { version: 9, game: { programs: PROGRAMS_WITH_REVISION } },
  10: { version: 10, game: { programs: PROGRAMS_WITH_REVISION } },
  11: { version: 11, game: { programs: PROGRAMS_WITH_REVISION } },
  12: { version: 12, game: { programs: PROGRAMS_WITH_REVISION } },
  13: { version: 13, game: { programs: PROGRAMS_WITH_REVISION } },
  14: { version: 14, game: { programs: PROGRAMS_WITH_REVISION } },
  15: { version: 15, game: { programs: PROGRAMS_WITH_REVISION } },
  16: { version: 16, game: { programs: PROGRAMS_WITH_REVISION } },
  17: { version: 17, game: { programs: PROGRAMS_WITH_REVISION } },
  18: {
    version: 18,
    game: { programs: PROGRAMS_WITH_REVISION, hints: HINTS },
  },
  19: {
    version: 19,
    game: { programs: PROGRAMS_WITH_REVISION, hints: HINTS },
  },
  20: {
    version: 20,
    game: { programs: PROGRAMS_WITH_REVISION, hints: HINTS },
  },
  21: {
    version: 21,
    game: { programs: PROGRAMS_WITH_REVISION, hints: HINTS },
  },
  22: {
    version: 22,
    game: { programs: PROGRAMS_WITH_REVISION, hints: HINTS },
  },
  23: {
    version: 23,
    game: { programs: PROGRAMS_WITH_REVISION, hints: HINTS },
  },
  24: {
    version: 24,
    game: { programs: PROGRAMS_WITH_REVISION, hints: HINTS },
  },
  25: {
    version: 25,
    game: { programs: PROGRAMS_WITH_REVISION, hints: HINTS },
  },
  26: {
    version: 26,
    game: { programs: PROGRAMS_WITH_REVISION, hints: HINTS },
  },
  27: {
    version: 27,
    game: { programs: PROGRAMS_WITH_REVISION, hints: HINTS },
  },
  28: {
    version: 28,
    game: { programs: PROGRAMS_WITH_REVISION, hints: HINTS },
  },
  29: {
    version: 29,
    game: { programs: PROGRAMS_WITH_REVISION, hints: HINTS },
  },
  30: {
    version: 30,
    game: { programs: PROGRAMS_WITH_REVISION, hints: HINTS },
  },
  31: {
    version: 31,
    game: { programs: PROGRAMS_WITH_REVISION, hints: HINTS },
  },
  32: {
    version: 32,
    game: { programs: PROGRAMS_WITH_REVISION, hints: HINTS },
  },
  33: {
    version: 33,
    game: { programs: PROGRAMS_WITH_REVISION, hints: HINTS },
  },
  34: {
    version: 34,
    game: { programs: PROGRAMS_WITH_REVISION, hints: HINTS },
  },
  35: {
    version: 35,
    game: { programs: PROGRAMS_WITH_REVISION, hints: HINTS },
  },
  36: {
    version: 36,
    game: { programs: PROGRAMS_WITH_REVISION, hints: HINTS },
  },
  37: {
    version: 37,
    game: { programs: PROGRAMS_WITH_REVISION, hints: HINTS },
  },
  38: {
    version: 38,
    game: { programs: PROGRAMS_WITH_REVISION, hints: HINTS },
  },
  39: {
    version: 39,
    game: { programs: PROGRAMS_WITH_REVISION, hints: HINTS },
  },
  40: {
    version: 40,
    game: { programs: PROGRAMS_WITH_REVISION, hints: HINTS },
  },
  41: {
    version: 41,
    game: { programs: PROGRAMS_WITH_REVISION, hints: HINTS },
  },
  42: {
    version: 42,
    game: { programs: PROGRAMS_WITH_REVISION, hints: HINTS },
  },
  43: {
    version: 43,
    game: { programs: PROGRAMS_WITH_REVISION, hints: HINTS },
  },
  44: {
    version: 44,
    game: { programs: PROGRAMS_WITH_REVISION, hints: HINTS },
  },
  45: {
    version: 45,
    game: { programs: PROGRAMS_WITH_REVISION, hints: HINTS },
  },
  46: {
    version: 46,
    game: { programs: PROGRAMS_WITH_REVISION, hints: HINTS },
  },
  47: {
    version: 47,
    game: { programs: PROGRAMS_WITH_REVISION, hints: HINTS },
  },
  48: {
    version: 48,
    game: { programs: PROGRAMS_WITH_REVISION, hints: HINTS },
  },
  49: {
    version: 49,
    game: { programs: PROGRAMS_WITH_REVISION, hints: HINTS },
  },
  50: {
    version: 50,
    game: { programs: PROGRAMS_WITH_REVISION, hints: HINTS },
  },
  51: {
    version: 51,
    game: { programs: PROGRAMS_WITH_REVISION, hints: HINTS },
  },
  52: {
    version: 52,
    game: { programs: PROGRAMS_WITH_REVISION, hints: HINTS },
  },
  53: {
    version: 53,
    game: { programs: PROGRAMS_WITH_REVISION, hints: HINTS },
  },
  54: {
    version: 54,
    game: { programs: PROGRAMS_WITH_REVISION, hints: HINTS },
  },
  55: {
    version: 55,
    game: { programs: PROGRAMS_WITH_REVISION, hints: HINTS },
  },
};

// invariant: save-version
for (const [name, document] of Object.entries(DOCUMENT_OF_VERSION)) {
  const version = Number(name);
  test(`the document of version ${version} is refused as version, whatever its game holds`, () => {
    // decision: D-206 "A saved game state carries the version number of its shape, and the game loads whole only a saved game state whose version is the game's current one"
    assert.equal(document.version, version);
    assert.ok(version < SAVED_GAME_VERSION);
    assertRefused(
      `the document of version ${version}`,
      structuredClone(document),
      "version",
    );
    assertRefused(
      `the game of the current version under version ${version}`,
      { ...structuredClone(DOCUMENT), version },
      "version",
    );
    assertRefused(
      `the game of version ${version} held under the current version`,
      { ...structuredClone(document), version: SAVED_GAME_VERSION },
      "shape",
    );
  });
}

// invariant: save-version
test("the document of the current version holds „nosidło ze skóry” on „Plecy” of a character and of its map run, a backpack above 15 pieces and minutes of „Wyrzuć”, and the load gives them back", () => {
  // decision: D-64 "The backpack's cap counts the places that all its items take together, and its height is the character's carrying capacity, raised by the item worn on „Plecy” where one is worn."
  const loaded = loadSavedGame(structuredClone(DOCUMENT));
  assert.equal(loaded.ok, true);
  const { state } = loaded;
  const [alaLoaded] = state.team.characters;
  assert.equal(alaLoaded.gear.back, "hideCarrier");
  assert.equal(alaLoaded.traits.carryingCapacity, 15);
  assert.equal(state.run.character.gear.back, "hideCarrier");
  assert.equal(state.run.lastCombat.result.gear.back, "hideCarrier");
  assert.equal(
    Object.values(state.run.character.backpack).reduce(
      (sum, pieces) => sum + pieces,
      0,
    ),
    19,
  );
  assert.equal(state.team.chest.pieces.hideCarrier, 1);
  assert.equal(state.run.minutesByAction.drop, 3);
});

// A condition of several is a list with one connective, each part a condition of the closed list or
// another list. The number 100 is the depth the program check reads to, `CONDITION_DEPTH_BOUND` of
// `src/browser/sim/program-check.ts`, not a sentence of D-491, which says only that a condition too deep to
// read is refused; the top list counts as the first.
// invariant: save-version
test("a bracket that stands more than 100 deep is refused whole as shape, one that stands 100 deep loads", () => {
  // decision: D-491 "A condition of several is a list with one connective, „wszystkie” for AND or „którykolwiek” for OR, each part of which is a condition of the closed list or another such list."
  // decision: D-491 "A condition nested so deep that the game does not read it is refused by the program check, as any faulty program is, and the editor makes no such condition."
  assertRefused(
    "a bracket that stands 101 deep",
    changed((document) => {
      document.game.programs[1].program.groups[1].condition = listsDeep(101);
    }),
    "shape",
  );
  const loaded = loadSavedGame(
    changed((document) => {
      document.game.programs[1].program.groups[1].condition = listsDeep(100);
    }),
  );
  assert.equal(loaded.ok, true, "a bracket that stands 100 deep loads");
});

// invariant: save-version
test("the document of the current version holds an Otulina of minutes and one of blows, the energy a fight left, a flight and a lost turn, and the load gives them back", () => {
  // decision: D-146 "„Podmuch” ends the encounter at the action of the character with no beaten creature: the attack remains unbeaten, and the record of the encounter gives that end a result of its own, other than the leaving of the creature at the limit of turns."
  const loaded = loadSavedGame(structuredClone(DOCUMENT));
  assert.equal(loaded.ok, true);
  const { state } = loaded;
  assert.deepEqual(state.run.wrap, { kind: "timed", minutesLeft: 40 });
  assert.deepEqual(state.run.lastCombat.result.wrap, {
    kind: "timed",
    minutesLeft: 57,
  });
  assert.equal(state.run.lastCombat.result.natureEnergy, 0.5);
  const ola = state.loops[2].run;
  assert.deepEqual(ola.wrap, { kind: "lasting", blowsLeft: 2 });
  assert.equal(ola.lastCombat.result.outcome, "characterFled");
  assert.deepEqual(
    ola.lastCombat.result.exchanges.map(
      (turn) => turn.creatureAction?.kind ?? null,
    ),
    ["strike", "strike", "strike", "strike", "lost", null],
  );
  assert.deepEqual(
    ola.lastCombat.result.exchanges.at(-1).characterAction.action,
    {
      kind: "gust",
    },
  );
  assert.deepEqual(ola.character.skills.sparkSpell, {
    practice: 130,
    ranks: { firstBlow: 1 },
  });
  assert.equal(state.loops[2].run.attackCooldownStart, 25);
  assert.equal(
    loadSavedGame(structuredClone(HEADQUARTERS)).state.loops[1].run.wrap,
    null,
  );
  assert.deepEqual(
    [
      state.run.minutesByAction.wrap,
      state.run.minutesByAction.sense,
      state.run.minutesByAction.renew,
    ],
    [5, 0, 0],
  );
});

// invariant: save-version
test("the team's uses spent load at their edges: none with no moment, and all of the data's three with one", () => {
  // decision: D-190 "The account has one resurrection, shared by all its characters, held as numbers of the account, no item of any backpack, equipment or chest: a number of uses and the span of real time after which one used use returns, both set in the balance data, 3 uses and 4 hours to start."
  const none = changed((document) => {
    document.game.team.resurrectionUsesSpent = 0;
    document.game.team.resurrectionNextReturnAtMs = null;
  });
  assert.deepEqual(loadSavedGame(none), { ok: true, state: none.game });
  const all = changed((document) => {
    document.game.team.resurrectionUsesSpent = 3;
    document.game.team.resurrectionNextReturnAtMs = 1760000028800000;
  });
  assert.deepEqual(loadSavedGame(all), { ok: true, state: all.game });
});

// invariant: save-version
test("a death that spent a use keeps the uses spent after it, from one up to the data's count, and each loads", () => {
  // decision: D-190 "The death of a character with practice uses up one use while any is left, and a death of a character with practice with none left stops its earning loop."
  for (const usesSpent of [1, 2, 3]) {
    const loaded = changed((document) =>
      dead(document, { kind: "resurrectionUsed", usesSpent }),
    );
    assert.deepEqual(
      loadSavedGame(loaded),
      { ok: true, state: loaded.game },
      `uses spent ${usesSpent}`,
    );
  }
});

// invariant: save-version
test("a document whose character's archetype the data lacks is refused as archetype", () => {
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
  for (const archetypeId of ["fireMage", "toString", "__proto__"]) {
    assertRefused(
      archetypeId,
      changed((document) => {
        document.game.team.characters[1].archetypeId = archetypeId;
      }),
      "archetype",
    );
  }
  assertRefused(
    "an absent archetype beside another fault of shape",
    changed((document) => {
      document.game.team.characters[0].archetypeId = "fireMage";
      document.game.pace = 3;
    }),
    "archetype",
  );
});

// invariant: save-version
test("a value that is no object with a whole version is refused as shape", () => {
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
  const { game } = structuredClone(DOCUMENT);
  const cases = {
    null: null,
    undefined: undefined,
    "a number": 1,
    "a text": JSON.stringify(DOCUMENT),
    "a list": [1, game],
    "no version": { game },
    "a version as text": { version: "1", game },
    "a fractional version": { version: 1.5, game },
    "a version not a number": { version: NaN, game },
    "a version beyond the safe integers": { version: 1e300, game },
  };
  for (const [name, document] of Object.entries(cases))
    assertRefused(name, document, "shape");
});

/** An own data key named `__proto__`, as JSON.parse makes it, not the prototype. */
function defineProto(object, value) {
  Object.defineProperty(object, "__proto__", {
    value,
    enumerable: true,
    writable: true,
    configurable: true,
  });
}

/** Ola's earning loop in a document. */
const olaLoop = (document) => document.game.loops[2];

/**
 * The document's manual map run with nothing on „Plecy”, in its gear and in the gear of its combat's
 * result, and 15 pieces in its backpack, 7 sticks among them: the height of its backpack is then its
 * carrying capacity of 15, and the backpack stands at it (D-64).
 */
function nothingOnBack(document) {
  const { character, lastCombat } = document.game.run;
  character.gear.back = null;
  lastCombat.result.gear.back = null;
  character.backpack.stick = 7;
}

/** Ola's earning loop under the key `key` alone, with its character's number as the key names it. */
function loopUnder(document, key, number) {
  const loop = olaLoop(document);
  loop.run.character.id = number;
  document.game.loops = JSON.parse(`{"${key}":${JSON.stringify(loop)}}`);
}

/** Ola's line of the report, which is open. */
const openLine = (document) => document.game.awayReport[2];

/** Ewa's line of the report, which stopped away, and whose generation is 3 in the document. */
const stoppedLine = (document) => document.game.awayReport[0];

/** Crafted documents of the current version, each refused whole as shape. */
const CRAFTED = {
  // Keys exactly: none missing.
  "the game missing": (document) => delete document.game,
  "the pace missing": (document) => delete document.game.pace,
  "the streak missing": (document) => delete document.game.run.streak,
  "a tile's stock missing": (document) =>
    delete document.game.run.tiles[3].stock,
  "a rule's action missing": (document) =>
    delete document.game.run.copy.program.groups[0].rules[1].action,
  "the furnace of the map run missing": (document) =>
    delete document.game.run.furnace,
  "the furnace of an earning loop's map run missing": (document) =>
    delete olaLoop(document).run.furnace,
  // The maps of these documents place no furnace, so their map runs hold null and nothing else (D-993).
  "a furnace on a map without one": (document) =>
    (document.game.run.furnace = {
      at: { q: 1, r: 1 },
      minutesLeft: 0,
      emberMinutesLeft: 0,
    }),
  "a furnace of an earning loop on a map without one": (document) =>
    (olaLoop(document).run.furnace = {
      at: { q: 1, r: 1 },
      minutesLeft: 0,
      emberMinutesLeft: 0,
    }),
  "the furnace as a list": (document) => (document.game.run.furnace = []),
  "the furnace as false": (document) => (document.game.run.furnace = false),
  "the furnace as 0": (document) => (document.game.run.furnace = 0),
  "the furnace as an empty object": (document) =>
    (document.game.run.furnace = {}),
  // Keys exactly: none added.
  "a key beside the version and the game": (document) =>
    (document.savedAtMs = 1760000000000),
  "a key beside the version, the revision and the game": (document) => {
    document.revision = 3;
    document.savedAtMs = 1760000000000;
  },
  "a revision of 0": (document) => (document.revision = 0),
  "a revision below 0": (document) => (document.revision = -1),
  "a revision of none": (document) => (document.revision = null),
  "a wait holding a rule's number": (document) =>
    (document.game.run.current.activity = { kind: "wait", ruleId: 2 }),
  "a key added to the game": (document) => (document.game.gold = 100),
  "a key added to the map run": (document) => (document.game.run.speed = 2),
  "a key added to a character": (document) =>
    (document.game.team.characters[0].level = 9),
  // The generation is an identity from 1 up (D-190, D-220), the moment a safe integer of any sign
  // (D-386).
  "a character without its generation": (document) =>
    delete document.game.team.characters[0].generation,
  // The one resurrection is the team's: a character that still holds its own moment is of the
  // shape of the version before, and the team keeps exactly its uses spent and its moment of the next
  // return, not the one moment of version 7.
  "a character still holding a moment of readiness": (document) =>
    (document.game.team.characters[1].resurrectionReadyAtMs = 0),
  "the team with the moment of version 7 beside the new keys": (document) =>
    (document.game.team.resurrectionReadyAtMs = 1760000028800000),
  "the team with the moment of version 7 instead of the new keys": (
    document,
  ) => {
    delete document.game.team.resurrectionUsesSpent;
    delete document.game.team.resurrectionNextReturnAtMs;
    document.game.team.resurrectionReadyAtMs = 1760000028800000;
  },
  "a team without its uses spent": (document) =>
    delete document.game.team.resurrectionUsesSpent,
  "a team without its moment of the next return": (document) =>
    delete document.game.team.resurrectionNextReturnAtMs,
  "a key added to the team": (document) => (document.game.team.reserve = 1),
  // The uses spent are a whole count from 0 (D-190); the load puts no ceiling of the data's count on it (D-213).
  "uses spent below 0": (document) =>
    (document.game.team.resurrectionUsesSpent = -1),
  "uses spent of none": (document) =>
    (document.game.team.resurrectionUsesSpent = null),
  // The moment of the next return stands exactly while some use is spent, and is a safe integer of
  // any sign (D-386).
  "a moment of the next return with none spent": (document) => {
    document.game.team.resurrectionUsesSpent = 0;
  },
  "a moment of the next return of 0 with none spent": (document) => {
    document.game.team.resurrectionUsesSpent = 0;
    document.game.team.resurrectionNextReturnAtMs = 0;
  },
  "a moment of the next return missing with some spent": (document) =>
    (document.game.team.resurrectionNextReturnAtMs = null),
  "a moment of the next return below the safe integers": (document) =>
    (document.game.team.resurrectionNextReturnAtMs = -(2 ** 53)),
  "a generation of 0": (document) =>
    (document.game.team.characters[0].generation = 0),
  "a generation below 0": (document) =>
    (document.game.team.characters[0].generation = -1),
  "a generation of none": (document) =>
    (document.game.team.characters[0].generation = null),
  "a key added to a rule of a program": (document) =>
    (document.game.programs[0].program.groups[0].rules[0].note = "x"),
  "a key added to a condition of the copy": (document) =>
    (document.game.run.copy.program.groups[0].rules[1].condition.extra = 1),
  "a key added to a tile": (document) =>
    (document.game.run.tiles[0].height = 2),
  "a key added to a list": (document) =>
    (document.game.solvedMaps.extra = "forestDeep"),
  // Own keys only, `__proto__` included, as JSON.parse gives it.
  "the document with an own __proto__": (document) => defineProto(document, {}),
  "the pace given as an own __proto__ holding it": (document) => {
    delete document.game.pace;
    defineProto(document.game, { pace: 8 });
  },
  "a tile's stock with an own __proto__": (document) =>
    (document.game.run.tiles[1].stock = JSON.parse(
      '{"stick":12,"__proto__":{"berry":8}}',
    )),
  "a pick by the key __proto__": (document) =>
    (document.game.mapPrograms = JSON.parse('{"__proto__":3}')),
  "the counts with an own __proto__": (document) =>
    (document.game.ruleCounts = JSON.parse(
      '{"1":3,"2":9,"3":4,"4":0,"__proto__":{"5":1}}',
    )),
  "a condition of a program with an own __proto__": (document) =>
    (document.game.programs[0].program.groups[0].condition = JSON.parse(
      '{"kind":"always","__proto__":{"kind":"satietyBelow"}}',
    )),
  "the pace inherited, not own": (document) => {
    delete document.game.pace;
    Object.setPrototypeOf(document.game, { pace: 8 });
  },
  "the map run of another prototype": (document) =>
    Object.setPrototypeOf(document.game.run, Array.prototype),
  // Numbers finite, and safe integers for identities, counts and minutes.
  "the carried real time infinite": (document) =>
    (document.game.realMsCarry = Infinity),
  "the carried real time a whole second": (document) =>
    (document.game.realMsCarry = 1000),
  "the health not a number": (document) =>
    (document.game.run.body.health = NaN),
  "the nature energy minus infinity": (document) =>
    (document.game.run.natureEnergy = -Infinity),
  "the next program number unsafe": (document) =>
    (document.game.nextProgramId = 2 ** 53),
  "the game minute huge": (document) => (document.game.run.minute = 1e300),
  "the game minute fractional": (document) =>
    (document.game.run.minute = 212.5),
  "the seed beyond 32 bits": (document) => (document.game.run.seed = 2 ** 32),
  "a generator state below 0": (document) =>
    (document.game.run.attackRandom = -1),
  "a generator state of extraction as text": (document) =>
    (document.game.run.extractionRandom = "3141592653"),
  "a count of the backpack below 0": (document) =>
    (document.game.run.character.backpack.stick = -1),
  "a count of the counts as text": (document) =>
    (document.game.ruleCounts[2] = "9"),
  // Values on their closed lists.
  "a pace off the data's paces": (document) => (document.game.pace = 3),
  "a cause of death off its list": (document) => {
    dead(document);
    document.game.run.death.cause = "drowned";
  },
  "an outcome of combat off its list": (document) =>
    (document.game.run.lastCombat.result.outcome = "fled"),
  "a condition kind off the list": (document) =>
    (document.game.programs[1].program.groups[1].condition = {
      kind: "nightFalls",
    }),
  "an action kind off the list": (document) =>
    (document.game.run.copy.program.groups[0].rules[0].action = {
      kind: "teleport",
    }),
  "an activity kind off its list": (document) =>
    (document.game.run.current.activity = { kind: "sleep" }),
  "a creature's action off its list": (document) =>
    (document.game.run.lastCombat.result.exchanges[4].creatureAction = {
      kind: "howl",
    }),
  "a non-combat action in a combat record": (document) =>
    (document.game.run.lastCombat.result.exchanges[0].characterAction.action = {
      kind: "explore",
    }),
  "the pause as text": (document) => (document.game.paused = "true"),
  // Identifiers present in the data.
  "a map absent from the data": (document) =>
    (document.game.run.mapId = "desert"),
  "a solved map absent from the data": (document) =>
    (document.game.solvedMaps = ["forest", "desert"]),
  "a resource absent from the data": (document) =>
    (document.game.run.tiles[2].stock = { gold: 3 }),
  "an item absent from the backpack's items": (document) => {
    delete document.game.run.character.backpack.fiber;
    document.game.run.character.backpack.sabre = 0;
  },
  "an item absent from the data in the Understanding": (document) =>
    document.game.understanding.items.push("sabre"),
  "an item named twice in the Understanding": (document) =>
    document.game.understanding.items.push("stick"),
  "the Understanding without „Zawsze”": (document) =>
    document.game.understanding.conditions.shift(),
  // D-118: a new game's Understanding holds „Eksploruj”, so a saved one that lacks it is refused,
  // whatever else it holds and however the lack is written.
  "the Understanding without „Eksploruj”": (document) =>
    (document.game.understanding.actions =
      document.game.understanding.actions.filter((kind) => kind !== "explore")),
  "the Understanding with no action at all": (document) =>
    (document.game.understanding.actions = []),
  "the Understanding with „Eksploruj” named twice": (document) =>
    document.game.understanding.actions.push("explore"),
  "the Understanding with „Eksploruj” in place of a number": (document) =>
    (document.game.understanding.actions = [0]),
  "the Understanding whose actions are no list": (document) =>
    (document.game.understanding.actions = "explore"),
  "the Understanding with its actions missing": (document) =>
    delete document.game.understanding.actions,
  "the Understanding with „Eksploruj” and without „Zawsze”": (document) =>
    (document.game.understanding.conditions =
      document.game.understanding.conditions.filter(
        (kind) => kind !== "always",
      )),
  "the Understanding with a key beside its lists": (document) =>
    (document.game.understanding.skills = []),
  "a creature absent from the data": (document) =>
    (document.game.run.lastCombat.creatureId = "dragon"),
  "the campfire burning as an item": (document) =>
    (document.game.run.burningItems[0].item = "campfire"),
  "a resource of a program absent from the data": (document) =>
    (document.game.programs[1].program.groups[0].rules[0].action.resource =
      "gold"),
  // References the simulation follows.
  "the map run's character not in the team": (document) =>
    (document.game.run.character.id = 9),
  "two characters of one number": (document) =>
    (document.game.team.characters[1].id = 1),
  "a character's number reaching the next one": (document) =>
    (document.game.nextCharacterId = 2),
  "two programs of one number": (document) =>
    (document.game.programs[1].id = 1),
  "a program's number reaching the next one": (document) =>
    (document.game.nextProgramId = 3),
  "two programs of one name, letter case aside": (document) =>
    (document.game.programs[1].name = "PROGRAM"),
  "no program on the list": (document) => (document.game.programs = []),
  "the copy's program not on the list": (document) => {
    document.game.run.copy.programId = 2;
    document.game.run.copy.deletedName = null;
  },
  "the copy of a deleted program without its name": (document) =>
    (document.game.run.copy.deletedName = null),
  "the copy of a listed program with a deleted name": (document) =>
    (document.game.run.copy.programId = 3),
  "a pick for a character not in the team": (document) =>
    (document.game.mapPrograms = { 9: 3 }),
  "a pick of a program number never given": (document) =>
    (document.game.mapPrograms = { 2: 6 }),
  "a pick by a key that is no number": (document) =>
    (document.game.mapPrograms = { Ola: 3 }),
  "a camp program as a map program": (document) =>
    (document.game.mapPrograms = { 2: 5 }),
  "a map program as a camp program": (document) =>
    (document.game.campPrograms = { 2: 3 }),
  "a camp program for a character not in the team": (document) =>
    (document.game.campPrograms = { 9: 5 }),
  "a camp program as the one entered with last": (document) =>
    (document.game.lastEnteredProgram = 5),
  "a camp program as the one of the copy": (document) => {
    document.game.run.copy.programId = 5;
    document.game.run.copy.deletedName = null;
  },
  "a program with no kind": (document) => delete document.game.programs[0].kind,
  "a program of a kind the game has not": (document) =>
    (document.game.programs[0].kind = "home"),
  "a program of a kind by an inherited name": (document) =>
    (document.game.programs[0].kind = "toString"),
  "camp programs alone": (document) => {
    document.game.programs = [document.game.programs[3]];
    document.game.mapPrograms = {};
    document.game.lastEnteredProgram = null;
  },
  "a camp program with a trip plan": (document) =>
    document.game.programs[3].program.tripPlan.take.push({
      item: "stick",
      count: 1,
    }),
  "a camp program with an action of a map": (document) =>
    (document.game.programs[3].program.groups[0].rules[0].action = {
      kind: "explore",
    }),
  "a camp program with a condition of a map": (document) =>
    (document.game.programs[3].program.groups[0].rules[0].condition = {
      kind: "healthBelow",
      value: 30,
    }),
  "a camp program with a condition of a map in a list": (document) =>
    document.game.programs[3].program.groups[0].rules[1].condition.parts.push({
      kind: "awayFromCampfire",
    }),
  "a camp program with a condition of a map at a group": (document) =>
    (document.game.programs[3].program.groups[0].condition = {
      kind: "hereBelow",
      resource: "berry",
      value: 1,
    }),
  "counts beside a program during a map run": (document) =>
    (document.game.countsProgram = 1),
  "counts lacking a rule of the copy": (document) =>
    delete document.game.ruleCounts[4],
  "counts of a rule the copy lacks": (document) =>
    (document.game.ruleCounts[7] = 0),
  "the character off the map's tiles": (document) =>
    (document.game.run.character.at = { q: 9, r: 9 }),
  "a campfire off the map's tiles": (document) =>
    (document.game.run.campfires[0].at = { q: -5, r: 0 }),
  "two campfires on one tile": (document) =>
    document.game.run.campfires.push({ at: { q: 1, r: 1 }, minutesLeft: 0 }),
  "a move to a tile no neighbour of the character's": (document) =>
    (document.game.run.current = {
      activity: { kind: "rule", ruleId: 1, action: { kind: "wander" } },
      startMinute: 210,
      endMinute: 215,
      stepTo: { q: 3, r: 1 },
    }),
  "a tile at other coordinates than its place": (document) =>
    (document.game.run.tiles[6].at = { q: 2, r: 1 }),
  "a death in another game minute than the map run's": (document) => {
    dead(document);
    document.game.run.death.minute = 100;
  },
  "a combat going on without the activity cleared": (document) =>
    (document.game.run.activeCombat = {
      creatureId: "wolf",
      attackMinute: 211,
      resolveMinute: 216,
    }),
  "a discovery held without a map run": (document) => {
    document.game.run = null;
    document.game.paused = false;
    document.game.realMsCarry = 0;
    document.game.ruleCounts = null;
    document.game.ruleFaults = { rules: {}, outing: null };
  },
  // The faults of rules (D-206): exactly the keys `rules` and `outing`, each entry exactly `reason` and `waitedMs`.
  "the faults without their outing": (document) =>
    delete document.game.ruleFaults.outing,
  "the faults without their rules": (document) =>
    delete document.game.ruleFaults.rules,
  "the faults with a key added": (document) =>
    (document.game.ruleFaults.extra = null),
  "a fault with a key added": (document) =>
    (document.game.ruleFaults.rules[1].extra = 1),
  "a fault without its waited time": (document) =>
    delete document.game.ruleFaults.rules[1].waitedMs,
  "a fault without its reason": (document) =>
    delete document.game.ruleFaults.rules[1].reason,
  // The reasons are the closed list: contradictory, covered and threshold.
  "a fault with a reason off the list": (document) =>
    (document.game.ruleFaults.rules[1].reason = "late"),
  "a fault with its reason as a number": (document) =>
    (document.game.ruleFaults.rules[1].reason = 1),
  // A waited time is a finite number from 0 to 15 000.
  "a fault waited as text": (document) =>
    (document.game.ruleFaults.rules[1].waitedMs = "7500"),
  "a fault waited as no number": (document) =>
    (document.game.ruleFaults.rules[1].waitedMs = null),
  "a fault waited for an infinite time": (document) =>
    (document.game.ruleFaults.rules[3].waitedMs = Infinity),
  "a fault waited above 15 000 ms": (document) =>
    (document.game.ruleFaults.rules[1].waitedMs = 15001),
  "a fault waited below 0 ms": (document) =>
    (document.game.ruleFaults.rules[3].waitedMs = -1),
  // A fault belongs to a rule the counts hold, and to none while the counts are null.
  "a fault of a rule the counts lack": (document) =>
    (document.game.ruleFaults.rules[7] = {
      reason: "covered",
      waitedMs: 15000,
    }),
  "a fault by a key that is no rule identity": (document) =>
    (document.game.ruleFaults.rules.first = {
      reason: "covered",
      waitedMs: 15000,
    }),
  "faults while the counts are null": (document) => {
    document.game.run = null;
    document.game.paused = false;
    document.game.realMsCarry = 0;
    document.game.discovery = null;
    document.game.ruleCounts = null;
    document.game.countsProgram = null;
  },
  // An entry below 15 000 ms stands only while the map run goes on; the outing is set only once the run ended, and with an entry.
  "a fault below 15 000 ms after a map run that ended": (document) => {
    dead(document);
    document.game.ruleFaults = {
      rules: { 1: { reason: "covered", waitedMs: 7500 } },
      outing: { map: "forestDeep", character: document.game.run.character.id },
    };
  },
  "an outing during a map run": (document) =>
    (document.game.ruleFaults.outing = {
      map: "forestDeep",
      character: document.game.run.character.id,
    }),
  "an outing with no fault": (document) => {
    dead(document);
    document.game.ruleFaults = {
      rules: {},
      outing: { map: "forestDeep", character: document.game.run.character.id },
    };
  },
  "no outing after a map run that ended with a fault at 15 000 ms": (
    document,
  ) => {
    dead(document);
    document.game.ruleFaults = {
      rules: { 1: { reason: "threshold", waitedMs: 15000 } },
      outing: null,
    };
  },
  // The run that ended stands in the document: its outing names its map and its character, no others.
  "an outing of another map than the ended run's": (document) => {
    dead(document);
    document.game.ruleFaults = {
      rules: { 1: { reason: "threshold", waitedMs: 15000 } },
      outing: { map: "forest", character: document.game.run.character.id },
    };
  },
  "an outing of another character than the ended run's": (document) => {
    dead(document);
    const other = document.game.team.characters.find(
      (character) => character.id !== document.game.run.character.id,
    ).id;
    document.game.ruleFaults = {
      rules: { 1: { reason: "threshold", waitedMs: 15000 } },
      outing: { map: "forestDeep", character: other },
    };
  },
  // Trip plans and the transfers of a map run (D-179, D-181).
  "a program without its trip plan": (document) =>
    delete document.game.programs[0].program.tripPlan,
  "a trip plan without its bring list": (document) =>
    delete document.game.run.copy.base.tripPlan.bring,
  "a key added to a trip plan's entry": (document) =>
    (document.game.programs[1].program.tripPlan.take[0].note = "x"),
  "an item twice on a trip list": (document) =>
    document.game.run.copy.program.tripPlan.bring.push({
      item: "berry",
      count: 1,
    }),
  "an item absent from the data on a trip list": (document) =>
    (document.game.programs[1].program.tripPlan.bring[0].item = "sabre"),
  "a trip count of 0": (document) =>
    (document.game.programs[1].program.tripPlan.take[0].count = 0),
  "the map run without its frozen bring plan": (document) =>
    delete document.game.run.bringPlan,
  "the map run without its deposit": (document) =>
    delete document.game.run.deposited,
  "an item twice on the frozen bring plan": (document) =>
    document.game.run.bringPlan.push({ item: "stick", count: 1 }),
  "a frozen bring count beyond the safe integers": (document) =>
    (document.game.run.bringPlan[0].count = 2 ** 53),
  "a deposit before a completion": (document) =>
    (document.game.run.deposited = []),
  "a completion without its deposit": (document) => {
    completingItsMap(document);
    document.game.paused = false;
    document.game.realMsCarry = 0;
    document.game.run.completion = { minute: 212 };
    document.game.ruleFaults = { rules: {}, outing: null };
  },
  "a deposit of an item the frozen bring plan lacks": (document) => {
    completingItsMap(document);
    document.game.paused = false;
    document.game.realMsCarry = 0;
    document.game.run.completion = { minute: 212 };
    document.game.ruleFaults = { rules: {}, outing: null };
    document.game.run.deposited = [{ item: "moss", count: 1 }];
  },
  "a deposit above its planned count": (document) => {
    completingItsMap(document);
    document.game.paused = false;
    document.game.realMsCarry = 0;
    document.game.run.completion = { minute: 212 };
    document.game.ruleFaults = { rules: {}, outing: null };
    document.game.run.deposited = [{ item: "stick", count: 21 }];
  },
  "a deposit out of the frozen bring plan's order": (document) => {
    completingItsMap(document);
    document.game.paused = false;
    document.game.realMsCarry = 0;
    document.game.run.completion = { minute: 212 };
    document.game.ruleFaults = { rules: {}, outing: null };
    document.game.run.deposited = [
      { item: "stick", count: 4 },
      { item: "berry", count: 2 },
    ];
  },
  "a deposit of 0 pieces": (document) => {
    completingItsMap(document);
    document.game.paused = false;
    document.game.realMsCarry = 0;
    document.game.run.completion = { minute: 212 };
    document.game.ruleFaults = { rules: {}, outing: null };
    document.game.run.deposited = [{ item: "berry", count: 0 }];
  },
  // The mark of the map run and the solved maps (D-55, D-189).
  "the map run without its mark": (document) =>
    delete document.game.run.solvedMapRun,
  "a mark as text": (document) => (document.game.run.solvedMapRun = "false"),
  "a mark of 0": (document) => (document.game.run.solvedMapRun = 0),
  "a mark of none": (document) => (document.game.run.solvedMapRun = null),
  "a mark set on a map run whose map is not solved": (document) =>
    (document.game.run.solvedMapRun = true),
  "a mark unset on a map run whose map is solved, no completion": (
    document,
  ) => {
    solvingItsMap(document);
    document.game.run.solvedMapRun = false;
  },
  "a completion of a map absent from the solved maps": (document) => {
    document.game.paused = false;
    document.game.realMsCarry = 0;
    document.game.run.completion = { minute: 212 };
    document.game.ruleFaults = { rules: {}, outing: null };
    document.game.run.deposited = [];
  },
  "a marked completion without its deposit": (document) => {
    completingItsMap(document);
    document.game.paused = false;
    document.game.realMsCarry = 0;
    document.game.run.solvedMapRun = true;
    document.game.run.completion = { minute: 212 };
    document.game.ruleFaults = { rules: {}, outing: null };
  },
  // The settlement of a death (D-221, D-190): null exactly when the map run has no death, a closed
  // list of kinds, each with exactly its keys, and a generation from 2 up to the current one of the
  // map run's character. Ala's is 2 in the document.
  "the map run without its death settlement": (document) =>
    delete document.game.run.deathSettlement,
  "a death unsettled": (document) => dead(document, null),
  "a settlement on a map run going on": (document) =>
    (document.game.run.deathSettlement = { kind: "resurrectionUsed" }),
  "a settlement of everything lost on a map run going on": (document) =>
    (document.game.run.deathSettlement = {
      kind: "progressLost",
      generation: 2,
    }),
  "a settlement at a completion": (document) => {
    completingItsMap(document);
    document.game.paused = false;
    document.game.realMsCarry = 0;
    document.game.run.completion = { minute: 212 };
    document.game.ruleFaults = { rules: {}, outing: null };
    document.game.run.deposited = [];
    document.game.run.deathSettlement = { kind: "resurrectionUsed" };
  },
  "a settlement of a kind off its list": (document) =>
    dead(document, { kind: "revived" }),
  "a settlement of a kind every object inherits": (document) =>
    dead(document, { kind: "toString" }),
  "a settlement of the kind __proto__": (document) =>
    dead(document, { kind: "__proto__" }),
  "a settlement of a kind in other letter case": (document) =>
    dead(document, { kind: "ResurrectionUsed" }),
  "a settlement without its kind": (document) => dead(document, {}),
  "a settlement holding the kind as a number": (document) =>
    dead(document, { kind: 1 }),
  "a settlement as text": (document) => dead(document, "resurrectionUsed"),
  "a settlement as a number": (document) => dead(document, 1),
  "a settlement of false": (document) => dead(document, false),
  "a settlement as a list": (document) => dead(document, ["resurrectionUsed"]),
  "a settlement with its kind inherited": (document) =>
    dead(document, Object.create({ kind: "resurrectionUsed" })),
  "a settlement with an own __proto__": (document) =>
    dead(
      document,
      JSON.parse('{"kind":"resurrectionUsed","__proto__":{"generation":2}}'),
    ),
  "a resurrection used holding a generation": (document) =>
    dead(document, { kind: "resurrectionUsed", generation: 2 }),
  "a resurrection used with a key added": (document) =>
    dead(document, { kind: "resurrectionUsed", note: "x" }),
  // The death that spent a use keeps the uses spent after it: exactly the key `usesSpent`, a whole count
  // from 1 (D-190); the data's count of three is no ceiling of the load (D-213).
  "a resurrection used without its uses spent": (document) =>
    dead(document, { kind: "resurrectionUsed" }),
  "a resurrection used with none spent": (document) =>
    dead(document, { kind: "resurrectionUsed", usesSpent: 0 }),
  "a resurrection used with its uses spent below 0": (document) =>
    dead(document, { kind: "resurrectionUsed", usesSpent: -1 }),
  "a resurrection used with its uses spent fractional": (document) =>
    dead(document, { kind: "resurrectionUsed", usesSpent: 1.5 }),
  "a resurrection used with its uses spent as text": (document) =>
    dead(document, { kind: "resurrectionUsed", usesSpent: "2" }),
  "a resurrection used with its uses spent of none": (document) =>
    dead(document, { kind: "resurrectionUsed", usesSpent: null }),
  "a resurrection used with its uses spent not finite": (document) =>
    dead(document, { kind: "resurrectionUsed", usesSpent: Infinity }),
  "a resurrection used with its uses spent beyond the safe integers": (
    document,
  ) => dead(document, { kind: "resurrectionUsed", usesSpent: 2 ** 53 }),
  "a resurrection used with the old key of the uses left": (document) =>
    dead(document, { kind: "resurrectionUsed", usesLeft: 2 }),
  "a resurrection used with the old key beside the uses spent": (document) =>
    dead(document, { kind: "resurrectionUsed", usesSpent: 1, usesLeft: 2 }),
  "a resurrection used with its uses spent on a map run going on": (document) =>
    (document.game.run.deathSettlement = {
      kind: "resurrectionUsed",
      usesSpent: 2,
    }),
  "no practice holding a generation": (document) =>
    dead(document, { kind: "noPractice", generation: 1 }),
  "no practice with a key added": (document) =>
    dead(document, { kind: "noPractice", note: "x" }),
  "no practice on a map run going on": (document) =>
    (document.game.run.deathSettlement = { kind: "noPractice" }),
  "no practice at a completion": (document) => {
    completingItsMap(document);
    document.game.paused = false;
    document.game.realMsCarry = 0;
    document.game.run.completion = { minute: 212 };
    document.game.ruleFaults = { rules: {}, outing: null };
    document.game.run.deposited = [];
    document.game.run.deathSettlement = { kind: "noPractice" };
  },
  "no practice in the other letter case": (document) =>
    dead(document, { kind: "NoPractice" }),
  "everything lost without its generation": (document) =>
    dead(document, { kind: "progressLost" }),
  "everything lost with a key added": (document) =>
    dead(document, { kind: "progressLost", generation: 2, note: "x" }),
  "everything lost at generation 1": (document) =>
    dead(document, { kind: "progressLost", generation: 1 }),
  "everything lost at generation 0": (document) =>
    dead(document, { kind: "progressLost", generation: 0 }),
  "everything lost at a generation below 0": (document) =>
    dead(document, { kind: "progressLost", generation: -2 }),
  "everything lost at a fractional generation": (document) => {
    dead(document, { kind: "progressLost", generation: 2.5 });
    document.game.team.characters[0].generation = 3;
  },
  "everything lost at a generation as text": (document) =>
    dead(document, { kind: "progressLost", generation: "2" }),
  "everything lost at a generation of none": (document) =>
    dead(document, { kind: "progressLost", generation: null }),
  "everything lost at a generation not a number": (document) =>
    dead(document, { kind: "progressLost", generation: NaN }),
  "everything lost at a generation beyond the safe integers": (document) => {
    dead(document, { kind: "progressLost", generation: 2 ** 53 });
    document.game.team.characters[0].generation = Number.MAX_SAFE_INTEGER;
  },
  "everything lost above the character's current generation": (document) =>
    dead(document, { kind: "progressLost", generation: 3 }),
  "everything lost at a generation only another character reached": (
    document,
  ) => {
    dead(document, { kind: "progressLost", generation: 3 });
    document.game.team.characters[1].generation = 5;
  },
  // The settlement of a first completion (D-190, D-221): its key present, null unless the map run
  // completed a map not solved when it started, then null or one of a closed list of kinds, each
  // with exactly its key.
  "the map run without its completion settlement": (document) =>
    delete document.game.run.completionSettlement,
  "a completion settlement on a map run going on": (document) =>
    (document.game.run.completionSettlement = { kind: "resurrectionReady" }),
  "a completion settlement on a death": (document) => {
    dead(document);
    document.game.run.completionSettlement = { kind: "resurrectionRenewed" };
  },
  "a completion settlement on a completion of a solved map": (document) => {
    firstCompletion(document);
    document.game.run.solvedMapRun = true;
    document.game.run.completionSettlement = { kind: "resurrectionRenewed" };
  },
  "a completion settlement of a kind off its list": (document) => {
    firstCompletion(document);
    document.game.run.completionSettlement = { kind: "revived" };
  },
  "a completion settlement of a kind every object inherits": (document) => {
    firstCompletion(document);
    document.game.run.completionSettlement = { kind: "toString" };
  },
  "a completion settlement of the kind __proto__": (document) => {
    firstCompletion(document);
    document.game.run.completionSettlement = { kind: "__proto__" };
  },
  "a completion settlement without its kind": (document) => {
    firstCompletion(document);
    document.game.run.completionSettlement = {};
  },
  "a completion settlement with a key added": (document) => {
    firstCompletion(document);
    document.game.run.completionSettlement = {
      kind: "resurrectionRenewed",
      at: 1,
    };
  },
  "a completion settlement as text": (document) => {
    firstCompletion(document);
    document.game.run.completionSettlement = "resurrectionRenewed";
  },
  "a completion settlement of false": (document) => {
    firstCompletion(document);
    document.game.run.completionSettlement = false;
  },
  "an earning loop's map run with a completion settlement": (document) =>
    (olaLoop(document).run.completionSettlement = null),
  // The record of the map run (D-368): exactly its three keys, a
  // longest streak from the streak going on (16) to the game minute (212), a count of game minutes
  // for each kind of the closed list and none for another, summing to the game minute, and a list
  // of the items the character entered with as a trip list is read.
  "the map run without its longest streak": (document) =>
    delete document.game.run.longestStreak,
  "the map run without its game minutes by action": (document) =>
    delete document.game.run.minutesByAction,
  "the map run without what it entered with": (document) =>
    delete document.game.run.enteredWith,
  "a longest streak below the streak going on": (document) =>
    (document.game.run.longestStreak = 15),
  "a longest streak above the game minute": (document) =>
    (document.game.run.longestStreak = 213),
  "a longest streak below 0": (document) =>
    (document.game.run.longestStreak = -1),
  "a longest streak of none": (document) =>
    (document.game.run.longestStreak = null),
  "game minutes by action of none": (document) =>
    (document.game.run.minutesByAction = null),
  "game minutes by action as a list": (document) =>
    (document.game.run.minutesByAction = []),
  "a kind missing from the game minutes by action": (document) => {
    delete document.game.run.minutesByAction.wait;
    document.game.run.minutesByAction.explore += 2;
  },
  "a kind outside the closed list": (document) =>
    (document.game.run.minutesByAction.sleep = 0),
  "a combat action among the kinds": (document) =>
    (document.game.run.minutesByAction.kick = 0),
  "another combat action among the kinds": (document) =>
    (document.game.run.minutesByAction.strike = 0),
  "the former strike among the kinds": (document) =>
    (document.game.run.minutesByAction.strikeWithStick = 0),
  "a kind every object inherits": (document) =>
    (document.game.run.minutesByAction.toString = 0),
  "a kind named __proto__": (document) =>
    defineProto(document.game.run.minutesByAction, {}),
  "a count of game minutes below 0": (document) => {
    document.game.run.minutesByAction.explore = -1;
    document.game.run.minutesByAction.wander = 71;
  },
  "a fractional count of game minutes": (document) => {
    document.game.run.minutesByAction.explore = 39.5;
    document.game.run.minutesByAction.wander = 30.5;
  },
  "a count of game minutes as text": (document) =>
    (document.game.run.minutesByAction.explore = "40"),
  "a count of game minutes of none": (document) =>
    (document.game.run.minutesByAction.explore = null),
  "a count of game minutes not a number": (document) =>
    (document.game.run.minutesByAction.explore = NaN),
  "a count of game minutes beyond the safe integers": (document) =>
    (document.game.run.minutesByAction.explore = 2 ** 53),
  "counts of game minutes summing to less than the game minute": (document) =>
    (document.game.run.minutesByAction.explore = 39),
  "counts of game minutes summing to more than the game minute": (document) =>
    (document.game.run.minutesByAction.explore = 41),
  "what it entered with of none": (document) =>
    (document.game.run.enteredWith = null),
  "what it entered with as an object": (document) =>
    (document.game.run.enteredWith = {}),
  "an item twice among what it entered with": (document) =>
    document.game.run.enteredWith.push({ item: "stick", count: 1 }),
  "an item absent from the data among what it entered with": (document) =>
    (document.game.run.enteredWith[0].item = "sabre"),
  "an entry of what it entered with of count 0": (document) =>
    (document.game.run.enteredWith[0].count = 0),
  "an entry of what it entered with of a fractional count": (document) =>
    (document.game.run.enteredWith[0].count = 2.5),
  "an entry of what it entered with of a count as text": (document) =>
    (document.game.run.enteredWith[0].count = "4"),
  "an entry of what it entered with of a count beyond the safe integers": (
    document,
  ) => (document.game.run.enteredWith[0].count = 2 ** 53),
  "an entry of what it entered with without its count": (document) =>
    delete document.game.run.enteredWith[0].count,
  "an entry of what it entered with with a key added": (document) =>
    (document.game.run.enteredWith[0].note = "x"),
  "an entry of what it entered with of none": (document) =>
    (document.game.run.enteredWith[0] = null),
  "what it entered with with a hole": (document) =>
    (document.game.run.enteredWith[3] = { item: "berry", count: 1 }),
  "a key added to what it entered with": (document) =>
    (document.game.run.enteredWith.extra = 1),
  // The activity going on is an ordinary action or a wait, so no minute counts to a combat action.
  "a combat action as the activity going on": (document) =>
    (document.game.run.current.activity = {
      kind: "rule",
      ruleId: 2,
      action: { kind: "kick" },
    }),
  // The earning loop's map run is a plain one: none of the record.
  "an earning loop's map run with a longest streak": (document) =>
    (olaLoop(document).run.longestStreak = 3),
  "an earning loop's map run with game minutes by action": (document) =>
    (olaLoop(document).run.minutesByAction = { ...MINUTES_BY_ACTION }),
  "an earning loop's map run with what it entered with": (document) =>
    (olaLoop(document).run.enteredWith = []),
  // The chest, by item.
  "an item absent from the data in the chest": (document) =>
    (document.game.team.chest.pieces.sabre = 1),
  "a count of the chest below 0": (document) =>
    (document.game.team.chest.pieces.berry = -1),
  "a chest with an own __proto__": (document) =>
    (document.game.team.chest.pieces = JSON.parse(
      '{"stick":2,"__proto__":{"berry":8}}',
    )),
  // Skill trees, character skills and practice (D-191, D-193, D-195, D-200).
  "the Understanding without its trees": (document) =>
    delete document.game.understanding.trees,
  "a tree absent from the data": (document) =>
    document.game.understanding.trees.push("swimming"),
  "a tree named twice": (document) =>
    document.game.understanding.trees.push("exploration"),
  "the Understanding without its archetypes": (document) =>
    delete document.game.understanding.archetypes,
  "an archetype the data lack in the Understanding": (document) =>
    document.game.understanding.archetypes.push("hunter"),
  "an archetype named twice in the Understanding": (document) =>
    document.game.understanding.archetypes.push("craftsman"),
  "an archetype named twice in the held discovery": (document) =>
    document.game.discovery.archetypes.push("craftsman"),
  "a map run without whether its character has nature energy": (document) =>
    delete document.game.run.hasNatureEnergy,
  "nature energy of a character told by a number": (document) =>
    (document.game.run.hasNatureEnergy = 1),
  "a map run without its figure": (document) => delete document.game.run.figure,
  "a figure of an archetype the data lack": (document) =>
    (document.game.run.figure.archetype = "hunter"),
  "a figure off the map": (document) =>
    (document.game.run.figure.at = { q: 40, r: 40 }),
  "a figure with a key added": (document) =>
    (document.game.run.figure.name = "Jan"),
  "a tree absent from the data in the discovery": (document) =>
    document.game.discovery.trees.push("swimming"),
  "a character without its skills": (document) =>
    delete document.game.team.characters[0].skills,
  "a skill absent from the data": (document) =>
    (document.game.team.characters[1].skills.swimming = {
      practice: 0,
      ranks: {},
    }),
  "a key added to a character's skill": (document) =>
    (document.game.team.characters[0].skills.exploration.level = 3),
  "a skill without its ranks": (document) =>
    delete document.game.team.characters[1].skills.kicking.ranks,
  "practice below 0": (document) =>
    (document.game.team.characters[1].skills.kicking.practice = -1),
  "a branch absent from the data": (document) =>
    (document.game.team.characters[0].skills.exploration.ranks.flight = 1),
  "a rank of a branch of another tree": (document) =>
    (document.game.team.characters[0].skills.exploration.ranks.keenEye = 1),
  "a rank of 0": (document) =>
    (document.game.team.characters[0].skills.exploration.ranks.longStep = 0),
  "a fractional rank": (document) =>
    (document.game.team.characters[0].skills.exploration.ranks.practicedStep = 1.5),
  // Krzesanie ognia 2 gives one point, enough for Wprawne krzesanie, yet its tree is not known.
  "a rank bought in a tree the Understanding lacks": (document) =>
    (document.game.team.characters[1].skills.fireStriking = {
      practice: 2,
      ranks: { quickFlint: 1 },
    }),
  "ranks with an own __proto__": (document) =>
    (document.game.team.characters[0].skills.exploration.ranks = JSON.parse(
      '{"practicedStep":2,"__proto__":{"scout":1}}',
    )),
  "the map run's character without its skills": (document) =>
    delete document.game.run.character.skills,
  "the map run without its practice": (document) =>
    delete document.game.run.practice,
  "the map run's practice of a skill absent from the data": (document) =>
    (document.game.run.practice.swimming = 1),
  "the map run's practice at 0": (document) =>
    (document.game.run.practice.kicking = 0),
  "the map run's practice fractional": (document) =>
    (document.game.run.practice.exploration = 2.5),
  "the map run's practice by the key __proto__": (document) =>
    (document.game.run.practice = JSON.parse('{"__proto__":1}')),
  "a combat record without its practice": (document) =>
    delete document.game.run.lastCombat.result.practice,
  "a combat record's practice of a skill absent from the data": (document) =>
    (document.game.run.lastCombat.result.practice = { swimming: 1 }),
  "a patrol of a resource absent from the data": (document) =>
    (document.game.programs[1].program.groups[0].rules[1].action.resource =
      "gold"),
  // The tile count of the map's layout.
  "a tile fewer than the map's layout": (document) =>
    document.game.run.tiles.pop(),
  "a tile more than the map's layout": (document) =>
    document.game.run.tiles.push(tile(0, 5, -2, false, {})),
  "the tiles of Las on Las — głębiej": (document) =>
    (document.game.run.tiles = document.game.run.tiles.slice(0, 16)),
  // The save time (D-248, D-386): a safe integer of any sign, so a document unstamped is refused.
  "the game without its save time": (document) =>
    delete document.game.saveTimeMs,
  "a save time of none": (document) => (document.game.saveTimeMs = null),
  "a save time below the safe integers": (document) =>
    (document.game.saveTimeMs = -(2 ** 53)),
  // The moment the game was made (D-04, D-386): a safe integer of any sign, so a document without it, or
  // holding no safe integer, is refused.
  "the game without the moment it was made": (document) =>
    delete document.game.madeAtMs,
  "a moment of the game of none": (document) => (document.game.madeAtMs = null),
  "a moment of the game below the safe integers": (document) =>
    (document.game.madeAtMs = -(2 ** 53)),
  // The content revision of a program (D-442): beside its number, name and content, a safe integer from
  // 0; held in the content, in the copy of a map run or in the program of an earning loop, which hold
  // content alone, it is a key the program check does not know.
  "a program without its content revision": (document) =>
    delete document.game.programs[0].contentRevision,
  "a content revision below 0": (document) =>
    (document.game.programs[0].contentRevision = -1),
  "a content revision of none": (document) =>
    (document.game.programs[1].contentRevision = null),
  "a content revision held in the content of a program": (document) =>
    (document.game.programs[0].program.contentRevision = 0),
  "a content revision held in the copy of a map run": (document) =>
    (document.game.run.copy.program.contentRevision = 0),
  "a content revision held in the program of an earning loop": (document) =>
    (olaLoop(document).program.contentRevision = 0),
  // The earning loops (D-241): a key in canonical form naming a character of the team.
  "the game without its earning loops": (document) =>
    delete document.game.loops,
  "earning loops of none": (document) => (document.game.loops = null),
  "earning loops as a list": (document) => (document.game.loops = []),
  "an earning loop by a key with a leading zero": (document) =>
    loopUnder(document, "02", 2),
  "an earning loop by a key with a fraction": (document) =>
    loopUnder(document, "2.0", 2),
  "an earning loop by a key with white space": (document) =>
    loopUnder(document, " 2", 2),
  "an earning loop by a key that is no number": (document) =>
    loopUnder(document, "Ola", 2),
  "an earning loop by the key 0": (document) => loopUnder(document, "0", 0),
  "an earning loop by a key below 0": (document) =>
    loopUnder(document, "-2", -2),
  "an earning loop by the key __proto__": (document) =>
    loopUnder(document, "__proto__", 2),
  "an earning loop of a character not in the team": (document) =>
    loopUnder(document, "9", 9),
  "an earning loop of the character of the manual map run": (document) =>
    loopUnder(document, "1", 1),
  // Each key of an earning loop, present and alone.
  "an earning loop with a key added": (document) =>
    (olaLoop(document).pause = true),
  "an earning loop without its program": (document) =>
    delete olaLoop(document).program,
  "an earning loop without its map run": (document) =>
    delete olaLoop(document).run,
  "an earning loop without its run number": (document) =>
    delete olaLoop(document).runNumber,
  "an earning loop without its count of completions": (document) =>
    delete olaLoop(document).completed,
  "an earning loop without its practice": (document) =>
    delete olaLoop(document).practice,
  // Its program, by the program check.
  "an earning loop's program of none": (document) =>
    (olaLoop(document).program = null),
  "an earning loop's program without its trip plan": (document) =>
    delete olaLoop(document).program.tripPlan,
  "an earning loop's program with a key added to a rule": (document) =>
    (olaLoop(document).program.groups[0].rules[0].note = "x"),
  "an earning loop's program with a condition off the list": (document) =>
    (olaLoop(document).program.groups[1].condition = { kind: "nightFalls" }),
  "an earning loop's program with an item twice on a trip list": (document) =>
    olaLoop(document).program.tripPlan.take.push({ item: "berry", count: 1 }),
  "an earning loop's program nested deep": (document) =>
    (olaLoop(document).program.groups = nested(100000)),
  // Its map run: the checks of a map run, with exactly the keys of a `MapRun`.
  "an earning loop's map run of none": (document) =>
    (olaLoop(document).run = null),
  "an earning loop's map run with the copy of a manual one": (document) =>
    (olaLoop(document).run.copy = document.game.run.copy),
  "an earning loop's map run with a frozen bring plan": (document) =>
    (olaLoop(document).run.bringPlan = []),
  "an earning loop's map run with a deposit": (document) =>
    (olaLoop(document).run.deposited = null),
  "an earning loop's map run with a mark": (document) =>
    (olaLoop(document).run.solvedMapRun = false),
  "an earning loop's map run with a death settlement": (document) =>
    (olaLoop(document).run.deathSettlement = null),
  "an earning loop's map run with a key added": (document) =>
    (olaLoop(document).run.speed = 2),
  "an earning loop's map run without its streak": (document) =>
    delete olaLoop(document).run.streak,
  "an earning loop's map run on a map absent from the data": (document) =>
    (olaLoop(document).run.mapId = "desert"),
  "an earning loop's map run with a tile fewer than the map's layout": (
    document,
  ) => olaLoop(document).run.tiles.pop(),
  "an earning loop's character off the map's tiles": (document) =>
    (olaLoop(document).run.character.at = { q: 9, r: 9 }),
  "an earning loop's map run with its game minute fractional": (document) =>
    (olaLoop(document).run.minute = 42.5),
  "an earning loop's map run with its seed beyond 32 bits": (document) =>
    (olaLoop(document).run.seed = 2 ** 32),
  // The character of its map run: the key's, with skills its archetype allows.
  "an earning loop's character another of the team": (document) =>
    (olaLoop(document).run.character.id = 3),
  "an earning loop's character not in the team": (document) =>
    (olaLoop(document).run.character.id = 9),
  "an earning loop's character without its skills": (document) =>
    delete olaLoop(document).run.character.skills,
  "an earning loop's character with a skill absent from the data": (document) =>
    (olaLoop(document).run.character.skills = {
      ...olaLoop(document).run.character.skills,
      swimming: { practice: 0, ranks: {} },
    }),
  // Its map run goes on: no end, and so an activity or a combat going on.
  "an earning loop's map run ended in a death": (document) =>
    (olaLoop(document).run.death = { minute: 42, cause: "cold" }),
  "an earning loop's map run ended in a completion": (document) =>
    (olaLoop(document).run.completion = { minute: 42 }),
  "an earning loop's map run with no activity and no combat": (document) =>
    (olaLoop(document).run.current = null),
  "an earning loop's map run with an activity beside a combat": (document) =>
    (olaLoop(document).run.activeCombat = {
      creatureId: "wolf",
      attackMinute: 41,
      resolveMinute: 46,
    }),
  // Its map among the solved maps; the manual map run on forestDeep, unmarked, stands on its own.
  "an earning loop on a map absent from the solved maps": (document) =>
    (document.game.solvedMaps = []),
  // The maps each character completed (D-489, D-490): the key present, a list of maps of the data,
  // each once and each among the solved maps. Ola's earning loop goes on Las, which she completed.
  "a character without the maps it completed": (document) =>
    delete document.game.team.characters[0].completedMaps,
  "the maps a character completed as text": (document) =>
    (document.game.team.characters[2].completedMaps = "forest"),
  "the maps a character completed as none": (document) =>
    (document.game.team.characters[2].completedMaps = null),
  "a map a character completed twice": (document) =>
    (document.game.team.characters[2].completedMaps = ["forest", "forest"]),
  "a map a character completed that the data lack": (document) =>
    (document.game.team.characters[2].completedMaps = ["desert"]),
  "a map a character completed with a hole": (document) =>
    (document.game.team.characters[2].completedMaps = new Array(1)),
  "a map a character completed absent from the solved maps": (document) =>
    (document.game.team.characters[2].completedMaps = ["forestDeep"]),
  "an earning loop on a map its character has not completed": (document) =>
    (document.game.team.characters[1].completedMaps = ["forestEdge"]),
  // The mark of a map run of a map its character had completed (D-214): present, a truth value, set
  // only beside the mark of a solved map, and agreeing with the maps the character completed.
  "the map run without the character's mark": (document) =>
    delete document.game.run.characterCompletedMap,
  "a character's mark as text": (document) =>
    (document.game.run.characterCompletedMap = "false"),
  "a character's mark of 0": (document) =>
    (document.game.run.characterCompletedMap = 0),
  "a character's mark of none": (document) =>
    (document.game.run.characterCompletedMap = null),
  "a character's mark set on a map its character has not completed": (
    document,
  ) => {
    solvingItsMap(document);
    document.game.run.solvedMapRun = true;
    document.game.run.characterCompletedMap = true;
  },
  "a character's mark unset on a map its character has completed, no completion":
    (document) => {
      completingItsMap(document);
      document.game.run.solvedMapRun = true;
    },
  "a character's mark set without the mark of a solved map": (document) => {
    firstCompletion(document);
    document.game.run.characterCompletedMap = true;
  },
  "a completion of a map its character has not completed": (document) => {
    solvingItsMap(document);
    document.game.paused = false;
    document.game.realMsCarry = 0;
    document.game.run.completion = { minute: 212 };
    document.game.ruleFaults = { rules: {}, outing: null };
    document.game.run.deposited = [];
  },
  // The run number from 1, and completions a count below it.
  "a run number of 0, nothing completed": (document) => {
    olaLoop(document).runNumber = 0;
    olaLoop(document).completed = 0;
  },
  "a run number below 0": (document) => (olaLoop(document).runNumber = -4),
  "a run number of none": (document) => (olaLoop(document).runNumber = null),
  "completions below 0": (document) => (olaLoop(document).completed = -1),
  "completions equal to the run number": (document) =>
    (olaLoop(document).completed = 4),
  "completions above the run number": (document) =>
    (olaLoop(document).completed = 5),
  // The map runs completed in a row with no death and the loop record (D-241): both present, whole
  // numbers from 0, the run in a row not above the record.
  "an earning loop of the shape of version 8, with neither count": (
    document,
  ) => {
    delete olaLoop(document).inARow;
    delete olaLoop(document).loopRecord;
  },
  "an earning loop without its run in a row": (document) =>
    delete olaLoop(document).inARow,
  "an earning loop without its loop record": (document) =>
    delete olaLoop(document).loopRecord,
  "a run in a row above the loop record": (document) =>
    (olaLoop(document).inARow = 4),
  "a loop record below the run in a row": (document) =>
    (olaLoop(document).loopRecord = 1),
  "a run in a row below 0": (document) => {
    olaLoop(document).inARow = -1;
  },
  "a loop record below 0": (document) => {
    olaLoop(document).inARow = 0;
    olaLoop(document).loopRecord = -1;
  },
  "a run in a row of none": (document) => (olaLoop(document).inARow = null),
  "a loop record of none": (document) => (olaLoop(document).loopRecord = null),
  // Its practice, by `practice`.
  "an earning loop's practice of a skill absent from the data": (document) =>
    (olaLoop(document).practice.swimming = 1),
  "an earning loop's practice at 0": (document) =>
    (olaLoop(document).practice.kicking = 0),
  // The practice waiting at an earning loop is what „Odbierz” pays, so no value that could pay more than the
  // earning loop gathered is admitted: a negative one, one beyond the safe integers, one as text.
  "an earning loop's practice below 0": (document) =>
    (olaLoop(document).practice.exploration = -1),
  "the practice of an earning loop's map run without it": (document) =>
    delete olaLoop(document).run.practice,
  "the practice of an earning loop's map run below 0": (document) =>
    (olaLoop(document).run.practice = { exploration: -3 }),
  "the practice of an earning loop's map run fractional": (document) =>
    (olaLoop(document).run.practice = { exploration: 1.5 }),
  "the practice of an earning loop's map run beyond the safe integers": (
    document,
  ) => (olaLoop(document).run.practice = { exploration: 2 ** 53 }),
  "the practice of an earning loop's map run of a skill absent from the data": (
    document,
  ) => (olaLoop(document).run.practice = { swimming: 1 }),
  "an earning loop's practice by the key __proto__": (document) =>
    (olaLoop(document).practice = JSON.parse('{"__proto__":1}')),
  // The stopped earning loops (D-245, D-241): a character of the team, with no earning loop and not the
  // character of the manual map run; a value by `practice`.
  "the game without its stopped earning loops": (document) =>
    delete document.game.stoppedLoops,
  "stopped earning loops of none": (document) =>
    (document.game.stoppedLoops = null),
  "stopped earning loops as a list": (document) =>
    (document.game.stoppedLoops = []),
  "a stopped earning loop by a key with a leading zero": (document) =>
    (document.game.stoppedLoops = { "03": {} }),
  "a stopped earning loop by the key 0": (document) =>
    (document.game.stoppedLoops = { 0: {} }),
  "a stopped earning loop by the key __proto__": (document) =>
    (document.game.stoppedLoops = JSON.parse('{"__proto__":{}}')),
  "a stopped earning loop of a character not in the team": (document) =>
    (document.game.stoppedLoops = { 9: {} }),
  "a stopped earning loop of a character with an earning loop": (document) =>
    (document.game.stoppedLoops = { 2: {} }),
  "a stopped earning loop of the character of the manual map run": (document) =>
    (document.game.stoppedLoops = { 1: {} }),
  "a stopped earning loop of none": (document) =>
    (document.game.stoppedLoops = { 3: null }),
  "a stopped earning loop as a number": (document) =>
    (document.game.stoppedLoops = { 3: 9 }),
  "a stopped earning loop's practice of a skill absent from the data": (
    document,
  ) => (document.game.stoppedLoops[3].swimming = 1),
  "a stopped earning loop's practice at 0": (document) =>
    (document.game.stoppedLoops[3].kicking = 0),
  "a stopped earning loop's practice fractional": (document) =>
    (document.game.stoppedLoops[3].exploration = 2.5),
  // The report (D-246): a list of lines with exactly their keys.
  "the game without its report": (document) => delete document.game.awayReport,
  "a report of none": (document) => (document.game.awayReport = null),
  "a report that is no list": (document) => (document.game.awayReport = {}),
  "a report with a hole": (document) => (document.game.awayReport[5] = null),
  "a line of none": (document) => (document.game.awayReport[1] = null),
  "a line with a key added": (document) => (openLine(document).note = "x"),
  "a line without its character": (document) =>
    delete openLine(document).characterId,
  "a line without its minutes": (document) => delete openLine(document).minutes,
  "a line without its chest": (document) => delete openLine(document).chest,
  // The practice waiting stands at the earning loop, so a line that still holds it is no line.
  "a line still holding its practice": (document) =>
    (openLine(document).practice = { exploration: 14 }),
  "a line still holding an empty practice": (document) =>
    (openLine(document).practice = {}),
  "a line without its flag of a resurrection used": (document) =>
    delete openLine(document).resurrectionUsed,
  "a line without its stop": (document) => delete openLine(document).stop,
  // Its character in the team.
  "a line of a character not in the team": (document) =>
    (openLine(document).characterId = 9),
  "a line of the character number 0": (document) =>
    (openLine(document).characterId = 0),
  "a line of a character as text": (document) =>
    (openLine(document).characterId = "2"),
  "a line of a character of none": (document) =>
    (openLine(document).characterId = null),
  // Its minutes a count.
  "a line's minutes below 0": (document) => (openLine(document).minutes = -1),
  "a line's minutes fractional": (document) =>
    (openLine(document).minutes = 1.5),
  "a line's minutes as text": (document) => (openLine(document).minutes = "9"),
  "a line's minutes of none": (document) => (openLine(document).minutes = null),
  // Its chest: items of the data, each a non-zero safe integer.
  "a line's chest of none": (document) => (openLine(document).chest = null),
  "a line's chest of an item absent from the data": (document) =>
    (openLine(document).chest.sabre = 1),
  "a line's chest of a key every object inherits": (document) =>
    (openLine(document).chest = JSON.parse('{"toString":1}')),
  "a line's chest by the key __proto__": (document) =>
    (openLine(document).chest = JSON.parse('{"__proto__":1}')),
  "a line's chest holding a zero": (document) =>
    (openLine(document).chest.moss = 0),
  "a line's chest holding a negative zero": (document) =>
    (openLine(document).chest.moss = -0),
  "a line's chest fractional": (document) =>
    (openLine(document).chest.stick = 7.5),
  "a line's chest as text": (document) =>
    (openLine(document).chest.stick = "7"),
  "a line's chest beyond the safe integers": (document) =>
    (openLine(document).chest.stick = 2 ** 53),
  "a line's chest below the safe integers": (document) =>
    (openLine(document).chest.berry = -(2 ** 53)),
  // Its flag of a resurrection used.
  "a line's flag of a resurrection as text": (document) =>
    (openLine(document).resurrectionUsed = "true"),
  "a line's flag of a resurrection of 1": (document) =>
    (openLine(document).resurrectionUsed = 1),
  "a line's flag of a resurrection of none": (document) =>
    (openLine(document).resurrectionUsed = null),
  // Its stop: none, or a generation from 2 up to the character's current one with a flag.
  "a stop of false": (document) => (stoppedLine(document).stop = false),
  "a stop as text": (document) => (stoppedLine(document).stop = "away"),
  "a stop as a list": (document) => (stoppedLine(document).stop = [3, true]),
  "a stop with a key added": (document) =>
    (stoppedLine(document).stop.note = "x"),
  "a stop without its generation": (document) =>
    delete stoppedLine(document).stop.generation,
  "a stop without its flag": (document) =>
    delete stoppedLine(document).stop.away,
  "a stop's flag as text": (document) =>
    (stoppedLine(document).stop.away = "true"),
  "a stop's flag of none": (document) =>
    (stoppedLine(document).stop.away = null),
  "a stop at generation 1": (document) =>
    (stoppedLine(document).stop.generation = 1),
  "a stop at generation 0": (document) =>
    (stoppedLine(document).stop.generation = 0),
  "a stop at a fractional generation": (document) =>
    (stoppedLine(document).stop.generation = 2.5),
  "a stop at a generation as text": (document) =>
    (stoppedLine(document).stop.generation = "3"),
  "a stop at a generation of none": (document) =>
    (stoppedLine(document).stop.generation = null),
  "a stop above the character's current generation": (document) =>
    (stoppedLine(document).stop.generation = 4),
  "a stop at a generation only another character reached": (document) => {
    stoppedLine(document).characterId = 2;
  },
  // Its minutes against its stop, and one open line for a character.
  "an open line with no minute": (document) => (openLine(document).minutes = 0),
  "a line stopped away with no minute": (document) =>
    (stoppedLine(document).minutes = 0),
  "two open lines of one character": (document) =>
    document.game.awayReport.push({ ...openLine(document) }),
  // The judgings the browser remembers are no part of the game state (D-441): a document holding the
  // key, empty or filled, is of another shape.
  "an empty judgings key added to the game": (document) =>
    (document.game.judgings = {}),
  "a judgings key added to the game, filled as the browser stores a judging": (
    document,
  ) =>
    (document.game.judgings = {
      1: {
        1: {
          forest: {
            results: Array.from({ length: 12 }, () => "solved"),
            equipment: [{ item: "stick", count: 4 }],
          },
        },
      },
    }),
  // Deep nesting where a value stands.
  "the pace nested deep": (document) => (document.game.pace = nested(100000)),
  "a tile's stock nested deep": (document) =>
    (document.game.run.tiles[0].stock = { stick: nested(100000) }),
  "the groups of a program nested deep": (document) =>
    (document.game.programs[0].program.groups = nested(100000)),
};

// Lists of conditions (D-491): a list holds at least one part, a connective of the data, parts of the
// closed list or lists, and no list stands more than 100 deep; each case is refused whole as shape,
// in the group 2 of program 2 or in the rule 1 of its group 1.
Object.assign(CRAFTED, {
  "a list of conditions with no part": (document) =>
    (document.game.programs[1].program.groups[1].condition = allOf()),
  "a top list of one condition of the closed list": (document) =>
    (document.game.programs[1].program.groups[1].condition = {
      connective: "all",
      parts: [{ kind: "always" }],
    }),
  "a list with a connective outside the data": (document) =>
    (document.game.programs[1].program.groups[1].condition = {
      connective: "either",
      parts: [{ kind: "always" }, { kind: "always" }],
    }),
  "a list with a kind of condition off the closed list": (document) =>
    (document.game.programs[1].program.groups[1].condition = allOf(
      { kind: "always" },
      { kind: "nightFalls" },
    )),
  "a bracket inside a list, of no part": (document) =>
    (document.game.programs[1].program.groups[1].condition = allOf(
      { kind: "always" },
      anyOf(),
    )),
  "a rule's list of a part that is no condition": (document) =>
    (document.game.programs[1].program.groups[0].rules[0].condition = allOf(
      { kind: "always" },
      7,
    )),
  "a list standing 101 deep": (document) =>
    (document.game.programs[1].program.groups[1].condition = listsDeep(101)),
  "a list nested far deeper than the bound": (document) =>
    (document.game.programs[1].program.groups[1].condition = listsDeep(100000)),
});

// The bandage and the two verbs „Wytwórz” and „Opatrz” (D-443): a backpack holds exactly the data's
// items, the bandage among them; no tile holds a bandage, which is no resource; and the game minutes
// by action hold exactly the kinds of the data's ordinary actions, both verbs among them.
Object.assign(CRAFTED, {
  "the map run's backpack without the bandage": (document) =>
    delete document.game.run.character.backpack.bandage,
  "an earning loop's backpack without the bandage": (document) =>
    delete olaLoop(document).run.character.backpack.bandage,
  "the map run's backpack of version 9: the four items alone": (document) =>
    (document.game.run.character.backpack = {
      stick: 4,
      berry: 2,
      moss: 1,
      fiber: 0,
    }),
  "the map run's backpack with a bandage count below 0": (document) =>
    (document.game.run.character.backpack.bandage = -1),
  "the map run's backpack with a fractional bandage count": (document) =>
    (document.game.run.character.backpack.bandage = 0.5),
  "the map run's backpack with a bandage count as text": (document) =>
    (document.game.run.character.backpack.bandage = "1"),
  "the map run's backpack with a bandage count of none": (document) =>
    (document.game.run.character.backpack.bandage = null),
  "the map run's backpack with a bandage count beyond the safe integers": (
    document,
  ) => (document.game.run.character.backpack.bandage = 2 ** 53),
  "the map run's backpack with the bandage and an item the data lack": (
    document,
  ) => (document.game.run.character.backpack.sabre = 0),
  "a tile whose stock names the bandage": (document) =>
    (document.game.run.tiles[2].stock = { bandage: 1 }),
  "a tile whose stock names the bandage beside a resource": (document) =>
    (document.game.run.tiles[1].stock = { stick: 12, berry: 8, bandage: 1 }),
  "a tile of an earning loop's map run whose stock names the bandage": (
    document,
  ) => (olaLoop(document).run.tiles[2].stock = { bandage: 1 }),
  "the chest holding a bandage count below 0": (document) =>
    (document.game.team.chest.pieces.bandage = -1),
  "the chest holding a fractional bandage count": (document) =>
    (document.game.team.chest.pieces.bandage = 0.5),
  // „nosidło ze skóry” in a count of a backpack and of the chest (D-456, D-479), as any item is.
  "the chest holding a „nosidło ze skóry” count below 0": (document) =>
    (document.game.team.chest.pieces.hideCarrier = -1),
  "the chest holding a fractional „nosidło ze skóry” count": (document) =>
    (document.game.team.chest.pieces.hideCarrier = 0.5),
  "the map run's backpack without the count of „nosidło ze skóry”": (
    document,
  ) => delete document.game.run.character.backpack.hideCarrier,
  "the map run's backpack with a „nosidło ze skóry” count below 0": (
    document,
  ) => (document.game.run.character.backpack.hideCarrier = -1),
  "the map run's backpack with a fractional „nosidło ze skóry” count": (
    document,
  ) => (document.game.run.character.backpack.hideCarrier = 0.5),
  "the map run's backpack with „nosidło ze skóry” as text": (document) =>
    (document.game.run.character.backpack.hideCarrier = "1"),
  "a combat result's backpack with a „nosidło ze skóry” count below 0": (
    document,
  ) => (fought(document).backpack.hideCarrier = -1),
  // The record of „Wyrzuć”, the count `drop` of the game minutes by action (D-484), as „Załóż”'s is.
  "the game minutes by action without „Wyrzuć”": (document) => {
    delete document.game.run.minutesByAction.drop;
    document.game.run.minutesByAction.gather += 3;
  },
  "the game minutes by action with „Wyrzuć” below 0": (document) => {
    document.game.run.minutesByAction.drop = -1;
    document.game.run.minutesByAction.gather = 46;
  },
  "the game minutes by action with „Wyrzuć” fractional": (document) => {
    document.game.run.minutesByAction.drop = 2.5;
    document.game.run.minutesByAction.gather = 42.5;
  },
  "the game minutes by action with „Wyrzuć” as text": (document) =>
    (document.game.run.minutesByAction.drop = "3"),
  "the game minutes by action with „Wyrzuć” of none": (document) =>
    (document.game.run.minutesByAction.drop = null),
  "the game minutes by action with „Wyrzuć” beyond the safe integers": (
    document,
  ) => (document.game.run.minutesByAction.drop = 2 ** 53),
  "the game minutes by action summing to less with „Wyrzuć” counted": (
    document,
  ) => (document.game.run.minutesByAction.drop = 2),
  "the game minutes by action without „Wytwórz”": (document) => {
    delete document.game.run.minutesByAction.craft;
    document.game.run.minutesByAction.gather += 10;
  },
  "the game minutes by action without „Opatrz”": (document) => {
    delete document.game.run.minutesByAction.tend;
    document.game.run.minutesByAction.gather += 5;
  },
  "the game minutes by action without „Załóż”": (document) => {
    delete document.game.run.minutesByAction.equip;
    document.game.run.minutesByAction.gather += 4;
  },
  "the game minutes by action with „Załóż” below 0": (document) => {
    document.game.run.minutesByAction.equip = -1;
    document.game.run.minutesByAction.gather = 60;
  },
  "the game minutes by action with „Załóż” fractional": (document) => {
    document.game.run.minutesByAction.equip = 3.5;
    document.game.run.minutesByAction.gather = 55.5;
  },
  "the game minutes by action with „Załóż” as text": (document) =>
    (document.game.run.minutesByAction.equip = "4"),
  "the game minutes by action with „Załóż” of none": (document) =>
    (document.game.run.minutesByAction.equip = null),
  "the game minutes by action summing to less with „Załóż” counted": (
    document,
  ) => (document.game.run.minutesByAction.equip = 3),
  "the game minutes by action of version 9: neither verb": (document) => {
    delete document.game.run.minutesByAction.craft;
    delete document.game.run.minutesByAction.tend;
    document.game.run.minutesByAction.gather += 15;
  },
  "the game minutes by action with „Wytwórz” below 0": (document) => {
    document.game.run.minutesByAction.craft = -1;
    document.game.run.minutesByAction.gather = 66;
  },
  "the game minutes by action with „Opatrz” fractional": (document) => {
    document.game.run.minutesByAction.tend = 4.5;
    document.game.run.minutesByAction.gather = 55.5;
  },
  "the game minutes by action with „Wytwórz” as text": (document) =>
    (document.game.run.minutesByAction.craft = "10"),
  "the game minutes by action with „Opatrz” of none": (document) =>
    (document.game.run.minutesByAction.tend = null),
  "the game minutes by action with „Wytwórz” beyond the safe integers": (
    document,
  ) => (document.game.run.minutesByAction.craft = 2 ** 53),
  "the game minutes by action summing to less with „Opatrz” counted": (
    document,
  ) => (document.game.run.minutesByAction.tend = 4),
});

/** Ala, the character of the manual map run, who holds a stick and a bandage. */
const ala = (document) => document.game.team.characters[0];
/** Ola, the character of the earning loop, whose main hand the player changed. */
const ola = (document) => document.game.team.characters[1];
/** Ewa, whose earning loop stopped, so she has none. */
const ewa = (document) => document.game.team.characters[2];

/**
 * The places a gear stands in a document: a character of the team, the character of the manual map
 * run and the character of an earning loop's map run.
 */
const GEAR_PLACES_OF = {
  "a character's gear": (document) => ala(document).gear,
  "the map run's gear": (document) => document.game.run.character.gear,
  "an earning loop's gear": (document) => olaLoop(document).run.character.gear,
  "a combat result's gear": (document) =>
    document.game.run.lastCombat.result.gear,
};

/** The result of the last combat of the manual map run. */
const fought = (document) => document.game.run.lastCombat.result;

/**
 * What no gear holds (D-456): a piece in a slot whose place it does not fit, an item the data lack, a
 * slot missing or one more, a value of another type in a slot.
 */
const NOT_A_GEAR = {
  "a stick in a pocket": (gear) => (gear.pocket3 = "stick"),
  "a bandage in the main hand": (gear) => (gear.mainHand = "bandage"),
  "a stick in the second hand": (gear) => (gear.secondHand = "stick"),
  "a bandage on the head": (gear) => (gear.head = "bandage"),
  "berries, which fit no slot, in the main hand": (gear) =>
    (gear.mainHand = "berry"),
  "moss, which fits no slot, in a pocket": (gear) => (gear.pocket3 = "moss"),
  "a club, which fits the main hand, in a pocket": (gear) =>
    (gear.pocket2 = "club"),
  "a club in the second hand": (gear) => (gear.secondHand = "club"),
  "a rope, which fits no slot, in the main hand": (gear) =>
    (gear.mainHand = "rope"),
  "a stone, which fits no slot, in a pocket": (gear) =>
    (gear.pocket1 = "stone"),
  "an item the data lack": (gear) => (gear.mainHand = "sabre"),
  "the key every object inherits as an item": (gear) =>
    (gear.mainHand = "toString"),
  "an empty item": (gear) => (gear.mainHand = ""),
  "an item in capitals": (gear) => (gear.mainHand = "STICK"),
  "an item as a number": (gear) => (gear.mainHand = 1),
  "an item as a truth value": (gear) => (gear.mainHand = false),
  "an item as a list": (gear) => (gear.mainHand = ["stick"]),
  "an item as an object": (gear) => (gear.mainHand = { item: "stick" }),
  "„nosidło ze skóry”, which fits „Plecy” alone, in a pocket": (gear) =>
    (gear.pocket3 = "hideCarrier"),
  "„nosidło ze skóry”, which fits „Plecy” alone, on the head": (gear) =>
    (gear.head = "hideCarrier"),
  "a bandage, which fits a pocket, on „Plecy”": (gear) =>
    (gear.back = "bandage"),
  "a stick, which fits the main hand, on „Plecy”": (gear) =>
    (gear.back = "stick"),
  "moss, which fits no slot, on „Plecy”": (gear) => (gear.back = "moss"),
  "„Plecy” missing": (gear) => delete gear.back,
  "a count of bandages in one pocket": (gear) => (gear.pocket3 = 3),
  "a slot missing": (gear) => delete gear.pocket3,
  "the main hand missing": (gear) => delete gear.mainHand,
  "a fourth pocket": (gear) => (gear.pocket4 = null),
  "a pocket of number 0": (gear) => (gear.pocket0 = null),
  "a slot the data lack": (gear) => (gear.belt = null),
  "a slot named by its place": (gear) => (gear.pocket = null),
  "an own __proto__ beside the slots": (gear) => defineProto(gear, null),
};

for (const [where, gearOf] of Object.entries(GEAR_PLACES_OF)) {
  for (const [what, change] of Object.entries(NOT_A_GEAR))
    CRAFTED[`${where} with ${what}`] = (document) => change(gearOf(document));
}

// The map run wearing „nosidło ze skóry” holds 18 pieces, so each entry above that puts another item on
// its „Plecy” also drops the height from 20 to 15 below them and is refused by it. With nothing on
// „Plecy” before the entry and the backpack at 15, the height refuses none, and the slot alone does.
for (const [what, change] of Object.entries(NOT_A_GEAR)) {
  if (what.includes("„Plecy”"))
    CRAFTED[
      `the map run's gear with ${what}, its backpack of 15 pieces within the height`
    ] = (document) => {
      nothingOnBack(document);
      change(document.game.run.character.gear);
    };
}

Object.assign(CRAFTED, {
  // A gear of another type than a slot-by-slot record.
  "a character's gear of none": (document) => (ala(document).gear = null),
  "a character's gear as a list of its slots": (document) =>
    (ala(document).gear = [
      "stick",
      null,
      null,
      null,
      null,
      null,
      "bandage",
      null,
      "hideCarrier",
    ]),
  "a character's gear as an item": (document) => (ala(document).gear = "stick"),
  "a character's gear as a count of pieces": (document) =>
    (ala(document).gear = { stick: 1, bandage: 1 }),
  "the map run's gear of none": (document) =>
    (document.game.run.character.gear = null),
  "the map run's gear as a list": (document) =>
    (document.game.run.character.gear = []),
  "an earning loop's gear as a text": (document) =>
    (olaLoop(document).run.character.gear = "mainHand"),
  // The keys of a character and of a map run's character, exactly.
  "a character without its gear": (document) => delete ala(document).gear,
  "a character without its changed slots": (document) =>
    delete ola(document).changedSlots,
  "a character without its count of judging resets": (document) =>
    delete ewa(document).judgingResets,
  "the map run's character without its gear": (document) =>
    delete document.game.run.character.gear,
  "an earning loop's character without its gear": (document) =>
    delete olaLoop(document).run.character.gear,
  "the map run's character holding changed slots": (document) =>
    (document.game.run.character.changedSlots = []),
  "the map run's character holding a count of judging resets": (document) =>
    (document.game.run.character.judgingResets = 0),
  // The changed slots: slots of the data, each once, and only at a character in an earning loop.
  "a changed slot at the character of the manual map run": (document) =>
    (ala(document).changedSlots = ["mainHand"]),
  "a changed slot at a character whose earning loop stopped": (document) =>
    (ewa(document).changedSlots = ["head"]),
  "a changed slot named twice": (document) =>
    (ola(document).changedSlots = ["mainHand", "mainHand"]),
  "a pocket changed twice": (document) =>
    (ola(document).changedSlots = ["pocket2", "mainHand", "pocket2"]),
  "a changed slot the data lack": (document) =>
    (ola(document).changedSlots = ["pocket4"]),
  "a changed slot named by its place": (document) =>
    (ola(document).changedSlots = ["pocket"]),
  "a changed slot named by its name": (document) =>
    (ola(document).changedSlots = ["Ręka główna"]),
  "a changed slot of none": (document) => (ola(document).changedSlots = [null]),
  "a changed slot as a number": (document) =>
    (ola(document).changedSlots = [0]),
  "the changed slots as a text": (document) =>
    (ola(document).changedSlots = "mainHand"),
  "the changed slots of none": (document) =>
    (ola(document).changedSlots = null),
  "the changed slots as an object": (document) =>
    (ola(document).changedSlots = { mainHand: true }),
  // The count of the player's judging resets: a safe integer from 0 (D-463).
  "a count of judging resets below 0": (document) =>
    (ala(document).judgingResets = -1),
  "a fractional count of judging resets": (document) =>
    (ala(document).judgingResets = 2.5),
  "a count of judging resets as text": (document) =>
    (ala(document).judgingResets = "3"),
  "a count of judging resets of none": (document) =>
    (ala(document).judgingResets = null),
  "a count of judging resets not a number": (document) =>
    (ala(document).judgingResets = NaN),
  "an infinite count of judging resets": (document) =>
    (ala(document).judgingResets = Infinity),
  "a count of judging resets beyond the safe integers": (document) =>
    (ala(document).judgingResets = 2 ** 53),
  // The gear and the backpack a combat result holds (D-457): a gear as any gear, a backpack of the
  // data's items.
  "a combat result without its gear": (document) =>
    delete fought(document).gear,
  "a combat result without its backpack": (document) =>
    delete fought(document).backpack,
  "a combat result's gear of none": (document) =>
    (fought(document).gear = null),
  "a combat result's backpack with a count below 0": (document) =>
    (fought(document).backpack.moss = -1),
  "a combat result's backpack with a fractional count": (document) =>
    (fought(document).backpack.stick = 2.5),
  "a combat result's backpack without an item of the data": (document) =>
    delete fought(document).backpack.bandage,
  "a combat result's backpack with an item the data lack": (document) =>
    (fought(document).backpack.sabre = 0),
  "a combat result's backpack as a list": (document) =>
    (fought(document).backpack = [3, 2, 1, 0, 0]),
  // The mark of a refill: a truth value at each action of the character, true only where the
  // action uses an item, as the strike its stick.
  "an action of a combat record without its refill mark": (document) =>
    delete fought(document).exchanges[0].characterAction.refill,
  "a refill mark as text": (document) =>
    (fought(document).exchanges[0].characterAction.refill = "true"),
  "a refill mark as a number": (document) =>
    (fought(document).exchanges[2].characterAction.refill = 0),
  "a refill mark of none": (document) =>
    (fought(document).exchanges[0].characterAction.refill = null),
  // The document of the current version has no turn with no action of the character, so the case makes
  // one first; such a turn alone loads, as „a combat turn with no action of the character” below shows.
  "a refill mark on an exchange with no action of the character": (document) =>
    Object.assign(fought(document).exchanges[1], {
      characterAction: null,
      refill: true,
    }),
  // The power of a weapon (D-791): a key only a blow holds whose power acted.
  "a power that no weapon takes": (document) =>
    (fought(document).exchanges[0].characterAction.power = "warmth"),
  "a power of none": (document) =>
    (fought(document).exchanges[0].characterAction.power = null),
  "a power on an action that is no strike": (document) =>
    (fought(document).exchanges[1].characterAction.power = "flame"),
  "a power at a blow that left the creature no health": (document) =>
    (fought(document).exchanges[0].characterAction.creatureHealth = 0),
  // „Załóż” in a turn of a combat record: its item a stick or a bandage as in any program, no refill
  // and no damage, since it takes a piece from the backpack into a slot and deals nothing.
  "a turn of „Załóż” with damage": (document) =>
    (fought(document).exchanges[1].characterAction.damage = 6),
  "a turn of „Załóż” with a fractional damage": (document) =>
    (fought(document).exchanges[1].characterAction.damage = 0.5),
  "a turn of „Załóż” with no item": (document) =>
    (fought(document).exchanges[1].characterAction.action = {
      kind: "equip",
    }),
  "a turn of „Załóż” with an item the data lack": (document) =>
    (fought(document).exchanges[1].characterAction.action = {
      kind: "equip",
      item: "sabre",
    }),
  "a turn of „Załóż” with an item that fits no place of the gear": (document) =>
    (fought(document).exchanges[1].characterAction.action = {
      kind: "equip",
      item: "moss",
    }),
  "a turn of „Załóż” with a field beyond its kind and item": (document) =>
    (fought(document).exchanges[1].characterAction.action = {
      kind: "equip",
      item: "bandage",
      resource: "moss",
    }),
  "an action no turn carries out in place of a turn of the character": (
    document,
  ) =>
    (fought(document).exchanges[1].characterAction.action = {
      kind: "wander",
    }),
});

/**
 * What no hints of the tutorial are (D-482): exactly the keys `shown` and `restored`, `shown` a list
 * with no hole and no other key, of identifiers of the data's hints, each at most once, and
 * `restored` a truth value.
 */
const NOT_HINTS = {
  "without the shown list": (hints) => delete hints.shown,
  "without the mark of their restoring": (hints) => delete hints.restored,
  "with a key added": (hints) => (hints.closed = []),
  "with an own __proto__ beside the two keys": (hints) =>
    defineProto(hints, []),
  "with the shown list of none": (hints) => (hints.shown = null),
  "with the shown list as one identifier": (hints) =>
    (hints.shown = "headquartersSteps"),
  "with the shown list as an object": (hints) =>
    (hints.shown = { headquartersSteps: true }),
  "with a hint the data lack": (hints) =>
    (hints.shown = ["headquartersSteps", "weather"]),
  "with a window of an archetype the data introduce with none": (hints) =>
    (hints.shown = ["craftsmanWindow", "elementalMageWindow"]),
  "with the key every object inherits as a hint": (hints) =>
    (hints.shown = ["toString"]),
  "with __proto__ as a hint": (hints) => (hints.shown = ["__proto__"]),
  "with a hint in other letter case": (hints) => (hints.shown = ["Campfire"]),
  "with a hint as a number": (hints) => (hints.shown = [1]),
  "with a hint of none": (hints) => (hints.shown = [null]),
  "with a hint twice": (hints) =>
    (hints.shown = ["headquartersSteps", "pickAnimation", "headquartersSteps"]),
  "with a hole in the shown list": (hints) => (hints.shown[3] = "campfire"),
  "with a key added to the shown list": (hints) =>
    (hints.shown.extra = "campfire"),
  "with the mark of their restoring as text": (hints) =>
    (hints.restored = "true"),
  "with the mark of their restoring as a number": (hints) =>
    (hints.restored = 1),
  "with the mark of their restoring of none": (hints) =>
    (hints.restored = null),
};

Object.assign(CRAFTED, {
  "the game without its hints": (document) => delete document.game.hints,
  "hints of none": (document) => (document.game.hints = null),
  "hints as a list": (document) => (document.game.hints = []),
});

for (const [what, change] of Object.entries(NOT_HINTS))
  CRAFTED[`hints ${what}`] = (document) => change(document.game.hints);

/**
 * What no counts of the Wiedza are (D-531): exactly the five keys of the counted lists of the Understanding, each a
 * whole number from 0 up to the length of its list in the Understanding of the same document.
 */
const NOT_SEEN = {
  "with a key missing": (seen) => delete seen.items,
  "with a key added": (seen) => (seen.maps = 0),
  "with an own __proto__ beside the five keys": (seen) => defineProto(seen, {}),
  "with an own __proto__ in place of a key": (seen) => {
    delete seen.creatures;
    defineProto(seen, {});
  },
};

/** A value for each key of the counts that the load refuses wherever it stands. */
const NOT_A_COUNT = {
  "below 0": -1,
  fractional: 1.5,
  "beyond the safe integers": 2 ** 53,
  "as text": "1",
  "as none": null,
  "as a list": [1],
};

Object.assign(CRAFTED, {
  "the game without the counts of the Wiedza": (document) =>
    delete document.game.knowledgeSeen,
  "the counts of the Wiedza of none": (document) =>
    (document.game.knowledgeSeen = null),
  "the counts of the Wiedza as a list": (document) =>
    (document.game.knowledgeSeen = [0, 0, 0, 0, 0]),
});

for (const [what, change] of Object.entries(NOT_SEEN))
  CRAFTED[`the counts of the Wiedza ${what}`] = (document) =>
    change(document.game.knowledgeSeen);

for (const key of ["trees", "actions", "conditions", "items", "creatures"]) {
  CRAFTED[`the count of ${key} one above the length of its list`] = (
    document,
  ) =>
    (document.game.knowledgeSeen[key] =
      document.game.understanding[key].length + 1);
  for (const [what, value] of Object.entries(NOT_A_COUNT))
    CRAFTED[`the count of ${key} ${what}`] = (document) =>
      (document.game.knowledgeSeen[key] = structuredClone(value));
}

/**
 * One value of each kind of bad number. The load refuses a number of these kinds whatever field holds it,
 * so one value stands for every field of the matrix below.
 */
const BAD_NUMBER_KINDS = {
  fractional: 1.5,
  "as text": "2",
  "not a number": NaN,
  infinite: Infinity,
  "beyond the safe integers": 2 ** 53,
};

const ALL_BAD_NUMBER_KINDS = Object.keys(BAD_NUMBER_KINDS);

/**
 * The fields of the document a bad number is checked in: the label of the field, the object holding it —
 * which may differ by the kind of bad number, so that one field is checked in more than one holder — its
 * key and the kinds of bad number checked in it today. Each pair of a field and a kind is one case.
 */
const BAD_NUMBER_FIELDS = [
  {
    label: "a trip count",
    holderOf: (document, kind) =>
      (kind === "beyond the safe integers"
        ? document.game.run.copy.program
        : document.game.programs[1].program
      ).tripPlan.take[0],
    key: "count",
    kinds: ["fractional", "as text", "beyond the safe integers"],
  },
  {
    label: "a content revision",
    holderOf: (document, kind) =>
      document.game.programs[
        kind === "not a number" || kind === "infinite" ? 0 : 1
      ],
    key: "contentRevision",
    kinds: ALL_BAD_NUMBER_KINDS,
  },
  {
    label: "a revision",
    holderOf: (document) => document,
    key: "revision",
    kinds: ["fractional", "as text", "beyond the safe integers"],
  },
  {
    label: "uses spent",
    holderOf: (document) => document.game.team,
    key: "resurrectionUsesSpent",
    kinds: ALL_BAD_NUMBER_KINDS,
  },
  {
    label: "a moment of the next return",
    holderOf: (document) => document.game.team,
    key: "resurrectionNextReturnAtMs",
    kinds: ALL_BAD_NUMBER_KINDS,
  },
  {
    label: "a generation",
    holderOf: (document) => document.game.team.characters[0],
    key: "generation",
    kinds: ["fractional", "as text", "beyond the safe integers"],
  },
  {
    label: "a save time",
    holderOf: (document) => document.game,
    key: "saveTimeMs",
    kinds: ALL_BAD_NUMBER_KINDS,
  },
  {
    label: "a moment of the game",
    holderOf: (document) => document.game,
    key: "madeAtMs",
    kinds: ALL_BAD_NUMBER_KINDS,
  },
  {
    label: "a longest streak",
    holderOf: (document) => document.game.run,
    key: "longestStreak",
    kinds: [
      "fractional",
      "as text",
      "not a number",
      "beyond the safe integers",
    ],
  },
  {
    label: "a run number",
    holderOf: (document) => olaLoop(document),
    key: "runNumber",
    kinds: ["fractional", "as text", "beyond the safe integers"],
  },
  {
    label: "completions",
    holderOf: (document) => olaLoop(document),
    key: "completed",
    kinds: ["fractional", "as text"],
  },
  {
    label: "a run in a row",
    holderOf: (document) => olaLoop(document),
    key: "inARow",
    kinds: ["fractional", "as text"],
  },
  {
    label: "a loop record",
    holderOf: (document) => olaLoop(document),
    key: "loopRecord",
    kinds: ALL_BAD_NUMBER_KINDS,
  },
  {
    label: "the kicking practice",
    holderOf: (document) => document.game.team.characters[1].skills.kicking,
    key: "practice",
    kinds: ["fractional", "beyond the safe integers"],
  },
  {
    label: "an earning loop's practice",
    holderOf: (document) => olaLoop(document).practice,
    key: "exploration",
    kinds: ["fractional", "as text", "beyond the safe integers"],
  },
];

for (const { label, holderOf, key, kinds } of BAD_NUMBER_FIELDS)
  for (const kind of kinds)
    CRAFTED[`${label}, ${kind}`] = (document) => {
      holderOf(document, kind)[key] = BAD_NUMBER_KINDS[kind];
    };

Object.assign(CRAFTED, {
  // The mark of a map run begun paused for the tutorial (D-519): a truth value on the manual map run
  // alone, set only while that map run stands in the pause of its first game minute; the document's map
  // run is paused at game minute 212.
  "the map run without the mark of its pause for the tutorial": (document) =>
    delete document.game.run.pausedForTutorial,
  "the mark of the pause for the tutorial as text": (document) =>
    (document.game.run.pausedForTutorial = "false"),
  "the mark of the pause for the tutorial as a number": (document) =>
    (document.game.run.pausedForTutorial = 1),
  "the mark of the pause for the tutorial of none": (document) =>
    (document.game.run.pausedForTutorial = null),
  "the mark of the pause for the tutorial on a map run past its first game minute":
    (document) => (document.game.run.pausedForTutorial = true),
  "the mark of the pause for the tutorial on the map run of an earning loop": (
    document,
  ) => (document.game.loops[2].run.pausedForTutorial = false),
  "the mark of the pause for the tutorial among the hints": (document) =>
    (document.game.hints.pausedForTutorial = true),
});

/** The skill „Opatrywanie małych ran” of a character of a document: Ala's has practice 110, four points, one rank of „Mocniejszy zwój” and one of „Ucisk” bought. */
const tendingOf = (character) => character.skills.tending;

Object.assign(CRAFTED, {
  // „Ucisk” in a turn of a combat record (D-144, D-457): its damage a number from 0, its target an item,
  // and its refill mark a truth value as any turn's.
  "a turn of „Ucisk” with a damage below 0": (document) =>
    (fought(document).exchanges[3].characterAction.damage = -6),
  "a turn of „Ucisk” with no item": (document) =>
    (fought(document).exchanges[3].characterAction.action = {
      kind: "pressure",
    }),
  "a turn of „Ucisk” with an item that gives no healing": (document) =>
    (fought(document).exchanges[3].characterAction.action = {
      kind: "pressure",
      item: "stick",
    }),
  "a turn of „Ucisk” with an item the data lack": (document) =>
    (fought(document).exchanges[3].characterAction.action = {
      kind: "pressure",
      item: "sabre",
    }),
  "a turn of „Ucisk” with a field beyond its kind and item": (document) =>
    (fought(document).exchanges[3].characterAction.action = {
      kind: "pressure",
      item: "bandage",
      resource: "moss",
    }),
  "a turn of „Ucisk” without its refill mark": (document) =>
    delete fought(document).exchanges[3].characterAction.refill,
  "a turn of „Ucisk” with a refill mark as text": (document) =>
    (fought(document).exchanges[4].characterAction.refill = "true"),
  // „Ucisk” is an action of combat only: no activity of a map run is one, and no game minute counts to it.
  "„Ucisk” as the activity going on of the map run": (document) =>
    (document.game.run.current.activity.action = {
      kind: "pressure",
      item: "bandage",
    }),
  "„Ucisk” as the activity going on of an earning loop": (document) =>
    (olaLoop(document).run.current.activity.action = {
      kind: "pressure",
      item: "bandage",
    }),
  "the game minutes by action with „Ucisk” counted": (document) => {
    document.game.run.minutesByAction.pressure = 1;
    document.game.run.minutesByAction.gather -= 1;
  },
  // The ranks of the branches of „Opatrywanie małych ran” (D-191, D-379): a branch of the tree alone.
  "a rank of „Ucisk” of a branch of another tree": (document) =>
    (ala(document).skills.exploration.ranks.pressure = 1),
  "a rank of „Wprawne oko” in the tree of „Opatrywanie małych ran”": (
    document,
  ) => (tendingOf(ala(document)).ranks.keenEye = 1),
  "a rank of „Ucisk” in a tree the Understanding lacks": (document) =>
    (document.game.understanding.trees =
      document.game.understanding.trees.filter((tree) => tree !== "tending")),
  "„Opatrywanie małych ran” with a key beside its practice and ranks": (
    document,
  ) => (tendingOf(ala(document)).level = 4),
  "„Opatrywanie małych ran” without its ranks": (document) =>
    delete tendingOf(ola(document)).ranks,
  "„Opatrywanie małych ran” with a practice below 0": (document) =>
    (tendingOf(ola(document)).practice = -1),
  "the map run's practice of „Opatrywanie małych ran” at 0": (document) =>
    (document.game.run.practice.tending = 0),
  "a combat record's practice of „Opatrywanie małych ran” at 0": (document) =>
    (fought(document).practice.tending = 0),
});

/**
 * The places the blows lost by each kind of weapon counted in pieces stand in a document (D-145,
 * D-471), each a way to read the counts there. The stick, the one such weapon, withstands 8 everywhere,
 * as its row carries no mark of binding.
 */
const WEAR_PLACES_OF = {
  "Ala's counts": (document) => ala(document).wear,
  "Ola's counts": (document) => ola(document).wear,
  "the map run's counts": (document) => document.game.run.character.wear,
  "an earning loop's counts": (document) =>
    olaLoop(document).run.character.wear,
  "a combat result's counts": (document) => fought(document).wear,
};

/**
 * What no counts of blows are: a key that is no weapon counted in pieces, the club, kept piece by piece,
 * among them, or the stick missing, a count below 0, fractional or not a safe integer. A count at or
 * beyond the weapon's limit is no refusal: the move that would pass it keeps the limit (D-386).
 */
const NOT_COUNTS = {
  "the rope, which is no weapon, beside the stick": (wear) => (wear.rope = 0),
  "the bandage, which is no weapon, beside the stick": (wear) =>
    (wear.bandage = 0),
  "an item the data lack beside the stick": (wear) => (wear.sabre = 0),
  "the club, kept piece by piece, beside the stick with no blow lost": (wear) =>
    (wear.club = 0),
  "the club, kept piece by piece, beside the stick with a count the piece could hold":
    (wear) => (wear.club = 12),
  "the club in place of the stick": (wear) => {
    delete wear.stick;
    wear.club = 0;
  },
  "the stick missing": (wear) => delete wear.stick,
  "the rope in place of the stick": (wear) => {
    delete wear.stick;
    wear.rope = 0;
  },
  "an own __proto__ beside the stick": (wear) => defineProto(wear, 0),
  "an own __proto__ in place of the stick": (wear) => {
    delete wear.stick;
    defineProto(wear, 0);
  },
  "the key constructor beside the stick": (wear) => (wear.constructor = 0),
  "the key constructor in place of the stick": (wear) => {
    delete wear.stick;
    wear.constructor = 0;
  },
  "a count of the stick below 0": (wear) => (wear.stick = -1),
  "a fractional count of the stick": (wear) => (wear.stick = 1.5),
  "a count of the stick beyond the safe integers": (wear) =>
    (wear.stick = 2 ** 53),
  "a count of the stick not a number": (wear) => (wear.stick = NaN),
  "an infinite count of the stick": (wear) => (wear.stick = Infinity),
  "a count of the stick as text": (wear) => (wear.stick = "1"),
  "a count of the stick of none": (wear) => (wear.stick = null),
};

for (const [where, wearOf] of Object.entries(WEAR_PLACES_OF))
  for (const [what, change] of Object.entries(NOT_COUNTS))
    CRAFTED[`${where} with ${what}`] = (document) => change(wearOf(document));

Object.assign(CRAFTED, {
  // The counts of blows, exactly the weapons of the data, at each character and in the combat's result.
  "a character without its counts of blows": (document) =>
    delete ala(document).wear,
  "the map run's character without its counts of blows": (document) =>
    delete document.game.run.character.wear,
  "an earning loop's character without its counts of blows": (document) =>
    delete olaLoop(document).run.character.wear,
  "a combat result without its counts of blows": (document) =>
    delete fought(document).wear,
  "a character's counts of blows of none": (document) =>
    (ala(document).wear = null),
  "a character's counts of blows as a list": (document) =>
    (ala(document).wear = [7]),
  "a character's counts of blows as one number": (document) =>
    (ala(document).wear = 19),
  // The mark of a broken weapon (D-145): a truth value at each action of the character, true only at a
  // strike, whose blow alone wears a weapon.
  "an action of a combat record without its mark of a broken weapon": (
    document,
  ) => delete fought(document).exchanges[0].characterAction.broke,
  "a mark of a broken weapon as text": (document) =>
    (fought(document).exchanges[0].characterAction.broke = "true"),
  "a mark of a broken weapon as a number": (document) =>
    (fought(document).exchanges[2].characterAction.broke = 0),
  "a mark of a broken weapon of none": (document) =>
    (fought(document).exchanges[0].characterAction.broke = null),
  "a mark of a broken weapon as a list": (document) =>
    (fought(document).exchanges[0].characterAction.broke = [true]),
  "a broken weapon marked on a turn of „Załóż”": (document) =>
    (fought(document).exchanges[1].characterAction.broke = true),
  "a broken weapon marked on a turn of „Ucisk”": (document) =>
    (fought(document).exchanges[3].characterAction.broke = true),
  "a broken weapon marked on a kick": (document) =>
    (fought(document).exchanges[2].characterAction = {
      ...fought(document).exchanges[2].characterAction,
      action: { kind: "kick" },
      refill: false,
      broke: true,
    }),
  "a broken weapon marked on a dodge": (document) =>
    (fought(document).exchanges[2].characterAction = {
      ...fought(document).exchanges[2].characterAction,
      action: { kind: "dodge" },
      refill: false,
      broke: true,
    }),
  "a mark of a broken weapon on an exchange with no action of the character": (
    document,
  ) =>
    Object.assign(fought(document).exchanges[1], {
      characterAction: null,
      broke: false,
    }),
  // The strike in a turn of a combat record (D-144): its target a weapon of the data, and never the
  // former kind.
  "a turn of „Uderz” with no item": (document) =>
    (fought(document).exchanges[0].characterAction.action = { kind: "strike" }),
  "a turn of „Uderz” with the rope, which is no weapon": (document) =>
    (fought(document).exchanges[0].characterAction.action = {
      kind: "strike",
      item: "rope",
    }),
  "a turn of „Uderz” with the bandage, which is no weapon": (document) =>
    (fought(document).exchanges[2].characterAction.action = {
      kind: "strike",
      item: "bandage",
    }),
  "a turn of the former strike strikeWithStick": (document) =>
    (fought(document).exchanges[0].characterAction.action = {
      kind: "strikeWithStick",
    }),
  "a turn of „Uderz” with a field beyond its kind and item": (document) =>
    (fought(document).exchanges[2].characterAction.action = {
      kind: "strike",
      item: "stick",
      resource: "moss",
    }),
  // The three items of version 13 (D-121, D-145): each in every backpack, none of them a resource but the
  // stone, and „Napraw” among the kinds of the game minutes by action.
  "the map run's backpack without the stone": (document) =>
    delete document.game.run.character.backpack.stone,
  "the map run's backpack without the rope": (document) =>
    delete document.game.run.character.backpack.rope,
  "the map run's backpack without the club": (document) =>
    delete document.game.run.character.backpack.club,
  "an earning loop's backpack without the club": (document) =>
    delete olaLoop(document).run.character.backpack.club,
  "a combat result's backpack without the rope": (document) =>
    delete fought(document).backpack.rope,
  "the map run's backpack of version 12: the five items alone": (document) =>
    (document.game.run.character.backpack = {
      stick: 4,
      berry: 2,
      moss: 1,
      fiber: 0,
      bandage: 1,
    }),
  "the map run's backpack with a count of the club below 0": (document) =>
    (document.game.run.character.backpack.club = -1),
  "the map run's backpack with a fractional count of the rope": (document) =>
    (document.game.run.character.backpack.rope = 0.5),
  "the chest with a count of the stone below 0": (document) =>
    (document.game.team.chest.pieces.stone = -1),
  "a tile whose stock names the rope": (document) =>
    (document.game.run.tiles[2].stock = { rope: 1 }),
  "a tile whose stock names the club": (document) =>
    (document.game.run.tiles[2].stock = { club: 1 }),
  "the game minutes by action without „Napraw”": (document) =>
    delete document.game.run.minutesByAction.repair,
  "the game minutes by action with „Napraw” below 0": (document) => {
    document.game.run.minutesByAction.repair = -1;
    document.game.run.minutesByAction.gather += 1;
  },
  "the game minutes by action with „Napraw” fractional": (document) => {
    document.game.run.minutesByAction.repair = 0.5;
    document.game.run.minutesByAction.gather -= 0.5;
  },
  "the game minutes by action with „Napraw” as text": (document) =>
    (document.game.run.minutesByAction.repair = "0"),
  "the game minutes by action with „Napraw” of none": (document) =>
    (document.game.run.minutesByAction.repair = null),
  "the game minutes by action summing to more with „Napraw” counted": (
    document,
  ) => (document.game.run.minutesByAction.repair = 1),
  // A tree of the craftsman (D-562, D-191): its ranks bought in a tree the Understanding holds.
  "a rank of „Mocne wiązanie” bought in a tree the Understanding lacks": (
    document,
  ) =>
    (document.game.understanding.trees =
      document.game.understanding.trees.filter(
        (tree) => tree !== "weaponCrafting",
      )),
});

/**
 * The places an action of a verb with a target stands in a document: a rule of a program, of a copy,
 * of a base and of an earning loop's program, and the activity going on of the map run and of an
 * earning loop. Each sets the action `action` of `kind` where the document has one of that kind.
 */
const VERB_PLACES = {
  "a program": (document, kind, action) =>
    (document.game.programs[1].program.groups[0].rules[
      kind === "craft" ? 2 : 3
    ].action = action),
  "a copy": (document, kind, action) =>
    (document.game.run.copy.program.groups[0].rules[
      kind === "craft" ? 3 : 4
    ].action = action),
  "a base": (document, kind, action) =>
    (document.game.run.copy.base.groups[0].rules[
      kind === "craft" ? 3 : 4
    ].action = action),
  "an earning loop's program": (document, kind, action) =>
    (olaLoop(document).program.groups[0].rules[
      kind === "craft" ? 2 : 3
    ].action = action),
  "the activity going on": (document, _kind, action) =>
    (document.game.run.current.activity.action = action),
  "an earning loop's activity going on": (document, _kind, action) =>
    (olaLoop(document).run.current.activity.action = action),
};

const VERB_NAMES = {
  craft: "„Wytwórz”",
  tend: "„Opatrz”",
  equip: "„Załóż”",
  pressure: "„Ucisk”",
  strike: "„Uderz”",
  repair: "„Napraw”",
  eat: "„Zjedz”",
  feedCampfire: "„Zasil”",
  lightItem: "„Zapal”",
};

/** The targets no verb takes: the items without its property, an identifier the data lack, a value no identifier. */
const NOT_TARGETS = {
  craft: ["moss", "stick", "fiber", "berry", "stone"],
  tend: ["moss", "stick", "fiber", "berry", "stone", "rope", "club"],
  equip: ["moss", "fiber", "berry", "stone", "rope"],
  pressure: ["moss", "stick", "fiber", "berry", "stone", "rope", "club"],
  strike: ["moss", "fiber", "berry", "stone", "rope", "bandage"],
  repair: ["moss", "stick", "fiber", "berry", "stone", "rope", "bandage"],
  eat: ["moss", "stick", "fiber", "stone", "rope", "club", "bandage"],
  feedCampfire: ["moss", "fiber", "berry", "stone", "rope", "club", "bandage"],
  lightItem: ["moss", "fiber", "berry", "stone", "rope", "club", "bandage"],
};

/** What the data give an item that a verb takes as its target: the property its targets are the items of. */
const TARGET_PROPERTY = {
  craft: "recipe",
  tend: "healing",
  equip: "place of the gear",
  pressure: "healing",
  strike: "weapon",
  repair: "mark of repair",
  eat: "food",
  feedCampfire: "fuel",
  lightItem: "property of a thing to light",
};

/**
 * A target each verb takes, by the data: the bandage, the stick for „Uderz”, „Zasil” and „Zapal”, the
 * club for „Napraw” and the berry for „Zjedz”.
 */
const A_TARGET = {
  craft: "bandage",
  tend: "bandage",
  equip: "bandage",
  pressure: "bandage",
  strike: "stick",
  repair: "club",
  eat: "berry",
  feedCampfire: "stick",
  lightItem: "stick",
};

/** The verbs whose places the cases below fill. */
const VERBS = [
  "craft",
  "tend",
  "equip",
  "pressure",
  "strike",
  "repair",
  "eat",
  "feedCampfire",
  "lightItem",
];

/** The verbs of combat alone (D-140): they stand in a rule, and no activity of a map run is one. */
const COMBAT_ONLY = ["pressure", "strike"];

const NOT_ITEMS = {
  "an identifier the data lack": "sabre",
  "the key every object inherits": "toString",
  "the key constructor": "constructor",
  "an empty identifier": "",
  "the identifier in capitals": "BANDAGE",
  "the identifier with a space after it": "bandage ",
  "an item of none": null,
  "an item as a number": 1,
  "an item as a list": ["bandage"],
  "an item as an object": { id: "bandage" },
  "an item as a truth value": true,
};

/** The places that hold a rule: „Ucisk” stands in a rule, and no activity of a map run is one. */
const RULE_PLACES = [
  "a program",
  "a copy",
  "a base",
  "an earning loop's program",
];

for (const [place, set] of Object.entries(VERB_PLACES)) {
  for (const kind of VERBS) {
    if (COMBAT_ONLY.includes(kind) && !RULE_PLACES.includes(place)) continue;
    const verb = VERB_NAMES[kind];
    const refused = {
      ...Object.fromEntries(
        NOT_TARGETS[kind].map((item) => [
          `${item}, which the data give no ${TARGET_PROPERTY[kind]}`,
          { kind, item },
        ]),
      ),
      ...Object.fromEntries(
        Object.entries(NOT_ITEMS).map(([name, item]) => [name, { kind, item }]),
      ),
      "no item": { kind },
      "a field beyond its kind and item": {
        kind,
        item: A_TARGET[kind],
        resource: "moss",
      },
    };
    for (const [what, action] of Object.entries(refused))
      CRAFTED[`${verb} in ${place} with ${what}`] = (document) =>
        set(document, kind, action);
  }
}

// The strike is „Uderz — {rzecz}” since version 13 (D-443): the former kind, which version 12 wrote, is no
// action of the data at any place, and the strike, an action of combat only (D-140), is no activity of a
// map run, with a weapon as its target or not.
for (const [place, set] of Object.entries(VERB_PLACES)) {
  CRAFTED[`the former strike strikeWithStick in ${place}`] = (document) =>
    set(document, "strike", { kind: "strikeWithStick" });
  if (RULE_PLACES.includes(place)) continue;
  for (const item of ["stick", "club"])
    CRAFTED[`„Uderz” with the ${item} as ${place}`] = (document) =>
      set(document, "strike", { kind: "strike", item });
}

// invariant: save-version
// The ground of the refusals above: at each place the load takes the verb with a target it takes.
test("each place of an action holds „Zjedz” with the berry and „Zasil” and „Zapal” with the stick, and loads", () => {
  // decision: D-443 "An action is a verb with a target, and the targets a verb takes follow from the properties of the items in the game's data."
  for (const [place, set] of Object.entries(VERB_PLACES)) {
    for (const kind of ["eat", "feedCampfire", "lightItem"]) {
      const item = A_TARGET[kind];
      const document = changed((copy) => set(copy, kind, { kind, item }));
      assert.deepEqual(
        loadSavedGame(document),
        { ok: true, state: document.game },
        `${VERB_NAMES[kind]} with the ${item} in ${place}`,
      );
    }
  }
});

// invariant: save-version
test("each place of an action holds „Wytwórz”, „Opatrz” and „Załóż” with the bandage, and loads", () => {
  // decision: D-443 "An action is a verb with a target, and the targets a verb takes follow from the properties of the items in the game's data."
  for (const [place, set] of Object.entries(VERB_PLACES)) {
    for (const kind of ["craft", "tend", "equip"]) {
      const document = changed((copy) =>
        set(copy, kind, { kind, item: "bandage" }),
      );
      assert.deepEqual(
        loadSavedGame(document),
        { ok: true, state: document.game },
        `${VERB_NAMES[kind]} in ${place}`,
      );
    }
  }
});

// invariant: save-version
test("„Ucisk” with the bandage stands in a rule of a program, a copy, a base and an earning loop's program, and loads", () => {
  // decision: D-443 "An action is a verb with a target, and the targets a verb takes follow from the properties of the items in the game's data."
  for (const place of RULE_PLACES) {
    const document = changed((copy) =>
      VERB_PLACES[place](copy, "tend", { kind: "pressure", item: "bandage" }),
    );
    assert.deepEqual(
      loadSavedGame(document),
      { ok: true, state: document.game },
      `„Ucisk” in ${place}`,
    );
  }
});

// invariant: save-version
// The closed list of the actions of combat in the load names the strike by its kind of today: a strike
// with a weapon of the data in a rule loads, and the same strike as an activity of a map run, which only
// that list refuses, does not (in the crafted documents above).
test("„Uderz” with the stick or the club stands in a rule of each place, „Napraw” with the club in each place and as an activity, and they load", () => {
  // decision: D-443 "An action is a verb with a target, and the targets a verb takes follow from the properties of the items in the game's data."
  for (const [place, set] of Object.entries(VERB_PLACES)) {
    const actions = [{ kind: "repair", item: "club" }];
    if (RULE_PLACES.includes(place))
      actions.push(
        { kind: "strike", item: "stick" },
        { kind: "strike", item: "club" },
      );
    for (const action of actions) {
      const document = changed((copy) => set(copy, action.kind, action));
      assert.deepEqual(
        loadSavedGame(document),
        { ok: true, state: document.game },
        `${VERB_NAMES[action.kind]} with the ${action.item} in ${place}`,
      );
    }
  }
});

// invariant: save-version
test("a crafted document of the current version is refused whole as shape", () => {
  // decision: D-213 "The one exception is the refusal of a game state in which the game cannot go on, today only the Understanding without „Zawsze” or „Eksploruj” and the Understanding without any archetype"
  // decision: D-191 "A character skill has one practice counter and one curve, and what is saved of it is its practice and the ranks of branches bought, its level, free points and every effect being computed from these two"
  // decision: D-56 "Each character carries a number the game gives it when the character is created, 1 for the first character of a game and one more than the number the game state gave last for each later one, so the numbers of two characters of one game differ"
  // decision: D-56 "A map run names the team's character it carries by that number"
  // decision: D-221 "A load refuses a saved game state that holds a death unsettled"
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
  // decision: D-239 "An earning loop goes one game minute per real minute, and the speed control does not reach it, while a manual map run may be fast-forwarded"
  // decision: D-241 "The game state holds its earning loops beside the one manual map run, by character number, so a character has at most one, each with the content of the program taken at its start, its map run going on or, in its place, the wait for the things of its list „Zabierz” (D-179), the number of that map run or of the one waited for, the count of its completions and the practice gathered from those completions since the player last took the practice waiting with „Odbierz”"
  // decision: D-241 "In every game state the browser view holds or a saved game state admits, the map run of an earning loop is going on or the earning loop waits for the things of its list „Zabierz” (D-179): the function that reaches its end deals with that end at once"
  // decision: D-248 "The save time comes from the browser's clock and lies in the game state: a saved document carries the moment it was saved, written on its way to the document, and the game state the browser view holds stays the value it was"
  // decision: D-369 "A manual map run keeps, in the map run of the game state and so in the saved game state"
  // decision: D-369 "The record begins at the start of the map run and again at „Restart”"
  // decision: D-241 "Each earning loop also holds, from its start, the number of its map runs completed in a row with no death between them, which a death that does not stop the earning loop sets back to zero, and the largest such number, its loop record"
  // decision: D-441 "The saved game state holds no judging, and nothing of a remembered judging enters the game state, which is whole without it."
  // decision: D-386 "The moment the game was made (D-04) is a moment the game state stores too, which the load takes as a safe integer of milliseconds of any sign without comparing it with any clock, and the load takes the content revision of each program (D-442) as any safe integer from 0, comparing it with nothing"
  // decision: D-442 "Each program of the player's list carries a content revision, a whole number kept with its number, its name and its content"
  // decision: D-442 "The copy of a map run and the program of an earning loop hold content alone and carry no content revision"
  // decision: D-165 "Each program of the player carries a number the game gives it when the program is created, one more than the number the game state gave last, so the numbers of two programs of one game differ, a deleted program's number included"
  // decision: D-456 "The gear has nine slots, each holding one piece: „Ręka główna”, „Druga ręka”, „Głowa”, „Tułów”, „Nogi”, three pockets of the belt and „Plecy”, each slot being of one place, the three pockets of the place „Kieszeń”."
  // decision: D-456 "The data of each item name the place it fits."
  // decision: D-456 "The data of the item that raises the backpack's height (D-64), the hide carrier, name the place „Plecy”, which no other item of the data fits."
  // decision: D-457 "That action then takes a fitting piece from the backpack into the slot itself and acts at once, with no time besides its own."
  // decision: D-145 "Every weapon loses one blow of wear with each strike it deals"
  // decision: D-145 "The character holds the count of blows, one for each kind of weapon"
  // decision: D-443 "An action is a verb with a target, and the targets a verb takes follow from the properties of the items in the game's data."
  for (const [name, change] of Object.entries(CRAFTED))
    assertRefused(name, changed(change), "shape");
});

// invariant: save-version
test("a furnace in the map run of an earning loop of a document with no manual map run is refused as shape", () => {
  for (const furnace of [
    { at: { q: 0, r: 0 }, minutesLeft: 0, emberMinutesLeft: 0 },
    0,
    {},
  ])
    assertRefused(
      `the furnace ${JSON.stringify(furnace)}`,
      changed((document) => {
        document.game.loops[1].run.furnace = furnace;
      }, HEADQUARTERS),
      "shape",
    );
});

// invariant: save-version
test("a document at the edges of what the gear admits loads", () => {
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make, so the game never writes a saved game state that its own load discards"
  // decision: D-456 "The data of each item name the place it fits."
  const edges = {
    "a bandage in each of the three pockets": (document) =>
      Object.assign(ala(document).gear, {
        pocket1: "bandage",
        pocket2: "bandage",
        pocket3: "bandage",
      }),
    "the map run's gear empty beside its character's stick": (document) => {
      nothingOnBack(document);
      document.game.run.character.gear = { ...EMPTY_GEAR };
    },
    "every slot changed at the character of the earning loop": (document) =>
      (ola(document).changedSlots = [
        "pocket3",
        "legs",
        "back",
        "mainHand",
        "secondHand",
        "head",
        "torso",
        "pocket1",
        "pocket2",
      ]),
    "„nosidło ze skóry” on „Plecy” of every gear": (document) => {
      for (const gearOf of Object.values(GEAR_PLACES_OF))
        gearOf(document).back = "hideCarrier";
      for (const character of document.game.team.characters)
        character.gear.back = "hideCarrier";
    },
    // The height of a backpack (D-64): 20 with „nosidło ze skóry” on „Plecy”, 15 with nothing on it.
    // The manual map run holds 8 pieces beside its sticks, its combat's result 8, and Ola's earning
    // loop's map run sticks alone.
    "the map run's backpack of the whole height with „nosidło ze skóry” on „Plecy”":
      (document) => (document.game.run.character.backpack.stick = 12),
    "the map run's backpack of the whole height with nothing on „Plecy”":
      nothingOnBack,
    "a combat result's backpack of the whole height with „nosidło ze skóry” on „Plecy” of its map run":
      (document) => (fought(document).backpack.stick = 12),
    // The map run holds its 15 pieces with nothing on „Plecy”; the result's own gear raises its height.
    "a combat result's backpack of the whole height with „nosidło ze skóry” on its own „Plecy”, nothing on its map run's":
      (document) => {
        document.game.run.character.gear.back = null;
        document.game.run.character.backpack.stick = 7;
        fought(document).backpack.stick = 12;
      },
    "an earning loop's backpack of the whole height with „nosidło ze skóry” on „Plecy”":
      (document) => {
        olaLoop(document).run.character.gear.back = "hideCarrier";
        olaLoop(document).run.character.backpack.stick = 20;
      },
    "an earning loop's backpack of the whole height with nothing on „Plecy”": (
      document,
    ) => (olaLoop(document).run.character.backpack.stick = 15),
    "no slot changed at the character of the earning loop": (document) =>
      (ola(document).changedSlots = []),
    "the highest safe count of judging resets": (document) =>
      (ewa(document).judgingResets = Number.MAX_SAFE_INTEGER),
    "a count of judging resets of 0 beside a held gear": (document) =>
      (ala(document).judgingResets = 0),
    "a combat result whose backpack holds the whole carrying capacity": (
      document,
    ) => {
      nothingOnBack(document);
      fought(document).backpack = withCarrierCount(
        withNewItems(
          {
            ...withCatalogItems({
              stick: 9,
              berry: 2,
              moss: 1,
              fiber: 0,
              bandage: 0,
            }),
            stoneHatchet: 0,
            flint: 0,
          },
          1,
          1,
          1,
        ),
      );
    },
    "a club and its piece in the main hand of a character and of a map run": (
      document,
    ) => {
      // The pieces of a gear the document gives are one object shared by its characters: a new one is put.
      ala(document).gear.mainHand = "club";
      ala(document).gearPieces = {
        ...ala(document).gearPieces,
        mainHand: clubPiece(14, 23, 6),
      };
      document.game.run.character.gear.mainHand = "club";
      document.game.run.character.gearPieces = {
        ...NO_GEAR_PIECES,
        mainHand: clubPiece(14, 23, 7),
      };
    },
    "a combat result with an empty gear and no refill": (document) => {
      fought(document).gear = { ...EMPTY_GEAR };
      fought(document).gearPieces = { ...NO_GEAR_PIECES };
      fought(document).exchanges[0].characterAction.refill = false;
    },
    "a combat turn with no action of the character": (document) =>
      (fought(document).exchanges[1].characterAction = null),
  };
  for (const [name, change] of Object.entries(edges)) {
    const document = changed(change);
    assert.deepEqual(
      loadSavedGame(document),
      { ok: true, state: document.game },
      name,
    );
  }
});

// invariant: save-version
// Catches a limit set one blow too low: each edge is a count the game holds, one blow below the limit
// the blow that breaks the weapon reaches (D-145).
test("the counts of blows load at their edges: the stick one below its limit, at it and beyond it, and none lost", () => {
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make, so the game never writes a saved game state that its own load discards"
  // decision: D-145 "Every weapon loses one blow of wear with each strike it deals"
  // decision: D-562 "Each rank of a branch of „Wytwarzanie broni” gives the effect below, and the ranks of a branch cost the points listed, in order: „Mocne wiązanie” +5 blows that a weapon the game's data mark for binding withstands, prices 1, 1, 2"
  const edges = {
    "the stick one blow below its 8 at each place": (document) => {
      for (const wearOf of Object.values(WEAR_PLACES_OF))
        wearOf(document).stick = 7;
    },
    "no blow lost at any place": (document) => {
      for (const wearOf of Object.values(WEAR_PLACES_OF))
        wearOf(document).stick = 0;
    },
    "the stick at its limit of 8 at each place": (document) => {
      for (const wearOf of Object.values(WEAR_PLACES_OF))
        wearOf(document).stick = 8;
    },
    "the stick beyond its limit at each place": (document) => {
      for (const wearOf of Object.values(WEAR_PLACES_OF))
        wearOf(document).stick = 9;
    },
  };
  for (const [name, change] of Object.entries(edges)) {
    const document = changed(change);
    assert.deepEqual(
      loadSavedGame(document),
      { ok: true, state: document.game },
      name,
    );
  }
});

// invariant: save-version
test("the document of the current version holds the tree of „Opatrywanie małych ran”, its bought ranks and two turns of „Ucisk”, and the load gives them back", () => {
  // decision: D-191 "A character skill has one practice counter and one curve, and what is saved of it is its practice and the ranks of branches bought, its level, free points and every effect being computed from these two"
  // decision: D-195 "A character skill tree with all its branches enters the Understanding in the game minute in which the player discovers the first action grown by that skill, together with any action a branch of that tree opens, and a tree whose first action the Understanding holds from the start enters with the first finished action of that skill"
  const pressureTurns = (state) =>
    state.run.lastCombat.result.exchanges
      .map((turn) => turn.characterAction)
      .filter((turn) => turn?.action.kind === "pressure");
  // Precondition: the document fills what the change adds, so the load below has something to give back.
  assert.equal(DOCUMENT.game.understanding.trees.includes("tending"), true);
  assert.equal(pressureTurns(DOCUMENT.game).length, 2);
  const loaded = loadSavedGame(structuredClone(DOCUMENT));
  assert.equal(loaded.ok, true);
  const { state } = loaded;
  // The craftsman's trees of making stand after this one, and the trees of „Otul”, of „Iskra” and of
  // „Podmuch” after them.
  assert.deepEqual(state.understanding.trees.slice(-7), [
    "tending",
    "weaponCrafting",
    "toolCrafting",
    "clothingCrafting",
    "wrapSpell",
    "sparkSpell",
    "gustSpell",
  ]);
  assert.deepEqual(state.team.characters[0].skills.tending, {
    practice: 110,
    ranks: { strongerRoll: 1, pressure: 1 },
  });
  assert.deepEqual(state.team.characters[1].skills.tending, {
    practice: 0,
    ranks: {},
  });
  assert.equal(state.run.practice.tending, 3);
  assert.equal(state.run.lastCombat.result.practice.tending, 2);
  // The turn that took a bandage from a pocket and the one that took it from the backpack through an
  // empty pocket, each with the item it uses up and the health it left at the character.
  assert.deepEqual(
    pressureTurns(state).map((turn) => [
      turn.action.item,
      turn.refill,
      turn.damage,
      turn.characterHealth,
    ]),
    [
      ["bandage", false, 0, 100],
      ["bandage", true, 0, 100],
    ],
  );
});

// invariant: save-version
test("the document of the current version holds counts of blows, a strike that broke its stick, the three new items and the tree of „Wytwarzanie broni”, and the load gives them back", () => {
  // decision: D-145 "The character holds the count of blows, one for each kind of weapon"
  const loaded = loadSavedGame(structuredClone(DOCUMENT));
  assert.equal(loaded.ok, true);
  const { state } = loaded;
  assert.deepEqual(
    state.team.characters.map((character) => character.wear),
    [{ stick: 7 }, { stick: 2 }, { stick: 0 }, { stick: 0 }],
  );
  assert.deepEqual(state.run.character.wear, { stick: 1 });
  assert.deepEqual(state.loops[2].run.character.wear, { stick: 3 });
  const { result } = state.run.lastCombat;
  assert.deepEqual(result.wear, { stick: 0 });
  // The first strike broke its stick, and the throw took a club from the backpack into the empty hand.
  // In the turn the creature lost, the character did nothing.
  assert.deepEqual(
    result.exchanges
      .filter(({ characterAction }) => characterAction !== null)
      .map(({ characterAction }) => [
        characterAction.action.kind,
        characterAction.refill,
        characterAction.broke,
      ]),
    [
      ["strike", true, true],
      ["equip", false, false],
      ["strike", true, false],
      ["pressure", false, false],
      ["pressure", true, false],
      ["gale", false, false],
      ["throwWeapon", true, false],
    ],
  );
  for (const backpack of [state.run.character.backpack, result.backpack])
    assert.deepEqual([backpack.stone, backpack.rope, backpack.club], [1, 1, 1]);
  const { pieces } = state.team.chest;
  assert.deepEqual([pieces.stone, pieces.rope, pieces.club], [3, 2, 1]);
  assert.deepEqual(state.understanding.items.slice(-3), [
    "stone",
    "rope",
    "club",
  ]);
  // „Otul” and its tree, and the trees of „Iskra” and of „Podmuch”, came into the Understanding after
  // these, in version 15.
  assert.equal(state.understanding.trees.at(-6), "weaponCrafting");
  assert.equal(state.understanding.actions.at(-2), "repair");
  assert.deepEqual(state.team.characters[2].skills.weaponCrafting, {
    practice: 5,
    ranks: { strongBinding: 1 },
  });
  assert.equal(state.run.minutesByAction.repair, 0);
});

// invariant: save-version
test("the branches of „Opatrywanie małych ran” load at their edges: „Ucisk” with exactly its one point, the last rank of „Mocniejszy zwój” and a turn in which the wolf dodges", () => {
  // decision: D-191 "A character skill has one practice counter and one curve, and what is saved of it is its practice and the ranks of branches bought, its level, free points and every effect being computed from these two"
  const edges = {
    "„Ucisk” bought with exactly its price, the point of practice 10": (
      document,
    ) =>
      (ala(document).skills.tending = {
        practice: 10,
        ranks: { pressure: 1 },
      }),
    "the last rank of „Mocniejszy zwój” with all four points": (document) => {
      // The map run's character keeps the skills it started with, „Ucisk” among them, as its combat record needs.
      document.game.run.character.skills = structuredClone(
        document.game.run.character.skills,
      );
      ala(document).skills.tending = {
        practice: 110,
        ranks: { strongerRoll: 3 },
      };
    },
    "the map run's character holding the skill as it stood at the start of the run":
      (document) =>
        (document.game.run.character.skills = {
          ...document.game.run.character.skills,
          tending: { practice: 60, ranks: { pressure: 1 } },
        }),
    "a skill with practice and no rank": (document) =>
      (ola(document).skills.tending = { practice: 9, ranks: {} }),
    "a turn in which the wolf dodges beside the turns of „Ucisk”": (
      document,
    ) => {
      const turn = fought(document).exchanges[0].characterAction;
      delete turn.power;
      Object.assign(turn, {
        damage: 0,
        broke: false,
        missed: true,
        reaction: { kind: "dodge", avoided: true },
      });
    },
  };
  for (const [name, change] of Object.entries(edges)) {
    const document = changed(change);
    assert.deepEqual(
      loadSavedGame(document),
      { ok: true, state: document.game },
      name,
    );
  }
});

// invariant: save-version
// D-368, D-212: the record comes back whole after a load, whichever way the map run stands.
test("the record loads back whole from a map run that goes on, one that died and one that completed", () => {
  // decision: D-135 "A manual map run keeps the longest streak it reached"
  // decision: D-212 "A manual map run of a loaded saved game state that goes on comes back at the game minute of the save, paused, with the pace of the save, and the player resumes it with „Wznów”; one that ended in a completion or in the character's death comes back with its screen after its end, with „Restart”, „Zakończ” and the copy open to editing as D-62, D-132 and D-173 give, and with the end-of-run window (D-368) open again, holding all it held but „Ostatnie minuty”, which stand only where the chronicle holds the entries (D-339)"
  // decision: D-369 "A manual map run keeps, in the map run of the game state and so in the saved game state"
  const going = changed((document) => {
    document.game.paused = false;
    document.game.discovery = null;
  });
  const died = changed((document) => dead(document));
  const completed = changed((document) => {
    document.game.paused = false;
    document.game.realMsCarry = 0;
    completingItsMap(document);
    document.game.run.completion = { minute: 212 };
    document.game.ruleFaults = { rules: {}, outing: null };
    document.game.run.deposited = [{ item: "berry", count: 2 }];
  });
  for (const [name, document] of Object.entries({ going, died, completed })) {
    const loaded = loadSavedGame(document);
    assert.equal(loaded.ok, true, name);
    const { run } = loaded.state;
    assert.equal(run.longestStreak, RUN_RECORD.longestStreak, name);
    assert.deepEqual(run.minutesByAction, MINUTES_BY_ACTION, name);
    assert.deepEqual(run.enteredWith, RUN_RECORD.enteredWith, name);
  }
});

// invariant: save-version
// Catches a condition set one step too strict, each edge being a value the game writes.
test("a record at the edges of what it admits loads", () => {
  // decision: D-369 "The record begins at the start of the map run and again at „Restart”"
  const onlyWaiting = Object.fromEntries(
    Object.keys(MINUTES_BY_ACTION).map((kind) => [kind, 0]),
  );
  const edges = {
    "a longest streak equal to the streak going on": (document) =>
      (document.game.run.longestStreak = 16),
    "a longest streak equal to the game minute": (document) =>
      (document.game.run.longestStreak = 212),
    "every game minute counted to one kind": (document) =>
      (document.game.run.minutesByAction = { ...onlyWaiting, wait: 212 }),
    "a map run that entered with nothing": (document) =>
      (document.game.run.enteredWith = []),
    "a map run that entered with the whole of its carrying capacity in two items":
      (document) => {
        nothingOnBack(document);
        document.game.run.enteredWith = [
          { item: "stick", count: 8 },
          { item: "berry", count: 7 },
        ];
      },
    "a map run that entered with the whole height of its backpack with „nosidło ze skóry” on „Plecy”":
      (document) =>
        (document.game.run.enteredWith = [
          { item: "stick", count: 11 },
          { item: "berry", count: 9 },
        ]),
    "a map run that entered with every item": (document) =>
      (document.game.run.enteredWith = [
        { item: "stick", count: 1 },
        { item: "berry", count: 1 },
        { item: "moss", count: 1 },
        { item: "fiber", count: 1 },
        { item: "stone", count: 1 },
        { item: "rope", count: 1 },
        { item: "club", count: 1 },
        { item: "bandage", count: 1 },
      ]),
    "every game minute counted to „Napraw”": (document) =>
      (document.game.run.minutesByAction = { ...onlyWaiting, repair: 212 }),
    "every game minute counted to „Otul”": (document) =>
      (document.game.run.minutesByAction = { ...onlyWaiting, wrap: 212 }),
    "every game minute counted to „Wyrzuć”": (document) =>
      (document.game.run.minutesByAction = { ...onlyWaiting, drop: 212 }),
  };
  for (const [name, change] of Object.entries(edges)) {
    const document = changed(change);
    assert.deepEqual(
      loadSavedGame(document),
      { ok: true, state: document.game },
      name,
    );
  }
});

// invariant: save-version
// The chest's capacity is kept by the move that fills it, not by the load: a chest of exactly the
// balance data's chestCapacity (balance.ts: 60) loads, and so does one piece beyond it.
test("a chest holding exactly its capacity loads, and one piece beyond it loads as it stands", () => {
  // decision: D-386 "The simulation keeps the limits of the balance data at the move that would pass them, not the load, and a game state above such a limit reads as full or exhausted."
  const full = changed((document) => {
    document.game.team.chest.pieces = { stick: 60 };
    document.game.team.chestPieces = [];
  });
  assert.deepEqual(loadSavedGame(full), { ok: true, state: full.game });
  const beyond = changed((document) => {
    document.game.team.chest.pieces = { stick: 60, berry: 1 };
    document.game.team.chestPieces = [];
  });
  assert.deepEqual(loadSavedGame(beyond), { ok: true, state: beyond.game });
});

// A completion may deposit exactly what its frozen bring plan planned, each item at its count
// (D-179): berry 5 and stick 20 in the document.
test("a completion depositing exactly the planned counts loads", () => {
  const exact = changed((document) => {
    completingItsMap(document);
    document.game.paused = false;
    document.game.realMsCarry = 0;
    document.game.run.completion = { minute: 212 };
    document.game.ruleFaults = { rules: {}, outing: null };
    document.game.run.deposited = [
      { item: "berry", count: 5 },
      { item: "stick", count: 20 },
    ];
  });
  assert.deepEqual(loadSavedGame(exact), { ok: true, state: exact.game });
});

// A manual run of a solved map brings its loot out as every other map run does, so its completion
// deposits by the same rule: entries of the frozen bring plan in its order, each at most its planned
// count (D-179, D-189). Berry 5 and stick 20 in the document, as in the case above.
test("a completion of a marked run depositing its planned counts loads, and a deposit beyond them is refused as shape", () => {
  // decision: D-189 "A manual map run of a map already solved takes its equipment from the chest and brings its loot out to it as every other map run does (D-179)."
  // decision: D-179 "The trip plan is a field of the program, both its lists are bound at the start of a map run — the list of what comes out as a frozen snapshot — and at a completion only what that list names goes to the chest"
  const marked = (deposited) =>
    changed((document) => {
      completingItsMap(document);
      document.game.paused = false;
      document.game.realMsCarry = 0;
      document.game.run.solvedMapRun = true;
      document.game.run.characterCompletedMap = true;
      document.game.run.completion = { minute: 212 };
      document.game.ruleFaults = { rules: {}, outing: null };
      document.game.run.deposited = deposited;
    });
  const exact = marked([
    { item: "berry", count: 5 },
    { item: "stick", count: 20 },
  ]);
  assert.deepEqual(loadSavedGame(exact), { ok: true, state: exact.game });
  assertRefused(
    "a marked deposit above its planned count",
    marked([{ item: "berry", count: 6 }]),
    "shape",
  );
  assertRefused(
    "a marked deposit of an item the frozen bring plan lacks",
    marked([{ item: "moss", count: 1 }]),
    "shape",
  );
  assertRefused(
    "a marked deposit out of the frozen bring plan's order",
    marked([
      { item: "stick", count: 4 },
      { item: "berry", count: 2 },
    ]),
    "shape",
  );
});

// invariant: save-version
// Two characters of one number, the rest of the document sound: the number alone refuses it.
test("two characters of one number are refused as shape, the rest of the document sound", () => {
  assert.deepEqual(loadSavedGame(structuredClone(HEADQUARTERS)), {
    ok: true,
    state: HEADQUARTERS.game,
  });
  assertRefused(
    "two characters of one number",
    changed((document) => {
      // A character with no earning loop of its own holds no changed slot.
      document.game.team.characters.push({
        ...structuredClone(document.game.team.characters[0]),
        name: "Ewa",
        changedSlots: [],
      });
    }, HEADQUARTERS),
    "shape",
  );
});

// invariant: save-version
// A character whose number is not below the character counter, the rest of the document sound: its
// number is 2 and the next character number is 2, and no record names character 2; with the next
// number 3 the same character loads.
test("a character whose number is the next character number is refused as shape, the rest of the document sound", () => {
  const withSecondCharacter = (nextCharacterId) =>
    changed((document) => {
      // A character with no earning loop of its own holds no changed slot.
      document.game.team.characters.push({
        ...structuredClone(document.game.team.characters[0]),
        id: 2,
        name: "Ewa",
        changedSlots: [],
      });
      document.game.nextCharacterId = nextCharacterId;
    }, HEADQUARTERS);
  // Precondition: with a next number above its own, the second character is sound.
  assert.equal(loadSavedGame(withSecondCharacter(3)).ok, true);
  assertRefused(
    "a character numbered as the next character number",
    withSecondCharacter(2),
    "shape",
  );
});

// invariant: save-version
// A program whose number is not below the program counter, the rest of the document sound: its
// number is 2 and the next program number is 2, and no record names program 2.
test("a program whose number is not below the next program number is refused as shape", () => {
  assertRefused(
    "a program numbered as the next program number",
    changed((document) => {
      document.game.programs.push({
        id: 2,
        name: "Other",
        kind: "map",
        program: structuredClone(PROGRAM_1),
        contentRevision: 0,
      });
    }, HEADQUARTERS),
    "shape",
  );
});

// invariant: save-version
// A map run ended in death keeps its mark: the map was solved when the run started, and the run
// stays so to its end and after a load (D-214; one manual map run at a time, D-55).
test("a map run ended in death whose mark disagrees with its map's being solved is refused as shape", () => {
  // decision: D-214 "A manual map run is judged by the state when it starts, both whether its character has completed its map, which decides whether it pays practice (D-489), and whether the map is solved, which decides whether its completion returns a use of the resurrection (D-190), and it stays so to its end, on the screen after its end and after a load."
  assertRefused(
    "a mark set on a death on an unsolved map",
    changed((document) => {
      dead(document);
      document.game.run.solvedMapRun = true;
    }),
    "shape",
  );
  assertRefused(
    "a mark unset on a death on a solved map",
    changed((document) => {
      dead(document);
      solvingItsMap(document);
      document.game.run.solvedMapRun = false;
    }),
    "shape",
  );
});

// invariant: save-version
// A rule group is a named set of rules (glossary: rule group), so its name is text.
test("a program whose rule group's name is no text is refused as shape", () => {
  for (const name of [7, null, ["Program"]]) {
    assertRefused(
      `a group named ${JSON.stringify(name)}`,
      changed((document) => {
        document.game.programs[0].program.groups[0].name = name;
      }, HEADQUARTERS),
      "shape",
    );
  }
});

// invariant: save-version
// Fault: a document no JSON rule stops makes the reading throw something other
// than its own refusal, and the player gets „Spróbuj ponownie” for a damaged
// save for good instead of the refusal D-96 gives. The expected result comes
// from D-213: a crafted document is a refusal, so it never throws.
test("no value a document can hold, at any place of it, throws out of the load", () => {
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
  const reached = placesIn(DOCUMENT).map((path) => path.join("."));
  for (const place of [
    "game.hints",
    "game.hints.shown",
    "game.hints.shown.0",
    "game.hints.restored",
    "game.knowledgeSeen",
    "game.knowledgeSeen.trees",
    "game.knowledgeSeen.creatures",
    "game.understanding.archetypes.0",
    "game.run.hasNatureEnergy",
    "game.run.figure.archetype",
    "game.run.figure.at.q",
    "game.team.characters.0.gear.back",
    "game.team.characters.0.gearPieces.back",
    "game.team.chest.pieces.hideCarrier",
    "game.run.character.gear.back",
    "game.run.character.gearPieces.back",
    "game.run.character.backpack.hideCarrier",
    "game.run.lastCombat.result.gear.back",
    "game.run.minutesByAction.drop",
    "game.loops.2.run.character.gear.back",
    "game.team.characters.0.completedMaps.0",
    "game.run.characterCompletedMap",
    "game.run.pausedForTutorial",
    "game.programs.1.program.groups.1.condition.connective",
    "game.programs.1.program.groups.1.condition.parts.1.parts.1.item",
    "game.run.copy.program.groups.0.condition.parts.1.parts.0.kind",
    "game.run.copy.base.groups.0.rules.0.condition.parts.1.value",
  ])
    assert.ok(
      reached.includes(place),
      `precondition: the sweep reaches ${place}`,
    );
  for (const document of [DOCUMENT, HEADQUARTERS, changed(dead), FIRST_RUN]) {
    const places = placesIn(document);
    assert.ok(places.length > 50, "precondition: the sweep reaches the game");
    for (const path of places) {
      const label = path.join(".");
      for (const hostile of HOSTILE_VALUES)
        loadWithoutThrowing(
          label,
          editedAt(document, path, (holder, key) => {
            holder[key] = structuredClone(hostile);
          }),
        );
      loadWithoutThrowing(
        `${label} removed`,
        editedAt(document, path, (holder, key) => {
          delete holder[key];
        }),
      );
    }
  }
});

function loadWithoutThrowing(name, document) {
  assert.doesNotThrow(() => loadSavedGame(document), name);
}

/**
 * A value that answers as `target` does, but for one fault of the code at the first read of `key`:
 * once, so that a reading which swallows it leaves a later reading to load the document.
 */
function faultyAt(target, key) {
  let met = false;
  return new Proxy(target, {
    getOwnPropertyDescriptor(object, name) {
      if (name === key && !met) {
        met = true;
        throw new TypeError("a fault of the code");
      }
      return Reflect.getOwnPropertyDescriptor(object, name);
    },
  });
}

/** A value whose read of `key` by property meets a fault of the code, as the program check reads. */
function faultyOnRead(target, key) {
  return new Proxy(target, {
    get(object, name, receiver) {
      if (name === key) throw new TypeError("a fault of the code");
      return Reflect.get(object, name, receiver);
    },
  });
}

// Faults: a catch of the reading that takes every error for a refusal, so that
// the page starts a new game over a whole save (D-213, D-96). A proxy is no
// document: only a value JSON cannot hold reaches a fault here, each at a
// different reading: the version, the archetypes, the rest of the game, and
// inside a program the check that reads it and the comparison that follows.
test("an error of the code in the load is no refusal: it leaves the load as the error it is", () => {
  // decision: D-213 "An error of its own code is no refusal: it leaves the load as a thrown error, which the browser view writes to the console without its text, and the saved game state on the server and the unsaved game state in the page's memory stay as they stand, while the player gets the sentence of D-96"
  const atVersion = faultyAt(structuredClone(DOCUMENT), "version");
  const atTeam = structuredClone(DOCUMENT);
  atTeam.game = faultyAt(atTeam.game, "team");
  const atChest = structuredClone(DOCUMENT);
  atChest.game.team = faultyAt(atChest.game.team, "chest");
  const atCheck = structuredClone(DOCUMENT);
  atCheck.game.programs[0].program = faultyOnRead(
    atCheck.game.programs[0].program,
    "groups",
  );
  const atComparison = structuredClone(DOCUMENT);
  atComparison.game.programs[0].program = faultyAt(
    atComparison.game.programs[0].program,
    "groups",
  );
  for (const [name, document] of Object.entries({
    "the version": atVersion,
    "the archetypes": atTeam,
    "the rest of the game": atChest,
    "the program check": atCheck,
    "the comparison with the program checked": atComparison,
  }))
    assert.throws(
      () => loadSavedGame(document),
      { name: "TypeError", message: "a fault of the code" },
      name,
    );
});

// D-386. Catches a condition set one step too strict, each edge being a value the game
// writes: a clock at zero or below it, an earning loop's first run, a stop with nothing gathered, a stop in
// the open game with no minutes, a second earning loop of a character whose first stopped, the moment the
// game was made at zero, below it and far ahead, and a program's content revision at 0 and at the top.
test("a document at the edges of what the earning loops, the report and the save time admit loads", () => {
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make, so the game never writes a saved game state that its own load discards"
  // decision: D-386 "A moment of real time that the game state stores, the save time and the moment the next spent use of the account's resurrection returns, is a safe integer of milliseconds of any sign, which the load takes without comparing it with any clock; the function that stamps a save time, the function that settles a death and the function that settles the first completion of a map refuse a moment that is no safe integer with a RangeError, and the last two read no moment where there is nothing to settle"
  // decision: D-386 "The moment the game was made (D-04) is a moment the game state stores too, which the load takes as a safe integer of milliseconds of any sign without comparing it with any clock, and the load takes the content revision of each program (D-442) as any safe integer from 0, comparing it with nothing"
  // decision: D-241 "Each earning loop also holds, from its start, the number of its map runs completed in a row with no death between them, which a death that does not stop the earning loop sets back to zero, and the largest such number, its loop record"
  const edges = {
    // The counts an earning loop starts with, one with the run in a row at its record, one below it.
    "an earning loop's counts both 0": (document) => {
      olaLoop(document).inARow = 0;
      olaLoop(document).loopRecord = 0;
    },
    "a run in a row equal to the loop record": (document) =>
      (olaLoop(document).inARow = 3),
    "a run in a row of 0 below a loop record": (document) =>
      (olaLoop(document).inARow = 0),
    "a save time of 0": (document) => (document.game.saveTimeMs = 0),
    // D-386: a safe integer of any sign, as the team's moment of the next return is read, so the case
    // is no crafted document.
    "a save time below 0": (document) => (document.game.saveTimeMs = -1),
    // The moment the game was made (D-04, D-386): any safe integer, as the save time is, and no clock
    // read: 0, below 0 and far ahead of the save time and of any present.
    "a game made at the moment 0": (document) => (document.game.madeAtMs = 0),
    "a game made at a moment below 0": (document) =>
      (document.game.madeAtMs = -1),
    "a game made at the lowest safe moment": (document) =>
      (document.game.madeAtMs = Number.MIN_SAFE_INTEGER),
    "a game made far ahead of its save": (document) =>
      (document.game.madeAtMs = document.game.saveTimeMs + 10 ** 12),
    "a game made at the highest safe moment": (document) =>
      (document.game.madeAtMs = Number.MAX_SAFE_INTEGER),
    // The content revision of a program (D-442): 0, the revision of a program just made, and as high as
    // a safe integer goes, compared with nothing.
    "programs both of content revision 0": (document) =>
      (document.game.programs[1].contentRevision = 0),
    "a program of the highest safe content revision": (document) =>
      (document.game.programs[1].contentRevision = Number.MAX_SAFE_INTEGER),
    // With no map run completed yet, no run of completions in a row stands either (D-241).
    "an earning loop in its first map run, nothing gathered": (document) => {
      olaLoop(document).runNumber = 1;
      olaLoop(document).completed = 0;
      olaLoop(document).inARow = 0;
      olaLoop(document).loopRecord = 0;
      olaLoop(document).practice = {};
    },
    "a stopped earning loop that gathered nothing": (document) =>
      (document.game.stoppedLoops[3] = {}),
    "an open line of one minute": (document) =>
      (openLine(document).minutes = 1),
    "a line stopped away after one minute": (document) =>
      (stoppedLine(document).minutes = 1),
    "a line stopped in the open game holding minutes of an earlier return": (
      document,
    ) => (document.game.awayReport[1].minutes = 45),
    "a stop at generation 2 of a character gone on to generation 3": (
      document,
    ) => (stoppedLine(document).stop.generation = 2),
    "a line of a stopped earning loop beside the open line of a later earning loop":
      (document) => {
        document.game.team.characters[1].generation = 2;
        document.game.awayReport.push({
          ...openLine(document),
          stop: { generation: 2, away: false },
        });
      },
    "open lines of two characters": (document) =>
      document.game.awayReport.push({ ...openLine(document), characterId: 3 }),
  };
  for (const [name, change] of Object.entries(edges)) {
    const document = changed(change);
    assert.deepEqual(
      loadSavedGame(document),
      { ok: true, state: document.game },
      name,
    );
  }
});

test("the load shares none of the earning loops, the stopped earning loops or the report with the document", () => {
  const passed = structuredClone(DOCUMENT);
  const { state } = loadSavedGame(passed);
  olaLoop(passed).run.tiles[0].stock.stick = 1;
  olaLoop(passed).program.groups[0].rules.pop();
  olaLoop(passed).practice.exploration = 1;
  passed.game.stoppedLoops[3].exploration = 1;
  openLine(passed).chest.stick = 1;
  stoppedLine(passed).stop.generation = 2;
  assert.deepEqual(state, DOCUMENT.game);
});

// D-241, D-246, D-248: a game from no save holds no earning loop, no stopped earning loop, no report and no
// save time.
test("a new game holds no earning loop, no stopped earning loop, no report and no save time", () => {
  // decision: D-248 "A game that came from no save holds none, and a game from a save holds the moment of that save"
  const state = newGame();
  assert.deepEqual(state.loops, {});
  assert.deepEqual(state.stoppedLoops, {});
  assert.deepEqual(state.awayReport, []);
  assert.equal(state.saveTimeMs, null);
});

// Catches a new game that counts a hint as shown, which its player would then never see.
test("a new game holds no hint counted as shown and none brought back", () => {
  // decision: D-482 "A hint counts as shown once it has stood on the screen"
  assert.deepEqual(newGame().hints, { shown: [], restored: false });
});

// D-248: stamped only on the way to the document, so the state passed stays what it was.
test("a state with its save time is a copy holding the moment, the state passed left as it was", () => {
  // decision: D-248 "The save time comes from the browser's clock and lies in the game state: a saved document carries the moment it was saved, written on its way to the document, and the game state the browser view holds stays the value it was"
  const state = deepFreeze(newGame());
  const stamped = withSaveTime(state, 1760000000123);
  assert.notEqual(stamped, state);
  assert.equal(stamped.saveTimeMs, 1760000000123);
  assert.equal(state.saveTimeMs, null);
  assert.deepEqual(stamped, { ...state, saveTimeMs: 1760000000123 });
  assert.equal(withSaveTime(stamped, 0).saveTimeMs, 0);
});

// D-386: as in `settleDeath`, so a broken clock never reaches a document.
test("a moment that is no safe integer gives no save time", () => {
  // decision: D-386 "A moment of real time that the game state stores, the save time and the moment the next spent use of the account's resurrection returns, is a safe integer of milliseconds of any sign, which the load takes without comparing it with any clock; the function that stamps a save time, the function that settles a death and the function that settles the first completion of a map refuse a moment that is no safe integer with a RangeError, and the last two read no moment where there is nothing to settle"
  for (const moment of [NaN, Infinity, 1.5, 2 ** 53, "1760000000000", null]) {
    assert.throws(
      () => withSaveTime(newGame(), moment),
      RangeError,
      String(moment),
    );
  }
});

// D-386; D-07, D-248. Catches a save the game writes and then refuses: a device clock set
// before 1970 reads below zero, and the refusal would replace the player's progress with a new game.
test("a state stamped by a clock set before 1970 loads back from its saved document", () => {
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make, so the game never writes a saved game state that its own load discards"
  // decision: D-386 "A moment of real time that the game state stores, the save time and the moment the next spent use of the account's resurrection returns, is a safe integer of milliseconds of any sign, which the load takes without comparing it with any clock; the function that stamps a save time, the function that settles a death and the function that settles the first completion of a map refuse a moment that is no safe integer with a RangeError, and the last two read no moment where there is nothing to settle"
  // decision: D-248 "A game that came from no save holds none, and a game from a save holds the moment of that save"
  const state = newGame();
  for (const moment of [-1, -60_000, Number.MIN_SAFE_INTEGER]) {
    assert.deepEqual(
      loadSavedGame(
        JSON.parse(JSON.stringify(savedGame(withSaveTime(state, moment)))),
      ),
      { ok: true, state: { ...state, saveTimeMs: moment } },
      String(moment),
    );
  }
});

// D-248: the save time is stamped on the way to the document, so a state never stamped does not load.
test("the saved document of a state never stamped is refused as shape", () => {
  // decision: D-248 "The save time comes from the browser's clock and lies in the game state: a saved document carries the moment it was saved, written on its way to the document, and the game state the browser view holds stays the value it was"
  assertRefused("a new game unstamped", savedGame(newGame()), "shape");
});

test("the saved document of a state is the current version beside a copy of the state, shared nowhere", () => {
  // decision: D-206 "A saved game state carries the version number of its shape, and the game loads whole only a saved game state whose version is the game's current one"
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
  const state = structuredClone(DOCUMENT.game);
  const document = savedGame(deepFreeze(state));
  assert.deepEqual(document, DOCUMENT);
  document.game.run.tiles[0].stock.stick = 1;
  document.game.programs[0].program.groups[0].rules.pop();
  document.game.understanding.items.pop();
  assert.deepEqual(state, DOCUMENT.game);
});

// Game states the simulation makes, saved and loaded: the load admits what the game plays.
const ALWAYS = { kind: "always" };
const FIGHTING = programFromRules(
  { condition: ALWAYS, action: { kind: "kick" } },
  { condition: ALWAYS, action: { kind: "explore" } },
  { condition: ALWAYS, action: { kind: "gather", resource: "stick" } },
  { condition: ALWAYS, action: { kind: "wander" } },
);
const REAL_MS = 1760000000008;
// Sent at this real time to Las — głębiej, the kicking mage dies there in combat.
const DEEP_MS = 1760000000002;
// D-248: a saved document carries the moment of its save, so the state is stamped first.
const SAVE_MS = 1760000060000;

/** Two characters and two programs; the first character in Las at 4×, 155 game minutes in. */
function played() {
  let state = setProgram(withEdgeSolved(newKnowingGame()), FIGHTING).state;
  state = createCharacter(state, "Ala").state;
  state = createCharacter(state, " Ola ").state;
  state = createProgram(state).state;
  state = setPace(state, 4).state;
  state = send(state, { mapId: "forest", characterId: 1 }, REAL_MS).state;
  state = advanceMinutes(state, 150).state;
  // 1300 ms at 4× is 5 game minutes and 200 ms carried.
  return passRealTime(state, 1300).state;
}

/** The first character sent to Las — głębiej, moved on minute by minute until `until` holds. */
function deeper(until) {
  let state = setProgram(
    { ...newKnowingGame(), solvedMaps: ["forest"] },
    FIGHTING,
  ).state;
  state = createCharacter(state, "Ala").state;
  state = send(state, { mapId: "forestDeep", characterId: 1 }, DEEP_MS).state;
  for (let minute = 0; minute < 600 && !until(state.run); minute += 1)
    state = advanceMinutes(state, 1).state;
  return state;
}

/** `state` with every character of its team holding one practice in each skill: a character with practice. */
function withPractice(state) {
  return {
    ...state,
    team: {
      ...state.team,
      characters: state.team.characters.map((character) => ({
        ...character,
        skills: Object.fromEntries(
          Object.entries(character.skills).map(([id, skill]) => [
            id,
            { ...skill, practice: skill.practice + 1 },
          ]),
        ),
      })),
    },
  };
}

/** The death in combat of `deeper`, its character holding practice and the team's resurrection used up at `REAL_MS`. */
function deathUnready() {
  return usedUp(withPractice(deeper((run) => run.death !== null)));
}

/** `state` with the team's resurrection's three uses all spent, the first of them returning after `REAL_MS`. */
function usedUp(state) {
  return {
    ...state,
    team: {
      ...state.team,
      resurrectionUsesSpent: 3,
      resurrectionNextReturnAtMs: REAL_MS + 1,
    },
  };
}

/** A program that explores, walks to berries where none lie here and wanders. */
const WALKING = programFromRules(
  { condition: ALWAYS, action: { kind: "explore" } },
  {
    condition: { kind: "hereBelow", resource: "berry", value: 1 },
    action: { kind: "walkTo", resource: "berry" },
  },
  { condition: ALWAYS, action: { kind: "wander" } },
);

/** A program that builds a campfire from gathered sticks, wanders off and walks back to it. */
const RETURNING = programFromRules(
  { condition: ALWAYS, action: { kind: "walkToCampfire" } },
  { condition: ALWAYS, action: { kind: "craftCampfire" } },
  { condition: ALWAYS, action: { kind: "explore" } },
  {
    condition: { kind: "itemBelow", item: "stick", value: 6 },
    action: { kind: "gather", resource: "stick" },
  },
  { condition: ALWAYS, action: { kind: "wander" } },
);

/** The kind of what the map run's character is doing: a wait, or the action of its rule. */
function doing(run) {
  const activity = run.current?.activity;
  return activity?.kind === "rule" ? activity.action.kind : activity?.kind;
}

/**
 * The first character sent to Las with `program`, a new game's empty „Program” where none is
 * given, moved on minute by minute until it is doing `kind`.
 */
function sentDoing(kind, program) {
  let state = withEdgeSolved(newKnowingGame());
  if (program) state = setProgram(state, program).state;
  state = createCharacter(state, "Ala").state;
  state = send(state, { mapId: "forest", characterId: 1 }, REAL_MS).state;
  for (let minute = 0; minute < 400 && doing(state.run) !== kind; minute += 1)
    state = advanceMinutes(state, 1).state;
  return state;
}

/** Ala, created in a game whose Understanding holds everything, with `skills` set among hers. */
function skilled(skills) {
  const state = createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state;
  return {
    ...state,
    team: {
      ...state.team,
      characters: state.team.characters.map((character) => ({
        ...character,
        skills: { ...character.skills, ...skills },
      })),
    },
  };
}

const BERRY_3 = { item: "berry", count: 3 };

/**
 * Ala sent to Las after buying „Szybki posiłek”, with a trip plan that takes 3 berries out of a
 * chest of 10 sticks, 10 berries and 2 moss and brings back berries and sticks.
 */
function equipped(solved = false) {
  let state = skilled({ eating: { practice: 15, ranks: {} } });
  state = {
    ...state,
    team: {
      ...state.team,
      chest: { pieces: { stick: 10, berry: 10, moss: 2 } },
    },
  };
  state = buyBranch(state, 1, "quickMeal").state;
  state = setProgram(state, {
    ...programFromRules({
      condition: ALWAYS,
      action: { kind: "eat", item: "berry" },
    }),
    tripPlan: {
      take: [BERRY_3],
      bring: [BERRY_3, { item: "stick", count: 2 }],
    },
  }).state;
  if (solved)
    state = completedByAll({ ...state, solvedMaps: ["forestEdge", "forest"] });
  return send(state, { mapId: "forest", characterId: 1 }, REAL_MS).state;
}

/**
 * The equipped map run completed: moved on to game minute 476 as if it had passed with no loss —
 * its streak, its activity and its attack cooldown with it, 4 game minutes short of Las's solving
 * streak of 480 — and those 4 minutes passed eating.
 */
function completed(solved = false) {
  const { run, ...started } = equipped(solved);
  const later = (minute) => minute + 476;
  return advanceMinutes(
    {
      ...started,
      run: {
        ...run,
        minute: later(run.minute),
        streak: 476,
        // The record keeps pace: an unbroken streak of 476 and 476 game minutes spent eating.
        longestStreak: 476,
        minutesByAction: {
          ...run.minutesByAction,
          eat: run.minutesByAction.eat + 476,
        },
        attackCooldownStart: later(run.attackCooldownStart),
        current: {
          ...run.current,
          startMinute: later(run.current.startMinute),
          endMinute: later(run.current.endMinute),
        },
      },
    },
    4,
  ).state;
}

/** Ala, with „Obchód” bought, sent to Las and moved on until she patrols for sticks. */
function patrolling() {
  let state = buyBranch(
    skilled({ smallItemGathering: { practice: 160, ranks: {} } }),
    1,
    "patrol",
  ).state;
  state = setProgram(
    state,
    programFromRules(
      { condition: ALWAYS, action: { kind: "explore" } },
      { condition: ALWAYS, action: { kind: "patrol", resource: "stick" } },
      { condition: ALWAYS, action: { kind: "wander" } },
    ),
  ).state;
  state = send(state, { mapId: "forest", characterId: 1 }, REAL_MS).state;
  for (
    let minute = 0;
    minute < 400 && doing(state.run) !== "patrol";
    minute += 1
  )
    state = advanceMinutes(state, 1).state;
  return state;
}

// A save stores the uses as they stand at its moment (D-386): the use due at REAL_MS + 1 has come back
// by SAVE_MS, a minute later, so it is stored as returned, the next one due four hours after it (240
// real minutes, 14 400 000 ms). Each pair is the uses spent and the moment of the next return.
const STORED_AT_THE_SAVE = {
  "a death that took everything": [2, REAL_MS + 1 + 14_400_000],
  "after that death and „Zakończ”, with no map run": [
    2,
    REAL_MS + 1 + 14_400_000,
  ],
  "the restart after that death": [2, REAL_MS + 1 + 14_400_000],
  "that completion, its renewal of the resurrection settled as it found it used up":
    [1, REAL_MS + 1 + 14_400_000],
};

/** The state `state`, named `name` among the states of the round trip, as a save at SAVE_MS holds it. */
function stampedAtTheSave(name, state) {
  const [spent, next] = STORED_AT_THE_SAVE[name] ?? [
    state.team.resurrectionUsesSpent,
    state.team.resurrectionNextReturnAtMs,
  ];
  return {
    ...state,
    team: {
      ...state.team,
      resurrectionUsesSpent: spent,
      resurrectionNextReturnAtMs: next,
    },
    saveTimeMs: SAVE_MS,
  };
}

test("a game state the simulation made loads back from its saved document", () => {
  // decision: D-212 "A manual map run of a loaded saved game state that goes on comes back at the game minute of the save, paused, with the pace of the save, and the player resumes it with „Wznów”"
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make, so the game never writes a saved game state that its own load discards"
  const ended = end(played()).state;
  const done = completed();
  const doneMarked = completed(true);
  const lost = settleDeath(deathUnready(), REAL_MS).state;
  const states = {
    "a new game": { state: newGame(), goesOn: false },
    "a wait under the empty „Program”": {
      state: sentDoing("wait"),
      goesOn: true,
    },
    "a walk to a resource": {
      state: sentDoing("walkTo", WALKING),
      goesOn: true,
    },
    "a walk to a campfire": {
      state: sentDoing("walkToCampfire", RETURNING),
      goesOn: true,
    },
    "a map run going on": { state: played(), goesOn: true },
    "a map run whose copy's program was deleted": {
      state: deleteProgram(played(), 1).state,
      goesOn: true,
    },
    "after „Zakończ” with no map run, the counts beside a program": {
      state: ended,
      goesOn: false,
    },
    "a program picked on a row": {
      state: pickProgram(ended, 2, 2).state,
      goesOn: false,
    },
    "an attack going on": {
      state: deeper((run) => run.activeCombat !== null),
      goesOn: true,
    },
    "a death in combat": {
      state: settleDeath(
        withPractice(deeper((run) => run.death !== null)),
        REAL_MS,
      ).state,
      goesOn: false,
    },
    "a death of a character with no practice": {
      state: settleDeath(
        deeper((run) => run.death !== null),
        REAL_MS,
      ).state,
      goesOn: false,
    },
    "a death that took everything": {
      state: lost,
      goesOn: false,
    },
    "after that death and „Zakończ”, with no map run": {
      state: end(lost).state,
      goesOn: false,
    },
    "the restart after that death": {
      state: restart(lost).state,
      goesOn: true,
    },
    "a map run with its equipment and a bought rank": {
      state: equipped(),
      goesOn: true,
    },
    "a completion that deposited and paid its practice": {
      state: done,
      goesOn: false,
    },
    "that completion, its renewal of the resurrection settled as it found it ready":
      {
        state: settleCompletion(done, REAL_MS).state,
        goesOn: false,
      },
    "that completion, its renewal of the resurrection settled as it found it used up":
      {
        state: settleCompletion(usedUp(done), REAL_MS).state,
        goesOn: false,
      },
    "after that completion and „Zakończ”, with no map run": {
      state: end(done).state,
      goesOn: false,
    },
    "a patrol going on": { state: patrolling(), goesOn: true },
    "a map run of a solved map, its mark set": {
      state: equipped(true),
      goesOn: true,
    },
    "the completion of a marked run, its deposit of the berries carried": {
      state: doneMarked,
      goesOn: false,
    },
    "the restart after the completion that solved the map": {
      state: restart(done).state,
      goesOn: true,
    },
  };
  // Preconditions: each state holds what its name says.
  assert.equal(
    doing(states["a wait under the empty „Program”"].state.run),
    "wait",
  );
  for (const [name, kind] of [
    ["a walk to a resource", "walkTo"],
    ["a walk to a campfire", "walkToCampfire"],
  ]) {
    const { run } = states[name].state;
    assert.equal(doing(run), kind);
    assert.notEqual(run.current.stepTo, null);
    assert.equal(run.death, null);
  }
  assert.equal(states["a map run going on"].state.realMsCarry, 200);
  assert.equal(
    states["a map run whose copy's program was deleted"].state.run.copy
      .programId,
    null,
  );
  assert.equal(
    states["after „Zakończ” with no map run, the counts beside a program"].state
      .countsProgram,
    1,
  );
  assert.notEqual(states["an attack going on"].state.run.activeCombat, null);
  assert.equal(states["a death in combat"].state.run.death.cause, "combat");
  // D-190: the death spends the first of the three uses, one is spent after it.
  assert.deepEqual(states["a death in combat"].state.run.deathSettlement, {
    kind: "resurrectionUsed",
    usesSpent: 1,
  });
  assert.deepEqual(lost.run.deathSettlement, {
    kind: "progressLost",
    generation: 2,
  });
  assert.deepEqual(
    states["a death of a character with no practice"].state.run.deathSettlement,
    { kind: "noPractice" },
  );
  assert.deepEqual(
    states[
      "that completion, its renewal of the resurrection settled as it found it ready"
    ].state.run.completionSettlement,
    { kind: "resurrectionReady" },
  );
  assert.deepEqual(
    states[
      "that completion, its renewal of the resurrection settled as it found it used up"
    ].state.run.completionSettlement,
    { kind: "resurrectionRenewed" },
  );
  // A completion no clock reading has settled yet is a state the game's own functions make, and loads.
  assert.equal(done.run.completionSettlement, null);
  const started =
    states["a map run with its equipment and a bought rank"].state;
  assert.equal(started.run.character.backpack.berry, 3);
  assert.equal(started.team.chest.pieces.berry, 7);
  assert.equal(started.run.character.skills.eating.ranks.quickMeal, 1);
  assert.deepEqual(started.run.bringPlan, [
    BERRY_3,
    { item: "stick", count: 2 },
  ]);
  assert.notEqual(done.run.completion, null);
  assert.notEqual(done.run.deposited.length, 0);
  assert.notEqual(done.run.practice.eating ?? 0, 0);
  assert.equal(
    done.team.characters[0].skills.eating.practice,
    15 + done.run.practice.eating,
  );
  assert.equal(doing(states["a patrol going on"].state.run), "patrol");
  // Preconditions of the marked states: the marks follow the state at the run's start.
  assert.equal(started.run.solvedMapRun, false);
  assert.equal(done.run.solvedMapRun, false);
  assert.equal(
    states["a map run of a solved map, its mark set"].state.run
      .characterCompletedMap,
    true,
  );
  assert.deepEqual(done.team.characters[0].completedMaps, ["forest"]);
  assert.deepEqual(done.solvedMaps, ["forestEdge", "forest"]);
  assert.equal(
    states["a map run of a solved map, its mark set"].state.run.solvedMapRun,
    true,
  );
  assert.notEqual(doneMarked.run.completion, null);
  assert.equal(doneMarked.run.solvedMapRun, true);
  // D-189: a marked run brings its loot out to the chest as any run does, its bring list clipped to
  // what the character still carries; only its practice is not paid. So the same run of a map not
  // solved, `done`, is the expectation of what the marked run carries and deposits.
  assert.deepEqual(
    doneMarked.run.character.backpack,
    done.run.character.backpack,
  );
  assert.deepEqual(doneMarked.run.deposited, done.run.deposited);
  assert.equal(
    states["the restart after the completion that solved the map"].state.run
      .solvedMapRun,
    true,
  );
  for (const [name, { state, goesOn }] of Object.entries(states)) {
    const stamped = stampedAtTheSave(name, state);
    assert.deepEqual(
      loadSavedGame(savedGame(withSaveTime(state, SAVE_MS))),
      { ok: true, state: goesOn ? { ...stamped, paused: true } : stamped },
      name,
    );
  }
});

/**
 * Ala, the character of a new game whose Understanding holds everything, sent to Las with a trip plan
 * that takes `take` out of a chest holding `chest`, and `rules` as her program, her „Plecy” holding
 * `back`. The map run is made by the game's own `send`.
 */
function sentWith({ back, chest, take, rules }) {
  let state = createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state;
  state = {
    ...state,
    team: {
      ...state.team,
      chest: { pieces: chest },
      characters: state.team.characters.map((character) => ({
        ...character,
        gear: { ...character.gear, back },
      })),
    },
  };
  state = setProgram(state, {
    ...programFromRules(...rules),
    tripPlan: { take, bring: [] },
  }).state;
  return send(state, { mapId: "forest", characterId: 1 }, REAL_MS).state;
}

/** The state `state` saved at SAVE_MS and loaded back from the JSON the server keeps. */
const loadedAgain = (state) =>
  loadSavedGame(
    JSON.parse(JSON.stringify(savedGame(withSaveTime(state, SAVE_MS)))),
  );

// Catches the load measuring a map run's backpack by the carrying capacity alone, which refuses a save
// of a character who wears „nosidło ze skóry” and carries above 15 pieces, a state the game makes.
test("a map run whose character wears „nosidło ze skóry” with a backpack above 15 pieces loads back", () => {
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make, so the game never writes a saved game state that its own load discards"
  // decision: D-64 "The backpack's cap counts the places that all its items take together, and its height is the character's carrying capacity, raised by the item worn on „Plecy” where one is worn."
  const idle = { condition: ALWAYS, action: { kind: "wander" } };
  // The map run enters with 20 berries, the height of the backpack of the character wearing the item.
  const entered = sentWith({
    back: "hideCarrier",
    chest: { berry: 30 },
    take: [{ item: "berry", count: 30 }],
    rules: [idle],
  });
  assert.equal(entered.run.character.backpack.berry, 20);
  const loaded = loadedAgain(entered);
  assert.deepEqual(loaded, {
    ok: true,
    state: { ...stampedAtTheSave("entered", entered), paused: true },
  });

  // The character puts the item on inside the map run, where the game's own „Załóż” takes it from the
  // backpack, and then gathers berries above 15 pieces, every minute of it saved and loaded back.
  let state = sentWith({
    back: null,
    chest: { hideCarrier: 1, berry: 14 },
    take: [
      { item: "hideCarrier", count: 1 },
      { item: "berry", count: 14 },
    ],
    rules: [
      {
        condition: { kind: "emptyPlace", place: "back" },
        action: { kind: "equip", item: "hideCarrier" },
      },
      { condition: ALWAYS, action: { kind: "gather", resource: "berry" } },
      { condition: ALWAYS, action: { kind: "explore" } },
      { condition: ALWAYS, action: { kind: "wander" } },
    ],
  });
  let most = 0;
  for (let minute = 0; minute < 600 && state.run.death === null; minute += 1) {
    state = advanceMinutes(state, 1).state;
    if (state.run.death !== null || state.run.completion !== null) break;
    const pieces = Object.values(state.run.character.backpack).reduce(
      (sum, count) => sum + count,
      0,
    );
    most = Math.max(most, pieces);
    const again = loadedAgain(state);
    assert.equal(
      again.ok,
      true,
      `minute ${state.run.minute}: ${pieces} pieces`,
    );
  }
  assert.equal(state.run.character.gear.back, "hideCarrier");
  assert.ok(
    most > 15,
    `precondition: the backpack went above 15 pieces (${most})`,
  );
});

// Catches a trip count the game takes from the player that makes the load refuse the whole save.
test("the largest trip count the game accepts loads back, and one beyond the safe integers the game refuses", () => {
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make, so the game never writes a saved game state that its own load discards"
  const withCount = (count) =>
    editProgram(newGame(), 1, {
      ...emptyProgram(),
      tripPlan: { take: [{ item: "stick", count }], bring: [] },
    }).state;
  const largest = withCount(Number.MAX_SAFE_INTEGER);
  assert.deepEqual(
    loadSavedGame(
      JSON.parse(JSON.stringify(savedGame(withSaveTime(largest, SAVE_MS)))),
    ),
    { ok: true, state: { ...largest, saveTimeMs: SAVE_MS } },
  );
  for (const count of [2 ** 53, Number("99999999999999999999")])
    assert.throws(() => withCount(count), `${count}`);
});
