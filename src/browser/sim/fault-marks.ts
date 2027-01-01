// The marks of the rules that surely will not start, as the game keeps them (D-305, D-1475): when the
// count of a fault begins, how it goes on with the game minutes of a manual map run or a journey, when
// the mark stands and when the entry goes. `rule-faults.ts` says which rules have a fault and whether it
// is in sight.
import { newBackpack, newGear } from "./character.js";
import { BALANCE } from "./data/balance.js";
import type { MapId } from "./data/maps.js";
import type { SkillId } from "./data/skills.js";
import { expandedProgram } from "./program-functions.js";
import { programById, sameData } from "./program-lookup.js";
import {
  faultInSight,
  inSightAtOnce,
  ruleFaults,
  type FaultInputs,
  type RuleFault,
} from "./rule-faults.js";
import { mapRunEnded } from "./run-end.js";
import { skillsWithout } from "./skills.js";
import { skillsHere, suppressedHere } from "./surroundings.js";
import {
  archetypeInTeam,
  characterReach,
  type Reach,
} from "./understanding.js";
import type {
  CharacterId,
  CharacterSkills,
  GameState,
  OutingRun,
  Program,
  ProgramId,
  RuleFaults,
  RuleId,
  Understanding,
} from "./types.js";

const MS_PER_SECOND = 1000;

/** The real milliseconds an entry counts up to, where its mark stands. */
export const FAULT_WAIT_MS = 15_000;

type Entries = RuleFaults["rules"];

/** The program a screen shows: the copy of the map run or a saved program of the list. */
export type MarkedProgram =
  { kind: "copy" } | { kind: "saved"; programId: ProgramId };

/**
 * What a span of game minutes finds the faults with, while the program, the Understanding and the
 * skills suppressed where the character stands stay; `reach` holds the last.
 */
export type FaultSearch = {
  program: Program;
  understanding: Understanding;
  reach: Reach;
  /** Every rule that may have a fault in a minute of the span. */
  faults: Record<RuleId, RuleFault>;
};

export function noFaults(): RuleFaults {
  return { rules: {}, outing: null };
}

/** The game map a run goes over; null for a journey, which goes over none. */
const mapOfRun = (at: OutingRun | { mapId: MapId }): MapId | null =>
  "world" in at ? null : at.mapId;

function reachFor(
  state: GameState,
  characterId: CharacterId,
  skills: CharacterSkills,
  suppressed: readonly SkillId[],
): Reach {
  return characterReach(
    state.understanding,
    archetypeInTeam(state, characterId),
    skills,
    suppressed,
  );
}

/**
 * What the faults of the game state are judged with: the program the counts stand beside, with the
 * skills of the map run or journey while it goes on and then those of the character in the team; the backpack is
 * empty where no map run is left. Null where the counts stand beside no program. The program has the
 * rules of its functions in their places, as the game minutes judge it (D-1141).
 */
function judgedNow(state: GameState): FaultInputs | null {
  const { run, ruleFaults: held } = state;
  const written = run
    ? run.copy.program
    : programById(state.programs, state.countsProgram)?.program;
  // The run, or else the map of the ended one the marks stand beside.
  const on = run ?? (held.outing && { mapId: held.outing.map });
  const characterId = run?.character.id ?? held.outing?.character;
  const character = state.team.characters.find(
    (listed) => listed.id === characterId,
  );
  if (!written || !on || !character) return null;
  const skills =
    run && !mapRunEnded(run) ? run.character.skills : character.skills;
  const suppressed = suppressedHere(on);
  return {
    program: expandedProgram(
      written,
      run ? run.copy.functions : state.functions,
    ),
    reach: reachFor(state, character.id, skills, suppressed),
    skills: skillsWithout(skills, suppressed),
    mapId: mapOfRun(on),
    backpack: run ? run.character.backpack : newBackpack(),
    gear: run ? run.character.gear : character.gear,
  };
}

/**
 * The last search made for each program, so that spans of one game minute, as the page passes them, do
 * not find the faults again while the program, the Understanding, the skills of the run and those
 * suppressed where the character stands stay.
 */
const searches = new WeakMap<
  Program,
  { search: FaultSearch; skills: CharacterSkills; of: string }
>();

/** The faults are found with an empty backpack and gear, which silence none of them. */
export function faultSearch(
  state: GameState,
  run: OutingRun,
  program: Program,
): FaultSearch {
  const { character } = run;
  const mapId = mapOfRun(run);
  const suppressed = suppressedHere(run);
  const of = `${mapId} ${character.id}`;
  const last = searches.get(program);
  if (
    last?.search.understanding === state.understanding &&
    last.search.reach.suppressed === suppressed &&
    last.skills === character.skills &&
    last.of === of
  )
    return last.search;
  const reach = reachFor(state, character.id, character.skills, suppressed);
  const faults = ruleFaults({
    program,
    reach,
    skills: skillsHere(run),
    mapId,
    backpack: newBackpack(),
    gear: newGear(),
  });
  const search = {
    program,
    understanding: state.understanding,
    reach,
    faults,
  };
  searches.set(program, { search, skills: character.skills, of });
  return search;
}

const hasStarted = (state: GameState, id: RuleId): boolean =>
  (state.ruleCounts?.[id] ?? 0) > 0;

/**
 * The entries whose rules still have a fault in `faults`: the same reason keeps the count, another one
 * takes the place of a standing mark and sets any other entry back, to begin once in sight.
 */
function stillFaulty(
  entries: Entries,
  faults: Record<RuleId, RuleFault>,
): Entries {
  const kept: Entries = {};
  for (const [key, entry] of Object.entries(entries)) {
    const id = Number(key);
    const reason = faults[id]?.kind;
    if (reason === entry.reason) kept[id] = entry;
    else if (reason && entry.waitedMs >= FAULT_WAIT_MS)
      kept[id] = { reason, waitedMs: FAULT_WAIT_MS };
  }
  return kept;
}

/**
 * `entries` with one at 0 added for each rule whose fault is first in sight in the map run, with the
 * reason in sight: the search, judging with an empty backpack, may name another.
 */
function withBegun(
  state: GameState,
  run: OutingRun,
  search: FaultSearch,
  entries: Entries,
): Entries {
  const next = { ...entries };
  for (const key of Object.keys(search.faults)) {
    const id = Number(key);
    if (next[id] || hasStarted(state, id)) continue;
    const reason = faultInSight(run, search.program, search.reach, id);
    if (reason !== null) next[id] = { reason, waitedMs: 0 };
  }
  return next;
}

/**
 * Every begun entry standing as a mark, with the map and the character of the ended map run; those of an
 * ended journey name no map.
 */
export function faultsAtRunEnd(entries: Entries, run: OutingRun): RuleFaults {
  const rules: Entries = {};
  for (const [key, { reason }] of Object.entries(entries))
    rules[Number(key)] = { reason, waitedMs: FAULT_WAIT_MS };
  if (Object.keys(rules).length === 0) return noFaults();
  const map = mapOfRun(run);
  return {
    rules,
    outing: map === null ? null : { map, character: run.character.id },
  };
}

/** The entries of a manual map run or a journey at its minute 0, which begins with none. */
export function startedFaults(state: GameState): GameState {
  const run = state.run!;
  const { program, functions } = run.copy;
  const search = faultSearch(state, run, expandedProgram(program, functions));
  const rules = withBegun(state, run, search, {});
  return { ...state, ruleFaults: { rules, outing: null } };
}

/**
 * The game state after one game minute of a manual map run or a journey, `state` already holding the counts of the
 * minute: each entry counts the minute, that of a rule that has started goes, a program, an
 * Understanding or a place with other skills suppressed judges them anew, and then a fault first in
 * sight begins or, where the minute ended the map run, every entry stands. `search` is that of the
 * span so far.
 */
export function faultsAfterMinute(
  state: GameState,
  run: OutingRun,
  program: Program,
  search: FaultSearch,
): { state: GameState; search: FaultSearch } {
  const minuteMs =
    MS_PER_SECOND / (BALANCE.gameMinutesPerRealSecond * state.pace);
  let entries: Entries = {};
  for (const [key, entry] of Object.entries(state.ruleFaults.rules)) {
    const id = Number(key);
    if (hasStarted(state, id)) continue;
    const waitedMs = Math.min(FAULT_WAIT_MS, entry.waitedMs + minuteMs);
    entries[id] = { reason: entry.reason, waitedMs };
  }
  let found = search;
  if (
    search.program !== program ||
    search.understanding !== state.understanding ||
    search.reach.suppressed !== suppressedHere(run)
  ) {
    found = faultSearch(state, run, program);
    const { backpack, gear } = run.character;
    const skills = skillsHere(run);
    const mapId = mapOfRun(run);
    const { reach } = found;
    entries = stillFaulty(
      entries,
      ruleFaults({ program, reach, skills, mapId, backpack, gear }),
    );
  }
  const faults = mapRunEnded(run)
    ? faultsAtRunEnd(entries, run)
    : { rules: withBegun(state, run, found, entries), outing: null };
  return { state: { ...state, ruleFaults: faults }, search: found };
}

/**
 * `entries` with one begun at 0 for each rule of `faults` whose fault is in sight at once, from the
 * change that made it.
 */
function withInSightAtOnce(
  state: GameState,
  entries: Entries,
  faults: Record<RuleId, RuleFault>,
): Entries {
  const next = { ...entries };
  for (const [key, { kind }] of Object.entries(faults)) {
    const id = Number(key);
    if (inSightAtOnce(kind) && !hasStarted(state, id))
      next[id] ??= { reason: kind, waitedMs: 0 };
  }
  return next;
}

/**
 * The game state with its entries judged anew, after a change of what a fault rests on: an entry goes
 * once its rule has no fault. Returns the very state where nothing changes.
 */
export function rejudgedFaults(state: GameState): GameState {
  const { rules, outing } = state.ruleFaults;
  const going = state.run !== null && !mapRunEnded(state.run);
  if (!going && Object.keys(rules).length === 0) return state;
  const inputs = judgedNow(state);
  if (!inputs) return state;
  const faults = ruleFaults(inputs);
  let next = stillFaulty(rules, faults);
  if (going) next = withInSightAtOnce(state, next, faults);
  if (sameData(next, rules)) return state;
  const held = Object.keys(next).length > 0;
  return {
    ...state,
    ruleFaults: { rules: next, outing: held ? outing : null },
  };
}

/**
 * The entries judged anew after a purchase or a return of a branch, which judges nothing in a map run
 * going on: it keeps the skills of its start (D-200).
 */
export function rejudgedAfterBranch(state: GameState): GameState {
  const going = state.run !== null && !mapRunEnded(state.run);
  return going ? state : rejudgedFaults(state);
}

/**
 * The marks that stand beside the rules of the program shown, each with its fault as the present
 * program gives it, since the save keeps no number of a fault; none beside another program than the
 * one the counts stand beside.
 */
export function standingMarks(
  state: GameState,
  shown: MarkedProgram,
): Record<RuleId, RuleFault> {
  const beside = state.run
    ? shown.kind === "copy"
    : shown.kind === "saved" && shown.programId === state.countsProgram;
  const standing = Object.entries(state.ruleFaults.rules).filter(
    ([, entry]) => entry.waitedMs >= FAULT_WAIT_MS,
  );
  const inputs = beside && standing.length > 0 ? judgedNow(state) : null;
  if (!inputs) return {};
  const faults = ruleFaults(inputs);
  const marks: Record<RuleId, RuleFault> = {};
  for (const [key] of standing) {
    const fault = faults[Number(key)];
    if (fault) marks[Number(key)] = fault;
  }
  return marks;
}
