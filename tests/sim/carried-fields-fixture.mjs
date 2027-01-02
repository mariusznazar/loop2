// What the tests of the fields share (D-206): every field of a saved document is either carried by the
// reader or listed here as skipped, so a field added to the shape with neither fails with its name.
// A field is a path of keys, the elements of a list and the entries of a table each written `*`.
// The current version is checked in `carried-fields.test.mjs`, which carries every full document without
// each of its places, and each older one from 26 up in a file of its own,
// `carried-fields-<version>.test.mjs`, which carries only what can change the verdict of its fields: its
// own document and, once for each group of versions the reader treats alike, the full documents.
// `carried-version-groups.test.mjs` holds the groups to the reader.
import assert from "node:assert/strict";
import { isDeepStrictEqual } from "node:util";
import {
  carriesWithoutEach,
  carry,
  holderOf,
  watchedCarrying,
  withoutPlaces,
} from "./carried-reading.mjs";
import { DOCUMENTS, JOURNEY_DOCUMENTS } from "./saved-game-documents.mjs";
import { placesIn, WITH_JOURNEY } from "./saved-game-fixture.mjs";

/** The objects whose keys are identifiers, numbers of characters or of variables or slots: each entry is one `*`. */
const TABLES =
  /^game\.(mapPrograms|campPrograms|pickedPrograms|lastUsedPrograms|ruleCounts|stoppedLoops(\.\*)?|loops|team\.chest\.pieces|awayReport\.\*\.chest|camp\.(leaveAtLeast|characters))$|\.(skills|ranks|gear|gearPieces|backpack|practice|stock|ruleStarts|minutesByAction|wear|madeHereCounts|values)$/;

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

/** Whether taking the place `path` out of `document` changes `whole`, what its carrying gives. */
function changesWithout(document, path, whole) {
  const { copy } = withoutPlaces(document, [path]);
  let answer;
  try {
    answer = carry(copy);
  } catch (error) {
    const name = fieldOf(document, path);
    throw new Error(`${name}: missing, the reader throws`, { cause: error });
  }
  return !isDeepStrictEqual(answer, whole);
}

/** The places of the journey of `document`. */
const journeyPlacesIn = (document) =>
  placesIn(document).filter(([, part]) => part === "journey");

/**
 * The places of `document` to take out: with a journey those of the journey, since another document has
 * the others.
 */
const placesToTakeOut = (document) =>
  document.game.journey === undefined
    ? placesIn(document)
    : journeyPlacesIn(document);

/**
 * What taking out each place of each document does, by the field it stands for: whether some place
 * of it changes the outcome of the carrying, and whether some place holds a value that is not empty.
 * Every place is taken out, also one the reader never looked at, which shows on every run that such a
 * place changes nothing: the older versions rest on it.
 */
export function observed(documents) {
  const fields = new Map();
  for (const document of documents) {
    const { answer, looksAt } = watchedCarrying(document);
    for (const path of placesToTakeOut(document)) {
      const holder = holderOf(document, path);
      const changes = changesWithout(document, path, answer);
      const name = fieldOf(document, path);
      assert.ok(
        !changes || looksAt(holder, path.at(-1)),
        `${name}: changes the outcome, though the reader never looked at it`,
      );
      const field = fields.get(name) ?? { changes: false, filled: false };
      field.changes ||= changes;
      field.filled ||= !isEmpty(holder[path.at(-1)]);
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
export const BRANCH_ALLOWED =
  /^game\.(awayReport|stoppedLoops|ruleCounts|ruleFaults|camp\.(report|characters\.\*\.(current|stop))|(journey\.ruleFaults|(loops\.\*\.run|run|journey)\.(tiles|world|figure|campfires|burningItems|furnace|fed|current|activeCombat|lastCombat|minutesByAction|ruleCounts)))$/;

const RUN_LOST = "the map run ends, and nothing of its course goes on";
const BY_TEAM = "the team holds it for the character, and is what is carried";
const LOOP_PROGRAM =
  "a loop goes on a program the player cannot edit, which the list carries";
const SETTLED = "only whether the end and its settlement are held is read";
const NEW_GAME = "the new game made at the moment of carrying has its own";

export const SKIPPED = [
  ...branches("the report on absence is not carried", "game.awayReport"),
  ...branches("the stopped loops are not carried", "game.stoppedLoops"),
  ...branches("the report of the camp is not carried", "game.camp.report"),
  ...branches(
    "the work at the camp starts anew",
    "game.camp.characters.*.current",
  ),
  ...branches(
    "why the work stood is told anew by the work",
    "game.camp.characters.*.stop",
  ),
  ...skip(
    "a carried character takes the camp seed of the game made at the moment of carrying, and its generators",
    "game.camp.characters.*.seed",
    "game.camp.characters.*.pieceRandom",
    "game.camp.characters.*.flintRandom",
    "game.camp.characters.*.cookingRandom",
    "game.camp.characters.*.dressingRandom",
  ),
  ...skip(
    "the working dish of the camp is not carried, so no character of a carried game has one",
    "game.camp.characters.*.dish",
    "game.camp.characters.*.dish.item",
    "game.camp.characters.*.dish.minutesLeft",
  ),
  ...skip(
    "the embers of the camp are not carried, so its campfire starts with none",
    "game.camp.emberMinutesLeft",
    "game.camp.embersUsed",
  ),
  ...branches("the counts of rules start anew", "game.ruleCounts"),
  ...branches("the faults of rules start anew", "game.ruleFaults"),
  ...branches("the counts of the run start anew", "game.run.minutesByAction"),
  ...branches(
    "the map of a run is not carried",
    "game.run.tiles",
    "game.run.figure",
    "game.run.campfires",
    "game.run.burningItems",
    "game.run.furnace",
    "game.run.fed",
    "game.loops.*.run.tiles",
    "game.loops.*.run.figure",
    "game.loops.*.run.campfires",
    "game.loops.*.run.burningItems",
    "game.loops.*.run.furnace",
    "game.loops.*.run.fed",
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
    "a map run takes functions of the kind of a map program alone",
    "game.run.copy.functions.*.kind",
    "game.run.copy.baseFunctions.*.kind",
  ),
  ...skip(
    "a kept function takes its name from the list or from the copy, never from the base",
    "game.run.copy.baseFunctions.*.name",
  ),
  ...skip(
    "a kept function takes its counter of variables from the list or from the copy, never from the base",
    "game.run.copy.baseFunctions.*.nextVariableId",
  ),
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
    "body.temperature",
    "body.health",
    "hasNatureEnergy",
    "attackRandom",
    "attackCooldownStart",
    "wanderRandom",
    "gatherRandom",
    "pieceRandom",
    "flintRandom",
    "extractionRandom",
    "cookingRandom",
    "dressingRandom",
    "streak",
    "fedStreak",
    "defeatedAttacks",
    "wrap",
    "wrap.kind",
    "warmMeal",
    "warmMeal.minutesLeft",
    "dish",
    "dish.item",
    "dish.minutesLeft",
    "character.at",
    "character.at.q",
    "character.at.r",
  ),
  // Of a completed manual run the reader carries the satiety and nature energy to the camp.
  ...skip(
    RUN_LOST,
    "game.loops.*.run.body",
    "game.loops.*.run.body.satiety",
    "game.loops.*.run.natureEnergy",
  ),
  ...skip(
    RUN_LOST,
    "game.run.wrap.minutesLeft",
    "game.loops.*.run.wrap.blowsLeft",
    "game.run.longestStreak",
    "game.run.longestFedStreak",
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
      ".tripPlan.waitForAll",
      ...["take", "bring"].flatMap((list) =>
        ["", ".*", ".*.item", ".*.count", ".*.gone"].map(
          (part) => `.tripPlan.${list}${part}`,
        ),
      ),
    ].map((part) => `game.loops.*.program${part}`),
  ),
];

/** Why a field of a journey is skipped where no map run holds one. */
const JOURNEY_LOST = "the journey ends, and nothing of its course goes on";
/** Why the two numbers a journey binds at its start are skipped: they say what its return would pay. */
const JOURNEY_BOUND =
  "the journey ends with all its practice paid and both records raised, whatever was bound at its start";

/**
 * The fields of a journey that are skipped: those its state shares with the manual map run for the same
 * reasons, and its own. A journey holds no mark of a map, and its completion settles itself.
 */
const SKIPPED_OF_JOURNEY = [
  ...SKIPPED.filter(
    ({ name }) =>
      name.startsWith("game.run.") &&
      !/^game\.run\.(tiles|mapId|pausedForTutorial|characterCompletedMap|completionSettlement|wrap\.minutesLeft|practice)/.test(
        name,
      ),
  ).map((row) => ({
    ...row,
    name: row.name.replace("game.run.", "game.journey."),
  })),
  ...branches(
    JOURNEY_LOST,
    "game.journey.world",
    "game.journey.ruleCounts",
    "game.journey.ruleFaults",
  ),
  ...skip(
    JOURNEY_BOUND,
    "game.journey.practiceFrom",
    "game.journey.farthestBefore",
  ),
  ...skip(
    JOURNEY_LOST,
    "game.journey.wrap.blowsLeft",
    "game.journey.paused",
    "game.journey.realMsCarry",
    ...SKIPPED.map(({ name }) => name)
      .filter((name) => name.startsWith("game.discovery"))
      .map((name) => name.replace("game.", "game.journey.")),
  ),
];
SKIPPED.push(...SKIPPED_OF_JOURNEY);

/** The fields that no saved game of the current version can hold a value in (D-241). */
const EMPTY_IN_EVERY_SAVE = [
  // A loop's run that ended does not load; the reader pays no practice for one all the same.
  "game.loops.*.run.death",
  "game.loops.*.run.completion",
  // A journey has no figure, no furnace and nobody to feed, and meets no creature.
  "game.journey.figure",
  "game.journey.furnace",
  "game.journey.fed",
  "game.journey.activeCombat",
  "game.journey.lastCombat",
];

/** The row of `rows` that lists the field `name`, itself or by the branch it stands in. */
const rowOf = (rows, name) =>
  rows.find(
    (row) =>
      row.name === name || (row.branch && name.startsWith(`${row.name}.`)),
  );

/** What is wrong with the observed fields against the rows, each failure with the field's name. */
export function faults(fields, skipped) {
  const found = skipped
    .filter((row) => !fields.has(row.name))
    .map((row) => `${row.name}: listed as skipped, held by no document`);
  for (const [name, { changes, filled }] of fields) {
    const row = rowOf(skipped, name);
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

/** The full documents of the current version without a journey, which the older versions read too. */
export const made = Object.values(DOCUMENTS);

/** Those with a journey, which the test of the current version alone reads. */
export const withJourneys = [WITH_JOURNEY, ...Object.values(JOURNEY_DOCUMENTS)];

/** The oldest version whose fields are checked; the reader carries versions 24 and 25 too (D-206). */
export const FIRST_CHECKED = 26;

/**
 * The first version of each group the reader treats alike: the oldest version it carries and each
 * version it compares a document's with. A new comparison in the reader takes a new number here, and
 * the full documents are then carried once more, under the first version of the new group.
 */
export const GROUPS_FROM = [24, 25, 27, 47];

/** The first version of the group of `version` that has a file of the test of the fields. */
const checkedForGroupOf = (version) =>
  Math.max(
    FIRST_CHECKED,
    GROUPS_FROM.findLast((from) => from <= version),
  );

/**
 * The full documents of the current version under an older one. The program a character used last is a
 * field of the versions before 35 alone, and the frozen documents name a deleted one there, so the full
 * documents name one their list holds.
 */
const madeUnder = (version) =>
  made.map((document) => ({
    ...document,
    version,
    game: { ...document.game, lastUsedPrograms: { 1: 4 } },
  }));

/** The fields `documents` hold. */
const fieldsOf = (documents) =>
  new Set(
    documents.flatMap((document) =>
      placesIn(document).map((path) => fieldOf(document, path)),
    ),
  );

/** The fields of `documents` of which some place, taken out, changes the outcome; none may throw. */
function changingFields(documents) {
  const changing = new Set();
  for (const document of documents) {
    const { answer, looksAt } = watchedCarrying(document);
    const later = [];
    for (const path of placesIn(document)) {
      // A place the reader never looked at changes nothing; `observed` shows it at every place.
      if (!looksAt(holderOf(document, path), path.at(-1))) continue;
      const name = fieldOf(document, path);
      // One place that changes the outcome settles its field. The others are taken out many at a
      // time, for a throw alone.
      if (changing.has(name)) later.push(path);
      else if (changesWithout(document, path, answer)) changing.add(name);
    }
    carriesWithoutEach(document, later, (path) => fieldOf(document, path));
  }
  return changing;
}

const isSkipped = (name) => rowOf(SKIPPED, name) !== undefined;

/**
 * Fails with the name of each field of the frozen document of an older version that is neither carried
 * nor listed as skipped, or that is listed and yet changes the outcome. `testFile` is the address of
 * the test file of that version.
 *
 * The document alone leaves many fields equal to what a new game holds. For such a field the full
 * documents show that the reader carries it, under the first checked version of the group, in whose
 * file they are carried; a field no full document holds has to show it in the frozen document. A field
 * of a journey may also stand in the documents with a journey, which the test of the current version
 * carries: the reader compares no version where it reads a journey, which `checkJourneyIsReadAlike`
 * holds.
 */
export function checkFieldsOfVersion(frozen, testFile) {
  const { version } = frozen;
  assert.ok(
    testFile.endsWith(`/carried-fields-${version}.test.mjs`),
    `precondition: ${testFile} is the file of the fields of version ${version}`,
  );
  const full = madeUnder(version);
  const inFull = fieldsOf(full);
  const changing = changingFields([frozen]);
  const inJourneys = fieldsOf(withJourneys);
  const shownElsewhere = (name) =>
    inFull.has(name) ||
    (name.startsWith("game.journey.") && inJourneys.has(name));
  assert.deepEqual(
    [...fieldsOf([frozen])].filter((name) =>
      isSkipped(name)
        ? changing.has(name)
        : !changing.has(name) && !shownElsewhere(name),
    ),
    [],
  );
  if (version !== checkedForGroupOf(version)) return;
  const changingInFull = changingFields(full);
  assert.deepEqual(
    [...inFull].filter((name) => isSkipped(name) === changingInFull.has(name)),
    [],
    `the full documents under version ${version}`,
  );
}

const THROWS = "the reader throws";

/** What the reader gives for `document` under `version`, but for whether that is the current one. */
function readUnder(version, document) {
  try {
    const { state, report } = carry({ ...document, version });
    return { state, report: { ...report, rescued: undefined } };
  } catch {
    return THROWS;
  }
}

/**
 * What the absence of the place `path` of `document` does under each of `versions`, each of which reads
 * the whole document as `whole` says. Where the versions read it alike, that is the answer itself;
 * where they do not, only whether the answer is a throw, another one or the one of the whole document.
 */
function effectsWithout(document, path, versions, whole, wholeAlike) {
  const { copy } = withoutPlaces(document, [path]);
  return versions.map((version) => {
    const answer = readUnder(version, copy);
    return wholeAlike || answer === THROWS
      ? answer
      : isDeepStrictEqual(answer, whole.get(version));
  });
}

/**
 * The fields of `paths`, places of `document`, that the reader treats otherwise under `version` than
 * under `first`: those whose absence throws, or changes the outcome, under one of the two alone. Where
 * the whole document is read alike, a field whose absence gives two different games counts too.
 */
function fieldsReadOtherwise(document, first, version, paths) {
  const versions = [first, version];
  const whole = new Map(
    versions.map((each) => [each, readUnder(each, document)]),
  );
  const wholeAlike = isDeepStrictEqual(...whole.values());
  const names = paths
    .filter(
      (path) =>
        !isDeepStrictEqual(
          ...effectsWithout(document, path, versions, whole, wholeAlike),
        ),
    )
    .map((path) => fieldOf(document, path));
  return [...new Set(names)];
}

/**
 * The versions of `others` under which the reader treats some place of the journey of `document`
 * otherwise than under `first`. A version that reads the whole document otherwise is asked without each
 * place of the journey. One that reads it alike is asked without one place of each field alone, and
 * without the other places many at a time, as in `carriesWithoutEach`: what stays unseen is a difference
 * at one of those other places that the absence of another field, taken out beside it, prevents. One that
 * throws for the whole document, where `first` does not, is found at once.
 */
function versionsReadingJourneyOtherwise(document, first, others) {
  const versions = [first, ...others];
  const whole = new Map(
    versions.map((each) => [each, readUnder(each, document)]),
  );
  const isAlike = (version) =>
    isDeepStrictEqual(whole.get(version), whole.get(first));
  const throwing = others.filter(
    (version) => whole.get(version) === THROWS && !isAlike(version),
  );
  const alike = others.filter(isAlike);
  const unlike = others.filter(
    (version) => !isAlike(version) && !throwing.includes(version),
  );
  // A version may look at a place no other looks at, so each that reads the document is watched.
  const watched = [first, ...alike, ...unlike].map((version) =>
    watchedCarrying({ ...document, version }),
  );
  const nameOf = (path) => fieldOf(document, path);
  const places = journeyPlacesIn(document).filter((path) =>
    watched.some(({ looksAt }) =>
      looksAt(holderOf(document, path), path.at(-1)),
    ),
  );
  const found = new Set(throwing);
  const ask = (path, asked, wholeAlike) => {
    if (asked.length === 0) return;
    const [expected, ...effects] = effectsWithout(
      document,
      path,
      [first, ...asked],
      whole,
      wholeAlike,
    );
    for (const [at, effect] of effects.entries())
      if (!isDeepStrictEqual(effect, expected)) found.add(asked[at]);
  };
  const named = new Set();
  const later = [];
  for (const path of places) {
    ask(path, unlike, false);
    if (named.has(nameOf(path))) later.push(path);
    else ask(path, alike, true);
    named.add(nameOf(path));
  }
  // A version found already needs no second proof, and a throw of it would stop the walk below.
  if (found.size > 0 || alike.length === 0) return found;
  for (const { document: without } of carriesWithoutEach(
    { ...document, version: first },
    later,
    nameOf,
  )) {
    const expected = readUnder(first, without);
    for (const version of alike)
      if (!isDeepStrictEqual(readUnder(version, without), expected))
        found.add(version);
  }
  return found;
}

/**
 * Fails where the reader treats a field of a journey otherwise under one of `versions` than under the
 * first of them, naming the version and the fields. The documents with a journey are carried in no
 * group, so this holds what `checkFieldsOfVersion` takes of them for an older version.
 */
export function checkJourneyIsReadAlike([first, ...others]) {
  for (const document of withJourneys) {
    const found = versionsReadingJourneyOtherwise(document, first, others);
    for (const version of others)
      if (found.has(version)) {
        const names = fieldsReadOtherwise(
          document,
          first,
          version,
          journeyPlacesIn(document),
        );
        assert.fail(
          `version ${version} against version ${first}: ` +
            (names.join(", ") ||
              "without several fields of the journey at once"),
        );
      }
  }
}

/**
 * Fails where the reader gives another answer for a full document under one of `versions` than under
 * the first of them, for the whole document or without a place of any of its fields, naming the
 * fields it treats otherwise. The places go many at a time, as in `carriesWithoutEach`.
 */
export function checkGroupIsReadAlike([first, ...others]) {
  const done = new Set();
  for (const document of madeUnder(first)) {
    const { looksAt } = watchedCarrying(document);
    const nameOf = (path) => fieldOf(document, path);
    const places = placesIn(document).filter((path) => {
      const isNew =
        looksAt(holderOf(document, path), path.at(-1)) &&
        !done.has(nameOf(path));
      if (isNew) done.add(nameOf(path));
      return isNew;
    });
    const asked = [
      { document, taken: [] },
      ...carriesWithoutEach(document, places, nameOf),
    ].map((each) => ({ ...each, answer: readUnder(first, each.document) }));
    for (const version of others)
      for (const { document: held, taken, answer } of asked) {
        if (isDeepStrictEqual(readUnder(version, held), answer)) continue;
        const names = fieldsReadOtherwise(
          document,
          first,
          version,
          placesIn(document),
        );
        assert.fail(
          `version ${version} is read otherwise than version ${first} of its group: ` +
            (names.length > 0
              ? names.join(", ")
              : `without ${taken.map(nameOf).join(", ") || "nothing"}`),
        );
      }
  }
}
