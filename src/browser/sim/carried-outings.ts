// The reader of the outings of an old saved document (D-546): the manual map run, a journey, which is
// read as that run is, and the earning loops that carrying or a reset closes, read as far as their data
// allow. Each outing gives whose it is, the gear and wear on its character, its backpack with its pieces,
// and for a manual run how it ended; a loop gives the practice waiting in it and of its run going on, and
// whether it has a map run at all; the manual run gives its copy of the program with the base; a journey
// going on gives besides its practice and the distance it reached. A
// character the team no longer lists gives its gear as a pile and no practice. It throws for no value of
// a document.
import { addedUpTo } from "./carried-numbers.js";
import { gearSlots } from "./character.js";
import type { CarriedFunctions, CarriedPrograms } from "./carried-programs.js";
import { carriedFunctions, carriedPrograms } from "./carried-programs.js";
import {
  carriedTeam,
  type CarriedTeam,
  type LostThing,
} from "./carried-team.js";
import type { Goods } from "./closed-outings.js";
import { ITEMS, type ItemId } from "./data/items.js";
import type { SkillId } from "./data/skills.js";
import { isPlainObject, ownField } from "./document-checks.js";
import { formerIdentifier, type FormerSource } from "./former-names-lookup.js";
import { KEPT_FROM, type KeptFrom } from "./kept-copy.js";
import { keptPieceByPiece } from "./piece-keeping.js";
import { mapProgramById, suggestedProgramName } from "./programs.js";
import { count, givenName, orNothing } from "./saved-game.js";
import type {
  CharacterId,
  Gear,
  GearPieces,
  Program,
  ProgramFunction,
  ProgramId,
  Wear,
} from "./types.js";

/**
 * How a manual map run ended, and whether that end is settled yet (D-546). `unreadable` is an end the
 * reader cannot tell apart, a key absent or of another shape than null: the run gives nothing back,
 * since a run that may have ended must not hand its gear over twice, and nothing is settled for it.
 */
export type OutingEnd = {
  kind: "death" | "completion" | "unreadable";
  settled: boolean;
};

/** What an outing holds on its character, and the gear that goes to the chest. */
export type Holding = {
  /** The character's gear, pieces and wear, or null where the team no longer lists the character. */
  onCharacter: { gear: Gear; gearPieces: GearPieces; wear: Wear } | null;
  /** The gear that goes to the chest: what finds no place on a listed character, or all gear of a lost one. */
  pile: Goods;
};

/** The manual map run as the closing reads it; `characterId` is null where the team no longer lists it. */
export type CarriedRun = {
  characterId: CharacterId | null;
  /** Null only while the run goes on. */
  end: OutingEnd | null;
  /**
   * Filled whether or not the run ended. Where `end` is not null the gear is not given back, since
   * the end gave it already, or cannot be told apart from one that did; the closing skips it there.
   */
  holding: Holding;
  backpack: Goods;
};

/** An earning loop as the closing reads it: the practice waiting in it and in its run going on. */
export type CarriedLoop = {
  characterId: CharacterId | null;
  /** The loop holds no map run, as while it waits for its set (D-179), so it has nothing to give back. */
  noRun: boolean;
  practice: Partial<Record<SkillId, number>>;
  /** The names of the skills gone from the data whose practice waits here, and is lost (D-563). */
  goneSkills: string[];
  holding: Holding;
  backpack: Goods;
};

/**
 * The copy of the manual run's program. `program` is undefined where the copy cannot be read, and
 * `base` where the base cannot; `programId` is the number of the program on the list, null where it
 * is no longer there, and `name` is the name the copy's program has or had. The functions are those of
 * the copy and of its base that can be read, absent where it has none.
 */
export type CarriedCopy = {
  program: Program | undefined;
  base: Program | undefined;
  programId: ProgramId | null;
  deletedName: string | null;
  name: string;
  functions?: ProgramFunction[];
  baseFunctions?: ProgramFunction[];
};

/** What the reader gives of the outings; `lost` names what cannot be kept. */
export type CarriedOutings = {
  run: CarriedRun | null;
  loops: CarriedLoop[];
  copy: CarriedCopy | null;
  lost: LostThing[];
};

type OutingRead = {
  characterId: CharacterId | null;
  holding: Holding;
  backpack: Goods;
  lost: LostThing[];
};

/** A character's number as a document holds it: a safe integer, else null. */
function numberOf(value: unknown): number | null {
  return typeof value === "number" && Number.isSafeInteger(value)
    ? value
    : null;
}

/** A pile's count of a kind kept piece by piece follows its pieces, as the chest's own reading does. */
function withPieceCounts(pile: Goods): Goods {
  const counts = { ...pile.counts };
  for (const piece of pile.pieces) {
    if (keptPieceByPiece(piece.kind))
      counts[piece.kind] = addedUpTo(counts[piece.kind] ?? 0, 1);
  }
  return { counts, pieces: pile.pieces };
}

/**
 * The gear, wear and backpack of one character of an outing, read by the team reader as its own
 * character and chest. A character the team lists is read with the archetype the team holds for it;
 * one it does not list reads its gear as a pile, with no archetype to hold it by.
 */
function readOuting(
  character: unknown,
  docId: number | null,
  team: CarriedTeam,
  source?: FormerSource,
): OutingRead {
  const listed =
    docId !== null && team.documentNumbers.has(docId) ? docId : null;
  const archetypeId =
    listed === null
      ? undefined
      : team.team.characters.find((held) => held.id === listed)?.archetypeId;
  const read = carriedTeam(
    {
      characters: [
        {
          archetypeId,
          gear: ownField(character, "gear"),
          gearPieces: ownField(character, "gearPieces"),
          wear: ownField(character, "wear"),
          skills: {},
          completedMaps: [],
        },
      ],
      chest: { pieces: ownField(character, "backpack") },
      chestPieces: ownField(character, "backpackPieces"),
    },
    undefined,
    0,
    source,
  );
  const backpack: Goods = {
    counts: read.team.chest.pieces,
    pieces: read.team.chestPieces,
  };
  const kept = read.team.characters[0];
  if (listed !== null && kept !== undefined) {
    return {
      characterId: listed,
      holding: {
        onCharacter: {
          gear: kept.gear,
          gearPieces: kept.gearPieces,
          wear: kept.wear,
        },
        pile: withPieceCounts(read.pile),
      },
      backpack,
      lost: read.lost,
    };
  }
  // The team reader lists the lost character first, then the names of its gear and of its chest.
  return {
    characterId: null,
    holding: { onCharacter: null, pile: withPieceCounts(read.pile) },
    backpack,
    lost: read.lost.slice(1),
  };
}

/** Whether a value is held: neither absent nor null. */
function held(value: unknown): boolean {
  return value !== null && value !== undefined;
}

/**
 * How the manual run of a document ended, null while it goes on. A death or a completion of any shape that is not null is an end, settled
 * when its settlement is held. Only both keys held as null mean a run going on; any other shape, a
 * key absent included, is an end nobody can read, which gives nothing back and is settled as nothing.
 */
export function outingEnd(run: unknown): OutingEnd | null {
  const death = ownField(run, "death");
  if (held(death))
    return { kind: "death", settled: held(ownField(run, "deathSettlement")) };
  const completion = ownField(run, "completion");
  if (held(completion))
    return {
      kind: "completion",
      settled: held(ownField(run, "completionSettlement")),
    };
  if (death === null && completion === null) return null;
  return { kind: "unreadable", settled: true };
}

/**
 * The practice of a document's record by skill, each count a safe integer; an unreadable count is
 * none. Of a skill gone from the data only the name is given, where the count is not 0.
 */
function practiceOf(
  value: unknown,
  source?: FormerSource,
): { practice: Partial<Record<SkillId, number>>; goneSkills: string[] } {
  const practice: Partial<Record<SkillId, number>> = {};
  const goneSkills: string[] = [];
  if (!isPlainObject(value)) return { practice, goneSkills };
  for (const key of Reflect.ownKeys(value)) {
    if (typeof key !== "string") continue;
    const answer = formerIdentifier("skills", key, source);
    const amount = orNothing(() => count(ownField(value, key)));
    if (answer.kind === "gone") {
      if (amount !== 0) goneSkills.push(answer.name);
      continue;
    }
    const skill = answer.id as SkillId;
    if (amount !== undefined)
      practice[skill] = addedUpTo(practice[skill] ?? 0, amount);
  }
  return { practice, goneSkills };
}

/**
 * What a journey going on brings to its character beside what it holds (D-1530): its practice by skill,
 * the names of the skills gone from the data in which it holds practice, and the distance it reached,
 * one nobody can read as 0.
 */
export type CarriedTravel = {
  practice: Partial<Record<SkillId, number>>;
  goneSkills: string[];
  farthest: number;
};

export function carriedTravel(
  journey: unknown,
  source?: FormerSource,
): CarriedTravel {
  return {
    ...practiceOf(ownField(journey, "practice"), source),
    farthest: orNothing(() => count(ownField(journey, "farthest"))) ?? 0,
  };
}

/** Each skill's practice of the records summed, each sum stopped at the largest safe integer. */
function summedPractice(
  ...records: Partial<Record<SkillId, number>>[]
): Partial<Record<SkillId, number>> {
  const sum: Partial<Record<SkillId, number>> = {};
  for (const record of records)
    for (const [skill, amount] of Object.entries(record))
      sum[skill as SkillId] = addedUpTo(
        sum[skill as SkillId] ?? 0,
        amount ?? 0,
      );
  return sum;
}

/** One program that may use `functions`, read as an element of the list is; undefined where it is lost. */
function programOf(
  value: unknown,
  functions: CarriedFunctions,
  source?: FormerSource,
): Program | undefined {
  const read = carriedPrograms(
    [{ name: "copy", program: value }],
    undefined,
    source,
    functions,
  );
  return read.lost.length === 0 ? read.programs[0]?.program : undefined;
}

/**
 * The copy of the manual run: its program and its base read as the program reader reads them, each with
 * the functions the copy holds for it, its program number kept where the list holds that map program,
 * and its name. The name is that of the program on the list, else the name the program had when it was
 * deleted, else a new program's name.
 */
function copyOf(
  value: unknown,
  programs: CarriedPrograms,
  source?: FormerSource,
): CarriedCopy {
  const number = numberOf(ownField(value, "programId"));
  const onList =
    number !== null && programs.documentNumbers.has(number)
      ? mapProgramById(programs.programs, number)
      : undefined;
  const deletedName = orNothing(() =>
    givenName(ownField(value, "deletedName")),
  );
  // Two functions of a copy may share a name, where the player gave it on the list to another one. A
  // number of the copy that cannot stay takes one the player's list has not handed out, so that the
  // kept program takes no other function of the list for it.
  const functionsOf = (key: "functions" | "baseFunctions") => {
    const held = ownField(value, key);
    return carriedFunctions(
      held,
      held === undefined ? undefined : programs.nextFunctionId,
      source,
      (_taken, name) => name,
    );
  };
  const functions = functionsOf("functions");
  const baseFunctions = functionsOf("baseFunctions");
  return {
    program: programOf(ownField(value, "program"), functions, source),
    base: programOf(ownField(value, "base"), baseFunctions, source),
    ...(functions.list.functions && { functions: functions.list.functions }),
    ...(baseFunctions.list.functions && {
      baseFunctions: baseFunctions.list.functions,
    }),
    programId: onList?.id ?? null,
    deletedName: deletedName ?? null,
    name:
      onList?.name ?? deletedName ?? suggestedProgramName(programs.programs),
  };
}

/** The manual map run of the document, read as far as it can be. */
function manualRun(
  value: unknown,
  team: CarriedTeam,
  source?: FormerSource,
): { run: CarriedRun; lost: LostThing[] } {
  const character = ownField(value, "character");
  const outing = readOuting(
    character,
    numberOf(ownField(character, "id")),
    team,
    source,
  );
  const end = outingEnd(value);
  return {
    run: {
      characterId: outing.characterId,
      end,
      holding: outing.holding,
      backpack: outing.backpack,
    },
    lost:
      end?.kind === "unreadable"
        ? [...outing.lost, ...heldNames(outing, team)]
        : outing.lost,
  };
}

/**
 * The items an outing holds that its character does not wear, in its pile and in its backpack, one
 * name per kind with its count. An unreadable end gives none of them back, so they are named as lost.
 */
function heldNames(outing: OutingRead, team: CarriedTeam): LostThing[] {
  const kinds = new Map<ItemId, number>();
  const hold = (item: ItemId, amount: number) => {
    if (amount > 0) kinds.set(item, addedUpTo(kinds.get(item) ?? 0, amount));
  };
  const owner = team.team.characters.find(
    (held) => held.id === outing.characterId,
  );
  const gear = outing.holding.onCharacter?.gear;
  for (const slot of gearSlots()) {
    const item = gear?.[slot] ?? null;
    if (item !== null && owner?.gear[slot] !== item) hold(item, 1);
  }
  for (const goods of [outing.holding.pile, outing.backpack])
    for (const [item, amount] of Object.entries(goods.counts))
      hold(item as ItemId, amount ?? 0);
  const of = owner?.name;
  return [...kinds].map(([item, count]) => ({
    kind: "item",
    name: ITEMS[item].name,
    ...(of !== undefined && { of }),
    count,
  }));
}

/**
 * One earning loop of the document, under the number its key names. Its run's practice counts only
 * while the run goes on, as the closing pays it; a loop of a character the team lost pays nothing.
 */
function loopOf(
  key: string,
  value: unknown,
  team: CarriedTeam,
  source?: FormerSource,
): { loop: CarriedLoop; lost: LostThing[] } {
  const run = ownField(value, "run");
  const docId = /^(0|[1-9]\d*)$/.test(key) ? numberOf(Number(key)) : null;
  const outing = readOuting(ownField(run, "character"), docId, team, source);
  const going = ownField(run, "death") === null;
  const waiting = practiceOf(ownField(value, "practice"), source);
  const ofRun = practiceOf(
    going ? ownField(run, "practice") : undefined,
    source,
  );
  const listed = outing.characterId !== null;
  return {
    loop: {
      characterId: outing.characterId,
      noRun: run === null,
      practice: listed ? summedPractice(waiting.practice, ofRun.practice) : {},
      goneSkills: listed ? [...waiting.goneSkills, ...ofRun.goneSkills] : [],
      holding: outing.holding,
      backpack: outing.backpack,
    },
    lost: outing.lost,
  };
}

/**
 * The outings of an old document: its manual map run or, where `from` says so, its journey (`run`), its
 * earning loops (`loops`, by the character's key), read against the team the team reader gives and the
 * programs the program reader gives. An outing of a character the team no longer lists gives its gear and
 * backpack as a pile and no practice; an unreadable copy is named under the name it would have had as a
 * kept program.
 */
export function carriedOutings(
  run: unknown,
  loops: unknown,
  team: CarriedTeam,
  programs: CarriedPrograms,
  source?: FormerSource,
  from: KeptFrom = "run",
): CarriedOutings {
  const lost: LostThing[] = [];
  const manual =
    run === null || run === undefined ? null : manualRun(run, team, source);
  if (manual) lost.push(...manual.lost);
  const copy =
    manual === null ? null : copyOf(ownField(run, "copy"), programs, source);
  if (copy && copy.program === undefined)
    lost.push({ kind: "program", name: `${copy.name} ${KEPT_FROM[from]}` });
  const loopList: CarriedLoop[] = [];
  if (isPlainObject(loops))
    for (const key of Reflect.ownKeys(loops)) {
      if (typeof key !== "string") continue;
      const read = loopOf(key, ownField(loops, key), team, source);
      loopList.push(read.loop);
      lost.push(...read.lost);
    }
  return {
    run: manual?.run ?? null,
    loops: loopList,
    copy,
    lost,
  };
}
