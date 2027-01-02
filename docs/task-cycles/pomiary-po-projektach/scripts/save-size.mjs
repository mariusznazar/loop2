// The bytes in UTF-8 of the save the game sends, and how many earning loops fit in the limit of a save.
// node save-size.mjs <root of a built copy> <characters.json>
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
const [, , rootArg, charactersFile] = process.argv;
const at = (p) => import(pathToFileURL(resolve(rootArg, p)).href);
const { makeState, prerequisitesOf, archetypeOf } = await at("balance/engine.mjs");
const { seedRunsOf } = await at("balance/progression.mjs");
const { ITEMS } = await at("dist/browser/sim/data/items.js");
const { MAPS } = await at("dist/browser/sim/data/maps.js");
const { createCharacter, send, advanceMinutes, withSaveTime } = await at("dist/browser/sim/game.js");
const { startLoop, advanceLoopRun } = await at("dist/browser/sim/loop.js");
const { mapRunEnded } = await at("dist/browser/sim/run-end.js");
const { campCharacterOf } = await at("dist/browser/sim/camp-state.js");
const { pieceOfKind } = await at("dist/browser/sim/pieces.js");
const { keptPieceByPiece } = await at("dist/browser/sim/piece-keeping.js");
const { placesTaken } = await at("dist/browser/sim/places.js");
const { savedGame, loadSavedGame } = await at("dist/browser/sim/saved-game.js");
const { REFERENCE_PROGRAMS } = await at("tests/sim/reference-programs.mjs");
const { EXPLORING, GATHERING, worstOf } = await at("tests/sim/journey-size-fixture.mjs");
const { JOURNEY } = await at("tests/sim/saved-game-fixture.mjs");
const { JOURNEY_DOCUMENTS } = await at("tests/sim/saved-game-documents.mjs");

const LIMIT = 65536;
const MINUTE = 300;
const SEEDS = Array.from({ length: 100 }, (_, i) => i + 1);
const T = 1760000000000;
const TEAM = 7;
const bytes = (value) => Buffer.byteLength(JSON.stringify(value));
const characters = JSON.parse(readFileSync(charactersFile, "utf8"));

/** The body of `PUT /api/saved-game`, as `src/browser/account-api.ts` writes it. */
const body = (state) => {
  const { version, game } = savedGame(withSaveTime(state, T));
  return { version, basedOn: 1000, game };
};
const maxItem = Object.keys(ITEMS);
const oneOfEach = Object.fromEntries(maxItem.map((item) => [item, 1]));
/** The chest the map runs of the advanced account are started from, so that each finds its whole list "Zabierz". */
const plenty = () => ({
  chest: Object.fromEntries(maxItem.map((item) => [item, 30])),
  chestPieces: maxItem.filter(keptPieceByPiece).flatMap((item) => Array.from({ length: 30 }, () => pieceOfKind(item))),
});

/** `count` characters, each as the first one of `state` but for its number and name. */
function teamOf(state, count) {
  const [first] = state.team.characters;
  let next = state;
  for (let i = 2; i <= count; i += 1) next = createCharacter(next, `Postać ${i}`, first.archetypeId).state;
  return {
    ...next,
    team: {
      ...next.team,
      characters: next.team.characters.map(({ id }) => ({ ...structuredClone(first), id, name: `Postać ${id}` })),
    },
  };
}

/** The advanced account: everything discovered, every map passed by each character, skills and gear of the best program of `mapId`. */
function advanced(mapId, count) {
  const { programId, practiceIn } = characters[mapId];
  const { archetype, program, skills, gear, gearPieces } = seedRunsOf({ mapId, programId, practiceIn, gear: {} }, plenty());
  let state = makeState({ program, skills, gear, gearPieces, chest: oneOfEach, solvedMaps: Object.keys(MAPS), archetype });
  state = teamOf(state, count);
  // Each character has been at the camp, so the camp holds its entry.
  const entries = Object.fromEntries(state.team.characters.map(({ id }) => [id, campCharacterOf(state, id)]));
  return { ...state, camp: { ...state.camp, characters: entries } };
}
/** The account of the earlier measurement: everything discovered, new characters, an empty chest and gear. */
function plain(mapId, count) {
  const { programId } = characters[mapId];
  return teamOf(
    makeState({ program: REFERENCE_PROGRAMS[programId], solvedMaps: [...prerequisitesOf(mapId), mapId], archetype: archetypeOf(mapId) }),
    count,
  );
}
const ACCOUNTS = {
  advanced: { make: advanced, stocked: true, team: (loops, journey) => Math.max(TEAM, loops + journey) },
  plain: { make: plain, stocked: false, team: (loops, journey) => Math.max(1, loops + journey) },
};

/** The sizes of an earning loop at minute 300 over the seeds, sorted, and the loop of the median size. */
function loopsOf(account, mapId) {
  const base = account.make(mapId, 1);
  const stock = plenty();
  const from = account.stocked
    ? { ...base, team: { ...base.team, chest: { pieces: stock.chest }, chestPieces: stock.chestPieces } }
    : base;
  const sizes = [];
  for (const seed of SEEDS) {
    const started = startLoop({ ...from, lastSeed: seed }, { mapId, characterId: 1 }, T).state;
    if (started.loops[1]?.run == null) throw new Error(`no loop on ${mapId}`);
    const { state } = advanceLoopRun(started, 1, MINUTE);
    const { run } = state.loops[1];
    if (run.minute === MINUTE && !mapRunEnded(run)) sizes.push({ seed, size: bytes(state.loops[1]), loop: state.loops[1] });
  }
  sizes.sort((a, b) => a.size - b.size || a.seed - b.seed);
  // Of an even number the larger of the two in the middle.
  return { lived: sizes.length, median: sizes[sizes.length >> 1], min: sizes[0]?.size, max: sizes.at(-1)?.size };
}

const JOURNEY_GAME = JOURNEY_DOCUMENTS["a journey going on with unsaved changes of its copy"].game;
const worlds = { exploring: worstOf(EXPLORING, 1800), gathering: worstOf(GATHERING, 1800) };
/** The largest journey that `tests/sim/journey-size.test.mjs` measures, of the character `id`. */
function journeyOf({ world }, id) {
  const { copy, ruleCounts } = JOURNEY_GAME.journey;
  return { ...JOURNEY, seed: world.seed, world, copy, ruleCounts, character: { ...JOURNEY.character, id } };
}
const worst = Object.entries(worlds).map(([name, each]) => ({ name, journey: journeyOf(each, TEAM) }))
  .sort((a, b) => bytes(b.journey) - bytes(a.journey))[0];

/** The body with `loops` copies of `loop`, one a character, and with the journey where `journey` is 1. */
function bodyWith(account, mapId, loop, loops, journey) {
  const count = account.team(loops, journey);
  let state = account.make(mapId, count);
  const programId = state.programs[0].id;
  const held = {};
  const mapPrograms = {};
  for (let id = 1; id <= loops; id += 1) {
    const own = structuredClone(loop);
    own.run.character.id = id;
    held[id] = own;
    mapPrograms[id] = programId;
  }
  state = { ...state, loops: held, mapPrograms, lastEnteredProgram: programId, lastSeed: loop?.run.seed ?? state.lastSeed };
  const made = body(state);
  if (journey) {
    const { game } = made;
    game.journey = { ...structuredClone(worst.journey), character: { ...worst.journey.character, id: count } };
    // The load compares these with the account: the program the copy names, the player's own functions, none here,
    // and the next number of one, since the functions of the copy have used some, and the farthest tiles of the character that makes the journey.
    game.journey.copy.programId = programId;
    game.functions ??= [];
    game.nextFunctionId = JOURNEY_GAME.nextFunctionId;
    game.nextProgramId = Math.max(game.nextProgramId, JOURNEY_GAME.nextProgramId);
    const { farthest, farthestReturn } = JOURNEY_GAME.team.characters.find(({ id }) => id === JOURNEY.character.id);
    Object.assign(game.team.characters.find(({ id }) => id === count), { farthest, farthestReturn });
  }
  const loaded = loadSavedGame({ version: made.version, game: made.game });
  if (!loaded.ok) throw new Error(`the save of ${loops} loops${journey ? " and the journey" : ""} on ${mapId} does not load: ${loaded.reason}`);
  return made;
}

/** How many loops fit, counted on whole bodies, with the size of the last that fits and the first that does not. */
function fit(account, mapId, loop, journey) {
  let fits = null;
  for (let loops = 0; ; loops += 1) {
    const size = bytes(bodyWith(account, mapId, loop, loops, journey));
    if (size > LIMIT) return { fits, next: { loops, size } };
    fits = { loops, size };
  }
}
const sizesOfParts = (object, top = 12) => Object.entries(object)
  .map(([key, value]) => [key, Buffer.byteLength(`${JSON.stringify(key)}:${JSON.stringify(value)},`)])
  .sort((a, b) => b[1] - a[1]).slice(0, top).map(([key, size]) => `${key} ${size}`).join(", ");

console.log(`node ${process.version}; places of one of each of ${maxItem.length} things in the chest: ${placesTaken(oneOfEach)}`);
console.log(`the largest journey: ${worst.name}, ${bytes(worst.journey)} B, its parts: ${sizesOfParts(worst.journey, 6)}`);
console.log("\nOne loop of the advanced account on every map, minute 300, seeds 1-100: map | program | lived | median B | min | max");
const one = {};
for (const mapId of Object.keys(MAPS)) {
  const { lived, median, min, max } = (one[mapId] = loopsOf(ACCOUNTS.advanced, mapId));
  console.log(`| ${mapId} | ${characters[mapId].programId} | ${lived} | ${median?.size ?? "-"} | ${min ?? "-"} | ${max ?? "-"} |`);
}
const largest = Object.keys(one).filter((id) => one[id].median).sort((a, b) => one[b].median.size - one[a].median.size)[0];
const measured = [...new Set(["forest", "forestDeep", "slope", largest])];
console.log(`\nthe largest loop: ${largest}; maps measured: ${measured.join(", ")}`);
for (const [name, account] of Object.entries(ACCOUNTS)) {
  console.log(`\n== account ${name}`);
  for (const mapId of measured) {
    const own = name === "advanced" ? one[mapId] : loopsOf(account, mapId);
    const { lived } = own;
    const median = own.median ?? one[mapId].median;
    const base = bytes(bodyWith(account, mapId, null, 0, 0));
    console.log(`\n${mapId} (${characters[mapId].programId}), headquarters ${base} B (${account.team(0, 0)} characters), ${lived} runs lived to minute ${MINUTE}`);
    if (!own.median) console.log("  no run lived, so the loop below is the advanced account's");
    console.log(`  one loop: median ${median.size} B (seed ${median.seed}); copy of the program in it ${bytes(median.loop.program)} B`);
    console.log(`  a loop's parts: ${sizesOfParts(median.loop)}`);
    console.log(`  its map run's parts: ${sizesOfParts(median.loop.run)}`);
    console.log(`  tiles ${median.loop.run.tiles.length}, of them revealed ${median.loop.run.tiles.filter((t) => t.revealed).length}; the character's parts: ${sizesOfParts(median.loop.run.character, 6)}`);
    for (const journey of [0, 1]) {
      const { fits, next } = fit(account, mapId, median.loop, journey);
      console.log(`  ${journey ? "with the largest journey" : "no journey"}: ${fits ? `${fits.loops} loops fit (${fits.size} B)` : "nothing fits"}, ${next.loops} come to ${next.size} B`);
    }
    if (name === "advanced") {
      const { game } = bodyWith(account, mapId, median.loop, 6, 1);
      console.log(`  6 loops and the journey: ${bytes({ version: 57, basedOn: 1000, game })} B; the game's parts: ${sizesOfParts(game)}`);
      console.log(`  a team's character: ${bytes(game.team.characters[0])} B, parts: ${sizesOfParts(game.team.characters[0], 6)}`);
    }
  }
}

console.log("\n== D-207: one character in a manual map run of Las at minute 300, the plain account");
{
  const start = plain("forest", 1);
  const solved = { ...start, solvedMaps: prerequisitesOf("forest"), team: { ...start.team, characters: start.team.characters.map((c) => ({ ...c, completedMaps: prerequisitesOf("forest") })) } };
  const sizes = [];
  for (const seed of SEEDS) {
    const sent = send({ ...solved, lastSeed: seed }, { mapId: "forest", characterId: 1 }, T).state;
    const { state } = advanceMinutes(sent, MINUTE);
    if (state.run.minute === MINUTE && !mapRunEnded(state.run)) sizes.push(bytes(body(state)));
  }
  sizes.sort((a, b) => a - b);
  const median = sizes[sizes.length >> 1];
  console.log(`${characters.forest.programId}: ${sizes.length} runs lived, median ${median} B, min ${sizes[0]}, max ${sizes.at(-1)}; 16 such saves ${16 * median} B`);
}

console.log("\n== how many characters fit in a save with no loop and no journey, all alike, program of Las");
for (const [name, { make }] of Object.entries(ACCOUNTS)) {
  let fits;
  for (let count = 1; ; count += 1) {
    const size = bytes(body(make("forest", count)));
    if (size > LIMIT) { console.log(`${name}: ${fits.count} characters (${fits.size} B), ${count} come to ${size} B`); break; }
    fits = { count, size };
  }
}
