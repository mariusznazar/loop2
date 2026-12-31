import type { ActionId } from "./actions.js";
import type { CONDITIONS } from "./conditions.js";
import type { PieceNumberName } from "./items.js";

export type BranchEffect =
  | { kind: "duration"; actions: readonly ActionId[]; amount: number }
  /**
   * Shortens the actions named, for a target alone whose pair of verb and target the branch's own
   * skill grows (`grownBy`): the targets come from the skill's data, so an item that joins its
   * pairs is shortened with no change of the branch.
   */
  | { kind: "grownDuration"; actions: readonly ActionId[]; amount: number }
  | { kind: "damage"; actions: readonly ActionId[]; amount: number }
  /**
   * Adds `amount` turns for each rank to those the actions named make the creature lose, „Dłuższy szron”
   * to „Szron” (D-581).
   */
  | { kind: "lostTurns"; actions: readonly ActionId[]; amount: number }
  /**
   * An action named that hits a creature preparing a defence against it, one it did not dodge, takes
   * `amount` of its next turns for each rank, „Podcięcie” (D-498).
   */
  | { kind: "throwsOver"; actions: readonly ActionId[]; amount: number }
  /**
   * Lowers the nature energy the actions named cost, by `amount` for each rank, never below 0 (D-497).
   */
  | { kind: "spellEnergy"; actions: readonly ActionId[]; amount: number }
  /**
   * Adds to the satiety the actions named give from their food, by `amount` for each rank, not above
   * the starting satiety (D-379).
   */
  | { kind: "nourishment"; actions: readonly ActionId[]; amount: number }
  /**
   * Adds `amount` to the chance, for each rank, that a finished cooking makes one portion more, with
   * „Dodatkowa porcja” (D-1026); the cooking draws it, and a portion with no room is lost. With
   * „Dokładne cięcie” it is the chance that a finished dressing gives one piece of meat more, drawn
   * and lost the same way (D-1312).
   */
  | {
      kind:
        | "gatherChance"
        | "gatherAmount"
        | "fuel"
        | "furnaceFuel"
        | "healing"
        | "healthRegain"
        | "bindingBlows"
        | "extraPortion"
        | "extraPiece";
      amount: number;
    }
  /** Raises the character's carrying capacity, the height of its backpack, by `amount` places for each rank (D-64). */
  | { kind: "carryingCapacity"; amount: number }
  /**
   * What the ranks add to the branches' own extraction, by `amount` for each rank (D-954): the chance
   * that „Odłup” hits, the pickaxe uses an attempt takes less, and the pieces a hit brings more.
   */
  | {
      kind: "extractionChance" | "extractionUses" | "extractionAmount";
      amount: number;
    }
  /**
   * Gives a finished „Skrzesaj” a chance, `amount` for each rank, that it takes no use of the flint
   * (D-562); the draw of that chance has its own generator (D-22).
   */
  | { kind: "flintSpare"; amount: number }
  /**
   * What the ranks add to the lasting effect a spell leaves on the creature, by `amount` for each rank:
   * the health a burning takes each turn and its turns (D-581).
   */
  | { kind: "burnDamage" | "burnTurns"; amount: number }
  /**
   * Adds `amount` turns for each rank to the burning when an action named hits a burning creature and
   * does not beat it, „Podsycenie” (D-581).
   */
  | { kind: "burnFeed"; actions: readonly ActionId[]; amount: number }
  /**
   * Damage more, `amount` for each rank, of the actions named to a creature that loses turns, whatever
   * took them, „Kruchy lód” (D-581).
   */
  | { kind: "losingDamage"; actions: readonly ActionId[]; amount: number }
  /**
   * Raises the number `number` of each piece that the making of its kind grows and whose row draws that
   * number, by `amount` for each rank its maker holds at the making (D-473); `otherNumber` is raised
   * the same way, for a tree whose things differ in the number their wear reaches. A piece won has no
   * maker and gets none, and a piece keeps the raise for good.
   */
  | {
      kind: "pieceNumber";
      number: PieceNumberName;
      otherNumber?: PieceNumberName;
      amount: number;
    }
  /**
   * Damage that „Odskocz” also deals to the creature at the moment of a dodge that avoids its blow,
   * `amount` for each rank, only while the character holds no shield in the second hand (D-144, D-498).
   */
  | { kind: "dodgeDamage"; amount: number }
  | {
      kind:
        | "wrapMinutes"
        | "wrapEnergy"
        | "senseRadius"
        | "senseTiles"
        | "renewBlows";
      amount: number;
    }
  /**
   * What the ranks add to the number a „Zaklnij” puts into a piece, by `amount` for each rank of the
   * one that enchants (D-793): the damage „płomyk” takes off a blow and the minutes of the warmth.
   */
  | { kind: "flameWeakening" | "warmthMinutes"; amount: number }
  | { kind: "lastingWrap"; blows: number }
  /**
   * Food eaten at a burning campfire takes `percent` of the cooling of the body away for `minutes`
   * game minutes, under the cap of clothing, „Ciepły posiłek” (D-58).
   */
  | { kind: "warmMeal"; percent: number; minutes: number }
  | { kind: "cleanFlame" | "scout" }
  /**
   * The actions named take the stamina of one defence from a creature that can afford it and provoke
   * nothing else, „Rozbłysk” (D-379, D-1262).
   */
  | { kind: "drainsDefence"; actions: readonly ActionId[] }
  /** Lights the campfire of „Skrzesaj — ognisko” with no sticks, as „Czysty płomień” does for „Zapal” (D-562). */
  | { kind: "cleanFlint" }
  /**
   * Lets one cooking start within 60 game minutes after the campfire went out, the try on the embers of
   * the campfire (D-1024, D-1026).
   */
  | { kind: "embers" }
  | { kind: "action"; action: ActionId }
  /** Opens a condition of the program to the character that bought the branch (D-119, D-120). */
  | { kind: "condition"; condition: keyof typeof CONDITIONS };

/**
 * The three Polish forms of a unit that stands after a whole number and inflects with it: the form
 * after 1, after 2 to 4 (not 12 to 14) and after every other number. The view picks the form by the
 * value it shows.
 */
export type UnitForms = { one: string; few: string; many: string };

/** The unit of places of the backpack after a number: 1 miejsce, 22 miejsca, 23 miejsca, 15 miejsc. */
export const PLACE_UNIT: UnitForms = {
  one: "miejsce",
  few: "miejsca",
  many: "miejsc",
};

/** The unit of points of damage after a number: 1 obrażenie, 2 obrażenia, 5 obrażeń. */
export const DAMAGE_UNIT: UnitForms = {
  one: "obrażenie",
  few: "obrażenia",
  many: "obrażeń",
};

/** The unit of turns after a number: 1 tura, 4 tury, 5 tur. */
export const TURN_UNIT: UnitForms = { one: "tura", few: "tury", many: "tur" };

/** The unit of points of damage more after a number: 1 obrażenie więcej, 5 obrażeń więcej. */
export const DAMAGE_MORE_UNIT: UnitForms = {
  one: "obrażenie więcej",
  few: "obrażenia więcej",
  many: "obrażeń więcej",
};

/** The unit of points of damage less after a number: 1 obrażenie mniej, 2 obrażenia mniej, 5 obrażeń mniej. */
export const DAMAGE_LESS_UNIT: UnitForms = {
  one: "obrażenie mniej",
  few: "obrażenia mniej",
  many: "obrażeń mniej",
};

/** The unit of blows after a number: 1 cios, 2 ciosy, 5 ciosów. */
export const BLOW_UNIT: UnitForms = {
  one: "cios",
  few: "ciosy",
  many: "ciosów",
};

/** The unit of blows more after a number: 1 dodatkowy cios, 5 dodatkowych ciosów. */
export const EXTRA_BLOW_UNIT: UnitForms = {
  one: "dodatkowy cios",
  few: "dodatkowe ciosy",
  many: "dodatkowych ciosów",
};

/** The unit of what a piece withstands more, blows or uses, after a number. */
export const EXTRA_BLOW_OR_USE_UNIT: UnitForms = {
  one: "dodatkowy cios lub użycie",
  few: "dodatkowe ciosy lub użycia",
  many: "dodatkowych ciosów lub użyć",
};
