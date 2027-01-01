// The one public entry of the reader of saved game states (D-206, D-213): a document of an older
// version, or one of the current version the load refused, goes into a new game in parts, each unit of
// the reader resting on the ones before it, and the strict load is the last gate of what comes out. It
// throws for no value of a document; a refusal at the gate is a fault of this code and is thrown.
import { campCharacterOf, newCamp } from "./camp-state.js";
import { closed, readOutings, teamBesideOutings } from "./carried-closing.js";
import { addedUpTo } from "./carried-numbers.js";
import {
  outingEnd,
  type CarriedCopy,
  type CarriedLoop,
} from "./carried-outings.js";
import {
  carriedFunctions,
  carriedPrograms,
  namesPassedOver,
  namesWithGone,
  withUsesOf,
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
import { completedUnderstanding } from "./completed-understanding.js";
import { ARCHETYPES, type ArchetypeId } from "./data/archetypes.js";
import { BALANCE } from "./data/balance.js";
import { HINTS, type HintId } from "./data/hints.js";
import { ITEMS, type ItemId } from "./data/items.js";
import type { MapId } from "./data/maps.js";
import type { SkillId } from "./data/skills.js";
import {
  isPlainObject,
  listWithoutHoles,
  ownField,
  textKeys,
} from "./document-checks.js";
import { formerIdentifier, type FormerSource } from "./former-names-lookup.js";
import type { FunctionList } from "./function-copy.js";
import { newGame, withSaveTime } from "./game.js";
import { withJourneyLessons } from "./journey-opening.js";
import { keepCopy, type KeptCopy, type KeptFrom } from "./kept-copy.js";
import { freeName, mapProgramById } from "./programs.js";
import { programById } from "./program-lookup.js";
import {
  count,
  finite,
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
  GameState,
  KnowledgeSeen,
  ProgramId,
  ProgramKind,
  Team,
  Understanding,
} from "./types.js";

/** The oldest version of the saved game state the reader carries (D-206). */
export const FIRST_CARRIED_VERSION = 24;

/** The first version in which the mage passes over the rules of making and repair that a craftsman does (D-563). */
const MAGE_PASSES_OVER_FROM = 27;

/** The first version of the fight with announced moves, which a program of an older game does not answer (D-1244). */
const ANNOUNCED_MOVES_FROM = 47;

/** A part of the document that could not be read, by the name the player reads for it. */
const PART_NAMES: Record<
  | UnreadPart
  | "programs"
  | "functions"
  | "understanding"
  | "maps"
  | "run"
  | "journey"
  | "loops",
  string
> = {
  team: "Drużyna",
  chest: "Skrzynka",
  resurrection: "Wskrzeszenia",
  understanding: "Wiedza",
  maps: "Mapy",
  programs: "Programy",
  functions: "Funkcje",
  run: "Wyprawa",
  journey: "Podróż",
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
  "function",
  "part",
] as const satisfies readonly (LostKind | "discovery" | "function" | "part")[];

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
  /** Whether a journey that went on ended as a return to the camp; one whose end cannot be read did not. */
  journeyReturned: boolean;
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
  /** The same of the journey. */
  keptJourneyProgram: string | null;
  /** Whether the game is older than the fight with announced moves and its player knows a creature (D-1244). */
  fightChanged: boolean;
};

/** What the reader answers for a document. */
export type Carrying =
  | { kind: "tooOld" }
  | { kind: "notReadable" }
  | { kind: "carried"; state: GameState; report: CarryingReport };

/**
 * The skills gone from the data that a character of the carried team loses practice in (D-563), each
 * named once for it, whether the practice stood on the character, waited at its loop or was held by
 * its journey going on. A death
 * settled by the closing that took all the practice (D-190) left the carrying none of its own to take.
 */
function lostGoneSkills(
  { team, goneSkills }: CarriedTeam,
  outings: readonly Pick<CarriedLoop, "characterId" | "goneSkills">[],
  closedTeam: Team,
): LostThing[] {
  return closedTeam.characters.flatMap(({ id, name, generation }) => {
    const before = team.characters.find((character) => character.id === id);
    const names = new Set([
      ...(before?.generation === generation ? (goneSkills.get(id) ?? []) : []),
      ...outings
        .filter((outing) => outing.characterId === id)
        .flatMap((outing) => outing.goneSkills),
    ]);
    return [...names].map((skill) => ({
      kind: "skill" as const,
      name: skill,
      of: name,
    }));
  });
}

/**
 * The programs and the functions of `list` with the unsaved changes of the copy kept; an unreadable base
 * counts as a difference. The kept program shares the functions the copy left unchanged, whose variables
 * on the list may be others by now, so its uses are read against those.
 */
function withCopyKept(
  {
    programs,
    nextProgramId,
  }: Pick<CarriedPrograms, "programs" | "nextProgramId">,
  list: FunctionList,
  copy: CarriedCopy | null,
  from: KeptFrom,
): KeptCopy {
  if (!copy?.program) return { ...list, programs, nextProgramId, name: null };
  const { program, base, name, ...held } = copy;
  const kept = {
    ...list,
    ...keepCopy(
      programs,
      nextProgramId,
      base
        ? { ...held, program, base }
        : {
            ...held,
            program,
            base: program,
            programId: null,
            deletedName: name,
          },
      from,
      list,
    ),
  };
  return {
    ...kept,
    programs: kept.programs.map((saved) =>
      programs.includes(saved)
        ? saved
        : withUsesOf(saved, kept.functions ?? []),
    ),
  };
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
 * carried character and the tree of each skill it practised or bought ranks in, what follows from them,
 * and what the journeys teach where `solvedMaps` open them (D-118); and what the player saw of it on
 * Wiedza, everything the carrying added counting as not seen.
 */
function understood(
  { held, seen }: Discovered,
  team: Team,
  solvedMaps: readonly MapId[],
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
  const completed = completedUnderstanding(
    {
      ...(held as Understanding),
      archetypes: [...archetypes] as ArchetypeId[],
      trees: [...trees] as SkillId[],
    },
    base.understanding,
  );
  return {
    understanding: withJourneyLessons(completed, solvedMaps),
    knowledgeSeen,
  };
}

/** The pace the document holds where it is one of `paces`, else `fresh`, that of the new game. */
function carriedPace<Value>(
  held: unknown,
  paces: readonly Value[],
  fresh: Value,
): Value {
  return (paces as readonly unknown[]).includes(held) ? (held as Value) : fresh;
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
 * `camp` with the character of the manual map run or the journey `outing` back at it with the satiety and
 * nature energy it had there. A value nobody can read leaves the carried one.
 */
function broughtBack(
  camp: Camp,
  outing: unknown,
  team: CarriedTeam,
  madeAtMs: number,
): Camp {
  const id = ownField(ownField(outing, "character"), "id") as CharacterId;
  if (!team.documentNumbers.has(id)) return camp;
  const entry = campCharacterOf({ camp, madeAtMs }, id);
  const read = (value: unknown, held: number) =>
    orNothing(() => finite(value, 0)) ?? held;
  const back = {
    ...entry,
    satiety: read(ownField(ownField(outing, "body"), "satiety"), entry.satiety),
    natureEnergy: read(ownField(outing, "natureEnergy"), entry.natureEnergy),
  };
  return { ...camp, characters: { ...camp.characters, [id]: back } };
}

/**
 * `camp` after the ends of the outings of `game` (D-1010): with the character of a completed manual map run
 * back at it, as after „Zakończ” and after a reset that closes such a run, and with that of a journey that
 * returned or went on, which the carrying ends as a return. Any other outing leaves the camp as it is, and
 * so does a map run of a document with no camp, of a version before it, whose characters all start full.
 */
function carriedReturn(
  camp: Camp,
  game: object,
  team: CarriedTeam,
  madeAtMs: number,
): Camp {
  const run = ownField(game, "run");
  const ended =
    isPlainObject(ownField(game, "camp")) &&
    outingEnd(run)?.kind === "completion"
      ? broughtBack(camp, run, team, madeAtMs)
      : camp;
  const journey = ownField(game, "journey");
  if (journey === undefined || journey === null) return ended;
  const end = outingEnd(journey);
  return end === null || end.kind === "completion"
    ? broughtBack(ended, journey, team, madeAtMs)
    : ended;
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
 * The archetypes that left their first tool and that the data still hold, each once; the rest is
 * dropped in silence, and a version with no such list leaves none.
 */
function carriedToolsLeftBy(
  value: unknown,
  source?: FormerSource,
): ArchetypeId[] {
  const held = (listWithoutHoles(value) ?? []).flatMap((raw): ArchetypeId[] => {
    if (typeof raw !== "string") return [];
    const answer = formerIdentifier("archetypes", raw, source);
    return answer.kind === "today" && Object.hasOwn(ARCHETYPES, answer.id)
      ? [answer.id as ArchetypeId]
      : [];
  });
  return [...new Set(held)];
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
  const functions = carriedFunctions(
    field("functions"),
    field("nextFunctionId"),
    source,
    freeName,
  );
  const programs = carriedPrograms(
    field("programs"),
    field("nextProgramId"),
    source,
    functions,
  );
  const team = carriedTeam(
    teamBesideOutings(
      field("team"),
      { run: field("run"), journey: field("journey"), loops: field("loops") },
      source,
    ),
    field("nextCharacterId"),
    nowMs,
    source,
  );
  const outings = readOutings(game, team, programs, nowMs, source);
  const closing = closed(base, team, outings, game, nowMs);
  const ofRun = withCopyKept(programs, functions.list, outings.run.copy, "run");
  const kept = withCopyKept(ofRun, ofRun, outings.journey.copy, "journey");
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
    ...(kept.functions && {
      functions: kept.functions,
      nextFunctionId: kept.nextFunctionId,
    }),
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
    ...understood(found, closing.team, maps.maps, base),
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
    pace: carriedPace(field("pace"), BALANCE.paces, base.pace),
    // A version before 52 holds no pace of theirs (D-130).
    journeyPace: carriedPace(
      field("journeyPace"),
      BALANCE.journeyPaces,
      base.journeyPace,
    ),
    hints: carriedHints(field("hints")),
    toolsLeftBy: carriedToolsLeftBy(field("toolsLeftBy"), source),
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
  if (!functions.listRead) unread.add("functions");
  const named = (kind: CarryingLoss["kind"], names: readonly string[]) =>
    names.map((name) => ({ kind, name }));
  return {
    kind: "carried",
    state: throughTheLoad(withSaveTime(state, nowMs)),
    report: {
      rescued: version === SAVED_GAME_VERSION,
      outingEnded:
        outings.run.fate === "goesOn" ||
        outings.run.fate === "unreadable" ||
        outings.loops.length > 0,
      journeyReturned: outings.journey.fate === "goesOn",
      emptiedTrees: trees.flatMap((tree) => tree.emptied),
      lost: lossesOf([
        ...team.lost,
        ...lostGoneSkills(
          team,
          [
            ...outings.loops,
            {
              characterId: outings.journey.run?.characterId ?? null,
              goneSkills: outings.travel?.goneSkills ?? [],
            },
          ],
          closing.team,
        ),
        ...outings.lost,
        ...Object.entries(closing.lost).map(([item, amount]) => ({
          kind: "item" as const,
          name: ITEMS[item as ItemId].name,
          count: amount,
        })),
        ...named("map", maps.lost),
        ...named("discovery", found.lost),
        ...named("program", programs.lost),
        ...named("function", functions.lost),
        ...named(
          "part",
          (Object.keys(PART_NAMES) as Part[])
            .filter((part) => unread.has(part))
            .map((part) => PART_NAMES[part]),
        ),
      ]),
      programsWithGone: namesWithGone(kept.programs, kept.functions),
      programsPassedOver:
        version < MAGE_PASSES_OVER_FROM ? namesPassedOver(kept.programs) : [],
      passedOverWords: passedOverWords(),
      keptProgram: ofRun.name,
      keptJourneyProgram: kept.name,
      fightChanged:
        version < ANNOUNCED_MOVES_FROM &&
        state.understanding.creatures.length > 0,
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
