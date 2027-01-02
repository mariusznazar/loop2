import type { ActionId } from "./actions.js";
import { ARCHETYPES, type ArchetypeId } from "./archetypes.js";
import { CAMPFIRE } from "./campfire.js";
import type { ConditionList } from "../types.js";
import type { SharedPlace } from "../shared-condition.js";
import type { ItemId } from "./items.js";

/**
 * The colour a word of a text takes: `running`, `positive` and `warning` colour the words the table
 * gives them, and `strong` a word the mockup sets in bold. A part without a role is plain text.
 */
export type HintRole = "running" | "positive" | "warning" | "strong";

/**
 * The place of the character's name in a text of the tutorial, which the view fills with the name, in the nominative
 * alone (D-530).
 */
export const NAME_PLACE = "{imię}";

/**
 * The name of the tab that holds the table of revealed tiles in either layout of the screen of a map
 * run: the word of the tab itself, and the one the hint of the first discovery sends the player to.
 */
export const TERRAIN_TAB_NAME = "Teren";

/** A run of a text with one role; the name of the character stands in it as `{imię}`, nominative alone (D-530). */
export type HintPart = {
  text: string;
  role?: HintRole;
  /** In the window of an archetype: the run stands only where its first tool reached the chest (D-1019). */
  whereToolLeft?: true;
};

/** A text of the tutorial: the parts one after another. */
export type HintText = readonly HintPart[];

/**
 * The element a step lights up, by the name the screen puts on that element: one for each place of the
 * tutorial, so that the words of a step stand here and the screen only finds its element (D-482).
 */
export type HintElement =
  | "headquartersTeam"
  | "headquartersChestTab"
  | "headquartersPickMap"
  | "characterHeaderCard"
  | "characterEquipment"
  | "characterPickMap"
  | "mapsRegionStrip"
  | "mapGoal"
  | "mapSendCard"
  | "runScene"
  | "runNowNext"
  | "runBodyRow"
  | "runSolvingBar"
  | "runProgram"
  | "runEmptyProgram"
  | "runResume"
  | "discoveryBand"
  | "temperatureCell"
  | "unsavedBar"
  | "amberBar"
  | "programList"
  | "ruleActionPick"
  | "sharedRule"
  | "sameRulesHeader"
  | "longGroupHeader";

/**
 * What a button of a hint does: go on to the next step, skip the steps (or the window with them), close the
 * hint as understood, write „Zawsze → Eksploruj” into the copy (D-123), resume the map run, pick the tab
 * „Umiejętności”, or play the animation of the pick again.
 */
export type HintAct =
  | "next"
  | "skip"
  | "understood"
  | "addRule"
  | "resume"
  | "showSkills"
  | "showAgain";

export type HintButton = { label: string; act: HintAct };

/** The buttons of a step or a window: the main one, and the side one beside it where there is one. */
export type HintButtons = { main: HintButton; side?: HintButton };

/** The screens whose first visit holds steps. */
export type HintScreen = "headquarters" | "character" | "maps";

/**
 * The moment a hint stands in: a visit of a screen, the first map run, the entry to the screen Postać that
 * shows the tab „Umiejętności”, a bracket in the editing of a rule or a rule group, the band of a
 * discovery, the character chilled, the band of a discovery that names the item, the copy changed, a
 * program rule that cannot start, the copy holding two program rules, a common condition that rules
 * of a rule group share (D-810), the same rules in a second place (D-1191), a long rule group (D-1190),
 * or an archetype met on a map, whose window stands at the meeting and otherwise at the next entry to
 * Siedziba (D-1019).
 */
export type HintMoment =
  | { kind: "visit"; screen: HintScreen }
  | {
      kind:
        | "firstMapRun"
        | "skillsTab"
        | "firstBracket"
        | "discoveryBand"
        | "chilled"
        | "copyChanged"
        | "ruleCannotStart"
        | "copyTwoRules"
        | "sharedCondition"
        | "sameRules"
        | "longGroup";
    }
  | { kind: "discoveryNames"; item: ItemId | typeof CAMPFIRE.id }
  | { kind: "archetypeMet"; archetype: ArchetypeId };

/** The second place of a hint: the editing of a program rule at a pick of one of these actions. */
export type HintSecondPlace = {
  kind: "ruleEditing";
  element: HintElement;
  actions: readonly ActionId[];
};

/** A step of a path, lit at its element; `only` keeps it from standing but where the copy holds no rule. */
export type HintStep = {
  element: HintElement;
  title: string;
  text: HintText;
  buttons: HintButtons;
  only?: "copyWithoutRule";
};

/**
 * The kind of a hint that is a window. A name of its own, since the word is a system colour for the files of the
 * view, which the check of the design tokens reads for colours.
 */
export const WINDOW_KIND = "window";

/** A path of steps of one screen or of the first map run; they count as shown together. */
export type HintPath = {
  kind: "steps";
  moment: HintMoment;
  heading: string;
  steps: readonly HintStep[];
};

/** A window in the middle of the screen. */
export type HintWindowBase = {
  moment: HintMoment;
  heading: string;
  title: string;
  buttons: HintButtons;
};

/** The window before the steps of the first map run, with the four lines of the drawing of the loop. */
export type HintLoopWindow = HintWindowBase & {
  kind: "window";
  text: HintText;
  loop: readonly [string, string, string, string];
};

/** The window of the first skills, with its three points and the note under them. */
export type HintSkillsWindow = HintWindowBase & {
  kind: "window";
  points: readonly [HintText, HintText, HintText];
  note: HintText;
};

/** The window that introduces an archetype met on a map, with its picture, a sentence and three points (D-1019). */
export type HintArchetypeWindow = HintWindowBase & {
  kind: "window";
  moment: Extract<HintMoment, { kind: "archetypeMet" }>;
  text: HintText;
  points: readonly [HintText, HintText, HintText];
};

/**
 * The window of the first bracket: the example is a condition of the game's kinds, and `marks` are the
 * ✓ and ✗ of its conditions in the order they stand, from the top.
 */
export type HintBracketWindow = HintWindowBase & {
  kind: "window";
  text: HintText;
  example: { condition: ConditionList; marks: readonly string[] };
};

/**
 * A step of the advice of a common condition (D-810): one step at its element like a later moment, whose text
 * depends on the place of the rules that share the condition. Each of the texts of `texts` holds the placeholder
 * `{warunek}`, which the view fills with the condition. The texts of the start and the end also hold `{reguły}`,
 * filled with the number of the rules and the words of `ruleWords` in the form that number takes; `numberWords`
 * gives the numbers written as words, and every other number stands in digits.
 */
export type HintAdvice = Omit<HintMomentStep, "kind" | "text"> & {
  kind: "advice";
  texts: Record<SharedPlace, string>;
  numberWords: Readonly<Partial<Record<number, string>>>;
  ruleWords: Record<
    Exclude<SharedPlace, "whole">,
    { one: string; few: string; many: string }
  >;
};

/** A step of a later moment: one step at its element, with the small heading „Podpowiedź”. */
export type HintMomentStep = {
  kind: "step";
  moment: HintMoment;
  element: HintElement;
  heading: string;
  title: string;
  text: HintText;
  buttons: HintButtons;
  /** Where the hint stands too once the player has brought the hints back. */
  secondPlace?: HintSecondPlace;
};

/**
 * The forms of a word that follows a count, in Polish: `one` for 1, `few` for 2 to 4 (not 12 to 14), `many`
 * for every other count (`countedName`, as the view reads it).
 */
export type CountForms = { one: string; few: string; many: string };

/**
 * The advice that the same rules stand in a second place (D-1191): a step at the header of the group whose
 * rules they are. Its text holds `{liczba}` and `{reguły}`, the number of the rules (a word where `numberWords`
 * gives one, else digits) and the form of `ruleWords` that the number takes; and the name of the place:
 * `{program}` the saved program, `{grupa}` the group's name, `{numer}` the number of a group without one.
 * `copyProgram` stands where the copy is changed and is saved after the advice (the map run), `program`
 * where the changes go in at once.
 */
export type HintSameRulesAdvice = {
  kind: "programAdvice";
  moment: { kind: "sameRules" };
  element: "sameRulesHeader";
  heading: string;
  title: string;
  texts: {
    program: string;
    copyProgram: string;
    group: string;
    numberedGroup: string;
  };
  numberWords: Readonly<Partial<Record<number, string>>>;
  ruleWords: CountForms;
  buttons: HintButtons;
};

/**
 * The advice of a long rule group (D-1190): a step at the header of the group. Its text holds `{liczba}` and
 * `{reguły}`, the number of its rules in digits and the form of `ruleWords` it takes, and `{jest}`, the form
 * of `verbs` that goes with that number („jest już 8 reguł”, „są już 22 reguły”).
 */
export type HintLongGroupAdvice = {
  kind: "programAdvice";
  moment: { kind: "longGroup" };
  element: "longGroupHeader";
  heading: string;
  title: string;
  text: string;
  ruleWords: CountForms;
  verbs: CountForms;
  buttons: HintButtons;
};

/** The marks the animation of the pick sets on a row of the program, by what the pick found for it. */
export type HintMarks = {
  groupMet: string;
  groupSkipped: string;
  noMatch: string;
  cannotStart: string;
  wins: string;
};

/** The first play of the animation of the pick (D-518): a step with the marks and the text of its button. */
export type HintAnimation = Omit<HintMomentStep, "kind"> & {
  kind: "animation";
  marks: HintMarks;
  playButton: string;
};

export type HintDef =
  | HintPath
  | HintLoopWindow
  | HintSkillsWindow
  | HintArchetypeWindow
  | HintBracketWindow
  | HintMomentStep
  | HintAdvice
  | HintAnimation
  | HintSameRulesAdvice
  | HintLongGroupAdvice;

const skip: HintButton = { label: "Pomiń", act: "skip" };
const skipTutorial: HintButton = { label: "Pomiń samouczek", act: "skip" };
const next: HintButton = { label: "Dalej", act: "next" };
const understood: HintButton = { label: "Rozumiem", act: "understood" };

/** The step of a screen's path that goes on, with „Pomiń” beside „Dalej”. */
const goOn = (
  element: HintElement,
  title: string,
  text: HintText,
): HintStep => ({ element, title, text, buttons: { side: skip, main: next } });

/** The last step of a screen's path, with „Pomiń” beside „Rozumiem”. */
const last = (
  element: HintElement,
  title: string,
  text: HintText,
): HintStep => ({
  element,
  title,
  text,
  buttons: { side: skip, main: understood },
});

/** A step of the first map run, with „Pomiń samouczek” beside „Dalej”. */
const runStep = (
  element: HintElement,
  title: string,
  text: HintText,
): HintStep => ({
  element,
  title,
  text,
  buttons: { side: skipTutorial, main: next },
});

/** A step of a later moment, with „Rozumiem” alone. */
const later = (
  moment: HintMoment,
  element: HintElement,
  title: string,
  text: HintText,
): HintMomentStep => ({
  kind: "step",
  moment,
  element,
  heading: "Podpowiedź",
  title,
  text,
  buttons: { main: understood },
});

/** The window of an archetype met on a map, titled with its name, with „Rozumiem” alone. */
const archetypeWindow = (
  archetype: ArchetypeId,
  text: string,
  points: HintArchetypeWindow["points"],
): HintArchetypeWindow => ({
  kind: "window",
  moment: { kind: "archetypeMet", archetype },
  heading: "Nowa postać",
  title: ARCHETYPES[archetype].name,
  text: [{ text }],
  points,
  buttons: { main: understood },
});

/**
 * The hints of the tutorial (D-482), each counted as shown once: a path of steps is one hint, and each
 * window, each later moment and the first play of the animation of the pick is a hint of its own. The
 * texts are the table of the task, with the name of the character as `{imię}`, nominative alone (D-530).
 */
export const HINTS = {
  headquartersSteps: {
    kind: "steps",
    moment: { kind: "visit", screen: "headquarters" },
    heading: "Samouczek",
    steps: [
      goOn("headquartersTeam", "Drużyna", [
        {
          text: "To twoje postacie. Każda ma własny program i wyrusza na wyprawy sama — ty tylko piszesz, co ma robić.",
        },
      ]),
      goOn("headquartersChestTab", "Skrzynka", [
        {
          text: "W tej zakładce jest skrzynka: tu trafia to, co postacie przyniosą z wypraw.",
        },
      ]),
      last("headquartersPickMap", "Pierwsza wyprawa", [
        {
          text: "Wybierz mapę dla tej postaci. Na mapie zobaczysz, czego wymaga i co tam leży.",
        },
      ]),
    ],
  },
  characterSteps: {
    kind: "steps",
    moment: { kind: "visit", screen: "character" },
    heading: "Samouczek",
    steps: [
      goOn("characterHeaderCard", "To jest {imię}", [
        {
          text: "Twoja postać. Tu widzisz, co teraz robi i ile wskrzeszeń ma drużyna.",
        },
      ]),
      goOn("characterEquipment", "Wyposażenie", [
        {
          text: "Tu zakładasz rzeczy, które postacie przyniosą z wypraw: broń, ubranie, narzędzia w kieszeniach. Kliknij miejsce, żeby wybrać coś ze skrzynki.",
        },
      ]),
      last("characterPickMap", "Wyślij ją na wyprawę", [
        {
          text: "Wybierz mapę. Tam wybierzesz program, według którego postać będzie działać sama.",
        },
      ]),
    ],
  },
  mapsSteps: {
    kind: "steps",
    moment: { kind: "visit", screen: "maps" },
    heading: "Samouczek",
    steps: [
      goOn("mapsRegionStrip", "Krainy i mapy", [
        {
          text: "Każde kółko to mapa. Bursztynowe czekają na rozwiązanie, zielone są już rozwiązane, a kłódka mówi, co trzeba rozwiązać, żeby mapa się otworzyła. Krainę przewiniesz w bok. Kółko otwiera stronę mapy — „Dalej” otworzy stronę jednej z nich.",
        },
      ]),
      goOn("mapGoal", "Cel mapy", [
        {
          text: "Tu jest to, czego mapa żąda, żeby była rozwiązana. Te same paski zobaczysz w nagłówku wyprawy — napełniają się w jej trakcie.",
        },
      ]),
      last("mapSendCard", "Wyślij postać", [
        {
          text: "Wybierz, kto idzie i z jakim programem, i kliknij „Wejdź”. Dalej postać działa sama.",
        },
      ]),
    ],
  },
  firstRunWindow: {
    kind: "window",
    moment: { kind: "firstMapRun" },
    heading: "Pierwsza wyprawa",
    title: "Jak myśli {imię}",
    text: [
      { text: "Nie sterujesz postacią. Piszesz jej " },
      { text: "program", role: "strong" },
      {
        text: " — listę reguł „gdy … → zrób …” — a postać sama wykonuje go w kółko. Gra stoi na pauzie. Zanim ruszysz, pokażę ci, gdzie co jest.",
      },
    ],
    loop: [
      "1. Czytaj program od góry",
      "2. Weź pierwszą spełnioną regułę",
      "3. Zrób czynność do końca",
      "i od nowa — w kółko, aż do końca wyprawy",
    ],
    buttons: {
      side: skipTutorial,
      main: { label: "Pokaż mi ekran", act: "next" },
    },
  },
  firstRunSteps: {
    kind: "steps",
    moment: { kind: "firstMapRun" },
    heading: "Samouczek",
    steps: [
      runStep("runScene", "Tu postać działa sama", [
        {
          text: "Scena pokazuje, co postać robi. Nad jej głową widać czynność i jej postęp.",
        },
      ]),
      runStep("runNowNext", "„Teraz” i „Potem”", [
        { text: "Teraz", role: "running" },
        { text: " — co postać robi w tej chwili. " },
        { text: "Potem", role: "positive" },
        {
          text: " — co zrobi, gdy skończy, i która reguła to wybrała. Gdy żadna reguła nie pasuje, postać ",
        },
        { text: "stoi", role: "warning" },
        { text: "." },
      ]),
      runStep("runBodyRow", "Ciało", [
        {
          text: "Pilnuj temperatury i sytości. Gdy spadną za nisko, postać zaczyna tracić zdrowie — a przy zerze ginie.",
        },
      ]),
      runStep("runSolvingBar", "Cel mapy", [
        {
          text: "Pasek w nagłówku to warunek rozwiązania mapy: mapa jest rozwiązana, gdy pełne są naraz wszystkie jego paski. ",
        },
        { text: "Passa", role: "strong" },
        {
          text: " liczy minuty bez utraty zdrowia od zimna i głodu, a zimno, głód i zmiana programu ją zerują.",
        },
      ]),
      runStep("runProgram", "Program", [
        { text: "Postać czyta program " },
        { text: "od góry", role: "strong" },
        { text: " po każdej czynności i bierze " },
        {
          text: "pierwszą regułę, której warunek jest spełniony",
          role: "strong",
        },
        {
          text: " i którą może teraz wykonać; grupę reguł pomija, gdy nie jest spełniony jej warunek. Kolejność to priorytet: to, co ważniejsze, stawiasz wyżej.",
        },
      ]),
      {
        element: "runEmptyProgram",
        title: "Pierwsza reguła",
        text: [
          {
            text: "Dodaj regułę „Zawsze → Eksploruj”: postać będzie odkrywać kafelek, na którym stoi, i to, co na nim leży.",
          },
        ],
        buttons: {
          side: skipTutorial,
          main: { label: "Dodaj: Zawsze → Eksploruj", act: "addRule" },
        },
        only: "copyWithoutRule",
      },
      {
        element: "runResume",
        title: "Ruszamy",
        text: [
          {
            text: "Wznów wyprawę. Gra sama zatrzyma się przy odkryciu, żeby można było dopisać regułę z tym, co postać znalazła.",
          },
        ],
        buttons: {
          side: skipTutorial,
          main: { label: "▶ Wznów", act: "resume" },
        },
      },
    ],
  },
  skillsWindow: {
    kind: "window",
    moment: { kind: "skillsTab" },
    heading: "Nowe · Umiejętności",
    title: "{imię} nabiera wprawy",
    points: [
      [
        { text: "Postać uczy się tego, co robi.", role: "strong" },
        {
          text: " Każda czynność z jej programu, która się uda — eksploracja, zbieranie, rozpalanie ogniska — dodaje wprawy w swoim drzewie, a wprawę zebraną na wyprawie postać dostaje, gdy pierwszy raz rozwiąże tę mapę.",
        },
      ],
      [
        { text: "Poziom daje punkty.", role: "strong" },
        {
          text: " Gdy pasek drzewa się zapełni, drzewo wchodzi na wyższy poziom, a postać dostaje punkt do wydania w tym drzewie.",
        },
      ],
      [
        { text: "Za punkty kupujesz stopnie gałęzi:", role: "strong" },
        { text: " postać robi to samo szybciej, mocniej albo taniej." },
      ],
    ],
    note: [
      {
        text: "Wprawę chroni wskrzeszenie — postać traci ją razem z kupionymi stopniami tylko wtedy, gdy zginie, a wskrzeszeń nie zostało.",
      },
    ],
    buttons: { main: { label: "Pokaż umiejętności", act: "showSkills" } },
  },
  bracketWindow: {
    kind: "window",
    moment: { kind: "firstBracket" },
    heading: "Nowe · nawiasy",
    title: "Warunki w ramkach",
    text: [
      { text: "Ramka " },
      { text: "„wszystkie”", role: "strong" },
      {
        text: " jest spełniona, gdy spełnione są wszystkie warunki w niej. Ramka ",
      },
      { text: "„którykolwiek”", role: "strong" },
      {
        text: " — gdy choć jeden. Ramkę można włożyć w ramkę. Tu: postać zasili ognisko, gdy ma patyk ",
      },
      { text: "i", role: "strong" },
      { text: " (jest jej zimno " },
      { text: "lub", role: "strong" },
      {
        text: " ognisko zaraz zgaśnie). ✓ i ✗ mówią, który warunek jest spełniony teraz.",
      },
    ],
    example: {
      condition: {
        connective: "all",
        parts: [
          { kind: "itemBelow", item: "stick", value: 1, opposite: true },
          {
            connective: "any",
            parts: [
              { kind: "temperatureBelow", value: 36.5 },
              { kind: "campfireLeftBelow", value: 20 },
            ],
          },
        ],
      },
      marks: ["✓", "✓", "✗"],
    },
    buttons: { main: understood },
  },
  // The windows of the archetypes met on a map stand in the order of the archetypes (D-1019), and before
  // the step of the discovery that falls on the same meeting.
  cookWindow: archetypeWindow("cook", "Od teraz możesz grać też kucharzem.", [
    [{ text: "Tylko on", role: "strong" }, { text: " gotuje." }],
    [
      { text: "Nie rzuca czarów", role: "strong" },
      {
        text: " i nie robi broni, narzędzi ani ubrań. Zamiast otuliny grzeje go ognisko i założone ubranie. Ognisko rozpala latarenką.",
      },
      { text: " Pierwszą zostawia w skrzynce.", whereToolLeft: true },
      { text: " Latarenki robi mag, z patyków i włókna." },
    ],
    [
      { text: "Zakładasz go w Siedzibie:", role: "strong" },
      {
        text: " kliknij „+ nowa postać” i wybierz kucharza. Program maga trzeba dla niego zmienić.",
      },
    ],
  ]),
  craftsmanWindow: archetypeWindow(
    "craftsman",
    "Od teraz możesz grać też rzemieślnikiem.",
    [
      [
        { text: "Tylko on", role: "strong" },
        {
          text: " robi broń, narzędzia i ubrania, wydobywa rudę i kuje przy piecu. Co zrobi, mogą nosić też inne postacie.",
        },
      ],
      [
        { text: "Nie rzuca czarów.", role: "strong" },
        {
          text: " Zamiast otuliny grzeje go ognisko i ubranie, które sam robi. Ogień krzesze krzesiwem.",
        },
        { text: " Pierwsze zostawia w skrzynce.", whereToolLeft: true },
        {
          text: " Krzesiwo robi z kamienia i patyka; kamienie leżą na mapach Zbocza. Ognisko rozpali też latarenką od maga.",
        },
      ],
      [
        { text: "Zakładasz go w Siedzibie:", role: "strong" },
        {
          text: " kliknij „+ nowa postać” i wybierz rzemieślnika. Program maga trzeba dla niego zmienić.",
        },
      ],
    ],
  ),
  discovery: later({ kind: "discoveryBand" }, "discoveryBand", "Odkrycie", [
    {
      text: `Przy każdym odkryciu gra staje. Często można wtedy dopisać regułę z tym, co postać poznała. Co leży na odkrytych polach, pokazuje tabela odkrytych kafelków — w zakładce „${TERRAIN_TAB_NAME}”.`,
    },
  ]),
  chill: later({ kind: "chilled" }, "temperatureCell", "Postać marznie", [
    {
      text: "Temperatura spadła poniżej bezpiecznej i postać traci zdrowie. Grzeje ją na przykład ogień, a ognisko postać poznaje, gdy zbierze pierwszy patyk.",
    },
  ]),
  campfire: {
    ...later(
      { kind: "discoveryNames", item: CAMPFIRE.id },
      "discoveryBand",
      "Ognisko",
      [
        {
          text: "Ognisko najpierw się wytwarza, potem zapala, a gdy się dopala — zasila. Każdy z tych kroków coś zużywa; co i ile, podaje edycja reguły przy czynności.",
        },
      ],
    ),
    secondPlace: {
      kind: "ruleEditing",
      element: "ruleActionPick",
      actions: [
        "craftCampfire",
        "lightCampfire",
        "flintCampfire",
        // The lighting with the lantern, the cook's and the craftsman's (D-1017).
        "lanternCampfire",
        "feedCampfire",
      ],
    },
  },
  copyChange: later(
    { kind: "copyChanged" },
    "unsavedBar",
    "Niezapisane zmiany",
    [
      {
        text: "Zmiana działa już w tym przejściu. Zapisany program zmieni się dopiero po „Zapisz w programie”.",
      },
    ],
  ),
  ruleCannotStart: later(
    { kind: "ruleCannotStart" },
    "amberBar",
    "Pomarańczowy pasek",
    [
      { text: "Ta reguła " },
      { text: "nie może teraz ruszyć", role: "warning" },
      {
        text: " — powód stoi obok. Postać bierze pierwszą od góry regułę, która może ruszyć.",
      },
    ],
  ),
  sharedCondition: {
    kind: "advice",
    moment: { kind: "sharedCondition" },
    element: "sharedRule",
    heading: "Podpowiedź",
    title: "Wspólny warunek",
    texts: {
      start:
        "{reguły} ten sam warunek: „{warunek}”. Możesz dodać nad nią grupę z tym warunkiem i przenieść je tam w tej samej kolejności. W samych regułach wystarczy wtedy „Zawsze”.",
      end: "{reguły} ten sam warunek: „{warunek}”. Możesz dodać pod nią grupę z tym warunkiem i przenieść je tam w tej samej kolejności. W samych regułach wystarczy wtedy „Zawsze”.",
      whole:
        "Wszystkie reguły tej grupy mają ten sam warunek: „{warunek}”. Możesz wpisać go w warunku grupy. W samych regułach wystarczy wtedy „Zawsze”.",
    },
    numberWords: { 3: "Trzy", 4: "Cztery" },
    ruleWords: {
      start: {
        one: "pierwsza reguła tej grupy ma",
        few: "pierwsze reguły tej grupy mają",
        many: "pierwszych reguł tej grupy ma",
      },
      end: {
        one: "ostatnia reguła tej grupy ma",
        few: "ostatnie reguły tej grupy mają",
        many: "ostatnich reguł tej grupy ma",
      },
    },
    buttons: { main: understood },
  },
  pickAnimation: {
    ...later(
      { kind: "copyTwoRules" },
      "programList",
      "Jak {imię} wybiera regułę",
      [
        {
          text: "Patrz, jak postać czyta program: od góry, grupa po grupie. Grupę, której warunek nie jest spełniony, pomija; w grupie bierze pierwszą regułę, której warunek jest spełniony i która może ruszyć — ta ",
        },
        { text: "wygrywa", role: "strong" },
        {
          text: " i będzie następna. Dalej postać już nie czyta. Gdy żadna reguła nie może ruszyć, postać stoi.",
        },
      ],
    ),
    kind: "animation",
    buttons: {
      side: { label: "Pokaż jeszcze raz", act: "showAgain" },
      main: understood,
    },
    marks: {
      groupMet: "grupa spełniona",
      groupSkipped: "grupa pominięta",
      noMatch: "✗ nie pasuje",
      cannotStart: "✗ nie może ruszyć",
      wins: "✓ wygrywa",
    },
    playButton: "▶ Jak {imię} wybiera",
  },
  // The advice of a program's layout (D-1190, D-1191): the words of the two hints and of the places they name.
  sameRules: {
    kind: "programAdvice",
    moment: { kind: "sameRules" },
    element: "sameRulesHeader",
    heading: "Podpowiedź",
    title: "Te same reguły",
    texts: {
      program:
        "Te {liczba} {reguły} masz już w programie „{program}”. Kliknij nagłówek tej grupy i wybierz „Zrób z tego funkcję”, a potem wstaw ją w tamtym programie zamiast tych reguł. Odtąd poprawisz je w jednym miejscu.",
      copyProgram:
        "Te {liczba} {reguły} masz już w programie „{program}”. Kliknij nagłówek tej grupy i wybierz „Zrób z tego funkcję”, zapisz program, a potem wstaw ją w tamtym programie zamiast tych reguł. Odtąd poprawisz je w jednym miejscu.",
      group:
        "Te {liczba} {reguły} masz już w grupie „{grupa}”. Kliknij nagłówek tej grupy i wybierz „Zrób z tego funkcję”, a potem wstaw ją w tamtej grupie zamiast tych reguł. Odtąd poprawisz je w jednym miejscu.",
      numberedGroup:
        "Te {liczba} {reguły} masz już w grupie {numer}. Kliknij nagłówek tej grupy i wybierz „Zrób z tego funkcję”, a potem wstaw ją w tamtej grupie zamiast tych reguł. Odtąd poprawisz je w jednym miejscu.",
    },
    numberWords: { 3: "trzy", 4: "cztery" },
    ruleWords: { one: "reguła", few: "reguły", many: "reguł" },
    buttons: { main: understood },
  },
  longGroup: {
    kind: "programAdvice",
    moment: { kind: "longGroup" },
    element: "longGroupHeader",
    heading: "Podpowiedź",
    title: "Długa grupa",
    text: "W tej grupie {jest} już {liczba} {reguły}. Możesz ją podzielić: dodaj pod nią nową grupę z tym samym warunkiem i przenieś do niej ostatnie reguły w tej samej kolejności. Postać będzie działać tak samo, a program łatwiej się czyta.",
    ruleWords: { one: "reguła", few: "reguły", many: "reguł" },
    verbs: { one: "jest", few: "są", many: "jest" },
    buttons: { main: understood },
  },
} as const satisfies Record<string, HintDef>;

export type HintId = keyof typeof HINTS;
