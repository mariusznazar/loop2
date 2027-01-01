/**
 * What each side of a fight has left at the turn the scene shows (D-1264): read from the records of the
 * rounds (`CombatExchange`) at the place `fight-time.ts` gives, so the bars tell nothing the scene has not
 * shown yet. Pure: no page and no clock; nothing runs when the module is imported.
 */
import {
  characterFightPool,
  creatureFightPool,
} from "../sim/fight-resources.js";
import { opponentOf, type FoughtCreature } from "../sim/opponent.js";
import { mapRunEnded } from "../sim/run-end.js";
import type { EncounterTurns } from "../sim/run-readouts.js";
import type { CombatExchange, CombatResult, ShownRun } from "../sim/types.js";
import { ATTACK_SHOWN, type TurnShown } from "./fight-time.js";
import { turnLooks } from "./scene-turn-looks.js";

/** Health and stamina of one side; no stamina for a mage and for a creature without a defence. */
export type SideStrength = { health: number; stamina: number | null };

/** The character also has its nature energy where it fights with it, and null where it does not. */
export type CharacterStrength = SideStrength & { natureEnergy: number | null };

export type FightStrength = FoughtCreature & {
  character: CharacterStrength;
  creature: SideStrength;
};

type Sides = Pick<FightStrength, "character" | "creature">;

/**
 * The share of a turn from which its values stand. The steps of a turn stand at its end, so before it
 * the blow has not landed yet, and a bar that fell then would tell the turn before the scene does.
 */
const LANDED_SHARE = 0.75;

/** The resource of the character, the one of the two it fights with, once a record leaves `left` of it. */
function resourceLeft(
  { stamina, natureEnergy }: CharacterStrength,
  left: number | undefined,
): Pick<CharacterStrength, "stamina" | "natureEnergy"> {
  return {
    stamina: stamina === null ? null : (left ?? stamina),
    natureEnergy: natureEnergy === null ? null : (left ?? natureEnergy),
  };
}

/** The sides once the character's turn of `exchange` has passed; `sides` are those before it. */
function afterCharacter(
  { character, creature }: Sides,
  { characterAction: action, strengths }: CombatExchange,
): Sides {
  const reaction = action?.reaction;
  return {
    character: {
      health:
        reaction?.kind === "counterattack"
          ? reaction.characterHealth
          : (action?.characterHealth ?? character.health),
      ...resourceLeft(character, strengths.afterCharacter.character),
    },
    creature: {
      health: action?.creatureHealth ?? creature.health,
      stamina: strengths.afterCharacter.creature ?? creature.stamina,
    },
  };
}

/** The same once the creature's turn has passed: the fire first, then the blow and what answers it. */
function afterCreature(
  { character, creature }: Sides,
  { creatureAction: action, creatureEffects, strengths }: CombatExchange,
): Sides {
  const strike = action?.kind === "strike" ? action : null;
  const defence = strike?.defence;
  return {
    character: {
      health: strike?.characterHealth ?? character.health,
      ...resourceLeft(character, strengths.afterCreature.character),
    },
    creature: {
      health:
        defence?.kind === "dodge"
          ? defence.creatureHealth
          : (creatureEffects?.burn?.creatureHealth ?? creature.health),
      stamina: strengths.afterCreature.creature ?? creature.stamina,
    },
  };
}

/** The same once both resources have come back at the end of the round. */
function afterReturn(
  { character, creature }: Sides,
  { strengths }: CombatExchange,
): Sides {
  const { character: own, creature: other } = strengths.afterReturn;
  return {
    character: {
      health: character.health,
      ...resourceLeft(character, own),
    },
    creature: { health: creature.health, stamina: other },
  };
}

/** Each turn of the fight with the sides as it finds them and as it leaves them, in the scene's order. */
function turnSides(
  start: Sides,
  { exchanges, outcome }: CombatResult,
): { before: Sides; after: Sides }[] {
  let sides = start;
  return exchanges.flatMap((exchange) => {
    const character = afterCharacter(sides, exchange);
    const turns = [{ before: sides, after: character }];
    // Whether the round has a creature's turn is what the scene shows of it.
    const creatureActs =
      turnLooks({ exchanges: [exchange], outcome }).length > 1;
    const last = creatureActs ? afterCreature(character, exchange) : character;
    if (creatureActs) turns.push({ before: character, after: last });
    sides = afterReturn(last, exchange);
    return turns;
  });
}

/** What both sides start the fight with: the character what it brought, the creature full. */
function startingSides(run: ShownRun, fought: FoughtCreature): Sides {
  const { creatureId } = fought;
  const pool = characterFightPool(run.hasNatureEnergy, run.natureEnergy);
  return {
    character: {
      health: run.body.health,
      stamina: pool.resource === "stamina" ? pool.start : null,
      natureEnergy: pool.resource === "natureEnergy" ? pool.start : null,
    },
    creature: {
      health: opponentOf(fought).health,
      stamina: creatureFightPool(creatureId)?.start ?? null,
    },
  };
}

/**
 * The strength of both sides of the fight under way in `run`, whose turns are `turns`, at the turn
 * `shown`; null outside a fight, after a death and after a completion. With no turn shown, and with
 * turns not counted, both sides stand as they start.
 */
export function fightStrength(
  run: ShownRun,
  turns: EncounterTurns,
  shown: TurnShown = ATTACK_SHOWN,
): FightStrength | null {
  if (run.activeCombat === null || mapRunEnded(run)) return null;
  const { creatureId, tilesToCamp } = run.activeCombat;
  const fought = {
    creatureId,
    ...(tilesToCamp !== undefined && { tilesToCamp }),
  };
  const start = startingSides(run, fought);
  const list =
    turns.kind === "turns" ? turnSides(start, turns.result) : undefined;
  const turn = list?.[Math.min(shown.turn, list.length - 1)];
  if (turn === undefined) return { ...fought, ...start };
  const sides = shown.share >= LANDED_SHARE ? turn.after : turn.before;
  return { ...fought, ...sides };
}
