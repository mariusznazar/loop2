/**
 * The choices of the weapon and of the outfit for all characters of the drawings page (D-600), read from
 * the data the scene draws from. It knows no character or thing by name, so whatever the data give appears
 * by itself. Nothing runs when the module is imported.
 */
import type { GearPlace } from "../sim/data/gear.js";
import { WEAPON_THINGS } from "../sim/data/held-things.js";
import type { ItemId } from "../sim/data/items.js";
import { WORN_PLACES } from "../sim/data/worn-things.js";
import type { WornPlace } from "../sim/data/worn-things.js";
import type { dressOf } from "../view/worn-layers.js";
import { own } from "./own.js";

/** What the choices read of the data the page draws from. */
type ChoiceData = {
  /** The layers of each character, of which the things it can wear are read. */
  layers: Readonly<Partial<Record<string, { worn?: object }>>>;
  names: {
    items: Readonly<Record<string, { name: string; fits?: GearPlace }>>;
  };
};

/** The items the characters wear and wield, as the view shows them. */
export type OutfitGear = NonNullable<Parameters<typeof dressOf>[1]>;

/** One choice of the weapon in the hand of all characters; an empty hand where null. */
export type WeaponChoice = {
  key: string;
  label: string;
  item: OutfitGear["mainHand"];
};

/** The weapons to choose from: none and each one the data hold a picture of in the hand. */
export function weaponsOf({ names }: ChoiceData): WeaponChoice[] {
  return [
    { key: "none", label: "bez broni", item: null },
    ...(Object.keys(WEAPON_THINGS) as ItemId[]).map((id) => ({
      key: id,
      label: own(names.items, id)?.name ?? id,
      item: id,
    })),
  ];
}

/** One choice of the outfit of all characters. */
export type Outfit = { key: string; label: string; gear: OutfitGear | null };

const STARTING_OUTFIT: Outfit = {
  key: "start",
  label: "ubranie startowe",
  gear: null,
};

/**
 * The outfits to choose from: the starting clothes, each worn item alone and one full outfit for each
 * item of the torso, with the first item of every other place. An item is offered where a character has
 * layers for it, in the order of the data.
 */
export function outfitsOf({ layers, names }: ChoiceData): Outfit[] {
  const drawn = Object.values(layers).flatMap((each) =>
    Object.keys(each?.worn ?? {}),
  );
  const items = Object.entries(names.items).flatMap(([id, { name, fits }]) =>
    fits !== undefined && Object.hasOwn(WORN_PLACES, fits) && drawn.includes(id)
      ? [{ id, name, place: fits as WornPlace }]
      : [],
  );
  const firsts = new Map<WornPlace, string>();
  for (const { place, id } of items)
    if (!firsts.has(place)) firsts.set(place, id);
  // The ids are those of the items' table, which the gear holds.
  const gearOf = (worn: Iterable<[WornPlace, string]>) =>
    Object.fromEntries(worn) as OutfitGear;
  return [
    STARTING_OUTFIT,
    ...items.map(({ id, name, place }) => ({
      key: `item:${id}`,
      label: name,
      gear: gearOf([[place, id]]),
    })),
    ...items
      .filter(({ place }) => place === "torso")
      .map(({ id, name }) => ({
        key: `full:${id}`,
        label: `komplet: ${name}`,
        gear: gearOf(new Map([...firsts, ["torso", id]])),
      })),
  ];
}
