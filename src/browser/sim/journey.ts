// A journey (D-1160): how a character of the camp sets off into a new world, how its game minutes pass
// and how it ends, by the return to the camp, by a death or by the player. The minutes are those of a
// map run (`passMinutes`), and all that belongs to the journey stands in `GameState.journey`, so that a
// manual map run and the loops beside it go on as though there were none.
import { leftCamp, returnedToCamp } from "./camp-state.js";
import { backpackCap } from "./character.js";
import { ARCHETYPES } from "./data/archetypes.js";
import { BALANCE } from "./data/balance.js";
import { noFaults, startedFaults } from "./fault-marks.js";
import { unchangedCopy } from "./function-copy.js";
import {
  countStarts,
  minutesOfRealTime,
  passMinutes,
  programOf,
  realTimePasses,
  requireMinutes,
  type GameResult,
  type Span,
} from "./game.js";
import { teamAtRunEnd } from "./gear.js";
import { workingEntries } from "./gone-parts.js";
import { journeysOpen } from "./journey-opening.js";
import { CAMP } from "./journey-tiles.js";
import { isAtCamp } from "./loop-state.js";
import { besideJourney, journeyShown } from "./outing.js";
import { expandedProgram } from "./program-functions.js";
import { mapProgramById, rowProgram, zeroCounts } from "./programs.js";
import { mixSeed } from "./random.js";
import { teamAfterDeath } from "./resurrection.js";
import { mapRunEnded } from "./run-end.js";
import { startRecord } from "./run-record.js";
import { newJourneyRun } from "./run.js";
import { requireSafeMoment } from "./safe-moment.js";
import { suppressedHere } from "./surroundings.js";
import {
  depositTrip,
  NO_TRIP_LIMITS,
  takeTrip,
  tripLoot,
  tripMissing,
} from "./trip.js";
import type {
  Character,
  CharacterId,
  Chest,
  GameJourney,
  GameState,
  JourneyPace,
  ProgramCopy,
  ProgramId,
  RunCharacter,
  Team,
  TripPlan,
} from "./types.js";

/** What of a character a journey sets off with: its own, or for a „Restart” that of the journey before. */
type Traveller = Pick<RunCharacter, "traits" | "skills">;

function requireJourney(state: GameState, name: string): GameJourney {
  if (!state.journey) throw new Error(`${name}: there is no journey`);
  return state.journey;
}

function withoutJourney(state: GameState): GameState {
  const next = { ...state };
  delete next.journey;
  return next;
}

/**
 * Sets a character off on a journey from the camp with the program `programId`, or without one with the
 * program `rowProgram` gives it; that program becomes its map program, as at a send (D-170). Every start
 * takes a new seed, from the last one and real time (D-1160). Throws while a journey stands, ended or not,
 * since one goes on at a time, for a character in the manual map run or in an earning loop, a waiting one
 * included, while the journeys are not open, and on a number that is no map program's of the list. Where
 * the program waits for its whole set and the chest is short of it, returns the very state it got, with
 * no event (D-179).
 */
export function startJourney(
  state: GameState,
  ids: { characterId: CharacterId; programId?: ProgramId },
  realMs: number,
): GameResult {
  const { characterId, programId } = ids;
  if (state.journey) throw new Error("startJourney: a journey is in progress");
  if (!journeysOpen(state.solvedMaps))
    throw new Error("startJourney: the journeys are not open");
  const character = state.team.characters.find(({ id }) => id === characterId);
  if (!character)
    throw new Error(
      `startJourney: no character ${String(characterId)} in the team`,
    );
  if (Object.hasOwn(state.loops, characterId) || !isAtCamp(state, characterId))
    throw new Error(
      `startJourney: character ${String(characterId)} is in a map run or an earning loop`,
    );
  const chosen =
    programId === undefined
      ? rowProgram(state, characterId)
      : mapProgramById(state.programs, programId);
  if (!chosen)
    throw new Error(
      `startJourney: no map program ${String(programId)} on the list`,
    );
  const copy = unchangedCopy(chosen.id, chosen.program, state.functions);
  const setOff = departed(state, character, character, copy, realMs);
  if (setOff === null) return { state, events: [] };
  const stoppedLoops = { ...state.stoppedLoops };
  delete stoppedLoops[characterId];
  return {
    state: {
      ...leftCamp(setOff.state, characterId),
      stoppedLoops,
      mapPrograms: { ...state.mapPrograms, [characterId]: chosen.id },
      lastEnteredProgram: chosen.id,
    },
    events: setOff.events,
  };
}

/**
 * The state with a new journey of `character` at minute 0, its things taken out of the chest, or null
 * where the program of `copy` waits for its whole set and the chest is short of it (D-179). A journey has
 * no cap and no list of things kept out, so the chest and the backpack alone cut „Zabierz”.
 */
function departed(
  state: GameState,
  character: Character,
  { traits, skills }: Traveller,
  copy: ProgramCopy,
  realMs: number,
): GameResult | null {
  const { team } = state;
  const { tripPlan } = copy.program;
  const seed = mixSeed(state.lastSeed, realMs);
  const { suppressed, height, missing } = measuredAtCamp(
    { traits, skills, gear: character.gear },
    seed,
    tripPlan,
    team.chest,
  );
  if (missing.length > 0) return null;
  const taken = takeTrip(
    tripPlan,
    team.chest,
    height,
    NO_TRIP_LIMITS,
    team.chestPieces,
  );
  const carriedOut = expandedProgram(copy.program, copy.functions);
  const started = newJourneyRun(
    seed,
    programOf(state, carriedOut, character.id, skills, suppressed),
    character.id,
    {
      traits,
      skills,
      backpack: taken.backpack,
      gear: character.gear,
      wear: character.wear,
      backpackPieces: taken.backpackPieces,
      gearPieces: character.gearPieces,
      hasNatureEnergy: ARCHETYPES[character.archetypeId].hasNatureEnergy,
    },
  );
  const journey: GameJourney = {
    ...started.run,
    ...startRecord(taken.backpack),
    copy,
    bringPlan: workingEntries(tripPlan.bring).map((entry) => ({ ...entry })),
    deposited: null,
    deathSettlement: null,
    ruleCounts: countStarts(zeroCounts(carriedOut)!, started.events),
    ruleFaults: noFaults(),
    farthest: 0,
    practiceFrom: character.farthestReturn,
    farthestBefore: character.farthest,
    paused: false,
    discovery: null,
    realMsCarry: 0,
  };
  return {
    state: withStartedFaults({
      ...state,
      lastSeed: seed,
      team: { ...team, chest: taken.chest, chestPieces: taken.chestPieces },
      journey,
    }),
    events: [{ kind: "journeyStarted", seed }, ...started.events],
  };
}

/**
 * What a start measures at the camp of the world of `seed` for a character that holds `holder`: the
 * skills suppressed there, the height of the backpack and what `chest` is short of the whole set
 * `tripPlan` waits for (D-179).
 */
function measuredAtCamp(
  holder: Pick<RunCharacter, "traits" | "gear" | "skills">,
  seed: number,
  tripPlan: TripPlan,
  chest: Chest,
) {
  const suppressed = suppressedHere({
    world: { seed },
    character: { at: CAMP },
  });
  const height = backpackCap(holder, suppressed);
  const missing = tripMissing(tripPlan, chest, height, NO_TRIP_LIMITS);
  return { suppressed, height, missing };
}

/**
 * Whom a „Restart” of the journey sets off: its character once the journey stops, and the traits and
 * skills it takes, those of the journey or, after a death that took everything, those the character
 * was left with (D-200).
 */
function restartOf(state: GameState, journey: GameJourney) {
  const team = teamAtJourneyStop(state, journey);
  const character = team.characters.find(
    ({ id }) => id === journey.character.id,
  )!;
  const lost = journey.deathSettlement?.kind === "progressLost";
  const traveller: Traveller = lost ? character : journey.character;
  return { team, character, traveller };
}

/**
 * What a „Restart” of the journey misses of the whole set its program waits for (D-179), empty where it
 * works: measured as `restartJourney` takes the things. The camp is forest in every world, so the world
 * of the journey that stands answers for the new one.
 */
export function journeyRestartShortage(state: GameState, journey: GameJourney) {
  const { character, traveller } = restartOf(state, journey);
  const { traits, skills } = traveller;
  return measuredAtCamp(
    { traits, skills, gear: character.gear },
    journey.world.seed,
    journey.copy.program.tripPlan,
    state.team.chest,
  ).missing;
}

/** `state` with the faults its journey begins with at minute 0, as a map run begins with its own. */
function withStartedFaults(state: GameState): GameState {
  const { ruleFaults } = startedFaults(journeyShown(state)!);
  return { ...state, journey: { ...state.journey!, ruleFaults } };
}

/**
 * The team once „Zakończ” or „Restart” stops the journey: one still going on gives its gear to its
 * character and loses its backpack (D-183), while a return or a settled death gave or took it already.
 */
function teamAtJourneyStop(state: GameState, journey: GameJourney): Team {
  if (mapRunEnded(journey)) return state.team;
  return teamAtRunEnd(
    state.team,
    journey.character.id,
    journey.character,
    false,
  );
}

/**
 * Ends the journey, going on or ended, and sets its character off from the camp anew in a new world, with
 * the copy of its program as it stands, unsaved changes included, and the skills of the journey it
 * replaces or, after a death that took everything, those the character was left with (D-200). Where the
 * program waits for its whole set and the chest is short of it, returns the very state it got (D-179).
 */
export function restartJourney(state: GameState, realMs: number): GameResult {
  const journey = requireJourney(state, "restartJourney");
  const { team, character, traveller } = restartOf(state, journey);
  const setOff = departed(
    { ...withoutJourney(state), team },
    character,
    traveller,
    journey.copy,
    realMs,
  );
  if (setOff === null) return { state, events: [] };
  return {
    state: setOff.state,
    events: [{ kind: "journeyEnded" }, ...setOff.events],
  };
}

/**
 * Ends the journey and brings its character back to the camp: after a return to it with the satiety and
 * the nature energy of the end of the journey, otherwise with those it set off with (D-1010).
 */
export function endJourney(state: GameState): GameResult {
  const journey = requireJourney(state, "endJourney");
  const back = journey.completion
    ? returnedToCamp(state, journey.character.id, journey)
    : state;
  return {
    state: {
      ...withoutJourney(back),
      team: teamAtJourneyStop(state, journey),
    },
    events: [{ kind: "journeyEnded" }],
  };
}

/** Pauses or resumes the journey, as `setPaused` does a map run; without a journey nothing changes. */
export function setJourneyPaused(
  state: GameState,
  paused: boolean,
): GameResult {
  const { journey } = state;
  if (!journey) return { state, events: [] };
  const discovery = paused ? journey.discovery : null;
  return {
    state: { ...state, journey: { ...journey, paused, discovery } },
    events: [],
  };
}

/**
 * Sets the pace of journeys, with or without one going on, and nothing else, as `setPace` does for the
 * maps. Throws on a pace outside the data's list.
 */
export function setJourneyPace(
  state: GameState,
  pace: JourneyPace,
): GameResult {
  if (!(BALANCE.journeyPaces as readonly unknown[]).includes(pace))
    throw new Error(
      `setJourneyPace: ${String(pace)} is not a pace of a journey of the data`,
    );
  return { state: { ...state, journeyPace: pace }, events: [] };
}

/** Passes real time to the journey at its own pace, as `passRealTime` does to a map run. */
export function passJourneyTime(state: GameState, realMs: number): GameResult {
  const { journey } = state;
  if (
    !journey ||
    mapRunEnded(journey) ||
    journey.paused ||
    !realTimePasses(realMs)
  )
    return { state, events: [] };
  const { minutes, realMsCarry } = minutesOfRealTime(
    { realMsCarry: journey.realMsCarry, pace: state.journeyPace },
    realMs,
  );
  const result = advanceJourney(
    { ...state, journey: { ...journey, realMsCarry } },
    minutes,
  );
  const after = result.state.journey!;
  const stopped =
    mapRunEnded(after) ||
    result.events.some((event) => event.kind === "discovered");
  return stopped
    ? {
        state: { ...result.state, journey: { ...after, realMsCarry: 0 } },
        events: result.events,
      }
    : result;
}

/**
 * A span of game minutes of the journey, also while paused, as `advanceMinutes` gives it for a map run: a
 * discovery stops it in the pause, and the return to the camp or a death ends the journey. The return
 * brings „Wynieś” to the chest and the gear to the character in its own minute; it solves no map and pays
 * no practice. A death stays unsettled here, since this function knows no real time.
 */
export function advanceJourney(
  state: GameState,
  minutes: number,
): GameResult & Span["fought"] {
  requireMinutes("advanceJourney", minutes);
  const { journey } = state;
  if (!journey || mapRunEnded(journey) || minutes === 0)
    return { state, events: [] };
  const span = passMinutes(journeyShown(state)!, journey, null, minutes);
  const { ruleCounts } = span.state;
  const after: GameJourney = {
    ...journey,
    ...span.run,
    ...span.record,
    copy: span.copy,
    ruleCounts: ruleCounts!,
    ruleFaults: span.state.ruleFaults,
    farthest: Math.max(journey.farthest, span.farthest),
    ...(span.revealed && {
      discovery: span.revealed,
      paused: !mapRunEnded(span.run),
    }),
  };
  const passed = besideJourney(state, span.state);
  const next = {
    ...passed,
    team: teamHavingBeen(passed.team, after),
    journey: after,
  };
  return {
    state: after.completion ? withReturnSettled(next, after) : next,
    events: span.events,
    ...span.fought,
  };
}

/** `team` with „Najdalej” of the journey's character no nearer than the journey has been (D-1531). */
function teamHavingBeen(team: Team, journey: GameJourney): Team {
  const { character, farthest } = journey;
  const held = team.characters.find(({ id }) => id === character.id)!;
  if (held.farthest >= farthest) return team;
  return {
    ...team,
    characters: team.characters.map((other) =>
      other === held ? { ...held, farthest } : other,
    ),
  };
}

/** The return settled: „Wynieś” of the start in the chest, as room allows, and the gear at the character. */
function withReturnSettled(state: GameState, journey: GameJourney): GameState {
  const { team } = state;
  const { character } = journey;
  const deposited = tripLoot(journey, team.chest, NO_TRIP_LIMITS);
  const brought = depositTrip(
    team.chest,
    team.chestPieces,
    character.backpackPieces,
    deposited,
  );
  return {
    ...state,
    team: teamAtRunEnd(
      { ...team, chest: brought.chest, chestPieces: brought.chestPieces },
      character.id,
      character,
      false,
    ),
    journey: { ...journey, deposited },
  };
}

/**
 * Settles the death of the journey at the real moment `nowMs`, once, at the price of a death on a map
 * (D-190): called by whoever knows real time, after the minutes that brought it. With no journey, no death
 * or a death settled, returns the very state it got; an unsafe `nowMs` is a RangeError.
 */
export function settleJourneyDeath(
  state: GameState,
  nowMs: number,
): GameResult {
  const { journey } = state;
  if (!journey?.death || journey.deathSettlement) return { state, events: [] };
  requireSafeMoment(nowMs, "settleJourneyDeath");
  const died = state.team.characters.find(
    ({ id }) => id === journey.character.id,
  )!;
  const { team, settlement } = teamAfterDeath(
    state.team,
    died,
    {},
    nowMs,
    journey.character,
  );
  return {
    state: {
      ...state,
      team,
      journey: { ...journey, deathSettlement: settlement },
    },
    events: [],
  };
}
