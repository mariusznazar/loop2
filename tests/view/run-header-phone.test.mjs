// The header of the screen of a map run in the phone layout (D-515, D-370) on jsdom through
// tests/view/page-document.mjs (D-264): „Pauza” and „Wznów” drawn by their sign alone with their
// word as the name for a reader of the screen, the switch of the pace as in the computer layout, the
// button „⋯” holding „Restart”, the warning of a cut trip plan and „Zakończ”, „Koniec przejścia” in
// the header itself after the end, and the menu closed as the end-of-run window opens. The sizes of
// the controls and the rows of the header are the stylesheet's, which jsdom does not apply (the rule
// Two layouts and one threshold between them), so the browser checks them, and so it checks real
// focus rings. Every comparison is of plain data or of a handful of words (D-268).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  createCharacter,
  send,
  setPaused,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { RunHeader } from "../../dist/browser/view/run-header.js";
import { programFromRules } from "../sim/program-fixture.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const SENT = {
  mapId: "forest",
  // The first character a new game creates takes the id 1.
  characterId: 1,
};
const EXPLORE = [
  { condition: { kind: "always" }, action: { kind: "explore" } },
];
const CUT_PLAN = {
  take: [{ item: "berry", count: 3 }],
  bring: [],
};
const CUT_WARNING =
  "Plan wyprawy wejdzie przycięty: mapa wpuszcza najwyżej 2 sztuk.";

/** A game with a map run of the character „Ala” started under the given program rules. */
function sent() {
  const program = setProgram(
    withEdgeSolved(newKnowingGame()),
    programFromRules(...EXPLORE),
  ).state;
  return send(createCharacter(program, "Ala").state, SENT, 1760000000000).state;
}

/** The same game with its map run ended in death of the given cause at the given minute. */
function dead(state, minute, cause) {
  return {
    ...state,
    run: { ...state.run, minute, death: { minute, cause } },
  };
}

/** The same game with the current copy's trip plan cut by a map that lets 2 pieces in. */
function withCutPlan(state) {
  return setProgram(state, { ...state.run.copy.program, tripPlan: CUT_PLAN })
    .state;
}

/** The controls of the header, each noting in `asked` what it was asked for. */
function controlsNoting(asked, onEnd) {
  return {
    togglePause: () => asked.push(["togglePause"]),
    setPace: (pace) => asked.push(["setPace", pace]),
    restart: () => asked.push(["restart"]),
    end: () => {
      asked.push(["end"]);
      onEnd();
    },
    openWindow: () => asked.push(["openWindow"]),
  };
}

/**
 * Draws the header in a root of its own, told it stands in the phone layout unless `given.phone` says
 * otherwise, even by being left undefined; `show(state, windowOpen)` draws it anew, as the screen
 * does at each tick, `asked` collects what the buttons asked for, and `given.onEnd` is what the
 * result of „Zakończ” does, such as the question of D-173 taking the focus.
 */
async function draw(document, state, given = {}) {
  const { phone, windowOpen, onEnd } = {
    phone: true,
    windowOpen: false,
    onEnd: () => {},
    ...given,
  };
  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);
  const asked = [];
  const controls = controlsNoting(asked, onEnd);
  const show = (next, open = windowOpen) =>
    inAct(() =>
      root.render(
        createElement(RunHeader, {
          state: next,
          controls,
          windowOpen: open,
          phone,
        }),
      ),
    );
  await show(state);
  return { container, asked, show };
}

const header = (container) => container.querySelector(".run-header");
const headerNames = (container) =>
  [...header(container).children].map((child) => child.textContent);
const mainButton = (container) => container.querySelector("button.main");
const moreButton = (container) =>
  container.querySelector(".more-menu > button");
const moreBlock = (container) => container.querySelector(".more-menu-block");
const menuItems = (container) =>
  moreBlock(container) === null ? [] : [...moreBlock(container).children];
const buttonNamed = (container, name) =>
  [...container.querySelectorAll("button")].find((b) => b.textContent === name);
const paceButtons = (container) => [
  ...container.querySelectorAll(".joined-switch button"),
];
const PAUSE_SIGN = "\u275a\u275a";
const RESUME_SIGN = "\u25b6\ufe0e";

/** Runs `body` with the map that lets 2 pieces in, so that the copy's plan of 3 is cut. */
async function onCutMap(body) {
  const map = MAPS.forest;
  MAPS.forest = { ...map, carryIn: 2 };
  try {
    await body();
  } finally {
    MAPS.forest = map;
  }
}

// D-515, D-274. Catches a phone header that keeps the word beside the sign, a sign with no word as
// the button's name, and a pause that no longer asks for the pause.
test("in the phone layout „Pauza” and „Wznów” are drawn by their sign alone, named by their word for a reader of the screen, and still the main button that asks for the pause", async () => {
  // decision: D-515 "The header holds the link „← {imię postaci}”, the map's name, the clock and the bar of the solving condition as in the computer layout (D-311), „Pauza” or „Wznów” as the main button drawn by its icon alone, with its name for a screen reader"
  await withPage(async ({ document }) => {
    const running = sent();
    const { container, asked, show } = await draw(document, running);
    const button = mainButton(container);
    assert.equal(button.textContent, PAUSE_SIGN);
    assert.equal(button.getAttribute("aria-label"), "Pauza");
    assert.equal(button.className, "button main dense");
    await press(button);
    assert.deepEqual(asked, [["togglePause"]]);
    await show(setPaused(running, true).state);
    const resume = mainButton(container);
    assert.equal(resume.textContent, RESUME_SIGN);
    assert.equal(
      resume.textContent.codePointAt(1),
      0xfe0e,
      "the triangle is followed by the selector of the text look",
    );
    assert.equal(resume.getAttribute("aria-label"), "Wznów");
  });
});

// D-396. Catches the phone header leaking into the computer layout: a header not told it stands in the
// phone layout, or told it does not, has the word beside the sign, „Restart” and „Zakończ” in its row
// and no „⋯”.
test("a header not told it stands in the phone layout, or told it does not, stays the computer header, with no „⋯”", async () => {
  await withPage(async ({ document }) => {
    for (const phone of [undefined, false]) {
      const { container } = await draw(document, sent(), { phone });
      assert.equal(mainButton(container).textContent, `${PAUSE_SIGN} Pauza`);
      assert.notEqual(buttonNamed(container, "Restart"), undefined);
      assert.notEqual(buttonNamed(container, "Zakończ"), undefined);
      assert.equal(
        moreButton(container),
        null,
        "no „⋯” in the computer layout",
      );
    }
  });
});

// D-515, D-130. Catches a switch of the pace that the phone layout redraws or drops, and „Restart” or
// „Zakończ” left in the row of the header beside „⋯”.
test("in the phone layout the header holds the link, the map, the clock, the bar, „Pauza”, the switch of the pace and „⋯”, in that order, and „Restart”, the warning and „Zakończ” stand in no other place", async () => {
  // decision: D-515 "The header holds the link „← {imię postaci}”, the map's name, the clock and the bar of the solving condition as in the computer layout (D-311), „Pauza” or „Wznów” as the main button drawn by its icon alone, with its name for a screen reader, the switch of the pace (D-130), and the button „⋯”, which opens a menu holding „Restart”, the warning of a cut trip plan and „Zakończ”."
  await withPage(async ({ document }) => {
    await onCutMap(async () => {
      const { container, asked } = await draw(document, withCutPlan(sent()));
      assert.deepEqual(headerNames(container), [
        "← Ala",
        "Las",
        "Minuta 0",
        "Passa 0/480",
        PAUSE_SIGN,
        "1×2×4×8×16×",
        "⋯",
      ]);
      assert.equal(
        container.querySelector(".joined-switch").children.length,
        5,
        "the switch of the pace has its five buttons",
      );
      await press(paceButtons(container)[2]);
      assert.deepEqual(asked, [["setPace", 4]]);
      assert.equal(buttonNamed(container, "Restart"), undefined);
      assert.equal(buttonNamed(container, "Zakończ"), undefined);
      assert.equal(container.querySelector(".trip-warning"), null);
      assert.equal(container.textContent.includes(CUT_WARNING), false);
    });
  });
});

// D-515. Catches a menu that holds the warning as a button, a warning left out, the actions in another
// order, and a warning drawn where there is none to give.
test("the menu „⋯” holds „Restart”, the warning of a cut trip plan as a line of text in `warning`, and „Zakończ” destructive, in that order; with no cut plan it holds the two buttons", async () => {
  // decision: D-515 "The header holds the link „← {imię postaci}”, the map's name, the clock and the bar of the solving condition as in the computer layout (D-311), „Pauza” or „Wznów” as the main button drawn by its icon alone, with its name for a screen reader, the switch of the pace (D-130), and the button „⋯”, which opens a menu holding „Restart”, the warning of a cut trip plan and „Zakończ”."
  await withPage(async ({ document }) => {
    await onCutMap(async () => {
      const cut = await draw(document, withCutPlan(sent()));
      await press(moreButton(cut.container));
      const items = menuItems(cut.container);
      assert.deepEqual(
        items.map((item) => [item.tagName, item.className, item.textContent]),
        [
          ["BUTTON", "button", "Restart"],
          ["P", "more-menu-line warning", CUT_WARNING],
          ["BUTTON", "button destructive", "Zakończ"],
        ],
      );
      const whole = await draw(document, sent());
      await press(moreButton(whole.container));
      assert.deepEqual(
        menuItems(whole.container).map((item) => item.textContent),
        ["Restart", "Zakończ"],
      );
    });
  });
});

// D-515, D-157. Catches a closed „⋯” that says by its look or its name that a warning waits in the menu.
test("the closed „⋯” looks the same with the warning of a cut trip plan and without it", async () => {
  // decision: D-515 "The header holds the link „← {imię postaci}”, the map's name, the clock and the bar of the solving condition as in the computer layout (D-311), „Pauza” or „Wznów” as the main button drawn by its icon alone, with its name for a screen reader, the switch of the pace (D-130), and the button „⋯”, which opens a menu holding „Restart”, the warning of a cut trip plan and „Zakończ”."
  await withPage(async ({ document }) => {
    await onCutMap(async () => {
      const cut = await draw(document, withCutPlan(sent()));
      const whole = await draw(document, sent());
      assert.equal(
        moreButton(cut.container).outerHTML,
        moreButton(whole.container).outerHTML,
      );
      assert.equal(moreBlock(cut.container), null, "the menu stands closed");
    });
  });
});

// D-515. Catches „Restart” and „Zakończ” that ask for nothing, a menu that stays open over its result,
// and a focus lost: „Restart” leaves the player on the screen, so the focus goes back to „⋯”, and
// „Zakończ” has the question of D-173 take it.
test("a pick of „Restart” asks for the restart, closes the menu and returns the focus to „⋯”; a pick of „Zakończ” asks for the end, closes the menu and leaves the focus to the question", async () => {
  // decision: D-515 "The header holds the link „← {imię postaci}”, the map's name, the clock and the bar of the solving condition as in the computer layout (D-311), „Pauza” or „Wznów” as the main button drawn by its icon alone, with its name for a screen reader, the switch of the pace (D-130), and the button „⋯”, which opens a menu holding „Restart”, the warning of a cut trip plan and „Zakończ”."
  await withPage(async ({ document }) => {
    const question = document.createElement("button");
    question.textContent = "Odrzuć";
    document.body.append(question);
    const { container, asked } = await draw(document, sent(), {
      onEnd: () => question.focus(),
    });
    const more = moreButton(container);
    await press(more);
    await press(menuItems(container)[0]);
    assert.deepEqual(asked, [["restart"]]);
    assert.equal(moreBlock(container), null, "the menu closed");
    assert.equal(document.activeElement, more, "the focus is on „⋯”");
    await press(more);
    await press(menuItems(container)[1]);
    assert.deepEqual(asked, [["restart"], ["end"]]);
    assert.equal(moreBlock(container), null, "the menu closed");
    assert.equal(
      document.activeElement,
      question,
      "the result of „Zakończ” takes the focus, so „⋯” does not take it back",
    );
  });
});

// D-515. Catches a menu that pauses the map run or asks for anything on its opening.
test("an open menu „⋯” asks for nothing and does not pause the map run", async () => {
  // decision: D-515 "The header holds the link „← {imię postaci}”, the map's name, the clock and the bar of the solving condition as in the computer layout (D-311), „Pauza” or „Wznów” as the main button drawn by its icon alone, with its name for a screen reader, the switch of the pace (D-130), and the button „⋯”, which opens a menu holding „Restart”, the warning of a cut trip plan and „Zakończ”."
  await withPage(async ({ document }) => {
    const { container, asked } = await draw(document, sent());
    await press(moreButton(container));
    assert.equal(moreButton(container).getAttribute("aria-expanded"), "true");
    assert.deepEqual(asked, []);
    assert.equal(mainButton(container).textContent, PAUSE_SIGN);
    assert.equal(
      container.querySelector(".run-header-clock").textContent,
      "Minuta 0",
      "the clock does not say „(pauza)”",
    );
  });
});

// D-515, D-311. Catches „Koniec przejścia” put behind „⋯” and a header that keeps the pause or the
// pace after the end.
test("after the end of the map run „Koniec przejścia” stands in the header itself, beside „⋯”, which holds „Restart” and „Zakończ” only", async () => {
  // decision: D-515 "After the end of the map run „Koniec przejścia” stands in the header itself."
  await withPage(async ({ document }) => {
    const { container, asked } = await draw(
      document,
      dead(sent(), 312, "cold"),
    );
    assert.deepEqual(headerNames(container), [
      "← Ala",
      "Las",
      "Minuta 312",
      "Passa 0/480",
      "Koniec przejścia",
      "⋯",
    ]);
    assert.equal(mainButton(container), null, "no pause after the end");
    assert.equal(paceButtons(container).length, 0, "no pace after the end");
    await press(moreButton(container));
    assert.deepEqual(
      menuItems(container).map((item) => item.textContent),
      ["Restart", "Zakończ"],
    );
    await press(moreButton(container));
    await press(buttonNamed(container, "Koniec przejścia"));
    assert.deepEqual(asked, [["openWindow"]]);
  });
});

// D-370. Catches a menu left open under „⋯” after „✕”, which would cover the last image of the scene
// until the player closes it, and a menu that opens again by itself once the window is gone.
test("a menu „⋯” open when the end-of-run window opens is closed, and after „✕” the header stands with „⋯” closed", async () => {
  // decision: D-370 "A menu „⋯” of the header (D-501) that stands open when the window opens closes, so after „✕” the header stands with „⋯” closed and the focus on „Koniec przejścia”."
  await withPage(async ({ document }) => {
    const running = sent();
    const { container, show } = await draw(document, running);
    await press(moreButton(container));
    assert.notEqual(moreBlock(container), null, "the menu stands open");
    const died = dead(running, 312, "cold");
    await show(died, true);
    assert.equal(moreBlock(container), null, "closed as the window opens");
    assert.equal(
      header(container).hidden,
      true,
      "the header is hidden under the window",
    );
    await show(died, false);
    assert.equal(header(container).hidden, false, "shown after „✕”");
    assert.equal(moreBlock(container), null, "the menu stays closed");
    assert.equal(moreButton(container).getAttribute("aria-expanded"), "false");
    assert.notEqual(buttonNamed(container, "Koniec przejścia"), undefined);
    await press(moreButton(container));
    assert.notEqual(moreBlock(container), null, "a click opens it again");
  });
});
