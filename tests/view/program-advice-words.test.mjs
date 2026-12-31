// The advice of a program's layout as the words of the tutorial (D-1190, D-1191, D-482): the sentences of the two hints
// with their numbers in Polish, and the layer that draws each at the header it stands at. The words are checked against
// sentences written out here word for word; the layer runs on jsdom through tests/view/page-document.mjs (D-264) with
// the tracker stood in by a case, which names the hint that stands, and no test here reads
// the layout, which jsdom does not lay out (D-88).
import { assert, inAct, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { newGame } from "../../dist/browser/sim/game.js";
import { HINTS } from "../../dist/browser/sim/data/hints.js";
import { createTutorialLayer } from "../../dist/browser/view/tutorial-layer.js";
import {
  longGroupText,
  sameRulesText,
} from "../../dist/browser/view/program-advice-words.js";

const SAME_TAIL =
  " Kliknij nagłówek tej grupy i wybierz „Zrób z tego funkcję”, a potem wstaw ją w tamtym programie zamiast tych reguł. Odtąd poprawisz je w jednym miejscu.";
const SAME_TAIL_COPY =
  " Kliknij nagłówek tej grupy i wybierz „Zrób z tego funkcję”, zapisz program, a potem wstaw ją w tamtym programie zamiast tych reguł. Odtąd poprawisz je w jednym miejscu.";
const SAME_TAIL_GROUP =
  " Kliknij nagłówek tej grupy i wybierz „Zrób z tego funkcję”, a potem wstaw ją w tamtej grupie zamiast tych reguł. Odtąd poprawisz je w jednym miejscu.";
const LONG_TAIL =
  " Możesz ją podzielić: dodaj pod nią nową grupę z tym samym warunkiem i przenieś do niej ostatnie reguły w tej samej kolejności. Postać będzie działać tak samo, a program łatwiej się czyta.";

const PROGRAM = { programId: 2, name: "Eksperymenty" };
const SAME = (count, place, copy = false) => ({
  groupId: 1,
  count,
  place,
  copy,
});

// Catches the number of the rules taking the words of a count of three or four, and digits from five on, with the
// form of the rules that the count takes in Polish.
test("the same rules in a saved program name the count in words or digits, with the form of the rules", () => {
  const program = { kind: "program", ...PROGRAM };
  assert.equal(
    sameRulesText(SAME(3, program), HINTS.sameRules),
    `Te trzy reguły masz już w programie „Eksperymenty”.${SAME_TAIL}`,
  );
  assert.equal(
    sameRulesText(SAME(4, program), HINTS.sameRules),
    `Te cztery reguły masz już w programie „Eksperymenty”.${SAME_TAIL}`,
  );
  assert.equal(
    sameRulesText(SAME(5, program), HINTS.sameRules),
    `Te 5 reguł masz już w programie „Eksperymenty”.${SAME_TAIL}`,
  );
  assert.equal(
    sameRulesText(SAME(22, program), HINTS.sameRules),
    `Te 22 reguły masz już w programie „Eksperymenty”.${SAME_TAIL}`,
  );
});

// Catches the copy of a map run taking the sentence that says to save the program first, while a saved program
// shown on the screen Programy keeps the sentence without it.
test("the same rules in the copy of a map run say to save the program first", () => {
  const program = { kind: "program", ...PROGRAM };
  assert.equal(
    sameRulesText(SAME(3, program, true), HINTS.sameRules),
    `Te trzy reguły masz już w programie „Eksperymenty”.${SAME_TAIL_COPY}`,
  );
});

// Catches the group named by its name, and a group without one named by its number in the program.
test("the same rules in another group name the group by its name, or by its number without one", () => {
  assert.equal(
    sameRulesText(
      SAME(3, { kind: "group", groupId: 2, name: "Zapasy", number: 2 }),
      HINTS.sameRules,
    ),
    `Te trzy reguły masz już w grupie „Zapasy”.${SAME_TAIL_GROUP}`,
  );
  assert.equal(
    sameRulesText(
      SAME(3, { kind: "group", groupId: 2, name: "", number: 2 }),
      HINTS.sameRules,
    ),
    `Te trzy reguły masz już w grupie 2. Kliknij nagłówek tej grupy i wybierz „Zrób z tego funkcję”, a potem wstaw ją w tamtej grupie zamiast tych reguł. Odtąd poprawisz je w jednym miejscu.`,
  );
});

// Catches a name typed by the player that holds a placeholder of the text being read as one: the name stands as typed.
test("a program name that holds a placeholder stands as typed", () => {
  const text = sameRulesText(
    SAME(3, { kind: "program", programId: 3, name: "{liczba} {program}" }),
    HINTS.sameRules,
  );
  assert.ok(
    text.startsWith(
      "Te trzy reguły masz już w programie „{liczba} {program}”.",
    ),
    text,
  );
});

// Catches the long group's count taking digits and the verb of the rules' form: „jest” with 8 and 12, „są” with 22.
test("a long group names its count in digits, with the verb and the form that the count takes", () => {
  assert.equal(
    longGroupText(8, HINTS.longGroup),
    `W tej grupie jest już 8 reguł.${LONG_TAIL}`,
  );
  assert.equal(
    longGroupText(12, HINTS.longGroup),
    `W tej grupie jest już 12 reguł.${LONG_TAIL}`,
  );
  assert.equal(
    longGroupText(22, HINTS.longGroup),
    `W tej grupie są już 22 reguły.${LONG_TAIL}`,
  );
});

/** A tracker stood in by a case: the hint it stands and a button list the layer presses. */
function stubHints(standing) {
  return {
    standing: () => standing,
    subscribe: () => () => undefined,
    report: () => undefined,
    stood: () => undefined,
    press: () => undefined,
    stepCounter: () => null,
  };
}

/** Draws the layer over a page with the marks given, each an attribute and its value, and runs `body` on it. */
async function onLayer(standing, marks, body) {
  await withPage(async ({ document }) => {
    const gameElement = document.createElement("div");
    document.body.append(gameElement);
    for (const [attribute, value] of marks) {
      const mark = document.createElement("div");
      mark.setAttribute(attribute, value);
      gameElement.append(mark);
    }
    const state = newGame();
    let layer = null;
    await inAct(async () => {
      layer = createTutorialLayer({
        game: {
          get: () => state,
          act: () => undefined,
          hints: stubHints(standing),
        },
        pick: { playPick: () => undefined, stopPick: () => undefined },
        gameElement,
        screen: () => null,
      });
      for (let round = 0; round < 8; round += 1) await Promise.resolve();
    });
    try {
      await body(document);
    } finally {
      await inAct(async () => layer.dispose());
    }
  });
}

/** The frame of a step the layer draws, its text and the labels of its buttons, or null. */
function frameOf(document) {
  const frame = document.querySelector(".tutorial-step");
  if (frame === null) return null;
  return {
    text: frame.textContent,
    buttons: [...frame.querySelectorAll("button")].map((b) => b.textContent),
  };
}

// decision: D-1191 "It changes nothing in the program, and its one button is „Rozumiem”."
// Catches the same-rules hint not drawn at its header, or drawn without its heading, title, text or its one button.
test("the same-rules hint stands at its header with its heading, title, text and „Rozumiem” alone", async () => {
  await onLayer(
    {
      id: "sameRules",
      element: "sameRulesHeader",
      advice: SAME(3, { kind: "program", ...PROGRAM }),
    },
    [["data-tutorial", "sameRulesHeader"]],
    (document) => {
      const frame = frameOf(document);
      assert.notEqual(frame, null, "the step is drawn at the header");
      assert.ok(frame.text.includes("Podpowiedź"));
      assert.ok(frame.text.includes("Te same reguły"));
      assert.ok(
        frame.text.includes(
          `Te trzy reguły masz już w programie „Eksperymenty”.${SAME_TAIL}`,
        ),
      );
      assert.deepEqual(frame.buttons, ["Rozumiem"]);
    },
  );
});

// decision: D-1190 "It changes nothing in the program, and its one button is „Rozumiem”."
// Catches the long-group hint drawn with the wrong count, or its header left without the step.
test("the long-group hint stands at its header with the count in digits and „Rozumiem” alone", async () => {
  await onLayer(
    {
      id: "longGroup",
      element: "longGroupHeader",
      advice: { groupId: 1, count: 22 },
    },
    [["data-tutorial", "longGroupHeader"]],
    (document) => {
      const frame = frameOf(document);
      assert.notEqual(frame, null, "the step is drawn at the header");
      assert.ok(frame.text.includes("Długa grupa"));
      assert.ok(
        frame.text.includes(`W tej grupie są już 22 reguły.${LONG_TAIL}`),
      );
      assert.deepEqual(frame.buttons, ["Rozumiem"]);
    },
  );
});

// Catches a header that carries two names not finding the hint, since the mark may hold several names.
test("a header whose mark names two hints stands the one that stands", async () => {
  await onLayer(
    {
      id: "longGroup",
      element: "longGroupHeader",
      advice: { groupId: 1, count: 8 },
    },
    [["data-tutorial", "sameRulesHeader longGroupHeader"]],
    (document) => {
      const frame = frameOf(document);
      assert.notEqual(frame, null, "the step is drawn at the shared header");
      assert.ok(frame.text.includes("W tej grupie jest już 8 reguł."));
    },
  );
});

// Catches the step drawn with no header on the page to stand at.
test("no header on the page leaves the hint undrawn", async () => {
  await onLayer(
    {
      id: "sameRules",
      element: "sameRulesHeader",
      advice: SAME(3, { kind: "program", ...PROGRAM }),
    },
    [],
    (document) => {
      assert.equal(frameOf(document), null);
    },
  );
});
