/**
 * The mark in the words of a refill (`refill` of a place) where the name of the item taken from the
 * backpack stands: the view writes the item's name from its data in its place (D-340).
 */
export const REFILL_ITEM_MARK = "{item}";

/**
 * The row of a place of the gear: the name the player reads for a slot of that place, the words that name
 * the place in the line of gear on the screen of a map run (D-930), and the words of an action that takes a
 * piece from the backpack into an empty slot of the place when it uses it (D-457), with `REFILL_ITEM_MARK`
 * where the item's name stands, after the name of the one who acts in the paragraph of an encounter and
 * with its first letter capitalized, with no actor, in the chronicle (D-340), absent where no action of the
 * data takes a piece from the place yet.
 */
type PlaceRow = { name: string; line: string; refill?: string };

/**
 * The places of the gear (D-456): what a character wields in its main hand and its second hand, what
 * it has on its head, its torso and its legs, what it has at hand in a pocket of its belt, and what it
 * carries on its back, which raises the height of its backpack (D-64). The row of an item names the one
 * place it fits (`fits` in items.ts and item-rows-clothing.ts).
 */
export const GEAR_PLACES = {
  mainHand: {
    name: "Ręka główna",
    line: "w ręku",
    refill: `bierze ${REFILL_ITEM_MARK} z plecaka do ręki`,
  },
  secondHand: { name: "Druga ręka", line: "w drugiej ręce" },
  head: { name: "Głowa", line: "na głowie" },
  torso: { name: "Tułów", line: "na tułowiu" },
  legs: { name: "Nogi", line: "na nogach" },
  pocket: {
    name: "Kieszeń",
    line: "pod ręką",
    refill: `bierze ${REFILL_ITEM_MARK} z plecaka do kieszeni`,
  },
  back: { name: "Plecy", line: "na plecach" },
} as const satisfies Record<string, PlaceRow>;

/** A place of the gear: a key of `GEAR_PLACES`. */
export type GearPlace = keyof typeof GEAR_PLACES;

/**
 * The slot a combat action that uses an item and names no place of its own in its data, „Uderz —
 * patyk”, takes its piece from, and no other (D-456): the main hand. An action that names a place, as
 * „Ucisk” names the pocket, takes its piece from the slots of that place.
 */
export const WIELDING_SLOT = "mainHand" satisfies GearSlot;

/** The pockets of the belt, each a slot of the place „Kieszeń” holding one piece (D-456). */
export const POCKETS = 3;

/** A slot of the gear: one of the six slots of their own places, or a pocket by its number from 1. */
export type GearSlot =
  | "mainHand"
  | "secondHand"
  | "head"
  | "torso"
  | "legs"
  | `pocket${number}`
  | "back";

/**
 * The slots of the gear in their order, each with its place: the main hand, the second hand, the
 * head, the torso, the legs, the pockets of the belt, `POCKETS` of them, numbered from 1, and the
 * back. Each slot holds one piece.
 */
export const GEAR_SLOTS: Readonly<Record<GearSlot, GearPlace>> = {
  mainHand: "mainHand",
  secondHand: "secondHand",
  head: "head",
  torso: "torso",
  legs: "legs",
  ...(Object.fromEntries(
    Array.from({ length: POCKETS }, (_, index) => [
      `pocket${index + 1}`,
      "pocket",
    ]),
  ) as Record<`pocket${number}`, GearPlace>),
  back: "back",
};
