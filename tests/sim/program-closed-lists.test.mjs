// Invariant program-closed-lists: The simulation refuses a program holding a condition or an
// action of the character whose kind the data files of `src/browser/sim/data/` do not list.
//
// The simulation is driven through its public functions of the built game: `newGame`,
// `createCharacter`, `setProgram` and `send` of `game.js`, `startLoop` of `loop.js` and, for the
// load of a saved game state, `savedGame` and `loadSavedGame` of `saved-game.js`. The program the
// check reads after `setProgram` is the one it edits (`heldProgram` of `program-fixture.mjs`): the
// copy of the map run during a map run, outside a map run the program of the player's list the team
// goes with (D-164; the copy is the program the map run carries out). During an earning loop that is
// the program of the list as well, and the program the earning loop carries (`loops[1].program`) is
// read too. The new game of each game with a map run or an earning loop is one whose Understanding
// holds everything the built data modules list, as `newKnowingGame` of `understanding-fixture.mjs`
// gives it, so that the rules of the program stay what the check drives.
//
// Reading of the sentence:
// - the lists: the kinds of condition are the keys of `CONDITIONS` (`conditions.ts`), the kinds of
//   action of the character the keys of `ACTIONS` (`actions.ts`); they are written out below in
//   CONDITION_KINDS and ACTION_KINDS, transcribed from the data, and the check does not read the
//   data for its expected values (WAY-228). A tripwire reads the keys of both, as `npm run build`
//   compiles them, only to fail when they differ from what is written out here, in either
//   direction: a kind added to the data, or one taken out of it, is a foundation step for this
//   check;
// - a condition whose kind the data do not list: a condition whose `kind` is no key of CONDITIONS
//   (an action's kind included); an action likewise against ACTIONS; a missing `kind` or one that
//   is no string is no listed kind either;
// - `opposite` names the second direction of a condition, and „Zawsze” has none, so `always` with
//   `opposite` is no condition of the closed list and is refused as an unlisted kind is;
// - refuses: `setProgram`, the simulation's function that replaces the program, does not take the
//   program in -- it throws, or the state it returns holds the program the state had before,
//   unchanged (written out below as BASE); the program the state holds is the copy of the map run
//   during a map run, and outside a map run the program of the list the team goes with;
// - a kind listed there is accepted with its fields valid: a program of rules of every listed
//   kind, with valid fields -- the kinds that take an item, `tend`, `pressure`, `equip` and
//   `craft`, with the bandage, `strike`, with the stick, `repair` and `renew`, with the club, the
//   four enchantings, with the club and with the tunic, the
//   verbs with a target, `drop`, `lightItem`, `feedCampfire` and `feedFurnace` with the stick, `eat` with the
//   berry, `cookDish` with the berry soup and `cookPot` with the brew of moss, `dress` with the carcass of a wolf, `reforge` with the sword, `sense`, with a resource of the maps (moss), and `chip` and `split`, with the ore, which
//   the check lays on Las -- including fourteen condition kinds on groups, is taken in as offered
//   (the control that shows refusal is no blanket refusal);
// - a list of conditions with one connective (D-491) holds the conditions of the closed list in
//   its places, so an unlisted kind stands in a list at the top and in a bracket, of a rule and of
//   a group, and is refused as a bare one is; a program of such lists with listed kinds is taken in
//   as offered;
// - the load of a saved game state refuses a program as `setProgram` does: a saved document whose
//   program, at the one place it stands, holds a kind the data do not list is not loaded
//   (`loadSavedGame` gives no game state), where the document with the valid program there is
//   loaded and holds the program as offered. The places are the player's list of programs, the
//   copy of a map run, the base of that copy and the program an earning loop carries.
//
// Every offer of `setProgram` is made three times: outside a map run, during a map run of Las
// (`forest`) of a character created in a new game, of the archetype `elementalMage`, sent at the
// real time T, and during an earning loop of that character on Skraj lasu (`forestEdge`), put into
// the earning loop at T; there `setProgram` refuses as it does elsewhere, and the program the
// earning loop carries does not become the offered one. The unlisted kind stands in rule 1 of
// three, between two valid rules, and on a group between valid groups, once bare and once with the
// fields a listed kind takes (`resource`, `value`, `item`), so that a reader that guesses a kind
// from its fields is caught. Every program offered to `setProgram` is also written into a saved
// document at each of the four places, the document being that of the game just described stamped
// with a save time and made the JSON text it becomes; where the place is the copy, the counts of
// its rules are made to match the program written there, so that the load refuses on the kind and
// on nothing else.
//
// Controls, so the check can fail: the comparison flags a made-up result in which a program with an
// unlisted kind was taken in, and a made-up result in which the valid program was refused, and the
// same for a made-up load; the tripwire fails on made-up data holding a kind not written out, and
// on data lacking one.
//
// Does NOT cover: whether the simulation acts on the program it takes in (program-rule-pick);
// fields of a listed kind beyond those named above; which items a kind that takes an item accepts
// (the tests of the targets).
import assert from "node:assert/strict";
import { test } from "node:test";
import { isDeepStrictEqual } from "node:util";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { CONDITIONS } from "../../dist/browser/sim/data/conditions.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import * as game from "../../dist/browser/sim/game.js";
import { startLoop } from "../../dist/browser/sim/loop.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import {
  heldProgram,
  programRules,
  programWithRules,
} from "./program-fixture.mjs";
import {
  completedByAll,
  newKnowingGame,
  withEdgeSolved,
} from "./understanding-fixture.mjs";

// The map sent to, as the data files name it (D-18), and the character sent: the first one a
// new game creates, which takes the id 1.
const SENT = { mapId: "forest", characterId: 1 };
// The map the earning loop of that character is put on: the one map the new game of the driver has
// solved.
const LOOPED = { mapId: "forestEdge", characterId: 1 };
const T = 1760000000000;
// „Odłup” and „Rozłup” take a resource of the map that the data mark for extraction, and Las, the
// map sent to, holds none, so Las gets ore for the whole of this file, which runs in a process of
// its own.
MAPS[SENT.mapId] = {
  ...MAPS[SENT.mapId],
  resources: [
    ...MAPS[SENT.mapId].resources,
    { id: "ore", density: 0.4, stock: 6, renewMinutes: 60 },
  ],
};
// Where an offer of `setProgram` is made, and where a program is written into a saved document.
const WHERES = {
  outside: "outside a map run",
  run: "during a map run",
  loop: "during an earning loop",
};
const PLACES = {
  list: "the player's list",
  copy: "the copy of a map run",
  base: "the base of the copy of a map run",
  loop: "an earning loop",
};

// The kinds the data files list today: the keys of CONDITIONS (conditions.ts) and of ACTIONS
// (actions.ts).
const CONDITION_KINDS = [
  "always",
  "hereBelow",
  "temperatureBelow",
  "satietyBelow",
  "fedSatietyBelow",
  "natureEnergyBelow",
  "staminaBelow",
  "itemBelow",
  "backpackRoomBelow",
  "campfireLeftBelow",
  "awayFromCampfire",
  "healthBelow",
  "opponentHealthBelow",
  "opponentPrepares",
  "emptyPlace",
  "dishBelow",
  "attackPossibleWithin",
  "furnaceLeftBelow",
  "awayFromFurnace",
  "campDistanceBelow",
  "farthestBelow",
  "inLand",
];
const ACTION_KINDS = [
  "explore",
  "wander",
  "walkTo",
  "walkToCampfire",
  "gather",
  "patrol",
  "drop",
  "craftCampfire",
  "lightCampfire",
  "flintCampfire",
  "lanternCampfire",
  "lightItem",
  "flintItem",
  "feedCampfire",
  "eat",
  "feed",
  "cookDish",
  "cookPot",
  "dress",
  "tend",
  "strike",
  "kick",
  "dodge",
  "pressure",
  "equip",
  "craft",
  "repair",
  "sharpen",
  "patch",
  "wrap",
  "spark",
  "gust",
  "gale",
  "ember",
  "frost",
  "sense",
  "renew",
  "dismantleCampfire",
  "throwWeapon",
  "summon",
  "greatRenewal",
  "enchantFlame",
  "enchantEmber",
  "enchantFrost",
  "enchantWarmth",
  "chip",
  "split",
  "walkToFurnace",
  "walkToWanderers",
  "walkToCamp",
  "lightFurnace",
  "feedFurnace",
  "rekindleFurnace",
  "reforge",
];

const ALWAYS = { kind: "always" };
const OPPOSITE_ALWAYS = { kind: "always", opposite: true };

function rule(condition, action) {
  return { condition, action };
}

// The program in force before each offer.
const BASE = programWithRules([rule(ALWAYS, { kind: "wander" })]);

// A program holding every listed kind, each with valid fields.
const VALID = programWithRules([
  rule(ALWAYS, { kind: "explore" }),
  rule({ kind: "hereBelow", resource: "stick", value: 3 }, { kind: "wander" }),
  rule(ALWAYS, { kind: "walkTo", resource: "berry" }),
  rule({ kind: "temperatureBelow", value: 36.5 }, { kind: "wander" }),
  rule({ kind: "satietyBelow", value: 50 }, { kind: "wander" }),
  rule({ kind: "natureEnergyBelow", value: 30 }, { kind: "wander" }),
  rule({ kind: "staminaBelow", value: 50 }, { kind: "wander" }),
  rule({ kind: "itemBelow", item: "berry", value: 8 }, { kind: "wander" }),
  rule(
    { kind: "itemBelow", item: "berry", value: 3, opposite: true },
    { kind: "wander" },
  ),
  rule({ kind: "backpackRoomBelow", value: 1 }, { kind: "wander" }),
  rule({ kind: "campfireLeftBelow", value: 20 }, { kind: "wander" }),
  rule({ kind: "awayFromCampfire" }, { kind: "wander" }),
  rule({ kind: "furnaceLeftBelow", value: 20 }, { kind: "wander" }),
  rule({ kind: "awayFromFurnace" }, { kind: "wander" }),
  rule(
    { kind: "campDistanceBelow", value: 10 },
    { kind: "wander", away: true },
  ),
  rule({ kind: "farthestBelow", value: 12 }, { kind: "wander" }),
  rule({ kind: "inLand", land: "forest" }, { kind: "wander" }),
  rule(ALWAYS, { kind: "gather", resource: "moss" }),
  rule(ALWAYS, { kind: "patrol", resource: "berry" }),
  rule(ALWAYS, { kind: "chip", resource: "ore" }),
  rule(ALWAYS, { kind: "split", resource: "ore" }),
  rule(ALWAYS, { kind: "drop", item: "stick" }),
  rule(ALWAYS, { kind: "walkToCampfire" }),
  rule(ALWAYS, { kind: "craftCampfire" }),
  rule(ALWAYS, { kind: "lightCampfire" }),
  rule(ALWAYS, { kind: "flintCampfire" }),
  rule(ALWAYS, { kind: "lanternCampfire" }),
  rule(ALWAYS, { kind: "lightItem", item: "stick" }),
  rule(ALWAYS, { kind: "flintItem", item: "stick" }),
  rule(ALWAYS, { kind: "feedCampfire", item: "stick" }),
  rule(ALWAYS, { kind: "eat", item: "berry" }),
  rule(ALWAYS, { kind: "cookDish", item: "berrySoup" }),
  rule(ALWAYS, { kind: "cookPot", item: "mossBrew" }),
  rule(ALWAYS, { kind: "dress", item: "wolfCarcass" }),
  rule(ALWAYS, { kind: "tend", item: "bandage" }),
  rule({ kind: "healthBelow", value: 50 }, { kind: "strike", item: "stick" }),
  rule({ kind: "opponentHealthBelow", value: 10 }, { kind: "kick" }),
  rule(ALWAYS, { kind: "dodge" }),
  rule(
    { kind: "healthBelow", value: 50 },
    { kind: "pressure", item: "bandage" },
  ),
  rule(ALWAYS, { kind: "equip", item: "bandage" }),
  rule(ALWAYS, { kind: "craft", item: "bandage" }),
  rule(ALWAYS, { kind: "repair", item: "club" }),
  rule(ALWAYS, { kind: "sharpen", item: "stoneHatchet" }),
  rule(ALWAYS, { kind: "patch", item: "fiberCap" }),
  rule(ALWAYS, { kind: "wrap" }),
  rule(ALWAYS, { kind: "spark" }),
  rule(ALWAYS, { kind: "gust" }),
  rule(ALWAYS, { kind: "gale" }),
  rule(ALWAYS, { kind: "ember" }),
  rule(ALWAYS, { kind: "frost" }),
  rule(ALWAYS, { kind: "sense", resource: "moss" }),
  rule(ALWAYS, { kind: "renew", item: "club" }),
  rule(ALWAYS, { kind: "enchantFlame", item: "club" }),
  rule(ALWAYS, { kind: "enchantEmber", item: "club" }),
  rule(ALWAYS, { kind: "enchantFrost", item: "club" }),
  rule(ALWAYS, { kind: "enchantWarmth", item: "fiberTunic" }),
  rule(ALWAYS, { kind: "walkToFurnace" }),
  rule(ALWAYS, { kind: "lightFurnace" }),
  rule(ALWAYS, { kind: "feedFurnace", item: "stick" }),
  rule(ALWAYS, { kind: "rekindleFurnace" }),
  rule(ALWAYS, { kind: "reforge", item: "sword" }),
]);

// Kinds no data file lists: made-up kinds, letter-case variants, names every JavaScript object
// answers to, the other list's kinds, the empty string, and kinds that are no string. The former
// strike, `strikeWithStick`, is one.
const MISSING = Symbol("a kind that is not there");
const UNLISTED_CONDITION_KINDS = [
  "never",
  "hereAbove",
  "hereAtLeast",
  "stockBelow",
  "Always",
  "ALWAYS",
  "herebelow",
  "",
  "toString",
  "constructor",
  "__proto__",
  "hasOwnProperty",
  "explore",
  "wander",
  "walkTo",
  "gather",
  MISSING,
  null,
  0,
  ["always"],
];
const UNLISTED_ACTION_KINDS = [
  "collect",
  "gatherAll",
  "Gather",
  "rest",
  "walkToTile",
  "goTo",
  "Explore",
  "WANDER",
  "walkto",
  "light",
  "feed",
  "Eat",
  "lightcampfire",
  "walkToFire",
  "strikeWithStick",
  "",
  "toString",
  "constructor",
  "__proto__",
  "valueOf",
  "always",
  "hereBelow",
  MISSING,
  null,
  1,
  ["explore"],
];
// Fields a listed kind takes, given to an unlisted one in the second offer of each kind.
const PLAUSIBLE_FIELDS = { resource: "stick", value: 3, item: "bandage" };

/**
 * A list of conditions with one connective (D-491): `all` is „wszystkie”, `any` is
 * „którykolwiek”, and each part is a condition or a list again.
 */
function joined(connective, parts) {
  return { connective, parts };
}

/**
 * [shape, condition] holding `condition` as a part of a list at the top, and as a part of a
 * bracket, a list inside a list.
 */
function joinedShapes(condition) {
  return [
    ["in a list", joined("all", [ALWAYS, condition])],
    [
      "in a bracket",
      joined("all", [ALWAYS, joined("any", [ALWAYS, condition])]),
    ],
  ];
}

// Rules and groups whose conditions are lists of listed kinds, at the top and in a bracket, each
// with the valid fields of its kinds.
const JOINED = programWithRules([
  rule(
    joined("all", [ALWAYS, { kind: "hereBelow", resource: "stick", value: 3 }]),
    { kind: "wander" },
  ),
  rule(
    joined("all", [
      { kind: "itemBelow", item: "berry", value: 8 },
      joined("any", [ALWAYS, { kind: "awayFromCampfire" }]),
    ]),
    { kind: "explore" },
  ),
]);

function withKind(kind, fields) {
  const value = { ...fields };
  if (kind !== MISSING) value.kind = kind;
  return value;
}

function describeKind(kind) {
  return kind === MISSING ? "(missing)" : JSON.stringify(kind);
}

/** [label, program] of the programs holding one unlisted kind each. */
function offers() {
  const found = [];
  const valid = programRules(VALID);
  for (const kind of UNLISTED_CONDITION_KINDS) {
    for (const fields of [{}, PLAUSIBLE_FIELDS]) {
      const bad = rule(withKind(kind, fields), { kind: "explore" });
      found.push([
        `condition kind ${describeKind(kind)} with fields ${JSON.stringify(fields)}`,
        programWithRules([valid[0], bad, valid[2]]),
      ]);
      for (const [shape, condition] of joinedShapes(withKind(kind, fields))) {
        const listed = rule(condition, { kind: "explore" });
        found.push([
          `condition kind ${describeKind(kind)} with fields ${JSON.stringify(fields)} ${shape}`,
          programWithRules([valid[0], listed, valid[2]]),
        ]);
      }
    }
  }
  for (const [shape, condition] of [
    ["bare", OPPOSITE_ALWAYS],
    ...joinedShapes(OPPOSITE_ALWAYS),
  ]) {
    found.push([
      `„Zawsze” with a direction ${shape}`,
      programWithRules([
        valid[0],
        rule(condition, { kind: "explore" }),
        valid[2],
      ]),
    ]);
  }
  for (const kind of UNLISTED_ACTION_KINDS) {
    for (const fields of [{}, PLAUSIBLE_FIELDS]) {
      const bad = rule(ALWAYS, withKind(kind, fields));
      found.push([
        `action kind ${describeKind(kind)} with fields ${JSON.stringify(fields)}`,
        programWithRules([valid[0], bad, valid[2]]),
      ]);
    }
  }
  return found;
}

/**
 * A program of fourteen groups, each under a condition of one listed kind; the same program with a
 * list of listed kinds under its fourth group, at the top and in a bracket; and the programs that
 * hold an unlisted kind in the condition of its fourth group instead, bare, in a list and in a
 * bracket.
 */
function groupPrograms() {
  const conditions = [
    ALWAYS,
    { kind: "hereBelow", resource: "stick", value: 3 },
    { kind: "temperatureBelow", value: 36.5 },
    { kind: "satietyBelow", value: 50 },
    { kind: "itemBelow", item: "berry", value: 8 },
    { kind: "itemBelow", item: "berry", value: 3, opposite: true },
    { kind: "campfireLeftBelow", value: 20 },
    { kind: "awayFromCampfire" },
    { kind: "healthBelow", value: 50 },
    { kind: "opponentHealthBelow", value: 10 },
    { kind: "natureEnergyBelow", value: 30 },
    { kind: "staminaBelow", value: 50 },
    { kind: "backpackRoomBelow", value: 1 },
    { kind: "furnaceLeftBelow", value: 20 },
    { kind: "awayFromFurnace" },
  ];
  const valid = {
    tripPlan: { take: [], bring: [] },
    nextGroupId: 16,
    nextRuleId: 1,
    groups: conditions.map((condition, index) => ({
      id: index + 1,
      name: "Group",
      condition,
      rules: [],
    })),
  };
  const joinedValid = structuredClone(valid);
  joinedValid.groups[3].condition = joined("all", [
    ALWAYS,
    joined("any", [
      { kind: "satietyBelow", value: 50 },
      { kind: "awayFromCampfire" },
    ]),
  ]);
  const invalid = [];
  for (const kind of UNLISTED_CONDITION_KINDS) {
    for (const fields of [{}, PLAUSIBLE_FIELDS]) {
      const shaped = [
        withKind(kind, fields),
        ...joinedShapes(withKind(kind, fields)).map(
          ([, condition]) => condition,
        ),
      ];
      for (const condition of shaped) {
        const candidate = structuredClone(valid);
        candidate.groups[3].condition = condition;
        invalid.push(candidate);
      }
    }
  }
  for (const condition of [
    OPPOSITE_ALWAYS,
    ...joinedShapes(OPPOSITE_ALWAYS).map(([, shaped]) => shaped),
  ]) {
    const candidate = structuredClone(valid);
    candidate.groups[3].condition = condition;
    invalid.push(candidate);
  }
  return [valid, joinedValid, invalid];
}

/** The game of an offer: the program BASE on the list, one character, and the map run or the
 * earning loop of that character where the offer is made during one. */
function gameOf(where) {
  let state = game.setProgram(
    where === "outside" ? game.newGame() : withEdgeSolved(newKnowingGame()),
    structuredClone(BASE),
  ).state;
  state = game.createCharacter(state, "Ala").state;
  if (where === "run") state = game.send(state, SENT, T).state;
  if (where === "loop") {
    state = startLoop(completedByAll(state), LOOPED, T).state;
  }
  return state;
}

/** [where, result] of `program` offered to `setProgram` at each of WHERES. */
function offered(program) {
  return Object.keys(WHERES).map((where) => {
    const state = gameOf(where);
    try {
      const after = game.setProgram(state, structuredClone(program)).state;
      return [
        where,
        {
          threw: false,
          program: structuredClone(heldProgram(after)),
          loopProgram:
            where === "loop"
              ? structuredClone(after.loops[LOOPED.characterId].program)
              : null,
        },
      ];
    } catch (error) {
      return [where, { threw: true, error: String(error?.message ?? error) }];
    }
  });
}

// The saved document of the game of each place, as the JSON text it becomes.
function documentOf(where) {
  return JSON.parse(
    JSON.stringify(savedGame(game.withSaveTime(gameOf(where), T))),
  );
}

function documents() {
  return {
    list: documentOf("outside"),
    copy: documentOf("run"),
    base: documentOf("run"),
    loop: documentOf("loop"),
  };
}

function ruleCounts(program) {
  return Object.fromEntries(
    program.groups.flatMap((group) => group.rules.map((each) => [each.id, 0])),
  );
}

function writeProgram(document, place, program) {
  const held = document.game;
  if (place === "list") held.programs[0].program = program;
  if (place === "copy") {
    held.run.copy.program = program;
    held.ruleCounts = ruleCounts(program);
  }
  if (place === "base") held.run.copy.base = program;
  if (place === "loop") held.loops[LOOPED.characterId].program = program;
}

function programAt(state, place) {
  return {
    list: () => state.programs[0].program,
    copy: () => state.run.copy.program,
    base: () => state.run.copy.base,
    loop: () => state.loops[LOOPED.characterId].program,
  }[place]();
}

/** [place, result of the load] of `program` written into a saved document at each of PLACES. */
function loaded(program, saved) {
  return Object.keys(PLACES).map((place) => {
    const document = structuredClone(saved[place]);
    writeProgram(document, place, structuredClone(program));
    const result = loadSavedGame(document);
    return [
      place,
      result.ok
        ? { ok: true, program: structuredClone(programAt(result.state, place)) }
        : { ok: false, reason: result.reason },
    ];
  });
}

/**
 * Whether `setProgram` took the offered program in: it did not throw, and the program it holds is
 * no longer BASE, nor is the program an earning loop carries.
 */
function takenIn(result) {
  const carried = result.loopProgram ?? null;
  return (
    !result.threw &&
    (!isDeepStrictEqual(result.program, BASE) ||
      (carried !== null && !isDeepStrictEqual(carried, BASE)))
  );
}

function refusalFindings(label, pairs) {
  return pairs
    .filter(([, result]) => takenIn(result))
    .map(
      ([where, result]) =>
        `${label} (${WHERES[where]}): taken in as ${JSON.stringify(result.program)}`,
    );
}

function acceptanceFindings(pairs, expected) {
  return pairs
    .filter(
      ([, result]) =>
        result.threw || !isDeepStrictEqual(result.program, expected),
    )
    .map(
      ([where, result]) =>
        `the valid program was not taken in as offered (${WHERES[where]}): ${JSON.stringify(result)}`,
    );
}

function loadRefusalFindings(label, pairs) {
  return pairs
    .filter(([, result]) => result.ok)
    .map(
      ([place, result]) =>
        `${label} written into a saved document at ${PLACES[place]}: loaded as ${JSON.stringify(result.program)}`,
    );
}

function loadAcceptanceFindings(pairs, expected) {
  return pairs
    .filter(
      ([, result]) =>
        !result.ok || !isDeepStrictEqual(result.program, expected),
    )
    .map(
      ([place, result]) =>
        `the valid program written into a saved document at ${PLACES[place]} was not loaded as offered: ${JSON.stringify(result)}`,
    );
}

function tripwire(conditionKinds, actionKinds) {
  const found = [];
  if (
    !isDeepStrictEqual([...conditionKinds].sort(), [...CONDITION_KINDS].sort())
  ) {
    found.push(
      `the data lists the condition kinds ${[...conditionKinds].sort()}, the check writes out ${[...CONDITION_KINDS].sort()}: update CONDITION_KINDS through a foundation step`,
    );
  }
  if (!isDeepStrictEqual([...actionKinds].sort(), [...ACTION_KINDS].sort())) {
    found.push(
      `the data lists the action kinds ${[...actionKinds].sort()}, the check writes out ${[...ACTION_KINDS].sort()}: update ACTION_KINDS through a foundation step`,
    );
  }
  return found;
}

test("a program of groups under listed condition kinds is taken in as offered, and one with an unlisted kind in a group's condition is refused", () => {
  // invariant: program-closed-lists
  const [valid, joinedValid, invalid] = groupPrograms();
  assert.deepEqual(acceptanceFindings(offered(valid), valid), []);
  assert.deepEqual(acceptanceFindings(offered(joinedValid), joinedValid), []);
  const found = [];
  for (const program of invalid) {
    found.push(
      ...refusalFindings("unlisted group condition", offered(program)),
    );
  }
  assert.deepEqual(found, []);
});

test("a program with an unlisted kind of condition or action is refused, and the data list the kinds written out here", () => {
  // invariant: program-closed-lists
  assert.deepEqual(tripwire(Object.keys(CONDITIONS), Object.keys(ACTIONS)), []);
  assert.deepEqual(acceptanceFindings(offered(VALID), VALID), []);
  assert.deepEqual(acceptanceFindings(offered(JOINED), JOINED), []);
  const found = [];
  for (const [label, program] of offers()) {
    found.push(...refusalFindings(label, offered(program)));
  }
  assert.deepEqual(found, []);
});

test("a listed action with a target the verb does not take is refused, the four new verbs included", () => {
  // invariant: program-closed-lists
  const wrongTargets = [
    rule(ALWAYS, { kind: "sharpen", item: "stick" }),
    rule(ALWAYS, { kind: "patch", item: "stoneHatchet" }),
    rule(ALWAYS, { kind: "flintItem", item: "club" }),
  ];
  const found = [];
  for (const wrong of wrongTargets) {
    const program = programWithRules([wrong]);
    found.push(
      ...refusalFindings(
        `target not taken by the verb ${JSON.stringify(wrong.action)}`,
        offered(program),
      ),
    );
  }
  assert.deepEqual(found, []);
});

test("a saved game state holding a program with an unlisted kind is not loaded", () => {
  // invariant: program-closed-lists
  const saved = documents();
  const [validGroups, joinedValidGroups, invalidGroups] = groupPrograms();
  for (const valid of [VALID, JOINED, validGroups, joinedValidGroups]) {
    assert.deepEqual(loadAcceptanceFindings(loaded(valid, saved), valid), []);
  }
  const found = [];
  for (const [label, program] of offers()) {
    found.push(...loadRefusalFindings(label, loaded(program, saved)));
  }
  for (const program of invalidGroups) {
    found.push(
      ...loadRefusalFindings(
        "unlisted group condition",
        loaded(program, saved),
      ),
    );
  }
  assert.deepEqual(found, []);
});

test("the comparisons and the tripwire flag a program taken in, a valid one refused, a program loaded and a kind added to or taken out of the data", () => {
  // invariant: program-closed-lists
  const bad = programWithRules([rule({ kind: "never" }, { kind: "explore" })]);
  assert.ok(
    refusalFindings("made up", [["run", { threw: false, program: bad }]])
      .length > 0,
    "an unlisted kind taken in goes unseen",
  );
  assert.ok(
    refusalFindings("made up", [
      [
        "loop",
        {
          threw: false,
          program: structuredClone(BASE),
          loopProgram: bad,
        },
      ],
    ]).length > 0,
    "an unlisted kind taken into the program of an earning loop goes unseen",
  );
  assert.deepEqual(
    refusalFindings("made up", [
      ["run", { threw: true, error: "x" }],
      ["outside", { threw: false, program: structuredClone(BASE) }],
      [
        "loop",
        {
          threw: false,
          program: structuredClone(BASE),
          loopProgram: structuredClone(BASE),
        },
      ],
    ]),
    [],
  );
  assert.ok(
    acceptanceFindings([["outside", { threw: true, error: "x" }]], VALID)
      .length > 0,
    "a refused valid program goes unseen",
  );
  assert.ok(
    acceptanceFindings([["loop", { threw: false, program: BASE }]], VALID)
      .length > 0,
    "a valid program left out goes unseen",
  );
  assert.ok(
    loadRefusalFindings("made up", [["loop", { ok: true, program: bad }]])
      .length > 0,
    "an unlisted kind loaded goes unseen",
  );
  assert.deepEqual(
    loadRefusalFindings("made up", [["list", { ok: false, reason: "shape" }]]),
    [],
  );
  assert.ok(
    loadAcceptanceFindings([["copy", { ok: false, reason: "shape" }]], VALID)
      .length > 0,
    "a refused load of the valid program goes unseen",
  );
  assert.ok(
    loadAcceptanceFindings([["base", { ok: true, program: BASE }]], VALID)
      .length > 0,
    "a valid program changed by the load goes unseen",
  );
  assert.deepEqual(
    loadAcceptanceFindings([["list", { ok: true, program: VALID }]], VALID),
    [],
  );
  assert.ok(
    tripwire([...CONDITION_KINDS, "hereAbove"], ACTION_KINDS).length > 0,
    "a condition kind added to the data goes unseen",
  );
  assert.ok(
    tripwire(
      CONDITION_KINDS,
      ACTION_KINDS.filter((kind) => kind !== "wander"),
    ).length > 0,
    "an action kind taken out of the data goes unseen",
  );
  assert.deepEqual(tripwire(CONDITION_KINDS, ACTION_KINDS), []);
});
