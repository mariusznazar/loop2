/**
 * The facts the screen Wiedza writes under the description of an item, of the campfire and of the
 * furnace (D-416, D-487): where each comes from and its base values, both computed from the game's data
 * and never from the text of a description. An item comes from the tiles of maps by „Zbierz” where it is
 * a resource, by „Odłup” and „Rozłup” where it is one taken by extraction alone, from „Wytwórz” with the
 * pieces of its recipe where it has one, from „Ugotuj” on a burning campfire with the pieces of its dish
 * where it is a dish (D-1023), from a beaten attack of each creature whose loot holds it, and from
 * „Opraw” of each carcass whose dressing gives it;
 * a recipe that names the furnace says that the thing is made at a burning one (D-994). The campfire
 * comes from „Wytwórz — ognisko” with its price; the furnace stands on its map and is made of nothing,
 * so it has base values alone. The names of actions, items and creatures in these lines come from the
 * data whether or not the player has discovered them (D-487). The base values are the numbers the data
 * hold for the thing that the player feels in the game, before any practice and skill. Pure; nothing
 * runs when the module is imported.
 */
import { ACTIONS } from "../sim/data/actions.js";
import { CAMPFIRE, type CampfireDef } from "../sim/data/campfire.js";
import { CREATURES, type CreatureDef } from "../sim/data/creatures.js";
import { FURNACE } from "../sim/data/furnace.js";
import { ITEMS, type ItemDef, type ItemId } from "../sim/data/items.js";
import { RESOURCES } from "../sim/data/resources.js";
import { actionPrice } from "../sim/action-price.js";
import {
  dishHaste,
  dishMinutes,
  dishSlowing,
  dishStrengthening,
} from "../sim/cooking.js";
import { countedName, itemForms } from "./counted-name.js";
import { targetName } from "../sim/element-words.js";
import { priceText } from "./item-target-pick.js";

/** The words that open the line of the base values, which say that no practice or skill is in them. */
export const BASE_VALUES_LEAD = "Bazowo, bez wprawy i umiejętności: ";

/** The sentence under the facts of an action and of a creature whose facts hold a number (D-416). */
export const BASE_NUMBERS_SENTENCE =
  "Liczby bazowe, bez wprawy i umiejętności.";

/** The words that open each line of where a thing comes from. */
const ORIGIN_LEAD = "Skąd: ";

/**
 * The space that joins a number to its unit or its noun, so that a narrow column never breaks the
 * two apart: „+25 %”, „5 min”, „6 obrażeń” stay one piece, as each step of the line of steps does.
 */
const NUMBER_SPACE = "\u00a0";

/** A number as the game writes it, with a decimal comma: 0.15 as „0,15”. */
function plain(value: number): string {
  return String(Number(value.toFixed(6))).replace(".", ",");
}

/** A number and its unit, joined so that they do not break apart: „5 min”, „+25 %”, „0,5 °C”. */
function withUnit(number: string | number, unit: string): string {
  return `${number}${NUMBER_SPACE}${unit}`;
}

/** A count with its noun in the form the count takes, joined: „1 cios”, „3 ciosy”, „8 ciosów”. */
function counted(
  count: number,
  forms: { one: string; few: string; many: string },
): string {
  return withUnit(count, countedName(count, forms));
}

const BLOWS = { one: "cios", few: "ciosy", many: "ciosów" };
const DAMAGE = { one: "obrażenie", few: "obrażenia", many: "obrażeń" };
const USES = { one: "użycie", few: "użycia", many: "użyć" };
const PLACES = { one: "miejsce", few: "miejsca", many: "miejsc" };

/**
 * Where an item comes from, one line for each way the data give, in this order: gathered or
 * extracted as a resource, made by its recipe, cooked, left by the creatures whose loot holds it,
 * dressed from the carcasses. Empty for an item the data give no way to. Pure.
 */
export function itemOrigins(id: ItemId): string[] {
  const lines: string[] = [];
  if (Object.hasOwn(RESOURCES, id)) {
    // A material taken by extraction alone is no target of „Zbierz” (D-953).
    const verbs =
      ITEMS[id].extraction === undefined
        ? ACTIONS.gather.label
        : `${ACTIONS.chip.label} i ${ACTIONS.split.label}`;
    lines.push(`${ORIGIN_LEAD}${verbs} z kafelków mapy`);
  }
  const price = priceText(actionPrice("craft", {}, id));
  const { recipe, dish }: ItemDef = ITEMS[id];
  if (recipe !== undefined && price !== null) {
    const place = recipe.workplace === "furnace" ? " przy płonącym piecu" : "";
    lines.push(`${ORIGIN_LEAD}${ACTIONS.craft.label} (${price})${place}`);
  }
  // A dish is cooked of its pieces on a burning campfire of the tile (D-1023, D-1024).
  const cooked = priceText(actionPrice("cookDish", {}, id));
  if (dish !== undefined && cooked !== null)
    lines.push(
      `${ORIGIN_LEAD}${ACTIONS.cookDish.label} (${cooked}) przy płonącym ognisku`,
    );
  const creatures = (Object.values(CREATURES) as CreatureDef[]).filter(
    (creature) => creature.loot.some((entry) => entry.item === id),
  );
  if (creatures.length > 0)
    lines.push(
      `${ORIGIN_LEAD}łup po pokonanym ataku — ${creatures.map((creature) => creature.name).join(", ")}`,
    );
  // Each carcass gets a line of its own, since each is dressed on its own (D-487).
  for (const carcass of Object.keys(ITEMS) as ItemId[]) {
    const { dressing }: ItemDef = ITEMS[carcass];
    if (dressing?.item !== id) continue;
    const dressed = priceText(actionPrice("dress", {}, carcass));
    lines.push(`${ORIGIN_LEAD}${ACTIONS.dress.label} (${dressed})`);
  }
  return lines;
}

/** Where the campfire comes from: „Wytwórz — ognisko” with the pieces it uses up. Pure. */
export function campfireOrigins(): string[] {
  const price = priceText(actionPrice("craftCampfire", {}));
  const action = ACTIONS.craftCampfire.label;
  return [`${ORIGIN_LEAD}${price === null ? action : `${action} (${price})`}`];
}

/**
 * The parts of the base values of what the item gives as food, fuel, a thing to light and a
 * healing, and of the room it takes and gives.
 */
function useParts(row: ItemDef): string[] {
  const parts: string[] = [];
  if (row.food !== undefined)
    parts.push(
      `+${withUnit(plain(row.food.satiety), "%")} sytości`,
      `jedzenie ${withUnit(row.food.minutes, "min")}`,
    );
  if (row.fuel !== undefined)
    parts.push(`w ognisku +${withUnit(row.fuel.burnMinutes, "min")} palenia`);
  if (row.lightable !== undefined)
    parts.push(
      `po zapaleniu pali się ${withUnit(row.lightable.burnMinutes, "min")}`,
      `grzeje ${withUnit(plain(row.lightable.warmth), "°C")} na minutę`,
    );
  if (row.healing !== undefined)
    parts.push(`+${withUnit(plain(row.healing.health), "zdrowia")}`);
  if (row.places !== undefined)
    parts.push(`zajmuje ${counted(row.places, PLACES)}`);
  if (row.carries !== undefined)
    parts.push(`+${counted(row.carries.pieces, PLACES)} w plecaku`);
  return parts;
}

/**
 * The parts of the base values of a dish: how long it works and what it does, each a number its row holds:
 * the one need it slows, by how much, the return of nature energy it hastens, or the damage it adds to
 * the one action it strengthens (D-1023). An item that is no dish has none.
 */
function dishParts(id: ItemId): string[] {
  const minutes = dishMinutes(id);
  if (minutes === null) return [];
  const slowing = dishSlowing(id);
  if (slowing !== null) {
    const slowed =
      slowing.need === "satiety" ? "spadek sytości" : "stygnięcie ciała";
    return [
      `działa ${withUnit(minutes, "min")}`,
      `zwalnia ${slowed} o ${withUnit(slowing.percent, "%")}`,
    ];
  }
  const strengthening = dishStrengthening(id);
  if (strengthening !== null) {
    const { action, damage } = strengthening;
    return [
      `działa ${withUnit(minutes, "min")}`,
      `„${ACTIONS[action].label}” zadaje ${counted(damage, DAMAGE)} więcej`,
    ];
  }
  const hastens = dishHaste(id);
  return hastens > 0
    ? [
        `działa ${withUnit(minutes, "min")}`,
        `przyspiesza powrót energii natury o ${withUnit(hastens, "%")}`,
      ]
    : [];
}

/** The parts of the base values of the item as a weapon, clothing, a shield, armour or a tool, and what its wear gets back. */
function gearParts(row: ItemDef): string[] {
  const parts: string[] = [];
  if (row.weapon !== undefined)
    parts.push(
      `${counted(row.weapon.damage, DAMAGE)} na cios`,
      `wytrzymuje ${counted(row.weapon.blows, BLOWS)}`,
    );
  const lessCooling = (percent: number) => `−${withUnit(percent, "%")} chłodu`;
  if (row.clothing !== undefined)
    parts.push(
      lessCooling(row.clothing.insulation),
      `wytrzymuje ${withUnit(row.clothing.minutes, "min")} noszenia`,
    );
  // A shield and armour both take damage off a blow and wear by blows; armour also slows the cooling.
  const guard = row.shield ?? row.armour;
  if (guard !== undefined)
    parts.push(
      `zdejmuje ${counted(guard.reduction, DAMAGE)} z ciosu`,
      ...(row.armour === undefined ? [] : [lessCooling(row.armour.insulation)]),
      `wytrzymuje ${counted(guard.blows, BLOWS)}`,
    );
  if (row.tool !== undefined) {
    // A tool that shortens nothing gives no minutes and no served action: a zero is no number the player
    // feels in the game (D-416), and so is a missing one, which the data may leave out.
    const shortening = row.tool.shortening ?? 0;
    if (shortening > 0) {
      const { verb, target } = row.serves ?? {};
      const served =
        typeof verb !== "string" || target === undefined
          ? ""
          : `${ACTIONS[verb].label} — ${targetName(ITEMS[target].name)} `;
      parts.push(`${served}o ${withUnit(shortening, "min")} szybciej`);
    }
    parts.push(`wytrzymuje ${counted(row.tool.uses, USES)}`);
  }
  if (row.repair !== undefined)
    parts.push(
      `${ACTIONS.repair.label} oddaje ${counted(row.repair.blows, BLOWS)}`,
    );
  if (row.sharpen !== undefined)
    parts.push(
      `${ACTIONS.sharpen.label} oddaje ${counted(row.sharpen.wear, USES)}`,
    );
  if (row.patch !== undefined)
    parts.push(
      `${ACTIONS.patch.label} oddaje ${withUnit(row.patch.minutes, "min")}`,
    );
  return parts;
}

/**
 * The base values of an item, as the line that says they are base: what it gives in its uses, as gear,
 * and the minutes of its making, each a number its row holds; null for an item whose row holds none.
 * Pure.
 */
export function itemBaseValues(id: ItemId): string | null {
  const row: ItemDef = ITEMS[id];
  const parts = [...useParts(row), ...dishParts(id), ...gearParts(row)];
  if (row.recipe !== undefined)
    parts.push(`wytwarzanie ${withUnit(row.recipe.minutes, "min")}`);
  return parts.length === 0 ? null : `${BASE_VALUES_LEAD}${parts.join(" · ")}`;
}

/**
 * The base values of a fire of the map, the campfire or the furnace: the minutes it burns once lit, how
 * much it warms the character on its tile and the pieces its lighting uses up, each a number its row
 * holds.
 */
function fireParts(
  fire: Pick<CampfireDef, "burnMinutes" | "warmth" | "light">,
): string[] {
  const { item, count } = fire.light;
  return [
    `pali się ${withUnit(fire.burnMinutes, "min")}`,
    `grzeje ${withUnit(plain(fire.warmth), "°C")} na minutę na swoim kafelku`,
    `zapalenie zużywa ${counted(count, itemForms(ITEMS[item]))}`,
  ];
}

/**
 * The base values of the campfire: those of its burning and the minutes of its making, which the row of
 * „Wytwórz — ognisko” holds, as an item with a recipe shows its own. Pure.
 */
export function campfireBaseValues(): string {
  const parts = [
    ...fireParts(CAMPFIRE),
    `wytwarzanie ${withUnit(ACTIONS.craftCampfire.minutes, "min")}`,
  ];
  return `${BASE_VALUES_LEAD}${parts.join(" · ")}`;
}

/** The base values of the furnace: those of its burning, since no one makes it. Pure. */
export function furnaceBaseValues(): string {
  return `${BASE_VALUES_LEAD}${fireParts(FURNACE).join(" · ")}`;
}
