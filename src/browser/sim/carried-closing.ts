// The closing of the outings of a carried saved game (D-546): the manual map run, the journey and the
// earning loops of a document give back their gear and their backpacks, or end, before the carried team
// is made.
import { gearSlots, newBackpack, newGear, newGearPieces } from "./character.js";
import { addedUpTo } from "./carried-numbers.js";
import {
  carriedOutings,
  carriedTravel,
  outingEnd,
  type CarriedCopy,
  type CarriedLoop,
  type CarriedOutings,
  type CarriedRun,
  type CarriedTravel,
} from "./carried-outings.js";
import type { CarriedPrograms } from "./carried-programs.js";
import type { CarriedTeam, LostThing } from "./carried-team.js";
import { closedOutings, type Goods } from "./closed-outings.js";
import type { ItemId } from "./data/items.js";
import {
  isPlainObject,
  listWithoutHoles,
  ownField,
  textKeys,
} from "./document-checks.js";
import { formerIdentifier, type FormerSource } from "./former-names-lookup.js";
import type { KeptFrom } from "./kept-copy.js";
import { keptPieceByPiece } from "./piece-keeping.js";
import {
  resurrectionHasUse,
  teamAfterDeath,
  teamAfterFirstCompletion,
} from "./resurrection.js";
import { finite, givenName, orNothing, uint32 } from "./saved-game.js";
import type {
  CharacterId,
  EarningLoop,
  GameJourney,
  GameMapRun,
  GameState,
  RunCharacter,
  Team,
} from "./types.js";
import { newWear } from "./wear.js";

/**
 * What the closing does with the manual map run or the journey: `goesOn` gives everything back, `death`
 * settles a death and `completion` a first completion that wait for it, `over` is an end already settled
 * or a completion of a map solved before, which has nothing to settle, and `unreadable` an end nobody can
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

/** The same of the journey, which solves no map, so a return leaves nothing to settle. */
function journeyFate(journey: unknown): RunFate {
  const fate = runFate(journey);
  return fate === "completion" ? "over" : fate;
}

/** Whether the closing may give the gear of an outing back, to its character or to the chest. */
const givesGear = (fate: RunFate): boolean =>
  fate === "goesOn" || fate === "death";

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
      uint32(ownField(waiting, "seed"));
      return true;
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
  { run, journey, loops }: Record<"run" | "journey" | "loops", unknown>,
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
  for (const [outing, fate] of [
    [run, runFate(run)],
    [journey, journeyFate(journey)],
  ] as const) {
    if (!givesGear(fate)) continue;
    const character = ownField(outing, "character");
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
 * The manual run or the journey with the name its copy's program has in the document in place of the
 * deleted name it lacks, so that the copy of a program the reader loses is still named after it (D-169,
 * D-546).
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

/** The manual run or the journey as read against the team and the programs. */
type SingleOuting = {
  fate: RunFate;
  run: CarriedRun | null;
  copy: CarriedCopy | null;
  /** Whether its gear comes back: from one going on, and from a death that takes none. */
  gearBack: boolean;
  lost: LostThing[];
  /** Whether what it carries or, for a journey, its end stands in a shape nobody can read. */
  unread: boolean;
};

/** The outings of the document, and what of them is lost beside what the closing finds no room for. */
export type ReadOutings = {
  run: SingleOuting;
  journey: SingleOuting;
  /** What a journey going on brings to its character; null where no journey goes on. */
  travel: CarriedTravel | null;
  loops: CarriedLoop[];
  lost: LostThing[];
  unread: ("run" | "journey" | "loops")[];
};

/**
 * The team once the closing has settled the end of the manual run, which comes before the journey and may
 * spend a use of the resurrection or return one.
 */
function teamAfterRun(
  team: Team,
  { fate, run }: SingleOuting,
  nowMs: number,
): Team {
  if (fate === "completion") return teamAfterFirstCompletion(team, nowMs).team;
  const died = team.characters.find(({ id }) => id === run?.characterId);
  if (fate !== "death" || !died) return team;
  return teamAfterDeath(team, died, {}, nowMs, died).team;
}

/**
 * The manual run, the journey and the loops read against the team and the programs. What an outing that
 * gives nothing back held is no loss of the carrying, since its end settled it, but for an end nobody can
 * read.
 */
export function readOutings(
  game: object,
  team: CarriedTeam,
  programs: CarriedPrograms,
  nowMs: number,
  source?: FormerSource,
): ReadOutings {
  const read = (one: unknown, many: unknown, from?: KeptFrom): CarriedOutings =>
    carriedOutings(one, many, team, programs, source, from);
  const single = (
    key: KeptFrom,
    fateOf: (outing: unknown) => RunFate,
    settledTeam: Team,
  ): SingleOuting => {
    const outing = withProgramName(
      ownField(game, key),
      ownField(game, "programs"),
    );
    const fate = fateOf(outing);
    const gearBack =
      fate === "goesOn" ||
      (fate === "death" && resurrectionHasUse(settledTeam, nowMs));
    const character = ownField(outing, "character");
    // A death takes the backpack, so nothing of it is read there to be named.
    const { run, copy, lost } = read(
      fate === "death" && isPlainObject(outing) && isPlainObject(character)
        ? {
            ...outing,
            character: { ...character, backpack: {}, backpackPieces: [] },
          }
        : outing,
      {},
      key,
    );
    return {
      fate,
      run,
      copy,
      gearBack,
      lost: lost.filter(
        ({ kind }) => kind === "program" || gearBack || fate === "unreadable",
      ),
      unread:
        (fate === "goesOn" || fate === "unreadable") &&
        carriedUnread(character),
    };
  };
  const run = single("run", runFate, team.team);
  const journey = single(
    "journey",
    journeyFate,
    teamAfterRun(team.team, run, nowMs),
  );
  const loops = ownField(game, "loops");
  const looping = read(null, loops);
  const unread: ReadOutings["unread"] = [];
  const held = ownField(game, "run");
  if ((held !== null && !isPlainObject(held)) || run.unread) unread.push("run");
  // A run whose end is unreadable is told of as ended; nothing but this name tells of such a journey.
  if (journey.fate === "unreadable" || journey.unread) unread.push("journey");
  if (
    !isPlainObject(loops) ||
    textKeys(loops).some((key) => loopUnread(ownField(loops, key)))
  )
    unread.push("loops");
  return {
    run,
    journey,
    travel:
      journey.fate === "goesOn"
        ? carriedTravel(ownField(game, "journey"), source)
        : null,
    loops: looping.loops,
    lost: [...run.lost, ...journey.lost, ...looping.lost],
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
 * The team after its outings closed (D-546), by the closing a reset uses. The closing reads of a run, of
 * a journey and of a loop only the fields given here, so the rest of their types is left out. One slot
 * cannot take the gear of two outings, so a character that a damaged document puts on several stands by
 * its loop with a map run, then by the manual run, and the gear of the others goes to the chest.
 */
export function closed(
  base: GameState,
  { team, pile }: CarriedTeam,
  outings: ReadOutings,
  game: object,
  nowMs: number,
) {
  const { run, journey } = outings;
  const rawLoops = ownField(game, "loops");
  const rawKeys = textKeys(rawLoops);
  const loops: GameState["loops"] = {};
  const loopPiles = outings.loops.map((loop, at) => {
    // The numbers below zero name no character: the team's start from 1, the manual run takes 0 and the
    // journey the number below the last loop.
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
  const standing = new Set(
    outings.loops.flatMap(({ noRun, characterId }) =>
      noRun || characterId === null ? [] : [characterId],
    ),
  );
  const closing = (
    { fate, run }: SingleOuting,
    key: KeptFrom,
    unlisted: CharacterId,
  ): GameMapRun | null => {
    if (!run || !(givesGear(fate) || fate === "completion")) return null;
    const { characterId } = run;
    const taken = characterId !== null && standing.has(characterId);
    if (characterId !== null && givesGear(fate)) standing.add(characterId);
    return {
      character: heldByOuting(
        taken ? { ...run, characterId: null } : run,
        ownField(ownField(game, key), "character"),
        team,
        unlisted,
      ),
      death: fate === "death" ? {} : null,
      deathSettlement: null,
      completion: fate === "completion" ? {} : null,
      completionSettlement: null,
      solvedMapRun: false,
    } as unknown as GameMapRun;
  };
  const manual = closing(run, "run", 0);
  const gone = closing(journey, "journey", -1 - outings.loops.length);
  const { travel } = outings;
  const piles = [run, journey].flatMap(({ run: held, gearBack }) =>
    held && gearBack ? [held.holding.pile] : [],
  );
  return closedOutings(
    {
      ...base,
      team,
      run: manual,
      ...(gone && {
        journey: {
          ...gone,
          practice: travel?.practice ?? {},
          farthest: travel?.farthest ?? 0,
        } as unknown as GameJourney,
      }),
      loops,
    },
    goodsOf(pile, ...piles, ...loopPiles),
    nowMs,
    // The journey's own character, which a damaged document may also put on another outing; one the
    // team lost has no number and is paid nothing.
    journey.run?.characterId ?? null,
  );
}
