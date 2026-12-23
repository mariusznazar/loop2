// What the screen Mapy says of an order and of the items that do not go in (D-133, D-187, D-188,
// D-327): the bars of „Cel” and the sentence under them, the sentence of the list in „Odbiera”, and the
// fact of a map's row in the lists, on jsdom through tests/view/page-document.mjs (D-264). No map of
// the data holds an order or a list, so each case lays them on Las. The look is checked in the browser
// (D-88).
import { assert, inAct, withPage } from "./page-document.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { test } from "node:test";
import { createCharacter, newGame } from "../../dist/browser/sim/game.js";
import { catalogLines } from "../../dist/browser/view/catalog-lines.js";
import { createMapsScreen } from "../../dist/browser/view/maps-screen.js";
import { withLaidMap } from "../sim/laid-map.mjs";

const SENTENCE =
  "w tej samej minucie, w której domyka się passa — zapas trzeba utrzymać, nie zdobyć raz";
const LIST_SENTENCE = "Na tę mapę nie wniesiesz: kamień, patyk, sznur, włókno.";
const LIST = ["stone", "stick", "rope", "fiber"];

const HATCHETS = {
  madeHere: { items: [{ item: "stoneHatchet", count: 4 }] },
};
const KIT = {
  madeHere: {
    items: ["fiberCap", "fiberTunic", "fiberLeggings"].map((item) => ({
      item,
      count: 1,
    })),
    kit: { name: "komplet", many: "ubrań z włókna" },
  },
};

/** Runs the body with the page of Las, solved Skraj lasu, while Las has `fields` in its data. */
const onLas = (fields, body) => () =>
  withLaidMap("forest", fields, () =>
    withPage(async (page) => {
      const style = page.document.createElement("style");
      style.textContent = gameStylesheetText();
      page.document.head.append(style);
      const game = createCharacter(newGame(), "Ala").state;
      await inAct(() => {
        const screen = createMapsScreen({
          controls: {},
          props: {
            state: { ...game, solvedMaps: ["forestEdge"] },
            nowMs: 1_800_000_000_000,
            mapId: "forest",
            readRecord: () => null,
            readMapRecord: () => null,
          },
        });
        page.root.append(screen.element);
      });
      await body(page);
    }),
  );

const all = (root, selector) => [...root.querySelectorAll(selector)];
const part = (page, name) =>
  all(page.root, ".map-page-part").find(
    (candidate) =>
      candidate.querySelector(".map-page-part-name").textContent === name,
  );
const bars = (page) =>
  all(part(page, "Cel"), ".map-page-bar").map((bar) => [
    bar.querySelector(".map-page-bar-name").textContent,
    bar.querySelector(".map-page-bar-numbers").textContent,
    all(bar, ".icon-mask").map((icon) => icon.style.getPropertyValue("--icon")),
  ]);
const occurrences = (text, piece) => text.split(piece).length - 1;

test(
  "„Cel” holds after the other bars a bar at zero for the item made here with its icon, and the sentence of the same minute under the bars",
  onLas(
    { solving: { streak: 480, defeatedAttacks: 2, ...HATCHETS } },
    (page) => {
      // decision: D-327 "For pieces of an item made on the map (D-136) „Cel” holds a bar „Zrobione tutaj: {przedmiot}” with the item's icon for each item the condition asks for, and once under them „w tej samej minucie, w której domyka się passa — zapas trzeba utrzymać, nie zdobyć raz”."
      assert.deepEqual(bars(page), [
        ["Passa", "0 / 8 h", []],
        ["Pokonane napaści", "0 / 2", []],
        ["Zrobione tutaj: toporek", "0 / 4", ['url("/icons/hatchet.svg")']],
      ]);
      const goal = part(page, "Cel");
      assert.deepEqual(
        [...goal.children].map((child) => child.className.split(" ")[0]),
        [
          "map-page-part-name",
          "map-page-goal",
          "map-page-bars",
          "map-page-order-sentence",
          "map-page-condition",
        ],
      );
      const sentence = goal.querySelector(".map-page-order-sentence");
      assert.equal(sentence.textContent, SENTENCE);
      assert.equal(
        page.window.getComputedStyle(sentence).color,
        "var(--text-secondary)",
      );
      assert.equal(goal.querySelector(".map-page-hold"), null);
      assert.ok(!goal.textContent.includes("w plecaku"));
    },
  ),
);

test(
  "a kit gives each of its items its own bar with its icon, in the order of the data, and one sentence",
  onLas({ solving: { streak: 480, ...KIT } }, (page) => {
    assert.deepEqual(bars(page).slice(1), [
      [
        "Zrobione tutaj: czapka z włókna",
        "0 / 1",
        ['url("/icons/winter-hat.svg")'],
      ],
      [
        "Zrobione tutaj: kaftan z włókna",
        "0 / 1",
        ['url("/icons/poncho.svg")'],
      ],
      [
        "Zrobione tutaj: nogawice z włókna",
        "0 / 1",
        ['url("/icons/trousers.svg")'],
      ],
    ]);
    assert.equal(occurrences(part(page, "Cel").textContent, SENTENCE), 1);
  }),
);

test(
  "on a map that asks pieces in the backpack too their row carries the sentence and it is not written twice",
  onLas(
    { solving: { backpackItem: { item: "stone", count: 10 }, ...HATCHETS } },
    (page) => {
      const goal = part(page, "Cel");
      assert.equal(occurrences(goal.textContent, SENTENCE), 1);
      assert.equal(
        goal.querySelector(".map-page-hold-sentence").textContent,
        SENTENCE,
      );
      assert.equal(goal.querySelector(".map-page-order-sentence"), null);
    },
  ),
);

test(
  "a map with a list and no order holds „Odbiera” with the whole list in warning, and „Cel” holds no sentence of the order",
  onLas({ keepsOut: LIST }, (page) => {
    // decision: D-188 "On a map whose data list items that do not go in (D-187), the section „Odbiera” of its page (D-327) holds „Na tę mapę nie wniesiesz: {rzeczy}.” with the whole list."
    const lines = all(part(page, "Odbiera"), "li");
    assert.deepEqual(
      lines.map((line) => line.textContent),
      [LIST_SENTENCE],
    );
    assert.equal(
      page.window.getComputedStyle(lines[0]).color,
      "var(--warning)",
    );
    assert.equal(page.root.querySelector(".map-page-order-sentence"), null);
  }),
);

test(
  "the sentence of the list stands after the caps and before the suppressed skills",
  onLas(
    { carryIn: 5, carryOut: 3, keepsOut: LIST, suppresses: ["flameSpell"] },
    (page) => {
      assert.deepEqual(
        all(part(page, "Odbiera"), "li").map(
          (line) => line.textContent.split(":")[0],
        ),
        [
          "wnosisz najwyżej 5",
          "wynosisz najwyżej 3",
          "Na tę mapę nie wniesiesz",
          "gasi",
        ],
      );
    },
  ),
);

test(
  "a map with an order and no list holds no „Odbiera”",
  onLas({ solving: { streak: 480, ...HATCHETS } }, (page) => {
    assert.equal(part(page, "Odbiera"), undefined);
  }),
);

/** The facts of the row of Las in „Postęp” while Las has `fields` in its data. */
const rowFactsOfLas = (fields) =>
  withLaidMap("forest", fields, () =>
    catalogLines({
      solvedMaps: ["forestEdge"],
      query: "",
      view: "postep",
      recordOf: () => null,
    })
      .regions[0].rows.find((row) => row.id === "forest")
      .facts.map((fact) => fact.text),
  );

test("the row of a map in the lists says what the order asks after the pieces in the backpack, a kit by its name, and nothing of the list", () => {
  assert.deepEqual(
    rowFactsOfLas({
      solving: {
        streak: 480,
        backpackItem: { item: "stone", count: 10 },
        ...HATCHETS,
      },
      keepsOut: LIST,
    }),
    ["8 h", "10 × Kamień", "4 × Toporek do zrobienia", "bez ognia 83 min"],
  );
  assert.deepEqual(rowFactsOfLas({ solving: { streak: 480, ...KIT } }), [
    "8 h",
    "komplet do zrobienia",
    "bez ognia 83 min",
  ]);
});
