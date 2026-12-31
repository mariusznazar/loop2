import { ACTIONS, type ActionDef } from "../sim/data/actions.js";
import { BALANCE } from "../sim/data/balance.js";
import {
  CREATURES,
  MOVE_KINDS,
  type CreatureDef,
  type CreatureMove,
} from "../sim/data/creatures.js";
import {
  GEAR_PLACES,
  GEAR_SLOTS,
  REFILL_ITEM_MARK,
  WIELDING_SLOT,
} from "../sim/data/gear.js";
import { ITEMS, type ItemDef, type ItemId } from "../sim/data/items.js";
import type { Gender } from "../sim/data/resources.js";
import { combatItem } from "../sim/combat-pieces.js";
import { actionsOfEffect } from "../sim/skills.js";
import type { ArchetypeWords } from "./archetype-words.js";
import { whole } from "./body-row.js";
import { capitalized } from "./capitalized.js";
import type {
  CombatCharacterAction,
  CombatDefence,
  CombatExchange,
  CombatOutcome,
  CombatReaction,
  LastCombat,
  WeaponPower,
} from "../sim/types.js";

/** The item a turn's action names: the piece it takes from the backpack or breaks. */
function namedItem(action: CombatCharacterAction["action"]): ItemId {
  const item = combatItem(action);
  if (item === null) throw new Error(`the action ${action.kind} names no item`);
  return item;
}

/** „pękł” in the form each gender of a name takes (D-340). */
const BROKE: Record<Gender, string> = {
  masculine: "pękł",
  feminine: "pękła",
  neuter: "pękło",
  plural: "pękły",
};

/** The sentence of each power of a weapon, before the accusative of the creature's name (D-147). */
const POWER_ACTED: Record<WeaponPower, string> = {
  flame: "Płomyk z broni oślepia",
  ember: "Broń podpala",
  frost: "Broń mrozi",
};

/**
 * The words of the refill of an empty slot that a turn of combat takes its piece from (D-457): the
 * words of the place the action takes its piece from, the place of its item target for „Ucisk” and
 * the main hand for a strike or a throw, which take their weapon from there (D-456, D-774), with the
 * accusative of the name of the item the action names, from its data, where the words mark it
 * (D-340). Used by the paragraph of an encounter and by the chronicle alike, so they name the same
 * place and the same piece.
 */
export function refillWords(action: CombatCharacterAction["action"]): string {
  const def: ActionDef = ACTIONS[action.kind];
  const effect = def.combat;
  const place =
    effect !== undefined && "place" in effect
      ? effect.place
      : GEAR_SLOTS[WIELDING_SLOT];
  const row = GEAR_PLACES[place];
  if (!("refill" in row)) throw new Error(`the place ${place} has no refill`);
  const { accusative }: ItemDef = ITEMS[namedItem(action)];
  return row.refill.replace(REFILL_ITEM_MARK, () => accusative);
}

/**
 * The words of the break of a piece (D-145): the item's name from its data with a capital first
 * letter and „pękł” in the gender of that name, with no actor, as the entry of the chronicle reads
 * (D-340).
 */
export function brokenItemWords(item: ItemId): string {
  const { name, gender }: ItemDef = ITEMS[item];
  return `${capitalized(name)} ${BROKE[gender]}`;
}

/**
 * The words of the break of the weapon a strike broke, as the entry of the chronicle and the paragraph
 * of an encounter read them right after the strike (D-147).
 */
export function breakWords(action: CombatCharacterAction["action"]): string {
  return brokenItemWords(namedItem(action));
}

/**
 * What the player reads of a creature before the turns (D-147): the sequence of blows it repeats, each
 * with its kind, and the sentence of its data on its defence.
 */
function creatureLore(creature: CreatureDef): string {
  const subject = capitalized(creature.name);
  const sequence = creature.moves
    .map((move) => `${move.carriedOut} (${MOVE_KINDS[move.kind].label})`)
    .join(" → ");
  return `${subject}: ${sequence}. ${subject} ${creature.defenceWords}.`;
}

/** The health a blow took, or that it was blocked where it took none (D-147). */
function damageWords(damage: number): string {
  return damage === 0 ? "cios zablokowany" : `−${damage}`;
}

/**
 * What the creature did at once after the character's action (D-1262): it dodged or failed to, it struck
 * back, or the action only took its stamina.
 */
function reactionWords(reaction: CombatReaction, subject: string): string {
  if (reaction.kind === "counterattack")
    return `${subject} oddaje: ${damageWords(reaction.damage)}`;
  if (reaction.kind === "drained") return `${subject} traci siły na obronę`;
  return reaction.avoided
    ? `${subject} uskakuje, cios chybia`
    : `${subject} nie zdąża uskoczyć`;
}

/**
 * The character's defence against the creature's blow (D-147): its dodge made the blow miss, with the
 * creature's health after „Kontra” where that dealt damage, the dodge failed, or the character had no
 * strength for it.
 */
function defenceWords(
  defence: CombatDefence,
  creature: CreatureDef,
  words: ArchetypeWords,
): string[] {
  if (defence.kind === "noStrength") return ["Brak sił na unik"];
  if (!defence.avoided) return ["Unik się nie udał"];
  const dodge = `${words.capital} odskakuje, cios chybia`;
  if (defence.damage === 0) return [dodge];
  return [
    dodge,
    `Kontra: ${creature.name} ${defence.creatureHealth}/${creature.health}`,
  ];
}

/**
 * The words of the creature's turn, none where the round holds none (D-146): the fire before its blow,
 * the blow in the words of its move or the turn it loses, the character's defence, and the end of the
 * fire whose last turn this is (D-147). A blow that a dodge avoided reads with no damage.
 */
function creatureTurnWords(
  exchange: CombatExchange,
  creature: CreatureDef,
  words: ArchetypeWords,
): string[] {
  const blow = exchange.creatureAction;
  const burn = exchange.creatureEffects?.burn;
  const subject = capitalized(creature.name);
  const parts: string[] = [];
  if (burn)
    parts.push(
      `${subject} płonie: ${creature.name} ${burn.creatureHealth}/${creature.health}`,
    );
  if (blow?.kind === "lost") parts.push(`${subject} traci turę`);
  else if (blow?.kind === "strike") {
    const { carriedOut } = announcedMove(exchange, creature);
    const taken = blow.missed ? "" : `: ${damageWords(blow.damage)}`;
    parts.push(`${subject} ${carriedOut}${taken}`);
    if (blow.defence)
      parts.push(...defenceWords(blow.defence, creature, words));
  }
  if (burn?.ends) parts.push(`${subject} gaśnie`);
  return parts;
}

/** The words of a blow of any creature. */
type MoveWords = Pick<CreatureMove, "announced" | "carriedOut">;

/** The words of a blow the creature's sequence does not hold, which a loaded record can name (D-213). */
const UNKNOWN_MOVE: MoveWords = {
  announced: "szykuje się do ataku",
  carriedOut: "atakuje",
};

/** The words of the blow the creature announced in the round. */
function announcedMove(
  { announced }: CombatExchange,
  creature: CreatureDef,
): MoveWords {
  return creature.moves[announced ?? -1] ?? UNKNOWN_MOVE;
}

/**
 * The words of the character's action of a turn: the refill of its empty slot, the action with its
 * outcome, the power of the weapon that acted at the strike, and the break of the weapon the strike
 * caused (D-457, D-147, D-340). Each row of an action or a refill begins with the word of the
 * character's archetype.
 */
function characterTurnWords(
  character: CombatCharacterAction,
  creature: CreatureDef,
  words: ArchetypeWords,
): string[] {
  const actions: string[] = [];
  // The refill of an empty slot is an element of its own, before the turn's action (D-457).
  if (character.refill)
    actions.push(`${words.capital} ${refillWords(character.action)}`);
  if (character.action.kind === "pressure") {
    // „Ucisk” gives the character's own health after its turn, not the creature's (D-144, D-147).
    actions.push(
      `${words.capital} ${ACTIONS.pressure.status.toLowerCase()}: zdrowie ${whole(character.characterHealth)}/${BALANCE.body.startHealth}`,
    );
  } else if (character.action.kind === "equip") {
    // „Załóż” has no creature health to show: it puts the piece on and takes the turn (D-458).
    actions.push(
      `${words.capital} ${ACTIONS.equip.status.toLowerCase()} ${ITEMS[character.action.item].accusative}`,
    );
  } else {
    const action = ACTIONS[character.action.kind].status.toLowerCase();
    // An ordinary blow and a throw name their weapon; a kick and a spell use none (D-147, D-444).
    const weapon =
      character.action.kind === "strike" ||
      character.action.kind === "throwWeapon"
        ? ` ${ITEMS[character.action.item].instrumental}`
        : "";
    actions.push(
      `${words.capital} ${action}${weapon}: ${creature.name} ${character.creatureHealth}/${creature.health}`,
    );
  }
  // The record holds a power only where it acted, so one that waited is not told (D-791).
  if (character.power)
    actions.push(`${POWER_ACTED[character.power]} ${creature.accusative}`);
  // The break follows the strike that caused it, before the next turn (D-147, D-340).
  if (character.broke) actions.push(breakWords(character.action));
  return actions;
}

/**
 * Whether the action of the round threw the creature over, by a branch such as „Podcięcie” (D-498): an
 * action of the branch's data met a defence of the creature, which did not dodge it, and the creature
 * loses its next turn.
 */
function threwOver(
  { characterAction }: CombatExchange,
  next: CombatExchange | undefined,
): boolean {
  const throwing: readonly string[] = actionsOfEffect("throwsOver");
  return (
    characterAction !== null &&
    throwing.includes(characterAction.action.kind) &&
    !characterAction.missed &&
    Boolean(characterAction.reaction) &&
    next?.creatureAction?.kind === "lost"
  );
}

/**
 * The words of one round (D-147): the announcement, with that the creature is ready to defend, none in a
 * round it loses; the character's action and the creature's reaction; and the creature's turn.
 */
function roundWords(
  exchange: CombatExchange,
  next: CombatExchange | undefined,
  creature: CreatureDef,
  words: ArchetypeWords,
): string[] {
  const subject = capitalized(creature.name);
  const parts: string[] = [];
  if (exchange.announced !== null) {
    const ready = exchange.defends ? ", ma siły na obronę" : "";
    const { announced } = announcedMove(exchange, creature);
    parts.push(`${subject} ${announced}${ready}`);
  }
  const action = exchange.characterAction;
  if (action !== null) {
    parts.push(...characterTurnWords(action, creature, words));
    if (action.reaction) parts.push(reactionWords(action.reaction, subject));
  }
  if (threwOver(exchange, next))
    parts.push(`${subject} przewraca się na ziemię`);
  return [...parts, ...creatureTurnWords(exchange, creature, words)];
}

/**
 * The words that end the paragraph of an encounter, by its result (D-146, D-147): „Podmuch” ends it
 * in flight, which is no leaving of the creature's own. The character's death starts with its
 * archetype's word.
 */
function outcomeWords(
  outcome: CombatOutcome,
  name: string,
  words: ArchetypeWords,
): string {
  const creatureName = capitalized(name);
  if (outcome === "creatureDefeated") return `${creatureName} pokonany.`;
  if (outcome === "characterDied") return `${words.capital} zginął w walce.`;
  if (outcome === "characterFled")
    return `${creatureName} odleciał — starcie przerwane.`;
  return `${creatureName} odszedł.`;
}

function actionText(combat: LastCombat, words: ArchetypeWords): string[] {
  const result = combat.result;
  if (!result) return [];
  const creature: CreatureDef = CREATURES[combat.creatureId];
  const { exchanges } = result;
  const lines = exchanges.flatMap((exchange, index) =>
    roundWords(exchange, exchanges[index + 1], creature, words),
  );
  return [...lines, outcomeWords(result.outcome, creature.name, words)];
}

/**
 * The last attack and its recorded result, formatted without rerunning the encounter. `words` are the
 * archetype's words of the character the attack names, which begin its rows.
 */
export function combatText(combat: LastCombat, words: ArchetypeWords): string {
  const creature: CreatureDef = CREATURES[combat.creatureId];
  const intro = `Napada ${creature.name} (${creature.health}/${creature.health}). ${creatureLore(creature)}`;
  const actions = actionText(combat, words);
  return actions.length === 0 ? intro : `${intro} ${actions.join(" · ")}`;
}
