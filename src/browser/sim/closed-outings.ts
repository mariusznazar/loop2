// The closing of the outings of a carried or reset game (D-546): the manual map run, the journey and the
// earning loops end with no act of the player, so what they hold comes back by rules of its own.
import { addedUpTo } from "./carried-numbers.js";
import { gearSlots } from "./character.js";
import type { ItemId } from "./data/items.js";
import type { SkillId } from "./data/skills.js";
import { settleCompletion, settleDeath } from "./game.js";
import { teamAtRunEnd } from "./gear.js";
import { settleJourneyDeath } from "./journey.js";
import { teamAfterReturn, teamHavingBeen } from "./journey-records.js";
import type { Piece } from "./pieces.js";
import { runOfLoop } from "./loop-state.js";
import { mapRunEnded } from "./run-end.js";
import { chestRoom, clipTrip, depositTrip } from "./trip.js";
import type {
  CharacterId,
  CharacterSkills,
  GameJourney,
  GameState,
  Practice,
  RunCharacter,
  Team,
} from "./types.js";

/** Things on their way to the chest: the counts by item and the pieces of the kinds kept piece by piece. */
export type Goods = {
  counts: Partial<Record<ItemId, number>>;
  pieces: readonly Piece[];
};

/** What the closing leaves: the team, and by item what did not fit in the chest. */
export type ClosedOutings = {
  team: Team;
  lost: Partial<Record<ItemId, number>>;
};

/** The team so far, and what waits for room in the chest in the order it gets it. */
type Closing = { team: Team; gear: Goods[]; backpacks: Goods[] };

function listed(team: Team, characterId: CharacterId): boolean {
  return team.characters.some((character) => character.id === characterId);
}

function backpackGoods(character: RunCharacter): Goods {
  return { counts: character.backpack, pieces: character.backpackPieces };
}

/** Everything the gear of a map run holds, for a character the team no longer lists. */
function gearGoods({ gear, gearPieces }: RunCharacter): Goods {
  const counts: Goods["counts"] = {};
  const pieces: Piece[] = [];
  for (const slot of gearSlots()) {
    const item = gear[slot];
    const piece = gearPieces[slot];
    if (item !== null) counts[item] = (counts[item] ?? 0) + 1;
    if (piece !== null) pieces.push(piece);
  }
  return { counts, pieces };
}

/**
 * Gives the gear and wear of a map run back to its character. A slot the player changed meanwhile
 * sends its piece to the chest; an empty chest holds it here, so that the room of the real chest
 * is shared out in one place and nothing is lost unnamed.
 */
function returnGear(closing: Closing, character: RunCharacter): void {
  if (!listed(closing.team, character.id)) {
    closing.gear.push(gearGoods(character));
    return;
  }
  const { chest, chestPieces } = closing.team;
  const merged = teamAtRunEnd(
    { ...closing.team, chest: { pieces: {} }, chestPieces: [] },
    character.id,
    character,
    false,
  );
  closing.gear.push({
    counts: merged.chest.pieces,
    pieces: merged.chestPieces,
  });
  closing.team = { ...merged, chest, chestPieces };
}

/**
 * The manual map run. One going on gives back what it holds. One that ended gave it already, but its
 * first completion or its death may wait to be settled; the settlement of a death gives the gear.
 */
function closeRun(closing: Closing, state: GameState, nowMs: number): void {
  const { run } = state;
  if (!run) return;
  const { character } = run;
  if (!mapRunEnded(run)) {
    returnGear(closing, character);
    closing.backpacks.push(backpackGoods(character));
    return;
  }
  let settled = settleCompletion(state, nowMs).state;
  if (listed(state.team, character.id))
    settled = settleDeath(settled, nowMs).state;
  else if (run.death && !run.deathSettlement) returnGear(closing, character);
  closing.team = settled.team;
}

/** Each skill's practice with that of `records` added, each sum stopped at the largest safe integer. */
function paidSkills(
  skills: CharacterSkills,
  ...records: Practice[]
): CharacterSkills {
  return Object.fromEntries(
    Object.entries(skills).map(([id, skill]) => [
      id,
      {
        ...skill,
        practice: records.reduce(
          (sum, record) => addedUpTo(sum, record[id as SkillId] ?? 0),
          skill.practice,
        ),
      },
    ]),
  );
}

/** `team` with the skills of the character `id` paid the practice of `records`. */
function teamPaid(team: Team, id: CharacterId, ...records: Practice[]): Team {
  return {
    ...team,
    characters: team.characters.map((character) =>
      character.id === id
        ? { ...character, skills: paidSkills(character.skills, ...records) }
        : character,
    ),
  };
}

/**
 * `team` once the carrying ended `journey` as a return of the character `id` (D-1530): both records
 * raised and the practice paid. A journey whose document holds no distance of it raises no record. The
 * practice of a document has no bound, so unlike that of a return in play its payment stops at the
 * largest safe integer.
 */
function teamCarriedHome(
  team: Team,
  journey: GameJourney,
  id: CharacterId,
): Team {
  const travelled = {
    ...journey,
    character: { ...journey.character, id },
    practice: {},
  };
  const returned = teamAfterReturn(teamHavingBeen(team, travelled), travelled);
  return teamPaid(returned, id, journey.practice);
}

/**
 * The journey, as the manual map run: one going on gives back what it holds, and an unsettled death is
 * settled on the team so far. A return gave its loot and its gear in the minute it came. One going on
 * pays practice and moves records only where `returned` names its character.
 */
function closeJourney(
  closing: Closing,
  state: GameState,
  returned: CharacterId | null,
  nowMs: number,
): void {
  const { journey } = state;
  if (!journey) return;
  const { character } = journey;
  if (!mapRunEnded(journey)) {
    returnGear(closing, character);
    closing.backpacks.push(backpackGoods(character));
    if (returned !== null && listed(closing.team, returned))
      closing.team = teamCarriedHome(closing.team, journey, returned);
  } else if (journey.death && !journey.deathSettlement) {
    if (listed(closing.team, character.id))
      closing.team = settleJourneyDeath(
        { ...state, team: closing.team },
        nowMs,
      ).state.team;
    else returnGear(closing, character);
  }
}

/** The loops, those of the listed characters first and in the team's order. */
function closeLoops(closing: Closing, loops: GameState["loops"]): void {
  const order = new Set([
    ...closing.team.characters.map((character) => character.id),
    ...Object.keys(loops).map(Number),
  ]);
  for (const id of order) {
    const loop = loops[id];
    if (!loop) continue;
    // A waiting loop has taken nothing from the chest, so it gives nothing back.
    const run = runOfLoop(loop);
    // The loop is paid what waits at it and what its run going on holds, which a death pays nothing of.
    closing.team = teamPaid(
      closing.team,
      id,
      loop.practice,
      run?.death === null ? run.practice : {},
    );
    if (run === null) continue;
    returnGear(closing, run.character);
    closing.backpacks.push(backpackGoods(run.character));
  }
}

/** Puts the goods into the chest, as far as it has room, in their order; the rest is named. */
function deposited(team: Team, goods: readonly Goods[]): ClosedOutings {
  let { chest, chestPieces } = team;
  const lost: ClosedOutings["lost"] = {};
  for (const { counts, pieces } of goods) {
    const held = (Object.keys(counts) as ItemId[]).map((item) => ({
      item,
      count: counts[item]!,
    }));
    const fitting = clipTrip(held, counts, chestRoom(chest));
    ({ chest, chestPieces } = depositTrip(chest, chestPieces, pieces, fitting));
    for (const { item, count } of held) {
      const missing =
        count - (fitting.find((entry) => entry.item === item)?.count ?? 0);
      if (missing > 0) lost[item] = addedUpTo(lost[item] ?? 0, missing);
    }
  }
  return { team: { ...team, chest, chestPieces }, lost };
}

/**
 * Ends the manual map run, the journey and the earning loops of `state` at the real moment `nowMs`. The
 * caller drops them; the state given is not changed. Room in the chest goes first to `given`, the gear
 * that finds no place on a character, and to the gear of a slot the player changed since a run started,
 * then to the backpack of the manual run, then to that of the journey, then to those of the loops in the
 * team's order. An outing of a character the team does not list pays nothing and gives its gear and
 * backpack to the chest, so `given` must not hold the pieces that outing holds. `returned` is what tells
 * the carrying from a reset: the carrying names the character of a journey going on, which comes home
 * with its practice paid and both records raised, save that a journey with no distance saved raises
 * none, and a reset names none (D-1530).
 */
export function closedOutings(
  state: GameState,
  given: Goods,
  nowMs: number,
  returned: CharacterId | null = null,
): ClosedOutings {
  const closing: Closing = { team: state.team, gear: [given], backpacks: [] };
  closeRun(closing, state, nowMs);
  closeJourney(closing, state, returned, nowMs);
  closeLoops(closing, state.loops);
  return deposited(closing.team, [...closing.gear, ...closing.backpacks]);
}
