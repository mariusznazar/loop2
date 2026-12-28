import type { ItemId } from "./items.js";
import type { Revelation } from "./revelations.js";

export type FurnaceDef = {
  /**
   * The identifier under which the Understanding records the furnace as a discoverable thing.
   * The furnace is no item of the backpack.
   */
  id: string;
  /** Name shown to the player. */
  name: string;
  /**
   * One short sentence of what the furnace is and what it is for, which holds no number and no origin
   * that another field of the data holds (D-487).
   */
  description: string;
  /** The event that reveals the furnace to the player. */
  revealedBy: Revelation;
  /** What lighting it uses up. */
  light: { item: ItemId; count: number };
  /** Minutes a lit furnace burns. */
  burnMinutes: number;
  /** Degrees Celsius a minute it warms the character standing on its tile. */
  warmth: number;
  /** Minutes its embers last from the moment it goes out. */
  emberMinutes: number;
  /** File name in assets/icons, without the extension. */
  icon: string;
  /** Title of the icon, as its page on game-icons.net gives it; the section of credits names it. */
  iconTitle: string;
};

export const FURNACE = {
  id: "furnace",
  name: "piec",
  description:
    "Piec, w którym z rudy powstają rzeczy i który rozpalony grzeje postać na swoim kafelku.",
  revealedBy: { kind: "furnaceEntered" },
  light: { item: "stick", count: 2 },
  burnMinutes: 60,
  warmth: 0.5,
  emberMinutes: 60,
  icon: "furnace",
  iconTitle: "Furnace icon",
} as const satisfies FurnaceDef;
