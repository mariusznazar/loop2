// An edit of the copy of a map run whose rules name a resource the map lacks, as a program written for
// another map does once it is sent: the check of the edit (program-check.ts) keeps what the copy held.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { ProgramCheckError } from "../../dist/browser/sim/program-check.js";
import { newKnowingGame, withEdgeSolved } from "./understanding-fixture.mjs";

const ALWAYS = { kind: "always" };
const EXPLORE = { kind: "explore" };
// Las, `forest`, holds no ore, stone, mushroom or herb.
const CHIP_ORE = { kind: "chip", resource: "ore" };
const STONE_HERE = { kind: "hereBelow", resource: "stone", value: 3 };

const program = (...rules) => ({
  groups: [{ id: 1, name: "Grupa 1", condition: ALWAYS, rules }],
  tripPlan: { take: [], bring: [] },
  nextGroupId: 5,
  nextRuleId: 10,
});
const ORE = { id: 1, condition: ALWAYS, action: CHIP_ORE };
const STONE = { id: 2, condition: STONE_HERE, action: EXPLORE };
const PLAIN = { id: 3, condition: ALWAYS, action: EXPLORE };

/** A map run on Las sent with `content`, written while no map run went on. */
function sentWith(content) {
  const written = setProgram(withEdgeSolved(newKnowingGame()), content).state;
  const ready = createCharacter(written, "Ala").state;
  return send(ready, { mapId: "forest", characterId: 1 }, 1760000000000).state;
}
const copyAfter = (state, content) =>
  setProgram(state, content).state.run.copy.program;

// Breaks: an edit of the copy refused whole for a rule the player did not touch, so that nothing the
// player does in the editor is kept, and one that loses or changes that rule.
test("an edit of a copy that holds a resource the map lacks is kept, and the rule with it stays as it was", () => {
  // decision: D-990 "So an edit of another place, of the order or of the rest of the rule leaves the resource in the copy as it stands, and a rule or a rule group that names it can be copied (D-987)."
  // decision: D-987 "The duplicate holds what the original holds, a later change of one leaves the other as it is, and the counts „Wykonano” of the duplicate start at zero while those of the original stay."
  const sent = sentWith(program(ORE, STONE, PLAIN));
  const inBracket = {
    connective: "any",
    parts: [{ ...STONE_HERE, opposite: true }, ALWAYS],
  };
  const held = program(ORE, STONE, PLAIN);
  for (const [name, content] of [
    [
      "a group added",
      {
        ...held,
        groups: [
          ...held.groups,
          { id: 2, name: "Grupa 2", condition: ALWAYS, rules: [] },
        ],
      },
    ],
    ["a rule added", program(ORE, STONE, PLAIN, { ...PLAIN, id: 4 })],
    ["the rules moved", program(PLAIN, STONE, ORE)],
    ["another rule deleted", program(ORE, STONE)],
    [
      "the condition of the rule changed",
      program(
        { ...ORE, condition: { kind: "satietyBelow", value: 50 } },
        STONE,
        PLAIN,
      ),
    ],
    [
      "the number beside the resource changed",
      program(ORE, { ...STONE, condition: { ...STONE_HERE, value: 4 } }, PLAIN),
    ],
    [
      "the condition put into a bracket",
      program(ORE, { ...STONE, condition: inBracket }, PLAIN),
    ],
    [
      "the group copied",
      {
        ...held,
        groups: [
          ...held.groups,
          {
            id: 2,
            name: "Grupa 1 (2)",
            condition: ALWAYS,
            rules: [
              { ...ORE, id: 4 },
              { ...STONE, id: 5 },
            ],
          },
        ],
      },
    ],
    [
      "both rules copied",
      program(ORE, { ...ORE, id: 4 }, STONE, { ...STONE, id: 5 }, PLAIN),
    ],
  ])
    assert.deepEqual(copyAfter(sent, content), content, name);
});

// Breaks: a check that takes any resource of any map in a map run, or takes a resource in a part of
// another kind than the one that held it.
test("an edit of a copy that brings in a resource the map lacks is refused", () => {
  // decision: D-990 "While the game holds a map run, the check of an edit of the copy takes a resource that the map of the map run lacks only in a condition or an action of the kind in which the copy before the edit already names it, and refuses it anywhere else."
  const refused = (state, content, name) =>
    assert.throws(
      () => setProgram(state, content),
      (error) =>
        error instanceof ProgramCheckError &&
        error.message.endsWith("is not a resource of the map"),
      name,
    );
  const plain = sentWith(program(PLAIN));
  refused(plain, program(PLAIN, ORE), "an action, none held");
  refused(plain, program(PLAIN, STONE), "a condition, none held");
  const sent = sentWith(program(ORE, STONE, PLAIN));
  const withRule = (rule) => program(ORE, STONE, PLAIN, { ...rule, id: 4 });
  const doing = (action) => withRule({ condition: ALWAYS, action });
  refused(sent, doing({ kind: "walkTo", resource: "ore" }), "another action");
  refused(sent, doing({ kind: "gather", resource: "stone" }), "held elsewhere");
  refused(sent, doing({ kind: "gather", resource: "herb" }), "held nowhere");
  refused(
    sent,
    withRule({
      condition: { kind: "hereBelow", resource: "ore", value: 1 },
      action: EXPLORE,
    }),
    "a condition on the resource of an action",
  );
  refused(sent, doing({ kind: "chip", resource: "gold" }), "no resource");
});
