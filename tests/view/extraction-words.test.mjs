// The requirement of pieces extracted on a map (D-136): that it solves a map, and its own words in the
// header of a map run, in „Cel”, in the catalog, in the warning before a send and in the rule panel
// (D-133, D-327, D-302), on jsdom through tests/view/page-document.mjs (D-264). Each case lays such a
// condition on Las.
import { assert, inAct, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { REGIONS } from "../../dist/browser/sim/data/map-defs.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import {
  meetsSolving,
  solvingRequirements,
} from "../../dist/browser/sim/solving.js";
import { catalogLinesOf } from "../../dist/browser/view/catalog-lines.js";
import { goalBars, orderSentence } from "../../dist/browser/view/map-lines.js";
import { RulePanelView } from "../../dist/browser/view/rule-panel.js";
import { cannotMakeSentence } from "../../dist/browser/view/send-lines.js";
import { requirementText } from "../../dist/browser/view/status-row.js";
import { withLaidMap } from "../sim/laid-map.mjs";
import { laidRun } from "../sim/order-fixture.mjs";
import { programFromRules } from "../sim/program-fixture.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const SOLVING = { streak: 480, extractedHere: { item: "ore", count: 2 } };
const QUARRY = { ...MAPS.forest, solving: SOLVING };
const onQuarry = (body) => () =>
  withLaidMap("forest", { solving: SOLVING }, body);

/** A run on the quarry with two pieces of ore in the backpack, `counted` of them extracted there. */
const runWith = (counted) =>
  laidRun({
    map: QUARRY,
    items: { ore: 2 },
    counts: { ore: counted },
    fields: { streak: 480 },
  });

test("a map that asks for two extracted ores is solved when the second one is counted and its streak stands", () => {
  assert.equal(meetsSolving(runWith(1), QUARRY), false);
  assert.equal(meetsSolving(runWith(2), QUARRY), true);
  assert.equal(meetsSolving({ ...runWith(2), streak: 479 }, QUARRY), false);
});

test("the bar of the header reads „Wydobyte tutaj: ruda” with the counted pieces after the streak", () => {
  // decision: D-133 "For a material extracted on the map (D-136) the header shows, after the other bars, „Wydobyte tutaj: {materiał} {count}/{required}”, such as „Wydobyte tutaj: ruda 3/8”."
  assert.deepEqual(
    solvingRequirements(runWith(1), QUARRY).map(requirementText),
    ["Passa 480/480", "Wydobyte tutaj: ruda 1/2"],
  );
});

test("„Cel” holds the bar of the extracted ore with its icon, and the sentence of the same minute", () => {
  // decision: D-327 "For an extracted material (D-136) the bar reads „Wydobyte tutaj: {materiał}”, all else alike, and the card „Mag nie wydobywa rudy, więc tej mapy nie rozwiąże.”"
  assert.deepEqual(goalBars(QUARRY).at(-1), {
    name: "Wydobyte tutaj: ruda",
    numbers: "0 / 2",
    icon: ITEMS.ore.icon,
  });
  assert.equal(
    orderSentence(QUARRY),
    "w tej samej minucie, w której domyka się passa — zapas trzeba utrzymać, nie zdobyć raz",
  );
});

test("the catalog says the extracted ore is „do wydobycia”", () => {
  const lines = catalogLinesOf({ ...MAPS, forest: QUARRY }, REGIONS, {
    solvedMaps: withEdgeSolved(newKnowingGame()).solvedMaps,
    query: "",
    view: "postep",
    recordOf: () => null,
  });
  const row = lines.regions
    .flatMap((region) => region.rows)
    .find((each) => each.id === "forest");
  assert.deepEqual(
    row.facts.filter((fact) => fact.text.includes("Ruda")),
    [{ text: "2 × Ruda do wydobycia", warning: false }],
  );
});

test(
  "the mage is warned of a map with ore and the craftsman only where the map suppresses extraction",
  onQuarry(async () => {
    // decision: D-327 "For an extracted material (D-136) the bar reads „Wydobyte tutaj: {materiał}”, all else alike, and the card „Mag nie wydobywa rudy, więc tej mapy nie rozwiąże.”"
    assert.equal(
      cannotMakeSentence("elementalMage", "forest"),
      "Mag nie wydobywa rudy, więc tej mapy nie rozwiąże.",
    );
    assert.equal(cannotMakeSentence("craftsman", "forest"), null);
    await withLaidMap("forest", { suppresses: ["extraction"] }, () =>
      assert.equal(
        cannotMakeSentence("craftsman", "forest"),
        "Rzemieślnik nie wydobywa rudy, więc tej mapy nie rozwiąże.",
      ),
    );
  }),
);

/** What the bottom of the editing of the copy says for `open`, on a run on Las. */
async function noteOfEditing(open) {
  const program = programFromRules({
    condition: { kind: "always" },
    action: { kind: "explore" },
  });
  const set = setProgram(withEdgeSolved(newKnowingGame()), program).state;
  const state = send(
    createCharacter(set, "Ala").state,
    { mapId: "forest", characterId: 1 },
    1760000000000,
  ).state;
  let note = null;
  await withPage(async ({ document }) => {
    const container = document.createElement("div");
    document.body.append(container);
    await inAct(() =>
      createRoot(container).render(
        createElement(RulePanelView, {
          state,
          program,
          open,
          copy: true,
          onCommit: () => undefined,
          onClose: () => undefined,
        }),
      ),
    );
    note = container.querySelector(".rule-panel-note").textContent;
  });
  return note;
}

test(
  "the editing of a rule and of a group of the copy on a map with ore says the count of extraction ends",
  onQuarry(async () => {
    // decision: D-302 "The rule panel of the copy a map run carries out reads „Zmiana zeruje passę tego przejścia.”, or, on a map whose condition asks for pieces made there (D-136), „Zmiana zeruje passę i licznik zamówienia.”, or, on a map whose condition asks for pieces extracted there, „Zmiana zeruje passę i licznik wydobycia.”, or, on a map whose condition asks that those fed there stay fed (D-136), „Zmiana zeruje passę i czas najedzonych wędrowców.” or „Zmiana zeruje passę i czas najedzonych rysiów.”, naming those on the map, and it says nothing of the firing counts."
    for (const open of [
      { groupId: 1, ruleId: 1 },
      { groupId: 1, ruleId: null },
    ])
      assert.equal(
        await noteOfEditing(open),
        "Zmiana zeruje passę i licznik wydobycia.",
      );
  }),
);
