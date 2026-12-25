// The requirement of pieces of an item in the backpack in the bar of the header of the screen of a
// map run (D-133) on jsdom through tests/view/page-document.mjs (D-264): it stands third, after the
// streak and the beaten attacks, as „{Przedmiot} w plecaku {count}/{required}” with the item's name
// from the data and a capital first letter, with its bar, and in the role `positive` once met, as
// the other requirements are. Each case lays it on Las or on Las — głębiej, so that none depends on
// the maps of the data that ask for such pieces, by replacing the solving condition of the map in the
// data for the case and restoring it after. The look is checked in the browser (D-88); every comparison
// is of a handful of words (D-268).
import { assert, inAct, withPage } from "./page-document.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { solvingRequirements } from "../../dist/browser/sim/solving.js";
import {
  requirementShare,
  requirementText,
} from "../../dist/browser/view/status-row.js";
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
const EXPLORE = programFromRules({
  condition: { kind: "always" },
  action: { kind: "explore" },
});
const noControls = {
  togglePause: () => undefined,
  setPace: () => undefined,
  restart: () => undefined,
  end: () => undefined,
  openWindow: () => undefined,
};

/** A game with a map run of „Ala” on Las started under a program that explores. */
function sent() {
  const program = setProgram(withEdgeSolved(newKnowingGame()), EXPLORE).state;
  return send(createCharacter(program, "Ala").state, SENT, 1760000000000).state;
}

/**
 * The same game with the counts of its map run replaced: the streak and the beaten attacks, the pieces
 * in the backpack and the pieces in the gear.
 */
function holding(state, { streak = 0, attacks = 0, pieces = {}, gear = {} }) {
  const { character } = state.run;
  const emptied = Object.fromEntries(
    Object.keys(character.backpack).map((id) => [id, 0]),
  );
  return {
    ...state,
    run: {
      ...state.run,
      streak,
      defeatedAttacks: attacks,
      character: {
        ...character,
        backpack: { ...emptied, ...pieces },
        gear: { ...character.gear, ...gear },
      },
    },
  };
}

/** Runs the body with the solving condition of the map in the data replaced, and restores it after. */
async function onMapAsking(mapId, solving, body) {
  const map = MAPS[mapId];
  MAPS[mapId] = { ...map, solving };
  try {
    await body();
  } finally {
    MAPS[mapId] = map;
  }
}

/** Draws the header in a root of its own; `show(state)` draws it anew from another state. */
async function draw(document, state) {
  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);
  const show = (next) =>
    inAct(() =>
      root.render(
        createElement(RunHeader, {
          state: next,
          controls: noControls,
          windowOpen: false,
        }),
      ),
    );
  await show(state);
  return { container, show };
}

const requirementsOf = (container) => [
  ...container.querySelectorAll(".run-header-requirement"),
];
const textOf = (requirement) =>
  requirement.querySelector(".run-header-requirement-text");
const trackOf = (requirement) =>
  requirement.querySelector(".run-header-requirement-bar");
const fillOf = (requirement) =>
  requirement.querySelector(".run-header-requirement-fill");
const wordsOf = (container) =>
  requirementsOf(container).map((part) => textOf(part).textContent);

/** Puts the game's stylesheets (D-421) into the document; jsdom resolves the cascade, not a custom property. */
function addStylesheet(document) {
  const style = document.createElement("style");
  style.textContent = gameStylesheetText();
  document.head.append(style);
}

const STREAK_AND_STONES = {
  streak: 480,
  backpackItem: { item: "stone", count: 10 },
};

// D-133. Catches the requirement of stone standing before the streak, its words in another form
// („Kamienie 7/10”), the requirement left out and a bar missing beside it.
test("on a map asking a streak and 10 stones the bar holds „Passa 120/480” and after it „Kamień w plecaku 7/10”, each with its bar", async () => {
  // decision: D-133 "During a map run the header shows a bar with numbers for the requirements present in the map's solving condition: „Passa {streak}/{required}” for a streak, „Pokonane napaści {count}/{required}” for beaten attacks and „{Przedmiot} w plecaku {count}/{required}” for pieces of an item in the backpack, such as „Kamień w plecaku {count}/{required}”, in that order when more than one is present"
  await onMapAsking("forest", STREAK_AND_STONES, () =>
    withPage(async ({ document }) => {
      const state = holding(sent(), { streak: 120, pieces: { stone: 7 } });
      const { container } = await draw(document, state);
      assert.deepEqual(wordsOf(container), [
        "Passa 120/480",
        "Kamień w plecaku 7/10",
      ]);
      assert.deepEqual(
        requirementsOf(container).map((part) => [
          trackOf(part) !== null,
          trackOf(part)?.contains(fillOf(part)),
        ]),
        [
          [true, true],
          [true, true],
        ],
      );
    }),
  );
});

test("with the beaten attacks too the pieces stand third, after the streak and the attacks", async () => {
  // decision: D-133 "During a map run the header shows a bar with numbers for the requirements present in the map's solving condition: „Passa {streak}/{required}” for a streak, „Pokonane napaści {count}/{required}” for beaten attacks and „{Przedmiot} w plecaku {count}/{required}” for pieces of an item in the backpack, such as „Kamień w plecaku {count}/{required}”, in that order when more than one is present"
  await onMapAsking(
    "forestDeep",
    {
      streak: 540,
      defeatedAttacks: 2,
      backpackItem: STREAK_AND_STONES.backpackItem,
    },
    () =>
      withPage(async ({ document }) => {
        const state = holding(
          { ...sent(), run: { ...sent().run, mapId: "forestDeep" } },
          { streak: 120, attacks: 1, pieces: { stone: 7 } },
        );
        const { container } = await draw(document, state);
        assert.deepEqual(wordsOf(container), [
          "Passa 120/540",
          "Pokonane napaści 1/2",
          "Kamień w plecaku 7/10",
        ]);
      }),
  );
});

// D-133: the item's name is the data's with a capital first letter. Catches a name written into the
// view for the stone alone.
test("the item's name comes from its data with a capital first letter, whichever the item is", async () => {
  // decision: D-133 "During a map run the header shows a bar with numbers for the requirements present in the map's solving condition: „Passa {streak}/{required}” for a streak, „Pokonane napaści {count}/{required}” for beaten attacks and „{Przedmiot} w plecaku {count}/{required}” for pieces of an item in the backpack, such as „Kamień w plecaku {count}/{required}”, in that order when more than one is present"
  await onMapAsking(
    "forest",
    { backpackItem: { item: "berry", count: 5 } },
    () =>
      withPage(async ({ document }) => {
        const state = holding(sent(), { pieces: { berry: 2 } });
        const { container } = await draw(document, state);
        assert.deepEqual(wordsOf(container), ["Jagoda w plecaku 2/5"]);
      }),
  );
  await onMapAsking(
    "forest",
    { backpackItem: { item: "club", count: 1 } },
    () =>
      withPage(async ({ document }) => {
        const state = holding(sent(), { pieces: { club: 0 } });
        const { container } = await draw(document, state);
        assert.deepEqual(wordsOf(container), ["Tłuk w plecaku 0/1"]);
      }),
  );
});

// D-455: a piece in the gear is no piece of the backpack. Catches the gear counted in the numbers.
test("a piece in the gear is not in the numbers of the bar", async () => {
  // decision: D-455 "The gear is no backpack: a piece in the gear takes no room of the backpack's cap (D-64), is counted by no condition „Zapas poniżej” and by no badge of the backpack on the screen of a map run (D-311)"
  await onMapAsking(
    "forest",
    { backpackItem: { item: "stick", count: 5 } },
    () =>
      withPage(async ({ document }) => {
        const state = holding(sent(), {
          pieces: { stick: 2 },
          gear: { mainHand: "stick" },
        });
        assert.equal(state.run.character.gear.mainHand, "stick");
        const { container } = await draw(document, state);
        assert.deepEqual(wordsOf(container), ["Patyk w plecaku 2/5"]);
      }),
  );
});

// D-133: the fill is as long as the share of the count in the number required, never more
// than whole.
test("the fill of the bar of the pieces is as long as the share of the pieces in the number required, and whole above it", async () => {
  await onMapAsking("forest", STREAK_AND_STONES, () =>
    withPage(async ({ document }) => {
      const { container, show } = await draw(
        document,
        holding(sent(), { pieces: { stone: 7 } }),
      );
      const share = () =>
        fillOf(requirementsOf(container)[1]).style.getPropertyValue("--share");
      assert.equal(share(), "0.7");
      await show(holding(sent(), { pieces: { stone: 14 } }));
      assert.equal(share(), "1");
      await show(holding(sent(), { pieces: { stone: 0 } }));
      assert.equal(share(), "0");
    }),
  );
});

// D-133: through the real stylesheet. Met, the requirement of pieces has its name,
// numbers and fill in `positive` while the streak beside it, unmet, stays in `text`; unmet, it is as
// the streak is. Catches the role set for the streak alone and one set for the pieces never.
test("a requirement of pieces not met stands in text on a track in highlight, a met one in positive, the streak beside it as its own count has it", async () => {
  // decision: D-133 "A requirement that is met shows its name, its numbers and the fill of its bar in the role `positive`"
  await onMapAsking("forest", STREAK_AND_STONES, () =>
    withPage(async ({ document, window }) => {
      addStylesheet(document);
      const style = (element) => window.getComputedStyle(element);
      const { container, show } = await draw(
        document,
        holding(sent(), { streak: 120, pieces: { stone: 9 } }),
      );
      const unmet = requirementsOf(container)[1];
      assert.equal(style(trackOf(unmet)).backgroundColor, "var(--highlight)");
      assert.equal(style(fillOf(unmet)).backgroundColor, "var(--text)");
      assert.equal(style(textOf(unmet)).color, "var(--text)");
      assert.equal(unmet.classList.contains("positive"), false);
      await show(holding(sent(), { streak: 120, pieces: { stone: 10 } }));
      const [streak, met] = requirementsOf(container);
      assert.equal(style(trackOf(met)).backgroundColor, "var(--highlight)");
      assert.equal(style(fillOf(met)).backgroundColor, "var(--positive)");
      assert.equal(style(textOf(met)).color, "var(--positive)");
      assert.equal(met.classList.contains("positive"), true);
      assert.equal(streak.classList.contains("positive"), false);
      assert.equal(style(fillOf(streak)).backgroundColor, "var(--text)");
      assert.equal(style(textOf(streak)).color, "var(--text)");
    }),
  );
});

// D-133: the bar stands after the end, at the stopped minute, with the count as it stands then.
test("after a death the bar of the pieces stands with the pieces the backpack held then", async () => {
  // decision: D-133 "A requirement that is met shows its name, its numbers and the fill of its bar in the role `positive`, and the bar stands on the screen after the end of the map run too, on the state of its stopped game minute and with the streak as it stands then, such as „Passa 0/480” after a death of cold"
  await onMapAsking("forest", STREAK_AND_STONES, () =>
    withPage(async ({ document }) => {
      const running = holding(sent(), { streak: 120, pieces: { stone: 7 } });
      const { container, show } = await draw(document, running);
      const died = holding(
        {
          ...running,
          run: {
            ...running.run,
            minute: 312,
            death: { minute: 312, cause: "cold" },
          },
        },
        { streak: 0, pieces: { stone: 7 } },
      );
      await show(died);
      assert.deepEqual(wordsOf(container), [
        "Passa 0/480",
        "Kamień w plecaku 7/10",
      ]);
    }),
  );
});

// The words and the share of a requirement of pieces, from the function that gives them.
test("requirementText and requirementShare give the words and the share of a requirement of pieces from its item and counts", () => {
  // decision: D-133 "During a map run the header shows a bar with numbers for the requirements present in the map's solving condition: „Passa {streak}/{required}” for a streak, „Pokonane napaści {count}/{required}” for beaten attacks and „{Przedmiot} w plecaku {count}/{required}” for pieces of an item in the backpack, such as „Kamień w plecaku {count}/{required}”, in that order when more than one is present"
  const run = holding(sent(), { pieces: { stone: 3 } }).run;
  const map = { ...MAPS.forest, solving: STREAK_AND_STONES };
  const [, stones] = solvingRequirements(run, map);
  assert.equal(requirementText(stones), "Kamień w plecaku 3/10");
  assert.equal(requirementShare(stones), 0.3);
});
