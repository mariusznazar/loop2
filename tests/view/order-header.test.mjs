// The requirement of pieces made on the map in the bar of the header of the screen of a map run
// (D-133) on jsdom through tests/view/page-document.mjs (D-264): it stands after the other
// requirements as „Zrobione tutaj: {przedmiot} {zrobione}/{ile}”, or with the kit's name from the
// data for several items. No map of the data holds an order, so each case lays one on Las. The look
// is checked in the browser (D-88); every comparison is of a handful of words (D-268).
import { assert, inAct, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import {
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { RunHeader } from "../../dist/browser/view/run-header.js";
import { withLaidMap } from "../sim/laid-map.mjs";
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
const made = (kind) => ({ ...pieceOfKind(kind), madeHere: true });
const hatchets = (count) => ({
  madeHere: { items: [{ item: "stoneHatchet", count }] },
});
const KIT = {
  madeHere: {
    items: ["fiberCap", "fiberTunic", "fiberLeggings"].map((item) => ({
      item,
      count: 1,
    })),
    kit: { name: "komplet", many: "ubrań z włókna" },
  },
};

/** A game with a map run of „Ala” on Las started under a program that explores. */
function sent() {
  const program = setProgram(withEdgeSolved(newKnowingGame()), EXPLORE).state;
  return send(createCharacter(program, "Ala").state, SENT, 1760000000000).state;
}

/** The game whose map run holds `pieces` in the backpack, with its `fields` replaced. */
function holding(pieces, fields = {}) {
  const state = sent();
  const { character } = state.run;
  const backpack = Object.fromEntries(
    Object.keys(character.backpack).map((id) => [id, 0]),
  );
  for (const piece of pieces) backpack[piece.kind] += 1;
  return {
    ...state,
    run: {
      ...state.run,
      ...fields,
      character: { ...character, backpack, backpackPieces: pieces },
    },
  };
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

const barsOf = (container) =>
  [...container.querySelectorAll(".run-header-requirement")].map((part) => ({
    words: part.querySelector(".run-header-requirement-text").textContent,
    share: part
      .querySelector(".run-header-requirement-fill")
      .style.getPropertyValue("--share"),
    met: part.classList.contains("positive"),
  }));

/** Runs the body with a page while Las asks `solving`. */
const onOrder = (solving, body) => () =>
  withLaidMap("forest", { solving }, () => withPage(body));

test(
  "the bar of the order stands after the streak and the attacks with the item's name in small letters",
  onOrder(
    { streak: 480, defeatedAttacks: 2, ...hatchets(3) },
    async ({ document }) => {
      // decision: D-133 "For pieces of an item made on the map (D-136) the header shows, after the other bars, „Zrobione tutaj: {przedmiot} {count}/{required}”, such as „Zrobione tutaj: toporek 2/3”."
      const state = holding(
        [
          made("stoneHatchet"),
          made("stoneHatchet"),
          pieceOfKind("stoneHatchet"),
        ],
        { streak: 120 },
      );
      const { container } = await draw(document, state);
      assert.deepEqual(
        barsOf(container).map(({ words }) => words),
        [
          "Passa 120/480",
          "Pokonane napaści 0/2",
          "Zrobione tutaj: toporek 2/3",
        ],
      );
    },
  ),
);

test(
  "a surplus of one item shows the real number on a full bar in the role of a met requirement",
  onOrder(hatchets(4), async ({ document }) => {
    const five = [1, 2, 3, 4, 5].map(() => made("stoneHatchet"));
    const { container } = await draw(document, holding(five));
    assert.deepEqual(barsOf(container), [
      { words: "Zrobione tutaj: toporek 5/4", share: "1", met: true },
    ]);
  }),
);

test(
  "a kit shows one bar with its name from the data, each item counted up to its number",
  onOrder(KIT, async ({ document }) => {
    // decision: D-133 "Where the condition asks for several items made there, the header shows one bar for them all, named in the map's data, such as „Zrobione tutaj: komplet 1/3”, its count the sum of the pieces of each item up to the number asked of that item."
    const caps = [made("fiberCap"), made("fiberCap")];
    const { container } = await draw(document, holding(caps));
    const [bar, ...others] = barsOf(container);
    assert.equal(others.length, 0);
    assert.deepEqual(
      [bar.words, bar.met],
      ["Zrobione tutaj: komplet 1/3", false],
    );
    assert.ok(Math.abs(Number(bar.share) - 1 / 3) < 1e-9);
  }),
);

test(
  "the bar of the order stands after a completion and after a death with the pieces of the last minute",
  onOrder(hatchets(3), async ({ document }) => {
    const two = [made("stoneHatchet"), made("stoneHatchet")];
    const { container, show } = await draw(document, holding(two));
    for (const end of [
      { completion: { minute: 7 } },
      { death: { minute: 7, cause: "cold" } },
    ]) {
      await show(holding(two, { minute: 7, ...end }));
      assert.deepEqual(
        barsOf(container).map(({ words }) => words),
        ["Zrobione tutaj: toporek 2/3"],
      );
    }
  }),
);
