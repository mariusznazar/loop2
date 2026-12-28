// What the end of an action of a character at the camp changes, or why it ends in nothing (D-994,
// D-995, D-998, D-999, D-560).
import assert from "node:assert/strict";
import { test } from "node:test";
import { campLanded } from "../../dist/browser/sim/camp-landing.js";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import { createCharacter } from "../../dist/browser/sim/game.js";
import { drawPiece } from "../../dist/browser/sim/pieces.js";
import { newSkills } from "../../dist/browser/sim/skills.js";
import { newKnowingGame } from "./understanding-fixture.mjs";

const EAT_BERRY = { kind: "eat", item: "berry" };
const LIGHT = { kind: "lightCampfire" };
const STRIKE = { kind: "flintCampfire" };
const FEED = { kind: "feedCampfire", item: "stick" };
const craft = (item) => ({ kind: "craft", item });

const MISSING = (item) => ({ kind: "missing", item });
const LEAVE = (item) => ({ kind: "leave", item });
const FIRE = (noEnergy) => ({ kind: "fire", noEnergy });
const FULL = { kind: "full" };

/** A character of a new game, of the archetype `archetypeId`, with the bought `ranks`. */
function character(archetypeId = "elementalMage", ranks = {}) {
  const [first] = createCharacter(newKnowingGame(), "Ala", archetypeId).state
    .team.characters;
  const skills = newSkills(ARCHETYPES[archetypeId].predispositions);
  for (const [skill, bought] of Object.entries(ranks))
    skills[skill] = { practice: 0, ranks: bought };
  return { ...first, skills };
}

const flint = (wear = 0) => ({
  kind: "flint",
  numbers: { shortening: 0, uses: 20 },
  wear,
});

/** The camp's part of a landing: the chest holding `pieces`, an extinguished campfire unless `fire`. */
function store(pieces, { fire = 0, leave = {}, chestPieces = [] } = {}) {
  return {
    chest: { pieces },
    chestPieces,
    campfireMinutes: fire,
    leaveAtLeast: leave,
  };
}

/** An entry of the camp whose `action` is at its end. */
function entry(action, { satiety = 50, natureEnergy = 100 } = {}) {
  return {
    satiety,
    natureEnergy,
    seed: 7,
    pieceRandom: 11,
    flintRandom: 13,
    current: { action, minutes: 5, minutesLeft: 1 },
    stop: null,
  };
}

function land(action, camp, { who = character(), ...body } = {}) {
  return campLanded(camp, who, entry(action, body));
}

const practiceOf = (who, skill) => who.skills[skill]?.practice;

/** Nothing of the camp, the character or the entry but the action under way has changed. */
function assertNothing(result, camp, who, action, body, reason) {
  assert.deepEqual(result.store, camp);
  assert.deepEqual(result.character, who);
  assert.deepEqual(result.camp, { ...entry(action, body), current: null });
  assert.equal(result.made, null);
  assert.deepEqual(result.practice, {});
  assert.deepEqual(result.reason, reason);
}

// Catches a meal that leaves the piece, the satiety or the branch out, or passes the cap.
test("„Zjedz” takes the piece and adds the food and the branch to satiety, up to the cap", () => {
  const who = character("elementalMage", { eating: { nourishingMeal: 1 } });
  const camp = store({ berry: 2 }, { fire: 100 });
  const result = land(EAT_BERRY, camp, { who, satiety: 50 });
  assert.deepEqual(result.store.chest.pieces, { berry: 1 });
  assert.equal(result.camp.satiety, 80);
  assert.equal(result.store.campfireMinutes, 100);
  assert.equal(result.camp.current, null);
  assert.equal(result.reason, null);
  assert.equal(result.made, null);
  assert.equal(land(EAT_BERRY, camp, { satiety: 90 }).camp.satiety, 100);
  assert.equal(land(EAT_BERRY, camp, { satiety: 150 }).camp.satiety, 100);
  assert.deepEqual(land(EAT_BERRY, store({ berry: 1 })).store.chest.pieces, {});
});

// Catches the warm meal of a map given at the camp, or anything else of the entry moved by a meal.
test("a meal at the camp gives no warm meal", () => {
  const who = character("elementalMage", { eating: { warmMeal: 1 } });
  const camp = store({ berry: 1 }, { fire: 100 });
  const result = land(EAT_BERRY, camp, { who });
  assert.deepEqual(result.camp, {
    ...entry(EAT_BERRY),
    satiety: 75,
    current: null,
  });
  assert.deepEqual(Object.keys(result.store).sort(), Object.keys(camp).sort());
});

// Catches practice kept back, paid to a skill the character lacks, or paid twice.
test("an action that ends in effect adds its practice to the character's skills at once", () => {
  // decision: D-994 "An action that ends in effect at the camp adds its practice (D-193) to its character at once, with no completion of a map and nothing to collect."
  // decision: D-193 "An action ending in effect adds one practice to the character skill its pair of verb and target grows, in the game minute of that effect, even if the effect includes several pieces or tiles."
  const who = character("elementalMage");
  const result = land(EAT_BERRY, store({ berry: 1 }), { who, satiety: 100 });
  assert.deepEqual(result.practice, { eating: 1 });
  assert.equal(practiceOf(result.character, "eating"), 1);
  assert.equal(practiceOf(who, "eating"), 0);
  // The mage has no skill of making ropes.
  const rope = land(craft("rope"), store({ fiber: 3 }), { who });
  assert.deepEqual(rope.practice, {});
  assert.deepEqual(rope.character.skills, who.skills);
});

// Catches the food taken past what the player leaves, or a meal made of nothing.
test("a meal whose food is gone now ends in nothing with the reason", () => {
  // decision: D-999 "Work at the camp takes what it needs from the chest with no reserve, until the player sets at an item „Zostaw co najmniej” (D-503): the camp then leaves at least that many of the item in the chest."
  const who = character();
  const body = { satiety: 10 };
  for (const [camp, reason] of [
    [store({}), MISSING("berry")],
    [store({ berry: 2 }, { leave: { berry: 2 } }), LEAVE("berry")],
  ])
    assertNothing(
      land(EAT_BERRY, camp, { who, ...body }),
      camp,
      who,
      EAT_BERRY,
      body,
      reason,
    );
});

// Catches the minutes of a map, sticks or energy not taken, or taken twice.
test("a lighting takes its sticks and nature energy and gives the campfire 8 hours", () => {
  // decision: D-998 "Fuel fed to the campfire of the camp burns 12 times longer than on a map, and a lighting of that campfire gives it 8 hours of burning."
  // decision: D-63 "The pieces and the nature energy leave together when the lighting finishes, and a lighting an attack interrupts takes neither."
  const result = land(LIGHT, store({ stick: 3 }), { natureEnergy: 40 });
  assert.deepEqual(result.store.chest.pieces, { stick: 1 });
  assert.equal(result.camp.natureEnergy, 30);
  assert.equal(result.store.campfireMinutes, 480);
  assert.equal(result.camp.flintRandom, 13);
  assert.deepEqual(result.practice, { flameSpell: 1 });
  const clean = character("elementalMage", { flameSpell: { cleanFlame: 1 } });
  const free = store({ stick: 1 });
  const lit = land(LIGHT, free, { who: clean });
  assert.equal(lit.store.chest, free.chest);
  assert.equal(lit.store.campfireMinutes, 480);
});

// Catches the wrong flint worn, the energy of a mage asked, and a flint at its last use kept.
test("a flint lighting takes one use of the first flint of the chest, which leaves at its last", () => {
  // decision: D-560 "The campfire of the camp is lit only by a character that has a skill of lighting it and what the lighting takes, the flint being there one of the chest in place of the backpack."
  const who = character("craftsman");
  const camp = store(
    { stick: 2, flint: 2 },
    { chestPieces: [flint(), flint()] },
  );
  const result = land(STRIKE, camp, { who, natureEnergy: 0 });
  assert.deepEqual(result.store.chest.pieces, { flint: 2 });
  assert.deepEqual(result.store.chestPieces, [flint(1), flint()]);
  assert.equal(result.store.campfireMinutes, 480);
  assert.equal(result.camp.natureEnergy, 0);
  // No rank spares the use, so nothing is drawn.
  assert.equal(result.camp.flintRandom, 13);
  assert.deepEqual(result.practice, { fireStriking: 1 });

  const last = store(
    { stick: 2, flint: 2 },
    { chestPieces: [flint(19), flint()] },
  );
  const broke = land(STRIKE, last, { who });
  assert.deepEqual(broke.store.chest.pieces, { flint: 1 });
  assert.deepEqual(broke.store.chestPieces, [flint()]);
});

// Catches the draw of the spared use left out, or drawn from the generator of the pieces.
test("with „Oszczędne krzesanie” the chance to spare the use is drawn from the flint's generator", () => {
  // decision: D-22 "Every random draw of a character's work at the camp comes from generators seeded by the camp seed the game state keeps for that character, one generator for each kind of draw, and moves no draw of a map run."
  const who = character("craftsman", { fireStriking: { slowFlint: 2 } });
  const camp = store({ stick: 2, flint: 1 }, { chestPieces: [flint()] });
  const wears = [];
  let state = 13;
  for (let index = 0; index < 40; index += 1) {
    const result = campLanded(camp, who, {
      ...entry(STRIKE),
      flintRandom: state,
    });
    assert.notEqual(result.camp.flintRandom, state);
    assert.equal(result.camp.pieceRandom, 11);
    state = result.camp.flintRandom;
    wears.push(result.store.chestPieces[0].wear);
  }
  assert.deepEqual([...new Set(wears)].sort(), [0, 1]);
});

// Catches a lighting of a burning fire that takes, draws, pays or counts as a stop.
test("a lighting of a campfire somebody lit meanwhile ends in nothing and is no stop", () => {
  const mage = character("elementalMage");
  const craftsman = character("craftsman", {
    fireStriking: { slowFlint: 1 },
  });
  for (const [action, who] of [
    [LIGHT, mage],
    [STRIKE, craftsman],
  ]) {
    const camp = store(
      { stick: 2, flint: 1 },
      { fire: 1, chestPieces: [flint()] },
    );
    const result = land(action, camp, { who });
    assertNothing(result, camp, who, action, {}, null);
    assert.equal(result.store.chest, camp.chest);
  }
});

// Catches a lighting that takes hold without what it takes now.
test("a lighting that lacks its sticks, flint or energy at its end gives no fire", () => {
  const mage = character("elementalMage");
  const craftsman = character("craftsman");
  for (const [action, who, camp, body, reason] of [
    [LIGHT, mage, store({ stick: 1 }), {}, FIRE(false)],
    [LIGHT, mage, store({ stick: 2 }), { natureEnergy: 9 }, FIRE(true)],
    [STRIKE, craftsman, store({ stick: 2 }), {}, FIRE(false)],
    // The one flint is the one the player leaves (D-999).
    [
      STRIKE,
      craftsman,
      store(
        { stick: 2, flint: 1 },
        { leave: { flint: 1 }, chestPieces: [flint()] },
      ),
      {},
      FIRE(false),
    ],
  ])
    assertNothing(
      land(action, camp, { who, ...body }),
      camp,
      who,
      action,
      body,
      reason,
    );
});

// Catches a map's burning times, a branch not grown by the factor, a ceiling, and a dead fire kept dead.
test("„Zasil” adds 12 times the fuel's minutes with its branch, with no ceiling", () => {
  // decision: D-998 "Fuel fed to the campfire of the camp burns 12 times longer than on a map, and a lighting of that campfire gives it 8 hours of burning."
  // decision: D-69 "Each feeding of a campfire burning at the feeding's start adds, at the feeding's end, its minutes of burning to those the campfire has left then, however many those are, zero included, so a campfire that burnt out during the feeding burns again."
  const fed = (action, fire, options) =>
    land(action, store({ [action.item]: 1 }, { fire }), options).store;
  assert.equal(fed(FEED, 10).campfireMinutes, 250);
  assert.equal(fed(FEED, 0).campfireMinutes, 240);
  assert.equal(fed(FEED, 100000).campfireMinutes, 100240);
  const firewood = { kind: "feedCampfire", item: "firewood" };
  assert.equal(fed(firewood, 0).campfireMinutes, 480);
  const careful = character("elementalMage", {
    campfireCrafting: { carefulFeeding: 1 },
  });
  assert.equal(fed(FEED, 0, { who: careful }).campfireMinutes, 300);
  assert.deepEqual(fed(FEED, 0).chest.pieces, {});
});

// Catches the practice of feeding paid to a character without the skill, or feeding refused to it.
test("every character feeds the campfire, the practice going to one with the skill of the campfire", () => {
  // decision: D-560 "Every character may feed that campfire, the practice going to one that has the skill „Wytwarzanie ogniska”."
  const holder = character("elementalMage");
  const result = land(FEED, store({ stick: 1 }), { who: holder });
  assert.deepEqual(result.practice, { campfireCrafting: 1 });
  assert.equal(practiceOf(result.character, "campfireCrafting"), 1);
  const without = character("craftsman");
  delete without.skills.campfireCrafting;
  const other = land(FEED, store({ stick: 1 }), { who: without });
  assert.equal(other.store.campfireMinutes, 240);
  assert.deepEqual(other.practice, {});
  assert.deepEqual(other.character.skills, without.skills);
});

// Catches fuel that is gone and still feeds the fire.
test("„Zasil” whose fuel is gone now ends in nothing with the reason", () => {
  const who = character();
  for (const [camp, reason] of [
    [store({}, { fire: 5 }), MISSING("stick")],
    [store({ stick: 1 }, { fire: 5, leave: { stick: 1 } }), LEAVE("stick")],
  ])
    assertNothing(land(FEED, camp, { who }), camp, who, FEED, {}, reason);
});

// Catches ingredients kept, a thing not made, and a making spoilt by hunger or the dead fire.
test("a making takes its ingredients and gives the thing, hungry and with no fire too", () => {
  // decision: D-995 "The ingredients of a thing made at the camp leave the chest only when the making ends, and a making starts only where its result fits in the chest."
  // decision: D-995 "Neither hunger nor an extinguished campfire breaks off an action under way: the character only starts no next one."
  const who = character("craftsman");
  const result = land(craft("rope"), store({ fiber: 4 }), { who, satiety: 0 });
  assert.deepEqual(result.store.chest.pieces, { fiber: 1, rope: 1 });
  assert.deepEqual(result.store.chestPieces, []);
  assert.equal(result.made, "rope");
  assert.equal(result.reason, null);
  assert.equal(result.camp.pieceRandom, 11);
  assert.deepEqual(result.practice, { toolCrafting: 1 });
});

// Catches numbers not drawn, drawn from another generator, or the draw not kept.
test("a thing kept piece by piece comes with numbers drawn from the generator of pieces", () => {
  // decision: D-22 "The draw of the numbers of a piece made at the camp is a draw of that work."
  const who = character("craftsman");
  const camp = store(
    { stick: 2, stone: 1, rope: 1, flint: 1 },
    { fire: 1, chestPieces: [flint()] },
  );
  const result = land(craft("club"), camp, { who });
  const drawn = drawPiece("club", who.skills, 11);
  assert.deepEqual(result.store.chestPieces, [flint(), drawn.piece]);
  assert.equal(result.camp.pieceRandom, drawn.state);
  assert.equal(result.camp.flintRandom, 13);
  assert.equal(result.store.chest.pieces.club, 1);
});

// Catches ingredients taken where something is missing or the result has no room.
test("a making that lacks an ingredient or room at its end gives nothing and takes nothing", () => {
  // decision: D-999 "Work at the camp takes what it needs from the chest with no reserve, until the player sets at an item „Zostaw co najmniej” (D-503): the camp then leaves at least that many of the item in the chest."
  const who = character("craftsman");
  const action = craft("rope");
  for (const [camp, reason] of [
    [store({ fiber: 2 }, { fire: 1 }), MISSING("fiber")],
    [store({ fiber: 3 }, { fire: 1, leave: { fiber: 1 } }), LEAVE("fiber")],
    [store({ fiber: 3, stone: 60 }, { fire: 1 }), FULL],
  ])
    assertNothing(land(action, camp, { who }), camp, who, action, {}, reason);
});

// Catches an action no camp program holds carried out, or throwing, as a loaded save may give one.
test("an action no camp program holds ends in nothing", () => {
  const who = character();
  for (const action of [
    { kind: "kick" },
    { kind: "explore" },
    { kind: "drop", item: "stick" },
    { kind: "lightItem", item: "stick" },
    { kind: "craftCampfire" },
  ]) {
    const camp = store({ stick: 9 }, { fire: 1 });
    assertNothing(land(action, camp, { who }), camp, who, action, {}, null);
  }
});

// Catches a landing that writes into what it is given.
test("the landing changes nothing given", () => {
  const frozen = (value) => {
    if (typeof value === "object" && value !== null) {
      Object.values(value).forEach(frozen);
      Object.freeze(value);
    }
    return value;
  };
  const who = frozen(
    character("craftsman", { fireStriking: { slowFlint: 1 } }),
  );
  const camp = frozen(
    store({ stick: 2, flint: 1 }, { chestPieces: [flint(19)] }),
  );
  const result = campLanded(camp, who, frozen(entry(STRIKE)));
  assert.equal(result.store.campfireMinutes, 480);
});
