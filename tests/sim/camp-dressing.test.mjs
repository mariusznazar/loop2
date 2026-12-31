// „Opraw” and the drying of meat at the camp: what starts beside hunger and a campfire that does not
// burn, what the end of a dressing leaves in the chest, what „Zostaw co najmniej” holds back and who
// makes a waited meat (D-992, D-1004, D-1008, D-1310 to D-1313, D-244). Every expected value is
// written out here.
import {
  campCharacter,
  campEntry,
  campProgramsOf,
  campStore,
  rule,
  under,
} from "./camp-fixture.mjs";
import assert from "node:assert/strict";
import { test } from "node:test";
import { campLanded } from "../../dist/browser/sim/camp-landing.js";
import {
  campCharacterMinute,
  campFrame,
  campFrameState,
  campMinuteStarts,
} from "../../dist/browser/sim/camp-minutes.js";
import { campPick } from "../../dist/browser/sim/camp-pick.js";
import { createCharacter, withSaveTime } from "../../dist/browser/sim/game.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { waitedThings } from "../../dist/browser/sim/waited-things.js";
import { frozen } from "./frozen.mjs";
import { programFromRules, programWithRules } from "./program-fixture.mjs";
import { newKnowingGame } from "./understanding-fixture.mjs";

const DRESS_WOLF = { kind: "dress", item: "wolfCarcass" };
const DRY = { kind: "craft", item: "driedMeat" };
const EAT = { kind: "eat", item: "driedMeat" };

const pick = (rules, store, who, satiety = 100) =>
  campPick(
    frozen(store),
    who,
    frozen(campEntry({ satiety })),
    programWithRules(rules),
  );

const cook = (ranks = {}) => campCharacter("cook", { dressing: ranks });

const ending = (action, rest = {}) =>
  campEntry({ current: under(action, 20, 1), ...rest });

/** A team numbered from 1, each member with an archetype and the rules of a camp program. */
function team(people, { pieces = {}, fire = 0 } = {}) {
  let game = newKnowingGame();
  for (const { archetype } of people)
    game = createCharacter(game, "Ala", archetype).state;
  const { characters } = game.team;
  const { programs, campPrograms } = campProgramsOf(people);
  const entries = {};
  for (const [index, { entry = {} }] of people.entries())
    entries[characters[index].id] = campEntry(entry);
  return {
    ...game,
    programs: [...game.programs, ...programs],
    nextProgramId: 40,
    campPrograms,
    team: { ...game.team, chest: { pieces } },
    camp: {
      ...game.camp,
      campfireMinutes: fire,
      leaveAtLeast: {},
      characters: entries,
    },
  };
}

function passed(state, minutes) {
  let frame = campFrame(state);
  for (let minute = 0; minute < minutes; minute += 1) {
    frame = campMinuteStarts(frame);
    for (const index of state.team.characters.keys())
      frame = campCharacterMinute(frame, index, false);
  }
  return campFrameState(frame);
}

test("a hungry cook starts a dressing beside a campfire that does not burn, with no knife", () => {
  // decision: D-1004 "A campfire that does not burn does not stop the dressing, stops the drying as it stops every making, and stops a cooking only as far as the cooking itself asks for the fire (D-1024)."
  // decision: D-1004 "Dressing a carcass, drying meat and cooking are work that brings food back too, and hunger stops none of them."
  // decision: D-1313 "The dressing, „Opraw — {tusza}”, which the cook alone carries out (D-479), needs its carcass and neither a knife nor another tool nor a fire, on a map and at the camp."
  const started = pick(
    [rule(DRESS_WOLF)],
    campStore({ wolfCarcass: 1 }),
    cook(),
    5,
  );
  assert.deepEqual(started.action, DRESS_WOLF);
});

test("a character that is no cook passes a rule of dressing over", () => {
  // decision: D-1313 "The dressing, „Opraw — {tusza}”, which the cook alone carries out (D-479), needs its carcass and neither a knife nor another tool nor a fire, on a map and at the camp."
  const store = campStore({ wolfCarcass: 1, stick: 1 }, { fire: 10 });
  const rules = [rule(DRESS_WOLF), rule({ kind: "craft", item: "driedBerry" })];
  for (const archetype of ["elementalMage", "craftsman"])
    assert.deepEqual(
      pick(
        rules,
        { ...store, chest: { pieces: { wolfCarcass: 1, berry: 5 } } },
        campCharacter(archetype),
      ).action,
      { kind: "craft", item: "driedBerry" },
      archetype,
    );
  assert.equal(
    pick([rule(DRESS_WOLF)], store, campCharacter("craftsman")),
    null,
  );
});

test("a dressing takes the carcass from the chest and puts its meat into it, hungry and with no fire", () => {
  // decision: D-1313 "The carcass goes when the dressing ends, together with the coming of the meat, so an attack that breaks the dressing off costs no carcass, and the next dressing takes its whole time again."
  const who = cook();
  const result = campLanded(
    frozen(campStore({ wolfCarcass: 2 })),
    who,
    frozen(ending(DRESS_WOLF, { satiety: 5 })),
  );
  assert.deepEqual(result.store.chest.pieces, { wolfCarcass: 1, meat: 3 });
  assert.equal(result.made, "meat");
  assert.equal(result.pieces, 3);
  assert.equal(result.practice.dressing, 1);
  assert.equal(result.reason, null);
});

test("the piece more of „Dokładne cięcie” finds its place in the chest, not in a backpack", () => {
  // The generator of seed 19 draws 0.06, under the chance of 0.15; 60 pieces fit in the chest.
  const who = cook({ carefulCutting: 1 });
  const landed = (moss) =>
    campLanded(
      campStore({ wolfCarcass: 1, moss }),
      who,
      ending(DRESS_WOLF, { dressingRandom: 19 }),
    );
  const roomy = landed(20);
  assert.equal(roomy.pieces, 4);
  assert.equal(roomy.store.chest.pieces.meat, 4);
  assert.notEqual(roomy.camp.dressingRandom, 19);
  // 57 others and 3 meat fill the chest, so the fourth piece is lost.
  assert.equal(landed(57).pieces, 3);
});

test("a dressing whose carcass is gone at its end gives nothing", () => {
  const result = campLanded(campStore({}), cook(), ending(DRESS_WOLF));
  assert.deepEqual(result.store.chest.pieces, {});
  assert.equal(result.made, null);
  assert.deepEqual(result.reason, { kind: "missing", item: "wolfCarcass" });
});

test("„Zostaw co najmniej” holds back carcasses, meat and dried meat", () => {
  // decision: D-1008 "Work at the camp takes what it needs from the chest with no reserve, until the player sets at an item „Zostaw co najmniej” (D-503): the camp then leaves at least that many of the item in the chest."
  const held = (action, item, who) =>
    pick(
      [rule(action)],
      campStore({ [item]: 1 }, { fire: 10, leave: { [item]: 1 } }),
      who,
    );
  for (const [action, item, who] of [
    [DRESS_WOLF, "wolfCarcass", cook()],
    [DRY, "meat", cook()],
    [EAT, "driedMeat", cook()],
  ])
    assert.deepEqual(
      held(action, item, who),
      { kind: "leave", item },
      `${item}`,
    );
});

test("any character dries meat hungry, but not beside a campfire that does not burn", () => {
  // decision: D-1004 "Dressing a carcass, drying meat and cooking are work that brings food back too, and hunger stops none of them."
  // decision: D-1004 "A campfire that does not burn does not stop the dressing, stops the drying as it stops every making, and stops a cooking only as far as the cooking itself asks for the fire (D-1024)."
  // decision: D-1310 "Every character, whatever its archetype, dries it with „Wytwórz” into dried meat, as it dries berries, on a map and at the camp, and dried meat is simple food and no dish (D-1023)."
  for (const archetype of ["cook", "elementalMage", "craftsman"]) {
    const who = campCharacter(archetype);
    const dried = pick(
      [rule(DRY)],
      campStore({ meat: 1 }, { fire: 10 }),
      who,
      5,
    );
    assert.deepEqual(dried.action, DRY, archetype);
    assert.deepEqual(
      pick([rule(DRY)], campStore({ meat: 1 }), who, 100),
      { kind: "fire", noEnergy: false },
      archetype,
    );
  }
});

test("a hungry character with raw meat alone in the chest dries it and then eats it", () => {
  const rules = [rule(EAT), rule(DRY)];
  const start = team(
    [{ archetype: "craftsman", rules, entry: { satiety: 10 } }],
    { pieces: { meat: 1 }, fire: 60 },
  );
  const after = passed(start, 12);
  assert.deepEqual(after.team.chest.pieces, {});
  assert.ok(after.camp.characters[1].satiety > 50);
});

test("a camp program with „Opraw” is accepted and loads back with the saved game", () => {
  // decision: D-992 "It holds „Opraw — {tusza}” with every carcass too, last on that list, after the cookings; the program check takes it, the load counts it among these lists, and its description in this pick names the chest."
  const state = team([{ archetype: "cook", rules: [rule(DRESS_WOLF)] }]);
  const loaded = loadSavedGame(
    JSON.parse(JSON.stringify(savedGame(withSaveTime(state, 5)))),
  );
  assert.equal(loaded.ok, true);
  assert.deepEqual(
    loaded.state.programs.at(-1).program.groups[0].rules[0].action,
    DRESS_WOLF,
  );
});

test("the meat of a whole set names the cook whose camp program holds „Opraw” of a carcass that gives it", () => {
  // decision: D-244 "Who makes or brings a thing the game reads from the programs, never from the action of the moment: a character at the camp makes it whose camp program holds a rule „Wytwórz”, „Ugotuj” or „Ugotuj w garnku” of it, or „Opraw” of a carcass that gives it, that the character can carry out, the waiting one itself reading „robi sama”"
  const state = team([
    { archetype: "craftsman" },
    { archetype: "cook", rules: [rule(DRESS_WOLF)] },
    { archetype: "craftsman", rules: [rule(DRESS_WOLF)] },
  ]);
  const waiting = {
    program: {
      ...programFromRules(),
      tripPlan: {
        take: [{ item: "meat", count: 3 }],
        bring: [],
        waitForAll: true,
      },
    },
    run: null,
    waiting: { mapId: "forest", seed: 1, sinceMs: 0 },
  };
  const [meat] = waitedThings({ ...state, loops: { 1: waiting } }, 1);
  assert.deepEqual(meat.makers, [{ characterId: 2, stands: false }]);
});
