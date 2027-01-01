// The clock of the team's one resurrection: the uses its characters' deaths spend and the real
// moments at which they return (D-190). Its rules change apart from the commands that settle a death
// or a first completion, so those reach the clock only through what this file exports.
import { teamAtRunEnd } from "./gear.js";
import { requireSafeMoment } from "./safe-moment.js";
import { hasNoPractice, newSkills } from "./skills.js";
import { ARCHETYPES } from "./data/archetypes.js";
import { BALANCE } from "./data/balance.js";
import type {
  Character,
  CompletionSettlement,
  DeathSettlement,
  Practice,
  RunCharacter,
  Team,
} from "./types.js";

const MS_PER_MINUTE = 60 * 1000;

/** The real span in which one spent use of the resurrection returns, read from the data of the game where it is used. */
function renewalMs(): number {
  return BALANCE.resurrectionRenewalRealMinutes * MS_PER_MINUTE;
}

/** The part of the team that holds its resurrection's uses. */
type Uses = Pick<Team, "resurrectionUsesSpent" | "resurrectionNextReturnAtMs">;

/** The uses spent and the moment the next returns, as they stand at one real moment. */
type UsesAt = { spent: number; nextReturnMs: number | null };

/** The real moment `spanMs` after `momentMs`; one that is no safe integer is a RangeError (D-386). */
function momentAfter(momentMs: number, spanMs: number): number {
  const moment = momentMs + spanMs;
  requireSafeMoment(moment);
  return moment;
}

/**
 * The uses the team holds as spent at the real moment `nowMs`: each use whose moment has come, that
 * moment included, is returned, the next one after the renewal from the moment of the one before it,
 * and the clock stops once none is spent.
 */
function usesAt(team: Uses, nowMs: number): UsesAt {
  const spent = team.resurrectionUsesSpent;
  const next = team.resurrectionNextReturnAtMs;
  if (next === null || next > nowMs) return { spent, nextReturnMs: next };
  const renewal = renewalMs();
  const back = Math.min(spent, 1 + Math.floor((nowMs - next) / renewal));
  const left = spent - back;
  return {
    spent: left,
    nextReturnMs: left === 0 ? null : momentAfter(next, back * renewal),
  };
}

/**
 * Whether the team's resurrection has a use left at `nowMs`, the uses whose moment has come counting
 * as returned, that moment included. A stock with a use spent still has one; it is not "full", which
 * the settlement kind `resurrectionReady` of a completion names.
 */
export function resurrectionHasUse(team: Uses, nowMs: number): boolean {
  return usesAt(team, nowMs).spent < BALANCE.resurrectionUses;
}

/** The team's resurrection at a real moment: the uses left, and the moment the next missing one returns. */
export type ResurrectionStock = {
  usesLeft: number;
  nextReturnMs: number | null;
};

/**
 * The team's resurrection at the real moment `nowMs`: the uses left, and the moment the next missing
 * use returns, `null` where none is missing. Pure.
 */
export function resurrectionAt(team: Uses, nowMs: number): ResurrectionStock {
  const { spent, nextReturnMs } = usesAt(team, nowMs);
  return {
    usesLeft: Math.max(0, BALANCE.resurrectionUses - spent),
    nextReturnMs,
  };
}

/**
 * The team with the uses of its resurrection brought up to date at `nowMs`: each spent use whose
 * moment has come is held as returned and the moment of the next one moved on, so that from `nowMs`
 * on the clock reckons the same uses from the team it gives as from the team it got (D-190). Where
 * no use has returned, the very team it got. A moment of the clock beyond the safe integers is a
 * RangeError (D-386).
 */
export function withUsesAt(team: Team, nowMs: number): Team {
  const { spent, nextReturnMs } = usesAt(team, nowMs);
  return spent === team.resurrectionUsesSpent
    ? team
    : {
        ...team,
        resurrectionUsesSpent: spent,
        resurrectionNextReturnAtMs: nextReturnMs,
      };
}

/**
 * What a death of `died` at the real moment `nowMs` does to the team; the one rule a manual map run
 * and an earning loop both settle by. `gathered` is the practice gathered at the character's
 * earning loop, `{}` where it has none. A character with no practice loses nothing the
 * resurrection would have guarded: the uses and the character stay as they are. Otherwise a use
 * that is left is spent and the character stays. A death on a full stock starts the clock, the next
 * use returning the renewal after `nowMs`; a death while the clock runs leaves the moment of the next
 * return as it stands, so one settled at an earlier moment, as after a clock turned back, never moves
 * it back (D-190). With none left the character loses all its practice and ranks, its generation
 * grows by one and its „Najdalej z powrotem” is 0, its „Najdalej” left (D-1531). The gear and the counts of blows are taken where no use is left at
 * `nowMs`, a character with no practice included, and given back otherwise, the death that spends
 * the last use included, as `teamAtRunEnd` gives them (D-190, D-145). `nowMs` is taken as a safe
 * integer, which the caller checks; a moment of the clock beyond the safe integers is a RangeError
 * (D-386).
 */
export function teamAfterDeath(
  team: Team,
  died: Character,
  gathered: Practice,
  nowMs: number,
  runCharacter: Pick<RunCharacter, "gear" | "gearPieces" | "wear">,
): { team: Team; settlement: DeathSettlement } {
  const { spent, nextReturnMs } = usesAt(team, nowMs);
  const noneLeft = spent >= BALANCE.resurrectionUses;
  const geared = teamAtRunEnd(team, died.id, runCharacter, noneLeft);
  if (hasNoPractice(died.skills, gathered))
    return { team: geared, settlement: { kind: "noPractice" } };
  if (!noneLeft)
    return {
      team: {
        ...geared,
        resurrectionUsesSpent: spent + 1,
        resurrectionNextReturnAtMs:
          nextReturnMs ?? momentAfter(nowMs, renewalMs()),
      },
      settlement: {
        kind: "resurrectionUsed",
        usesSpent: spent + 1,
      },
    };
  const generation = died.generation + 1;
  const skills = newSkills(ARCHETYPES[died.archetypeId].predispositions);
  return {
    team: {
      ...geared,
      characters: geared.characters.map((character) =>
        character.id === died.id
          ? { ...character, skills, generation, farthestReturn: 0 }
          : character,
      ),
    },
    settlement: { kind: "progressLost", generation },
  };
}

/**
 * What the first completion of a map the account had not solved does to the team's resurrection at
 * the real moment `nowMs`: a use spent at that moment returns at once, the clock running on as it
 * was and stopping where the stock is then full, and a full stock stays as it is; the settlement
 * says which it was (D-190). `nowMs` is taken as a safe integer, which the caller checks.
 */
export function teamAfterFirstCompletion(
  team: Team,
  nowMs: number,
): { team: Team; settlement: CompletionSettlement } {
  const { spent, nextReturnMs } = usesAt(team, nowMs);
  const renewed = spent > 0;
  return {
    team: renewed
      ? {
          ...team,
          resurrectionUsesSpent: spent - 1,
          resurrectionNextReturnAtMs: spent === 1 ? null : nextReturnMs,
        }
      : team,
    settlement: {
      kind: renewed ? "resurrectionRenewed" : "resurrectionReady",
    },
  };
}
