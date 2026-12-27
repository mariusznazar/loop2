// The test of the fields (D-206): every field of the current saved document is either carried by the
// reader or listed here as skipped, so a field added to the shape with neither fails with its name.
// A field is a path of keys, the elements of a list and the entries of a table each written `*`.
// The fields of the documents of versions 26 to 34 are checked the same way, under their versions.
import assert from "node:assert/strict";
import { test } from "node:test";
import { isDeepStrictEqual } from "node:util";
import { carriedSave } from "../../dist/browser/sim/carried-save.js";
import { loadSavedGame } from "../../dist/browser/sim/saved-game.js";
import { DOCUMENT_OF_30 } from "./carried-document-30.mjs";
import { DOCUMENT_OF_31 } from "./carried-document-31.mjs";
import { DOCUMENT_OF_32 } from "./carried-document-32.mjs";
import { DOCUMENT_OF_33 } from "./carried-document-33.mjs";
import { DOCUMENT_OF_34 } from "./carried-document-34.mjs";
import {
  DOCUMENT_OF_26,
  DOCUMENT_OF_27,
  DOCUMENT_OF_28,
  DOCUMENT_OF_29,
} from "./carried-documents.mjs";
import { DOCUMENTS } from "./saved-game-documents.mjs";
import { editedAt, placesIn } from "./saved-game-fixture.mjs";

/** The real moment of the carrying, after the save of every document here. */
const NOW = 1_760_000_100_000;

/** The objects whose keys are identifiers, numbers of characters or slots: each entry is one `*`. */
const TABLES =
  /^game\.(mapPrograms|campPrograms|pickedPrograms|lastUsedPrograms|ruleCounts|stoppedLoops(\.\*)?|loops|team\.chest\.pieces|awayReport\.\*\.chest)$|\.(skills|ranks|gear|gearPieces|backpack|practice|stock|ruleStarts|minutesByAction|wear|madeHereCounts)$/;

/** The name of the field that the place `path` of `document` stands for. */
function fieldOf(document, path) {
  let name = "";
  let holder = document;
  for (const key of path) {
    const inside = Array.isArray(holder) || TABLES.test(name) ? "*" : key;
    name = name === "" ? inside : `${name}.${inside}`;
    holder = holder[key];
  }
  return name;
}

const isEmpty = (value) =>
  value === null ||
  value === "" ||
  (typeof value === "object" && Object.keys(value).length === 0);

/**
 * What taking out each place of each document does, by the field it stands for: whether some place
 * of it changes the outcome of the carrying, and whether some place holds a value that is not empty.
 */
function observed(documents) {
  const fields = new Map();
  for (const document of documents) {
    const whole = carriedSave(structuredClone(document), NOW);
    for (const path of placesIn(document)) {
      let value;
      const without = editedAt(document, path, (holder, key) => {
        value = holder[key];
        if (Array.isArray(holder)) holder.splice(Number(key), 1);
        else delete holder[key];
      });
      const changes = !isDeepStrictEqual(carriedSave(without, NOW), whole);
      const name = fieldOf(document, path);
      const field = fields.get(name) ?? { changes: false, filled: false };
      field.changes ||= changes;
      field.filled ||= !isEmpty(value);
      fields.set(name, field);
    }
  }
  return fields;
}

/** The rows of fields skipped for one reason, one field each. */
const skip = (reason, ...names) => names.map((name) => ({ name, reason }));
/** The same, for a field that the manual map run and the run of a loop both have. */
const inBothRuns = (reason, ...names) =>
  skip(
    reason,
    ...names.flatMap((name) => [
      `game.run.${name}`,
      `game.loops.*.run.${name}`,
    ]),
  );
/** A row that stands for a field and everything under it. */
const branches = (reason, ...names) =>
  names.map((name) => ({ name, reason, branch: true }));

/** The branches a row may stand for whole, of which the reader opens nothing. */
const BRANCH_ALLOWED =
  /^game\.(awayReport|stoppedLoops|ruleCounts|ruleFaults|(loops\.\*\.)?run\.(tiles|figure|campfires|burningItems|current|activeCombat|lastCombat|minutesByAction))$/;

const RUN_LOST = "the map run ends, and nothing of its course goes on";
const BY_TEAM = "the team holds it for the character, and is what is carried";
const LOOP_PROGRAM =
  "a loop goes on a program the player cannot edit, which the list carries";
const SETTLED = "only whether the end and its settlement are held is read";
const NEW_GAME = "the new game made at the moment of carrying has its own";

const SKIPPED = [
  ...branches("the report on absence is not carried", "game.awayReport"),
  ...branches("the stopped loops are not carried", "game.stoppedLoops"),
  ...branches("the counts of rules start anew", "game.ruleCounts"),
  ...branches("the faults of rules start anew", "game.ruleFaults"),
  ...branches("the counts of the run start anew", "game.run.minutesByAction"),
  ...branches(
    "the map of a run is not carried",
    "game.run.tiles",
    "game.run.figure",
    "game.run.campfires",
    "game.run.burningItems",
    "game.loops.*.run.tiles",
    "game.loops.*.run.figure",
    "game.loops.*.run.campfires",
    "game.loops.*.run.burningItems",
  ),
  ...branches(
    "the running activity ends with the run",
    "game.run.current",
    "game.loops.*.run.current",
  ),
  ...branches(
    "the encounter ends with the run, the turns of its effects (`creatureEffects`) and the power of a blow (`power`) with it",
    "game.run.activeCombat",
    "game.run.lastCombat",
    "game.loops.*.run.activeCombat",
    "game.loops.*.run.lastCombat",
  ),
  ...skip(
    "a program starts at content revision 0 (D-442)",
    "game.programs.*.contentRevision",
  ),
  ...skip("the counts it names start anew", "game.countsProgram"),
  ...skip(
    NEW_GAME,
    "game.lastSeed",
    "game.paused",
    "game.realMsCarry",
    "game.saveTimeMs",
    "game.madeAtMs",
  ),
  ...skip(
    "what a map run has discovered is not carried",
    "game.discovery",
    ...[
      "trees",
      "actions",
      "conditions",
      "items",
      "creatures",
      "archetypes",
    ].flatMap((list) => [`game.discovery.${list}`, `game.discovery.${list}.*`]),
  ),
  ...inBothRuns(
    RUN_LOST,
    "mapId",
    "seed",
    "minute",
    "body",
    "body.temperature",
    "body.satiety",
    "body.health",
    "natureEnergy",
    "hasNatureEnergy",
    "attackRandom",
    "attackCooldownStart",
    "wanderRandom",
    "gatherRandom",
    "pieceRandom",
    "flintRandom",
    "extractionRandom",
    "streak",
    "defeatedAttacks",
    "wrap",
    "wrap.kind",
    "warmMeal",
    "warmMeal.minutesLeft",
    "character.at",
    "character.at.q",
    "character.at.r",
  ),
  ...skip(
    RUN_LOST,
    "game.run.wrap.minutesLeft",
    "game.loops.*.run.wrap.blowsLeft",
    "game.run.longestStreak",
    "game.run.pausedForTutorial",
    "game.run.characterCompletedMap",
  ),
  ...skip(
    "a manual map run's practice is lost",
    "game.run.practice",
    "game.run.practice.*",
  ),
  ...skip(
    "the backpack goes to the chest whatever the run planned or entered with",
    ...["bringPlan", "enteredWith"].flatMap((list) =>
      ["", ".*", ".*.item", ".*.count"].map(
        (part) => `game.run.${list}${part}`,
      ),
    ),
    "game.run.deposited",
    "game.run.deposited.*",
    "game.run.deposited.*.item",
    "game.run.deposited.*.count",
  ),
  ...inBothRuns(
    "the mark and the number of made pieces end with the map run",
    "character.backpackPieces.*.madeHere",
    "character.gearPieces.*.madeHere",
    "madeHereCounts",
    "madeHereCounts.*",
  ),
  ...inBothRuns(
    BY_TEAM,
    "character.skills",
    "character.skills.*",
    "character.skills.*.practice",
    "character.skills.*.ranks",
    "character.skills.*.ranks.*",
    "character.traits",
    "character.traits.carryingCapacity",
  ),
  ...skip(
    "the key of the loop names its character",
    "game.loops.*.run.character.id",
  ),
  ...skip(
    SETTLED,
    "game.run.death.minute",
    "game.run.death.cause",
    "game.run.deathSettlement.kind",
    "game.run.deathSettlement.usesSpent",
    "game.run.completion.minute",
    "game.run.completionSettlement.kind",
    "game.loops.*.run.completion",
  ),
  ...skip(
    "a loop's own counts end with the loop",
    "game.loops.*.runNumber",
    "game.loops.*.completed",
    "game.loops.*.inARow",
    "game.loops.*.loopRecord",
  ),
  ...skip(
    LOOP_PROGRAM,
    ...[
      "",
      ".nextGroupId",
      ".nextRuleId",
      ".groups",
      ".groups.*",
      ".groups.*.id",
      ".groups.*.name",
      ".groups.*.condition",
      ".groups.*.condition.kind",
      ".groups.*.condition.value",
      ".groups.*.condition.connective",
      ".groups.*.condition.parts",
      ".groups.*.condition.parts.*",
      ".groups.*.condition.parts.*.kind",
      ".groups.*.condition.parts.*.value",
      ".groups.*.condition.parts.*.connective",
      ".groups.*.condition.parts.*.parts",
      ".groups.*.condition.parts.*.parts.*",
      ".groups.*.condition.parts.*.parts.*.kind",
      ".groups.*.condition.parts.*.parts.*.item",
      ".groups.*.condition.parts.*.parts.*.value",
      ".groups.*.condition.parts.*.parts.*.opposite",
      ".groups.*.rules",
      ".groups.*.rules.*",
      ".groups.*.rules.*.id",
      ".groups.*.rules.*.condition",
      ".groups.*.rules.*.condition.kind",
      ".groups.*.rules.*.condition.item",
      ".groups.*.rules.*.condition.resource",
      ".groups.*.rules.*.condition.value",
      ".groups.*.rules.*.condition.gone",
      ".groups.*.rules.*.condition.connective",
      ".groups.*.rules.*.condition.parts",
      ".groups.*.rules.*.condition.parts.*",
      ".groups.*.rules.*.condition.parts.*.kind",
      ".groups.*.rules.*.condition.parts.*.item",
      ".groups.*.rules.*.condition.parts.*.resource",
      ".groups.*.rules.*.condition.parts.*.value",
      ".groups.*.rules.*.condition.parts.*.opposite",
      ".groups.*.rules.*.action",
      ".groups.*.rules.*.action.kind",
      ".groups.*.rules.*.action.item",
      ".groups.*.rules.*.action.resource",
      ".groups.*.rules.*.action.gone",
      ".tripPlan",
      ...["take", "bring"].flatMap((list) =>
        ["", ".*", ".*.item", ".*.count", ".*.gone"].map(
          (part) => `.tripPlan.${list}${part}`,
        ),
      ),
    ].map((part) => `game.loops.*.program${part}`),
  ),
];

/** The fields that no saved game of the current version can hold a value in (D-241). */
const EMPTY_IN_EVERY_SAVE = [
  // A loop's run that ended does not load; the reader pays no practice for one all the same.
  "game.loops.*.run.death",
  "game.loops.*.run.completion",
];

/** What is wrong with the observed fields against the rows, each failure with the field's name. */
function faults(fields, skipped) {
  const covering = (name) =>
    skipped.find(
      (row) =>
        row.name === name || (row.branch && name.startsWith(`${row.name}.`)),
    );
  const found = skipped
    .filter((row) => !fields.has(row.name))
    .map((row) => `${row.name}: listed as skipped, held by no document`);
  for (const [name, { changes, filled }] of fields) {
    const row = covering(name);
    if (row && changes)
      found.push(`${name}: listed as skipped, yet changes the outcome`);
    if (!row && !changes)
      found.push(`${name}: neither carried nor listed as skipped`);
    const own = !row || row.name === name;
    if (own && !filled && !EMPTY_IN_EVERY_SAVE.includes(name))
      found.push(`${name}: empty in every document`);
  }
  return found;
}

const made = Object.values(DOCUMENTS);

test("a made-up field added to a document fails with its name, and so does a row that names none", () => {
  const document = structuredClone(made[0]);
  document.game.team.characters[0].madeUp = "x";
  const name = "game.team.characters.*.madeUp";
  const field = observed([document]).get(name);
  assert.deepEqual(faults(new Map([[name, field]]), []), [
    `${name}: neither carried nor listed as skipped`,
  ]);
  assert.deepEqual(
    faults(new Map(), [{ name: "game.nothing", reason: "made up" }]),
    ["game.nothing: listed as skipped, held by no document"],
  );
});

test("every field of a full document of the current version is carried or listed as skipped", () => {
  // invariant: saved-game-reader
  for (const [kind, document] of Object.entries(DOCUMENTS))
    assert.equal(
      loadSavedGame(structuredClone(document)).ok,
      true,
      `precondition: ${kind} is a document of the current version`,
    );
  assert.deepEqual(
    SKIPPED.filter((row) => row.branch && !BRANCH_ALLOWED.test(row.name)),
    [],
  );
  assert.deepEqual(faults(observed(made), SKIPPED), []);
});

/** A test of the fields of one frozen document, under its version. */
const fieldsOfVersion = (frozen) => () => {
  // invariant: saved-game-reader
  // The document alone leaves many fields equal to what a new game holds, so the full documents of
  // the current version stand beside it under its version: only a carrying of that older version
  // shows that the reader carries a field of it. The program a character used last is a field of the
  // versions before 35 alone, and the frozen documents name a deleted one there, so the full documents
  // name one their list holds.
  const own = observed([frozen]);
  const beside = observed(
    made.map((document) => ({
      ...document,
      version: frozen.version,
      game: { ...document.game, lastUsedPrograms: { 1: 4 } },
    })),
  );
  const unaccounted = [...own].filter(([name, field]) => {
    const listed = SKIPPED.some(
      (row) =>
        row.name === name || (row.branch && name.startsWith(`${row.name}.`)),
    );
    const changes = field.changes || beside.get(name)?.changes === true;
    return listed === changes;
  });
  assert.deepEqual(
    unaccounted.map(([name]) => name),
    [],
  );
};

for (const frozen of [
  DOCUMENT_OF_26,
  DOCUMENT_OF_27,
  DOCUMENT_OF_28,
  DOCUMENT_OF_29,
  DOCUMENT_OF_30,
  DOCUMENT_OF_31,
  DOCUMENT_OF_32,
  DOCUMENT_OF_33,
  DOCUMENT_OF_34,
])
  test(
    `every field of the document of version ${frozen.version} is carried or listed as skipped`,
    fieldsOfVersion(frozen),
  );
