import type { ItemId } from "./items.js";
import type { Revelation } from "./revelations.js";

export type CampfireDef = {
  /**
   * The identifier under which the Understanding records the campfire as a discoverable thing.
   * The campfire is no item of the backpack.
   */
  id: string;
  /** Name shown to the player. */
  name: string;
  /**
   * One short sentence of what the campfire is and what it is for, which holds no number and no origin
   * that another field of the data holds (D-487).
   */
  description: string;
  /** The event that reveals the campfire to the player. */
  revealedBy: Revelation;
  /** What crafting a campfire uses up. */
  craft: { item: ItemId; count: number };
  /** What lighting it uses up. */
  light: { item: ItemId; count: number };
  /** Minutes a lit campfire burns. */
  burnMinutes: number;
  /** Degrees Celsius a minute it warms the character standing on its tile. */
  warmth: number;
  /** Minutes its embers last from the moment it goes out, unless a cooking has used them (D-1024). */
  emberMinutes: number;
  /** File name in assets/icons, without the extension. */
  icon: string;
  /** What the drawing of the map shows for the campfire with no minutes of burning left, never lit included. */
  extinguished: {
    /** Name of what the icon shows. */
    name: string;
    /** File name in assets/icons, without the extension. */
    icon: string;
  };
};

export const CAMPFIRE = {
  id: "campfire",
  name: "ognisko",
  description: "Ognisko, które po zapaleniu grzeje postać na swoim kafelku.",
  revealedBy: { kind: "gathered", item: "stick" },
  craft: { item: "stick", count: 6 },
  light: { item: "stick", count: 2 },
  burnMinutes: 60,
  warmth: 0.5,
  emberMinutes: 60,
  icon: "campfire",
  extinguished: {
    name: "ognisko wygasłe",
    icon: "campfire-extinguished",
  },
} as const satisfies CampfireDef;
