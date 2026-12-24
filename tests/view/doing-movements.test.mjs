// The movement and the held thing of each action that is neither of a fight nor a gathering, from the
// game's data alone, so that an action that enters without them is named here.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { THINGS } from "../../dist/browser/sim/data/held-things.js";
import { MOVEMENTS, PLAYS } from "../../dist/browser/sim/data/movements.js";
import { RESOURCES } from "../../dist/browser/sim/data/resources.js";
import {
  chooseMovement,
  movementLength,
} from "../../dist/browser/view/scene-movement.js";

const GATHERINGS = ["gather", "patrol"];
const actions = Object.keys(ACTIONS).filter(
  (kind) => ACTIONS[kind].combat === undefined && !GATHERINGS.includes(kind),
);

/** The actions that need no movement and no thing of their own, which every other action does (D-720). */
const ENCHANTINGS = [
  "enchantFlame",
  "enchantEmber",
  "enchantFrost",
  "enchantWarmth",
];

const chosen = (kind, target = null, phase = "place") =>
  chooseMovement(MOVEMENTS, PLAYS, { kind, target }, phase, () => false);

/** What a movement shows, whatever its name: a copy under another name is the same movement. */
const shownBy = ({ images, beatMs }) => JSON.stringify([images, beatMs]);

/**
 * The pictures of the things the character holds at the action, whatever its target: a copy of a thing
 * under another name is the same thing.
 */
const thingsOf = (kind) =>
  [null, ...Object.keys(PLAYS[kind]?.targets ?? {})].flatMap((target) =>
    Object.values(chosen(kind, target).held)
      .filter(Boolean)
      .map((thing) => THINGS[thing].picture.file),
  );

const HOW_TO_ADD =
  'the section "Movements" of the skill loop2-scene-art says how to add one';

// invariant: scene-picture-coverage
test("every action outside a fight and gathering has a movement of its own, which no other action plays", () => {
  // decision: D-720 "Outside a fight the scene shows every action but „Zbierz” and „Obchód” by a movement and a prop of its own"
  assert.ok(actions.length > 0, "precondition");
  const taken = new Map(
    Object.keys(RESOURCES).map((resource) => [
      shownBy(chosen("gather", resource).movement),
      `the gathering of ${resource}`,
    ]),
  );
  for (const kind of actions) {
    const { movement } = chosen(kind);
    assert.ok(
      movement.kind === "described",
      `the action ${kind} has no movement in the scene; ${HOW_TO_ADD}`,
    );
    if (ENCHANTINGS.includes(kind)) continue;
    const other = taken.get(shownBy(movement));
    assert.equal(
      other,
      undefined,
      `the action ${kind} plays the movement of ${other}; ${HOW_TO_ADD}`,
    );
    taken.set(shownBy(movement), kind);
  }
});

// invariant: scene-picture-coverage
test("every action outside a fight and gathering has a held thing that no other of them has", () => {
  // decision: D-720 "The game's data name the movement and the prop of each of these actions, and both enter the game together with the action"
  const owners = actions.filter((kind) => !ENCHANTINGS.includes(kind));
  for (const kind of actions) {
    const others = new Set(
      owners.filter((other) => other !== kind).flatMap(thingsOf),
    );
    assert.ok(
      ENCHANTINGS.includes(kind)
        ? thingsOf(kind).length > 0
        : thingsOf(kind).some((thing) => !others.has(thing)),
      `the action ${kind} has no held thing of its own in the scene; ${HOW_TO_ADD}`,
    );
  }
});

test("the four „Zaklnij” show the movement and the thing of „Otul”", () => {
  // decision: D-720 "The four „Zaklnij” (D-792) are the exception to a movement and a prop of an action's own: all four show those of „Otul”"
  for (const kind of ENCHANTINGS) {
    assert.equal(chosen(kind).movement, chosen("wrap").movement, kind);
    assert.deepEqual(chosen(kind).held, chosen("wrap").held, kind);
  }
});

test("the image an action stands on under reduced motion shows every thing the character holds", () => {
  for (const kind of actions) {
    const { movement, held } = chosen(kind);
    const { things = {} } = movement.images?.[movement.still] ?? {};
    const shown = Object.keys(things).map((hand) => held[hand]);
    for (const thing of Object.values(held).filter(Boolean))
      assert.ok(shown.includes(thing), `${kind}: ${thing}`);
  }
});

test("every movement of an action outside a fight and gathering moves the figure by whole pixels", () => {
  // decision: D-711 "The scene puts the figure of a described movement (D-710) together from the part drawings of its archetype, moved by whole pixels and turned by quarter turns alone"
  const shifts = actions.flatMap((kind) =>
    chosen(kind).movement.images.flatMap(({ shift = {} }, index) =>
      Object.entries(shift).map(([way, by]) => ({ kind, index, way, by })),
    ),
  );
  assert.ok(shifts.length > 0, "precondition");
  for (const { kind, index, way, by } of shifts)
    assert.ok(Number.isInteger(by), `${kind}, image ${index}: ${way} ${by}`);
});

test("„Wyrzuć” and „Załóż” show whole within the second they take at 1×, and only „Załóż” does not repeat", () => {
  // decision: D-720 "Outside a fight a movement that repeats keeps its own beat at every pace"
  for (const kind of ["drop", "equip"])
    assert.ok(movementLength(chosen(kind).movement) <= 1000, kind);
  assert.deepEqual(
    actions.filter((kind) => !chosen(kind).movement.repeats),
    ["equip"],
  );
});

test("„Wędruj”, „Idź” and „Idź — ognisko” walk in their own movement on the way and on in place at the edge", () => {
  // decision: D-720 "At an action done at the campfire the character faces the campfire, and at „Eksploruj”, „Wędruj”, „Idź” and „Idź — ognisko” it faces right once it stands at the right edge, where at the last three it walks on in place for as long as the action lasts"
  for (const kind of ["wander", "walkTo", "walkToCampfire"])
    assert.equal(
      chosen(kind, null, "way").movement,
      chosen(kind).movement,
      kind,
    );
});

test("„Opatrz” holds a poultice where the item is one, and a bandage otherwise", () => {
  // decision: D-720 "At these actions the prop is held in the hand and tells which action the character does, not which item is its target; only at „Opatrz” does it differ with the item"
  const holds = (item) =>
    Object.values(chosen("tend", item).held).filter(Boolean);
  assert.deepEqual(holds("bandage"), ["bandage"]);
  assert.deepEqual(holds("poultice"), ["poultice"]);
  assert.deepEqual(
    actions.filter((kind) => PLAYS[kind]?.targets !== undefined),
    ["tend"],
  );
});
