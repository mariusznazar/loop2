// The sentences of the notice above a carried game, made from the plain report the carrying gives
// (D-96). Each report is written out here by hand, with the sentences it must give written out too, so
// the expected values do not come from the view. The notice's sentence after the first one is kept only
// where it is true, in the order of D-96.
import assert from "node:assert/strict";
import { test } from "node:test";
import { carriedNotice } from "../../dist/browser/view/carried-notice.js";

const NEW_VERSION =
  "Gra ma nową wersję. Twoje postacie, skrzynka i programy zostały.";
const RESCUED = "Zapis był uszkodzony. Gra wczytała z niego to, co się dało.";
const FIGHT_CHANGED =
  "Czynności w walce zużywają siły, a część zwierząt broni się przed bronią: odpowiada na to warunek „Przeciwnik szykuje”.";

/** A report with nothing carried away: nothing lost, no outing ended, no tree emptied. */
const NOTHING = {
  rescued: false,
  outingEnded: false,
  journeyReturned: false,
  emptiedTrees: [],
  lost: [],
  programsWithGone: [],
  programsPassedOver: [],
  passedOverWords: { mageWord: "mag", makerWord: "rzemieślnik" },
  keptProgram: null,
  keptJourneyProgram: null,
  fightChanged: false,
};

/** The report with the parts of `change` put over `NOTHING`. */
const reportWith = (change) => ({ ...NOTHING, ...change });

// decision: D-96 "Above a carried game (D-206) stands once a notice that begins „Gra ma nową wersję. Twoje postacie, skrzynka i programy zostały.”"
test("a report with nothing lost gives the first sentence alone", () => {
  assert.deepEqual(carriedNotice(NOTHING), [NEW_VERSION]);
});

// decision: D-96 "Above a carried game (D-206) stands once a notice that begins „Gra ma nową wersję. Twoje postacie, skrzynka i programy zostały.”"
test("a rescued save of the current version opens with its own sentence, not the new version's", () => {
  assert.deepEqual(carriedNotice(reportWith({ rescued: true })), [RESCUED]);
});

// decision: D-96 "After it stand, in this order, only those sentences that are true:"
test("the outings and loops that ended get their sentence after the first one", () => {
  assert.deepEqual(carriedNotice(reportWith({ outingEnded: true })), [
    NEW_VERSION,
    "Trwające wyprawy i pętle zostały zakończone.",
  ]);
});

// decision: D-1450 "Where a journey went on, the notice of D-96 holds „Podróż zakończyła się bezpiecznym powrotem do obozu.”, right after the place of „Trwające wyprawy i pętle zostały zakończone.”, which stands only where a map run or an earning loop went on."
// Catches a notice that says an outing ended where only a journey did, or that says nothing of a journey.
test("a journey that returned gets its own sentence, alone or right after that of the map runs and loops", () => {
  const returned = "Podróż zakończyła się bezpiecznym powrotem do obozu.";
  assert.deepEqual(carriedNotice(reportWith({ journeyReturned: true })), [
    NEW_VERSION,
    returned,
  ]);
  assert.deepEqual(
    carriedNotice(
      reportWith({ rescued: true, outingEnded: true, journeyReturned: true }),
    ),
    [RESCUED, "Trwające wyprawy i pętle zostały zakończone.", returned],
  );
});

// decision: D-96 "After it stand, in this order, only those sentences that are true:"
test("an emptied tree is named with its character, the trees of several characters in one sentence", () => {
  // decision: D-545 "The practice is counted with what the carrying pays (D-546), a branch that only took another identifier stays bought (D-549), and the notice names each emptied tree with its character (D-96)."
  const emptiedTrees = [
    {
      characterId: 1,
      characterName: "Mag Jan",
      skill: "gathering",
      skillName: "Zbieranie małych przedmiotów",
    },
    {
      characterId: 2,
      characterName: "Rzemieślnik Ola",
      skill: "crafting",
      skillName: "Wytwarzanie prostych narzędzi",
    },
  ];
  assert.deepEqual(carriedNotice(reportWith({ emptiedTrees })), [
    NEW_VERSION,
    "Drzewa z oddanymi punktami: Zbieranie małych przedmiotów (Mag Jan), Wytwarzanie prostych narzędzi (Rzemieślnik Ola).",
  ]);
});

// decision: D-96 "After it stand, in this order, only those sentences that are true:"
test("the losses are named in the order the report gives them, an item with its count as „× n”", () => {
  const lost = [
    { kind: "item", name: "tłuk", count: 2 },
    {
      kind: "skill",
      name: "Wytwarzanie prostych narzędzi",
      of: "Mag Jan",
      count: 1,
    },
  ];
  assert.deepEqual(carriedNotice(reportWith({ lost })), [
    NEW_VERSION,
    "Przepadło: tłuk × 2, umiejętność Wytwarzanie prostych narzędzi (Mag Jan).",
  ]);
});

// decision: D-96 "Above a carried game (D-206) stands once a notice that begins „Gra ma nową wersję. Twoje postacie, skrzynka i programy zostały.”"
test("every kind of loss is named under „Przepadło”, a part by the name of its place on the screen", () => {
  const lost = [
    { kind: "character", name: "Mag Jan", count: 1 },
    { kind: "branch", name: "Ogień", of: "Mag Jan", count: 1 },
    { kind: "map", name: "Las", count: 1 },
    { kind: "discovery", name: "Kamień", count: 1 },
    { kind: "program", name: "Las nocą", count: 1 },
    { kind: "function", name: "Ognisko nocą", count: 1 },
    { kind: "part", name: "Wiedza", count: 1 },
  ];
  assert.deepEqual(carriedNotice(reportWith({ lost })), [
    NEW_VERSION,
    "Przepadło: postać Mag Jan, gałąź Ogień (Mag Jan), mapa Las, odkrycie Kamień, program Las nocą, funkcja Ognisko nocą, część Wiedza, której nie dało się odczytać.",
  ]);
});

// decision: D-96 "After it stand, in this order, only those sentences that are true:"
test("a program that holds a gone part is named after the losses", () => {
  assert.deepEqual(
    carriedNotice(
      reportWith({
        lost: [{ kind: "item", name: "tłuk", count: 2 }],
        programsWithGone: ["Las nocą"],
      }),
    ),
    [
      NEW_VERSION,
      "Przepadło: tłuk × 2.",
      "Programy z elementami, które nie działają w tej wersji: Las nocą.",
    ],
  );
});

// decision: D-563 "The last sentence of the notice of such a game, standing only where a program of the player's list holds a rule „Wytwórz” of a thing the craftsman alone makes or a rule „Napraw”"
// The names the sentence gives are the programs' own, in the order of the list.
test("the programs whose rules the mage passes over are named in the last sentence", () => {
  assert.deepEqual(
    carriedNotice(
      reportWith({ programsPassedOver: ["Tłuk i sznur", "Naprawa"] }),
    ),
    [
      NEW_VERSION,
      "Broń, narzędzia i ubrania robi i naprawia teraz rzemieślnik. Mag pominie te reguły w programach: Tłuk i sznur, Naprawa.",
    ],
  );
});

// decision: D-1244 "The notice above a carried game (D-96) holds one more sentence, which says that actions of a fight use up strength, that part of the animals defends against a weapon and that the condition „Przeciwnik szykuje” answers it."
test("a game whose fight changed gets one sentence on strength, defence and the condition", () => {
  assert.deepEqual(carriedNotice(reportWith({ fightChanged: true })), [
    NEW_VERSION,
    FIGHT_CHANGED,
  ]);
});

// The sentence that names the program kept from the copy of a manual map run is no sentence of D-96,
// so its wording is this notice's own and no decision line holds it.
test("the program kept from the copy of a run is named in its own sentence", () => {
  assert.deepEqual(
    carriedNotice(reportWith({ keptProgram: "Las nocą (z wyprawy)" })),
    [
      NEW_VERSION,
      "Niezapisane zmiany z wyprawy zapisano jako program „Las nocą (z wyprawy)”.",
    ],
  );
});

// decision: D-1450 "The program kept from the copy of a journey (D-546) has a sentence of its own"
test("the program kept from the copy of a journey is named in a sentence of its own, after that of the run", () => {
  const ofJourney =
    "Niezapisane zmiany z podróży zapisano jako program „Nad rzekę (z podróży)”.";
  const keptJourneyProgram = "Nad rzekę (z podróży)";
  assert.deepEqual(carriedNotice(reportWith({ keptJourneyProgram })), [
    NEW_VERSION,
    ofJourney,
  ]);
  assert.deepEqual(
    carriedNotice(
      reportWith({ keptJourneyProgram, keptProgram: "Las (z wyprawy)" }),
    ),
    [
      NEW_VERSION,
      "Niezapisane zmiany z wyprawy zapisano jako program „Las (z wyprawy)”.",
      ofJourney,
    ],
  );
});

// decision: D-96 "After it stand, in this order, only those sentences that are true:"
test("a full notice gives its sentences in the order of D-96", () => {
  // decision: D-1244 "It is true for a player who knows a creature and whose game is older than the fight with announced moves, and it stands before the sentence of D-563."
  const report = {
    rescued: true,
    outingEnded: true,
    journeyReturned: true,
    emptiedTrees: [
      {
        characterId: 1,
        characterName: "Mag Jan",
        skill: "gathering",
        skillName: "Zbieranie małych przedmiotów",
      },
    ],
    lost: [
      { kind: "item", name: "tłuk", count: 2 },
      {
        kind: "skill",
        name: "Wytwarzanie prostych narzędzi",
        of: "Mag Jan",
        count: 1,
      },
    ],
    programsWithGone: ["Las nocą"],
    programsPassedOver: ["Tłuk i sznur", "Naprawa"],
    passedOverWords: { mageWord: "mag", makerWord: "rzemieślnik" },
    keptProgram: "Las nocą (z wyprawy)",
    keptJourneyProgram: "Las nocą (z podróży)",
    fightChanged: true,
  };
  assert.deepEqual(carriedNotice(report), [
    RESCUED,
    "Trwające wyprawy i pętle zostały zakończone.",
    "Podróż zakończyła się bezpiecznym powrotem do obozu.",
    "Drzewa z oddanymi punktami: Zbieranie małych przedmiotów (Mag Jan).",
    "Przepadło: tłuk × 2, umiejętność Wytwarzanie prostych narzędzi (Mag Jan).",
    "Programy z elementami, które nie działają w tej wersji: Las nocą.",
    "Niezapisane zmiany z wyprawy zapisano jako program „Las nocą (z wyprawy)”.",
    "Niezapisane zmiany z podróży zapisano jako program „Las nocą (z podróży)”.",
    FIGHT_CHANGED,
    "Broń, narzędzia i ubrania robi i naprawia teraz rzemieślnik. Mag pominie te reguły w programach: Tłuk i sznur, Naprawa.",
  ]);
});
