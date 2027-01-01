import {
  coolingIn,
  healthRegainOf,
  healthRegainOfDish,
  needNotes,
  type SatietyNote,
  type TemperatureNote,
} from "../sim/body.js";
import { byDishEffect, dishEffect } from "../sim/cooking.js";
import { ACTIONS, type ActionDef } from "../sim/data/actions.js";
import { BALANCE } from "../sim/data/balance.js";
import { CAMPFIRE } from "../sim/data/campfire.js";
import { ENCHANTMENTS } from "../sim/data/enchanting.js";
import { FURNACE } from "../sim/data/furnace.js";
import {
  type DishEffect,
  type DishReturn,
  ITEMS,
  type ItemId,
} from "../sim/data/items.js";
import type { MapDef } from "../sim/data/map-defs.js";
import { BRANCHES } from "../sim/data/skills.js";
import { tenths } from "../sim/element-words.js";
import {
  characterFightPool,
  fightCost,
  natureEnergyMax,
} from "../sim/fight-resources.js";
import { sameHex } from "../sim/hex.js";
import { clothingWarmthLeft } from "../sim/enchanting.js";
import { skillBonus } from "../sim/skills.js";
import { wrapLeft } from "../sim/spells.js";
import {
  surroundingsHere,
  type Standing,
  type Surroundings,
} from "../sim/surroundings.js";
import type {
  Action,
  Body,
  MapRun,
  RunCharacter,
  ShownRun,
  WarmMeal,
  WorkingDish,
} from "../sim/types.js";
import { warmthAt } from "../sim/world.js";
import { dishWords } from "./camp-lines.js";
import { damageCount } from "./gear-lines.js";
import type { CharacterStrength } from "./fight-strength.js";
import {
  coolingTakenAway,
  insulatedCooling,
  nothingWorn,
  type Worn,
} from "../sim/worn.js";

/**
 * A number cut down to a whole number, the way the body row writes health and nature energy: 71.1
 * as „71”. The paragraph of an encounter writes the mage's health after „Ucisk” with it too, so the
 * player reads one health in both places.
 */
export function whole(value: number): string {
  return `${Math.floor(value)}`;
}

/** A number written with the minus sign „−” (U+2212) in place of the hyphen of a negative one. */
export function withMinusSign(number: string | number): string {
  return String(number).replace("-", "\u2212");
}

/** The values of the body row a cell stands for. */
export type BodyCellId =
  "temperature" | "satiety" | "health" | "stamina" | "natureEnergy";

/** The name each cell of the body row carries at the left of its number; the creature's row takes two. */
export const CELL_NAMES: Record<BodyCellId, string> = {
  temperature: "Temperatura",
  satiety: "Sytość",
  health: "Zdrowie",
  stamina: "Wytrzymałość",
  natureEnergy: "Energia natury",
};

/**
 * The number of each cell as it is written: temperature cut down to tenths in degrees Celsius,
 * satiety in percent, health, stamina and nature energy cut down to whole numbers (D-57, D-178).
 */
function bodyNumbers(
  body: Body,
  { health, stamina }: CharacterStrength,
  natureEnergy: number,
): Record<BodyCellId, string> {
  return {
    temperature: `${tenths(body.temperature)} °C`,
    satiety: `${Math.floor(body.satiety)} %`,
    health: whole(health),
    stamina: whole(stamina ?? 0),
    // A state above the cap of the data reads as full (D-386).
    natureEnergy: whole(Math.min(natureEnergy, natureEnergyMax())),
  };
}

/** The note under a value of the body row and whether it stands in `danger` (D-337). */
export type BodyNote = { text: string; danger: boolean };

/**
 * The words of the note under temperature: „marznie” in `danger`, otherwise „przy ogniu”, „nie
 * stygnie”, „otulina {n} min”, „otulina, {n} ciosów”, „ciepłe ubranie {n} min” or „bez ognia {n}
 * min” in `text-secondary` (D-337). Pure.
 */
export function temperatureNoteText(note: TemperatureNote): BodyNote {
  switch (note.kind) {
    case "chilled":
      return { text: "marznie", danger: true };
    case "fire":
      return { text: "przy ogniu", danger: false };
    case "not-cooling":
      return { text: "nie stygnie", danger: false };
    case "wrap-minutes":
      return { text: `otulina ${note.minutes} min`, danger: false };
    case "wrap-blows":
      return { text: `otulina, ${note.blows} ciosów`, danger: false };
    case "warm-clothing":
      return { text: `ciepłe ubranie ${note.minutes} min`, danger: false };
    case "minutes":
      return { text: `bez ognia ${note.minutes} min`, danger: false };
  }
}

/**
 * The words of the note under satiety: „głoduje” in `danger`, otherwise „bez jedzenia {n} min” in
 * `text-secondary` (D-337). Pure.
 */
export function satietyNoteText(note: SatietyNote): BodyNote {
  return note.kind === "starving"
    ? { text: "głoduje", danger: true }
    : { text: `bez jedzenia ${note.minutes} min`, danger: false };
}

/**
 * The numbers of the look of the temperature scale and of the health alarm, in degrees and in health
 * (D-337): the scale's left end at 30 °C and its right end at 41, the start of the zone of overheating
 * at 39 °C, which the game does not know, and the health below which the number stands in red, which
 * the game does not know either. The border of the zones of chill and safety is the game's threshold of
 * chill, so the marker stands in the zone of chill exactly when the temperature is in alarm.
 */
const SCALE_FROM = 30;
const SCALE_TO = 41;
const OVERHEATING_FROM = 39;
const HEALTH_ALARM_BELOW = 35;

/** The three zones of the temperature scale, from the cold end to the hot one. */
export type TemperatureZone = "chill" | "safe" | "overheating";

/** What a cell draws under its name and number: a bar, or for temperature the scale with its marker. */
export type BodyMeter =
  | { kind: "bar"; share: number }
  | { kind: "scale"; share: number; zone: TemperatureZone };

/** What acts on the character, as the frame of the temperature cell says it (D-509). */
export type TemperatureFrame = "warming" | "cooling" | "plain";

/** A cell of the body row as it is drawn: name and number apart, meter, alarm, note, frame and dish line. */
export type BodyRowCell = {
  id: BodyCellId;
  name: string;
  number: string;
  alarm: boolean;
  meter: BodyMeter;
  note: BodyNote | null;
  frame: TemperatureFrame | null;
  /** The line under the note while a dish works on this value, such as „zupa 140 min” (D-1027). */
  dish: string | null;
};

/**
 * The value of the body row a dish of `effect` stands under (D-1027). More than one kind of effect may
 * stand under one value.
 */
function standsUnder(effect: DishEffect): BodyCellId {
  return byDishEffect<BodyCellId>(effect, {
    slows: ({ need }) => (need === "satiety" ? "satiety" : "temperature"),
    hastens: ({ what }) => what,
    strengthens: () => "health",
  });
}

/** The effect of the working dish that stands under `id`; null where no dish works on that value. */
function effectUnder(
  dish: WorkingDish | null,
  id: BodyCellId,
): DishEffect | null {
  const effect = dish === null ? null : dishEffect(dish.item);
  return effect !== null && standsUnder(effect) === id ? effect : null;
}

/**
 * The line under the note of a value while a working dish acts on it, such as „zupa {n} min”: under
 * the need the dish slows, under the value whose return it hastens, and under health for a dish that
 * strengthens an action, with {n} the minutes the dish has left (D-1027). Null where no dish works on
 * this value. Pure.
 */
function dishLine(dish: WorkingDish | null, id: BodyCellId): string | null {
  return dish !== null && effectUnder(dish, id) !== null
    ? dishWords(dish)
    : null;
}

/** One zone of the temperature scale: its degrees and its share of the scale's width, in percent. */
export type ScaleZone = {
  zone: TemperatureZone;
  from: number;
  to: number;
  share: number;
};

/** `value` as a percent of the way from `from` to `to`, held between 0 and 100. */
function percent(value: number, from: number, to: number): number {
  return Math.min(100, Math.max(0, ((value - from) * 100) / (to - from)));
}

/**
 * The three zones of the temperature scale, drawn from 30 to the threshold of chill, from there to
 * 39 and from 39 to 41 °C, each with its share of the scale's width: 5 : 4 : 2 of its 11 degrees
 * with the game's threshold of 35 (D-337). Pure.
 */
export function temperatureZones(): ScaleZone[] {
  const chilledBelow = BALANCE.body.chilledBelow;
  const zones: [TemperatureZone, number, number][] = [
    ["chill", SCALE_FROM, chilledBelow],
    ["safe", chilledBelow, OVERHEATING_FROM],
    ["overheating", OVERHEATING_FROM, SCALE_TO],
  ];
  return zones.map(([zone, from, to]) => ({
    zone,
    from,
    to,
    share: percent(to - from, 0, SCALE_TO - SCALE_FROM),
  }));
}

/** The zone of the scale a temperature stands in: chill below the threshold of chill, overheating from 39 °C. */
function zoneOf(temperature: number): TemperatureZone {
  if (temperature < BALANCE.body.chilledBelow) return "chill";
  return temperature < OVERHEATING_FROM ? "safe" : "overheating";
}

/**
 * What acts on the character, for the frame of the temperature cell (D-509): warming while
 * something burns on the character's tile, Otulina lasts or worn enchanted clothing warms, whatever
 * the temperature, otherwise
 * cooling where the surroundings cool a body, and plain where they do not. The frame speaks of
 * them, so it reads the cooling of a body with nothing worn, though the step of a run cools by
 * what the clothing worn leaves of it (D-58). Pure.
 */
function temperatureFrame(run: ShownRun, map: MapDef | null): TemperatureFrame {
  if (
    warmthAt(run, run.character.at) > 0 ||
    wrapLeft(run) !== null ||
    clothingWarmthLeft(run) !== null
  )
    return "warming";
  return coolingIn(surroundingsHere(run, map)) > 0 ? "cooling" : "plain";
}

/**
 * The cells of the body row as they are drawn for a run, `map` the data of its map and null on a
 * journey (D-337, D-178): for each of the values its name and its number apart, the number as `bodyNumbers` writes it, the meter under
 * them, whether the value is below its threshold, the note and, for temperature, the frame. Nature
 * energy has a cell only where the run's character has it, as the archetype says (`hasNatureEnergy`).
 * The
 * meter of satiety is a bar from 0 to the starting satiety, that of health from 0 to the starting
 * health and that of nature energy from 0 to its cap, all from the game's data, and that of
 * temperature the scale from 30 to 41 °C with the marker's place, at the left end below 30, and the
 * zone it stands in. The alarm is temperature below the threshold of chill and satiety below that of
 * hunger, from the data, and health below 35, a number of the look alone; stamina and nature energy
 * have none. In a fight `fight` gives what the turn shown leaves: the health, the nature energy of a
 * character that fights with it, and the stamina of one that fights with that, whose cell stands after
 * health with a bar full at the maximum (D-1264). The cells hold from game minute zero and for the stopped minute after the end, whatever the
 * Understanding holds (D-125). Pure.
 */
export function bodyRowCells(
  run: ShownRun,
  map: MapDef | null,
  fight: CharacterStrength | null = null,
): BodyRowCell[] {
  const rules = BALANCE.body;
  const { body } = run;
  const side = fight ?? {
    health: body.health,
    stamina: null,
    natureEnergy: null,
  };
  const natureEnergy = side.natureEnergy ?? run.natureEnergy;
  const number = bodyNumbers(body, side, natureEnergy);
  const notes = needNotes(run, map);
  const bar = (value: number, cap: number): BodyMeter => ({
    kind: "bar",
    share: percent(value, 0, cap),
  });
  const cell = (
    id: BodyCellId,
    alarm: boolean,
    meter: BodyMeter,
    note: BodyNote | null,
    frame: TemperatureFrame | null,
  ): BodyRowCell => ({
    id,
    name: CELL_NAMES[id],
    number: number[id],
    alarm,
    meter,
    note,
    frame,
    dish: dishLine(run.dish, id),
  });
  const cells = [
    cell(
      "temperature",
      body.temperature < rules.chilledBelow,
      {
        kind: "scale",
        share: percent(body.temperature, SCALE_FROM, SCALE_TO),
        zone: zoneOf(body.temperature),
      },
      temperatureNoteText(notes.temperature),
      temperatureFrame(run, map),
    ),
    cell(
      "satiety",
      body.satiety < rules.starvingBelow,
      bar(body.satiety, rules.startSatiety),
      satietyNoteText(notes.satiety),
      null,
    ),
    cell(
      "health",
      side.health < HEALTH_ALARM_BELOW,
      bar(side.health, rules.startHealth),
      null,
      null,
    ),
  ];
  if (side.stamina !== null) {
    const { max } = characterFightPool(false, 0);
    cells.push(cell("stamina", false, bar(side.stamina, max), null, null));
  }
  if (!run.hasNatureEnergy) return cells;
  return [
    ...cells,
    cell(
      "natureEnergy",
      false,
      bar(natureEnergy, natureEnergyMax()),
      null,
      null,
    ),
  ];
}

/** A number of the game's data written as the player reads it: at most six decimals, a comma, no trailing zeros. */
function plain(value: number): string {
  return String(Number(value.toFixed(6))).replace(".", ",");
}

/**
 * A number of degrees a minute as the explanation of temperature writes it (D-1096): its fraction keeps
 * at most two significant digits, so 0.02604 reads „0,026” and 0.01992 reads „0,02”; a whole number,
 * and a fraction of one or two significant digits, stay as they are. The rules of the game stay exact.
 */
function perMinute(value: number): string {
  const whole = Math.trunc(value);
  const fraction = Number((value - whole).toPrecision(2));
  return plain(whole + fraction);
}

/**
 * Whether a slot of the gear holds a piece that slows the cooling, clothing or armour (D-58); a shield
 * and a weapon are none.
 */
function wearsInsulation(worn: Worn): boolean {
  return Object.values(worn.gearPieces).some((piece) => {
    if (piece === null) return false;
    const row = ITEMS[piece.kind];
    return row.clothing !== undefined || row.armour !== undefined;
  });
}

/**
 * What of a run the explanations read: for temperature what warms the character, and for satiety
 * whether the run is a journey.
 */
export type WarmedRun = Standing &
  Pick<
    MapRun,
    "minute" | "character" | "wrap" | "warmMeal" | "furnace" | "dish"
  >;

/**
 * The sentence of the worn enchanted clothing that warms in `run`, led by its space; empty where
 * none warms and under Otulina, to whose warmth it is not added (D-450).
 */
function clothingSentence(run: WarmedRun | undefined): string {
  if (run === undefined || wrapLeft(run) !== null) return "";
  const minutes = clothingWarmthLeft(run);
  return minutes === null
    ? ""
    : ` Ciepłe ubranie ogrzewa ciało o ${perMinute(ENCHANTMENTS.warmth.degreesPerMinute)} °C na minutę, jeszcze przez ${minutes} min.`;
}

/** The name of a working dish with its first letter capitalised, as a sentence starts with it. */
function upperFirst(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/**
 * The name of a working dish as a sentence starts with it, with the verb „działać” of its gender,
 * plural for the mushrooms (D-1027).
 */
function worksWords(item: ItemId): string {
  const { name, gender } = ITEMS[item];
  return `${upperFirst(name)} ${gender === "plural" ? "działają" : "działa"}`;
}

/**
 * What the sentence of a dish that hastens a return says of it. Nature energy is hastened by the percent.
 * The return of health is explained with the rate of the character, ranks included, so the sentence of
 * the dish names what the rules of the game say it adds to that rate a minute (D-1027).
 */
const HASTENS_WORDS: Record<
  DishReturn,
  (dish: WorkingDish, still: string, percent: number, ranks: number) => string
> = {
  natureEnergy: ({ item }, still, percent) => {
    const hasten =
      ITEMS[item].gender === "plural" ? "przyspieszają" : "przyspiesza";
    return ` ${worksWords(item)} ${still} i ${hasten} ten powrót o ${percent} %.`;
  },
  health: (dish, still, _percent, ranks) => {
    const adds = ITEMS[dish.item].gender === "plural" ? "dodają" : "dodaje";
    const added = healthRegainOfDish(dish, ranks);
    return ` ${worksWords(dish.item)} ${still} i ${adds} do tego powrotu ${plain(added)} na minutę.`;
  },
};

/**
 * The sentence of the working dish under the explanation of `id`, led by its space; empty where no
 * dish works on that value (D-450, D-1027). The one of a dish that strengthens an action names that
 * action alone, since the dish strengthens no other blow. The brew adds no sentence where the clothing
 * `worn` and the warm `meal` take away the cap of D-58 with it or without it, so that it slows nothing;
 * it stands before the sentence of the warm meal. `ranks` is what bought ranks add to the return of
 * health.
 */
function dishSentence(
  id: BodyCellId,
  dish: WorkingDish | null,
  worn: Worn,
  meal: WarmMeal | null,
  ranks: number,
): string {
  const effect = effectUnder(dish, id);
  if (dish === null || effect === null) return "";
  const { name } = ITEMS[dish.item];
  const still = `jeszcze przez ${dish.minutesLeft} min`;
  return byDishEffect<string>(effect, {
    slows: ({ need, percent }) => {
      if (need === "satiety")
        return ` ${upperFirst(name)} działa ${still} i spowalnia ten spadek o ${percent} %.`;
      if (
        coolingTakenAway(worn, meal, dish) ===
        coolingTakenAway(worn, meal, null)
      )
        return "";
      return ` ${upperFirst(name)} działa ${still}: ciało stygnie o ${percent} % wolniej.`;
    },
    hastens: ({ what, percent }) =>
      HASTENS_WORDS[what](dish, still, percent, ranks),
    strengthens: ({ action, damage }) =>
      ` ${worksWords(dish.item)} ${still}: „${ACTIONS[action].label}” zadaje ${damageCount(damage)} więcej.`,
  });
}

/**
 * The sentence of the warm `meal`, led by its space; empty where none lasts and where the clothing
 * `worn` alone reaches the cap of D-58, so that the meal slows nothing (D-450). A working dish does
 * not count here: with it judged too, the meal and the brew could each silence the other.
 */
function mealSentence(worn: Worn, meal: WarmMeal | null): string {
  if (
    meal === null ||
    coolingTakenAway(worn, meal) === coolingTakenAway(worn, null)
  )
    return "";
  return ` Po ciepłym posiłku ciało jeszcze przez ${meal.minutesLeft} min stygnie o ${BRANCHES.warmMeal.effect.percent} % wolniej.`;
}

/**
 * The furnace's part of the sentence of what warms, beside the campfire's; empty where the
 * character of `run` does not stand on the tile of a furnace.
 */
function furnaceWords(run: WarmedRun | undefined): string {
  const furnace = run?.furnace;
  return furnace && sameHex(furnace.at, run.character.at)
    ? `, ${FURNACE.name} o ${perMinute(FURNACE.warmth)} °C na minutę`
    : "";
}

/**
 * The actions whose row of the data names a cost in a fight and take some of the resource, those of
 * one cost together, the dearest first. A spell and a making have their prices elsewhere.
 */
function fightPrices(hasNatureEnergy: boolean): string {
  const kinds = Object.keys(ACTIONS) as Action["kind"][];
  const names = new Map<number, string[]>();
  for (const kind of kinds) {
    if ((ACTIONS[kind] as ActionDef).fightCost === undefined) continue;
    const cost = fightCost({ kind } as Action, hasNatureEnergy, {});
    if (cost === 0) continue;
    names.set(cost, [...(names.get(cost) ?? []), `„${ACTIONS[kind].label}”`]);
  }
  return [...names]
    .sort(([one], [other]) => other - one)
    .map(([cost, labels]) => `${labels.join(" i ")} po ${plain(cost)}`)
    .join(", ");
}

/**
 * What a fight takes of stamina and gives back, with the numbers of the data (D-1264): the actions that
 * cost some, those of one cost together, the return of a round and the maximum.
 */
function staminaExplanation(): string {
  const { max, regain } = characterFightPool(false, 0);
  return `W walce czynności zabierają wytrzymałość: ${fightPrices(false)}, pozostałe nic. Na koniec rundy wraca ${plain(regain)}, najwyżej do ${plain(max)}. Czynności, na którą nie starcza, postać nie wykonuje.`;
}

/**
 * What takes nature energy, in a fight too, what comes back there and what happens without it, then
 * the return outside a fight, with the numbers of the data (D-450, D-1260).
 */
function natureEnergyExplanation(): string {
  const { regain: back, wellFedFrom } = BALANCE.natureEnergy;
  const { regain } = characterFightPool(true, 0);
  const inFight =
    regain === 0
      ? "W walce energia nie wraca"
      : `W walce na koniec rundy wraca ${plain(regain)}`;
  return `Czary kosztują energię natury, a w walce także czynności: ${fightPrices(true)}, pozostałe czynności nic. ${inFight}, a czaru ani czynności, na które jej nie starcza, postać nie wykonuje. Pusta energia nie odbiera zdrowia. Poza walką energia wraca o ${plain(back)} na minutę, ale tylko przy sytości od ${plain(wellFedFrom)} %, najwyżej do ${plain(natureEnergyMax())}.`;
}

/**
 * The words of the explanation a click on a cell opens (D-450): the threshold of the value, what
 * happens to the character below it and how fast the value changes, with the numbers of the game's
 * data and, for temperature, of the surroundings `around` and of the clothing and armour
 * `character` wears, none by default: the fall of temperature it names is that of a character in
 * what it wears (D-58), and where that holds clothing or armour the words say so. Where they cool
 * the body the fall counts the warm meal of `run`, where it is given, and the words then tell the
 * warmth of its enchanted clothing and the meal, and, on the tile of a furnace, the furnace's
 * warmth beside the campfire's. For health, what lowers it and how fast, outside combat and in it,
 * and how fast it comes back: the data's regain with the ranks bought in the `skills` of
 * `character`, none where it is given no skills (D-387). The skills count as given, so the caller
 * leaves out those suppressed where the character stands (D-120). Pure.
 */
export function bodyExplanation(
  id: BodyCellId,
  around: Surroundings,
  character: Worn & Partial<Pick<RunCharacter, "skills">> = nothingWorn(),
  run?: WarmedRun,
): string {
  const rules = BALANCE.body;
  const meal = run?.warmMeal ?? null;
  const dish = run?.dish ?? null;
  const ranks = skillBonus(character.skills ?? {}, "healthRegain");
  const working = dishSentence(id, dish, character, meal, ranks);
  switch (id) {
    case "temperature": {
      const cooling = insulatedCooling(
        coolingIn(around),
        coolingTakenAway(character, meal, dish),
      );
      const clothed = wearsInsulation(character)
        ? " w tym, co postać ma na sobie"
        : "";
      const below = `Poniżej ${plain(rules.chilledBelow)} °C postać marznie — traci ${plain(rules.healthLossChilled)} zdrowia na minutę, a passa się zeruje.`;
      const ambient = `Otoczenie ${withMinusSign(plain(around.ambientTemperature))} °C`;
      return cooling > 0
        ? `${below} ${ambient}: temperatura spada tu o ${perMinute(cooling)} °C na minutę${clothed}, a ognisko podnosi ją o ${perMinute(CAMPFIRE.warmth)} °C na minutę${furnaceWords(run)}, najwyżej do ${plain(rules.startTemperature)} °C.${clothingSentence(run)}${working}${mealSentence(character, meal)}`
        : `${below} ${ambient}: ciało tu nie stygnie.`;
    }
    case "satiety": {
      const alike =
        run !== undefined && "world" in run
          ? "w każdej krainie"
          : "na każdej mapie";
      return `Poniżej ${plain(rules.starvingBelow)} % postać głoduje — traci ${plain(rules.healthLossStarving)} zdrowia na minutę, a passa się zeruje. Sytość spada o ${plain(rules.satietyLossPerMinute)} % na minutę, tak samo ${alike}.${working}`;
    }
    case "stamina":
      return staminaExplanation();
    case "natureEnergy":
      return `${natureEnergyExplanation()}${working}`;
    case "health": {
      const regain = healthRegainOf(null, ranks);
      return `Poza walką zdrowie spada o ${plain(rules.healthLossChilled)} na minutę, gdy postać marznie, i o kolejne ${plain(rules.healthLossStarving)}, gdy głoduje, a gdy ani nie marznie, ani nie głoduje, wraca o ${plain(regain)} na minutę. W walce spada od ciosów stworzeń. Przy zerze postać ginie.${working}`;
    }
  }
}
