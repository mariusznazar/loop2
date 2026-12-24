// The movement each resource is gathered in, from the game's data alone, so that a resource that enters
// with no movement is named here, and the whole pixels every described movement of the data moves by.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MOVEMENTS, PLAYS } from "../../dist/browser/sim/data/movements.js";
import { RESOURCES } from "../../dist/browser/sim/data/resources.js";
import {
  chooseMovement,
  movementLength,
} from "../../dist/browser/view/scene-movement.js";

const GATHERINGS = ["gather", "patrol"];
const resources = Object.keys(RESOURCES);

const movementOf = (kind, target) =>
  chooseMovement(MOVEMENTS, PLAYS, { kind, target }, "place", () => false)
    .movement;

/** What a movement shows and at what beat, whatever its name: a copy under another name is the same. */
const shownBy = ({ images, beatMs }) => JSON.stringify([images, beatMs]);

/** The names of the movements a play can show: of its row and of each target's, on the way and at the place. */
const movementsOf = ({ targets = {}, ...row }) =>
  [row, ...Object.values(targets)]
    .flatMap(({ movements = [] }) => movements)
    .flatMap((named) =>
      typeof named === "string" ? named : Object.values(named),
    );

// invariant: scene-picture-coverage
test("every resource is gathered in a movement of its own, which no other resource and no other action plays", () => {
  // decision: D-720 "The game's data name the movement and the prop of each resource"
  const taken = new Map(
    Object.entries(PLAYS)
      .filter(([kind]) => !GATHERINGS.includes(kind))
      .flatMap(([kind, play]) =>
        movementsOf(play).map((id) => [shownBy(MOVEMENTS[id]), kind]),
      ),
  );
  for (const resource of resources) {
    const movement = movementOf("gather", resource);
    assert.ok(
      movement.kind === "described" && movement.repeats,
      `the resource ${resource} has no movement of gathering that repeats; ` +
        'the section "Movements" of the skill loop2-scene-art says how to add one',
    );
    const other = taken.get(shownBy(movement));
    assert.equal(
      other,
      undefined,
      `${resource} is gathered in the movement of ${other}`,
    );
    taken.set(shownBy(movement), resource);
  }
});

test("„Obchód” plays the movement of „Zbierz” at every resource", () => {
  // decision: D-720 "The scene shows „Zbierz” and „Obchód” by the movement and the prop of the resource they gather"
  for (const resource of resources)
    assert.equal(
      movementOf("patrol", resource),
      movementOf("gather", resource),
      resource,
    );
});

test("a movement of gathering shows whole at 4×, where „Zbierz” with the walk to the prop takes 2.5 s", () => {
  for (const resource of resources) {
    const length = movementLength(movementOf("gather", resource));
    assert.ok(length <= 2500 - 640, `${resource}: ${length} ms`);
  }
});

test("every described movement of the data moves the figure by whole pixels", () => {
  // decision: D-711 "The scene puts the figure of a described movement (D-710) together from the part drawings of its archetype, moved by whole pixels and turned by quarter turns alone"
  const described = Object.entries(MOVEMENTS).filter(
    ([, { kind }]) => kind === "described",
  );
  assert.ok(described.length >= resources.length, "precondition");
  for (const [id, { images }] of described)
    images.forEach(({ shift }, index) => {
      if (shift === undefined) return;
      for (const way of ["forward", "up"])
        assert.ok(
          Number.isInteger(shift[way]),
          `${id}, image ${index}: ${way} ${shift[way]}`,
        );
    });
});
