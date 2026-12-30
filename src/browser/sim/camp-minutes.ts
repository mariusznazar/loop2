// The game minutes of the camp (D-1002): the campfire that burns down and what a character lives, ends
// and begins in one of them. A minute is passed on a frame, which the caller opens from a game state
// and closes into the next one, so that the many minutes of an absence build no game state each.
import {
  regainedNatureEnergy,
  satietyAfterMinute,
  satietyFallOf,
} from "./body.js";
import { campLanded, type CampLanded } from "./camp-landing.js";
import {
  campPick,
  campPickReads,
  campProgramFor,
  type CampPickReads,
  type CampStore,
} from "./camp-pick.js";
import { campCharacterOf } from "./camp-state.js";
import { cooksDish, embersSpent, servesOnEmbers } from "./cooking.js";
import { ARCHETYPES } from "./data/archetypes.js";
import { sumPractice } from "./skills.js";
import { campfireMinute } from "./world.js";
import { dishMinute } from "./worn.js";
import type { WholeSetCheck } from "./waiting-loop.js";
import type {
  CampCharacter,
  CampReportLine,
  CampStop,
  Character,
  CharacterId,
  GameState,
  Program,
} from "./types.js";

/**
 * What the pick that left a character standing read: the chest, whether the embers of the campfire
 * serve a cook that has „Gotowanie na żarze”, and how many of the numbers it compares satiety, nature
 * energy, the burning time and the dish's minutes with lie above them, which tells the side of each.
 */
type SeenByPick = Pick<CampStore, "chest" | "chestPieces"> & {
  satiety: number;
  natureEnergy: number;
  campfireMinutes: number;
  dishMinutes: number;
  embers: boolean;
};

type CampWork = { program: Program | null; reads: CampPickReads };

type CampMember = {
  character: Character;
  camp: CampCharacter;
  /** Whether a minute of this pass was its; one with none gets no entry written. */
  passed: boolean;
  /**
   * Null before its first minute: cutting a program to a repertoire is dear, and a character in an
   * earning loop, which each of its many ends changes, needs none.
   */
  work: CampWork | null;
  /** Null while an action is under way and before the first pick of the pass. */
  seen: SeenByPick | null;
};

/** The camp in the middle of a pass: `members` stand in the order of the team. */
export type CampFrame = {
  state: GameState;
  store: CampStore;
  members: CampMember[];
  report: CampReportLine[];
};

/** Opens a pass over the minutes of the camp from `state`. */
export function campFrame(state: GameState): CampFrame {
  const { chest, chestPieces, characters } = state.team;
  const { report, ...shared } = state.camp;
  const { campfireMinutes, emberMinutesLeft, embersUsed, leaveAtLeast } =
    shared;
  return {
    state,
    store: {
      chest,
      chestPieces,
      campfireMinutes,
      emberMinutesLeft,
      embersUsed,
      leaveAtLeast,
    },
    members: characters.map((character) => ({
      character,
      camp: campCharacterOf(state, character.id),
      passed: false,
      work: null,
      seen: null,
    })),
    report,
  };
}

/**
 * The pass of `frame` going on over `state`, which something outside the camp, such as the end of an
 * earning loop, made of `campFrameState(frame)` with the team in the same order. A member goes on as it
 * stood only where neither it nor its entry changed: a completed map run may change the entry alone.
 */
export function campFrameOver(frame: CampFrame, state: GameState): CampFrame {
  const opened = campFrame(state);
  const members = opened.members.map((member, index) => {
    const before = frame.members[index];
    return before.character === member.character && before.camp === member.camp
      ? before
      : member;
  });
  return { ...opened, members };
}

function campWorkOf(state: GameState, character: Character): CampWork {
  const program = campProgramFor(state, character);
  return { program, reads: campPickReads(program, character) };
}

/** The game state after the minutes passed on `frame`. */
export function campFrameState(frame: CampFrame): GameState {
  const { state, store, members, report } = frame;
  const characters: Record<CharacterId, CampCharacter> = {
    ...state.camp.characters,
  };
  for (const { character, camp, passed } of members)
    if (passed) characters[character.id] = camp;
  return {
    ...state,
    team: {
      ...state.team,
      characters: members.map(({ character }) => character),
      chest: store.chest,
      chestPieces: store.chestPieces,
    },
    camp: {
      ...state.camp,
      campfireMinutes: store.campfireMinutes,
      emberMinutesLeft: store.emberMinutesLeft,
      embersUsed: store.embersUsed,
      characters,
      report,
    },
  };
}

/**
 * The start of a minute of the camp: one minute of the campfire burns, or of its embers, before any
 * character's.
 */
export function campMinuteStarts(frame: CampFrame): CampFrame {
  const { store } = frame;
  const { campfireMinutes, emberMinutesLeft, embersUsed } = store;
  if (campfireMinutes <= 0 && emberMinutesLeft <= 0) return frame;
  const fire = campfireMinute({
    minutesLeft: campfireMinutes,
    emberMinutesLeft,
    embersUsed,
  });
  return {
    ...frame,
    store: {
      ...store,
      campfireMinutes: fire.minutesLeft,
      emberMinutesLeft: fire.emberMinutesLeft,
    },
  };
}

/**
 * The entry after what a minute does to every character: hunger, which a working dish may slow, the
 * dish itself, nature energy, whose return it may hasten, and the action.
 */
function livedMinute(character: Character, camp: CampCharacter): CampCharacter {
  const satiety = satietyAfterMinute(camp.satiety, satietyFallOf(camp.dish));
  return {
    ...camp,
    satiety,
    dish: dishMinute(camp.dish),
    natureEnergy: ARCHETYPES[character.archetypeId].hasNatureEnergy
      ? regainedNatureEnergy(camp.natureEnergy, satiety, camp.dish)
      : camp.natureEnergy,
    current: camp.current && {
      ...camp.current,
      minutesLeft: camp.current.minutesLeft - 1,
    },
  };
}

function countAbove(limits: readonly number[], value: number): number {
  let above = 0;
  for (const limit of limits) if (value < limit) above += 1;
  return above;
}

function seenByPick(
  store: CampStore,
  character: Character,
  camp: CampCharacter,
  reads: CampPickReads,
): SeenByPick {
  const { chest, chestPieces, campfireMinutes } = store;
  return {
    chest,
    chestPieces,
    satiety: countAbove(reads.satiety, camp.satiety),
    natureEnergy: countAbove(reads.natureEnergy, camp.natureEnergy),
    campfireMinutes: countAbove(reads.campfireMinutes, campfireMinutes),
    dishMinutes: countAbove(reads.dishMinutes, camp.dish?.minutesLeft ?? 0),
    embers: servesOnEmbers(store, character.skills),
  };
}

function sameSeen(one: SeenByPick, other: SeenByPick): boolean {
  return (
    one.chest === other.chest &&
    one.chestPieces === other.chestPieces &&
    one.satiety === other.satiety &&
    one.natureEnergy === other.natureEnergy &&
    one.campfireMinutes === other.campfireMinutes &&
    one.dishMinutes === other.dishMinutes &&
    one.embers === other.embers
  );
}

/**
 * The member with no action under way after it looked for the next one. One that stands looks again
 * only where its last pick could now give something else, since a pick each minute would make up a
 * long absence many times slower. A cooking that starts with no fire burning uses up the embers of the
 * campfire for every character (D-1024).
 */
function pickedNext(
  store: CampStore,
  member: CampMember,
  { program, reads }: CampWork,
): { store: CampStore; member: CampMember } {
  const { character, camp } = member;
  const seen = seenByPick(store, character, camp, reads);
  if (member.seen !== null && sameSeen(member.seen, seen))
    return { store, member };
  const pick = campPick(store, character, camp, program);
  if (pick === null || !("action" in pick))
    return {
      store,
      member: { ...member, camp: { ...camp, stop: pick }, seen },
    };
  const { action, minutes } = pick;
  const current = { action, minutes, minutesLeft: minutes };
  const onEmbers = cooksDish(action) && store.campfireMinutes <= 0;
  return {
    store: onEmbers ? embersSpent(store) : store,
    member: { ...member, camp: { ...camp, current, stop: null }, seen: null },
  };
}

/** What tells two stops of one kind apart. */
function detailOf(stop: CampStop): string | boolean | null {
  switch (stop.kind) {
    case "hunger":
      return stop.cause;
    case "fire":
      return stop.noEnergy;
    case "leave":
    case "missing":
      return stop.item;
    case "energy":
    case "full":
      return null;
  }
}

type StopMinutes = CampReportLine["stops"];

function withStop(
  stops: StopMinutes,
  stop: CampStop,
  minutes: number,
): StopMinutes {
  if (minutes <= 0) return stops;
  const same = stops.findIndex(
    (entry) =>
      entry.stop.kind === stop.kind && detailOf(entry.stop) === detailOf(stop),
  );
  if (same < 0) return [...stops, { stop, minutes }];
  return stops.map((entry, index) =>
    index === same ? { ...entry, minutes: entry.minutes + minutes } : entry,
  );
}

/** An action that ended in a minute, with its whole length. */
type Ended = { landed: CampLanded; minutes: number };

/**
 * The line with one more minute. That minute belongs to what the character does after its pick, so an
 * action holds exactly its length: from the minute that started it to the one before its end.
 */
function withMinute(
  line: CampReportLine,
  { current, stop }: CampCharacter,
  ended: Ended | null,
): CampReportLine {
  const minutes = line.minutes + 1;
  let { made, practice, stops } = line;
  if (current === null && stop !== null) stops = withStop(stops, stop, 1);
  if (ended !== null) {
    const { landed } = ended;
    // A cooking counts by its portions (D-1009).
    if (landed.made !== null)
      made = {
        ...made,
        [landed.made]: (made[landed.made] ?? 0) + landed.pieces,
      };
    practice = sumPractice(practice, landed.practice);
    if (landed.reason !== null) {
      // The action may have begun before the absence, whose minutes alone the line holds.
      const stood = stops.reduce((sum, entry) => sum + entry.minutes, 0);
      const lost = Math.min(ended.minutes, minutes - stood);
      stops = withStop(stops, landed.reason, lost);
    }
  }
  return { ...line, minutes, made, practice, stops };
}

function withLine(
  report: CampReportLine[],
  characterId: CharacterId,
  change: (line: CampReportLine) => CampReportLine,
): CampReportLine[] {
  const at = report.findIndex((line) => line.characterId === characterId);
  if (at >= 0)
    return report.map((line, index) => (index === at ? change(line) : line));
  const line = { characterId, minutes: 0, made: {}, practice: {}, stops: [] };
  return [...report, change(line)];
}

/**
 * One minute of the character at `index` of the team, which must be at the camp. A `counted` minute,
 * one of an absence, enters the character's line of the report where it has a camp program.
 */
export function campCharacterMinute(
  frame: CampFrame,
  index: number,
  counted: boolean,
): CampFrame {
  return campWaitingMinute(frame, index, counted, () => false).frame;
}

/**
 * The minute of `campCharacterMinute` for a character whose earning loop waits for its whole set.
 * `isWhole` is asked only where no action is under way, after the end of one and before the next is
 * picked (D-239). `setsOff` says that the set is whole: the character then begins nothing, and the
 * minute is still one of the camp, with no stop of its work.
 */
export function campWaitingMinute(
  frame: CampFrame,
  index: number,
  counted: boolean,
  isWhole: WholeSetCheck,
): { frame: CampFrame; setsOff: boolean } {
  let { store, report } = frame;
  const given = frame.members[index];
  const work = given.work ?? campWorkOf(frame.state, given.character);
  let member: CampMember = {
    ...given,
    work,
    camp: livedMinute(given.character, given.camp),
    passed: true,
  };
  let ended: Ended | null = null;
  const { current } = member.camp;
  if (current !== null && current.minutesLeft <= 0) {
    const landed = campLanded(store, member.character, member.camp);
    ended = { landed, minutes: current.minutes };
    store = landed.store;
    member = { ...member, character: landed.character, camp: landed.camp };
  }
  const setsOff =
    member.camp.current === null && isWhole(store.chest, member.character);
  if (setsOff) member = { ...member, camp: { ...member.camp, stop: null } };
  else if (member.camp.current === null)
    ({ store, member } = pickedNext(store, member, work));
  if (counted && work.program !== null)
    report = withLine(report, member.character.id, (line) =>
      withMinute(line, member.camp, ended),
    );
  const members = [...frame.members];
  members[index] = member;
  return { frame: { ...frame, store, members, report }, setsOff };
}
