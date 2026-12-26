// „Odłup” and „Rozłup” in the picks of the editing of a rule (D-290, D-306, D-289, D-953): their
// targets are the materials taken by extraction alone. No map of the data lays ore yet, so each case
// lays it on Las; the expected values are written out from the data and the decisions.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { createCharacter, send } from "../../dist/browser/sim/game.js";
import {
  actionPickGroups,
  actionTargetStep,
  conditionTargetPick,
} from "../../dist/browser/view/rule-picks.js";
import {
  actionFieldValue,
  offeredResources,
  withActionKind,
} from "../../dist/browser/view/program-editor.js";
import { actionSentence } from "../../dist/browser/view/rule-sentence.js";
import { withLaidMap } from "../sim/laid-map.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const ORE = { id: "ore", density: 1, stock: 6, renewMinutes: 1000 };

/** A case on Las with ore laid beside its own resources. */
const onOre = (body) => () =>
  withLaidMap("forest", { resources: [...MAPS.forest.resources, ORE] }, body);

/** A map run of Las for a character of `archetype` with the given branches of „Wydobycie” bought. */
function inForestAs(archetype, ranks = {}) {
  const team = createCharacter(
    withEdgeSolved(newKnowingGame()),
    "Ola",
    archetype,
  ).state;
  const state = send(team, { mapId: "forest", characterId: 1 }, 0).state;
  const skills = { extraction: { practice: 200, ranks } };
  return {
    ...state,
    run: { ...state.run, character: { ...state.run.character, skills } },
  };
}

const cellOf = (state, kind) =>
  actionPickGroups(state, { kind: "explore" })
    .flatMap((group) => group.cells)
    .find((cell) => cell.value === kind);

const targetsOf = (state, action) => actionTargetStep(state, action).cells;

const names = (cells) => cells.map((cell) => cell.label);

const CHIP = { kind: "chip", resource: "ore" };
const SPLIT = { kind: "split", resource: "ore" };

// Catches a pick that offers a material taken by extraction to „Zbierz” or „Obchód”, one that offers
// „Odłup” and „Rozłup” anything else, and one that takes ore from „Idź” or from „Tu leży mniej niż”.
test(
  "ore is the one target of „Odłup” and „Rozłup”, none of „Zbierz” and „Obchód”, and one of „Idź” and „Tu leży mniej niż”",
  onOre(() => {
    // decision: D-953 "A material with the mark, the ore, is taken by extraction alone: it is a target of „Odłup — {rzecz}” and „Rozłup — {rzecz}” and no target of „Zbierz” or „Obchód”, while the actions and conditions that only seek or count what lies on a tile take it as any other material."
    const state = newKnowingGame();
    assert.deepEqual(names(targetsOf(state, CHIP)), ["Ruda"]);
    assert.deepEqual(names(targetsOf(state, SPLIT)), ["Ruda"]);
    for (const kind of ["gather", "patrol"]) {
      const cells = names(targetsOf(state, { kind, resource: "stick" }));
      assert.ok(cells.includes("Patyk"), kind);
      assert.ok(!cells.includes("Ruda"), kind);
    }
    const walk = targetsOf(state, { kind: "walkTo", resource: "stick" });
    assert.ok(names(walk).includes("Ruda"));
    const here = conditionTargetPick(state, {
      kind: "hereBelow",
      resource: "stick",
      value: 1,
    });
    assert.ok(names(here).includes("Ruda"));
  }),
);

// Catches a switch to „Odłup” or „Rozłup” that writes a rule with no material, and a rule's sentence
// that drops the material.
test(
  "picking „Odłup” or „Rozłup” writes a rule with ore, which its sentence names",
  onOre(() => {
    const state = inForestAs("craftsman", { splitting: 1 });
    const program = {
      tripPlan: { take: [], bring: [] },
      nextGroupId: 2,
      nextRuleId: 2,
      groups: [
        {
          id: 1,
          name: "Grupa 1",
          condition: { kind: "always" },
          rules: [
            {
              id: 1,
              condition: { kind: "always" },
              action: { kind: "explore" },
            },
          ],
        },
      ],
    };
    for (const [kind, sentence] of [
      ["chip", "Odłup — Ruda"],
      ["split", "Rozłup — Ruda"],
    ]) {
      const written = withActionKind(
        program,
        1,
        0,
        kind,
        offeredResources(state),
        [],
      );
      const { action } = written.groups[0].rules[0];
      assert.deepEqual(action, { kind, resource: "ore" });
      assert.equal(actionSentence(action), sentence);
    }
  }),
);

// Catches the craftsman's actions left open to the mage, or greyed with another reason.
test(
  "in a map run of a mage „Odłup” and „Rozłup” and their ore stand greyed with „robi to rzemieślnik”",
  onOre(() => {
    // decision: D-289 "In a map run an action or a target that the archetype of the map run's character does not teach stands greyed with „robi to {archetyp}”, {archetyp} being the word by which the archetype that teaches it stands in the game's sentences, as „robi to mag”"
    const state = inForestAs("elementalMage");
    for (const action of [CHIP, SPLIT]) {
      const cell = cellOf(state, action.kind);
      assert.equal(cell.greyed, true, action.kind);
      assert.equal(cell.reason, "robi to rzemieślnik", action.kind);
      const [ore] = targetsOf(state, action);
      assert.deepEqual(
        [ore.label, ore.greyed, ore.reason],
        ["Ruda", true, "robi to rzemieślnik"],
      );
    }
  }),
);

// Catches „Rozłup” open with no „Rozłupanie” bought or closed with it, and „Odłup” asking for a branch.
test(
  "a craftsman sees „Rozłup” greyed with „gałąź niewykupiona” until „Rozłupanie” is bought, and „Odłup” open",
  onOre(() => {
    // decision: D-954 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order"
    const unbought = inForestAs("craftsman");
    assert.equal(cellOf(unbought, "chip").greyed, false);
    assert.equal(cellOf(unbought, "chip").reason, null);
    assert.equal(cellOf(unbought, "split").greyed, true);
    assert.equal(cellOf(unbought, "split").reason, "gałąź niewykupiona");
    const bought = inForestAs("craftsman", { splitting: 1 });
    assert.equal(cellOf(bought, "split").greyed, false);
    assert.equal(cellOf(bought, "split").reason, null);
  }),
);

// Catches the ore of the second step noted as taken from the backpack, or with no note.
test(
  "in a map run on a map with ore the target of „Odłup” and „Rozłup” is noted as lying on the map",
  onOre(() => {
    // decision: D-306 "Of the actions that take a target, „Idź”, „Zbierz”, „Obchód”, „Odłup”, „Rozłup” and „Wyczuj” count as seeking theirs on the map"
    const state = inForestAs("craftsman", { splitting: 1 });
    for (const action of [CHIP, SPLIT]) {
      const [ore] = targetsOf(state, action);
      assert.equal(ore.note, "leży na tej mapie", action.kind);
    }
  }),
);

// Catches the chosen action read without its material, or with a price that leaves out the bought ranks.
test(
  "the chosen „Odłup — Ruda” reads its material and the uses of the pickaxe, fewer with „Lekka ręka”",
  onOre(() => {
    // decision: D-363 "„Odłup — Ruda (10 użyć kilofa)”, fewer uses with „Lekka ręka” in a map run, and „Rozłup — Ruda (1 kilof)” have a price their target gives too."
    assert.equal(
      actionFieldValue(inForestAs("craftsman"), CHIP),
      "Odłup — Ruda (10 użyć kilofa)",
    );
    assert.equal(
      actionFieldValue(inForestAs("craftsman", { lightHand: 2 }), CHIP),
      "Odłup — Ruda (6 użyć kilofa)",
    );
    assert.equal(
      actionFieldValue(inForestAs("craftsman", { splitting: 1 }), SPLIT),
      "Rozłup — Ruda (1 kilof)",
    );
  }),
);
