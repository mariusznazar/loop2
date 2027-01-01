import {
  campCharacterMinute,
  campFrame,
  campFrameOver,
  campFrameState,
  campMinuteStarts,
  campWaitingMinute,
} from "./camp-minutes.js";
import { leftCamp, returnedToCamp } from "./camp-state.js";
import { backpackCap } from "./character.js";
import { ARCHETYPES } from "./data/archetypes.js";
import { BALANCE } from "./data/balance.js";
import { MAPS, type MapId } from "./data/maps.js";
import { programOf, type GameResult } from "./game.js";
import { teamAfterDeath } from "./resurrection.js";
import { isAtCamp, runOfLoop } from "./loop-state.js";
import { mapRunEnded } from "./run-end.js";
import { plainProgram } from "./program-functions.js";
import { mapProgramById, rowProgram } from "./programs.js";
import { mixSeed, nextSeed } from "./random.js";
import { requireSafeMoment } from "./safe-moment.js";
import { newMapRun, stepMinute, type GameEvent } from "./run.js";
import { paidPractice, sumPractice } from "./skills.js";
import { teamAtRunEnd } from "./gear.js";
import { workingEntries } from "./gone-parts.js";
import { depositTrip, takeTrip, tripLoot } from "./trip.js";
import {
  waitedInReport,
  waitsForWholeSet,
  wholeSetCheck,
  type WholeSetCheck,
} from "./waiting-loop.js";
import { suppressedOn } from "./surroundings.js";
import type {
  AwayReportLine,
  Character,
  CharacterId,
  Chest,
  EarningLoop,
  GameState,
  LoopStage,
  LoopWait,
  MapRun,
  Practice,
  Program,
  ProgramId,
  Team,
} from "./types.js";
import type { ItemId } from "./data/items.js";
import type { Piece } from "./pieces.js";

/** What `advanceLoopRun` returns: the usual result and how many game minutes passed. */
export type LoopAdvance = GameResult & { passed: number };

/** The earning loop of a character the team lists, or undefined. */
function loopOf(
  state: GameState,
  characterId: CharacterId,
): { loop: EarningLoop; character: Character } | undefined {
  if (!Object.hasOwn(state.loops, characterId)) return undefined;
  const loop = state.loops[characterId];
  const character = state.team.characters.find(
    (listed) => listed.id === characterId,
  );
  return loop && character ? { loop, character } : undefined;
}

/** The state with the earning loop of `characterId` replaced, or dropped where `loop` is null. */
function withLoop(
  state: GameState,
  characterId: CharacterId,
  loop: EarningLoop | null,
): GameState {
  const loops = { ...state.loops };
  if (loop) loops[characterId] = loop;
  else delete loops[characterId];
  return { ...state, loops };
}

/**
 * A map run of an earning loop at minute 0 (D-241, D-249): the program of the earning loop reduced to the
 * repertoire of the run's skills on its map (D-120), the skills and traits those of the team's `character` now, the
 * equipment the take list takes from the chest as it stands, whether the map is solved or not, with the
 * pieces that came first to the chest for the kinds kept piece by piece (D-474), the
 * gear the game keeps at the character, whole and apart from the chest (D-452), and the character's
 * counts of blows (D-145). The map run is not marked, and nothing is discovered, counted or reported
 * by it.
 */
function beginRun(
  state: GameState,
  program: Program,
  mapId: MapId,
  character: Character,
  seed: number,
  chest: Chest,
  chestPieces: readonly Piece[],
): { run: MapRun; chest: Chest; chestPieces: Piece[] } {
  const map = MAPS[mapId];
  const traits = { ...character.traits };
  const equipment = takeTrip(
    program.tripPlan,
    chest,
    backpackCap(character, suppressedOn(mapId)),
    map,
    chestPieces,
  );
  const started = newMapRun(
    map,
    seed,
    programOf(
      state,
      program,
      character.id,
      character.skills,
      suppressedOn(mapId),
    ),
    { mapId, characterId: character.id },
    {
      traits,
      skills: character.skills,
      backpack: equipment.backpack,
      gear: character.gear,
      wear: character.wear,
      backpackPieces: equipment.backpackPieces,
      gearPieces: character.gearPieces,
      hasNatureEnergy: ARCHETYPES[character.archetypeId].hasNatureEnergy,
    },
  );
  return {
    run: started.run,
    chest: equipment.chest,
    chestPieces: equipment.chestPieces,
  };
}

/**
 * The next map run of an earning loop, or the wait before it where the chest lacks a part of the whole
 * set of the program (D-179); a loop that waits takes nothing from the chest.
 */
function runOrWait(
  state: GameState,
  program: Program,
  character: Character,
  wait: LoopWait,
): { stage: LoopStage; team: Team } {
  const { team } = state;
  const { mapId, seed } = wait;
  if (waitsForWholeSet(program, team.chest, character, mapId))
    return { stage: { run: null, waiting: wait }, team };
  const { run, chest, chestPieces } = beginRun(
    state,
    program,
    mapId,
    character,
    seed,
    team.chest,
    team.chestPieces,
  );
  return { stage: { run }, team: { ...team, chest, chestPieces } };
}

/**
 * Puts the character `ids.characterId` into an earning loop on a map `ids.mapId` it has completed
 * itself (D-490): the first
 * map run, seeded from the last seed and `realMs` as a send is, which becomes the last seed. The
 * earning loop carries the content of the program numbered `ids.programId`, or of the character's row where
 * none is given, and nothing else of it, with the rules of its functions written into it
 * (`plainProgram`), so that no change of a function reaches the loop. That program becomes the character's map program and
 * the one with which a character last entered a map, the character's entry
 * of `stoppedLoops` goes, and so do the slots the player changed (D-460). The first map run starts
 * with the character's gear. Where the chest lacks a part of the whole set the program waits for, the
 * loop starts with waiting from `realMs`, and the character stays at the camp as it is, its action
 * under way included (D-243). The rule counts and the program they stand beside stay as they were, and
 * no event leaves. A map unknown, a character the team does not list or one that has not completed
 * the map, one in an earning loop, in the manual map run or on a journey, and a number that is no map
 * program's of the list are refused with the very state.
 */
export function startLoop(
  state: GameState,
  ids: { mapId: MapId; characterId: CharacterId; programId?: ProgramId },
  realMs: number,
): GameResult {
  const { mapId, characterId, programId } = ids;
  const refused: GameResult = { state, events: [] };
  if (typeof mapId !== "string" || !Object.hasOwn(MAPS, mapId)) return refused;
  const character = state.team.characters.find(
    (listed) => listed.id === characterId,
  );
  if (
    !character ||
    !character.completedMaps.includes(mapId) ||
    Object.hasOwn(state.loops, characterId) ||
    !isAtCamp(state, characterId)
  )
    return refused;
  const chosen =
    programId === undefined
      ? rowProgram(state, characterId)
      : mapProgramById(state.programs, programId);
  if (!chosen) return refused;
  const seed = mixSeed(state.lastSeed, realMs);
  const program = plainProgram(chosen.program, state.functions);
  const { stage, team } = runOrWait(state, program, character, {
    mapId,
    seed,
    sinceMs: realMs,
  });
  const stoppedLoops = { ...state.stoppedLoops };
  delete stoppedLoops[characterId];
  const taken = { ...state, team };
  const left = stage.run === null ? taken : leftCamp(taken, characterId);
  const cleared =
    character.changedSlots.length === 0
      ? left
      : withCharacter(left, character, { ...character, changedSlots: [] });
  return {
    state: withLoop(
      {
        ...cleared,
        lastSeed: seed,
        mapPrograms: { ...state.mapPrograms, [characterId]: chosen.id },
        lastEnteredProgram: chosen.id,
        stoppedLoops,
      },
      characterId,
      {
        ...stage,
        program,
        runNumber: 1,
        completed: 0,
        inARow: 0,
        loopRecord: 0,
        practice: {},
      },
    ),
    events: [],
  };
}

/**
 * The practice waiting at an earning loop (D-189): what the earning loop gathered from completions and
 * what the map run going on has gathered, both since the player last took it with „Odbierz”. A
 * map run that ended in death pays nothing. This is exactly what `takeLoopPractice` and `stopLoop`
 * pay.
 */
export function waitingPractice(loop: EarningLoop): Practice {
  const run = runOfLoop(loop);
  return sumPractice(loop.practice, run?.death === null ? run.practice : {});
}

/**
 * Stops the earning loop of a character at once (D-245): the practice waiting at the earning loop is paid
 * into the character's skills, the earning loop is dropped, and the sum paid is written into
 * `stoppedLoops`, `{}` where none waited. The items the map run carries are lost and its loot does
 * not reach the chest; its gear is merged into the character's, and its counts of blows become the
 * character's, as at every end of a map run of an earning loop (`teamAtRunEnd`, D-460, D-145). A
 * loop that waits has no map run, so its character stays at the camp as it is (D-1010). With no
 * earning loop of that character, returns the very state.
 */
export function stopLoop(
  state: GameState,
  characterId: CharacterId,
): GameResult {
  const found = loopOf(state, characterId);
  if (!found) return { state, events: [] };
  const { loop, character } = found;
  const paid = waitingPractice(loop);
  const stopped: Character = {
    ...character,
    skills: paidPractice(character.skills, paid),
  };
  const paidState = withCharacter(state, character, stopped);
  const run = runOfLoop(loop);
  return {
    state: withLoop(
      {
        ...paidState,
        team:
          run === null
            ? paidState.team
            : teamAtRunEnd(paidState.team, characterId, run.character, false),
        stoppedLoops: { ...state.stoppedLoops, [characterId]: paid },
      },
      characterId,
      null,
    ),
    events: [],
  };
}

/**
 * Takes the practice waiting at the earning loop of a character with „Odbierz” (D-189): all of
 * it, the map run going on included, is paid into the character's skills and the practice the
 * earning loop and that map run hold is emptied, so no later completion or stop pays it again. The map
 * run, the backpack, the earning loop and the chest stay as they were. With no earning loop of that character,
 * or no practice waiting, returns the very state.
 */
export function takeLoopPractice(
  state: GameState,
  characterId: CharacterId,
): GameResult {
  const found = loopOf(state, characterId);
  if (!found) return { state, events: [] };
  const { loop, character } = found;
  const paid = waitingPractice(loop);
  if (Object.keys(paid).length === 0) return { state, events: [] };
  const taken: Character = {
    ...character,
    skills: paidPractice(character.skills, paid),
  };
  const emptied =
    loop.run?.death === null
      ? { ...loop, run: { ...loop.run, practice: {} } }
      : loop;
  return {
    state: withLoop(withCharacter(state, character, taken), characterId, {
      ...emptied,
      practice: {},
    }),
    events: [],
  };
}

/**
 * Passes up to `minutes` game minutes of the map run of a character's earning loop and stops at its
 * end, the minute of the end included; `passed` is the minutes taken. Only game time passes: the
 * program is reduced to the repertoire of the run's skills on its map as the Understanding stands now, nothing
 * is discovered, and an end is left as the minute found it, for `endLoopRun` to take (D-221). With
 * no earning loop, one that waits, a map run already ended or no minutes, returns the very state and 0
 * passed. Throws a RangeError on a `minutes` that is no whole number from 0 up.
 */
export function advanceLoopRun(
  state: GameState,
  characterId: CharacterId,
  minutes: number,
): LoopAdvance {
  if (
    typeof minutes !== "number" ||
    !Number.isInteger(minutes) ||
    minutes < 0
  ) {
    throw new RangeError(
      `advanceLoopRun: ${String(minutes)} is not a whole number of minutes from 0 up`,
    );
  }
  const found = loopOf(state, characterId);
  const going = found ? runOfLoop(found.loop) : null;
  if (!found || !going || mapRunEnded(going) || minutes === 0)
    return { state, events: [], passed: 0 };
  const { loop } = found;
  const map = MAPS[going.mapId];
  const program = programOf(
    state,
    loop.program,
    characterId,
    going.character.skills,
    suppressedOn(going.mapId),
  );
  let run = going;
  let passed = 0;
  while (passed < minutes && !mapRunEnded(run)) {
    run = stepMinute(run, map, program).run;
    passed += 1;
  }
  return {
    state: withLoop(state, characterId, { ...loop, run }),
    events: [],
    passed,
  };
}

/** How the end of an earning loop's map run was dealt with. */
type EndKind = "none" | "completion" | "covered" | "noPractice" | "stopped";

/** What `endLoopRun` does, and how the end was dealt with, `kind`. */
function takeEnd(
  state: GameState,
  characterId: CharacterId,
  nowMs: number,
): GameResult & { kind: EndKind } {
  const found = loopOf(state, characterId);
  const run = found ? runOfLoop(found.loop) : null;
  if (!found || !run || !mapRunEnded(run))
    return { state, events: [], kind: "none" };
  requireSafeMoment(nowMs, "endLoopRun");
  const { loop } = found;
  const events: GameEvent[] = [{ kind: "loopRunEnded", characterId }];
  let kind: EndKind = "completion";
  let team = state.team;
  let practice = loop.practice;
  let completed = loop.completed;
  let inARow = loop.inARow;
  let loopRecord = loop.loopRecord;
  if (run.death) {
    // The practice gathered at the earning loop is what the death takes with the rest (D-190); the run that
    // died pays nothing, so it is no part of it.
    const settled = teamAfterDeath(
      team,
      found.character,
      waitingPractice(loop),
      nowMs,
      run.character,
    );
    team = settled.team;
    if (settled.settlement.kind === "progressLost") {
      return {
        state: withLoop({ ...state, team }, characterId, null),
        events,
        kind: "stopped",
      };
    }
    kind = settled.settlement.kind === "noPractice" ? "noPractice" : "covered";
    // A death that leaves the earning loop going starts the run of map runs with no death anew.
    inARow = 0;
  } else {
    // The gear's merge first, then the loot into the room it left (D-460).
    const merged = teamAtRunEnd(team, characterId, run.character, false);
    const brought = depositTrip(
      merged.chest,
      merged.chestPieces,
      run.character.backpackPieces,
      tripLoot(
        {
          mapId: run.mapId,
          bringPlan: workingEntries(loop.program.tripPlan.bring),
          character: run.character,
        },
        merged.chest,
        MAPS[run.mapId],
      ),
    );
    team = {
      ...merged,
      chest: brought.chest,
      chestPieces: brought.chestPieces,
    };
    practice = sumPractice(practice, run.practice);
    completed += 1;
    inARow += 1;
    loopRecord = Math.max(loopRecord, inARow);
  }
  const ended: GameState = { ...state, team };
  const settledState = run.death
    ? ended
    : returnedToCamp(ended, characterId, run);
  const next = runOrWait(
    settledState,
    loop.program,
    // The character as the end left it: its gear merged (D-460).
    team.characters.find((listed) => listed.id === characterId)!,
    { mapId: run.mapId, seed: nextSeed(run.seed), sinceMs: nowMs },
  );
  return {
    state: withLoop({ ...settledState, team: next.team }, characterId, {
      ...next.stage,
      program: loop.program,
      runNumber: loop.runNumber + 1,
      completed,
      inARow,
      loopRecord,
      practice,
    }),
    events,
    kind,
  };
}

/**
 * Takes the end a character's earning loop run reached, at the real moment `nowMs`, and starts the next map
 * run at game minute 0 in the same step, with the seed `nextSeed` draws from the ended run's seed, or,
 * where the chest then lacks a part of the whole set the program waits for, begins the wait before it.
 * A completion deposits the loot of the frozen bring list into the chest, adds the run's practice
 * to the earning loop's (what „Odbierz” took earlier is no longer in the run), and counts it, one more map
 * run in a row with no death, the loop record raised to it where it is the larger (D-241). A death is
 * settled at `nowMs` as a manual one is, by the uses of the team's resurrection (`teamAfterDeath`): the
 * practice gathered at the earning loop counts as the character's practice. A character with no practice
 * leaves the uses as they were, whether one is left or not, and the earning loop goes on; otherwise, with a
 * use left one is used up, the run pays nothing, the earning loop keeps what it gathered and goes on; with
 * none left the character loses its practice and ranks and the earning loop is dropped with what it
 * gathered; where the earning loop goes on, the run of map runs with no death starts anew at 0 and the
 * loop record stays. The carried items go with the run and the chest stays as it stood. At every end
 * the gear of the map run is merged into the character's slot by slot (`teamAtRunEnd`, D-460), before
 * the loot of a completion, and the character takes the map run's counts of blows (D-145); both are
 * taken, every count set to 0, where the death finds no use left (D-190); the next map run starts with
 * the gear so merged and those counts. A completion also gives the camp the run's satiety and
 * nature energy, so however the loop stops later, the character has those of its last completed
 * run. One `loopRunEnded` event follows for the end.
 * With no earning loop, one that waits or a map run that goes on, returns the very state without reading
 * `nowMs`; otherwise a `nowMs` that is no safe integer is a RangeError.
 */
export function endLoopRun(
  state: GameState,
  characterId: CharacterId,
  nowMs: number,
): GameResult {
  const { state: ended, events } = takeEnd(state, characterId, nowMs);
  return { state: ended, events };
}

/**
 * Sends the character of a waiting loop, whose whole set the chest holds, into the map run it waited
 * for, with that set and the seed the wait kept. The character leaves the camp as at the start of a
 * loop.
 */
function takeSetOff(
  state: GameState,
  characterId: CharacterId,
): GameResult & { kind: "setOff" } {
  const { loop, character } = loopOf(state, characterId)!;
  if (loop.run !== null)
    throw new Error(`takeSetOff: the loop of ${characterId} does not wait`);
  const { waiting, ...kept } = loop;
  const { run, chest, chestPieces } = beginRun(
    state,
    loop.program,
    waiting.mapId,
    character,
    waiting.seed,
    state.team.chest,
    state.team.chestPieces,
  );
  const taken = { ...state, team: { ...state.team, chest, chestPieces } };
  return {
    state: withLoop(leftCamp(taken, characterId), characterId, {
      ...kept,
      run,
    }),
    events: [{ kind: "loopSetOff", characterId }],
    kind: "setOff",
  };
}

/** The state with the team's character `before` replaced by `after`. */
function withCharacter(
  state: GameState,
  before: Character,
  after: Character,
): GameState {
  return {
    ...state,
    team: {
      ...state.team,
      characters: state.team.characters.map((listed) =>
        listed === before ? after : listed,
      ),
    },
  };
}

/** What the passing of the open game and the catch-up return: the usual result and the new value of the loop clock. */
export type LoopPass = GameResult & { clockMs: number };

const MS_PER_LOOP_MINUTE = BALANCE.loopMinuteRealSeconds * 1000;

/**
 * The whole game minutes of an earning loop from the loop clock `fromMs` to the reading `nowMs`, and
 * the clock's new value, `fromMs` plus those minutes; the rest shorter than a minute waits. A reading
 * before `fromMs` gives no minutes and the reading as the clock's value: it runs from now and takes
 * nothing. The k-th minute after `fromMs` has the real moment `fromMs` plus k minutes. A moment that
 * is no safe integer is a RangeError.
 */
export function loopSpan(
  fromMs: number,
  nowMs: number,
): { minutes: number; clockMs: number } {
  requireSafeMoment(fromMs, "loopSpan");
  requireSafeMoment(nowMs, "loopSpan");
  if (nowMs < fromMs) return { minutes: 0, clockMs: nowMs };
  const minutes = Math.floor((nowMs - fromMs) / MS_PER_LOOP_MINUTE);
  return { minutes, clockMs: fromMs + minutes * MS_PER_LOOP_MINUTE };
}

/** The generation of the team's character `characterId`. */
function generationOf(state: GameState, characterId: CharacterId): number {
  return state.team.characters.find((listed) => listed.id === characterId)!
    .generation;
}

const emptyLine = (characterId: CharacterId): AwayReportLine => ({
  characterId,
  minutes: 0,
  chest: {},
  resurrectionUsed: false,
  stop: null,
});

/**
 * The report with the open line of `characterId` (a new one where none is open, appended) replaced
 * by what `update` makes of it.
 */
function withLine(
  report: AwayReportLine[],
  characterId: CharacterId,
  update: (line: AwayReportLine) => AwayReportLine,
): AwayReportLine[] {
  const at = report.findIndex(
    (line) => line.characterId === characterId && line.stop === null,
  );
  if (at < 0) return [...report, update(emptyLine(characterId))];
  return report.map((line, index) => (index === at ? update(line) : line));
}

/** The sum of two signed changes of the chest, an item whose sum is 0 left out. */
function addedChange(
  left: AwayReportLine["chest"],
  right: AwayReportLine["chest"],
): AwayReportLine["chest"] {
  const sum: AwayReportLine["chest"] = { ...left };
  for (const item of Object.keys(right) as ItemId[]) {
    const pieces = (sum[item] ?? 0) + right[item]!;
    if (pieces === 0) delete sum[item];
    else sum[item] = pieces;
  }
  return sum;
}

/** What `after` holds more or fewer of each item than `before`, signed, no zero kept. */
function chestChange(before: Chest, after: Chest): AwayReportLine["chest"] {
  const change: AwayReportLine["chest"] = {};
  const items = new Set([
    ...Object.keys(before.pieces),
    ...Object.keys(after.pieces),
  ]) as Set<ItemId>;
  for (const item of items) {
    const pieces = (after.pieces[item] ?? 0) - (before.pieces[item] ?? 0);
    if (pieces !== 0) change[item] = pieces;
  }
  return change;
}

/** A line closed by the stop of its earning loop. */
function stoppedLine(
  line: AwayReportLine,
  generation: number,
  away: boolean,
): AwayReportLine {
  return { ...line, stop: { generation, away } };
}

/**
 * An end of a map run or a setting off after waiting, dealt with in a pass: whose, in which game
 * minute of the span, how, and the chest around it.
 */
type LoopTurn = {
  characterId: CharacterId;
  minute: number;
  kind: EndKind | "setOff";
  chestBefore: Chest;
  chestAfter: Chest;
};

/** Where a character of the team stands in a pass. */
type Place =
  /** The game minute of the pass in which its map run waits at its end; Infinity where the pass ends first. */
  | { in: "loop"; endMinute: number }
  /** At the camp, its earning loop waiting for its whole set. */
  | { in: "waiting"; isWhole: WholeSetCheck }
  /** In the manual map run or on a journey, whose minutes this pass does not count. */
  | { in: "away" }
  | { in: "camp" };

/**
 * Passes `minutes` game minutes from the real moment `fromMs`, one after another: in each the
 * campfire of the camp first, then the characters in the team's order, at the camp, where one whose
 * earning loop waits is too, or in their earning loops (D-240, D-242). One that waits sets off in its
 * turn of the first minute that finds its whole set in the chest and no action under way, and its map
 * run counts from the next minute (D-239). Between the ends of their map runs the characters of earning
 * loops reach nobody, so each map run goes at once to its end and only the end is taken in its own minute,
 * at that minute's real moment; stepping the map runs minute by minute would make a long absence many times
 * slower. A rule by which a character reaches another inside a map run would break this. The character of
 * the manual map run is passed nowhere, also while that run waits after its end. `away` minutes, those of
 * an absence, enter the report of the camp. `waited` counts for each character the minutes its earning loop
 * waited, the one in which it sets off among them.
 */
function passTogether(
  state: GameState,
  fromMs: number,
  minutes: number,
  away: boolean,
): GameResult & { turns: LoopTurn[]; waited: Map<CharacterId, number> } {
  let current = state;
  const events: GameEvent[] = [];
  const turns: LoopTurn[] = [];
  const waited = new Map<CharacterId, number>();
  /** Runs the map run on from `minute` to its end or the end of the pass; a waiting loop has none. */
  const runOn = (id: CharacterId, minute: number): Place => {
    const advanced = advanceLoopRun(current, id, minutes - minute);
    current = advanced.state;
    const loop = current.loops[id]!;
    if (loop.run === null)
      return {
        in: "waiting",
        isWhole: wholeSetCheck(loop.program, loop.waiting.mapId),
      };
    return {
      in: "loop",
      endMinute: mapRunEnded(loop.run) ? minute + advanced.passed : Infinity,
    };
  };
  const ids = state.team.characters.map(({ id }) => id);
  const places = ids.map((id): Place => {
    if (Object.hasOwn(state.loops, id)) return runOn(id, 0);
    return { in: isAtCamp(state, id) ? "camp" : "away" };
  });
  let frame = campFrame(current);
  for (let minute = 1; minute <= minutes; minute += 1) {
    frame = campMinuteStarts(frame);
    for (const [index, id] of ids.entries()) {
      const place = places[index];
      if (place.in === "camp") frame = campCharacterMinute(frame, index, away);
      let setsOff = false;
      if (place.in === "waiting") {
        ({ frame, setsOff } = campWaitingMinute(
          frame,
          index,
          away,
          place.isWhole,
        ));
        waited.set(id, (waited.get(id) ?? 0) + 1);
      }
      const ends = place.in === "loop" && place.endMinute === minute;
      if (!setsOff && !ends) continue;
      // Both read and change the team, which the frame holds, so it closes before them.
      const before = campFrameState(frame);
      const taken = setsOff
        ? takeSetOff(before, id)
        : takeEnd(before, id, fromMs + minute * MS_PER_LOOP_MINUTE);
      current = taken.state;
      events.push(...taken.events);
      turns.push({
        characterId: id,
        minute,
        kind: taken.kind,
        chestBefore: before.team.chest,
        chestAfter: current.team.chest,
      });
      places[index] =
        taken.kind === "stopped" ? { in: "camp" } : runOn(id, minute);
      frame = campFrameOver(frame, current);
    }
  }
  return { state: campFrameState(frame), events, turns, waited };
}

/**
 * The open game's passing (D-242): the whole minutes from the loop clock `fromMs` to `nowMs`, through
 * `passTogether`. An earning loop that stops writes its stop into the report; a covered death, a
 * completion, a setting off after waiting and the work at the camp write nothing. With no whole minute the
 * very state is returned and the clock stays; with no character in the team the clock is set to `nowMs`.
 */
export function passLoops(
  state: GameState,
  fromMs: number,
  nowMs: number,
): LoopPass {
  const span = loopSpan(fromMs, nowMs);
  if (state.team.characters.length === 0)
    return { state, events: [], clockMs: nowMs };
  if (span.minutes === 0) return { state, events: [], clockMs: span.clockMs };
  const passed = passTogether(state, fromMs, span.minutes, false);
  let awayReport = passed.state.awayReport;
  for (const { characterId, kind } of passed.turns) {
    if (kind !== "stopped") continue;
    const generation = generationOf(passed.state, characterId);
    awayReport = withLine(awayReport, characterId, (line) =>
      stoppedLine(line, generation, false),
    );
  }
  return {
    state: { ...passed.state, awayReport },
    events: passed.events,
    clockMs: span.clockMs,
  };
}

/**
 * The catch-up (D-240, D-247): the whole minutes from the save time to `nowMs`, as one
 * `catchUpPart` with no limit. With no save time or no character the very state is returned and the
 * clock is set to `nowMs`.
 */
export function catchUp(state: GameState, nowMs: number): LoopPass {
  requireSafeMoment(nowMs, "catchUp");
  if (state.saveTimeMs === null) return { state, events: [], clockMs: nowMs };
  return catchUpPart(state, state.saveTimeMs, nowMs, Infinity);
}

/**
 * At most `minutes` whole minutes of a catch-up, from `fromMs` towards `nowMs`, through
 * `passTogether`, so that the player finds what the open game would have left; `clockMs` is the moment
 * it reached, from which the next part goes on. Parts one after another give what one whole catch-up
 * gives, the report included, so a long one can be made in turns with the page.
 *
 * It reads neither the manual map run nor the pause, and an earning loop that stops does not stop the
 * others. The part of each character in an earning loop is written into the report, in the team's
 * order: its minutes, its own change of the chest, a covered death or a stop, and how long the loop
 * waited for its whole set; the practice its earning loop gathered is read from the earning loop (D-246).
 * `minutes` that is neither a whole number from 0 up nor Infinity is a RangeError.
 */
export function catchUpPart(
  state: GameState,
  fromMs: number,
  nowMs: number,
  minutes: number,
): LoopPass {
  if (minutes !== Infinity && !(Number.isInteger(minutes) && minutes >= 0))
    throw new RangeError(
      `catchUpPart: ${String(minutes)} is not a whole number of minutes from 0 up`,
    );
  const span = loopSpan(fromMs, nowMs);
  if (state.team.characters.length === 0)
    return { state, events: [], clockMs: nowMs };
  if (span.minutes === 0) return { state, events: [], clockMs: span.clockMs };
  const count = Math.min(span.minutes, minutes);
  if (count === 0) return { state, events: [], clockMs: fromMs };
  const passed = passTogether(state, fromMs, count, true);
  let awayReport = passed.state.awayReport;
  for (const { id } of state.team.characters) {
    if (!Object.hasOwn(state.loops, id)) continue;
    const own = passed.turns.filter((turn) => turn.characterId === id);
    const stop = own.find((turn) => turn.kind === "stopped");
    const { loops, team } = passed.state;
    const character = team.characters.find((listed) => listed.id === id)!;
    awayReport = withLine(awayReport, id, (line) => {
      const waited = waitedInReport(
        line.waited,
        passed.waited.get(id) ?? 0,
        loops[id],
        team.chest,
        character,
      );
      const grown: AwayReportLine = {
        ...line,
        minutes: line.minutes + (stop?.minute ?? count),
        chest: own.reduce(
          (sum, turn) =>
            addedChange(sum, chestChange(turn.chestBefore, turn.chestAfter)),
          line.chest,
        ),
        resurrectionUsed:
          line.resurrectionUsed || own.some((turn) => turn.kind === "covered"),
        ...(waited && { waited }),
      };
      return stop ? stoppedLine(grown, character.generation, true) : grown;
    });
  }
  return {
    state: { ...passed.state, awayReport },
    events: passed.events,
    clockMs: fromMs + count * MS_PER_LOOP_MINUTE,
  };
}

/**
 * Closes the report whole, the lines of the earning loops and those of the camp at once. An empty
 * report is the very state.
 */
export function closeAwayReport(state: GameState): GameResult {
  if (state.awayReport.length === 0 && state.camp.report.length === 0)
    return { state, events: [] };
  return {
    state: { ...state, awayReport: [], camp: { ...state.camp, report: [] } },
    events: [],
  };
}
