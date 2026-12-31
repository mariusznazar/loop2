// The flint of the backpack and its two lightings, „Skrzesaj — ognisko” and „Skrzesaj — {rzecz}”
// (D-560, D-561, D-451). Every number below is written out by hand: a lighting lasts 5 game minutes,
// a campfire takes 2 sticks and burns 60 minutes, a stick burns 3 minutes, a flint of the data
// withstands 20 uses and shortens nothing, and no action lasts under one game minute (D-374).
import assert from "node:assert/strict";
import { test } from "node:test";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { offsetToAxial, sameHex } from "../../dist/browser/sim/hex.js";
import {
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { actionPrice } from "../../dist/browser/sim/action-price.js";
import { actionRefusal, judgeProgram } from "../../dist/browser/sim/program.js";
import { checkProgram } from "../../dist/browser/sim/program-check.js";
import {
  newMapRun,
  pickActivity,
  stepMinute,
} from "../../dist/browser/sim/run.js";
import { streamState } from "../../dist/browser/sim/random.js";
import { actionMinutes } from "../../dist/browser/sim/skills.js";
import {
  discover,
  newUnderstanding,
} from "../../dist/browser/sim/understanding.js";
import { programFromRules, ruleActivity } from "./program-fixture.mjs";
import { newKnowingGame, withEdgeSolved } from "./understanding-fixture.mjs";

const mapId = "forest";
const forest = MAPS[mapId];
const characterId = 1;
const entrance = offsetToAxial(forest.entrance.col, forest.entrance.row);
const stick = "stick";
const FLINT = "flint";
const CAMP = { kind: "flintCampfire" };
const THING = { kind: "flintItem", item: stick };
const ALWAYS = { kind: "always" };
const IDLE = programFromRules();

/** A piece of the flint with the given shortening, uses and wear. */
const flint = (shortening = 0, uses = 20, wear = 0) => ({
  kind: FLINT,
  numbers: { shortening, uses },
  wear,
});

/**
 * A run at minute 0 at the entrance, with the given sticks and flint pieces in the backpack and
 * campfires on the map, the entrance revealed unless said otherwise.
 */
function at({
  seed = 3,
  sticks = 2,
  flints = [flint()],
  campfires = [],
  revealed = true,
} = {}) {
  const { run } = newMapRun(forest, seed, IDLE, { mapId, characterId });
  const backpack = Object.fromEntries(
    Object.keys(run.character.backpack).map((id) => [id, 0]),
  );
  return {
    ...run,
    campfires,
    tiles: run.tiles.map((tile) =>
      sameHex(tile.at, run.character.at) ? { ...tile, revealed } : tile,
    ),
    character: {
      ...run.character,
      backpack: { ...backpack, [stick]: sticks, [FLINT]: flints.length },
      backpackPieces: flints,
    },
  };
}

const unlit = () => [{ at: entrance, minutesLeft: 0 }];

/** The run with `action` as its current activity, ending in the next minute. */
const endingNext = (run, action) => ({
  ...run,
  current: {
    activity: ruleActivity(action),
    startMinute: run.minute - 4,
    endMinute: run.minute + 1,
    stepTo: null,
  },
});

const step = (run) => stepMinute(run, forest, IDLE);

test("„Skrzesaj — ognisko” and „Skrzesaj” stand right after „Zapal” in the group Ogień, 5 minutes each, with the icon sparkles", () => {
  // decision: D-560 "The lighting with a flint is two actions of the group „Ogień” (D-290), „Skrzesaj — ognisko” and „Skrzesaj — {rzecz}”"
  const ids = Object.keys(ACTIONS);
  const after = ids.indexOf("lightItem");
  assert.deepEqual(ids.slice(after + 1, after + 3), [
    "flintCampfire",
    "flintItem",
  ]);
  for (const [id, label, description] of [
    [
      "flintCampfire",
      "Skrzesaj — ognisko",
      "Zapala ognisko na kafelku postaci krzesiwem.",
    ],
    [
      "flintItem",
      "Skrzesaj",
      "Zapala krzesiwem przedmiot, który potem pali się sam i grzeje postać.",
    ],
  ]) {
    const def = ACTIONS[id];
    assert.equal(def.label, label);
    assert.equal(def.description, description);
    assert.equal(def.group, "fire");
    assert.equal(def.minutes, 5);
    assert.equal(def.icon, "flint-item");
    assert.equal(def.natureEnergy, undefined);
  }
});

test("the meeting of the craftsman, not a flint made, brings both actions into the Understanding", () => {
  // decision: D-1110 "The meeting of the craftsman (D-541) brings the flint, „Skrzesaj — ognisko” and „Skrzesaj”, and with them their tree, „Krzesanie ognia” (D-195), whether or not the flint it leaves found room in the chest."
  for (const id of ["flintCampfire", "flintItem"])
    assert.deepEqual(ACTIONS[id].revealedBy, {
      kind: "met",
      archetype: "craftsman",
    });
});

test("„Skrzesaj — ognisko” refuses for the campfire, its fire, the sticks and then the flint", () => {
  // decision: D-380 "„Skrzesaj” names the lack of a flint where „Zapal” names the lack of nature energy, after the lack of the pieces."
  // decision: D-560 "With no flint in the backpack neither is carried out."
  const nothing = { sticks: 0, flints: [] };
  assert.equal(actionRefusal(at(nothing), CAMP), "tu nie stoi ognisko");
  assert.equal(
    actionRefusal(
      at({ ...nothing, campfires: [{ at: entrance, minutesLeft: 30 }] }),
      CAMP,
    ),
    "ognisko już płonie",
  );
  assert.equal(
    actionRefusal(at({ sticks: 1, flints: [], campfires: unlit() }), CAMP),
    "brakuje 1 × patyk",
  );
  assert.equal(
    actionRefusal(at({ flints: [], campfires: unlit() }), CAMP),
    "brakuje 1 × krzesiwo",
  );
  assert.equal(actionRefusal(at({ campfires: unlit() }), CAMP), null);
});

test("„Skrzesaj — {rzecz}” refuses as „Zapal” does, and for the flint where „Zapal” names the energy", () => {
  // decision: D-72 "Every thing to light is lit on a revealed tile alone, as the stick is"
  // decision: D-380 "„Skrzesaj” names the lack of a flint where „Zapal” names the lack of nature energy, after the lack of the pieces."
  assert.equal(
    actionRefusal(at({ sticks: 0, flints: [], revealed: false }), THING),
    "kafelek nieodkryty",
  );
  assert.equal(
    actionRefusal(at({ sticks: 0, flints: [] }), THING),
    "brakuje 1 × patyk",
  );
  assert.equal(
    actionRefusal(at({ flints: [] }), THING),
    "brakuje 1 × krzesiwo",
  );
  assert.equal(actionRefusal(at(), THING), null);
});

test("both actions are refused in combat", () => {
  // decision: D-560 "Both are carried out outside combat, on the tile of the character"
  const program = programFromRules(
    { condition: ALWAYS, action: CAMP },
    { condition: ALWAYS, action: THING },
  );
  const judged = judgeProgram(at({ campfires: unlit() }), program, {
    combat: { health: 100, opponentHealth: 10 },
  });
  assert.deepEqual(
    [judged.rules[1].reason, judged.rules[2].reason],
    ["trwa walka", "trwa walka"],
  );
});

test("a finished „Skrzesaj” lights the fire and takes its pieces and one use of the flint, and none before it ends", () => {
  // decision: D-560 "Both are carried out outside combat, on the tile of the character"
  // decision: D-561 "Each finished „Skrzesaj” takes one use from the flint of the backpack that it takes"
  const camp = endingNext(at({ campfires: unlit() }), CAMP);
  const waiting = step({
    ...camp,
    current: { ...camp.current, endMinute: camp.minute + 2 },
  }).run;
  assert.equal(waiting.character.backpack[stick], 2);
  assert.equal(waiting.character.backpackPieces[0].wear, 0);

  const lit = step(camp).run;
  assert.equal(lit.campfires[0].minutesLeft, 60);
  assert.equal(lit.character.backpack[stick], 0);
  assert.equal(lit.character.backpackPieces[0].wear, 1);

  const thing = step(endingNext(at(), THING)).run;
  assert.equal(thing.burningItems.length, 1);
  assert.equal(thing.character.backpack[stick], 1);
  assert.equal(thing.character.backpackPieces[0].wear, 1);
});

test("a finished „Skrzesaj — ognisko” reveals „Zasil” with its tree and „Rozbierz — ognisko”, and a finished „Zapal” of the same campfire also the condition on nature energy", () => {
  // decision: D-121 "The first finished „Skrzesaj”, of a campfire or of a thing to light, brings „Zasil” and not the condition „Energia natury”"
  const flintCamp = endingNext(at({ campfires: unlit() }), CAMP);
  const flintLit = step(flintCamp);
  const flintFound = discover(
    newUnderstanding(),
    flintCamp,
    flintLit.run,
    flintLit.events,
  );
  assert.deepEqual(flintFound.revealed.actions, [
    "feedCampfire",
    "dismantleCampfire",
  ]);
  assert.deepEqual(flintFound.revealed.conditions, []);

  const spellCamp = endingNext(at({ campfires: unlit() }), {
    kind: "lightCampfire",
  });
  const spellLit = step(spellCamp);
  const spellFound = discover(
    newUnderstanding(),
    spellCamp,
    spellLit.run,
    spellLit.events,
  );
  assert.deepEqual(spellFound.revealed.actions, [
    "feedCampfire",
    "dismantleCampfire",
  ]);
  assert.deepEqual(spellFound.revealed.conditions, ["natureEnergyBelow"]);
});

test("a finished „Skrzesaj” with no flint in the backpack reveals nothing", () => {
  // decision: D-121 "The first finished „Skrzesaj”, of a campfire or of a thing to light, brings „Zasil” and not the condition „Energia natury”"
  const camp = endingNext(at({ flints: [], campfires: unlit() }), CAMP);
  const { run, events } = step(camp);
  assert.equal(run.campfires[0].minutesLeft, 0, "precondition: no lighting");
  assert.equal(discover(newUnderstanding(), camp, run, events), null);
});

test("a lighting that finds no flint at its end takes nothing", () => {
  const run = step(
    endingNext(at({ flints: [], campfires: unlit() }), CAMP),
  ).run;
  assert.equal(run.campfires[0].minutesLeft, 0);
  assert.equal(run.character.backpack[stick], 2);
});

// Catches a lighting an attack interrupts that keeps its pieces or its use all the same: the attack of
// Las — głębiej comes in the next minute, and the lighting is lost with nothing taken, neither then nor
// by the end of its encounter.
test("an attack that interrupts „Skrzesaj” takes neither the pieces nor the use of the flint", () => {
  // decision: D-560 "Each uses up the pieces that „Zapal” with the same target uses up and one use of the flint; the pieces and the use leave together when the lighting finishes, and a lighting an attack interrupts takes neither."
  // decision: D-561 "Each finished „Skrzesaj” takes one use from the flint of the backpack that it takes"
  for (const action of [CAMP, THING]) {
    // Past the cooldown of the map's attacker, so that the next minute may draw its attack.
    const start = endingNext(
      { ...at({ campfires: unlit() }), minute: 200 },
      action,
    );
    // This generator state draws 0.0074537..., below the map's 0.028 chance of an attack in a minute.
    let run = {
      ...start,
      attackRandom: 35,
      current: { ...start.current, endMinute: start.minute + 3 },
    };
    run = stepMinute(run, MAPS.forestDeep, IDLE).run;
    assert.equal(run.current, null, "the lighting is lost");
    assert.notEqual(run.activeCombat, null, "an attack came");
    for (let minute = 0; minute < 5; minute += 1)
      run = stepMinute(run, MAPS.forestDeep, IDLE).run;
    assert.equal(run.character.backpack[stick], 2);
    assert.equal(run.character.backpackPieces[0].wear, 0);
    assert.equal(run.campfires[0].minutesLeft, 0);
  }
});

test("the use comes from the flint that came first to the backpack", () => {
  // decision: D-451 "„Skrzesaj” takes the piece it uses, the flint, from the backpack, where the flint lies, and none from the gear (D-560). „Naostrz” sharpens the tool the gear holds, a hatchet in a pocket or a pickaxe in the main hand, and where it uses up no stone it takes the use of a whetstone from the backpack (D-955). Besides these, only „Rozpal latarenką — ognisko”, which takes a use of a lantern there (D-560), and the two actions at a furnace below use such a piece of the backpack."
  // decision: D-561 "Each finished „Skrzesaj” takes one use from the flint of the backpack that it takes, the first of them to come there (D-23)"
  const run = step(
    endingNext(at({ flints: [flint(0, 20, 3), flint(0, 20, 7)] }), THING),
  ).run;
  assert.deepEqual(
    run.character.backpackPieces.map((piece) => piece.wear),
    [4, 7],
  );
});

test("a flint at its last use breaks, leaves the backpack and gives the event of a broken piece in that minute", () => {
  // decision: D-561 "Each finished „Skrzesaj” takes one use from the flint of the backpack that it takes, the first of them to come there (D-23), and a flint whose borne uses reach the uses it withstands breaks and leaves the backpack."
  const start = at({ flints: [flint(0, 20, 19), flint(0, 20, 5)] });
  const { run, events } = step(endingNext(start, THING));
  assert.equal(run.character.backpack[FLINT], 1);
  assert.deepEqual(run.character.backpackPieces, [flint(0, 20, 5)]);
  assert.deepEqual(
    events.filter((event) => event.kind === "pieceBroke"),
    [{ kind: "pieceBroke", minute: start.minute + 1, item: FLINT }],
  );
});

test("the first flint of the backpack shortens both lightings by its minutes, down to one game minute", () => {
  // decision: D-560 "Both are carried out outside combat, on the tile of the character, and last 5 game minutes, less what the branches of the tree (D-562) and the flint (D-469) take off."
  for (const action of [CAMP, THING]) {
    const minutes = (flints) =>
      actionMinutes(5, action.kind, {}, action.item, at({ flints }).character);
    assert.equal(minutes([]), 5);
    assert.equal(minutes([flint(2), flint(4)]), 3);
    assert.equal(minutes([flint(9)]), 1);
  }
  const program = programFromRules({ condition: ALWAYS, action: CAMP });
  const picked = pickActivity(
    at({ flints: [flint(2)], campfires: unlit() }),
    program,
  ).run;
  assert.equal(picked.current.endMinute - picked.current.startMinute, 3);
});

test("the check of a program accepts both actions", () => {
  const program = programFromRules(
    { condition: ALWAYS, action: CAMP },
    { condition: ALWAYS, action: THING },
  );
  const game = createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state;
  assert.deepEqual(checkProgram(program, null), program);
  const sent = send(
    setProgram(game, program).state,
    { mapId, characterId },
    0,
  ).state;
  assert.deepEqual(checkProgram(program, sent.run), program);
});

// The tree of lighting a fire with a flint (D-562): a character that bought its branches of the tree
// by hand, with the level of 5 that the last of them needs (D-496).
const withRanks = (ranks) => ({
  fireStriking: { practice: 30, ranks },
});

test("„Wprawne krzesanie” takes 1 minute off each finished lighting for each rank, and „Zapal” none", () => {
  // decision: D-562 "Each rank of a branch of „Krzesanie ognia” gives"
  const skills = withRanks({ quickFlint: 2 });
  assert.equal(actionMinutes(5, "flintCampfire", skills), 3);
  assert.equal(actionMinutes(5, "flintItem", skills, stick), 3);
  assert.equal(actionMinutes(5, "lightCampfire", skills), 5);
  assert.equal(
    actionMinutes(5, "flintCampfire", withRanks({ quickFlint: 3 })),
    2,
  );
});

test("„Sucha hubka” lights the campfire with no sticks, and „Zapal — ognisko” keeps its two", () => {
  // decision: D-562 "Each rank of a branch of „Krzesanie ognia” gives"
  const dry = withRanks({ dryTinder: 1 });
  assert.deepEqual(actionPrice("flintCampfire", dry).pieces, []);
  assert.deepEqual(actionPrice("lightCampfire", dry).pieces, [
    { item: "stick", count: 2 },
  ]);
  const bare = at({ sticks: 0, campfires: unlit() });
  const start = { ...bare, character: { ...bare.character, skills: dry } };
  assert.equal(actionRefusal(start, CAMP), null);
  const lit = step(endingNext(start, CAMP)).run;
  assert.equal(lit.campfires[0].minutesLeft, 60);
  assert.equal(lit.character.backpackPieces[0].wear, 1);
  assert.notEqual(actionRefusal(start, { kind: "lightCampfire" }), null);
});

// „Oszczędne krzesanie” (D-562): each bought rank gives a finished lighting with the flint a chance of
// 25 % that it takes no use of the flint, drawn at the end of the lighting from the map run's own
// generator, started from the run's seed (D-22). The seeds below are literal; their first draws, read
// off that generator, are 0.3645 for seed 5, 0.5708 for seed 4, 0.5090 for seed 3 and 0.2253 for seed 42.
/** The wear of the flint after one finished lighting `action` of a run with `seed` and the given ranks. */
function wearAfter(seed, ranks, action = THING) {
  const start = at({ seed, campfires: unlit() });
  const skilled = {
    ...start,
    character: { ...start.character, skills: withRanks(ranks) },
  };
  return step(endingNext(skilled, action)).run.character.backpackPieces[0].wear;
}

test("the generator of the flint starts from the seed of the map run, as the others do (D-22)", () => {
  // decision: D-561 "With the branch „Oszczędne krzesanie” bought, chance decides whether a finished „Skrzesaj” takes no use, by the chance its ranks give (D-562), from a random generator of its own (D-22)."
  const { run } = newMapRun(forest, 5, IDLE, { mapId, characterId });
  assert.equal(run.flintRandom, streamState(5, "sparing"));
  assert.notEqual(run.flintRandom, streamState(5, "gather"));
});

test("with no bought rank a finished lighting takes its use and draws nothing", () => {
  const start = at({ seed: 5, campfires: unlit() });
  const { run } = step(endingNext(start, THING));
  assert.equal(run.character.backpackPieces[0].wear, 1);
  assert.equal(run.flintRandom, start.flintRandom);
});

test("at two ranks seed 5 spares the use, at one rank it does not; seed 4 and seed 3 do not spare at two ranks", () => {
  // decision: D-561 "With the branch „Oszczędne krzesanie” bought, chance decides whether a finished „Skrzesaj” takes no use, by the chance its ranks give (D-562), from a random generator of its own (D-22)."
  // decision: D-562 "Each rank of a branch of „Krzesanie ognia” gives"
  assert.equal(wearAfter(5, { slowFlint: 2 }), 0);
  assert.equal(
    wearAfter(5, { slowFlint: 2 }),
    0,
    "the same seed, the same result",
  );
  assert.equal(wearAfter(5, { slowFlint: 1 }), 1);
  assert.equal(wearAfter(42, { slowFlint: 1 }), 0);
  assert.equal(wearAfter(4, { slowFlint: 2 }), 1);
  assert.equal(wearAfter(3, { slowFlint: 2 }), 1);
});

test("in a long run at two ranks, of six finished lightings with seed 5 the 1st, 5th and 6th spare the use", () => {
  const start = at({ seed: 5, sticks: 6, campfires: unlit() });
  let run = {
    ...start,
    character: { ...start.character, skills: withRanks({ slowFlint: 2 }) },
  };
  const wears = [];
  for (let lighting = 0; lighting < 6; lighting += 1) {
    run = step(endingNext(run, THING)).run;
    wears.push(run.character.backpackPieces[0].wear);
  }
  assert.deepEqual(wears, [0, 1, 2, 3, 3, 3]);
});

test("a spared lighting keeps the sticks, the campfire and the flint's piece as without the branch", () => {
  for (const action of [CAMP, THING]) {
    const start = at({ seed: 5, campfires: unlit() });
    const withBranch = step(
      endingNext(
        {
          ...start,
          character: {
            ...start.character,
            skills: withRanks({ slowFlint: 2 }),
          },
        },
        action,
      ),
    ).run;
    const without = step(endingNext(start, action)).run;
    assert.equal(withBranch.character.backpackPieces[0].wear, 0);
    assert.equal(without.character.backpackPieces[0].wear, 1);
    assert.deepEqual(withBranch.character.backpack, without.character.backpack);
    assert.deepEqual(withBranch.campfires, without.campfires);
    assert.equal(withBranch.burningItems.length, without.burningItems.length);
  }
});

test("the draws of gathering, attacks, wandering and pieces stay the same with and without the branch", () => {
  const start = at({ seed: 5, campfires: unlit() });
  const withBranch = step(
    endingNext(
      {
        ...start,
        character: { ...start.character, skills: withRanks({ slowFlint: 2 }) },
      },
      THING,
    ),
  ).run;
  const without = step(endingNext(start, THING)).run;
  for (const field of [
    "gatherRandom",
    "attackRandom",
    "wanderRandom",
    "pieceRandom",
  ]) {
    assert.equal(withBranch[field], without[field], field);
  }
});
