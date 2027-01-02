// Run from the root of a built copy: node <this file> . <characters.json>. Whether the saves with the largest journey load, once the fields the load compares agree.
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

const worlds = { exploring: worstOf(EXPLORING, 1800), gathering: worstOf(GATHERING, 1800) };
/** The largest journey that `tests/sim/journey-size.test.mjs` measures, of the character `id`. */
function journeyOf({ world }, id) {
  const { copy, ruleCounts } = JOURNEY_DOCUMENTS["a journey going on with unsaved changes of its copy"].game.journey;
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
  if (journey) made.game.journey = { ...structuredClone(worst.journey), character: { ...worst.journey.character, id: count } };
  else {
    const loaded = loadSavedGame({ version: made.version, game: made.game });
    if (!loaded.ok) throw new Error(`the save of ${loops} loops on ${mapId} does not load: ${loaded.reason}`);
  }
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

const D=JOURNEY_DOCUMENTS["a journey going on with unsaved changes of its copy"].game;
console.log("keys of the account:",Object.keys(D).map(k=>`${k} ${bytes(D[k])}`).join(", "));
console.log("copy:",Object.keys(worst.journey.copy).map(k=>`${k} ${bytes(worst.journey.copy[k])}`).join(", "));
console.log("account functions",JSON.stringify(D.functions)?.slice(0,3000));
console.log("copy functions",JSON.stringify(worst.journey.copy.functions)?.slice(0,3000));
console.log("copy ids",worst.journey.copy.programId, D.nextProgramId, JSON.stringify(D.nextFunctionId));
const C=D.team.characters.find((x)=>x.id===JOURNEY.character.id);
for (const [name,mapId,loops] of [["advanced","forest",4],["advanced","forestDeep",2],["advanced","slope",3],["advanced","slopeForge",1],["plain","forest",6],["plain","forestDeep",3],["plain","slope",5],["plain","slope",4],["plain","slopeForge",2]]) {
 const a=ACCOUNTS[name]; const P=bodyWith(a,mapId,(loopsOf(a,mapId).median??loopsOf(ACCOUNTS.advanced,mapId).median).loop,loops,1); const was=bytes(P);
 const j=P.game.journey, t=P.game.team; const c=t.characters.find((x)=>x.id===j.character.id);
 c.farthest=C.farthest;c.farthestReturn=C.farthestReturn;
 P.game.functions=[]; j.copy={...j.copy,programId:P.game.programs[0].id}; P.game.nextFunctionId=D.nextFunctionId;
 P.game.nextProgramId=Math.max(P.game.nextProgramId,D.nextProgramId);
 const r=loadSavedGame({version:P.version,game:P.game});
 console.log(name,mapId,loops,"loads:",r.ok,r.reason??"",was,"->",bytes(P), bytes(P)>LIMIT?"OVER":"fits");
}
process.exit(0);
