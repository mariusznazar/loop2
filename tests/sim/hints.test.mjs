import assert from "node:assert/strict";
import { test } from "node:test";
import {
  CONDITIONS,
  CONNECTIVES,
} from "../../dist/browser/sim/data/conditions.js";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import { HINTS } from "../../dist/browser/sim/data/hints.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  ARCHETYPE_WINDOWS,
  markHintShown,
  restoreHints,
  standingSteps,
  standingText,
} from "../../dist/browser/sim/hints.js";
import { createCharacter, newGame, send } from "../../dist/browser/sim/game.js";
import { sendPlayer } from "../../dist/browser/sim/tutorial.js";
import { newKnowingGame, withEdgeSolved } from "./understanding-fixture.mjs";

// The texts below are the table of the task's To do, item 11, written out word for word (Settlements to
// record, row 11); a part with a role is listed beside, as [word, role].
const PATH_STEPS = {
  headquartersSteps: [
    [
      "headquartersTeam",
      "Drużyna",
      "To twoje postacie. Każda ma własny program i wyrusza na wyprawy sama — ty tylko piszesz, co ma robić.",
    ],
    [
      "headquartersChestTab",
      "Skrzynka",
      "W tej zakładce jest skrzynka: tu trafia to, co postacie przyniosą z wypraw.",
    ],
    [
      "headquartersPickMap",
      "Pierwsza wyprawa",
      "Wybierz mapę dla tej postaci. Na mapie zobaczysz, czego wymaga i co tam leży.",
    ],
  ],
  characterSteps: [
    [
      "characterHeaderCard",
      "To jest {imię}",
      "Twoja postać. Tu widzisz, co teraz robi i ile wskrzeszeń ma drużyna.",
    ],
    [
      "characterEquipment",
      "Wyposażenie",
      "Tu zakładasz rzeczy, które postacie przyniosą z wypraw: broń, ubranie, narzędzia w kieszeniach. Kliknij miejsce, żeby wybrać coś ze skrzynki.",
    ],
    [
      "characterPickMap",
      "Wyślij ją na wyprawę",
      "Wybierz mapę. Tam wybierzesz program, według którego postać będzie działać sama.",
    ],
  ],
  mapsSteps: [
    [
      "mapsRegionStrip",
      "Krainy i mapy",
      "Każde kółko to mapa. Bursztynowe czekają na rozwiązanie, zielone są już rozwiązane, a kłódka mówi, co trzeba rozwiązać, żeby mapa się otworzyła. Krainę przewiniesz w bok. Kółko otwiera stronę mapy — „Dalej” otworzy stronę jednej z nich.",
    ],
    [
      "mapGoal",
      "Cel mapy",
      "Tu jest to, czego mapa żąda, żeby była rozwiązana. Te same paski zobaczysz w nagłówku wyprawy — napełniają się w jej trakcie.",
    ],
    [
      "mapSendCard",
      "Wyślij postać",
      "Wybierz, kto idzie i z jakim programem, i kliknij „Wejdź”. Dalej postać działa sama.",
    ],
  ],
  firstRunSteps: [
    [
      "runScene",
      "Tu postać działa sama",
      "Scena pokazuje, co postać robi. Nad jej głową widać czynność i jej postęp.",
    ],
    [
      "runNowNext",
      "„Teraz” i „Potem”",
      "Teraz — co postać robi w tej chwili. Potem — co zrobi, gdy skończy, i która reguła to wybrała. Gdy żadna reguła nie pasuje, postać stoi.",
    ],
    [
      "runBodyRow",
      "Ciało",
      "Pilnuj temperatury i sytości. Gdy spadną za nisko, postać zaczyna tracić zdrowie — a przy zerze ginie.",
    ],
    [
      "runSolvingBar",
      "Cel mapy",
      "Pasek w nagłówku to warunek rozwiązania mapy: mapa jest rozwiązana, gdy pełne są naraz wszystkie jego paski. Passa liczy minuty bez utraty zdrowia od zimna i głodu, a zimno, głód i zmiana programu ją zerują.",
    ],
    [
      "runProgram",
      "Program",
      "Postać czyta program od góry po każdej czynności i bierze pierwszą regułę, której warunek jest spełniony i którą może teraz wykonać; grupę reguł pomija, gdy nie jest spełniony jej warunek. Kolejność to priorytet: to, co ważniejsze, stawiasz wyżej.",
    ],
    [
      "runEmptyProgram",
      "Pierwsza reguła",
      "Dodaj regułę „Zawsze → Eksploruj”: postać będzie odkrywać kafelek, na którym stoi, i to, co na nim leży.",
    ],
    [
      "runResume",
      "Ruszamy",
      "Wznów wyprawę. Gra sama zatrzyma się przy odkryciu, żeby można było dopisać regułę z tym, co postać znalazła.",
    ],
  ],
};

const MOMENT_STEPS = {
  discovery: [
    "discoveryBand",
    "Odkrycie",
    "Przy każdym odkryciu gra staje, żeby można było dopisać regułę z tym, co postać poznała. Co leży na odkrytych polach, pokazuje tabela odkrytych kafelków — w zakładce „Teren”, a gdy jej nie ma, w zakładce „Plecak”.",
  ],
  chill: [
    "temperatureCell",
    "Postać marznie",
    "Temperatura spadła poniżej bezpiecznej i postać traci zdrowie. Grzeje ją na przykład ogień, a ognisko postać poznaje, gdy zbierze pierwszy patyk.",
  ],
  campfire: [
    "discoveryBand",
    "Ognisko",
    "Ognisko najpierw się wytwarza, potem zapala, a gdy się dopala — zasila. Każdy z tych kroków coś zużywa; co i ile, podaje edycja reguły przy czynności.",
  ],
  copyChange: [
    "unsavedBar",
    "Niezapisane zmiany",
    "Zmiana działa już w tym przejściu. Zapisany program zmieni się dopiero po „Zapisz w programie”.",
  ],
  ruleCannotStart: [
    "amberBar",
    "Pomarańczowy pasek",
    "Ta reguła nie może teraz ruszyć — powód stoi obok. Postać bierze pierwszą od góry regułę, która może ruszyć.",
  ],
  pickAnimation: [
    "programList",
    "Jak {imię} wybiera regułę",
    "Patrz, jak postać czyta program: od góry, grupa po grupie. Grupę, której warunek nie jest spełniony, pomija; w grupie bierze pierwszą regułę, której warunek jest spełniony i która może ruszyć — ta wygrywa i będzie następna. Dalej postać już nie czyta. Gdy żadna reguła nie może ruszyć, postać stoi.",
  ],
};

const SKILLS_TEXT = {
  title: "{imię} nabiera wprawy",
  points: [
    "Postać uczy się tego, co robi. Każda czynność z jej programu, która się uda — eksploracja, zbieranie, rozpalanie ogniska — dodaje wprawy w swoim drzewie, a wprawę zebraną na wyprawie postać dostaje, gdy pierwszy raz rozwiąże tę mapę.",
    "Poziom daje punkty. Gdy pasek drzewa się zapełni, drzewo wchodzi na wyższy poziom, a postać dostaje punkt do wydania w tym drzewie.",
    "Za punkty kupujesz stopnie gałęzi: postać robi to samo szybciej, mocniej albo taniej.",
  ],
  note: "Wprawę chroni wskrzeszenie — postać traci ją razem z kupionymi stopniami tylko wtedy, gdy zginie, a wskrzeszeń nie zostało.",
};

// The windows of the archetypes met on a map (D-1019), in the order they stand, as the task gives them; each point opens
// with its part in bold.
const ARCHETYPE_TEXTS = {
  cookWindow: [
    "cook",
    "Kucharz",
    "Od teraz możesz grać też kucharzem.",
    ["Tylko on", " gotuje."],
    [
      "Nie rzuca czarów",
      " i nie robi broni, narzędzi ani ubrań. Zamiast otuliny grzeje go ognisko i założone ubranie. Ognisko rozpala latarenką.",
      " Pierwszą zostawia w skrzynce.",
      " Latarenki robi mag, z patyków i włókna.",
    ],
    [
      "Zakładasz go w Siedzibie:",
      " kliknij „+ nowa postać” i wybierz kucharza. Program maga trzeba dla niego zmienić.",
    ],
  ],
  craftsmanWindow: [
    "craftsman",
    "Rzemieślnik",
    "Od teraz możesz grać też rzemieślnikiem.",
    [
      "Tylko on",
      " robi broń, narzędzia i ubrania, wydobywa rudę i kuje przy piecu. Co zrobi, mogą nosić też inne postacie.",
    ],
    [
      "Nie rzuca czarów.",
      " Zamiast otuliny grzeje go ognisko i ubranie, które sam robi. Ogień krzesze krzesiwem.",
      " Pierwsze zostawia w skrzynce.",
      " Krzesiwo robi z kamienia i patyka; kamienie leżą na mapach Zbocza. Ognisko rozpali też latarenką od maga.",
    ],
    [
      "Zakładasz go w Siedzibie:",
      " kliknij „+ nowa postać” i wybierz rzemieślnika. Program maga trzeba dla niego zmienić.",
    ],
  ],
};

const BRACKET_TEXT =
  "Ramka „wszystkie” jest spełniona, gdy spełnione są wszystkie warunki w niej. Ramka „którykolwiek” — gdy choć jeden. Ramkę można włożyć w ramkę. Tu: postać zasili ognisko, gdy ma patyk i (jest jej zimno lub ognisko zaraz zgaśnie). ✓ i ✗ mówią, który warunek jest spełniony teraz.";

const LOOP_TEXT =
  "Nie sterujesz postacią. Piszesz jej program — listę reguł „gdy … → zrób …” — a postać sama wykonuje go w kółko. Gra stoi na pauzie. Zanim ruszysz, pokażę ci, gdzie co jest.";

const plain = (parts) => parts.map((part) => part.text).join("");
const stepsOf = (id) => HINTS[id].steps;
const withRole = (parts, role) =>
  parts.filter((part) => part.role === role).map((part) => part.text);

// Every hint of the data, with its kind and its moment.
const KIND_OF = {
  headquartersSteps: "steps",
  characterSteps: "steps",
  mapsSteps: "steps",
  firstRunWindow: "window",
  firstRunSteps: "steps",
  skillsWindow: "window",
  bracketWindow: "window",
  cookWindow: "window",
  craftsmanWindow: "window",
  discovery: "step",
  chill: "step",
  campfire: "step",
  copyChange: "step",
  ruleCannotStart: "step",
  pickAnimation: "animation",
  sharedCondition: "advice",
  sameRules: "programAdvice",
  longGroup: "programAdvice",
};
const MOMENT_OF = {
  headquartersSteps: { kind: "visit", screen: "headquarters" },
  characterSteps: { kind: "visit", screen: "character" },
  mapsSteps: { kind: "visit", screen: "maps" },
  firstRunWindow: { kind: "firstMapRun" },
  firstRunSteps: { kind: "firstMapRun" },
  skillsWindow: { kind: "skillsTab" },
  bracketWindow: { kind: "firstBracket" },
  cookWindow: { kind: "archetypeMet", archetype: "cook" },
  craftsmanWindow: { kind: "archetypeMet", archetype: "craftsman" },
  discovery: { kind: "discoveryBand" },
  chill: { kind: "chilled" },
  campfire: { kind: "discoveryNames", item: "campfire" },
  copyChange: { kind: "copyChanged" },
  ruleCannotStart: { kind: "ruleCannotStart" },
  pickAnimation: { kind: "copyTwoRules" },
  sharedCondition: { kind: "sharedCondition" },
  sameRules: { kind: "sameRules" },
  longGroup: { kind: "longGroup" },
};

// every text part of every hint, wherever the data hold one
function allTexts(hint) {
  const texts = [];
  if (hint.steps) {
    for (const step of hint.steps) {
      texts.push(step.text);
    }
  }
  for (const key of ["text", "note"]) {
    if (hint[key]) {
      texts.push(hint[key]);
    }
  }
  if (hint.points) {
    texts.push(...hint.points);
  }
  return texts;
}

test("the data hold the eighteen hints of the new tutorial, each of its kind and at its moment", () => {
  // decision: D-482 "The game teaches along a path and at moments, with hints of the tutorial — steps, windows and the first play of the animation of the pick — whose texts, places and moments stand in the game's data."
  assert.deepEqual(Object.keys(HINTS).sort(), Object.keys(KIND_OF).sort());
  for (const id of Object.keys(KIND_OF)) {
    assert.equal(HINTS[id].kind, KIND_OF[id], `kind of ${id}`);
    assert.deepEqual(HINTS[id].moment, MOMENT_OF[id], `moment of ${id}`);
  }
});

test("each path of steps holds the headings, titles, texts and elements of the table", () => {
  // decision: D-482 "The game teaches along a path and at moments, with hints of the tutorial — steps, windows and the first play of the animation of the pick — whose texts, places and moments stand in the game's data."
  for (const id of Object.keys(PATH_STEPS)) {
    const steps = stepsOf(id);
    assert.equal(steps.length, PATH_STEPS[id].length, `steps of ${id}`);
    PATH_STEPS[id].forEach(([element, title, text], index) => {
      assert.equal(steps[index].element, element, `${id} ${index} element`);
      assert.equal(steps[index].title, title, `${id} ${index} title`);
      assert.equal(plain(steps[index].text), text, `${id} ${index} text`);
    });
    assert.equal(HINTS[id].heading, "Samouczek", `heading of ${id}`);
  }
});

test("a later moment is one step at its element with the small heading „Podpowiedź” and its table text", () => {
  // decision: D-482 "The game teaches along a path and at moments, with hints of the tutorial — steps, windows and the first play of the animation of the pick — whose texts, places and moments stand in the game's data."
  for (const id of Object.keys(MOMENT_STEPS)) {
    const [element, title, text] = MOMENT_STEPS[id];
    assert.equal(HINTS[id].element, element, `${id} element`);
    assert.equal(HINTS[id].heading, "Podpowiedź", `${id} heading`);
    assert.equal(HINTS[id].title, title, `${id} title`);
    assert.equal(plain(HINTS[id].text), text, `${id} text`);
  }
});

test("the counter of a path is 3 for Siedziba, Postać and Mapy, and 7 or 6 for the first map run by whether the copy holds a rule", () => {
  for (const id of ["headquartersSteps", "characterSteps", "mapsSteps"]) {
    assert.equal(standingSteps(HINTS[id], false).length, 3, `${id} empty copy`);
    assert.equal(
      standingSteps(HINTS[id], true).length,
      3,
      `${id} copy with a rule`,
    );
  }
  const without = standingSteps(HINTS.firstRunSteps, false);
  const withRule = standingSteps(HINTS.firstRunSteps, true);
  assert.equal(without.length, 7);
  assert.equal(withRule.length, 6);
  // the step „Pierwsza reguła” is the sixth where it stands, and the last step is the seventh or the sixth
  assert.equal(without[5].title, "Pierwsza reguła");
  assert.equal(without[6].title, "Ruszamy");
  assert.equal(withRule[5].title, "Ruszamy");
  assert.ok(!withRule.some((step) => step.title === "Pierwsza reguła"));
  // the other steps keep their order
  assert.deepEqual(
    withRule.slice(0, 5).map((step) => step.title),
    without.slice(0, 5).map((step) => step.title),
  );
});

test("the buttons of each hint, and what each does", () => {
  const buttons = ({ buttons: { side, main } }) => [
    side && [side.label, side.act],
    [main.label, main.act],
  ];
  const expect = {
    headquartersSteps: [
      [
        ["Pomiń", "skip"],
        ["Dalej", "next"],
      ],
      [
        ["Pomiń", "skip"],
        ["Dalej", "next"],
      ],
      [
        ["Pomiń", "skip"],
        ["Rozumiem", "understood"],
      ],
    ],
    characterSteps: [
      [
        ["Pomiń", "skip"],
        ["Dalej", "next"],
      ],
      [
        ["Pomiń", "skip"],
        ["Dalej", "next"],
      ],
      [
        ["Pomiń", "skip"],
        ["Rozumiem", "understood"],
      ],
    ],
    mapsSteps: [
      [
        ["Pomiń", "skip"],
        ["Dalej", "next"],
      ],
      [
        ["Pomiń", "skip"],
        ["Dalej", "next"],
      ],
      [
        ["Pomiń", "skip"],
        ["Rozumiem", "understood"],
      ],
    ],
    firstRunSteps: [
      ...[0, 1, 2, 3, 4].map(() => [
        ["Pomiń samouczek", "skip"],
        ["Dalej", "next"],
      ]),
      [
        ["Pomiń samouczek", "skip"],
        ["Dodaj: Zawsze → Eksploruj", "addRule"],
      ],
      [
        ["Pomiń samouczek", "skip"],
        ["▶ Wznów", "resume"],
      ],
    ],
  };
  for (const id of Object.keys(expect)) {
    assert.deepEqual(stepsOf(id).map(buttons), expect[id], `buttons of ${id}`);
  }
  assert.deepEqual(buttons(HINTS.firstRunWindow), [
    ["Pomiń samouczek", "skip"],
    ["Pokaż mi ekran", "next"],
  ]);
  assert.deepEqual(buttons(HINTS.skillsWindow), [
    undefined,
    ["Pokaż umiejętności", "showSkills"],
  ]);
  assert.deepEqual(buttons(HINTS.bracketWindow), [
    undefined,
    ["Rozumiem", "understood"],
  ]);
  for (const id of [
    "discovery",
    "chill",
    "campfire",
    "copyChange",
    "ruleCannotStart",
    "sameRules",
    "longGroup",
  ]) {
    assert.deepEqual(
      buttons(HINTS[id]),
      [undefined, ["Rozumiem", "understood"]],
      id,
    );
  }
  assert.deepEqual(buttons(HINTS.pickAnimation), [
    ["Pokaż jeszcze raz", "showAgain"],
    ["Rozumiem", "understood"],
  ]);
});

test("only the step „Pierwsza reguła” stands for a copy with no rule", () => {
  const conditional = stepsOf("firstRunSteps").filter((step) => step.only);
  assert.deepEqual(
    conditional.map((step) => [step.title, step.only]),
    [["Pierwsza reguła", "copyWithoutRule"]],
  );
  for (const id of ["headquartersSteps", "characterSteps", "mapsSteps"]) {
    assert.ok(
      stepsOf(id).every((step) => step.only === undefined),
      id,
    );
  }
});

test("the window of the first map run holds its small heading, its title, its text and the four lines of the drawing of the loop", () => {
  // decision: D-482 "At the first map run the window shows how the character carries out its program again and again: it reads the program from the top, takes the first program rule whose condition holds, does its action and begins again."
  const window = HINTS.firstRunWindow;
  assert.equal(window.heading, "Pierwsza wyprawa");
  assert.equal(window.title, "Jak myśli {imię}");
  assert.equal(plain(window.text), LOOP_TEXT);
  assert.deepEqual(window.loop, [
    "1. Czytaj program od góry",
    "2. Weź pierwszą spełnioną regułę",
    "3. Zrób czynność do końca",
    "i od nowa — w kółko, aż do końca wyprawy",
  ]);
});

test("the window of the first skills holds its small heading, title, three points and the note about the resurrection", () => {
  const window = HINTS.skillsWindow;
  assert.equal(window.heading, "Nowe · Umiejętności");
  assert.equal(window.title, SKILLS_TEXT.title);
  assert.deepEqual(window.points.map(plain), SKILLS_TEXT.points);
  assert.equal(plain(window.note), SKILLS_TEXT.note);
});

test("the window of an archetype holds its small heading, the name of the archetype, one sentence, three points and „Rozumiem”", () => {
  // decision: D-1019 "Every archetype a player meets on a map is introduced to the player by a window of the tutorial of its own (D-482), which stands in the game's data"
  assert.deepEqual(ARCHETYPE_WINDOWS, Object.keys(ARCHETYPE_TEXTS));
  for (const [id, [, title, text, ...points]] of Object.entries(
    ARCHETYPE_TEXTS,
  )) {
    const window = HINTS[id];
    assert.equal(window.heading, "Nowa postać", id);
    assert.equal(window.title, title);
    assert.equal(plain(window.text), text);
    assert.deepEqual(
      window.points.map((point) =>
        point.map((part) => [part.text, part.role ?? null]),
      ),
      points.map(([bold, ...rest]) => [
        [bold, "strong"],
        ...rest.map((text) => [text, null]),
      ]),
    );
    assert.deepEqual(window.buttons, {
      main: { label: "Rozumiem", act: "understood" },
    });
  }
});

// Breaks: a window that sends a player with no tool in the chest to look for one, or one that hides
// from every player where the next one comes from.
test("a window says the first tool is in the chest only where the archetype left one, and the rest always", () => {
  // decision: D-1019 "A window says that the archetype left its first tool in the chest (D-541) only where the tool arrived there, and it says where the next one comes from whether it arrived or not."
  for (const [id, sentence] of [
    ["cookWindow", "Pierwszą zostawia w skrzynce."],
    ["craftsmanWindow", "Pierwsze zostawia w skrzynce."],
  ]) {
    const { moment, points } = HINTS[id];
    const other = moment.archetype === "cook" ? "craftsman" : "cook";
    const shown = (toolsLeftBy) =>
      plain(standingText(points[1], moment, { toolsLeftBy }));
    const left = shown([moment.archetype]);
    const without = shown([other]);
    assert.ok(left.includes(sentence), id);
    assert.equal(without, left.replace(` ${sentence}`, ""), id);
    assert.ok(without.includes("latarenk"), id);
  }
});

// Breaks: a new archetype placed on a map with no window, so a player who meets it is told nothing.
test("every archetype that is met on a map has a window, in the order of the archetypes, and the mage has none", () => {
  // decision: D-1019 "Every archetype a player meets on a map is introduced to the player by a window of the tutorial of its own (D-482), which stands in the game's data"
  const onMaps = Object.values(MAPS).flatMap(({ figure }) =>
    figure === undefined ? [] : [figure.archetype],
  );
  const metByData = Object.keys(ARCHETYPES).filter(
    (id) => ARCHETYPES[id].revealedBy !== undefined || onMaps.includes(id),
  );
  assert.deepEqual(
    ARCHETYPE_WINDOWS.map((id) => HINTS[id].moment.archetype),
    metByData,
  );
  assert.deepEqual(metByData, ["cook", "craftsman"]);
});

test("the window of the first bracket holds its text, and its example is a condition of the game's kinds with the marks it shows", () => {
  const window = HINTS.bracketWindow;
  assert.equal(window.heading, "Nowe · nawiasy");
  assert.equal(window.title, "Warunki w ramkach");
  assert.equal(plain(window.text), BRACKET_TEXT);
  // the drawing: all of [„Zapas co najmniej” 1 stick, any of [temperature below 36,5, campfire left below 20]],
  // marked ✓ ✓ ✗
  assert.deepEqual(window.example.condition, {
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
  });
  assert.deepEqual(window.example.marks, ["✓", "✓", "✗"]);
  // the example is written as the game's conditions: kinds of the closed list, numbers in their range
  const leaves = [];
  (function walk(node) {
    if (node.connective) {
      assert.ok(node.connective in CONNECTIVES);
      node.parts.forEach(walk);
    } else {
      leaves.push(node);
    }
  })(window.example.condition);
  assert.equal(leaves.length, window.example.marks.length);
  for (const leaf of leaves) {
    const def = CONDITIONS[leaf.kind];
    assert.ok(def, `kind ${leaf.kind}`);
    assert.ok(leaf.value >= def.min && leaf.value <= def.max, leaf.kind);
    if (leaf.item) {
      assert.ok(leaf.item in ITEMS);
    }
  }
  // the marks agree with the connectives: the stick ✓ and (✓ or ✗) holds
  assert.equal(
    window.example.marks[0] === "✓" &&
      window.example.marks.slice(1).includes("✓"),
    true,
  );
});

test("the animation of the pick holds its five marks and the text of its button", () => {
  // decision: D-518 "The animation of the pick lights up the rows of the program of a map run one after another from the top, marking each rule group and program rule it reads with what the pick found for it, up to the rule that wins, each mark taken from the function of the simulation that picks the rule."
  assert.deepEqual(HINTS.pickAnimation.marks, {
    groupMet: "grupa spełniona",
    groupSkipped: "grupa pominięta",
    noMatch: "✗ nie pasuje",
    cannotStart: "✗ nie może ruszyć",
    wins: "✓ wygrywa",
  });
  assert.equal(HINTS.pickAnimation.playButton, "▶ Jak {imię} wybiera");
});

test("the campfire step has a second place at the editing of a rule at crafting, lighting or feeding the campfire, with the flint and the lantern lighting too, and no other hint has one", () => {
  // decision: D-528 "Brought back, the steps of a screen return at its next visit, those of the first map run at the next map run the player starts, and every other hint at the next occurrence of its moment, whether or not that occurrence is the first of its kind in the game, the step on the campfire, whose band of discovery does not come a second time, also standing in the editing of a program rule at an action of crafting, lighting or feeding the campfire."
  // „Skrzesaj — ognisko” lights the campfire too (D-560), so the step stands at it as at „Zapal — ognisko”;
  // the lighting with the lantern stands beside the other lightings (D-1017).
  assert.deepEqual(HINTS.campfire.secondPlace, {
    kind: "ruleEditing",
    element: "ruleActionPick",
    actions: [
      "craftCampfire",
      "lightCampfire",
      "flintCampfire",
      "lanternCampfire",
      "feedCampfire",
    ],
  });
  for (const id of Object.keys(HINTS)) {
    if (id !== "campfire") {
      assert.equal(
        HINTS[id].secondPlace,
        undefined,
        `no second place of ${id}`,
      );
    }
  }
});

test("a part carries a role only where the table puts one: Teraz, Potem, stoi, nie może teraz ruszyć, and the words the mockup sets in bold", () => {
  const roles = { running: [], positive: [], warning: [], strong: [] };
  for (const hint of Object.values(HINTS)) {
    for (const text of allTexts(hint)) {
      for (const part of text) {
        if (part.role !== undefined) {
          assert.ok(part.role in roles, `role ${part.role}`);
          roles[part.role].push(part.text);
        }
      }
    }
  }
  assert.deepEqual(roles.running, ["Teraz"]);
  assert.deepEqual(roles.positive, ["Potem"]);
  assert.deepEqual(roles.warning, ["stoi", "nie może teraz ruszyć"]);
  assert.deepEqual(
    roles.strong.sort(),
    [
      "Nie rzuca czarów",
      "Nie rzuca czarów.",
      "Passa",
      "Poziom daje punkty.",
      "Postać uczy się tego, co robi.",
      "Tylko on",
      "Tylko on",
      "Za punkty kupujesz stopnie gałęzi:",
      "Zakładasz go w Siedzibie:",
      "Zakładasz go w Siedzibie:",
      "i",
      "lub",
      "od góry",
      "pierwszą regułę, której warunek jest spełniony",
      "program",
      "wygrywa",
      "„którykolwiek”",
      "„wszystkie”",
    ].sort(),
  );
  // the roles stand in the steps the table gives them
  const run = stepsOf("firstRunSteps");
  assert.deepEqual(withRole(run[1].text, "running"), ["Teraz"]);
  assert.deepEqual(withRole(run[1].text, "positive"), ["Potem"]);
  assert.deepEqual(withRole(run[1].text, "warning"), ["stoi"]);
  assert.deepEqual(withRole(HINTS.ruleCannotStart.text, "warning"), [
    "nie może teraz ruszyć",
  ]);
});

test("the name enters a text only as {imię}, in the nominative, the advice of a common condition only with its two placeholders, and the data hold no counter placeholder", () => {
  // decision: D-530 "The character's name enters a text of the tutorial (D-482) only in the nominative, and the text holds no word that changes with the sex of the character or of the player, the game declining no name the player types."
  const strings = [];
  (function collect(value) {
    if (typeof value === "string") {
      strings.push(value);
    } else if (value && typeof value === "object") {
      Object.values(value).forEach(collect);
    }
  })(HINTS);
  for (const text of strings) {
    for (const placeholder of text.match(/\{[^}]*\}/g) ?? []) {
      assert.ok(
        [
          "{imię}",
          "{reguły}",
          "{warunek}",
          "{liczba}",
          "{jest}",
          "{program}",
          "{grupa}",
          "{numer}",
        ].includes(placeholder),
        `placeholder in „${text}”`,
      );
    }
    assert.ok(!/\bAl[aią]\b/.test(text), `no sample name in „${text}”`);
  }
  // the words the table replaced because they change with a sex
  const joined = strings.join(" ");
  for (const word of [
    "rozwiązałeś",
    "mogłeś",
    "żebyś mógł",
    "ciebie",
    "dla {imię}a",
  ]) {
    assert.ok(!joined.includes(word), word);
  }
});

// The advice of a program's layout (D-1190, D-1191): the words of the task's points 7, 8 and 9, written out word
// for word, with their places. The forms of a count are the Polish ones of the game's data, not computed here.
test("the long-group advice holds its heading, its title, its text with the forms of the count, and „Rozumiem”", () => {
  // decision: D-1190 "The step stands at the header of the first such group from the top, a folded one too, and says how many rules the group holds."
  const hint = HINTS.longGroup;
  assert.equal(hint.kind, "programAdvice");
  assert.equal(hint.element, "longGroupHeader");
  assert.equal(hint.heading, "Podpowiedź");
  assert.equal(hint.title, "Długa grupa");
  assert.equal(
    hint.text,
    "W tej grupie {jest} już {liczba} {reguły}. Możesz ją podzielić: dodaj pod nią nową grupę z tym samym warunkiem i przenieś do niej ostatnie reguły w tej samej kolejności. Postać będzie działać tak samo, a program łatwiej się czyta.",
  );
  assert.deepEqual(hint.ruleWords, {
    one: "reguła",
    few: "reguły",
    many: "reguł",
  });
  // „jest już 8 reguł”, „są już 22 reguły”
  assert.deepEqual(hint.verbs, { one: "jest", few: "są", many: "jest" });
  assert.deepEqual(hint.buttons, {
    main: { label: "Rozumiem", act: "understood" },
  });
});

test("the same-rules advice holds its four texts of the places, its numbers and its forms", () => {
  // decision: D-1191 "The step stands at the header of the first such group from the top, a folded one too, and names the second place."
  const hint = HINTS.sameRules;
  assert.equal(hint.kind, "programAdvice");
  assert.equal(hint.element, "sameRulesHeader");
  assert.equal(hint.heading, "Podpowiedź");
  assert.equal(hint.title, "Te same reguły");
  assert.deepEqual(hint.texts, {
    program:
      "Te {liczba} {reguły} masz już w programie „{program}”. Kliknij nagłówek tej grupy i wybierz „Zrób z tego funkcję”, a potem wstaw ją w tamtym programie zamiast tych reguł. Odtąd poprawisz je w jednym miejscu.",
    copyProgram:
      "Te {liczba} {reguły} masz już w programie „{program}”. Kliknij nagłówek tej grupy i wybierz „Zrób z tego funkcję”, zapisz program, a potem wstaw ją w tamtym programie zamiast tych reguł. Odtąd poprawisz je w jednym miejscu.",
    group:
      "Te {liczba} {reguły} masz już w grupie „{grupa}”. Kliknij nagłówek tej grupy i wybierz „Zrób z tego funkcję”, a potem wstaw ją w tamtej grupie zamiast tych reguł. Odtąd poprawisz je w jednym miejscu.",
    numberedGroup:
      "Te {liczba} {reguły} masz już w grupie {numer}. Kliknij nagłówek tej grupy i wybierz „Zrób z tego funkcję”, a potem wstaw ją w tamtej grupie zamiast tych reguł. Odtąd poprawisz je w jednym miejscu.",
  });
  // „Te trzy reguły”, „Te cztery reguły”, „Te 5 reguł”, „Te 22 reguły”
  assert.deepEqual(hint.numberWords, { 3: "trzy", 4: "cztery" });
  assert.deepEqual(hint.ruleWords, {
    one: "reguła",
    few: "reguły",
    many: "reguł",
  });
  assert.deepEqual(hint.buttons, {
    main: { label: "Rozumiem", act: "understood" },
  });
});

test("marking a hint shown adds it once, after those already shown", () => {
  const first = markHintShown(newGame(), "headquartersSteps");
  assert.deepEqual(first.hints.shown, ["headquartersSteps"]);
  const second = markHintShown(first, "chill");
  assert.deepEqual(second.hints.shown, ["headquartersSteps", "chill"]);
  const again = markHintShown(second, "headquartersSteps");
  assert.deepEqual(again.hints.shown, ["headquartersSteps", "chill"]);
  assert.notEqual(again, second);
});

test("marking a hint shown leaves the state it was given as it was", () => {
  const before = newGame();
  const snapshot = structuredClone(before);
  const after = markHintShown(before, "chill");
  assert.deepEqual(before, snapshot);
  assert.notEqual(after, before);
  assert.deepEqual(after.hints.shown, ["chill"]);
});

test("restoring the hints empties the shown list, sets the restored mark, and changes nothing given", () => {
  const shown = markHintShown(newGame(), "discovery");
  const snapshot = structuredClone(shown);
  const restored = restoreHints(shown);
  assert.deepEqual(restored.hints, { shown: [], restored: true });
  assert.deepEqual(shown, snapshot);
  assert.notEqual(restored, shown);
});

test("restoring the hints takes the tutorial's mark off a first map run waiting in its pause, and the pause stays", () => {
  // decision: D-519 "Bringing the hints back (D-280) takes the mark off a map run that carries it, and its pause stays as it is."
  const waiting = sendPlayer(
    createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state,
    { mapId: "forest", characterId: 1 },
    1_760_000_000_000,
  ).state;
  assert.equal(waiting.paused, true, "precondition: the map run waits");
  assert.equal(
    waiting.run.pausedForTutorial,
    true,
    "precondition: the map run carries the mark",
  );
  const snapshot = structuredClone(waiting);
  const restored = restoreHints(waiting);
  assert.equal(restored.run.pausedForTutorial, false);
  assert.equal(restored.paused, true);
  assert.deepEqual(restored.run, { ...waiting.run, pausedForTutorial: false });
  assert.deepEqual(waiting, snapshot, "the state given is left as it was");
});

test("restoring the hints leaves a map run with no mark as it was", () => {
  const running = send(
    createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state,
    { mapId: "forest", characterId: 1 },
    1_760_000_000_000,
  ).state;
  assert.equal(running.run.pausedForTutorial, false, "precondition: no mark");
  const restored = restoreHints(running);
  assert.deepEqual(restored.run, running.run);
  assert.equal(restored.paused, running.paused);
});
