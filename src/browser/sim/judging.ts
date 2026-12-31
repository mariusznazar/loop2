import { backpackCap, newBackpack } from "./character.js";
import { ARCHETYPES } from "./data/archetypes.js";
import { BALANCE } from "./data/balance.js";
import { CREATURES } from "./data/creatures.js";
import type { MapDef } from "./data/map-defs.js";
import { MAPS, type MapId } from "./data/maps.js";
import { canSendMap, programOf, type GameResult } from "./game.js";
import { recordOfJudging, type JudgingRecord } from "./judging-record.js";
import { movedToBackpack, pieceOfKind, type Piece } from "./pieces.js";
import { keptPieceByPiece } from "./piece-keeping.js";
import { expandedProgram } from "./program-functions.js";
import { mapProgramById } from "./programs.js";
import { newMapRun, stepMinute } from "./run.js";
import { mapRunEnded } from "./run-end.js";
import { sendTake, tripKomplet } from "./trip.js";
import { suppressedOn } from "./surroundings.js";
import type {
  CharacterId,
  Chest,
  GameState,
  Judging,
  MapRun,
  ProgramId,
  SeedResult,
  TripEntry,
  TripPlan,
} from "./types.js";

/** How the map run of a judging ended, `undecided` where it neither solved the map nor ended in a death. */
function resultOf(run: MapRun): SeedResult {
  if (run.death) {
    return { kind: "death", cause: run.death.cause, minute: run.death.minute };
  }
  return run.completion ? { kind: "solved" } : { kind: "undecided" };
}

/**
 * The health the map run's last fight took from its creature (D-440): the creature's health before the
 * fight less what it has after the resolved turns, so a fight the character won takes its whole health.
 * A fight with no result yet, cut off by the completion or by the cap, takes 0, as does no fight at all.
 */
function fightDamage(run: MapRun): number {
  const fight = run.lastCombat;
  if (!fight?.result) return 0;
  return CREATURES[fight.creatureId].health - fight.result.creatureHealth;
}

/**
 * What each of the twelve runs of a judging enters with (D-439): what a send would take, and for a plan
 * with „Czekaj na komplet” the whole set, since the earning loop does not start without it. There the
 * pieces of the chest come first, in the order a send takes them, and each piece the chest lacks is a
 * new one of its kind. The chest and its pieces are not changed.
 */
function judgingEntry(
  plan: TripPlan,
  chest: Chest,
  chestPieces: readonly Piece[],
  height: number,
  map: MapDef,
): { equipment: TripEntry[]; backpackPieces: Piece[] } {
  const equipment = plan.waitForAll
    ? tripKomplet(plan, height, map)
    : sendTake(plan, chest, height, map);
  let left = chestPieces;
  const backpackPieces: Piece[] = [];
  for (const entry of equipment) {
    const { item, count } = entry;
    if (!keptPieceByPiece(item)) continue;
    const moved = movedToBackpack(left, [entry]);
    left = moved.chestPieces;
    const missing = count - moved.backpackPieces.length;
    backpackPieces.push(
      ...moved.backpackPieces,
      ...Array.from({ length: missing }, () => pieceOfKind(item)),
    );
  }
  return { equipment, backpackPieces };
}

/**
 * Judges the program numbered `ids.programId` for the team's character `ids.characterId` on the map
 * `ids.mapId` (D-439): a map run of that map from each of the data's twelve seeds, in their order, each
 * passed game minute by game minute to its end or to the data's cap, the minute of the cap itself
 * counting, as the balance instrument stops a run. Each map run is an earning loop's: the program
 * with the rules of its functions in their places (D-1141), reduced to the character's repertoire on the
 * map as the Understanding stands (D-249, D-120), the character's skills and traits as they stand, and
 * the take list cut by the chest, the height of the character's backpack (D-64) and the map's entry cap,
 * without the items the map's list keeps out (D-187), the same for all twelve, the pieces of the kinds
 * kept piece by piece that came first to the chest among them (D-179, D-474), or, for a program with
 * „Czekaj na komplet”, that list whole whatever the chest lacks, as `judgingEntry` gives, and the gear
 * the game keeps at the character, the gear its manual map run entered with or its earning loop's next
 * map run takes (D-439), the same for all twelve, none of it taken, and the character's counts of blows
 * as they stand, from which its weapons wear on in each run and which no run changes (D-145). It is no
 * map run of the character: nothing leaves the chest, nothing is paid, no death is settled, nothing is
 * discovered and no rule is written, and no seed is drawn. The character may be in an earning loop or in
 * the manual map run; neither is touched. Throws an Error on a map the data lacks or the player may not
 * enter yet, a character the team lacks and a number that is no map program's of the list, as `send`
 * does. Each seed's most health taken from the map's creature in one fight is read from the map run's
 * state as the minutes pass (D-440). Inputs stay unchanged.
 */
export function judgeOnSeeds(
  state: GameState,
  ids: { mapId: MapId; characterId: CharacterId; programId: ProgramId },
): Judging {
  const { mapId, characterId, programId } = ids;
  if (typeof mapId !== "string" || !Object.hasOwn(MAPS, mapId))
    throw new Error(`judgeOnSeeds: no map ${String(mapId)}`);
  if (!canSendMap(state.solvedMaps, mapId))
    throw new Error(`judgeOnSeeds: map ${mapId} is not available`);
  const character = state.team.characters.find(
    (listed) => listed.id === characterId,
  );
  if (!character)
    throw new Error(
      `judgeOnSeeds: no character ${String(characterId)} in the team`,
    );
  const chosen = mapProgramById(state.programs, programId);
  if (!chosen)
    throw new Error(
      `judgeOnSeeds: no map program ${String(programId)} on the list`,
    );
  const map = MAPS[mapId];
  const { tripPlan } = chosen.program;
  // The same in each of the twelve runs; the chest keeps everything.
  const { equipment, backpackPieces } = judgingEntry(
    tripPlan,
    state.team.chest,
    state.team.chestPieces,
    backpackCap(character, suppressedOn(mapId)),
    map,
  );
  const backpack = newBackpack();
  for (const { item, count } of equipment) backpack[item] = count;
  const program = programOf(
    state,
    expandedProgram(chosen.program, state.functions),
    character.id,
    character.skills,
    suppressedOn(mapId),
  );
  const seeds = BALANCE.judgingSeeds.map((seed) => {
    let run = newMapRun(
      map,
      seed,
      program,
      { mapId, characterId: character.id },
      {
        traits: { ...character.traits },
        skills: character.skills,
        backpack,
        gear: character.gear,
        wear: character.wear,
        backpackPieces,
        gearPieces: character.gearPieces,
        hasNatureEnergy: ARCHETYPES[character.archetypeId].hasNatureEnergy,
      },
    ).run;
    let creatureDamage = 0;
    while (!mapRunEnded(run) && run.minute < BALANCE.judgingCapMinutes) {
      run = stepMinute(run, map, program).run;
      creatureDamage = Math.max(creatureDamage, fightDamage(run));
    }
    return { result: resultOf(run), creatureDamage };
  });
  return {
    results: seeds.map((seed) => seed.result),
    equipment,
    creatureDamage: seeds.map((seed) => seed.creatureDamage),
    wholeTake: tripPlan.waitForAll === true,
  };
}

/**
 * The act of a judging for the browser's memory (D-441, D-440): the judging `judgeOnSeeds` gives for `ids`,
 * with twelve results as they are, cause and game minute included, and its record, both made from the one
 * game state it read. The game state is left the very state it got: a judging is no send (D-170, D-243) and
 * no map run of the character (D-439), and nothing of it enters the game state (D-441). It passes no game
 * time and takes no real moment; the store that runs it counts the time first (D-409). Throws as
 * `judgeOnSeeds` does.
 */
export function judgeAndRecord(
  state: GameState,
  ids: { mapId: MapId; characterId: CharacterId; programId: ProgramId },
): GameResult & { judging: Judging; record: JudgingRecord } {
  const judging = judgeOnSeeds(state, ids);
  return {
    state,
    events: [],
    judging,
    record: recordOfJudging(state, ids, judging),
  };
}
