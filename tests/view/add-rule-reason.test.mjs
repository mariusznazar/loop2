// The reason at the disabled „Dodaj regułę z tym” (D-313, D-44): in the band of a discovery
// (discovery-band.tsx) and in the end-of-run window (end-window.tsx), on jsdom through
// tests/view/page-document.mjs (D-264). While the button is disabled because the copy holds no rule
// group, a reason stands under the row of the band's buttons and in the window, and the button names
// it with `aria-describedby`; while the button is enabled no reason stands. The texts are those the
// task gives (To do 5), which the game's data hold (ADD_RULE_REASON, sim/data/hints.ts). These cases
// fail until the band and the window draw the reason (Slice 16). Every comparison is of plain data or
// of a handful of words (D-268).
import { assert, inAct, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { ADD_RULE_REASON } from "../../dist/browser/sim/data/hints.js";
import {
  advanceMinutes,
  createCharacter,
  newGame,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { DiscoveryBand } from "../../dist/browser/view/discovery-band.js";
import { EndWindow } from "../../dist/browser/view/end-window.js";
import { programFromRules } from "../sim/program-fixture.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const REAL_MS = 1760000000000;
// A real time whose seed lays berries and moss, but no sticks, on the entrance tile.
const CHILL_MS = 1760000000003;
// The texts the task gives for the reason, written out from To do 5 (D-73).
const BAND_REASON =
  "Program nie ma grupy reguł — dodaj ją przyciskiem „+ dodaj grupę”.";
const WINDOW_REASON =
  "Program nie ma grupy reguł — zamknij okno i dodaj ją przyciskiem „+ dodaj grupę”.";
// The value of `Node.DOCUMENT_POSITION_FOLLOWING`: the other node comes after this one.
const FOLLOWING = 4;
// The discovery the end-of-run window names: one action, explore, and nothing else.
const DISCOVERED = {
  trees: [],
  actions: ["explore"],
  conditions: [],
  items: [],
  creatures: [],
};

/** Ala sent to Las under the program of a new knowing game, the map run running. */
const RUNNING = send(
  createCharacter(
    setProgram(withEdgeSolved(newKnowingGame()), programFromRules()).state,
    "Ala",
  ).state,
  { mapId: "forest", characterId: 1 },
  REAL_MS,
).state;

/** The map run of RUNNING ended in a death by cold at game minute 312, its resurrection used. */
const ENDED = {
  ...RUNNING,
  run: {
    ...RUNNING.run,
    minute: 312,
    death: { minute: 312, cause: "cold" },
    deathSettlement: { kind: "resurrectionUsed", usesSpent: 1 },
    longestStreak: 116,
  },
};

/**
 * The game stopped at the first chill, game minute 84, where the game wrote its rule and the band
 * stands: a new game with Ala sent to Las at a real time whose seed lays berries and moss on the
 * entrance tile (as discovery-band.test.mjs sets it).
 */
function chilled() {
  const state = advanceMinutes(
    send(
      createCharacter(withEdgeSolved(newGame()), "Ala").state,
      { mapId: "forest", characterId: 1 },
      CHILL_MS,
    ).state,
    100,
  ).state;
  assert.equal(
    state.run.minute,
    84,
    "precondition: stopped at the first chill",
  );
  return state;
}

/** The same game with the groups of its map run's copy replaced by `groups`. */
function withGroups(state, groups) {
  return {
    ...state,
    run: {
      ...state.run,
      copy: {
        ...state.run.copy,
        program: { ...state.run.copy.program, groups },
      },
    },
  };
}

/** Draws the band in a root of its own; `show(state)` draws it anew from another state. */
async function drawBand(document, state) {
  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);
  const props = { onAddRule: () => undefined, onResume: () => undefined };
  const show = (next) =>
    inAct(() =>
      root.render(createElement(DiscoveryBand, { state: next, ...props })),
    );
  await show(state);
  return { container, show };
}

/** Draws the end-of-run window in a root of its own; `show(state)` draws it anew. */
async function drawWindow(document, state) {
  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);
  const controls = {
    close: () => undefined,
    restart: () => undefined,
    end: () => undefined,
    openMap: () => undefined,
    addRule: () => undefined,
  };
  const show = (next) =>
    inAct(() =>
      root.render(
        createElement(EndWindow, { state: next, lastMinutes: [], controls }),
      ),
    );
  await show(state);
  return { container, show };
}

const buttonNamed = (container, name) => {
  const found = [...container.querySelectorAll("button")].find(
    (button) => button.textContent === name,
  );
  assert.ok(found, `the button ${name} stands`);
  return found;
};

/** The text of the element the button names with `aria-describedby`, or null where it names none. */
function reasonOf(document, button) {
  const id = button.getAttribute("aria-describedby");
  if (id === null) return null;
  const element = document.getElementById(id);
  assert.ok(element, "the element named by aria-describedby stands");
  return element.textContent;
}

/** Whether some element of `container` holds the words of `reason` alone. */
const someReasonOn = (container, reason) =>
  [...container.querySelectorAll("*")].some(
    (element) => element.textContent === reason,
  );

// Catches a band that disables „Dodaj regułę z tym” with nothing at it that says why, a reason that
// stands beside the buttons instead of under them, and one that is not named by the button.
test("in the band, while Dodaj regułę z tym is disabled for a copy with no rule group, a reason stands under the buttons and the button names it", async () => {
  // decision: D-313 "Where the copy holds no rule group, the button is disabled."
  // decision: D-313 "Wherever the button is disabled, in the band or in the end-of-run window, a reason for it stands at the button for as long as it is disabled, its words in the game's data (D-18)."
  await withPage(async ({ document }) => {
    assert.equal(
      ADD_RULE_REASON.band,
      BAND_REASON,
      "precondition: the game's data hold the reason of the band",
    );
    const bare = withGroups(chilled(), []);
    assert.deepEqual(
      bare.run.copy.program.groups,
      [],
      "precondition: the copy holds no rule group",
    );
    const { container } = await drawBand(document, bare);
    const add = buttonNamed(container, "Dodaj regułę z tym");
    assert.equal(add.disabled, true, "precondition: the button is disabled");
    assert.equal(
      reasonOf(document, add),
      BAND_REASON,
      "the reason of the band, named by the button",
    );
    const reason = document.getElementById(
      add.getAttribute("aria-describedby"),
    );
    assert.equal(add.contains(reason), false, "the reason stands beside it");
    assert.ok(
      add.compareDocumentPosition(reason) & FOLLOWING,
      "the reason stands after the button Dodaj regułę z tym",
    );
    assert.ok(
      buttonNamed(container, "Wznów").compareDocumentPosition(reason) &
        FOLLOWING,
      "the reason stands under the row of the buttons, after Wznów too",
    );
  });
});

// Catches a reason drawn while the band's button is enabled, which the player would read as a
// refusal where the rule can be added.
test("in the band, no reason stands while Dodaj regułę z tym is enabled", async () => {
  // decision: D-313 "Wherever the button is disabled, in the band or in the end-of-run window, a reason for it stands at the button for as long as it is disabled, its words in the game's data (D-18)."
  await withPage(async ({ document }) => {
    const { container } = await drawBand(document, chilled());
    const add = buttonNamed(container, "Dodaj regułę z tym");
    assert.equal(add.disabled, false, "precondition: the button is enabled");
    assert.equal(reasonOf(document, add), null, "no reason named");
    assert.equal(someReasonOn(container, BAND_REASON), false, "no reason on");
  });
});

// Catches the end-of-run window naming its button with the band's reason, which says to add a group
// where the window covers the place of the band, and a window that leaves the disabled button
// without its reason.
test("in the end-of-run window, while Dodaj regułę z tym is disabled for a copy with no rule group, a reason stands that says to close the window, and the button names it", async () => {
  // decision: D-313 "Where the copy holds no rule group, the button is disabled."
  // decision: D-313 "Wherever the button is disabled, in the band or in the end-of-run window, a reason for it stands at the button for as long as it is disabled, its words in the game's data (D-18)."
  await withPage(async ({ document }) => {
    const bare = withGroups(ENDED, []);
    const { container } = await drawWindow(document, {
      ...bare,
      discovery: DISCOVERED,
    });
    const add = buttonNamed(container, "Dodaj regułę z tym");
    assert.equal(add.disabled, true, "precondition: the button is disabled");
    assert.equal(
      reasonOf(document, add),
      WINDOW_REASON,
      "the reason of the window, named by the button",
    );
  });
});

// Catches the window drawing a reason while its button is enabled.
test("in the end-of-run window, no reason stands while Dodaj regułę z tym is enabled", async () => {
  // decision: D-313 "Wherever the button is disabled, in the band or in the end-of-run window, a reason for it stands at the button for as long as it is disabled, its words in the game's data (D-18)."
  await withPage(async ({ document }) => {
    const { container } = await drawWindow(document, {
      ...ENDED,
      discovery: DISCOVERED,
    });
    const add = buttonNamed(container, "Dodaj regułę z tym");
    assert.equal(add.disabled, false, "precondition: the button is enabled");
    assert.equal(reasonOf(document, add), null, "no reason named");
    assert.equal(someReasonOn(container, WINDOW_REASON), false, "no reason on");
  });
});
