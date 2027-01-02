/**
 * The texts of what a character at the camp does or why its work stops (D-447, D-1004), read from its
 * entry in the camp. Pure; nothing runs when the module is imported.
 */
import { addsBy } from "../sim/action-kinds.js";
import { ITEMS, type ItemDef, type ItemId } from "../sim/data/items.js";
import { madeBy } from "../sim/action-products.js";
import { campProgramOf } from "../sim/programs.js";
import type {
  Action,
  Camp,
  CampCharacter,
  CampStop,
  CharacterId,
  GameState,
  WorkingDish,
} from "../sim/types.js";
import { actionSentence } from "./rule-sentence.js";

/** Why the work stands. The number to leave is the setting of now, which may be gone by now. */
export function campStopText(
  stop: CampStop,
  leaveAtLeast: Camp["leaveAtLeast"],
): string {
  switch (stop.kind) {
    case "hunger":
      if (stop.cause === "noRule") return "głód, program nie ma reguły Zjedz";
      return stop.cause === "noFood" ? "brak jedzenia" : "głód";
    case "fire":
      return stop.noEnergy
        ? "ognisko zgasło, brak energii natury"
        : "ognisko zgasło";
    case "energy":
      return "brak energii natury";
    case "leave": {
      const count = leaveAtLeast[stop.item];
      const number = count === undefined ? "" : ` ${count}`;
      return `zostaw co najmniej${number}: ${ITEMS[stop.item].name}`;
    }
    case "full":
      return "skrzynka pełna";
    case "missing":
      return `brakuje: ${ITEMS[stop.item].name}`;
  }
}

/**
 * „W obozie”, followed by the action under way or by why the work stands; alone where the character
 * does neither. A making is named by the things it makes, as „suszone jagody”, and a dressing by its
 * meat. A working dish comes last, as „zupa 140 min” (D-1028, D-1023).
 */
export function campLine(state: GameState, characterId: CharacterId): string {
  const { current, stop, dish } = state.camp.characters[characterId] ?? {};
  const work = campWork(state, characterId, current, stop);
  return dish ? `${work} · ${dishWords(dish)}` : work;
}

/** The no-break space that joins the words of a fact, so that a narrow line never breaks inside it. */
const NO_BREAK_SPACE = "\u00a0";

/**
 * The working dish's word from its note and its minutes left, as „zupa 140 min” (D-1027, D-1028), for
 * the camp's line, the second line of the body row and the values of those fed. The words are joined by
 * no-break spaces, so a narrow screen does not break the fact between them; a place narrower than the
 * whole fact gives an ordinary space as `afterNote`, since the line would else break inside a word.
 */
export function dishWords(
  dish: WorkingDish,
  afterNote: string = NO_BREAK_SPACE,
): string {
  const { note } = ITEMS[dish.item].dish!;
  return `${note}${afterNote}${dish.minutesLeft}${NO_BREAK_SPACE}min`;
}

/** How the camp names the things made, whatever their number: the plural, and a mass noun by its name. */
export function madeName(item: ItemId): string {
  const { name, plural, mass }: ItemDef = ITEMS[item];
  return mass ? name : plural.few;
}

/** The words after „robi:” for an action under way at the camp. */
function doingWords(action: Action): string {
  if (action.kind === "craft" || addsBy(action, "dresses"))
    return madeName(madeBy(action)!.item);
  return actionSentence(action);
}

/**
 * Whether the line of the camp says „praca stoi”: a stop with nothing under way, save the hunger of one
 * with no camp program, who is just hungry (D-1004).
 */
export function workStands(
  state: GameState,
  characterId: CharacterId,
): boolean {
  const { current, stop } = state.camp.characters[characterId] ?? {};
  if (current || !stop) return false;
  return !(
    stop.kind === "hunger" &&
    stop.cause === "noFood" &&
    campProgramOf(state, characterId) === undefined
  );
}

/** What the character does at the camp or why its work stands, without the working dish. */
function campWork(
  state: GameState,
  characterId: CharacterId,
  current: CampCharacter["current"] | undefined,
  stop: CampStop | null | undefined,
): string {
  if (current) return `W obozie · robi: ${doingWords(current.action)}`;
  if (!stop) return "W obozie";
  // A stop that stands no work is hunger alone.
  if (!workStands(state, characterId)) return "W obozie · głód";
  return `W obozie · praca stoi: ${campStopText(stop, state.camp.leaveAtLeast)}`;
}
