// A save far over 64 KiB, made by the game's own code: six earning loops of different seeds on
// „Zbocze — kuźnia pod granią”, each at game minute 300 of its first map run, with everything
// discovered and every map solved, and a seventh character in the largest journey that
// `tests/sim/journey-size-fixture.mjs` walks.
import { archetypeOf, makeState } from "../../balance/engine.mjs";
import { seedRunsOf } from "../../balance/progression.mjs";
import { campCharacterOf } from "../../dist/browser/sim/camp-state.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { createCharacter, withSaveTime } from "../../dist/browser/sim/game.js";
import { advanceLoopRun, startLoop } from "../../dist/browser/sim/loop.js";
import { keptPieceByPiece } from "../../dist/browser/sim/piece-keeping.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { mapRunEnded } from "../../dist/browser/sim/run-end.js";
import { savedGame } from "../../dist/browser/sim/saved-game.js";
import { EXPLORING, GATHERING, worstOf } from "../sim/journey-size-fixture.mjs";
import { JOURNEY_DOCUMENTS } from "../sim/saved-game-documents.mjs";
import { JOURNEY } from "../sim/saved-game-fixture.mjs";

const MAP = "slopeForge";
const PROGRAM = "slopeForgeArms";
// The practice the best program of the map is measured with.
const PRACTICE = {
  exploration: 57,
  smallItemGathering: 735,
  campfireCrafting: 13,
  eating: 335,
  oneHandedCombat: 79,
  kicking: 96,
  dodging: 159,
  toolCrafting: 63,
  fireStriking: 141,
  clothingCrafting: 8,
  weaponCrafting: 11,
  extraction: 35,
  furnaceWork: 14,
};
const LOOPS = 6;
const TEAM = LOOPS + 1;
const MINUTE = 300;
const AT_MS = 1_760_000_000_000;

const items = Object.keys(ITEMS);
const chestOfEach = (count) =>
  Object.fromEntries(items.map((item) => [item, count]));

/** A team of `count` characters, each as the first one of `state` but for its number and name. */
function teamOf(state, count) {
  const [first] = state.team.characters;
  let next = state;
  for (let id = 2; id <= count; id += 1)
    next = createCharacter(next, `Postać ${id}`, first.archetypeId).state;
  const characters = next.team.characters.map(({ id }) => ({
    ...structuredClone(first),
    id,
    name: `Postać ${id}`,
  }));
  const team = { ...next.team, characters };
  const camped = { ...next, team };
  return {
    ...camped,
    camp: {
      ...camped.camp,
      characters: Object.fromEntries(
        characters.map(({ id }) => [id, campCharacterOf(camped, id)]),
      ),
    },
  };
}

function account() {
  const stock = {
    chest: chestOfEach(30),
    chestPieces: items
      .filter(keptPieceByPiece)
      .flatMap((item) => Array.from({ length: 30 }, () => pieceOfKind(item))),
  };
  const { program, skills, gear, gearPieces } = seedRunsOf(
    { mapId: MAP, programId: PROGRAM, practiceIn: PRACTICE, gear: {} },
    stock,
  );
  const state = makeState({
    program,
    skills,
    gear,
    gearPieces,
    chest: chestOfEach(1),
    solvedMaps: Object.keys(MAPS),
    archetype: archetypeOf(MAP),
  });
  return { state, stock };
}

/** The loops of the first seeds whose map run is still going at game minute 300. */
function loops({ state, stock }) {
  const stocked = {
    ...teamOf(state, 1),
    team: {
      ...state.team,
      chest: { pieces: stock.chest },
      chestPieces: stock.chestPieces,
    },
  };
  const found = [];
  for (let seed = 1; found.length < LOOPS && seed <= 100; seed += 1) {
    const started = startLoop(
      { ...stocked, lastSeed: seed },
      { mapId: MAP, characterId: 1 },
      AT_MS,
    ).state;
    const advanced = advanceLoopRun(started, 1, MINUTE).state;
    const { run } = advanced.loops[1];
    if (run.minute === MINUTE && !mapRunEnded(run))
      found.push(advanced.loops[1]);
  }
  return found;
}

function largestJourney() {
  const { copy, ruleCounts } =
    JOURNEY_DOCUMENTS["a journey going on with unsaved changes of its copy"]
      .game.journey;
  const [world] = [EXPLORING, GATHERING]
    .map((journey) => worstOf(journey, 1800))
    .sort((a, b) => b.size - a.size)
    .map(({ world }) => world);
  return {
    ...JOURNEY,
    seed: world.seed,
    world,
    copy: structuredClone(copy),
    ruleCounts,
    character: { ...JOURNEY.character, id: TEAM },
  };
}

/** The document of the save, as the game sends it but for the basis. */
export function largeSave() {
  const made = account();
  const state = teamOf(made.state, TEAM);
  const [program] = state.programs;
  const held = loops(made).map((loop, index) => {
    const id = index + 1;
    const copy = structuredClone(loop);
    copy.run.character.id = id;
    return [id, copy];
  });
  const document = savedGame(
    withSaveTime(
      {
        ...state,
        loops: Object.fromEntries(held),
        mapPrograms: Object.fromEntries(held.map(([id]) => [id, program.id])),
        lastEnteredProgram: program.id,
        lastSeed: held[0][1].run.seed,
      },
      AT_MS,
    ),
  );
  const journeyGame =
    JOURNEY_DOCUMENTS["a journey going on with unsaved changes of its copy"]
      .game;
  const { game } = document;
  game.journey = largestJourney();
  game.journey.copy.programId = program.id;
  game.nextFunctionId = journeyGame.nextFunctionId;
  game.functions ??= [];
  game.nextProgramId = Math.max(game.nextProgramId, journeyGame.nextProgramId);
  const { farthest, farthestReturn } = journeyGame.team.characters.find(
    ({ id }) => id === JOURNEY.character.id,
  );
  Object.assign(
    game.team.characters.find(({ id }) => id === TEAM),
    { farthest, farthestReturn },
  );
  return document;
}
