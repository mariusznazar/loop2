import { leftCamp, newCamp, returnedToCamp } from "./camp-state.js";
import { backpackCap, newGear, newGearPieces, newTraits } from "./character.js";
import { rulesOfRound } from "./combat-rules.js";
import {
  faultSearch,
  faultsAfterMinute,
  faultsAtRunEnd,
  noFaults,
  rejudgedFaults,
  startedFaults,
} from "./fault-marks.js";
import { withFirstRuleWritten } from "./first-rule.js";
import {
  copyWithProgram,
  unchangedCopy,
  usableInCopy,
} from "./function-copy.js";
import { teamAtRunEnd, teamAtRunStop } from "./gear.js";
import { workingEntries } from "./gone-parts.js";
import { understandingCounts } from "./knowledge-seen.js";
import {
  teamAfterDeath,
  teamAfterFirstCompletion,
  withUsesAt,
} from "./resurrection.js";
import { requireSafeMoment } from "./safe-moment.js";
import { newSkills, paidPractice } from "./skills.js";
import { suppressedHere, suppressedOn } from "./surroundings.js";
import { depositTrip, takeTrip, tripLoot } from "./trip.js";
import { waitsForWholeSet } from "./waiting-loop.js";
import { newWear } from "./wear.js";
import { drawLayout } from "./layout.js";
import {
  ARCHETYPES,
  type ArchetypeId,
  CREATED_ARCHETYPE,
} from "./data/archetypes.js";
import type { SkillId } from "./data/skills.js";
import {
  archetypeInTeam,
  discover,
  type Discovered,
  holdsRuleWith,
  newUnderstanding,
  programInRepertoire,
  repertoireThrough,
  unmetFigure,
} from "./understanding.js";
import { BALANCE, INITIAL_SEED } from "./data/balance.js";
import { MAPS, type MapId } from "./data/maps.js";
import { type MapDef } from "./data/map-defs.js";
import { checkProgram } from "./program-check.js";
import {
  emptyProgram,
  FIRST_PROGRAM_NAME,
  reconcileWritten,
  mapProgramById,
  rowProgram,
  teamProgram,
  withCopyReplaced,
  withSavedProgram,
  zeroCounts,
} from "./programs.js";
import { expandedProgram } from "./program-functions.js";
import { mapRun } from "./outing.js";
import { programById } from "./program-lookup.js";
import { withRecipe } from "./map-recipe.js";
import { mixSeed } from "./random.js";
import { tilesToCamp } from "./journey-tiles.js";
import { withPracticeCounted } from "./journey-records.js";
import { isOnJourney } from "./loop-state.js";
import { mapRunEnded } from "./run-end.js";
import { nextRecord, recordOf, startRecord } from "./run-record.js";
import {
  finishMinute,
  minuteBeforePick,
  newMapRun,
  type GameEvent,
} from "./run.js";
import type { TurnGear } from "./combat.js";
import type {
  ArchetypeFigure,
  Character,
  CharacterId,
  CharacterSkills,
  GameMapRun,
  GameState,
  MapRun,
  OutingRun,
  Pace,
  Program,
  ProgramCopy,
  ProgramId,
  RuleId,
  RunCharacter,
  RunRecord,
  Team,
  Understanding,
} from "./types.js";
import type { Traits } from "./data/traits.js";
import { withFirstTools } from "./first-tools.js";

/** What every state-changing function of the game returns. */
export type GameResult = { state: GameState; events: GameEvent[] };

/** The gear each turn of a resolved fight left, where one was resolved; else no field. */
type Fought = { gearAfterTurns?: TurnGear[] };

const MS_PER_SECOND = 1000;

function mapOf(mapId: MapId): MapDef {
  return MAPS[mapId];
}

/** Whether a map's prerequisite maps are all in this game's solved-map record. */
export function canSendMap(
  solvedMaps: readonly MapId[],
  mapId: MapId,
): boolean {
  const prerequisite = mapOf(mapId).opensAfter;
  return (
    prerequisite === undefined || solvedMaps.includes(prerequisite as MapId)
  );
}

function requireRun(state: GameState, name: string): GameMapRun {
  const run = mapRun(state);
  if (!run) throw new Error(`${name}: there is no map run`);
  return run;
}

/** The rules whose action started in `event`: in a round of a fight the acting one and the defending one. */
function startedRules(event: GameEvent): readonly RuleId[] {
  if (event.kind === "activityStarted")
    return event.activity.kind === "rule" ? [event.activity.ruleId] : [];
  if (event.kind !== "combatExchange") return [];
  return rulesOfRound(event.exchange);
}

/** Consume starts once; waits and finishes have no firing to count. Inputs stay unchanged. */
export function countStarts<Counts extends GameState["ruleCounts"]>(
  counts: Counts,
  events: readonly GameEvent[],
): Counts {
  if (counts === null) return counts;
  let next = counts;
  for (const id of events.flatMap(startedRules)) {
    if (!Object.hasOwn(next, id)) continue;
    if (next === counts) next = { ...counts };
    next[id] += 1;
  }
  return next;
}

/**
 * The program `program`, with the rules of its functions in their places (`expandedProgram`), as the
 * character `characterId` can carry it out with `skills` where `suppressed` is suppressed: reduced
 * to the repertoire of its archetype over the game's Understanding, less those skills, none by
 * default (D-120). A rule outside it is passed over and stays in the copy; a character the team
 * does not list takes `CREATED_ARCHETYPE`.
 */
export function programOf(
  state: GameState,
  program: Program,
  characterId: CharacterId,
  skills: CharacterSkills | undefined,
  suppressed: readonly SkillId[] = [],
): Program {
  return programInRepertoire(
    program,
    repertoireThrough(
      state.understanding,
      [archetypeInTeam(state, characterId)],
      skills,
      suppressed,
    ),
  );
}

/**
 * The figure a map run of `map` with `seed` carries: that of the data of the map, on the tile the run
 * enters on, while `understanding` does not hold its archetype; a later run carries none (D-543).
 */
function figureToMeet(
  understanding: Understanding,
  map: MapDef,
  seed: number,
): ArchetypeFigure | null {
  const figure = unmetFigure(map, understanding.archetypes);
  if (figure === null) return null;
  return {
    archetype: figure.archetype,
    at: drawLayout(map, seed).entrance,
  };
}

/**
 * Starts a new map run at minute 0 carrying out `copy`, taking its equipment out of the chest
 * (D-179, D-189). It records at the start whether the completion will pay practice (D-489) and
 * return a use of the resurrection (D-190), so that the run stays judged so to its end, on the
 * screen after it and after a load, and a restart after the first completion pays no practice
 * (D-214).
 */
function startRun(
  state: GameState,
  mapId: MapId,
  characterId: CharacterId,
  seed: number,
  traits: Traits,
  copy: ProgramCopy,
): GameResult {
  const listed = state.team.characters.find(
    (character) => character.id === characterId,
  )!;
  // The state at this start settles what the run's completion returns and pays (D-214).
  const solvedMapRun = state.solvedMaps.includes(mapId);
  const characterCompletedMap = listed.completedMaps.includes(mapId);
  const skills = state.run?.character.skills ?? listed.skills;
  const equipment = takeTrip(
    copy.program.tripPlan,
    state.team.chest,
    backpackCap({ traits, gear: listed.gear, skills }, suppressedOn(mapId)),
    mapOf(mapId),
    state.team.chestPieces,
  );
  const carriedOut = expandedProgram(copy.program, copy.functions);
  const started = newMapRun(
    mapOf(mapId),
    seed,
    programOf(state, carriedOut, characterId, skills, suppressedOn(mapId)),
    { mapId, characterId },
    {
      traits,
      skills,
      backpack: equipment.backpack,
      gear: listed.gear,
      wear: listed.wear,
      backpackPieces: equipment.backpackPieces,
      gearPieces: listed.gearPieces,
      hasNatureEnergy: ARCHETYPES[listed.archetypeId].hasNatureEnergy,
      figure: figureToMeet(state.understanding, mapOf(mapId), seed),
    },
  );
  return {
    state: startedFaults({
      ...state,
      ruleCounts: countStarts(zeroCounts(carriedOut), started.events),
      countsProgram: null,
      team: {
        ...state.team,
        chest: equipment.chest,
        chestPieces: equipment.chestPieces,
      },
      run: {
        ...started.run,
        copy,
        // Frozen without its gone positions, which nothing brings (D-547).
        bringPlan: workingEntries(copy.program.tripPlan.bring).map((entry) => ({
          ...entry,
        })),
        ...startRecord(equipment.backpack),
        deposited: null,
        solvedMapRun,
        characterCompletedMap,
        pausedForTutorial: false,
        deathSettlement: null,
        completionSettlement: null,
      },
      paused: false,
      discovery: null,
      realMsCarry: 0,
    }),
    events: [{ kind: "mapRunStarted", seed }, ...started.events],
  };
}

/**
 * The game as it stands before anything is done. `madeAtMs` is the real moment the page made the
 * game, kept as it is and read by nothing in the simulation (D-04, D-441); one that is no safe
 * integer is a RangeError, since the load would refuse such a game (D-386).
 */
export function newGame(madeAtMs = 0): GameState {
  requireSafeMoment(madeAtMs, "newGame");
  return {
    programs: [
      {
        id: 1,
        name: FIRST_PROGRAM_NAME,
        kind: "map",
        program: emptyProgram(),
        contentRevision: 0,
      },
    ],
    nextProgramId: 2,
    mapPrograms: {},
    campPrograms: {},
    lastEnteredProgram: null,
    understanding: newUnderstanding(),
    knowledgeSeen: understandingCounts(newUnderstanding()),
    ruleCounts: null,
    countsProgram: null,
    ruleFaults: noFaults(),
    team: {
      characters: [],
      chest: { pieces: {} },
      chestPieces: [],
      resurrectionUsesSpent: 0,
      resurrectionNextReturnAtMs: null,
    },
    nextCharacterId: 1,
    run: null,
    lastSeed: INITIAL_SEED,
    paused: false,
    solvedMaps: [],
    pace: 1,
    journeyPace: 1,
    discovery: null,
    realMsCarry: 0,
    loops: {},
    stoppedLoops: {},
    awayReport: [],
    saveTimeMs: null,
    madeAtMs,
    hints: { shown: [], restored: false },
    toolsLeftBy: [],
    camp: newCamp(),
  };
}

/**
 * Within a map run, replaces the copy the map run carries out, checked against the run's map (D-990). The
 * running activity is left as it is, and the copy takes effect when the character next picks a
 * rule. A function of the player's list that the program uses for the first time enters the copy as it
 * is saved now (D-164). A copy that differs from the one before it resets the streak and the count of beaten
 * attacks of a map run not ended, a streak above zero being returned as one event of its loss.
 * It differs where its counters of identities do, or its rule groups do, judged on the rules with the
 * values of the uses written in (`sameRules`): each whole and in their order — a group's identity, name,
 * condition and rules, each rule with its identity, condition and action. So a renamed group or a change
 * of the counters alone resets them too, and a value of a use that no rule of its function reads resets
 * nothing; the trip plan is no part of it.
 *
 * Without a map run, replaces the content of the program `teamProgram` gives, checked against the
 * resources of every map, and reconciles the counts that stand beside it.
 */
export function setProgram(state: GameState, program: Program): GameResult {
  const run = state.run;
  if (run) {
    const { copy } = run;
    const usable = usableInCopy(copy, state.functions);
    const checked = checkProgram(program, run, copy.program, "map", usable);
    return withCopyReplaced(state, run, copyWithProgram(copy, checked, usable));
  }
  const edited = teamProgram(state);
  const { functions } = state;
  const checked = checkProgram(program, null, edited.program, "map", functions);
  return withSavedProgram(state, edited, checked);
}

/**
 * The name a character created from `text` takes: the text without white space at its start and
 * end, or null where nothing is left, a name that creates no character.
 */
export function characterName(text: string): string | null {
  const name = text.trim();
  return name === "" ? null : name;
}

/**
 * Creates a character named `name`, trimmed as `characterName` gives it, of `archetype` (the one a
 * new character makes where none is given), at the end of the team's list, with an empty gear. It
 * brings no resurrection of its own: the team's is shared. Throws on a name that is empty once
 * trimmed, and on an archetype the Understanding does not hold.
 */
export function createCharacter(
  state: GameState,
  name: string,
  archetype: ArchetypeId = CREATED_ARCHETYPE,
): GameResult {
  const trimmed = typeof name === "string" ? characterName(name) : null;
  if (trimmed === null) throw new Error("createCharacter: the name is empty");
  if (!state.understanding.archetypes.includes(archetype))
    throw new Error(`createCharacter: the archetype ${archetype} is not known`);
  const character: Character = {
    id: state.nextCharacterId,
    name: trimmed,
    archetypeId: archetype,
    traits: newTraits(),
    skills: newSkills(ARCHETYPES[archetype].predispositions),
    generation: 1,
    gear: newGear(),
    gearPieces: newGearPieces(),
    changedSlots: [],
    judgingResets: 0,
    wear: newWear(),
    completedMaps: [],
    farthest: 0,
    farthestReturn: 0,
  };
  return {
    state: {
      ...state,
      team: {
        ...state.team,
        characters: [...state.team.characters, character],
      },
      nextCharacterId: state.nextCharacterId + 1,
    },
    events: [],
  };
}

/**
 * Sends a character of the team to a map with the program `programId`, or without one with the
 * program `rowProgram` gives that character (D-170). The new map run starts at minute 0, seeded from
 * the last seed and real time. That program becomes the character's map program and the last entered
 * one, and the character's entry of `stoppedLoops` is cleared. Throws while a map run
 * is in progress, so one map run goes on at a time, for a character in an earning loop or on a journey,
 * and on a number that is no map program's of the list. Where the program waits for its whole set and
 * the chest is short of it, returns the very state it got, with no event (D-179).
 */
export function send(
  state: GameState,
  ids: { mapId: MapId; characterId: CharacterId; programId?: ProgramId },
  realMs: number,
): GameResult {
  if (state.run) throw new Error("send: a map run is in progress");
  const { mapId, characterId, programId } = ids;
  if (typeof mapId !== "string" || !Object.hasOwn(MAPS, mapId))
    throw new Error(`send: no map ${String(mapId)}`);
  if (!canSendMap(state.solvedMaps, mapId))
    throw new Error(`send: map ${mapId} is not available`);
  const sent = state.team.characters.find(
    (character) => character.id === characterId,
  );
  if (!sent)
    throw new Error(`send: no character ${String(characterId)} in the team`);
  if (Object.hasOwn(state.loops, characterId))
    throw new Error(
      `send: character ${String(characterId)} is in an earning loop`,
    );
  if (isOnJourney(state, characterId))
    throw new Error(`send: character ${String(characterId)} is on a journey`);
  const chosen =
    programId === undefined
      ? rowProgram(state, characterId)
      : mapProgramById(state.programs, programId);
  if (!chosen)
    throw new Error(`send: no map program ${String(programId)} on the list`);
  if (waitsForWholeSet(chosen.program, state.team.chest, sent, mapId))
    return { state, events: [] };
  const seed = mixSeed(state.lastSeed, realMs);
  const stoppedLoops = { ...state.stoppedLoops };
  delete stoppedLoops[characterId];
  return startRun(
    {
      ...leftCamp(state, characterId),
      lastSeed: seed,
      stoppedLoops,
      mapPrograms: { ...state.mapPrograms, [characterId]: chosen.id },
      lastEnteredProgram: chosen.id,
    },
    mapId,
    characterId,
    seed,
    { ...sent.traits },
    unchangedCopy(chosen.id, chosen.program, state.functions),
  );
}

/**
 * What a restart of the map run `run` of `state` starts from: the team as the map run stops, and the
 * holder of the backpack it measures a whole set at (D-179): the run's traits with the gear the
 * character then holds and with the skills the new run takes, those of the run it replaces or, after a
 * death that took everything, those the character was left with (D-200); no holder where the team does
 * not list the character.
 */
export function teamAndHolderAtRestart(
  state: GameState,
  run: GameMapRun,
): {
  team: Team;
  holder: Pick<RunCharacter, "traits" | "gear" | "skills"> | undefined;
} {
  const team = teamAtRunStop(state);
  const character = team.characters.find(
    (listed) => listed.id === run.character.id,
  );
  return {
    team,
    holder: character && {
      traits: run.character.traits,
      gear: character.gear,
      skills:
        run.deathSettlement?.kind === "progressLost"
          ? character.skills
          : run.character.skills,
    },
  };
}

/**
 * Ends the map run and starts a new one of the same map, character, traits and seed, carrying out
 * the copy record of the run it replaces as it is, unsaved changes included, with every count from
 * zero. A run ended before its completion and a death gives its gear to the character first, and
 * the new run starts with the character's gear (D-183). The new run takes the skills of the run it
 * replaces, and the repertoire with them; after a death that took everything, the skills the team's
 * character was left with, since the death's loss stands in the team and not in the run. Where the copy's
 * program waits for its whole set and the chest as it stands, the map run's things not in it, is short
 * of it, returns the very state it got, with no event (D-179).
 */
export function restart(state: GameState): GameResult {
  const run = requireRun(state, "restart");
  const lost = run.deathSettlement?.kind === "progressLost";
  const { team, holder } = teamAndHolderAtRestart(state, run);
  if (waitsForWholeSet(run.copy.program, state.team.chest, holder!, run.mapId))
    return { state, events: [] };
  const started = startRun(
    // With no map run standing, the start reads the character's skills from the team.
    lost ? { ...state, team, run: null } : { ...state, team },
    run.mapId,
    run.character.id,
    run.seed,
    run.character.traits,
    run.copy,
  );
  return {
    state: started.state,
    events: [{ kind: "mapRunEnded" }, ...started.events],
  };
}

/**
 * Ends the map run and drops its copy. The counts are reconciled against the copy's program, which
 * they then stand beside: a rule of the program keeps the count of the copy's rule of the same
 * identity where the two have the same condition and action, else it stands at 0, whatever group or
 * place either holds; where the program is gone the counts are cleared. A run ended before its
 * completion and a death gives its gear to the character, and its carried items are lost (D-183);
 * at a completion the gear and the bring list went already. The entries of the faults stand as marks
 * beside that program, judged by its saved rules, and go with it (D-305). A completed run also
 * gives the camp its satiety and nature energy.
 */
export function end(state: GameState): GameResult {
  const run = requireRun(state, "end");
  const owner = programById(state.programs, run.copy.programId);
  const back = run.completion
    ? returnedToCamp(state, run.character.id, run)
    : state;
  return {
    state: rejudgedFaults({
      ...back,
      team: teamAtRunStop(state),
      ruleCounts: owner
        ? reconcileWritten(state.ruleCounts, run.copy, {
            program: owner.program,
            functions: state.functions,
          })
        : null,
      countsProgram: owner ? owner.id : null,
      ruleFaults: owner
        ? faultsAtRunEnd(state.ruleFaults.rules, run)
        : noFaults(),
      run: null,
      paused: false,
      discovery: null,
      realMsCarry: 0,
    }),
    events: [{ kind: "mapRunEnded" }],
  };
}

/**
 * Pauses or resumes the map run in progress; without one, nothing changes. Resuming is the player
 * moving on, so what the last game minute of a discovery revealed is cleared with it, and so is the
 * mark of a map run begun paused for the tutorial, which a later „Pauza” does not set again.
 */
export function setPaused(state: GameState, paused: boolean): GameResult {
  if (!state.run) return { state, events: [] };
  const run = mapRun(state);
  const resumed = !paused && {
    discovery: null,
    ...(run?.pausedForTutorial && {
      run: { ...run, pausedForTutorial: false },
    }),
  };
  return { state: { ...state, paused, ...resumed }, events: [] };
}

/**
 * Sets the pace the player picked and nothing else: not the pause, the discovery held or the
 * carried real time, with or without a map run. Throws on a pace outside the data's list.
 */
export function setPace(state: GameState, pace: Pace): GameResult {
  if (!(BALANCE.paces as readonly unknown[]).includes(pace))
    throw new Error(`setPace: ${String(pace)} is not a pace of the data`);
  return { state: { ...state, pace }, events: [] };
}

/**
 * Settles the death of the map run at the real moment `nowMs`, once, as `teamAfterDeath` does for a
 * manual map run, which has no earning loop and so no practice gathered at one (D-190, D-145).
 * Called by whoever knows real time, never by the functions that pass game time. With no map run,
 * no death or a death settled, returns the very state it got, without reading `nowMs`; otherwise a
 * `nowMs` that is no safe integer, or whose moment of the clock is beyond the safe integers, is a
 * RangeError.
 */
export function settleDeath(state: GameState, nowMs: number): GameResult {
  const run = mapRun(state);
  if (!run?.death || run.deathSettlement) return { state, events: [] };
  requireSafeMoment(nowMs, "settleDeath");
  const died = state.team.characters.find(
    (character) => character.id === run.character.id,
  )!;
  const settled = teamAfterDeath(state.team, died, {}, nowMs, run.character);
  return {
    state: {
      ...state,
      team: settled.team,
      run: { ...run, deathSettlement: settled.settlement },
    },
    events: [],
  };
}

/**
 * Settles the completion of the map run at the real moment `nowMs`, once, as `settleDeath` settles
 * a death. A completion of a map the account had not solved when the run started (D-189) returns
 * one use of the team's resurrection where one is spent, and leaves a full stock as it is, as
 * `teamAfterFirstCompletion` gives it; the run holds which it was. With no map run, no
 * completion, a completion of a solved map or a completion settled, returns the very state it got,
 * without reading `nowMs`; otherwise an unsafe `nowMs`, or a moment of the clock beyond the safe
 * integers, is a RangeError.
 */
export function settleCompletion(state: GameState, nowMs: number): GameResult {
  const run = mapRun(state);
  if (!run?.completion || run.solvedMapRun || run.completionSettlement)
    return { state, events: [] };
  requireSafeMoment(nowMs, "settleCompletion");
  const settled = teamAfterFirstCompletion(state.team, nowMs);
  return {
    state: {
      ...state,
      team: settled.team,
      run: { ...run, completionSettlement: settled.settlement },
    },
    events: [],
  };
}

/**
 * A copy of the state holding `nowMs` as its save time (D-248), with the uses of the team's
 * resurrection brought up to date at that moment (D-386). The document then holds the count the
 * game reckons at the saved moment, not the one the last settled death or first solving left, so a
 * count lowered in the data later refuses only a save with more uses spent at its own moment than
 * the new count; from `nowMs` on the game reckons the same uses from the copy as from the state
 * (`resurrectionAt`), by the one clock of D-190. Whoever saves applies it on the way to the saved
 * document only, so the state the view holds stays the very value it was and a comparison by
 * identity sees no change in a save. An unsafe `nowMs`, or a moment of the clock beyond the safe
 * integers, is a RangeError.
 */
export function withSaveTime(state: GameState, nowMs: number): GameState {
  requireSafeMoment(nowMs, "withSaveTime");
  return { ...state, team: withUsesAt(state.team, nowMs), saveTimeMs: nowMs };
}

/**
 * The game as made at the real moment `madeAtMs`, for a restored game (D-441): it shares that moment
 * with no other game, so a judging remembered for the game it takes the place of stays apart. An
 * unsafe moment is a RangeError.
 */
export function withMadeMoment(state: GameState, madeAtMs: number): GameState {
  requireSafeMoment(madeAtMs, "withMadeMoment");
  return { ...state, madeAtMs };
}

/** The whole game minutes of `realMs` more real milliseconds at `pace`, and the scaled rest left over. */
export function minutesOfRealTime(
  { realMsCarry, pace }: Pick<GameState, "realMsCarry" | "pace">,
  realMs: number,
): { minutes: number; realMsCarry: number } {
  const total = realMsCarry + realMs * BALANCE.gameMinutesPerRealSecond * pace;
  const minutes = Math.floor(total / MS_PER_SECOND);
  return { minutes, realMsCarry: total - minutes * MS_PER_SECOND };
}

/** Whether `realMs` is a span of real time that can pass: a finite number above zero. */
export function realTimePasses(realMs: number): boolean {
  return typeof realMs === "number" && Number.isFinite(realMs) && realMs > 0;
}

/** Refuses with a RangeError, in the name of the function `name`, a span that is no whole number from 0 up. */
export function requireMinutes(name: string, minutes: number): void {
  if (typeof minutes === "number" && Number.isInteger(minutes) && minutes >= 0)
    return;
  throw new RangeError(
    `${name}: ${String(minutes)} is not a whole number of minutes from 0 up`,
  );
}

/**
 * Passes real time to the map run in progress. Ignored without a map run, with one ended, while
 * paused, or when `realMs` is not a finite number above zero. Every whole scaled second becomes a
 * game minute and the rest carries over at the pace it was passed at; where the character dies, the
 * map run completes or a discovery pauses the game, time stops there and nothing carries over.
 */
export function passRealTime(state: GameState, realMs: number): GameResult {
  const run = mapRun(state);
  if (!run || mapRunEnded(run) || state.paused || !realTimePasses(realMs)) {
    return { state, events: [] };
  }
  const { minutes, realMsCarry } = minutesOfRealTime(state, realMs);
  const result = advanceMinutes({ ...state, realMsCarry }, minutes);
  const stopped =
    result.state.run?.death ||
    result.state.run?.completion ||
    result.events.some((event) => event.kind === "discovered");
  if (!stopped) return result;
  return { state: { ...result.state, realMsCarry: 0 }, events: result.events };
}

/**
 * A span of game minutes: the minute of D-71 repeated, also while paused. A discovery takes hold
 * between the minute's last effect and the pick, so the pick that ends the minute is made from the
 * copy and the Understanding as they then stand; at the first chill, where the copy holds no rule
 * with the action "Eksploruj", the rule "Zawsze → Eksploruj" enters the copy, its base and the
 * copy's program while it is on the list, and no other program (`withFirstRuleWritten`). The span
 * stops at the character's death or at the whole minute of a discovery, which leaves the game
 * paused; where the minute of a completion or a death is also a discovery's, the game holds the
 * discovery and is not paused (D-122). A map run that meets the solving condition completes once
 * the minute's discovery has taken hold, and the completion is settled in its game minute as
 * `completionSettled` gives; a death pays nothing. A death and the renewal of the resurrection at a
 * first completion stay unsettled here, since this function knows no real time: whoever passes game
 * time calls `settleDeath` and `settleCompletion`, as a saved document holding a death unsettled is
 * refused at the load (D-221).
 */
export function advanceMinutes(
  state: GameState,
  minutes: number,
): GameResult & Fought {
  requireMinutes("advanceMinutes", minutes);
  const before = mapRun(state);
  if (!before || mapRunEnded(before) || minutes === 0)
    return { state, events: [] };
  const map = mapOf(before.mapId);
  const span = passMinutes(state, before, map, minutes);
  const run = runAfterSpan(before, span);
  let next: GameState = { ...span.state, run };
  if (span.revealed)
    next = { ...next, discovery: span.revealed, paused: !mapRunEnded(run) };
  if (run.completion) next = completionSettled(next, run, map);
  return { state: next, events: span.events, ...span.fought };
}

/** What a span of game minutes leaves, before its run is put back into the game state. */
export type Span<Run extends OutingRun = MapRun> = {
  /**
   * The game state as the span left it: the counts and the entries of the faults, the Understanding
   * as its discoveries left it, and the programs where the first chill wrote its rule; its map run is
   * still the one before the span.
   */
  state: GameState;
  /** The run after the last minute of the span. */
  run: Run;
  record: RunRecord;
  copy: ProgramCopy;
  /** What the minute that stopped the span revealed; null where no discovery stopped it. */
  revealed: Understanding | null;
  events: GameEvent[];
  /** Of the last fight resolved in the span. */
  fought: Fought;
  /** The largest distance from the camp a journey was at after a minute of the span; 0 for a map run. */
  farthest: number;
};

/** A run as the state of the game holds it, with what its minutes read and count beside it. */
type HeldRun<Run extends OutingRun> = Run &
  RunRecord &
  Pick<GameMapRun, "copy" | "bringPlan">;

/**
 * The minutes of a span from the run `start` of `state`, a map run on `map` or a journey, whose `map` is
 * null and for which `state` stands as `journey.ts` lends it, each up to the pick, the discovery of
 * the minute, and the rest of the minute, until the span ends, the map run ends or a discovery stops
 * it. The program of the pick is the copy as the character can carry it out, read anew where a
 * discovery took hold and where the character stepped onto a place that suppresses other skills.
 */
export function passMinutes<Run extends OutingRun>(
  state: GameState,
  start: HeldRun<Run>,
  map: MapDef | null,
  minutes: number,
): Span<Run> {
  const events: GameEvent[] = [];
  const fought: Fought = {};
  let current = state;
  let run: Run = start;
  let record = recordOf(start);
  let copy = start.copy;
  // The rules of the functions stand in their places in all that the minutes read, the marks included.
  const carriedOut = () => expandedProgram(copy.program, copy.functions);
  let suppressed = suppressedHere(run);
  const programNow = () =>
    programOf(
      current,
      carriedOut(),
      run.character.id,
      run.character.skills,
      suppressed,
    );
  let program = programNow();
  let revealed: Understanding | null = null;
  let faults = faultSearch(state, start, carriedOut());
  let farthest = 0;
  for (let minute = 0; minute < minutes; minute += 1) {
    const stepped = minuteBeforePick(run, map);
    events.push(...stepped.events);
    const beforeUnderstanding = current.understanding;
    const found = discover(
      beforeUnderstanding,
      run,
      stepped.run,
      stepped.events,
    );
    if (found) ({ state: current, copy } = discoveryHeld(current, copy, found));
    const before = suppressed;
    suppressed = suppressedHere(stepped.run);
    if (found || suppressed !== before) program = programNow();
    // The list „Wynieś” is the one frozen at the start, whatever the copy holds now (D-179).
    const finished = finishMinute(stepped, map, program, start.bringPlan);
    if (finished.gearAfterTurns)
      fought.gearAfterTurns = finished.gearAfterTurns;
    // Collect the entire minute once in catalog order, including its attack, after the
    // earlier discovery has already informed the program used by this final phase.
    const together = finished.events.some(
      (event) =>
        event.kind === "attacked" ||
        (event.kind === "combatEnded" && event.outcome === "creatureDefeated"),
    )
      ? discover(beforeUnderstanding, run, finished.run, [
          ...stepped.events,
          ...finished.events,
        ])
      : found;
    const ending: GameEvent[] = finished.events.filter(
      (event) =>
        event.kind === "activityStarted" ||
        event.kind === "mapRunCompleted" ||
        event.kind === "returnedToCamp",
    );
    events.push(...finished.events.filter((event) => !ending.includes(event)));
    // A journey goes over no map, so it gives no recipe (D-1006).
    const given =
      map &&
      withRecipe(
        finished.run,
        map,
        together?.understanding ?? current.understanding,
        together?.revealed ?? null,
      );
    const shown = given ?? together;
    if (shown) {
      current = { ...current, understanding: shown.understanding };
      revealed = shown.revealed;
      events.push({
        kind: "discovered",
        minute: finished.run.minute,
        ...revealed,
      });
    }
    events.push(...ending);
    record = nextRecord(record, run, finished.run);
    run = withPracticeCounted(run, finished.run);
    // Read after every minute, so that a span does not skip a tile the character stood on.
    if ("world" in run)
      farthest = Math.max(farthest, tilesToCamp(run.character.at));
    if (revealed) {
      const left = withFirstTools(
        current,
        revealed.archetypes,
        run.pieceRandom,
      );
      current = left.state;
      run = { ...run, pieceRandom: left.pieceRandom };
    }
    const counted = countStarts(current.ruleCounts, [
      ...stepped.events,
      ...finished.events,
    ]);
    current = { ...current, ruleCounts: counted };
    ({ state: current, search: faults } = faultsAfterMinute(
      current,
      run,
      carriedOut(),
      faults,
    ));
    if (mapRunEnded(run) || revealed) break;
  }
  return {
    state: current,
    run,
    record,
    copy,
    revealed,
    events,
    fought,
    farthest,
  };
}

/**
 * The discovery of a minute taking hold before its pick: what it revealed enters the Understanding,
 * and at the first chill, where the copy holds no rule with the action "Eksploruj", the game writes
 * the rule "Zawsze → Eksploruj" as `withFirstRuleWritten` gives it.
 */
function discoveryHeld(
  state: GameState,
  copy: ProgramCopy,
  found: Discovered,
): { state: GameState; copy: ProgramCopy } {
  const understood = { ...state, understanding: found.understanding };
  return found.chill && !holdsRuleWith(copy, "explore")
    ? withFirstRuleWritten(understood, copy)
    : { state: understood, copy };
}

/** The map run `start` after the span: its last minute with the record, the copy and the marks the span kept. */
function runAfterSpan(start: GameMapRun, span: Span): GameMapRun {
  return {
    ...span.run,
    ...span.record,
    copy: span.copy,
    bringPlan: start.bringPlan,
    deposited: null,
    solvedMapRun: start.solvedMapRun,
    characterCompletedMap: start.characterCompletedMap,
    // A game minute has passed, so the map run has left the pause of its first one.
    pausedForTutorial: false,
    deathSettlement: null,
    completionSettlement: null,
  };
}

/**
 * The completion of `run` settled in its game minute, each step on the state the step before left:
 * the bring list deposited into the chest (D-189), the gear and the counts of blows the run left
 * given to the character (D-183, D-145), the map solved, and practice paid (D-489).
 */
function completionSettled(
  state: GameState,
  run: GameMapRun,
  map: MapDef,
): GameState {
  const deposited = withTripDeposited(state, run, map);
  const geared = withGearReturned(deposited, run);
  const solved = withMapSolved(geared, run.mapId);
  return withPracticePaid(solved, run);
}

/** The bring list clipped as every completion clips it, deposited into the chest and held by the run (D-189). */
function withTripDeposited(
  state: GameState,
  run: GameMapRun,
  map: MapDef,
): GameState {
  const deposited = tripLoot(run, state.team.chest, map);
  const brought = depositTrip(
    state.team.chest,
    state.team.chestPieces,
    run.character.backpackPieces,
    deposited,
  );
  return {
    ...state,
    team: {
      ...state.team,
      chest: brought.chest,
      chestPieces: brought.chestPieces,
    },
    run: { ...run, deposited },
  };
}

/** The gear and the counts of blows the map run left, the character's whatever the bring list and the exit cap (D-183, D-145). */
function withGearReturned(state: GameState, run: GameMapRun): GameState {
  return {
    ...state,
    team: teamAtRunEnd(state.team, run.character.id, run.character, false),
  };
}

/** The map among the solved maps of the game, once. */
function withMapSolved(state: GameState, mapId: MapId): GameState {
  return state.solvedMaps.includes(mapId)
    ? state
    : { ...state, solvedMaps: [...state.solvedMaps, mapId] };
}

/**
 * The practice of the run paid to its character, with the map among the maps it completed, only for
 * a run not marked `characterCompletedMap`: the mark set at the start settles it (D-489, D-214).
 */
function withPracticePaid(state: GameState, run: GameMapRun): GameState {
  if (run.characterCompletedMap) return state;
  return {
    ...state,
    team: {
      ...state.team,
      characters: state.team.characters.map((character) =>
        character.id === run.character.id
          ? {
              ...character,
              completedMaps: [...character.completedMaps, run.mapId],
              skills: paidPractice(character.skills, run.practice),
            }
          : character,
      ),
    },
  };
}
