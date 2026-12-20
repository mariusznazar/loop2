// The action „Wyrzuć — {rzecz}” in a map run: one piece out of the backpack in one game minute, outside
// combat, lost; the piece that came first for a kind kept piece by piece; nothing from the gear; the
// refusal with no piece in the backpack and the pick of the next rule; its targets, its price, and that
// it adds no practice. Expectations come from D-484 (what the action does), D-474 (the piece that came
// first), D-380 (the words of its refusal), D-290 (its group), D-363 (its price), D-443 (its targets
// follow the properties of the items) and D-120 (an action no character skill grows is open to every
// character and adds no practice), in foundations/decisions.md; every expected value is written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { SKILLS } from "../../dist/browser/sim/data/skills.js";
import { itemTargets } from "../../dist/browser/sim/action-targets.js";
import { newBackpack } from "../../dist/browser/sim/character.js";
import {
  advanceMinutes,
  createCharacter,
  newGame,
  send,
} from "../../dist/browser/sim/game.js";
import {
  actionPrice,
  actionRefusal,
  chooseActivity,
} from "../../dist/browser/sim/program.js";
import {
  checkProgram,
  ProgramCheckError,
} from "../../dist/browser/sim/program-check.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { fullUnderstanding, withEdgeSolved } from "./understanding-fixture.mjs";
import { programFromRules, ruleActivity } from "./program-fixture.mjs";

const SEED = 3;
const ALA = 1;
const FOREST = MAPS.forest;
const ALWAYS = { kind: "always" };
const rule = (condition, action) => ({ condition, action });
const REAL_MS = 1760000000003;

/** A piece of the club with the numbers given and no wear, written out so one piece is told from another. */
const clubPiece = (damage, blows) => ({
  kind: "club",
  numbers: { damage, blows },
  wear: 0,
});

/**
 * A map run of Las at minute 0 with the backpack holding `backpack` as counts and `backpackPieces` as
 * pieces, and the gear holding `gear` and `gearPieces` in the slots given; the rest of the run is as
 * the game makes it.
 */
function runWith({
  backpack = {},
  backpackPieces = [],
  gear = {},
  gearPieces = {},
} = {}) {
  const { run } = newMapRun(FOREST, SEED, programFromRules(), {
    mapId: "forest",
    characterId: ALA,
  });
  return {
    ...run,
    character: {
      ...run.character,
      backpack: { ...newBackpack(), ...backpack },
      backpackPieces,
      gear: { ...run.character.gear, ...gear },
      gearPieces: { ...run.character.gearPieces, ...gearPieces },
    },
  };
}

/** The run with `action` as its current activity, ending in the next game minute. */
function carrying(run, action) {
  return {
    ...run,
    current: {
      activity: ruleActivity(action),
      startMinute: run.minute,
      endMinute: run.minute + 1,
      stepTo: null,
    },
  };
}

/** The run after one game minute under an empty program, which picks nothing. */
const stepped = (run) => stepMinute(run, FOREST, programFromRules()).run;

/**
 * A game state with the character sent to Las, its Understanding holding everything the data lists,
 * its run changed by `patch(run)`.
 */
function sentWith(patch) {
  const sent = send(
    {
      ...createCharacter(withEdgeSolved(newGame()), "Ala").state,
      understanding: fullUnderstanding(),
    },
    { mapId: "forest", characterId: ALA },
    REAL_MS,
  ).state;
  return { ...sent, run: { ...sent.run, ...patch(sent.run) } };
}

// Catches a carried-out „Wyrzuć” that takes its piece at once, takes several, or leaves it on the tile
// or in the chest of the team: the minute is the one it takes, and the piece is lost.
test("a carried-out „Wyrzuć — patyk” takes one stick out of the backpack in one game minute, and the piece is on no tile and in no chest", () => {
  // decision: D-484 "„Wyrzuć — {rzecz}” is an ordinary action of the character, carried out outside combat, that takes 1 game minute and takes one piece of its item out of the backpack"
  // decision: D-484 "The piece is lost: it is left on no tile and goes into no chest"
  assert.ok(ACTIONS.drop, "precondition: the action drop is in the data");
  const before = sentWith((run) => ({
    character: {
      ...run.character,
      backpack: { ...run.character.backpack, stick: 3 },
    },
    current: {
      activity: ruleActivity({ kind: "drop", item: "stick" }),
      startMinute: run.minute,
      endMinute: run.minute + 1,
      stepTo: null,
    },
  }));
  assert.equal(before.run.character.backpack.stick, 3, "precondition");
  const after = advanceMinutes(before, 1).state;
  assert.equal(after.run.minute, before.run.minute + 1, "one game minute");
  assert.equal(after.run.character.backpack.stick, 2, "one piece out");
  assert.deepEqual(
    after.run.tiles.map((tile) => tile.stock),
    before.run.tiles.map((tile) => tile.stock),
    "no piece left on a tile",
  );
  assert.deepEqual(after.team, before.team, "no piece put into the chest");
});

// Catches a drop that takes the piece that came last, or the more worn one, instead of the one that
// came first to the backpack (D-474).
test("of a kind kept piece by piece, „Wyrzuć — tłuk” takes the piece that came first to the backpack, whatever its numbers", () => {
  // decision: D-474 "The chest and the backpack keep the pieces of a kind kept piece by piece in the order they came into them, a piece that comes in taking the last place, and where the game itself picks a piece of such a kind it takes the first"
  // decision: D-474 "The chest and the backpack keep the pieces of a kind kept piece by piece in the order they came into them, a piece that comes in taking the last place, and where the game itself picks a piece of such a kind it takes the first: at „Zabierz” (D-179), at the refill of an empty slot of the gear (D-457), at „Załóż — {rzecz}” (D-458) and at „Wyrzuć — {rzecz}” (D-484)."
  assert.ok(ACTIONS.drop, "precondition: the action drop is in the data");
  const first = clubPiece(11, 18);
  const second = clubPiece(13, 22);
  const after = stepped(
    carrying(
      runWith({ backpack: { club: 2 }, backpackPieces: [first, second] }),
      { kind: "drop", item: "club" },
    ),
  );
  assert.equal(after.character.backpack.club, 1);
  assert.deepEqual(after.character.backpackPieces, [second]);
});

// Catches a drop that takes from the gear, or that takes a piece of the gear before refusing: the gear
// stands as it was, and the rule with no piece in the backpack is refused in the words of its row.
test("with the club on the gear and none in the backpack, „Wyrzuć — tłuk” is refused as „brakuje 1 × tłuk” and the program picks the next rule", () => {
  // decision: D-380 "„Wyrzuć — {rzecz}” with none in the backpack reads „brakuje 1 × {rzecz}”"
  // decision: D-484 "Where the backpack holds no piece of the item, the program passes over a rule with „Wyrzuć — {rzecz}” and picks a later one"
  // decision: D-455 "„Wyrzuć — {rzecz}” (D-484), which takes a piece from the backpack too, takes none from the gear."
  assert.ok(ACTIONS.drop, "precondition: the action drop is in the data");
  const run = runWith({
    gear: { mainHand: "club" },
    gearPieces: { mainHand: clubPiece(11, 18) },
  });
  assert.equal(
    actionRefusal(run, { kind: "drop", item: "club" }),
    "brakuje 1 × tłuk",
  );
  const picked = chooseActivity(
    run,
    programFromRules(
      rule(ALWAYS, { kind: "drop", item: "club" }),
      rule(ALWAYS, { kind: "wander" }),
    ),
  );
  assert.equal(picked.action.kind, "wander");
});

// Catches a drop of a kind counted in pieces that takes a piece of another kind off the list of pieces:
// such a kind has no piece on the list, so the list stays whole.
test("„Wyrzuć — patyk” with a club kept piece by piece in the backpack takes one stick and leaves the club's piece", () => {
  // decision: D-484 "„Wyrzuć — {rzecz}” is an ordinary action of the character, carried out outside combat, that takes 1 game minute and takes one piece of its item out of the backpack, never out of the gear."
  const club = clubPiece(11, 18);
  const after = stepped(
    carrying(
      runWith({ backpack: { stick: 2, club: 1 }, backpackPieces: [club] }),
      { kind: "drop", item: "stick" },
    ),
  );
  assert.equal(after.character.backpack.stick, 1);
  assert.equal(after.character.backpack.club, 1);
  assert.deepEqual(after.character.backpackPieces, [club]);
});

// Catches a drop that lands with no piece of its item left and takes one all the same, leaving a count
// below zero. The game's own picks never start it so, but a saved game state the load admits can hold
// such an action under way (D-213).
test("a „Wyrzuć — patyk” that lands with no stick in the backpack takes nothing and leaves the backpack as it was", () => {
  // decision: D-484 "„Wyrzuć — {rzecz}” is an ordinary action of the character, carried out outside combat, that takes 1 game minute and takes one piece of its item out of the backpack, never out of the gear."
  const club = clubPiece(11, 18);
  const run = runWith({ backpack: { club: 1 }, backpackPieces: [club] });
  const after = stepped(carrying(run, { kind: "drop", item: "stick" }));
  assert.equal(after.character.backpack.stick, 0);
  assert.deepEqual(after.character.backpack, run.character.backpack);
  assert.deepEqual(after.character.backpackPieces, [club]);
});

// Catches a drop that takes its piece from the gear in place of the backpack, or that empties the gear
// slot when it takes the backpack's piece.
test("with a club on the gear and one in the backpack, „Wyrzuć — tłuk” takes the backpack's and leaves the gear as it was", () => {
  // decision: D-484 "„Wyrzuć — {rzecz}” is an ordinary action of the character, carried out outside combat, that takes 1 game minute and takes one piece of its item out of the backpack, never out of the gear."
  // decision: D-455 "„Wyrzuć — {rzecz}” (D-484), which takes a piece from the backpack too, takes none from the gear."
  assert.ok(ACTIONS.drop, "precondition: the action drop is in the data");
  const gearPiece = clubPiece(11, 18);
  const backpackPiece = clubPiece(13, 22);
  const run = runWith({
    backpack: { club: 1 },
    backpackPieces: [backpackPiece],
    gear: { mainHand: "club" },
    gearPieces: { mainHand: gearPiece },
  });
  const after = stepped(carrying(run, { kind: "drop", item: "club" }));
  assert.equal(after.character.backpack.club, 0);
  assert.deepEqual(after.character.backpackPieces, []);
  assert.deepEqual(after.character.gear, run.character.gear, "the gear");
  assert.deepEqual(
    after.character.gearPieces,
    run.character.gearPieces,
    "the pieces of the gear",
  );
});

// Catches a target list that leaves out an item of the data, a check that takes a name the data lack,
// and a program that keeps a target the data never held.
test("the targets of „Wyrzuć” are every item of the data, the program check takes each and refuses an identifier the data lack", () => {
  // decision: D-443 "An action is a verb with a target, and the targets a verb takes follow from the properties of the items in the game's data"
  // decision: D-363 "„Wyrzuć” with an item as the target is an action whose price its target gives too"
  assert.ok(ACTIONS.drop, "precondition: the action drop is in the data");
  assert.deepEqual(itemTargets("drop"), Object.keys(ITEMS));
  for (const item of Object.keys(ITEMS))
    assert.doesNotThrow(
      () =>
        checkProgram(
          programFromRules(rule(ALWAYS, { kind: "drop", item })),
          null,
        ),
      `drop with ${item}`,
    );
  for (const item of ["unobtainium", "toString", "__proto__", "", "Patyk"])
    assert.throws(
      () =>
        checkProgram(
          programFromRules(rule(ALWAYS, { kind: "drop", item })),
          null,
        ),
      (error) => error instanceof ProgramCheckError,
      `drop with ${JSON.stringify(item)}`,
    );
});

// Catches a price that names an item the target does not, or a price with nature energy, or a bare
// verb that prices a piece it does not use.
test("the price of „Wyrzuć” with a target is one piece of it, and the bare verb costs nothing", () => {
  // decision: D-363 "„Wyrzuć” with an item as the target is an action whose price its target gives too, the price of each target being one piece of it"
  assert.ok(ACTIONS.drop, "precondition: the action drop is in the data");
  assert.deepEqual(actionPrice("drop", {}, "club"), {
    pieces: [{ item: "club", count: 1 }],
    natureEnergy: 0,
  });
  assert.deepEqual(actionPrice("drop", {}, "stick"), {
    pieces: [{ item: "stick", count: 1 }],
    natureEnergy: 0,
  });
  assert.deepEqual(actionPrice("drop", {}), { pieces: [], natureEnergy: 0 });
});

// Catches a drop that adds practice to a skill, or a skill that grows it in the data.
test("„Wyrzuć” adds no practice: no character skill grows it, and a carried-out one leaves the skills as they were", () => {
  // decision: D-120 "An action that no character skill grows, such as a move onto a neighbouring tile, is open to every character"
  // D-193 (named by the test of the targets of the verbs in action-targets.test.mjs): an action no character skill grows adds no practice.
  assert.equal(
    Object.values(SKILLS).some((skill) =>
      skill.grownBy.some((pair) => pair.action === "drop"),
    ),
    false,
  );
  assert.ok(ACTIONS.drop, "precondition: the action drop is in the data");
  const run = runWith({ backpack: { stick: 1 } });
  const after = stepped(carrying(run, { kind: "drop", item: "stick" }));
  assert.equal(
    after.character.backpack.stick,
    0,
    "precondition: the piece went",
  );
  assert.deepEqual(after.character.skills, run.character.skills);
});

// Catches a drop marked as an action of combat, which would let the combat pick take it.
test("a rule of „Wyrzuć” is no action of combat: its row carries no combat effect and no mark of being carried out in combat", () => {
  // decision: D-484 "„Wyrzuć — {rzecz}” is an ordinary action of the character, carried out outside combat, that takes 1 game minute and takes one piece of its item out of the backpack, never out of the gear."
  assert.ok(ACTIONS.drop, "precondition: the action drop is in the data");
  assert.equal(ACTIONS.drop.combat, undefined);
  assert.equal(ACTIONS.drop.alsoInCombat, undefined);
});
