// The entry of a character skill tree into the Understanding by the pair of verb and target it
// grows (D-195): a pair whose item is held or new together with its verb, one of the two new in the
// minute. With the data of the game the first piece of any item a recipe uses, the moss among them,
// brings „Wytwórz” (D-121), so the item of a pair that a gathering reveals never comes without its verb;
// a skill and an item laid in the data show each side of the rule. The minute is given to `discover` as the runs before and after it
// and the events of the minute, with the fields the revealing events read.
import assert from "node:assert/strict";
import { test } from "node:test";
import { newGear } from "../../dist/browser/sim/character.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { SKILLS } from "../../dist/browser/sim/data/skills.js";
import { discover } from "../../dist/browser/sim/understanding.js";
import { completeUnderstanding } from "./understanding-fixture.mjs";

/** A map run of the fields the revealing events read, at `temperature` with `backpack` held. */
function run(temperature, backpack) {
  return {
    body: { temperature },
    character: {
      backpack,
      gear: newGear(),
      traits: { carryingCapacity: 15 },
    },
    campfires: [],
    tiles: [],
    practice: {},
    death: undefined,
  };
}

/** The minute of a gathering that brings one moss into an empty backpack. */
const MOSS_MINUTE = {
  before: run(36, { moss: 0 }),
  after: run(36, { moss: 1 }),
  events: [
    {
      kind: "activityFinished",
      minute: 1,
      activity: { kind: "rule", action: { kind: "gather", resource: "moss" } },
    },
  ],
};

/** The minute in which the body falls below the threshold of chill, with no action finished. */
const CHILL_MINUTE = {
  before: run(36, {}),
  after: run(34, {}),
  events: [],
};

const NOTHING = completeUnderstanding();

/** An item laid in the data that no minute of these tests reveals, and a skill that grows „Wytwórz” with it. */
const SPLINT = {
  name: "szyna",
  plural: { few: "szyny", many: "szyn" },
  icon: "first-aid-kit",
  iconTitle: "First aid kit icon",
  revealedBy: { kind: "chilled" },
};
const PROBE = {
  name: "Probe",
  grownBy: [{ action: "craft", item: "splint" }],
  thresholds: [1],
};

/** Runs `body` with the rows laid on the built data and takes them off again after it. */
function withLaidRows(body) {
  assert.ok(!Object.hasOwn(ITEMS, "splint"), "precondition: no item splint");
  assert.ok(!Object.hasOwn(SKILLS, "probe"), "precondition: no skill probe");
  ITEMS.splint = SPLINT;
  SKILLS.probe = PROBE;
  try {
    return body();
  } finally {
    delete ITEMS.splint;
    delete SKILLS.probe;
  }
}

test("a tree enters with its pair when the verb is held and the item is new in the minute", () => {
  // decision: D-195 "A character skill tree with all its branches enters the Understanding in the game minute in which the player discovers the first action grown by that skill, together with any action a branch of that tree opens, and a tree whose first action the Understanding holds from the start enters with the first finished action of that skill"
  const { before, after, events } = MOSS_MINUTE;
  const revealed = discover(
    { ...NOTHING, actions: ["craft"], items: [] },
    before,
    after,
    events,
  );
  assert.deepEqual(revealed.revealed.items, ["bandage"]);
  assert.deepEqual(revealed.revealed.trees, ["tending"]);
});

test("a tree does not enter by an item new in the minute while the verb of its pair is not held", () => {
  // decision: D-195 "A character skill tree with all its branches enters the Understanding in the game minute in which the player discovers the first action grown by that skill, together with any action a branch of that tree opens, and a tree whose first action the Understanding holds from the start enters with the first finished action of that skill"
  withLaidRows(() => {
    const { before, after, events } = CHILL_MINUTE;
    const result = discover(
      { ...NOTHING, actions: [], items: [] },
      before,
      after,
      events,
    );
    assert.deepEqual(result.revealed.items, ["splint"]);
    // The first chill brings „Otul” and with it its tree, „Rzucanie czaru Otulina” (D-121); the
    // probe's tree does not enter, its pair being neither held nor new.
    assert.deepEqual(result.revealed.trees, ["wrapSpell"]);
  });
});

test("a tree does not enter by a verb new in the minute while the item of its pair is neither held nor new", () => {
  // decision: D-195 "A character skill tree with all its branches enters the Understanding in the game minute in which the player discovers the first action grown by that skill, together with any action a branch of that tree opens, and a tree whose first action the Understanding holds from the start enters with the first finished action of that skill"
  withLaidRows(() => {
    const { before, after, events } = MOSS_MINUTE;
    const result = discover(
      { ...NOTHING, actions: [], items: [] },
      before,
      after,
      events,
    );
    assert.ok(
      result.revealed.actions.includes("craft"),
      "precondition: craft is new",
    );
    assert.deepEqual(result.revealed.trees, ["tending"]);
  });
});

test("a tree whose pair holds both its verb and its item, neither new in the minute, does not enter", () => {
  // decision: D-195 "A character skill tree with all its branches enters the Understanding in the game minute in which the player discovers the first action grown by that skill, together with any action a branch of that tree opens, and a tree whose first action the Understanding holds from the start enters with the first finished action of that skill"
  withLaidRows(() => {
    const { before, after, events } = CHILL_MINUTE;
    const result = discover(
      { ...NOTHING, actions: ["craft"], items: ["splint"] },
      before,
      after,
      events,
    );
    // The first chill brings „Otul” and with it its tree, „Rzucanie czaru Otulina” (D-121); the
    // probe's tree does not enter, its pair being neither held nor new.
    assert.deepEqual(result.revealed.trees, ["wrapSpell"]);
  });
});

/** The minute of a gathering that brings one fibre into an empty backpack, which reveals the rope. */
const FIBER_MINUTE = {
  before: run(36, { fiber: 0 }),
  after: run(36, { fiber: 1 }),
  events: [
    {
      kind: "activityFinished",
      minute: 1,
      activity: {
        kind: "rule",
        action: { kind: "gather", resource: "fiber" },
      },
    },
  ],
};

test("the tree „Wytwarzanie narzędzi” enters with the rope, its first pair, whether „Wytwórz” is held or comes with the fibre that reveals the rope", () => {
  // decision: D-195 "A character skill tree with all its branches enters the Understanding in the game minute in which the player discovers the first action grown by that skill, together with any action a branch of that tree opens, and a tree whose first action the Understanding holds from the start enters with the first finished action of that skill"
  const { before, after, events } = FIBER_MINUTE;
  const knowingVerb = discover(
    { ...NOTHING, actions: ["craft"], items: [] },
    before,
    after,
    events,
  );
  assert.deepEqual(knowingVerb.revealed.items, [
    "rope",
    "torch",
    "fiberCap",
    "fiberTunic",
    "fiberLeggings",
  ]);
  // The making of the torch grows „Wytwarzanie ogniska” (task point 10), the making of the rope the tree
  // of tools and the making of the garments the tree of clothing (D-479), so with „Wytwórz” held all three
  // trees enter in the same minute.
  assert.deepEqual(knowingVerb.revealed.trees, [
    "campfireCrafting",
    "toolCrafting",
    "clothingCrafting",
  ]);
  const withoutVerb = discover(
    { ...NOTHING, actions: [], items: [] },
    before,
    after,
    events,
  );
  assert.deepEqual(withoutVerb.revealed.items, [
    "rope",
    "torch",
    "fiberCap",
    "fiberTunic",
    "fiberLeggings",
  ]);
  // The fibre is a piece a recipe uses, so with the rope it brings „Wytwórz”, and the pairs enter at once.
  // „Naostrz” and „Załataj” come with the trees of tools and of clothing, which the rope and the garments
  // open (D-121). „Napraw” does not come with the fibre; it enters with the first stone (D-121).
  // The torch's tree „Wytwarzanie ogniska” brings „Rozbierz — ognisko” with it (D-772, D-195).
  assert.deepEqual(withoutVerb.revealed.actions, [
    "dismantleCampfire",
    "craft",
    "sharpen",
    "patch",
  ]);
  assert.deepEqual(withoutVerb.revealed.trees, [
    "campfireCrafting",
    "toolCrafting",
    "clothingCrafting",
  ]);
  const knowingBoth = discover(
    {
      ...NOTHING,
      actions: ["craft"],
      items: ["rope", "fiberCap", "fiberTunic", "fiberLeggings"],
    },
    before,
    after,
    events,
  );
  // The rope and the garments, whose making grows the tools' tree, are already known, so that tree does
  // not enter; the torch is new, and its making grows the campfire's tree, which enters alone (D-479).
  assert.deepEqual(knowingBoth?.revealed.trees ?? [], ["campfireCrafting"]);
});
