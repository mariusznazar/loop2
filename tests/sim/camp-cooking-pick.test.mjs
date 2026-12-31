// The pick of a camp program for the two cooking actions: „Ugotuj” and „Ugotuj w garnku” start only at a
// campfire of the camp that burns, asked before the pieces; hunger is no reason to refuse them; the
// pieces come from the chest above what the player leaves; the chest needs room for the portions once
// the pieces left; a character that cannot cook, or cannot cook in the pot, passes the rule over (D-1004,
// D-1008, D-126, D-992, D-1024, D-376, D-196). Every expected value is written out here.
import { campCharacter, campEntry, campStore, rule } from "./camp-fixture.mjs";
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  campPick,
  campPickReads,
  cooksAt,
} from "../../dist/browser/sim/camp-pick.js";
import { BALANCE } from "../../dist/browser/sim/data/balance.js";
import { createCharacter } from "../../dist/browser/sim/game.js";
import { resetByScope } from "../../dist/browser/sim/reset-scope.js";
import { programWithRules } from "./program-fixture.mjs";
import { newKnowingGame } from "./understanding-fixture.mjs";

const EAT_BERRY = { kind: "eat", item: "berry" };
const cookDish = (item) => ({ kind: "cookDish", item });
const cookPot = (item) => ({ kind: "cookPot", item });

const FIRE = (noEnergy) => ({ kind: "fire", noEnergy });
const LEAVE = (item) => ({ kind: "leave", item });
const MISSING = (item) => ({ kind: "missing", item });

/** The cook with the „Duży garnek” branch bought, as the cooking tree names it. */
const potCook = () => campCharacter("cook", { cooking: { bigPot: 1 } });

/** One group under „Zawsze” with one rule under „Zawsze” for each action, in the order given. */
const doing = (...actions) =>
  programWithRules(actions.map((action) => rule(action)));

/** The first rule of `program` that starts, its stop, or null, as the pick of a camp gives them. */
function pick(program, store, who, entry = campEntry()) {
  return campPick(store, who, entry, program);
}

const starts = (action, minutes) => ({ action, minutes });

test("„Ugotuj” starts at a burning campfire of the camp with three berries of the chest, for a cook, in 15 minutes", () => {
  assert.deepEqual(
    pick(
      doing(cookDish("berrySoup")),
      campStore({ berry: 3 }, { fire: 10 }),
      campCharacter("cook"),
    ),
    starts(cookDish("berrySoup"), 15),
  );
});

test("„Ugotuj w garnku” starts for a cook with the big pot, with nine berries, in 25 minutes", () => {
  assert.deepEqual(
    pick(
      doing(cookPot("berrySoup")),
      campStore({ berry: 9 }, { fire: 10 }),
      potCook(),
    ),
    starts(cookPot("berrySoup"), 25),
  );
});

test("a cooking asks for a burning campfire of the camp before any piece, and names the fire as the stop", () => {
  // decision: D-1004 "A campfire that does not burn does not stop the dressing, stops the drying as it stops every making, and stops a cooking only as far as the cooking itself asks for the fire (D-1024)."
  // Catches a cooking that takes its pieces or looks at hunger before the fire.
  const cook = campCharacter("cook");
  assert.deepEqual(
    pick(doing(cookDish("berrySoup")), campStore({ berry: 3 }), cook),
    FIRE(false),
  );
  assert.deepEqual(
    pick(doing(cookDish("berrySoup")), campStore({}), cook),
    FIRE(false),
  );
  assert.deepEqual(
    pick(doing(cookPot("berrySoup")), campStore({}), potCook()),
    FIRE(false),
  );
});

test("hunger is no reason to refuse a cooking, though it refuses a making", () => {
  // decision: D-1004 "Dressing a carcass, drying meat and cooking are work that brings food back too, and hunger stops none of them."
  // Catches a cooking refused by the starving rule that holds back a making.
  const hungry = { satiety: BALANCE.body.starvingBelow - 1 };
  assert.deepEqual(
    pick(
      doing(cookDish("berrySoup")),
      campStore({ berry: 3 }, { fire: 10 }),
      campCharacter("cook"),
      campEntry(hungry),
    ),
    starts(cookDish("berrySoup"), 15),
  );
  assert.deepEqual(
    pick(
      doing(cookPot("berrySoup")),
      campStore({ berry: 9 }, { fire: 10 }),
      potCook(),
      campEntry(hungry),
    ),
    starts(cookPot("berrySoup"), 25),
  );
});

test("the pieces come from the chest above what the player leaves, and a short chest names the berry", () => {
  // Catches a cooking that takes the reserve the player asked to leave, or ignores a short chest.
  const cook = campCharacter("cook");
  const program = doing(cookDish("berrySoup"));
  assert.deepEqual(
    pick(
      program,
      campStore({ berry: 4 }, { fire: 10, leave: { berry: 1 } }),
      cook,
    ),
    starts(cookDish("berrySoup"), 15),
  );
  assert.deepEqual(
    pick(
      program,
      campStore({ berry: 3 }, { fire: 10, leave: { berry: 1 } }),
      cook,
    ),
    LEAVE("berry"),
  );
  assert.deepEqual(
    pick(program, campStore({ berry: 2 }, { fire: 10 }), cook),
    MISSING("berry"),
  );
});

test("a pot takes three times the pieces of the bare cooking, so eight berries are short of it", () => {
  assert.deepEqual(
    pick(
      doing(cookPot("berrySoup")),
      campStore({ berry: 8 }, { fire: 10 }),
      potCook(),
    ),
    MISSING("berry"),
  );
});

test("the chest needs room for the portions counted after the pieces left", () => {
  // Catches a cooking that counts the pieces it takes as still in the chest: a chest filled to its
  // capacity still starts a cooking that frees room for the portions by taking its pieces.
  const cook = campCharacter("cook");
  const full = { berry: 3, moss: BALANCE.chestCapacity - 3 };
  assert.deepEqual(
    pick(doing(cookDish("berrySoup")), campStore(full, { fire: 10 }), cook),
    starts(cookDish("berrySoup"), 15),
  );
});

test("a chest over its capacity has no room for the portion once the pieces left", () => {
  // Catches a cooking that asks the chest for no room at all for what it makes.
  const over = { berry: 3, moss: BALANCE.chestCapacity };
  assert.deepEqual(
    pick(
      doing(cookDish("berrySoup")),
      campStore(over, { fire: 10 }),
      campCharacter("cook"),
    ),
    { kind: "full" },
  );
});

test("`cooksAt` refuses a character that is no cook, and the pot to a cook without the big pot", () => {
  // decision: D-1026 "„Ugotuj — {potrawa}”, which the cook alone carries out with no pot of its own, lasts 15 game minutes and gives one portion, and „Ugotuj w garnku” takes three times its ingredients, lasts 25 game minutes and gives 3 portions."
  // Catches a `cooksAt` that lets every character cook, or every cook use the pot.
  const mage = campCharacter("elementalMage", { cooking: { bigPot: 1 } });
  const cook = campCharacter("cook");
  assert.equal(cooksAt(mage, cookDish("berrySoup")), false);
  assert.equal(cooksAt(mage, cookPot("berrySoup")), false);
  assert.equal(cooksAt(cook, cookPot("berrySoup")), false);
  assert.equal(cooksAt(cook, cookDish("berrySoup")), true);
  assert.equal(cooksAt(potCook(), cookPot("berrySoup")), true);
});

test("a character that cannot cook passes the cooking over and the next rule starts", () => {
  // decision: D-1026 "„Ugotuj — {potrawa}”, which the cook alone carries out with no pot of its own, lasts 15 game minutes and gives one portion, and „Ugotuj w garnku” takes three times its ingredients, lasts 25 game minutes and gives 3 portions."
  // Catches a cook's rule refused for a non-cook instead of passed over (D-126).
  const mage = campCharacter("elementalMage");
  assert.deepEqual(
    pick(
      doing(cookDish("berrySoup"), EAT_BERRY),
      campStore({ berry: 3 }, { fire: 10 }),
      mage,
    ),
    starts(EAT_BERRY, 5),
  );
  assert.equal(
    pick(
      doing(cookDish("berrySoup")),
      campStore({ berry: 3 }, { fire: 10 }),
      mage,
    ),
    null,
  );
});

test("a cook without the big pot passes „Ugotuj w garnku” over and the next rule starts", () => {
  // Catches the pot refused for a missing branch instead of passed over (D-126, D-196).
  const cook = campCharacter("cook");
  assert.deepEqual(
    pick(
      doing(cookPot("berrySoup"), cookDish("berrySoup")),
      campStore({ berry: 9 }, { fire: 10 }),
      cook,
    ),
    starts(cookDish("berrySoup"), 15),
  );
  assert.equal(
    pick(
      doing(cookPot("berrySoup")),
      campStore({ berry: 9 }, { fire: 10 }),
      cook,
    ),
    null,
  );
});

test("a reset that takes the branches leaves the rule „Ugotuj w garnku” in its camp program, passed over", () => {
  // decision: D-196 "A rule that holds it stays in the program after a reset of the game has taken the branches, and is passed over (D-126)."
  const made = createCharacter(newKnowingGame(), "Ala", "cook").state;
  const [ala] = made.team.characters;
  const entry = {
    id: made.nextProgramId,
    name: "Obóz",
    kind: "camp",
    program: doing(cookPot("berrySoup")),
    contentRevision: 0,
  };
  const before = {
    ...made,
    team: {
      ...made.team,
      characters: [
        {
          ...ala,
          skills: {
            ...ala.skills,
            cooking: { practice: 0, ranks: { bigPot: 1 } },
          },
        },
      ],
    },
    programs: [...made.programs, entry],
    nextProgramId: entry.id + 1,
  };
  const reset = resetByScope(
    before,
    {
      characters: true,
      chest: false,
      maps: false,
      discoveries: false,
      programs: false,
    },
    0,
  ).state;
  const kept = reset.programs.find((each) => each.id === entry.id);
  assert.deepEqual(kept, entry);
  const [ela] = createCharacter(reset, "Ela", "cook").state.team.characters;
  assert.equal(
    pick(kept.program, campStore({ berry: 9 }, { fire: 10 }), ela),
    null,
  );
});

test("the reads hold the dish minutes that a rule's „Działanie potrawy” compares with", () => {
  // Catches a pick that does not look again when the dish's minutes cross a number of its program.
  const program = programWithRules([
    {
      condition: {
        connective: "all",
        parts: [
          { kind: "dishBelow", value: 30 },
          { kind: "dishBelow", value: 5 },
        ],
      },
      action: EAT_BERRY,
    },
  ]);
  assert.deepEqual(
    campPickReads(program, campCharacter("cook")).dishMinutes,
    [30, 5],
  );
});

test("„Działanie potrawy” below a number reads the dish of the camp, and no dish reads as 0 minutes", () => {
  // Catches a condition that reads a map's dish or ignores a dish that works at the camp.
  const program = doing(EAT_BERRY);
  const withRule = programWithRules([
    { condition: { kind: "dishBelow", value: 30 }, action: EAT_BERRY },
  ]);
  const cook = campCharacter("cook");
  assert.deepEqual(
    pick(withRule, campStore({ berry: 3 }, { fire: 10 }), cook),
    starts(EAT_BERRY, 5),
  );
  assert.equal(
    pick(
      withRule,
      campStore({ berry: 3 }, { fire: 10 }),
      cook,
      campEntry({ dish: { item: "berrySoup", minutesLeft: 40 } }),
    ),
    null,
  );
  assert.deepEqual(
    pick(
      program,
      campStore({ berry: 3 }, { fire: 10 }),
      cook,
      campEntry({ dish: { item: "berrySoup", minutesLeft: 40 } }),
    ),
    starts(EAT_BERRY, 5),
  );
});
