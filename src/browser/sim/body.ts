import { dishHaste } from "./cooking.js";
import { BALANCE } from "./data/balance.js";
import type { DishReturn } from "./data/items.js";
import type { MapDef } from "./data/map-defs.js";
import { clothingWarmthLeft } from "./enchanting.js";
import { natureEnergyMax } from "./fight-resources.js";
import { wrapLeft } from "./spells.js";
import {
  surroundingsHere,
  type Standing,
  type Surroundings,
} from "./surroundings.js";
import type {
  Body,
  DeathCause,
  MapRun,
  WarmMeal,
  WorkingDish,
} from "./types.js";
import { warmthAt } from "./world.js";
import {
  coolingTakenAway,
  dishMinute,
  dishSlows,
  insulatedCooling,
  mealMinute,
  nothingWorn,
  type Worn,
  wornMinute,
} from "./worn.js";

/** Decimal places the body's numbers keep, so a threshold falls where decimal arithmetic puts it. */
const SCALE = 1e6;

/**
 * The value at six decimal places. Every number of the data has at most five, so this gives the
 * JavaScript number nearest the decimal value the data's numbers make.
 */
function decimal(value: number): number {
  return Math.round(value * SCALE) / SCALE;
}

/** The body of a character entering a map run. */
export function startingBody(): Body {
  const { startTemperature, startSatiety, startHealth } = BALANCE.body;
  return {
    temperature: startTemperature,
    satiety: startSatiety,
    health: startHealth,
  };
}

/** The nature energy of a character entering a map run: the cap, a new run and a restart alike. */
export function startingNatureEnergy(): number {
  return natureEnergyMax();
}

/** What comes back of `what` in a game minute, `base` with no dish, hastened by a working `dish` that hastens it. */
function hastenedReturn(
  base: number,
  dish: WorkingDish | null,
  what: DishReturn,
): number {
  const haste = dish === null ? 0 : dishHaste(dish.item, what);
  return (base * (100 + haste)) / 100;
}

/**
 * The nature energy after the body's step of a game minute outside combat: it rises by the data's
 * regain, hastened by the percent of a working `dish` (D-377), where `satiety`, the satiety after that
 * minute's fall, is at the well-fed threshold or above, not above the cap; otherwise it stands.
 */
export function regainedNatureEnergy(
  energy: number,
  satiety: number,
  dish: WorkingDish | null = null,
): number {
  const rules = BALANCE.natureEnergy;
  if (satiety < rules.wellFedFrom) return energy;
  const regain = hastenedReturn(rules.regain, dish, "natureEnergy");
  return Math.min(natureEnergyMax(), decimal(energy + regain));
}

/**
 * The nature energy after paying `cost` for a spell; the payment is made only with at least that
 * much energy, so the energy stays at 0 or above.
 */
export function paidNatureEnergy(energy: number, cost: number): number {
  return decimal(energy - cost);
}

/**
 * The satiety after its fall of one game minute, on a map and at the camp alike; not below 0. The
 * fall is the data's by default, and a working dish gives the slowed one (`satietyFallOf`).
 */
export function satietyAfterMinute(
  satiety: number,
  fall: number = BALANCE.body.satietyLossPerMinute,
): number {
  return Math.max(0, decimal(satiety - fall));
}

/**
 * The fall of satiety in one game minute on a map run whose working dish is `dish`: the data's fall
 * less the percent the dish slows it by, for as long as it works (D-1023).
 */
export function satietyFallOf(dish: WorkingDish | null): number {
  const { satietyLossPerMinute } = BALANCE.body;
  const percent = dishSlows(dish, "satiety");
  return decimal((satietyLossPerMinute * (100 - percent)) / 100);
}

/**
 * The health that comes back in one game minute of a map run whose working dish is `dish`, where health
 * comes back at all. `added` is what bought ranks give: it comes beside the data's base, which alone a
 * dish hastens (D-387).
 */
export function healthRegainOf(
  dish: WorkingDish | null,
  added: number,
): number {
  return hastenedReturn(BALANCE.body.healthRegain, dish, "health") + added;
}

/**
 * How much of `healthRegainOf` the working `dish` gives: 0 for no dish and for one that hastens no
 * return of health.
 */
export function healthRegainOfDish(
  dish: WorkingDish | null,
  added: number,
): number {
  return decimal(healthRegainOf(dish, added) - healthRegainOf(null, added));
}

/**
 * The body, or one of those fed (D-1091), after eating a piece that gives `satiety`: satiety rises, not
 * above the starting one.
 */
export function eatenBody<T extends Pick<Body, "satiety">>(
  body: T,
  satiety: number,
): T {
  return {
    ...body,
    satiety: Math.min(
      BALANCE.body.startSatiety,
      decimal(body.satiety + satiety),
    ),
  };
}

/**
 * The body after a piece of the thing that heals `health` is used on it: health rises by that
 * healing, whatever took it, not above the starting health (D-145).
 */
export function tendedBody(body: Body, health: number): Body {
  return {
    ...body,
    health: Math.min(BALANCE.body.startHealth, decimal(body.health + health)),
  };
}

/** What the body reads of a place: a map before the entry, or the surroundings in a run going on. */
type Ambient = Pick<Surroundings, "ambientTemperature">;

/**
 * The degrees Celsius a body with nothing worn loses in `around` in a game minute outside combat,
 * at the body's decimal places: 0 in surroundings as warm as the data's bound of cooling or warmer
 * (D-58, D-387).
 */
export function coolingIn(around: Ambient): number {
  const rules = BALANCE.body;
  const below = Math.max(0, rules.coolsBelow - around.ambientTemperature);
  return decimal(
    rules.coolingPerDegreeBelow * below +
      rules.coolingPerSquaredDegreeBelow * below ** 2,
  );
}

/** What cost the character health in a game minute: chill, starvation, or both together. */
export type HealthLossCause = "cold" | "hunger" | "coldAndHunger";

/**
 * One game minute of the body: the warmth of what burns on the character's tile less the cooling of
 * the ambient temperature, of which worn clothing and armour and a warm meal take
 * `insulation` percent away, none by default, the rest kept at the body's decimal places (D-58),
 * the temperature capped at the starting one; satiety falls, not below 0; health falls for chilled
 * and for starving, read from the values just computed, or rises where neither, not above the
 * starting health. Health at 0 or less stands at 0 and gives the cause of death: cold where
 * chilled, otherwise hunger.
 * `lostHealth` says whether the character lost health to cold or hunger in this minute, that is,
 * was chilled or starving after the step; `healthLoss` gives the cause of that loss from the same
 * two readings, null where there was none. Where neither, the health regained is `healthRegain`,
 * the data's number by default (D-387), and the sum is kept at the body's decimal places. Satiety
 * falls by `satietyFall`, the data's fall by default (D-1023).
 */
export function bodyMinute(
  body: Body,
  warmth: number,
  around: Ambient,
  healthRegain: number = BALANCE.body.healthRegain,
  insulation: number = 0,
  satietyFall: number = BALANCE.body.satietyLossPerMinute,
): {
  body: Body;
  death: DeathCause | null;
  lostHealth: boolean;
  healthLoss: HealthLossCause | null;
} {
  const rules = BALANCE.body;
  const cooling = decimal(insulatedCooling(coolingIn(around), insulation));
  const temperature = Math.min(
    rules.startTemperature,
    decimal(body.temperature + warmth - cooling),
  );
  const satiety = satietyAfterMinute(body.satiety, satietyFall);
  const chilled = temperature < rules.chilledBelow;
  const starving = satiety < rules.starvingBelow;
  const lostHealth = chilled || starving;
  const healthLoss: HealthLossCause | null =
    chilled && starving
      ? "coldAndHunger"
      : chilled
        ? "cold"
        : starving
          ? "hunger"
          : null;

  let health = body.health;
  if (chilled) health = decimal(health - rules.healthLossChilled);
  if (starving) health = decimal(health - rules.healthLossStarving);
  if (!chilled && !starving)
    health = Math.min(rules.startHealth, decimal(health + healthRegain));

  if (health <= 0) {
    return {
      body: { temperature, satiety, health: 0 },
      death: chilled ? "cold" : "hunger",
      lostHealth,
      healthLoss,
    };
  }
  return {
    body: { temperature, satiety, health },
    death: null,
    lostHealth,
    healthLoss,
  };
}

/** What the note under the temperature of the body row says. */
export type TemperatureNote =
  | { kind: "chilled" }
  | { kind: "fire" }
  | { kind: "not-cooling" }
  /** Otulina lasts: its whole game minutes left after the game minute just ended (D-337). */
  | { kind: "wrap-minutes"; minutes: number }
  /** Otulina of „Druga skóra” lasts: the blows it bears before it breaks (D-337). */
  | { kind: "wrap-blows"; blows: number }
  /** Worn enchanted clothing warms: the minutes `clothingWarmthLeft` gives (D-337, D-58). */
  | { kind: "warm-clothing"; minutes: number }
  | { kind: "minutes"; minutes: number };

/** What the note under the satiety of the body row says. */
export type SatietyNote =
  { kind: "starving" } | { kind: "minutes"; minutes: number };

/** The notes of the two needs that the body row shows. */
export type NeedNotes = { temperature: TemperatureNote; satiety: SatietyNote };

/**
 * The game minutes `body` lasts on `map` with no warmth before the game minute in which it is first
 * chilled, counted as `bodyMinute` cools it: the minutes whose end leaves it at or above the
 * threshold of chill, so a body already below it, or at it, lasts 0. The body wears `worn`, nothing
 * by default (D-333), and each minute counted wears its clothing, so a piece that breaks on the way
 * slows the cooling no more (D-481); a warm `meal` slows it for the minutes it lasts (D-58), and a
 * working `dish` the same way (D-1023). Null where the surroundings do not cool the body below the
 * threshold at all (D-333).
 */
export function minutesUntilChilled(
  body: Body,
  around: Ambient,
  worn: Worn = nothingWorn(),
  meal: WarmMeal | null = null,
  dish: WorkingDish | null = null,
): number | null {
  let current = body;
  let clothed = worn;
  let warmed = meal;
  let working = dish;
  let minutes = 0;
  for (;;) {
    const next = bodyMinute(
      current,
      0,
      around,
      BALANCE.body.healthRegain,
      coolingTakenAway(clothed, warmed, working),
      satietyFallOf(working),
    ).body;
    if (next.temperature < BALANCE.body.chilledBelow) return minutes;
    // Stops where the body no longer cools, also on a value that is not a number, so it cannot loop.
    if (!(next.temperature < current.temperature)) return null;
    current = next;
    clothed = wornMinute(clothed);
    warmed = mealMinute(warmed);
    working = dishMinute(working);
    minutes += 1;
  }
}

/**
 * The game minutes the satiety of `body` lasts before the game minute in which the character first
 * starves, counted as `bodyMinute` lets satiety fall: the minutes whose end leaves it at or above
 * the threshold of hunger, so a body already starving lasts 0. Satiety falls whatever the
 * surroundings, and `around` serves only the step; a working `dish` slows the fall for the minutes
 * it works (D-1023).
 */
export function minutesUntilStarving(
  body: Body,
  around: Ambient,
  dish: WorkingDish | null = null,
): number {
  let current = body;
  let working = dish;
  let minutes = 0;
  for (;;) {
    const next = bodyMinute(
      current,
      0,
      around,
      BALANCE.body.healthRegain,
      0,
      satietyFallOf(working),
    ).body;
    // Written as `>=` so that a value that is not a number stops the count instead of looping.
    if (!(next.satiety >= BALANCE.body.starvingBelow)) return minutes;
    current = next;
    working = dishMinute(working);
    minutes += 1;
  }
}

/**
 * The notes under the temperature and the satiety of the body row for a run, `map` the data of its
 * map and null on a journey, whose tile gives the surroundings.
 * Temperature reads, in this order: chilled where the body is below the threshold of chill; by fire
 * where something burns on the character's tile (`warmthAt` above 0, as the body's step reads it);
 * not cooling where its surroundings do not cool the body below the threshold; Otulina where it
 * lasts, with its minutes or its blows as `wrapLeft` reads them (D-337, spec D4); warm clothing
 * where an enchanted piece worn still warms (D-337); otherwise the minutes it lasts in the clothing
 * and armour the character wears and with its warm meal. Satiety reads starving below the threshold
 * of hunger, otherwise the minutes it lasts. The minutes are whole, rounded down by the counting.
 */
export function needNotes(
  run: Standing &
    Pick<
      MapRun,
      | "minute"
      | "body"
      | "character"
      | "campfires"
      | "burningItems"
      | "furnace"
      | "wrap"
      | "warmMeal"
      | "dish"
    >,
  map: MapDef | null,
): NeedNotes {
  const rules = BALANCE.body;
  const around = surroundingsHere(run, map);
  let temperature: TemperatureNote;
  if (run.body.temperature < rules.chilledBelow) {
    temperature = { kind: "chilled" };
  } else if (warmthAt(run, run.character.at) > 0) {
    temperature = { kind: "fire" };
  } else {
    const minutes = minutesUntilChilled(
      run.body,
      around,
      run.character,
      run.warmMeal,
      run.dish,
    );
    const wrap = wrapLeft(run);
    const clothing = clothingWarmthLeft(run);
    if (minutes === null) temperature = { kind: "not-cooling" };
    else if (wrap?.kind === "minutes")
      temperature = { kind: "wrap-minutes", minutes: wrap.minutes };
    else if (wrap?.kind === "blows")
      temperature = { kind: "wrap-blows", blows: wrap.blows };
    else if (clothing !== null)
      temperature = { kind: "warm-clothing", minutes: clothing };
    else temperature = { kind: "minutes", minutes };
  }
  const satiety: SatietyNote =
    run.body.satiety < rules.starvingBelow
      ? { kind: "starving" }
      : {
          kind: "minutes",
          minutes: minutesUntilStarving(run.body, around, run.dish),
        };
  return { temperature, satiety };
}
