// The time of a described movement (D-710), the choice of the movement for a doing (D-18) and the
// list of the described movements the plays name, on movements and plays written here.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  chooseMovement,
  movementImage,
  playedMovements,
} from "../../dist/browser/view/scene-movement.js";

/** An image told apart by its shift forward. */
const image = (forward, beats) => ({
  parts: {
    farArm: { drawing: "straight" },
    farLeg: { drawing: "straight" },
    nearLeg: { drawing: "straight" },
    torso: { drawing: "upright" },
    head: { drawing: "level" },
    nearArm: { drawing: "bent", turns: 1 },
  },
  shift: { forward, up: 0 },
  ...(beats === undefined ? {} : { beats }),
});

/** Images of 100, 300 and 100 ms: 500 ms in all, the still one the second. */
const described = (more = {}) => ({
  kind: "described",
  images: [image(0), image(1, 3), image(2)],
  beatMs: 100,
  repeats: false,
  still: 1,
  holds: {},
  ...more,
});

const shown = (movement, passed, given) =>
  movementImage(movement, passed, given).shift.forward;

test("with no time given, each image lasts its beats", () => {
  const movement = described();
  assert.equal(shown(movement, 0, null), 0);
  assert.equal(shown(movement, 99, null), 0);
  assert.equal(shown(movement, 100, null), 1);
  assert.equal(shown(movement, 399, null), 1);
  assert.equal(shown(movement, 400, null), 2);
});

test("with less time than its length, every image shortens by the same share", () => {
  const movement = described();
  // Half of 500 ms: the images last 50, 150 and 50 ms.
  assert.equal(shown(movement, 49, 250), 0);
  assert.equal(shown(movement, 50, 250), 1);
  assert.equal(shown(movement, 199, 250), 1);
  assert.equal(shown(movement, 200, 250), 2);
});

test("with more time than its length, the movement goes no slower", () => {
  const movement = described();
  assert.equal(shown(movement, 100, 5000), 1);
  assert.equal(shown(movement, 400, 5000), 2);
});

test("after the end, a movement that does not repeat stands on its last image", () => {
  // decision: D-710 "Given less time than its length, the whole movement goes faster, and given more it goes no slower; one that does not repeat stands on its last image"
  const movement = described();
  assert.equal(shown(movement, 500, null), 2);
  assert.equal(shown(movement, 60_000, null), 2);
  assert.equal(shown(movement, 250, 250), 2);
  // A doing with no time left has its movement over already.
  assert.equal(shown(movement, 0, 0), 2);
});

test("a movement that repeats starts again after its last image", () => {
  const movement = described({ repeats: true });
  assert.equal(shown(movement, 500, null), 0);
  assert.equal(shown(movement, 1100, null), 1);
});

test("the same instant asked twice gives the same image", () => {
  const movement = described({ repeats: true });
  assert.equal(shown(movement, 450, null), 2);
  assert.equal(shown(movement, 450, null), 2);
});

test("with no time passed to count, as under reduced motion, the movement stands on its still image", () => {
  assert.equal(shown(described(), null, null), 1);
  assert.equal(shown(described({ still: 2 }), null, 250), 2);
});

const STAND = { kind: "sheet", sheet: "idle" };
const RUN = { kind: "sheet", sheet: "run", when: "way" };

const movements = {
  stand: STAND,
  run: RUN,
  onTheWay: described({ when: "way" }),
  atThePlace: described(),
  everywhere: described({ when: "both" }),
  swing: described({ holds: { near: "stick" } }),
  give: described({ holds: { near: null, far: "cloth" } }),
};

const nothingLacking = () => false;
const choose = (plays, doing, phase, lacks = nothingLacking) =>
  chooseMovement(movements, plays, doing, phase, lacks);
const gather = { kind: "gather", target: "stick" };

for (const [name, atWay, atPlace] of [
  ["onTheWay", "onTheWay", "stand"],
  ["atThePlace", "run", "atThePlace"],
  ["everywhere", "everywhere", "everywhere"],
]) {
  test(`the movement ${name} plays in the phases its description names`, () => {
    // decision: D-710 "The description gives the rhythm of the movement, whether it repeats, when it plays — on the way, at the place or both, and at the place where it says nothing"
    const plays = { gather: { movements: name } };
    assert.equal(choose(plays, gather, "way").movement, movements[atWay]);
    assert.equal(choose(plays, gather, "place").movement, movements[atPlace]);
  });
}

test("a play with a movement for the way and one for the place gives each its own", () => {
  // The play's slot says when each plays, so one described for the place serves the way too.
  const plays = {
    patrol: { movements: { way: "atThePlace", place: "everywhere" } },
  };
  const doing = { kind: "patrol", target: "stick" };
  assert.equal(choose(plays, doing, "way").movement, movements.atThePlace);
  assert.equal(choose(plays, doing, "place").movement, movements.everywhere);
});

test("the row of a target changes only what it names", () => {
  // decision: D-710 "The data that give an action its movement may put another thing into a hand than the description names."
  const plays = {
    strike: {
      movements: "swing",
      things: { near: "club" },
      turnsToProp: true,
      targets: {
        hatchet: { things: { near: "axe" } },
        stick: { movements: "atThePlace" },
      },
    },
  };
  const hatchet = choose(plays, { kind: "strike", target: "hatchet" }, "place");
  assert.equal(hatchet.movement, movements.swing);
  assert.deepEqual(hatchet.held, { near: "axe" });
  assert.equal(hatchet.turnsToProp, true);
  const stick = choose(plays, { kind: "strike", target: "stick" }, "place");
  assert.equal(stick.movement, movements.atThePlace);
  assert.equal(stick.turnsToProp, true);
  const other = choose(plays, { kind: "strike", target: "club" }, "place");
  assert.deepEqual(other.held, { near: "club" });
});

test("a play fills a hand the movement leaves to it and keeps the movement's own thing in the other", () => {
  const plays = { wrap: { movements: "give", things: { near: "moss" } } };
  const doing = { kind: "wrap", target: null };
  assert.deepEqual(choose(plays, doing, "place").held, {
    near: "moss",
    far: "cloth",
  });
  assert.deepEqual(
    choose({ wrap: { movements: "give" } }, doing, "place").held,
    { far: "cloth" },
  );
});

test("the character turns to the prop only while the play's movement plays at the place", () => {
  const plays = { gather: { movements: "everywhere", turnsToProp: true } };
  assert.equal(choose(plays, gather, "place").turnsToProp, true);
  assert.equal(choose(plays, gather, "way").turnsToProp, false);
});

test("the character walks across the prop only at the place, and a target's row can keep it on one side", () => {
  // decision: D-18 "A new movement of a character is added by a change of data alone"
  const plays = {
    craft: {
      movements: "everywhere",
      walksAcross: true,
      targets: { moss: { walksAcross: false } },
    },
  };
  const across = (target, phase) =>
    choose(plays, { kind: "craft", target }, phase).walksAcross;
  assert.equal(across("stick", "place"), true);
  assert.equal(across("stick", "way"), false);
  assert.equal(across("moss", "place"), false);
});

for (const kind of ["kick", "hitTaken"]) {
  test(`a play added by data gives ${kind} its movement`, () => {
    // decision: D-18 "A new movement of a character is added by a change of data alone"
    const doing = { kind, target: null };
    assert.equal(choose({}, doing, "place").movement, STAND);
    const plays = { [kind]: { movements: "atThePlace" } };
    assert.equal(choose(plays, doing, "place").movement, movements.atThePlace);
  });
}

test("a doing with no play, and no doing at all, run on the way and stand at the place", () => {
  const nothing = { held: {}, turnsToProp: false, walksAcross: false };
  for (const doing of [{ kind: "eat", target: null }, null]) {
    assert.deepEqual(choose({}, doing, "way"), { movement: RUN, ...nothing });
    assert.deepEqual(choose({}, doing, "place"), {
      movement: STAND,
      ...nothing,
    });
  }
});

test("a figure that lacks a drawing of the movement runs or stands as with no play", () => {
  const plays = { gather: { movements: "everywhere", turnsToProp: true } };
  const lacking = (movement) => movement === movements.everywhere;
  assert.deepEqual(choose(plays, gather, "place", lacking), {
    movement: STAND,
    held: {},
    turnsToProp: false,
    walksAcross: false,
  });
  assert.equal(choose(plays, gather, "way", lacking).movement, RUN);
});

test("what the figure lacks is asked with the things the play puts in the hands", () => {
  const plays = { strike: { movements: "swing", things: { near: "club" } } };
  const lacksClub = (_movement, held) => held.near === "club";
  const doing = { kind: "strike", target: null };
  assert.equal(choose(plays, doing, "place", lacksClub).movement, STAND);
});

test("the list names each described movement once with what its hands hold, leaving out sheets", () => {
  const plays = {
    gather: { movements: "run" },
    strike: {
      movements: "swing",
      targets: {
        club: { things: { near: "club" } },
        hatchet: { turnsToProp: true },
      },
    },
    kick: { movements: "swing" },
    patrol: { movements: { way: "everywhere", place: "atThePlace" } },
  };
  const listed = playedMovements(
    { ...movements, run: { kind: "sheet", sheet: "run" } },
    plays,
  );
  assert.deepEqual(
    listed.map(({ id, held, by }) => ({ id, held, by })),
    [
      {
        id: "swing",
        held: { near: "stick" },
        by: [
          { kind: "strike", target: null, phase: null },
          { kind: "kick", target: null, phase: null },
        ],
      },
      {
        id: "swing",
        held: { near: "club" },
        by: [{ kind: "strike", target: "club", phase: null }],
      },
      {
        id: "everywhere",
        held: {},
        by: [{ kind: "patrol", target: null, phase: "way" }],
      },
      {
        id: "atThePlace",
        held: {},
        by: [{ kind: "patrol", target: null, phase: "place" }],
      },
    ],
  );
  assert.equal(listed[0].movement, movements.swing);
});

test("the list leaves out a movement's own thing that every play replaces", () => {
  const plays = {
    strike: { movements: "swing", things: { near: "club" } },
    kick: { movements: "swing", things: { near: "axe" } },
  };
  assert.deepEqual(
    playedMovements(movements, plays).map(({ held }) => held),
    [{ near: "club" }, { near: "axe" }],
  );
});

/** A table of things as these functions read it: which identifiers have a picture. */
const things = { club: {}, axe: {} };
const withThings = (plays, target) =>
  chooseMovement(
    movements,
    plays,
    { kind: "strike", target },
    "place",
    nothingLacking,
    things,
  );

test("a hand the play gives to the thing of the doing holds the thing of its target", () => {
  const plays = { strike: { movements: "give", targetInHand: "near" } };
  assert.deepEqual(withThings(plays, "club").held, {
    near: "club",
    far: "cloth",
  });
  assert.deepEqual(withThings(plays, "axe").held, {
    near: "axe",
    far: "cloth",
  });
});

test("a target with no picture among the things leaves that hand empty and the movement plays", () => {
  // decision: D-832 "A thing of „Ucisk” whose picture the game's data do not hold leaves the hand empty, and the movement plays all the same."
  // The movement's own stick does not stand in for the thing.
  const plays = { strike: { movements: "swing", targetInHand: "near" } };
  for (const target of ["moss", null]) {
    const choice = withThings(plays, target);
    assert.equal(choice.movement, movements.swing);
    assert.deepEqual(choice.held, {});
  }
});

test("the list holds one entry for each thing that can fill the hand, and one for the empty hand", () => {
  const plays = { strike: { movements: "swing", targetInHand: "near" } };
  assert.deepEqual(
    playedMovements(movements, plays, things).map(({ held, by }) => ({
      held,
      by,
    })),
    [
      { held: {}, by: [{ kind: "strike", target: null, phase: null }] },
      {
        held: { near: "club" },
        by: [{ kind: "strike", target: "club", phase: null }],
      },
      {
        held: { near: "axe" },
        by: [{ kind: "strike", target: "axe", phase: null }],
      },
    ],
  );
});
