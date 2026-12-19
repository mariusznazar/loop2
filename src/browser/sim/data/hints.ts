import type { ActionId } from "./actions.js";
import { CAMPFIRE } from "./campfire.js";
import type { ItemId } from "./items.js";

/**
 * The part of a screen where a hint stands, at the element it speaks of: `whoGoesProgram` is the list „Program”
 * of the picked character in the card „Wyślij na wyprawę” of the page of an open map, where the frame lies
 * down from the list's top edge over the list, „Wejdzie: …” and the warning of a clipped plan; `runHeader` is
 * the header of the screen of a map run; `nowRow`, `bodyCells` and `programColumn` are places of that screen.
 */
export type HintPlace = {
  kind:
    "whoGoesProgram" | "runHeader" | "nowRow" | "bodyCells" | "programColumn";
};

/** The second place of a hint: the editing of a program rule at a pick of one of these actions. */
export type HintSecondPlace = {
  kind: "ruleWindow";
  actions: readonly ActionId[];
};

/**
 * The moment a hint stands in: the page of an open map (`mapCard`, which hint 1 stands in at the list
 * „Program” of the card „Wyślij na wyprawę”), the manual map run, the character waiting with a
 * copy that holds no program rule, the band of a discovery, the copy holding two program rules, the
 * character chilled, the band of a discovery that names the item, or the copy changed.
 */
export type HintMoment =
  | {
      kind:
        | "mapCard"
        | "mapRun"
        | "copyWithoutRule"
        | "discoveryBand"
        | "twoRules"
        | "chilled"
        | "copyChanged";
    }
  | { kind: "discoveryNames"; item: ItemId | typeof CAMPFIRE.id };

export type HintDef = {
  /** The words shown to the player. */
  text: string;
  place: HintPlace;
  moment: HintMoment;
  /** Where the hint stands too once the player has brought the hints back. */
  secondPlace?: HintSecondPlace;
};

/** The hints of the tutorial (D-482). */
export const HINTS = {
  // Hint 1: at the list „Program” of the card „Wyślij na wyprawę”, from the page of an open map with a character
  // to the next „Wejdź jako {imię} →” of any character; the identifiers `whoGoes` and `whoGoesProgram` and the
  // moment `mapCard` stay as they were.
  whoGoes: {
    text: "Nie sterujesz postacią bezpośrednio. Piszesz jej program z reguł, wysyłasz ją na mapę i patrzysz, jak sobie radzi.",
    place: { kind: "whoGoesProgram" },
    moment: { kind: "mapCard" },
  },
  streak: {
    text: "Passa liczy minuty bez utraty zdrowia od zimna i głodu, a zimno, głód i zmiana programu ją zerują. Mapa jest rozwiązana, gdy pełne są naraz wszystkie paski jej warunku w nagłówku.",
    place: { kind: "runHeader" },
    moment: { kind: "mapRun" },
  },
  noRule: {
    text: "Postać czeka, bo jej program nie ma jeszcze żadnej reguły. Regułę dodaje przycisk „+ reguła” w programie.",
    place: { kind: "nowRow" },
    moment: { kind: "copyWithoutRule" },
  },
  discovery: {
    text: "Przy każdym odkryciu gra staje, żebyś mógł dopisać regułę z tym, co postać poznała. Co leży na odkrytych polach, pokazuje tabela odkrytych kafelków — w zakładce „Teren”, a gdy jej nie ma, w zakładce „Plecak”.",
    place: { kind: "programColumn" },
    moment: { kind: "discoveryBand" },
  },
  ruleOrder: {
    text: "Postać bierze pierwszą od góry regułę, której warunek jest spełniony i którą może teraz wykonać; grupę reguł pomija, gdy nie jest spełniony warunek grupy.",
    place: { kind: "programColumn" },
    moment: { kind: "twoRules" },
  },
  chill: {
    text: "Postać marznie i traci zdrowie. Grzeje ją na przykład ogień, a ognisko postać poznaje, gdy zbierze pierwszy patyk.",
    place: { kind: "bodyCells" },
    moment: { kind: "chilled" },
  },
  campfire: {
    text: "Ognisko najpierw się wytwarza, potem zapala, a gdy się dopala — zasila. Każdy z tych kroków coś zużywa; co i ile, podaje panel reguły przy czynności.",
    place: { kind: "programColumn" },
    moment: { kind: "discoveryNames", item: CAMPFIRE.id },
    secondPlace: {
      kind: "ruleWindow",
      actions: ["craftCampfire", "lightCampfire", "feedCampfire"],
    },
  },
  copyChange: {
    text: "Zmiana działa już w tym przejściu. Zapisany program zmieni się dopiero po „Zapisz w programie”.",
    place: { kind: "programColumn" },
    moment: { kind: "copyChanged" },
  },
} as const satisfies Record<string, HintDef>;

export type HintId = keyof typeof HINTS;
