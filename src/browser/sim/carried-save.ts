// The one public entry of the reader of saved game states (D-206, D-213): a document of an older
// version, or one of the current version the load refused, goes into a new game in parts, each unit of
// the reader resting on the ones before it, and the strict load is the last gate of what comes out. It
// throws for no value of a document; a refusal at the gate is a fault of this code and is thrown.
import { campCharacterOf, newCamp } from "./camp-state.js";
import { addedUpTo } from "./carried-numbers.js";
import {
  carriedOutings,
  outingEnd,
  type CarriedCopy,
  type CarriedLoop,
  type CarriedOutings,
  type CarriedRun,
} from "./carried-outings.js";
import {
  carriedPrograms,
  namesPassedOver,
  namesWithGone,
  passedOverWords,
  type CarriedPrograms,
} from "./carried-programs.js";
import {
  carriedTeam,
  type CarriedTeam,
  type LostKind,
  type LostThing,
  type UnreadPart,
} from "./carried-team.js";
import {
  keptTrees,
  TODAY_TREES,
  type EmptiedTree,
  type KeptTrees,
} from "./carried-trees.js";
import { gearSlots, newBackpack, newGear, newGearPieces } from "./character.js";
import { closedOutings, type Goods } from "./closed-outings.js";
import { completedUnderstanding } from "./completed-understanding.js";
import type { ArchetypeId } from "./data/archetypes.js";
import { BALANCE } from "./data/balance.js";
import { HINTS, type HintId } from "./data/hints.js";
import { ITEMS, type ItemId } from "./data/items.js";
import type { MapId } from "./data/maps.js";
import type { SkillId } from "./data/skills.js";
import {
  isPlainObject,
  listWithoutHoles,
  ownField,
} from "./document-checks.js";
import { formerIdentifier, type FormerSource } from "./former-names-lookup.js";
import { newGame, withSaveTime } from "./game.js";
import { keepCopy, type KeptCopy } from "./kept-copy.js";
import { keptPieceByPiece } from "./pieces.js";
import { mapProgramById, programById } from "./programs.js";
import { resurrectionHasUse } from "./resurrection.js";
import {
  count,
  finite,
  givenName,
  identity,
  integer,
  loadSavedGame,
  orNothing,
  SAVED_GAME_VERSION,
  savedGame,
} from "./saved-game.js";
import { DISCOVERABLE_ITEMS } from "./understanding.js";
import type {
  Camp,
  CharacterId,
  EarningLoop,
  GameMapRun,
  GameState,
  KnowledgeSeen,
  Pace,
  ProgramId,
  ProgramKind,
  RunCharacter,
  Team,
  Understanding,
} from "./types.js";
import { newWear } from "./wear.js";

/** The oldest version of the saved game state the reader carries (D-206). */
export const FIRST_CARRIED_VERSION = 24;

/** The first version in which the mage passes over the rules of making and repair that a craftsman does (D-563). */
const MAGE_PASSES_OVER_FROM = 27;

/** A part of the document that could not be read, by the name the player reads for it. */
const PART_NAMES: Record<
  UnreadPart | "programs" | "understanding" | "maps" | "run" | "loops",
  string
> = {
  team: "Drużyna",
  chest: "Skrzynka",
  resurrection: "Wskrzeszenia",
  understanding: "Wiedza",
  maps: "Mapy",
  programs: "Programy",
  run: "Wyprawa",
  loops: "Pętle",
};

type Part = keyof typeof PART_NAMES;

/** The kinds of the losses in the order the notice names them (D-96). */
const LOSS_KINDS = [
  "character",
  "skill",
  "branch",
  "item",
  "map",
  "discovery",
  "program",
  "part",
] as const satisfies readonly (LostKind | "discovery" | "part")[];

/** A loss as the notice names it: a skill and a branch with their character, equal losses as one. */
export type CarryingLoss = {
  kind: (typeof LOSS_KINDS)[number];
  name: string;
  of?: string;
  count: number;
};

/** What the carrying did, as plain data from which the view makes its notice (D-96). */
export type CarryingReport = {
  /** Whether the document was one of the current version, which the load refused (D-213). */
  rescued: boolean;
  /** Whether a manual map run or an earning loop that went on, or whose end cannot be read, ended. */
  outingEnded: boolean;
  emptiedTrees: EmptiedTree[];
  lost: CarryingLoss[];
  /** The names of the programs that hold a gone part (D-547). */
  programsWithGone: string[];
  /** The names of the programs with a rule the mage now passes over, from a version before 27 alone (D-563). */
  programsPassedOver: string[];
  /** The words of the mage and of the maker in that sentence, as the data gives them (D-563). */
  passedOverWords: { mageWord: string; makerWord: string };
  /** The name of the program made from the copy of the manual map run, or null where none was (D-546). */
  keptProgram: string | null;
};

/** What the reader answers for a document. */
export type Carrying =
  | { kind: "tooOld" }
  | { kind: "notReadable" }
  | { kind: "carried"; state: GameState; report: CarryingReport };

function textKeys(value: unknown): string[] {
  return isPlainObject(value)
    ? Reflect.ownKeys(value).filter((key) => typeof key === "string")
    : [];
}

/**
 * What the closing does with the manual map run: `goesOn` gives everything back, `death` settles a
 * death and `completion` a first completion that wait for it, `over` is an end already settled or a
 * completion of a map solved before, which has nothing to settle, and `unreadable` an end nobody can
 * tell; the last two give nothing back.
 */
type RunFate =
  "none" | "goesOn" | "death" | "completion" | "over" | "unreadable";

function runFate(run: unknown): RunFate {
  if (run === null || run === undefined) return "none";
  const end = outingEnd(run);
  if (end === null) return "goesOn";
  if (end.kind === "unreadable") return "unreadable";
  if (end.settled) return "over";
  if (end.kind === "death") return "death";
  return ownField(run, "solvedMapRun") === false ? "completion" : "over";
}

/** Whether the character of an outing in the document says what the slot holds, a piece alone included. */
function holdsSlot(character: unknown, slot: string): boolean {
  const piece = ownField(ownField(character, "gearPieces"), slot);
  return (
    ownField(ownField(character, "gear"), slot) !== undefined ||
    (piece !== undefined && piece !== null)
  );
}

/** Whether anything an outing carries on its character stands in a shape nobody can read. */
function carriedUnread(character: unknown): boolean {
  return (
    !["gear", "gearPieces", "backpack"].every((field) =>
      isPlainObject(ownField(character, field)),
    ) || listWithoutHoles(ownField(character, "backpackPieces")) === undefined
  );
}

const outingCharacter = (loop: unknown) =>
  ownField(ownField(loop, "run"), "character");

/** The place in the list of the character a document numbers `key`, first one the reader will keep. */
function ownerPlace(
  characters: readonly unknown[],
  key: string,
  source?: FormerSource,
): number | undefined {
  const places = [...characters.keys()].filter((at) => {
    const id = ownField(characters[at], "id");
    return typeof id === "number" && String(id) === key;
  });
  return (
    places.find((at) => {
      const archetype = ownField(characters[at], "archetypeId");
      return (
        typeof archetype === "string" &&
        formerIdentifier("archetypes", archetype, source).kind === "today"
      );
    }) ?? places[0]
  );
}

/** A character of the document without the gear its outings hold, the slots the player changed kept. */
function withoutHeldGear(character: unknown, holders: readonly unknown[]) {
  if (!isPlainObject(character)) return character;
  const changed = listWithoutHoles(ownField(character, "changedSlots")) ?? [];
  const left = (field: string): unknown => {
    const gear = ownField(character, field);
    if (!isPlainObject(gear)) return gear;
    return Object.fromEntries(
      textKeys(gear)
        .filter(
          (slot) =>
            changed.includes(slot) ||
            !holders.some((holder) => holdsSlot(holder, slot)),
        )
        .map((slot) => [slot, ownField(gear, slot)]),
    );
  };
  return { ...character, gear: left("gear"), gearPieces: left("gearPieces") };
}

/**
 * The team of the document without the gear that an outing gives back: the slots of the character and
 * of its outing hold the same things, so reading both would bring them back, or name them, twice. A
 * list of characters nobody can read is read as an empty one, so that the chest beside it stays.
 */
function teamBesideOutings(
  team: unknown,
  run: unknown,
  loops: unknown,
  source?: FormerSource,
): unknown {
  if (!isPlainObject(team)) return team;
  const characters = listWithoutHoles(ownField(team, "characters")) ?? [];
  const holders = new Map<number, unknown[]>();
  const hold = (keys: readonly string[], character: unknown) => {
    for (const key of keys) {
      const at = ownerPlace(characters, key, source);
      if (at === undefined) continue;
      holders.set(at, [...(holders.get(at) ?? []), character]);
      return;
    }
  };
  const idOf = (character: unknown) => {
    const id = ownField(character, "id");
    return typeof id === "number" ? String(id) : "";
  };
  if (["goesOn", "death"].includes(runFate(run))) {
    const character = ownField(run, "character");
    hold([idOf(character)], character);
  }
  for (const key of textKeys(loops)) {
    const character = outingCharacter(ownField(loops, key));
    hold([key, idOf(character)], character);
  }
  return {
    ...team,
    characters: characters.map((character, at) =>
      withoutHeldGear(character, holders.get(at) ?? []),
    ),
  };
}

/**
 * The manual run with the name its copy's program has in the document in place of the deleted name it
 * lacks, so that the copy of a program the reader loses is still named after it (D-169, D-546).
 */
function withProgramName(run: unknown, programs: unknown): unknown {
  const copy = ownField(run, "copy");
  if (!isPlainObject(run) || !isPlainObject(copy)) return run;
  const nameIn = (value: unknown, key: string) =>
    orNothing(() => givenName(ownField(value, key)));
  if (nameIn(copy, "deletedName") !== undefined) return run;
  const id = ownField(copy, "programId");
  const program = (listWithoutHoles(programs) ?? []).find(
    (saved) => typeof id === "number" && ownField(saved, "id") === id,
  );
  const deletedName = nameIn(program, "name");
  return deletedName === undefined
    ? run
    : { ...run, copy: { ...copy, deletedName } };
}

/** The outings of the document, and what of them is lost beside what the closing finds no room for. */
type ReadOutings = {
  fate: RunFate;
  run: CarriedRun | null;
  copy: CarriedCopy | null;
  loops: CarriedLoop[];
  /** Whether the gear of the manual run comes back: from one going on, and from a death that takes none. */
  runGearBack: boolean;
  lost: LostThing[];
  unread: Part[];
};

/**
 * The manual run and the loops read against the team and the programs. What a run that gives nothing
 * back held is no loss of the carrying, since its end settled it, but for an end nobody can read.
 */
function readOutings(
  game: object,
  team: CarriedTeam,
  programs: CarriedPrograms,
  nowMs: number,
  source?: FormerSource,
): ReadOutings {
  const run = withProgramName(
    ownField(game, "run"),
    ownField(game, "programs"),
  );
  const loops = ownField(game, "loops");
  const fate = runFate(run);
  const runGearBack =
    fate === "goesOn" ||
    (fate === "death" && resurrectionHasUse(team.team, nowMs));
  const read = (one: unknown, many: unknown): CarriedOutings =>
    carriedOutings(one, many, team, programs, source);
  const character = ownField(run, "character");
  // A death takes the backpack, so nothing of it is read there to be named.
  const manual = read(
    fate === "death" && isPlainObject(run) && isPlainObject(character)
      ? {
          ...run,
          character: { ...character, backpack: {}, backpackPieces: [] },
        }
      : run,
    {},
  );
  const looping = read(null, loops);
  const unread: Part[] = [];
  if (
    (run !== null && !isPlainObject(run)) ||
    ((fate === "goesOn" || fate === "unreadable") && carriedUnread(character))
  )
    unread.push("run");
  if (
    !isPlainObject(loops) ||
    textKeys(loops).some((key) =>
      carriedUnread(outingCharacter(ownField(loops, key))),
    )
  )
    unread.push("loops");
  return {
    fate,
    run: manual.run,
    copy: manual.copy,
    loops: looping.loops,
    runGearBack,
    lost: [
      ...manual.lost.filter(
        ({ kind }) =>
          kind === "program" || runGearBack || fate === "unreadable",
      ),
      ...looping.lost,
    ],
    unread,
  };
}

/**
 * The skills gone from the data that a character of the carried team loses practice in (D-563), each
 * named once for it, whether the practice stood on the character or waited at its loop. A death
 * settled by the closing that took all the practice (D-190) left the carrying none of its own to take.
 */
function lostGoneSkills(
  { team, goneSkills }: CarriedTeam,
  loops: readonly CarriedLoop[],
  closedTeam: Team,
): LostThing[] {
  return closedTeam.characters.flatMap(({ id, name, generation }) => {
    const before = team.characters.find((character) => character.id === id);
    const names = new Set([
      ...(before?.generation === generation ? (goneSkills.get(id) ?? []) : []),
      ...loops
        .filter((loop) => loop.characterId === id)
        .flatMap((loop) => loop.goneSkills),
    ]);
    return [...names].map((skill) => ({
      kind: "skill" as const,
      name: skill,
      of: name,
    }));
  });
}

/** Goods put together in the closing's convention: a kind kept piece by piece counts by its pieces alone. */
function goodsOf(...goods: readonly Goods[]): Goods {
  const counts: Goods["counts"] = {};
  const add = (item: ItemId, amount: number) => {
    counts[item] = addedUpTo(counts[item] ?? 0, amount);
  };
  for (const { counts: held } of goods)
    for (const [item, amount] of Object.entries(held))
      if (!keptPieceByPiece(item as ItemId)) add(item as ItemId, amount);
  const pieces = goods.flatMap((one) => one.pieces);
  for (const { kind } of pieces) add(kind, 1);
  return { counts, pieces };
}

/**
 * The character of an outing as the closing reads it. A slot, or the wear, the outing's own data do not
 * give stays as the team holds it. `unlisted` numbers a character the team does not list, whose gear
 * the closing sends to the chest.
 */
function heldByOuting(
  outing: Pick<CarriedRun, "characterId" | "holding" | "backpack">,
  raw: unknown,
  team: Team,
  unlisted: CharacterId,
): Partial<RunCharacter> {
  const own = team.characters.find(({ id }) => id === outing.characterId);
  const { onCharacter } = outing.holding;
  const gear = { ...(onCharacter?.gear ?? newGear()) };
  const gearPieces = { ...(onCharacter?.gearPieces ?? newGearPieces()) };
  let wear = onCharacter?.wear ?? newWear();
  if (own) {
    for (const slot of gearSlots()) {
      if (holdsSlot(raw, slot) || own.changedSlots.includes(slot)) continue;
      gear[slot] = own.gear[slot];
      gearPieces[slot] = own.gearPieces[slot];
    }
    if (!isPlainObject(ownField(raw, "wear"))) wear = own.wear;
  }
  const backpack = goodsOf(outing.backpack);
  return {
    id: own?.id ?? unlisted,
    gear,
    gearPieces,
    wear,
    backpack: { ...newBackpack(), ...backpack.counts },
    backpackPieces: [...backpack.pieces],
  };
}

/**
 * The team after its outings closed (D-546), by the closing a reset uses. The closing reads of a run
 * and of a loop only the fields given here, so the rest of their types is left out. A character that
 * a damaged document puts both on the manual run and in a loop stands by its loop, and the gear of the
 * run goes to the chest, since one slot cannot take both.
 */
function closed(
  base: GameState,
  { team, pile }: CarriedTeam,
  outings: ReadOutings,
  game: object,
  nowMs: number,
) {
  const { fate, run } = outings;
  const rawLoops = ownField(game, "loops");
  const rawKeys = textKeys(rawLoops);
  const loops: GameState["loops"] = {};
  const loopPiles = outings.loops.map((loop, at) => {
    const raw = outingCharacter(ownField(rawLoops, rawKeys[at]));
    // The numbers below zero name no character: the team's start from 1 and the manual run takes 0.
    const character = heldByOuting(loop, raw, team, -1 - at);
    loops[character.id!] = {
      practice: loop.practice,
      run: { character, death: null, practice: {} },
    } as unknown as EarningLoop;
    return loop.holding.pile;
  });
  const inLoop = outings.loops.some(
    (loop) =>
      loop.characterId !== null && loop.characterId === run?.characterId,
  );
  let manual: GameMapRun | null = null;
  if (run && ["goesOn", "death", "completion"].includes(fate))
    manual = {
      character: heldByOuting(
        inLoop ? { ...run, characterId: null } : run,
        ownField(ownField(game, "run"), "character"),
        team,
        0,
      ),
      death: fate === "death" ? {} : null,
      deathSettlement: null,
      completion: fate === "completion" ? {} : null,
      completionSettlement: null,
      solvedMapRun: false,
    } as unknown as GameMapRun;
  const runPile = run && outings.runGearBack ? [run.holding.pile] : [];
  return closedOutings(
    { ...base, team, run: manual, loops },
    goodsOf(pile, ...runPile, ...loopPiles),
    nowMs,
  );
}

/** The programs with the unsaved changes of the copy kept; an unreadable base counts as a difference. */
function withCopyKept(
  { programs, nextProgramId }: CarriedPrograms,
  copy: CarriedCopy | null,
): KeptCopy {
  if (!copy?.program) return { programs, nextProgramId, name: null };
  const { program, base, programId, deletedName, name } = copy;
  return keepCopy(
    programs,
    nextProgramId,
    base
      ? { program, base, programId, deletedName }
      : { program, base: program, programId: null, deletedName: name },
  );
}

/** The catalogue of the former names each list of the Understanding is of. */
const LIST_CATALOGUES = {
  trees: "skills",
  actions: "actions",
  conditions: "conditions",
  items: "items",
  creatures: "creatures",
  archetypes: "archetypes",
} as const satisfies Record<keyof Understanding, string>;

/**
 * The version from which the saved game holds a list the first carried version lacks. A document older
 * than that lost nothing by its absence. A version that adds a list, or any other field the reader
 * names when it cannot read it, needs its entry here or a check of the same kind.
 */
const LIST_SINCE: Partial<Record<keyof Understanding, number>> = {
  archetypes: 25,
};

type Discovered = {
  held: Record<keyof Understanding, string[]>;
  /** How many of the entries the player saw on Wiedza are still held; none where the count is unreadable. */
  seen: Partial<Record<keyof Understanding, number>>;
  lost: string[];
  read: boolean;
};

/**
 * The Understanding of the document under today's identifiers, a gone entry lost and named, but for
 * the tree of a skill the data removed, which is named only with the practice lost in it.
 */
function discovered(
  value: unknown,
  seenValue: unknown,
  version: number,
  source?: FormerSource,
): Discovered {
  const found: Discovered = {
    held: {
      trees: [],
      actions: [],
      conditions: [],
      items: [],
      creatures: [],
      archetypes: [],
    },
    seen: {},
    lost: [],
    read: true,
  };
  for (const key of Object.keys(LIST_CATALOGUES) as (keyof Understanding)[]) {
    const saved = ownField(value, key);
    const list = listWithoutHoles(saved);
    const tooOldForIt = saved === undefined && version < (LIST_SINCE[key] ?? 0);
    const seen = orNothing(() => count(ownField(seenValue, key)));
    const held = new Set<string>();
    let stillSeen = 0;
    if (list === undefined && !tooOldForIt) found.read = false;
    for (const [at, entry] of (list ?? []).entries()) {
      if (typeof entry !== "string") {
        found.read = false;
        continue;
      }
      // The campfire and the furnace are discovered as items and stand in no catalogue of the items.
      const answer =
        key === "items" &&
        Object.hasOwn(DISCOVERABLE_ITEMS, entry) &&
        !Object.hasOwn(ITEMS, entry)
          ? ({ kind: "today", id: entry } as const)
          : formerIdentifier(LIST_CATALOGUES[key], entry, source);
      if (answer.kind === "gone") {
        // A removed skill is named only where a character loses practice in it (D-563), not for its
        // tree. An identifier with no former name answers itself, and nothing else would name it.
        if (key !== "trees" || answer.name === entry)
          found.lost.push(answer.name);
        continue;
      }
      if (!held.has(answer.id) && seen !== undefined && at < seen)
        stillSeen += 1;
      held.add(answer.id);
    }
    found.held[key] = [...held];
    if (seen !== undefined) found.seen[key] = stillSeen;
  }
  return found;
}

/**
 * The Understanding of the carried game (D-548): what the document holds, the archetype of each
 * carried character and the tree of each skill it practised or bought ranks in, and what follows from
 * them; and what the player saw of it on Wiedza, everything the carrying added counting as not seen.
 */
function understood(
  { held, seen }: Discovered,
  team: Team,
  base: GameState,
): Pick<GameState, "understanding" | "knowledgeSeen"> {
  const archetypes = new Set(held.archetypes);
  const trees = new Set(held.trees);
  for (const { archetypeId, skills } of team.characters) {
    archetypes.add(archetypeId);
    for (const [id, skill] of Object.entries(skills))
      if (skill.practice > 0 || Object.keys(skill.ranks).length > 0)
        trees.add(id);
  }
  const knowledgeSeen: KnowledgeSeen = { ...base.knowledgeSeen };
  for (const key of Object.keys(knowledgeSeen) as (keyof KnowledgeSeen)[])
    knowledgeSeen[key] = seen[key] ?? knowledgeSeen[key];
  return {
    understanding: completedUnderstanding(
      {
        ...(held as Understanding),
        archetypes: [...archetypes] as ArchetypeId[],
        trees: [...trees] as SkillId[],
      },
      base.understanding,
    ),
    knowledgeSeen,
  };
}

/** The opened maps of the document and those a carried character completed, each once. */
function openedMaps(
  value: unknown,
  team: Team,
  source?: FormerSource,
): { maps: MapId[]; lost: string[]; read: boolean } {
  const list = listWithoutHoles(value);
  const maps = new Set<MapId>();
  const lost: string[] = [];
  let read = list !== undefined;
  for (const entry of list ?? []) {
    if (typeof entry !== "string") {
      read = false;
      continue;
    }
    const answer = formerIdentifier("maps", entry, source);
    if (answer.kind === "today") maps.add(answer.id as MapId);
    else lost.push(answer.name);
  }
  for (const { completedMaps } of team.characters)
    for (const map of completedMaps) maps.add(map);
  return { maps: [...maps], lost, read };
}

/** The programs of `kind` by character that name a character and a program of the document still carried. */
function choices(
  value: unknown,
  team: CarriedTeam,
  programs: CarriedPrograms,
  kind: ProgramKind,
): Partial<Record<CharacterId, ProgramId>> {
  const kept: Partial<Record<CharacterId, ProgramId>> = {};
  for (const key of textKeys(value)) {
    const character = Number(key);
    const program = ownField(value, key) as ProgramId;
    if (
      String(character) === key &&
      team.documentNumbers.has(character) &&
      programs.documentNumbers.has(program) &&
      programById(programs.programs, program)?.kind === kind
    )
      kept[character] = program;
  }
  return kept;
}

/** The hints counted as shown that the data still hold, each once; the rest is dropped in silence. */
function carriedHints(value: unknown): GameState["hints"] {
  const shown = (listWithoutHoles(ownField(value, "shown")) ?? []).filter(
    (hint): hint is HintId =>
      typeof hint === "string" && Object.hasOwn(HINTS, hint),
  );
  return {
    shown: [...new Set(shown)],
    restored: ownField(value, "restored") === true,
  };
}

/**
 * `camp` with the character of the completed manual map run of `game` back at it with the run's satiety
 * and nature energy, as after „Zakończ” and after a reset that closes such a run. A value nobody can
 * read leaves the carried one. Any other run leaves the camp as it is, and so does a document with no
 * camp, of a version before it, whose characters all start full.
 */
function carriedReturn(
  camp: Camp,
  game: object,
  team: CarriedTeam,
  madeAtMs: number,
): Camp {
  const run = ownField(game, "run");
  if (
    !isPlainObject(ownField(game, "camp")) ||
    outingEnd(run)?.kind !== "completion"
  )
    return camp;
  const id = ownField(ownField(run, "character"), "id") as CharacterId;
  if (!team.documentNumbers.has(id)) return camp;
  const entry = campCharacterOf({ camp, madeAtMs }, id);
  const read = (value: unknown, held: number) =>
    orNothing(() => finite(value, 0)) ?? held;
  const back = {
    ...entry,
    satiety: read(ownField(ownField(run, "body"), "satiety"), entry.satiety),
    natureEnergy: read(ownField(run, "natureEnergy"), entry.natureEnergy),
  };
  return { ...camp, characters: { ...camp.characters, [id]: back } };
}

/**
 * The camp of the carried game, made at `madeAtMs` (D-206): its campfire, what it leaves of each item
 * the data hold, and the satiety and nature energy of each carried character. A value nobody can read
 * stands as in a new camp and is no loss. The work under way, why it stood, the camp seed with its
 * generators (the stream of cooking among them) and the report are passed over, and so are the embers
 * of the camp (its campfire starts with none) and the working dish of each character (D-1024).
 */
function carriedCamp(
  value: unknown,
  team: CarriedTeam,
  madeAtMs: number,
  source?: FormerSource,
): Camp {
  const camp = newCamp();
  camp.campfireMinutes =
    orNothing(() => count(ownField(value, "campfireMinutes"))) ?? 0;
  const left = ownField(value, "leaveAtLeast");
  for (const key of textKeys(left)) {
    const item = formerIdentifier("items", key, source);
    const pieces = orNothing(() => identity(ownField(left, key)));
    if (item.kind === "today" && pieces !== undefined)
      camp.leaveAtLeast[item.id as ItemId] = pieces;
  }
  const characters = ownField(value, "characters");
  for (const key of textKeys(characters)) {
    const id = Number(key);
    if (String(id) !== key || !team.documentNumbers.has(id)) continue;
    const saved = ownField(characters, key);
    const fresh = campCharacterOf({ camp, madeAtMs }, id);
    const read = (field: "satiety" | "natureEnergy") =>
      orNothing(() => finite(ownField(saved, field), 0)) ?? fresh[field];
    camp.characters[id] = {
      ...fresh,
      satiety: read("satiety"),
      natureEnergy: read("natureEnergy"),
    };
  }
  return camp;
}

/**
 * The losses in the notice's order, equal ones added up. An item is named without its character, as
 * the notice has no place for it, and a map or a discovery is one thing however many fields named it.
 */
function lossesOf(
  things: readonly (Omit<LostThing, "kind"> & Pick<CarryingLoss, "kind">)[],
): CarryingLoss[] {
  return LOSS_KINDS.flatMap((kind) => {
    const equal = new Map<string, CarryingLoss>();
    for (const thing of things) {
      if (thing.kind !== kind) continue;
      const of = kind === "skill" || kind === "branch" ? thing.of : undefined;
      const key = JSON.stringify([thing.name, of]);
      const before = equal.get(key)?.count ?? 0;
      equal.set(key, {
        kind,
        name: thing.name,
        ...(of !== undefined && { of }),
        count:
          kind === "map" || kind === "discovery"
            ? 1
            : addedUpTo(before, thing.count ?? 1),
      });
    }
    return [...equal.values()];
  });
}

/** The state as the load gives it back from its own saved document; a refusal is a fault of the reader. */
function throughTheLoad(state: GameState): GameState {
  const loaded = loadSavedGame(savedGame(state));
  if (!loaded.ok)
    throw new Error(`carried game: the load refuses it as ${loaded.reason}`);
  return loaded.state;
}

/** The game of a document put into a new game made at `nowMs`, unit after unit. */
function carriedGame(
  game: object,
  version: number,
  nowMs: number,
  source?: FormerSource,
): Extract<Carrying, { kind: "carried" }> {
  const base = newGame(nowMs);
  const field = (key: keyof GameState) => ownField(game, key);
  const programs = carriedPrograms(
    field("programs"),
    field("nextProgramId"),
    source,
  );
  const team = carriedTeam(
    teamBesideOutings(field("team"), field("run"), field("loops"), source),
    field("nextCharacterId"),
    nowMs,
    source,
  );
  const outings = readOutings(game, team, programs, nowMs, source);
  const closing = closed(base, team, outings, game, nowMs);
  const kept = withCopyKept(programs, outings.copy);
  const trees = closing.team.characters.map((character): KeptTrees =>
    keptTrees(character, { ...TODAY_TREES, former: source }),
  );
  const found = discovered(
    field("understanding"),
    field("knowledgeSeen"),
    version,
    source,
  );
  const maps = openedMaps(field("solvedMaps"), closing.team, source);
  const lastEntered = field("lastEnteredProgram") as ProgramId;
  const assigned = (key: string, kind: ProgramKind) =>
    choices(ownField(game, key), team, programs, kind);
  const state: GameState = {
    ...base,
    programs: kept.programs,
    nextProgramId: kept.nextProgramId,
    // A version before the assignments held the pick not yet sent with, which stood before the program
    // the character used last.
    mapPrograms: {
      ...assigned("lastUsedPrograms", "map"),
      ...assigned("pickedPrograms", "map"),
      ...assigned("mapPrograms", "map"),
    },
    campPrograms: assigned("campPrograms", "camp"),
    lastEnteredProgram:
      programs.documentNumbers.has(lastEntered) &&
      mapProgramById(programs.programs, lastEntered)
        ? lastEntered
        : null,
    ...understood(found, closing.team, base),
    team: {
      ...closing.team,
      // No loop is left for a changed slot to be marked against.
      characters: closing.team.characters.map((character, at) => ({
        ...character,
        skills: trees[at].skills,
        changedSlots: [],
      })),
    },
    nextCharacterId: team.nextCharacterId,
    solvedMaps: maps.maps,
    pace: (BALANCE.paces as readonly unknown[]).includes(field("pace"))
      ? (field("pace") as Pace)
      : base.pace,
    hints: carriedHints(field("hints")),
    camp: carriedReturn(
      carriedCamp(field("camp"), team, nowMs, source),
      game,
      team,
      nowMs,
    ),
  };
  const unread = new Set<Part>([...team.unread, ...outings.unread]);
  if (listWithoutHoles(ownField(field("team"), "characters")) === undefined)
    unread.add("team");
  if (!found.read) unread.add("understanding");
  if (!maps.read) unread.add("maps");
  if (!programs.listRead) unread.add("programs");
  const named = (kind: CarryingLoss["kind"], names: readonly string[]) =>
    names.map((name) => ({ kind, name }));
  return {
    kind: "carried",
    state: throughTheLoad(withSaveTime(state, nowMs)),
    report: {
      rescued: version === SAVED_GAME_VERSION,
      outingEnded:
        outings.fate === "goesOn" ||
        outings.fate === "unreadable" ||
        outings.loops.length > 0,
      emptiedTrees: trees.flatMap((tree) => tree.emptied),
      lost: lossesOf([
        ...team.lost,
        ...lostGoneSkills(team, outings.loops, closing.team),
        ...outings.lost,
        ...Object.entries(closing.lost).map(([item, amount]) => ({
          kind: "item" as const,
          name: ITEMS[item as ItemId].name,
          count: amount,
        })),
        ...named("map", maps.lost),
        ...named("discovery", found.lost),
        ...named("program", programs.lost),
        ...named(
          "part",
          (Object.keys(PART_NAMES) as Part[])
            .filter((part) => unread.has(part))
            .map((part) => PART_NAMES[part]),
        ),
      ]),
      programsWithGone: namesWithGone(kept.programs),
      programsPassedOver:
        version < MAGE_PASSES_OVER_FROM ? namesPassedOver(kept.programs) : [],
      passedOverWords: passedOverWords(),
      keptProgram: kept.name,
    },
  };
}

/**
 * Carries a saved document into a new game made at the real moment `nowMs` (D-206). The answer is
 * `tooOld` for a version below `FIRST_CARRIED_VERSION`, `notReadable` for one above the current
 * version, for a document with no whole version and for one whose game is no plain object, and
 * otherwise a game state the load accepts, stamped with `nowMs`, and the report of what became of the
 * rest. `source` gives the former names, the game's own where none is given. No value a document can
 * hold makes it throw; a moment that is no safe integer, and a game the load refuses, are faults of
 * the code and do. The document is not changed.
 */
export function carriedSave(
  saved: unknown,
  nowMs: number,
  source?: FormerSource,
): Carrying {
  const version = orNothing(() => integer(ownField(saved, "version")));
  if (version === undefined || version > SAVED_GAME_VERSION)
    return { kind: "notReadable" };
  if (version < FIRST_CARRIED_VERSION) return { kind: "tooOld" };
  const game = ownField(saved, "game");
  if (!isPlainObject(game)) return { kind: "notReadable" };
  return carriedGame(game, version, nowMs, source);
}
