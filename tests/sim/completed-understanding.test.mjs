// The Understanding of a carried game (D-118, D-195, D-548): the held one joined with a new game's, then
// completed by what follows from the discovery itself, until nothing new comes.
import assert from "node:assert/strict";
import { test } from "node:test";
import { completedUnderstanding } from "../../dist/browser/sim/completed-understanding.js";
import { newUnderstanding } from "../../dist/browser/sim/understanding.js";

const NOTHING = {
  trees: [],
  actions: [],
  conditions: [],
  items: [],
  creatures: [],
  archetypes: [],
};

/** The held Understanding with the given lists; the others empty. */
const held = (lists) => ({ ...NOTHING, ...lists });

// Made-up data, apart from today's: a tree grown by the action `gather` with the item `stick`, an
// action revealed by the tree, an action revealed by a creature, an item revealed by a tile, an action
// revealed by the meeting of an archetype, and an action with an event that no rule reads.
const NEW_GAME = {
  ...NOTHING,
  actions: ["walk"],
  conditions: ["always"],
  archetypes: ["mage"],
};
const DATA = {
  actions: {
    walk: {},
    gather: { revealedBy: { kind: "gathered", item: "stick" } },
    chop: { revealedBy: { kind: "treeDiscovered", skill: "fishing" } },
    strike: { revealedBy: { kind: "attacked", creature: "wolf" } },
    parry: { revealedBy: { kind: "attackedByAny" } },
    shout: { revealedBy: { kind: "met", archetype: "scout" } },
    quiet: { revealedBy: { kind: "backpackFull" } },
  },
  conditions: { always: {} },
  items: {
    stick: { revealedBy: { kind: "gathered", item: "stick" } },
    moss: { revealedBy: { kind: "tileHolds", item: "stick" } },
    stone: { revealedBy: { kind: "crafted", item: "stick" } },
  },
  creatures: {
    wolf: { revealedBy: { kind: "attacked", creature: "wolf" } },
    bear: { revealedBy: { kind: "attacked", creature: "wolf" } },
  },
  skills: {
    fishing: {
      grownBy: [{ action: "gather", item: "stick" }],
      revealedBy: { kind: "explored" },
    },
    hunting: { grownBy: [{ action: "walk" }] },
  },
};

test("the held Understanding is joined with a new game's, and the new game's entries come after it", () => {
  // decision: D-118 "The one exception is the carrying of a saved game state (D-206), which adds to the Understanding, outside play and with no stop of game time, what D-548 gives."
  // decision: D-548 "Carrying adds to the Understanding of the document what a new game holds from its start"
  const result = completedUnderstanding(
    held({ actions: ["chop"] }),
    NEW_GAME,
    DATA,
  );
  assert.deepEqual(result.actions.slice(0, 2), ["chop", "walk"]);
  assert.deepEqual(result.conditions, ["always"]);
  assert.deepEqual(result.archetypes, ["mage"]);
});

test("an Understanding without the first action of the new game gets it, and the tree it grows", () => {
  // Today's data: the action Eksploruj, which the new game holds, grows the tree of Eksploracja.
  const result = completedUnderstanding(NOTHING, newUnderstanding());
  assert.ok(result.actions.includes("explore"));
  assert.ok(result.trees.includes("exploration"));
});

test("a tree enters where a held verb and a held target that it grows are held", () => {
  // decision: D-195 "In a game carried from a saved game state (D-206) a tree enters also as D-548 gives, with no band of a discovery."
  // `gather` with `stick` is a pair the fishing tree grows: both held, so the tree enters.
  const result = completedUnderstanding(
    held({ actions: ["gather"], items: ["stick"] }),
    NOTHING,
    DATA,
  );
  assert.ok(result.trees.includes("fishing"));
});

test("a tree stays out where its verb is held but the target of its pair is not", () => {
  const result = completedUnderstanding(
    held({ actions: ["gather"] }),
    NOTHING,
    DATA,
  );
  assert.ok(!result.trees.includes("fishing"));
});

test("a tree enters by the verb alone where its pair names no target", () => {
  // `walk` alone is a pair the hunting tree grows, so the hunting tree enters with it.
  const result = completedUnderstanding(
    held({ actions: ["walk"] }),
    NOTHING,
    DATA,
  );
  assert.ok(result.trees.includes("hunting"));
});

test("a tree does not enter by its own event, which the data give it", () => {
  // The fishing tree is revealed by the event „explored”, which is not held; no pair is held either.
  const result = completedUnderstanding(NOTHING, NOTHING, DATA);
  assert.deepEqual(result.trees, []);
});

test("an action revealed by a held tree enters with it, and not without it", () => {
  const without = completedUnderstanding(NOTHING, NOTHING, DATA);
  assert.ok(!without.actions.includes("chop"));
  const withTree = completedUnderstanding(
    held({ trees: ["fishing"] }),
    NOTHING,
    DATA,
  );
  assert.ok(withTree.actions.includes("chop"));
});

test("an action revealed by a held creature enters, and a creature revealed by a held one too", () => {
  const result = completedUnderstanding(
    held({ creatures: ["wolf"] }),
    NOTHING,
    DATA,
  );
  assert.ok(result.actions.includes("strike"));
  assert.ok(result.creatures.includes("bear"));
  assert.ok(
    !completedUnderstanding(NOTHING, NOTHING, DATA).actions.includes("strike"),
  );
});

test("an entry revealed by an attack of any creature enters with any held creature, and not without one", () => {
  // decision: D-548 "An attack of any creature (D-128) is such an event of an entry too, and any creature the Understanding holds proves it."
  const result = completedUnderstanding(
    held({ creatures: ["bear"] }),
    NOTHING,
    DATA,
  );
  assert.ok(result.actions.includes("parry"));
  assert.ok(!result.actions.includes("strike"), "the wolf is not held");
  assert.ok(
    !completedUnderstanding(NOTHING, NOTHING, DATA).actions.includes("parry"),
  );
});

// The set of combat (D-143) with the two spells of the bear (D-150), their trees, and „Zawierucha”,
// which the tree of „Podmuch” reveals; with the branches of its trees that open an action or a
// condition (D-771, D-772, D-774), which enter with the trees.
const SET_OF_COMBAT = {
  actions: [
    "strike",
    "kick",
    "kickPaw",
    "throwWeapon",
    "dodge",
    "spark",
    "gust",
    "gale",
    "equip",
    "ember",
    "frost",
  ],
  // „Napaść możliwa za mniej niż” is the condition that „Czujność” of the dodging tree opens (D-772).
  conditions: [
    "healthBelow",
    "opponentHealthBelow",
    "emptyPlace",
    "attackPossibleWithin",
  ],
  trees: [
    "oneHandedCombat",
    "kicking",
    "dodging",
    "sparkSpell",
    "gustSpell",
    "emberSpell",
    "frostSpell",
  ],
};

test("a carried game that knows the bear and no wolf gets the set of combat with today's data, and one who holds it gets nothing twice", () => {
  // decision: D-548 "An attack of any creature (D-128) is such an event of an entry too, and any creature the Understanding holds proves it."
  const carried = completedUnderstanding(
    held({ creatures: ["bear"] }),
    newUnderstanding(),
  );
  // Beside the set, a new game holds „Eksploruj”, „Zawsze” and the mage (D-118), and „Eksploruj” grows
  // the tree of Eksploracja.
  const expected = {
    actions: ["explore", ...SET_OF_COMBAT.actions],
    conditions: ["always", ...SET_OF_COMBAT.conditions],
    trees: ["exploration", ...SET_OF_COMBAT.trees],
    items: [],
    creatures: ["bear"],
    archetypes: ["elementalMage"],
  };
  for (const [list, ids] of Object.entries(expected))
    assert.deepEqual([...carried[list]].sort(), [...ids].sort(), list);
  assert.deepEqual(
    completedUnderstanding(carried, newUnderstanding()),
    carried,
  );
});

test("a carried game that knows no creature gets nothing of the set of combat", () => {
  // decision: D-548 "Any other event is one of play, which carrying never supposes, so it adds nothing"
  const carried = completedUnderstanding(held(), newUnderstanding());
  for (const [list, ids] of Object.entries(SET_OF_COMBAT))
    for (const id of ids) assert.ok(!carried[list].includes(id), id);
});

test("a held tree brings what its branch opens when the game is carried, and a tree not held brings none", () => {
  // decision: D-195 "A character skill tree with all its branches enters the Understanding in the game minute in which the player discovers the first action grown by that skill, together with any action a branch of that tree opens"
  // decision: D-548 "Carrying adds to the Understanding of the document what a new game holds from its start"
  // The branches of today's trees that open an action (D-772): the tree, then the action its branch opens.
  const OPENED_BY_BRANCH = [
    ["campfireCrafting", "dismantleCampfire"],
    ["kicking", "kickPaw"],
    ["oneHandedCombat", "throwWeapon"],
    ["senseSpell", "summon"],
    ["renewSpell", "greatRenewal"],
  ];
  for (const [tree, action] of OPENED_BY_BRANCH) {
    const holding = completedUnderstanding(
      held({ trees: [tree] }),
      newUnderstanding(),
    );
    assert.ok(holding.actions.includes(action), `${tree} brings ${action}`);
    const without = completedUnderstanding(held({}), newUnderstanding());
    assert.ok(!without.actions.includes(action), `no ${tree}, no ${action}`);
  }
});

test("an entry revealed by the meeting of a held archetype enters with it", () => {
  const result = completedUnderstanding(
    held({ archetypes: ["scout"] }),
    NOTHING,
    DATA,
  );
  assert.ok(result.actions.includes("shout"));
  assert.ok(
    !completedUnderstanding(NOTHING, NOTHING, DATA).actions.includes("shout"),
  );
});

test("an item revealed by a tile that holds a held item enters with it", () => {
  const result = completedUnderstanding(
    held({ items: ["stick"] }),
    NOTHING,
    DATA,
  );
  assert.ok(result.items.includes("moss"));
  assert.ok(
    !completedUnderstanding(NOTHING, NOTHING, DATA).items.includes("moss"),
  );
});

test("no other event adds anything, even for an item the player probably held", () => {
  // decision: D-548 "Any other event is one of play, which carrying never supposes, so it adds nothing"
  // `stone` is revealed by a crafting and `gather` by a gathering: neither event is the discovery of a
  // held entry, so neither enters, though `stick` is held.
  const result = completedUnderstanding(
    held({ items: ["stick"] }),
    NOTHING,
    DATA,
  );
  assert.ok(!result.items.includes("stone"));
  assert.ok(!result.actions.includes("gather"));
});

test("the entries reveal one another until nothing new comes", () => {
  // The held pair `gather` with `stick` enters the fishing tree in the first round; the tree reveals
  // `chop` in the second, and the stick the tile `moss` in the first. A round that adds nothing stops it.
  const result = completedUnderstanding(
    held({ actions: ["gather"], items: ["stick"] }),
    NOTHING,
    DATA,
  );
  assert.ok(result.trees.includes("fishing"));
  assert.ok(result.items.includes("moss"));
  assert.ok(result.actions.includes("chop"));
  assert.ok(!result.actions.includes("strike"));
});

test("the held Understanding and the data are not changed", () => {
  const heldIn = held({
    actions: ["gather"],
    items: ["stick"],
    creatures: ["wolf"],
  });
  const snapshot = structuredClone(heldIn);
  completedUnderstanding(heldIn, NEW_GAME, DATA);
  assert.deepEqual(heldIn, snapshot);
});
