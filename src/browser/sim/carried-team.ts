// The reader of the team of an old saved document (D-206, D-545, D-549): the characters with their
// numbers, names, archetypes, generation, skills, gear, wear and completed maps, the chest with its
// pieces, and the spent resurrections. A bad value takes only its own thing and is named where the
// player would miss it; what no longer fits its slot goes to a pile. It throws for no document value.
import { addedUpTo, carriedNumbers } from "./carried-numbers.js";
import type { Goods } from "./closed-outings.js";
import { fitsSlot, gearSlots, newTraits } from "./character.js";
import { ARCHETYPES, type ArchetypeId } from "./data/archetypes.js";
import { BALANCE } from "./data/balance.js";
import { GEAR_PLACES, GEAR_SLOTS, type GearSlot } from "./data/gear.js";
import { ITEMS, type ItemId } from "./data/items.js";
import { MAPS, type MapId } from "./data/maps.js";
import {
  BRANCHES,
  SKILLS,
  type BranchId,
  type SkillId,
} from "./data/skills.js";
import {
  hasExactKeys,
  isPlainObject,
  listWithoutHoles,
  ownField,
  textKeys,
} from "./document-checks.js";
import { formerIdentifier, type FormerSource } from "./former-names-lookup.js";
import { keptPieceByPiece } from "./piece-keeping.js";
import { pieceOfKind, type Piece } from "./pieces.js";
import {
  count,
  givenName,
  identity,
  integer,
  orNothing,
  piece,
} from "./saved-game.js";
import type { Traits } from "./data/traits.js";
import { countedWeaponItems } from "./wear.js";
import type {
  Character,
  CharacterId,
  CharacterSkills,
  Chest,
  Gear,
  GearPieces,
  Team,
  Wear,
} from "./types.js";

/** What a lost thing is; the notice lists the things by it. */
export type LostKind =
  "character" | "skill" | "branch" | "item" | "map" | "program";

/**
 * A thing the reader lost, named as the player reads it and with the character it belonged to. `count`
 * is how many of it were lost, one where it is absent.
 */
export type LostThing = {
  kind: LostKind;
  name: string;
  of?: string;
  count?: number;
};

/** A part of the document that could not be read at all and stands as in a new game. */
export type UnreadPart = "team" | "chest" | "resurrection";

/** What the reader gives of the team of a document. */
export type CarriedTeam = {
  team: Team;
  /** Gear taken off, and the gear of a lost character; the closing of outings puts it in the chest first. */
  pile: Goods;
  lost: LostThing[];
  unread: UnreadPart[];
  /**
   * By character, the names of the skills gone from the data in which its own practice is lost. They
   * are no `lost` thing yet: the closing of outings may still take that practice or add to it.
   */
  goneSkills: ReadonlyMap<CharacterId, readonly string[]>;
  /** The numbers the document gave that a character of the team keeps; every other character's is new. */
  documentNumbers: ReadonlySet<CharacterId>;
  nextCharacterId: CharacterId;
};

/** A value that is read, or the name of what it stands for when it is lost. */
type Read<T> = { value: T } | { lost: string };

/** The identifier a document holds, under today's identifiers, or the name of a gone one (D-549). */
type Held = { id: string } | { gone: string };

/** The name the player reads for a thing of each catalogue the reader names. */
const NAMES = {
  items: (id: string) => ITEMS[id as ItemId].name,
  skills: (id: string) => SKILLS[id as SkillId].name,
  maps: (id: string) => MAPS[id as MapId].name,
} as const;

type NamedCatalogue = keyof typeof NAMES;

/** The name for a thing whose value the reader cannot read at all. */
const UNREADABLE = "nieczytelny przedmiot";

/** What names a character with no readable name or archetype, after the word „postać”. */
const UNREADABLE_CHARACTER = "bez czytelnej nazwy";

/** The name for a completed map, or a list of them, the reader cannot read at all. */
const UNREADABLE_MAP = "nieczytelna mapa";

/** The real milliseconds of the clock's renewal, read from the data as the resurrection does. */
const RENEWAL_MS = BALANCE.resurrectionRenewalRealMinutes * 60 * 1000;

/** Gear and pieces collected for the pile, counts by item and the pieces of the kinds kept piece by piece. */
type Pile = { counts: Partial<Record<ItemId, number>>; pieces: Piece[] };

function emptyPile(): Pile {
  return { counts: {}, pieces: [] };
}

function mergePile(into: Pile, from: Pile): void {
  for (const [item, n] of Object.entries(from.counts))
    into.counts[item as ItemId] = addedUpTo(
      into.counts[item as ItemId] ?? 0,
      n ?? 0,
    );
  into.pieces.push(...from.pieces);
}

/** Puts one item of a slot on the pile: a count of a kind counted, or the piece of a kind kept piece by piece. */
function pileItem(pile: Pile, item: ItemId, spare: Piece | undefined): void {
  if (!keptPieceByPiece(item)) {
    pile.counts[item] = addedUpTo(pile.counts[item] ?? 0, 1);
    return;
  }
  if (spare !== undefined && spare.kind === item) pile.pieces.push(spare);
}

/** The identifier a document holds for `catalogue`, under today's identifiers; undefined where it is no text. */
function held(
  catalogue: NamedCatalogue | "archetypes" | "skills",
  raw: unknown,
  source?: FormerSource,
): Held | undefined {
  if (typeof raw !== "string") return undefined;
  const answer = formerIdentifier(catalogue, raw, source);
  return answer.kind === "today" ? { id: answer.id } : { gone: answer.name };
}

/**
 * Whether `numbers` are those a piece of the kind held before today's: the one number its row names,
 * readable and above 0 (D-1016).
 */
function heldBefore(item: string, numbers: unknown): boolean {
  const before = Object.hasOwn(ITEMS, item)
    ? ITEMS[item as ItemId].renewedFrom
    : undefined;
  return (
    before !== undefined &&
    isPlainObject(numbers) &&
    hasExactKeys(numbers, [before]) &&
    orNothing(() => identity(ownField(numbers, before))) !== undefined
  );
}

/**
 * A piece with its kind under today's identifier; a piece saved with the number its kind held before
 * comes as a new one (D-1016); its wear counts as a new piece's where unreadable (D-469). A wrong
 * enchantment loses the piece, as a wrong number does.
 */
function carriedPiece(raw: unknown, source?: FormerSource): Read<Piece> {
  const kind = held("items", ownField(raw, "kind"), source);
  if (kind === undefined) return { lost: UNREADABLE };
  if ("gone" in kind) return { lost: kind.gone };
  const renewed = heldBefore(kind.id, ownField(raw, "numbers"));
  const numbers = renewed
    ? pieceOfKind(kind.id as ItemId).numbers
    : ownField(raw, "numbers");
  const enchantment = ownField(raw, "enchantment");
  const whole = (wear: unknown) =>
    orNothing(() =>
      piece({
        kind: kind.id,
        numbers,
        wear,
        ...(enchantment !== undefined && { enchantment }),
      }),
    );
  const kept = (renewed ? undefined : whole(ownField(raw, "wear"))) ?? whole(0);
  return kept ? { value: kept } : { lost: NAMES.items(kind.id) };
}

type SlotRead = {
  item: ItemId | null;
  piece: Piece | null;
  pile: Pile;
  lost: string[];
};

/**
 * The item of a slot and the piece it holds, as the slot's place takes them. An item that does not fit
 * its slot goes to the pile, and so does a piece with no slot of its own; a piece kind the slot takes
 * with no piece of its own is lost with its item.
 */
function carriedSlot(
  slot: string,
  rawItem: unknown,
  rawPiece: unknown,
  source?: FormerSource,
): SlotRead {
  const read: SlotRead = {
    item: null,
    piece: null,
    pile: emptyPile(),
    lost: [],
  };
  const part =
    rawPiece === null || rawPiece === undefined
      ? undefined
      : carriedPiece(rawPiece, source);
  const spare = part && "value" in part ? part.value : undefined;
  const partLost = part && "lost" in part ? part.lost : undefined;
  if (rawItem === null || rawItem === undefined) {
    if (spare) read.pile.pieces.push(spare);
    if (partLost) read.lost.push(partLost);
    return read;
  }
  const item = held("items", rawItem, source);
  if (item === undefined || "gone" in item) {
    read.lost.push(item === undefined ? placeName(slot) : item.gone);
    if (spare) read.pile.pieces.push(spare);
    // The item and its piece under one gone name are one thing.
    if (partLost && !(item && partLost === item.gone)) read.lost.push(partLost);
    return read;
  }
  const id = item.id as ItemId;
  const kept = keptPieceByPiece(id);
  const fits = fitsGear(id, slot);
  if (fits && (!kept || spare?.kind === id)) {
    read.item = id;
    if (kept) read.piece = spare ?? null;
    else if (spare) read.pile.pieces.push(spare);
    if (partLost) read.lost.push(partLost);
    return read;
  }
  const piled = !fits && (!kept || spare?.kind === id);
  if (piled) pileItem(read.pile, id, spare);
  else read.lost.push(NAMES.items(id));
  if (spare && !(piled && kept)) read.pile.pieces.push(spare);
  if (partLost && !(!piled && kept)) read.lost.push(partLost);
  return read;
}

/** The name of a slot's place; a slot the data no longer has has no place, so the unreadable word stands. */
function placeName(slot: string): string {
  return Object.hasOwn(GEAR_SLOTS, slot)
    ? GEAR_PLACES[GEAR_SLOTS[slot as GearSlot]].name
    : UNREADABLE;
}

/** Whether an item fits a slot; a slot the data no longer has takes no item, so its gear goes to the pile. */
function fitsGear(item: ItemId, slot: string): boolean {
  return Object.hasOwn(GEAR_SLOTS, slot) && fitsSlot(item, slot as GearSlot);
}

/**
 * The slots a document's gear is read by: today's slots, and every other own key of its `gear` and
 * `gearPieces`, a slot the data no longer has, whose gear goes to the pile (D-206, D-456).
 */
function slotKeys(raw: unknown): string[] {
  const keys = new Set<string>(gearSlots());
  for (const field of ["gear", "gearPieces"]) {
    const object = ownField(raw, field);
    if (!isPlainObject(object)) continue;
    for (const key of Reflect.ownKeys(object))
      if (typeof key === "string") keys.add(key);
  }
  return [...keys];
}

type Gears = { gear: Gear; gearPieces: GearPieces; pile: Pile; lost: string[] };

/** A character's gear slot by slot, each slot's item and piece read as the slot takes them. */
function carriedGear(raw: unknown, source?: FormerSource): Gears {
  const gear = {} as Gear;
  const gearPieces = {} as GearPieces;
  const pile = emptyPile();
  const lost: string[] = [];
  for (const slot of slotKeys(raw)) {
    const read = carriedSlot(
      slot,
      ownField(ownField(raw, "gear"), slot),
      ownField(ownField(raw, "gearPieces"), slot),
      source,
    );
    if (Object.hasOwn(GEAR_SLOTS, slot)) {
      gear[slot as GearSlot] = read.item;
      gearPieces[slot as GearSlot] = read.piece;
    }
    mergePile(pile, read.pile);
    lost.push(...read.lost);
  }
  return { gear, gearPieces, pile, lost };
}

/**
 * The gear of a character that is lost: everything readable in it goes to the pile, and what is not
 * readable is named as the gear of a listed character is.
 */
function gearOfLost(
  raw: unknown,
  source?: FormerSource,
): { pile: Pile; lost: string[] } {
  const pile = emptyPile();
  const lost: string[] = [];
  for (const slot of slotKeys(raw)) {
    const read = carriedSlot(
      slot,
      ownField(ownField(raw, "gear"), slot),
      ownField(ownField(raw, "gearPieces"), slot),
      source,
    );
    mergePile(pile, read.pile);
    lost.push(...read.lost);
    if (read.item !== null) pileItem(pile, read.item, read.piece ?? undefined);
  }
  return { pile, lost };
}

/**
 * The entry of one skill as the reader keeps it: its practice, and its ranks, practice unreadable
 * counting as 0 and named; `lostBranches` names the branches of two keys of one identifier that did
 * not stay.
 */
type SkillRead = {
  entry: NonNullable<CharacterSkills[SkillId]>;
  practiceLost: boolean;
  lostBranches: string[];
};

/**
 * One skill's entry: its practice, and its ranks by the branch each names today, a gone branch kept
 * under its own identifier so the tree of its skill is checked where it is held. Two keys of one
 * branch keep the rank under today's identifier. Undefined where a rank is unreadable or a branch
 * belongs to another tree, which loses the skill.
 */
function carriedSkillEntry(
  id: SkillId,
  raw: unknown,
  source?: FormerSource,
): SkillRead | undefined {
  const ranks = ownField(raw, "ranks");
  if (!isPlainObject(ranks)) return undefined;
  const kept = new Map<string, number>();
  const lostBranches: string[] = [];
  for (const key of Reflect.ownKeys(ranks)) {
    if (typeof key !== "string") return undefined;
    const rank = orNothing(() => identity(ownField(ranks, key)));
    if (rank === undefined) return undefined;
    const answer = formerIdentifier("branches", key, source);
    if (answer.kind === "gone") {
      kept.set(key, rank);
      continue;
    }
    const branch = BRANCHES[answer.id as BranchId];
    if (branch.skill !== id) return undefined;
    if (kept.has(answer.id)) {
      if (key === answer.id) kept.set(answer.id, rank);
      lostBranches.push(branch.name);
      continue;
    }
    kept.set(answer.id, rank);
  }
  const practice = orNothing(() => count(ownField(raw, "practice")));
  return {
    entry: { practice: practice ?? 0, ranks: Object.fromEntries(kept) },
    practiceLost: practice === undefined,
    lostBranches,
  };
}

type Skills = {
  skills: CharacterSkills;
  lost: LostThing[];
  gone: string[];
};

/**
 * Holds `key` of a document as the one that is read for `id`, its identifier today, and tells whether
 * another key was held for it before: the key under today's identifier stays, else the first.
 */
function heldKey(keys: Map<string, string>, id: string, key: string): boolean {
  const before = keys.has(id);
  if (!before || key === id) keys.set(id, key);
  return before;
}

/**
 * A character's skills: a skill the archetype does not teach today is lost and named; a gone skill is
 * dropped, and its name given where the character had practice in it (D-563); of two keys with one identifier the one under today's identifier stays. A skill the
 * archetype teaches and the document lacks comes with practice 0. Where the skills cannot be read at
 * all, each one taught is named.
 */
function carriedSkills(
  raw: unknown,
  taught: readonly SkillId[],
  of: string,
  source?: FormerSource,
): Skills {
  const skills: CharacterSkills = {};
  const lost: LostThing[] = [];
  const gone: string[] = [];
  const keys = new Map<string, string>();
  if (isPlainObject(raw)) {
    for (const key of Reflect.ownKeys(raw)) {
      if (typeof key !== "string") continue;
      const answer = held("skills", key, source);
      if (answer === undefined) continue;
      if ("gone" in answer) {
        // An unreadable practice cannot show that nothing is lost, so it is named too.
        const entry = ownField(raw, key);
        if (orNothing(() => count(ownField(entry, "practice"))) !== 0)
          gone.push(answer.gone);
        continue;
      }
      if (heldKey(keys, answer.id, key))
        lost.push({ kind: "skill", name: NAMES.skills(answer.id), of });
    }
  } else
    for (const skill of taught)
      lost.push({ kind: "skill", name: NAMES.skills(skill), of });
  for (const [id, key] of keys) {
    const skill = id as SkillId;
    const read = taught.includes(skill)
      ? carriedSkillEntry(skill, ownField(raw, key), source)
      : undefined;
    if (read === undefined) {
      lost.push({ kind: "skill", name: NAMES.skills(id), of });
      continue;
    }
    skills[skill] = read.entry;
    if (read.practiceLost)
      lost.push({ kind: "skill", name: NAMES.skills(id), of });
    for (const name of read.lostBranches)
      lost.push({ kind: "branch", name, of });
  }
  for (const skill of taught) skills[skill] ??= { practice: 0, ranks: {} };
  return { skills, lost, gone };
}

/** The completed maps under today's identifiers, once each; a gone or unreadable one is lost and named. */
function carriedMaps(
  raw: unknown,
  of: string,
  source?: FormerSource,
): { maps: MapId[]; lost: LostThing[] } {
  const maps: MapId[] = [];
  const lost: LostThing[] = [];
  for (const item of listWithoutHoles(raw) ?? [undefined]) {
    const answer = held("maps", item, source) ?? { gone: UNREADABLE_MAP };
    if ("gone" in answer) {
      lost.push({ kind: "map", name: answer.gone, of });
      continue;
    }
    const map = answer.id as MapId;
    if (!maps.includes(map)) maps.push(map);
  }
  return { maps, lost };
}

/** The slots the player changed: each readable slot of the data, once. */
function changedSlotsOf(raw: unknown): GearSlot[] {
  const slots: GearSlot[] = [];
  for (const item of listWithoutHoles(raw) ?? []) {
    if (typeof item !== "string" || !Object.hasOwn(GEAR_SLOTS, item)) continue;
    if (!slots.includes(item as GearSlot)) slots.push(item as GearSlot);
  }
  return slots;
}

/** The traits a character keeps: its carrying capacity where readable, else the data's for a new character. */
function carriedTraits(raw: unknown): Traits {
  const capacity = orNothing(() => count(ownField(raw, "carryingCapacity")));
  return {
    ...newTraits(),
    carryingCapacity: capacity ?? newTraits().carryingCapacity,
  };
}

/**
 * The blows lost by each counted weapon; of two keys with one identifier the one under today's
 * identifier stays, else the first. An unreadable count is a new weapon's, 0.
 */
function wearOf(raw: unknown, source?: FormerSource): Wear {
  const keys = new Map<string, string>();
  for (const key of textKeys(raw)) {
    const weapon = held("items", key, source);
    if (weapon && "id" in weapon) heldKey(keys, weapon.id, key);
  }
  const wear = {} as Wear;
  for (const weapon of countedWeaponItems()) {
    const key = keys.get(weapon) ?? weapon;
    wear[weapon] = orNothing(() => count(ownField(raw, key))) ?? 0;
  }
  return wear;
}

/**
 * The records of a character (D-1531), one the document does not hold or that cannot be read as 0;
 * „Najdalej” is raised to „Najdalej z powrotem”, without which the load refuses the carried game.
 */
function carriedRecords(
  raw: unknown,
): Pick<Character, "farthest" | "farthestReturn"> {
  const read = (field: string) =>
    orNothing(() => count(ownField(raw, field))) ?? 0;
  const farthestReturn = read("farthestReturn");
  return {
    farthest: Math.max(read("farthest"), farthestReturn),
    farthestReturn,
  };
}

type Survivor = {
  ok: true;
  rawId: unknown;
  character: Omit<Character, "id">;
  lost: LostThing[];
  goneSkills: string[];
  pile: Pile;
};

/** A lost character: its name, the pile of its gear, and the gear items that could not be read, named. */
type Lost = {
  ok: false;
  lost: LostThing;
  pile: Pile;
  gearLost: LostThing[];
};

type CharacterRead = Survivor | Lost;

/** The name of a character: its own when readable, else the word of its archetype. */
function carriedCharacter(raw: unknown, source?: FormerSource): CharacterRead {
  const name = orNothing(() => givenName(ownField(raw, "name")));
  const archetype = held("archetypes", ownField(raw, "archetypeId"), source);
  if (archetype === undefined || "gone" in archetype) {
    const named =
      name ??
      (archetype !== undefined && "gone" in archetype
        ? archetype.gone
        : UNREADABLE_CHARACTER);
    const gear = gearOfLost(raw, source);
    return {
      ok: false,
      lost: { kind: "character", name: named },
      pile: gear.pile,
      gearLost: gear.lost.map((name) => ({ kind: "item", name, of: named })),
    };
  }
  const archetypeId = archetype.id as ArchetypeId;
  const def = ARCHETYPES[archetypeId];
  const of = name ?? def.word;
  const skills = carriedSkills(
    ownField(raw, "skills"),
    def.predispositions,
    of,
    source,
  );
  const gear = carriedGear(raw, source);
  const maps = carriedMaps(ownField(raw, "completedMaps"), of, source);
  return {
    ok: true,
    rawId: ownField(raw, "id"),
    character: {
      name: of,
      archetypeId,
      traits: carriedTraits(ownField(raw, "traits")),
      skills: skills.skills,
      generation: orNothing(() => identity(ownField(raw, "generation"))) ?? 1,
      gear: gear.gear,
      gearPieces: gear.gearPieces,
      changedSlots: changedSlotsOf(ownField(raw, "changedSlots")),
      judgingResets:
        orNothing(() => count(ownField(raw, "judgingResets"))) ?? 0,
      wear: wearOf(ownField(raw, "wear"), source),
      completedMaps: maps.maps,
      ...carriedRecords(raw),
    },
    lost: [
      ...skills.lost,
      ...gear.lost.map((name) => ({ kind: "item" as const, name, of })),
      ...maps.lost,
    ],
    goneSkills: skills.gone,
    pile: gear.pile,
  };
}

/**
 * A chest and its pieces: each piece read, and the count of a kind counted in pieces follows them. What
 * the counts hold of such a kind, or of a gone item, beyond the pieces of the list is lost and named.
 */
function carriedChest(
  counts: object,
  list: readonly unknown[],
  source?: FormerSource,
): { chest: Chest; chestPieces: Piece[]; lost: LostThing[] } {
  const chestPieces: Piece[] = [];
  const lost: LostThing[] = [];
  const listed = new Map<string, number>();
  for (const item of list) {
    const read = carriedPiece(item, source);
    if ("value" in read) chestPieces.push(read.value);
    else lost.push({ kind: "item", name: read.lost });
    const name = "value" in read ? NAMES.items(read.value.kind) : read.lost;
    listed.set(name, (listed.get(name) ?? 0) + 1);
  }
  const loseBeyondPieces = (name: string, n: number) => {
    const beyond = n - (listed.get(name) ?? 0);
    if (beyond > 0) lost.push({ kind: "item", name, count: beyond });
  };
  const pieces: Partial<Record<ItemId, number>> = {};
  for (const key of Reflect.ownKeys(counts)) {
    if (typeof key !== "string") continue;
    const answer = held("items", key, source);
    if (answer === undefined) continue;
    const n = orNothing(() => count(ownField(counts, key)));
    if ("gone" in answer) {
      loseBeyondPieces(answer.gone, n ?? 1);
      continue;
    }
    const id = answer.id as ItemId;
    if (keptPieceByPiece(id)) {
      loseBeyondPieces(NAMES.items(id), n ?? 0);
      continue;
    }
    if (n === undefined) lost.push({ kind: "item", name: NAMES.items(id) });
    else pieces[id] = addedUpTo(pieces[id] ?? 0, n);
  }
  for (const kept of chestPieces)
    pieces[kept.kind] = addedUpTo(pieces[kept.kind] ?? 0, 1);
  return { chest: { pieces }, chestPieces, lost };
}

/**
 * The spent uses, cut to today's number, and the moment the next returns: none with none spent. An
 * unreadable moment, or one from which the next cannot be reckoned as a safe integer, starts the
 * clock anew from the given moment.
 */
function carriedResurrection(
  team: object,
  nowMs: number,
): { uses: number; next: number | null; unread: boolean } {
  const spent = orNothing(() => count(ownField(team, "resurrectionUsesSpent")));
  if (spent === undefined) return { uses: 0, next: null, unread: true };
  const uses = Math.min(spent, BALANCE.resurrectionUses);
  if (uses === 0) return { uses, next: null, unread: false };
  const moment = orNothing(() =>
    integer(ownField(team, "resurrectionNextReturnAtMs")),
  );
  const reckonable =
    moment !== undefined && Number.isSafeInteger(moment + RENEWAL_MS);
  return {
    uses,
    next: reckonable ? moment : nowMs + RENEWAL_MS,
    unread: false,
  };
}

/** The team of a document as a new game holds it, with the named part of the team itself. */
function newTeam(counter: unknown): CarriedTeam {
  return {
    team: {
      characters: [],
      chest: { pieces: {} },
      chestPieces: [],
      resurrectionUsesSpent: 0,
      resurrectionNextReturnAtMs: null,
    },
    pile: emptyPile(),
    lost: [],
    unread: ["team"],
    goneSkills: new Map(),
    documentNumbers: new Set(),
    nextCharacterId: carriedNumbers([], counter).next,
  };
}

/**
 * The team of an old document from its `team` value, its counter of character numbers and the real
 * moment. `source` gives the former names, the game's own where none is given. Throws for no value.
 */
export function carriedTeam(
  value: unknown,
  counter: unknown,
  nowMs: number,
  source?: FormerSource,
): CarriedTeam {
  const list = listWithoutHoles(ownField(value, "characters"));
  if (!isPlainObject(value) || list === undefined) return newTeam(counter);
  const reads = list.map((item) => carriedCharacter(item, source));
  const survivors = reads.filter((read): read is Survivor => read.ok);
  const numbers = carriedNumbers(
    survivors.map((survivor) => survivor.rawId),
    counter,
  );
  const pile = emptyPile();
  const lost: LostThing[] = [];
  for (const read of reads) {
    mergePile(pile, read.pile);
    if (read.ok) lost.push(...read.lost);
    else lost.push(read.lost, ...read.gearLost);
  }
  const characters = survivors.map((survivor, at): Character => ({
    ...survivor.character,
    id: numbers.numbers[at],
  }));
  const unread: UnreadPart[] = [];
  const chestCounts = ownField(value, "chest");
  const chestList = listWithoutHoles(ownField(value, "chestPieces"));
  const chestCountsOf = ownField(chestCounts, "pieces");
  let chest: Chest = { pieces: {} };
  let keptPieces: Piece[] = [];
  if (isPlainObject(chestCountsOf) && chestList !== undefined) {
    const read = carriedChest(chestCountsOf, chestList, source);
    chest = read.chest;
    keptPieces = read.chestPieces;
    lost.push(...read.lost);
  } else unread.push("chest");
  const resurrection = carriedResurrection(value, nowMs);
  if (resurrection.unread) unread.push("resurrection");
  return {
    team: {
      characters,
      chest,
      chestPieces: keptPieces,
      resurrectionUsesSpent: resurrection.uses,
      resurrectionNextReturnAtMs: resurrection.next,
    },
    pile,
    lost,
    unread,
    goneSkills: new Map(
      survivors.map((survivor, at) => [
        numbers.numbers[at],
        survivor.goneSkills,
      ]),
    ),
    documentNumbers: numbers.stayed,
    nextCharacterId: numbers.next,
  };
}
