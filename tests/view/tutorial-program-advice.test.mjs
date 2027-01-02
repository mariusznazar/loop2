// The hints about the layout of a program at a closed editing (D-1190, D-1191, D-1192): the program panel reports
// what its program invites, the tracker chooses one hint and the layer draws it at the header of the group. The
// real store, tracker, layer and panel run together on jsdom through tests/view/page-document.mjs (D-264); where
// the frame lies is the browser's (D-88).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { mock, test } from "node:test";
import {
  createCharacter,
  newGame,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { HINTS } from "../../dist/browser/sim/data/hints.js";
import { createProgram, editProgram } from "../../dist/browser/sim/programs.js";
import { createProgramPanel } from "../../dist/browser/view/program-panel.js";
import { createStateStore } from "../../dist/browser/view/state-store.js";
import { createTutorialLayer } from "../../dist/browser/view/tutorial-layer.js";
import { withEdgeSolved } from "../sim/understanding-fixture.mjs";

const CLOCK_MS = 1_760_000_000_000;
const LAYOUT_HINTS = ["sharedCondition", "sameRules", "longGroup"];
const ALWAYS = { kind: "always" };
const FEW_STICKS = { kind: "itemBelow", item: "stick", value: 5 };

/** A rule numbered `id` whose action is told from the others by `value`, so no two rules say the same. */
const rule = (id, value, condition = ALWAYS) => ({
  id,
  condition,
  action: { kind: "gather", resource: "stick" },
  ...(value === undefined
    ? {}
    : { condition: { kind: "itemBelow", item: "stick", value } }),
});

/** Rules numbered from `first`, one for each of `values`. */
const rules = (first, values) =>
  values.map((value, index) => rule(first + index, value));

const program = (...groups) => ({
  tripPlan: { take: [], bring: [] },
  nextGroupId: 100,
  nextRuleId: 1000,
  groups: groups.map(([id, name, held]) => ({
    id,
    name,
    condition: ALWAYS,
    rules: held,
  })),
});

/** Eight rules that share no condition and no action with one another. */
const EIGHT = [1, 2, 3, 4, 5, 6, 7, 8];
const THREE = [11, 12, 13];
/** Nine rules that say none of what the eight say. */
const NINE = [21, 22, 23, 24, 25, 26, 27, 28, 29];
/** Rules 0 to 2 that share a condition, so the group invites „Wspólny warunek” too. */
const SHARING = [0, 1, 2].map((offset) =>
  rule(60 + offset, undefined, FEW_STICKS),
);

/** Ala whose map program 1 is `content`, with each further program of `others` as `[kind, content]` after it. */
function game(content, others = []) {
  let state = createCharacter(withEdgeSolved(newGame()), "Ala").state;
  // Every other hint counts as shown, so none of them stands before the ones the cases are about (D-526).
  const shown = Object.keys(HINTS).filter((id) => !LAYOUT_HINTS.includes(id));
  state = { ...state, hints: { shown, restored: false } };
  state = setProgram(state, content).state;
  for (const [kind, other, name] of others) {
    const id = state.nextProgramId;
    state = createProgram(state, kind).state;
    state = editProgram(state, id, other).state;
    state = {
      ...state,
      programs: state.programs.map((saved) =>
        saved.id === id && name !== undefined ? { ...saved, name } : saved,
      ),
    };
  }
  return state;
}

/** Does `action`, then gives the page's continuations their turns, all inside React's act. */
function doing(action) {
  return inAct(async () => {
    await action();
    for (let round = 0; round < 8; round += 1) await Promise.resolve();
  });
}

const frameOf = (document) => document.querySelector(".tutorial-step");
const textOf = (document) => frameOf(document)?.textContent ?? "";

/**
 * Runs `body` with a store on `state`, the layer over an element that holds the program panel of `mode`, and the
 * panel's edits made in the store. `shown` is the saved program the panel of Programy shows.
 */
async function onPanel(state, body, { mode = "programs", shown = 1 } = {}) {
  await withPage(async ({ document }) => {
    mock.timers.enable({ apis: ["setInterval", "setTimeout"] });
    const date = mock.method(Date, "now", () => CLOCK_MS);
    const now = mock.method(globalThis.performance, "now", () => 0);
    const store = createStateStore({
      state,
      revision: 0,
      client: {
        saveGame: () => Promise.resolve({ kind: "saved", revision: 1 }),
      },
      onConflict: () => undefined,
      onOutdated: () => undefined,
      onSignedOut: () => undefined,
      onTaken: () => undefined,
      onReading: () => undefined,
    });
    const gameElement = document.createElement("div");
    document.body.append(gameElement);
    const screen =
      mode === "run"
        ? { kind: "run", characterId: 1 }
        : { kind: "programs", programId: shown };
    const edit = (change) => {
      store.act((take) => take(change(store.get())));
      panel.update(store.get(), []);
    };
    const panel = createProgramPanel(
      {
        editCopy: (content) =>
          edit((current) => ({
            state: {
              ...current,
              run: {
                ...current.run,
                copy: { ...current.run.copy, program: content },
              },
            },
            events: [],
          })),
        editProgram: (id, content) =>
          edit((current) => editProgram(current, id, content)),
        hints: store.hints,
      },
      mode,
    );
    gameElement.append(panel.element);
    let layer = null;
    try {
      await doing(() => {
        layer = createTutorialLayer({
          game: store,
          gameElement,
          screen: () => screen,
        });
        store.hints.moved(screen, true);
        panel.update(store.get(), []);
        if (mode !== "run") panel.showProgram(shown);
      });
      const click = async (selector) => {
        const target = panel.element.querySelector(selector);
        assert.ok(target, `${selector} stands`);
        await doing(() => target.click());
      };
      const button = async (name) => {
        const target = [...document.querySelectorAll("button")].find(
          (each) =>
            each.textContent === name ||
            each.getAttribute("aria-label") === name,
        );
        assert.ok(target, `the button ${name} stands`);
        await doing(() => press(target));
      };
      /** Opens the editing of the rule numbered `id` and closes it with „Gotowe”. */
      const reopen = async (id) => {
        await click(`[data-rule="${id}"]`);
        await button("Gotowe");
      };
      const change = (content) =>
        doing(() => edit((current) => editProgram(current, shown, content)));
      await body({
        store,
        document,
        panel,
        click,
        button,
        reopen,
        change,
      });
    } finally {
      if (layer !== null) await doing(() => layer.dispose());
      await doing(() => panel.dispose());
      store.dispose();
      mock.timers.reset();
      date.mock.restore();
      now.mock.restore();
    }
  });
}

const LONG = program([1, "Długa", rules(10, EIGHT)]);
const marked = (document, name) =>
  [...document.querySelectorAll(`[data-tutorial~="${name}"]`)].map((element) =>
    element.closest("[data-group]").getAttribute("data-group"),
  );

// decision: D-1190 "When an editing of a program rule or of a rule group closes (D-288) and a rule group of the program on the screen holds at least eight program rules, a use of a function (D-1141) counted as one, a step of the tutorial (D-482) advises splitting that group so that the program acts as before: a new rule group with the same condition right below it, and the last rules moved there in the same order."
// decision: D-1190 "The step stands on the screen of a map run and on Programy alike, on Programy also while no map run goes on, and it stops no map run."
// decision: D-407 "The game state lives in a store outside React and the state of the screen Przejście, which is the question „Zapisać, odrzucić, wrócić?” and the end-of-run window, in a module of its own outside React; memory several screens share is a memory of the page, given to the factories of the screens and read through `useSyncExternalStore`"
// Catches the hint raised at an entry to the screen, or by an edit that closes no editing, as a drag is.
test("the hint of a long group comes at a closed editing, not at the entry nor at a change with no editing", () =>
  onPanel(game(LONG), async ({ document, reopen, change }) => {
    assert.equal(frameOf(document), null, "no hint at the entry");
    await change(program([1, "Długa", rules(10, [...EIGHT, 9])]));
    assert.equal(
      frameOf(document),
      null,
      "no hint at a change with no editing",
    );
    await reopen(11);
    assert.match(textOf(document), /Długa grupa/);
    assert.match(textOf(document), /W tej grupie jest już 9 reguł\./);
    assert.deepEqual(marked(document, "longGroupHeader"), ["1"]);
  }));

// Catches the hint staying at its old text, or at a group that no longer fits, and one that stays where none fits.
test("the hint moves to the next long group with its text, and goes where none fits", () =>
  onPanel(
    game(program([1, "A", rules(10, EIGHT)], [2, "B", rules(30, NINE)])),
    async ({ document, reopen, change }) => {
      await reopen(11);
      assert.match(textOf(document), /już 8 reguł/);
      await change(program([2, "B", rules(30, NINE)]));
      assert.match(textOf(document), /już 9 reguł/);
      assert.deepEqual(marked(document, "longGroupHeader"), ["2"]);
      await change(program([2, "B", rules(30, [1, 2])]));
      assert.equal(frameOf(document), null);
    },
  ));

// decision: D-1192 "One closing of an editing of a program rule or of a rule group (D-288) brings at most one hint about the layout of the program, the first that fits in this order: the common condition (D-810), the same rules in a second place (D-1191), the long rule group (D-1190)."
// decision: D-1192 "The moment of a hint that gives way does not begin at that closing: it waits for the next closing of an editing and not in the order of hints that wait (D-526)."
// decision: D-1192 "A hint already shown is passed over in that order."
// decision: D-1190 "It comes once in a game and again only after the player brings the hints back (D-280)."
// decision: D-1191 "It comes once in a game and again only after the player brings the hints back (D-280)."
// Catches two hints of one closing, a wrong order, and a hint already shown taking the place of the next.
test("each closing brings one hint, the common condition first, then the same rules, then the long group", () =>
  onPanel(
    game(
      program(
        [1, "Wspólne", SHARING],
        [2, "Powtórki", rules(20, THREE)],
        [3, "Zapasy", rules(30, THREE)],
        [4, "Długa", rules(40, EIGHT)],
      ),
    ),
    async ({ document, store, reopen, button }) => {
      const stands = (title) =>
        assert.match(textOf(document), new RegExp(title));
      await reopen(61);
      stands("Wspólny warunek");
      await button("Rozumiem");
      assert.equal(frameOf(document), null, "none without the next closing");
      await reopen(61);
      stands("Te same reguły");
      assert.match(textOf(document), /masz już w grupie „Zapasy”/);
      await button("Rozumiem");
      await reopen(61);
      stands("Długa grupa");
      await button("Rozumiem");
      await reopen(61);
      assert.equal(frameOf(document), null, "each comes once");
      assert.deepEqual(
        LAYOUT_HINTS.filter((id) => store.get().hints.shown.includes(id)),
        LAYOUT_HINTS,
      );
      await doing(() => store.hints.restore());
      stands("Długa grupa");
    },
  ));

// decision: D-1190 "When an editing of a program rule or of a rule group closes (D-288) and a rule group of the program on the screen holds at least eight program rules, a use of a function (D-1141) counted as one, a step of the tutorial (D-482) advises splitting that group so that the program acts as before: a new rule group with the same condition right below it, and the last rules moved there in the same order."
// decision: D-1191 "When an editing of a program rule or of a rule group closes (D-288) and all the program rules of a rule group of the program on the screen, at least three, stand in a second place too, directly one after another, in the same order, with the same conditions and actions"
// decision: D-1192 "One closing of an editing of a program rule or of a rule group (D-288) brings at most one hint about the layout of the program, the first that fits in this order: the common condition (D-810), the same rules in a second place (D-1191), the long rule group (D-1190)."
// Catches a closing of a rule group's editing that brings no hint, or more than one.
test("the closing of a rule group's editing brings the hints too, one at each", () =>
  onPanel(
    game(
      program(
        [2, "Powtórki", rules(20, THREE)],
        [3, "Zapasy", rules(30, THREE)],
        [4, "Długa", rules(40, EIGHT)],
      ),
    ),
    async ({ document, click, button }) => {
      const reopenGroup = async () => {
        await click('[data-group="2"] .rule-list-header');
        await button("Gotowe");
      };
      await reopenGroup();
      assert.match(textOf(document), /Te same reguły/);
      await button("Rozumiem");
      await reopenGroup();
      assert.match(textOf(document), /Długa grupa/);
    },
  ));

// Catches a closing that takes the standing hint away for one earlier in the order.
test("a closing leaves the hint that stands while it fits", () =>
  onPanel(game(LONG), async ({ document, reopen, change }) => {
    await reopen(11);
    assert.match(textOf(document), /Długa grupa/);
    await change(
      program([2, "Wspólne", SHARING], [1, "Długa", rules(10, EIGHT)]),
    );
    await reopen(11);
    assert.match(textOf(document), /Długa grupa/);
  }));

// decision: D-1191 "The second place is any part of a rule group in another program of the player of the same kind (D-991) or in another rule group of the same program, whatever the conditions of the two groups, and the saved program from which the copy on the screen comes is no other program."
// Catches a camp program compared with a map one, and the camp program getting no hint at all.
test("a camp program is compared with camp programs alone", () => {
  // „Zjedz” is an action of the camp too, so one content stands in a map program and a camp program.
  const eating = [10, 11, 12].map((id) => ({
    id,
    condition: ALWAYS,
    action: { kind: "eat", item: "berry" },
  }));
  const held = program([1, "", eating]);
  const state = game(program([1, "", rules(10, [50])]), [
    ["map", held, "Na mapę"],
    ["camp", held, "Kuchnia"],
    ["camp", held, "Spiżarnia"],
  ]);
  return onPanel(
    state,
    async ({ document, reopen }) => {
      await reopen(11);
      assert.match(textOf(document), /masz już w programie „Spiżarnia”/);
      assert.doesNotMatch(textOf(document), /zapisz program/);
    },
    { shown: 3 },
  );
});

// decision: D-1191 "The step stands on the screen of a map run and on Programy alike, on Programy also while no map run goes on, and it stops no map run."
// Catches the origin of the copy named as another program, the words of the screen Programy said of the copy, and a
// map run paused by the hint.
test("the copy of a map run is not compared with its origin, takes the words of the copy and goes on", async () => {
  const held = program([1, "", rules(10, THREE)]);
  const running = (state) =>
    send(state, { mapId: "forest", characterId: 1 }, CLOCK_MS).state;
  await onPanel(
    running(game(held)),
    async ({ document, reopen }) => {
      await reopen(11);
      assert.equal(frameOf(document), null, "the origin is no other program");
    },
    { mode: "run" },
  );
  await onPanel(
    running(game(held, [["map", held, "Eksperymenty"]])),
    async ({ document, store, reopen }) => {
      await reopen(11);
      assert.match(
        textOf(document),
        /w programie „Eksperymenty”\..*zapisz program, a potem wstaw/,
      );
      assert.equal(store.get().paused, false);
    },
    { mode: "run" },
  );
});

// Catches a name the player typed replaced by the character's name, or hiding the hint where no name is known.
test("a name the player typed stands as typed, a place of the game's own words included", () => {
  const held = program([1, "", rules(10, THREE)]);
  return onPanel(
    game(held, [["map", held, "{imię} i {liczba}"]]),
    async ({ document, reopen }) => {
      await reopen(11);
      assert.ok(
        textOf(document).includes("w programie „{imię} i {liczba}”"),
        textOf(document),
      );
    },
  );
});

// Catches one header carrying only one of the two hints' marks.
test("a header that both hints speak of carries both marks", () => {
  const held = program([1, "Obie", rules(10, EIGHT)]);
  return onPanel(
    game(held, [["map", held, "Druga"]]),
    async ({ document, reopen }) => {
      await reopen(11);
      assert.match(textOf(document), /Te same reguły/);
      assert.deepEqual(marked(document, "longGroupHeader"), ["1"]);
      assert.deepEqual(marked(document, "sameRulesHeader"), ["1"]);
    },
  );
});
