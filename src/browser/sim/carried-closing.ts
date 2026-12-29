// The closing of the outings of a carried saved game (D-546): the manual map run and the earning loops of
// a document give back their gear and their backpacks, or end, before the carried team is made. The
// reader of saved game states (`carried-save.ts`) takes this part out to stay under the rule of size
// (D-425); this file imports nothing from the reader, which imports what it needs from here.
import { gearSlots, newBackpack, newGear, newGearPieces } from "./character.js";
import { addedUpTo } from "./carried-numbers.js";
import {
  carriedOutings,
  outingEnd,
  type CarriedCopy,
  type CarriedLoop,
  type CarriedOutings,
  type CarriedRun,
} from "./carried-outings.js";
import type { CarriedPrograms } from "./carried-programs.js";
import type { CarriedTeam, LostThing } from "./carried-team.js";
import { closedOutings, type Goods } from "./closed-outings.js";
import type { ItemId } from "./data/items.js";
import {
  isPlainObject,
  listWithoutHoles,
  ownField,
} from "./document-checks.js";
import { formerIdentifier, type FormerSource } from "./former-names-lookup.js";
import { keptPieceByPiece } from "./pieces.js";
import { resurrectionHasUse } from "./resurrection.js";
import { count, finite, givenName, orNothing } from "./saved-game.js";
import type {
  CharacterId,
  EarningLoop,
  GameMapRun,
  GameState,
  RunCharacter,
  Team,
} from "./types.js";
import { newWear } from "./wear.js";

export function textKeys(value: unknown): string[] {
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

/** Whether a loop's wait holds what the next map run starts by; a map gone from the data is no damage. */
function readableWait(waiting: unknown): boolean {
  return (
    typeof ownField(waiting, "mapId") === "string" &&
    orNothing(() => {
      finite(ownField(waiting, "sinceMs"), 0);
      return count(ownField(waiting, "seed")) <= 0xffffffff;
    }) === true
  );
}

/** A loop with no map run has its wait to be read, one with a run what the run holds on its character. */
function loopUnread(loop: unknown): boolean {
  return ownField(loop, "run") === null
    ? !readableWait(ownField(loop, "waiting"))
    : carriedUnread(outingCharacter(loop));
}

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
export function teamBesideOutings(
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
  unread: ("run" | "loops")[];
};

/**
 * The manual run and the loops read against the team and the programs. What a run that gives nothing
 * back held is no loss of the carrying, since its end settled it, but for an end nobody can read.
 */
export function readOutings(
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
  const unread: ("run" | "loops")[] = [];
  if (
    (run !== null && !isPlainObject(run)) ||
    ((fate === "goesOn" || fate === "unreadable") && carriedUnread(character))
  )
    unread.push("run");
  if (
    !isPlainObject(loops) ||
    textKeys(loops).some((key) => loopUnread(ownField(loops, key)))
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
 * a damaged document puts both on the manual run and in a loop with a map run stands by its loop, and
 * the gear of the run goes to the chest, since one slot cannot take both.
 */
export function closed(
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
    // The numbers below zero name no character: the team's start from 1 and the manual run takes 0.
    const unlisted = -1 - at;
    if (loop.noRun) {
      loops[loop.characterId ?? unlisted] = {
        practice: loop.practice,
        run: null,
      } as unknown as EarningLoop;
      return loop.holding.pile;
    }
    const raw = outingCharacter(ownField(rawLoops, rawKeys[at]));
    const character = heldByOuting(loop, raw, team, unlisted);
    loops[character.id!] = {
      practice: loop.practice,
      run: { character, death: null, practice: {} },
    } as unknown as EarningLoop;
    return loop.holding.pile;
  });
  const inLoop = outings.loops.some(
    (loop) =>
      !loop.noRun &&
      loop.characterId !== null &&
      loop.characterId === run?.characterId,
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
