// What a cooking and a dish do at the camp: the end of a cooking, the embers of the common campfire,
// the dish that works on a character there and what an absence reports of it (D-1004, D-1005, D-1009,
// D-1023, D-1024, D-58). Every expected value is written out here.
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
import { leftCamp, returnedToCamp } from "../../dist/browser/sim/camp-state.js";
import { createCharacter, withSaveTime } from "../../dist/browser/sim/game.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { newKnowingGame } from "./understanding-fixture.mjs";
import { frozen } from "./frozen.mjs";

const EAT_SOUP = { kind: "eat", item: "berrySoup" };
const EAT_BREW = { kind: "eat", item: "mossBrew" };
const COOK = { kind: "cookDish", item: "berrySoup" };
const POT = { kind: "cookPot", item: "berrySoup" };
const LIGHT = { kind: "lightCampfire" };
const FEED = { kind: "feedCampfire", item: "stick" };

/** A cook's entry that ends `action` in the minute after this one. */
const ending = (action, rest = {}) =>
  campEntry({ current: under(action, 15, 1), ...rest });

const cook = (ranks = {}) => campCharacter("cook", { cooking: ranks });

/** A game of `people`, cooks unless they say otherwise, with the camp as given. */
function game(
  people,
  { pieces = {}, fire = 0, embers = 0, used = false } = {},
) {
  let state = newKnowingGame();
  for (const { archetype = "cook" } of people)
    state = createCharacter(state, "Ala", archetype).state;
  const characters = {};
  const team = state.team.characters.map((character, index) => {
    const { ranks, entry = {} } = people[index];
    characters[character.id] = campEntry(entry);
    return ranks
      ? { ...character, skills: { ...character.skills, ...ranks } }
      : character;
  });
  const { programs, campPrograms } = campProgramsOf(people);
  return {
    ...state,
    programs: [...state.programs, ...programs],
    nextProgramId: 40,
    campPrograms,
    team: { ...state.team, characters: team, chest: { pieces } },
    camp: {
      campfireMinutes: fire,
      emberMinutesLeft: embers,
      embersUsed: used,
      leaveAtLeast: {},
      characters,
      report: [],
    },
  };
}

function passed(state, minutes, counted = false) {
  let frame = campFrame(state);
  for (let minute = 0; minute < minutes; minute += 1) {
    frame = campMinuteStarts(frame);
    for (const index of state.team.characters.keys())
      frame = campCharacterMinute(frame, index, counted);
  }
  return campFrameState(frame);
}

const entryOf = (state, index = 0) =>
  state.camp.characters[state.team.characters[index].id];

const EMBER_RANKS = { cooking: { practice: 0, ranks: { embersCooking: 1 } } };

test("a finished cooking takes its pieces from the chest, puts its portion in it and grows „Gotowanie” by 1", () => {
  const who = cook();
  const result = campLanded(
    campStore({ berry: 5 }, { fire: 10 }),
    who,
    frozen(ending(COOK)),
  );
  assert.deepEqual(result.store.chest.pieces, { berry: 2, berrySoup: 1 });
  assert.equal(result.character.skills.cooking.practice, 1);
  assert.equal(result.made, "berrySoup");
  assert.equal(result.pieces, 1);
  assert.equal(result.reason, null);
});

test("the pot gives 3 portions and one practice, and the extra portion is drawn from the camp's cooking generator", () => {
  // Catches a draw from another generator, a draw per portion and a chest clamped to a backpack.
  const who = cook({ bigPot: 1, extraPortion: 1 });
  const store = campStore({ berry: 9, moss: 30 }, { fire: 10 });
  // The generator of seed 17 draws 0.68, that of seed 19 draws 0.06; the chance is 0.15.
  const plain = campLanded(store, who, ending(POT, { cookingRandom: 17 }));
  assert.deepEqual(plain.store.chest.pieces, { moss: 30, berrySoup: 3 });
  assert.equal(plain.pieces, 3);
  assert.equal(plain.character.skills.cooking.practice, 1);
  const lucky = campLanded(store, who, ending(POT, { cookingRandom: 19 }));
  assert.deepEqual(lucky.store.chest.pieces, { moss: 30, berrySoup: 4 });
  assert.equal(lucky.pieces, 4);
  assert.notEqual(lucky.camp.cookingRandom, 19);
});

test("an extra portion with no room left in the chest is lost", () => {
  // A chest above its capacity loads as it stands (D-386), so only there is the room this short.
  const who = cook({ extraPortion: 1 });
  // 60 pieces fit: 59 others stay once the 3 berries left, so one portion fits and no second one.
  const result = campLanded(
    campStore({ berry: 3, moss: 59 }, { fire: 10 }),
    who,
    ending(COOK, { cookingRandom: 19 }),
  );
  assert.equal(result.store.chest.pieces.berrySoup, 1);
  assert.equal(result.pieces, 1);
});

test("a fire that went out and hunger in the meantime spoil no cooking", () => {
  // decision: D-1004 "Neither hunger nor an extinguished campfire breaks off an action under way: the character only starts no next one."
  const result = campLanded(
    campStore({ berry: 3 }),
    cook(),
    ending(COOK, { satiety: 5 }),
  );
  assert.deepEqual(result.store.chest.pieces, { berrySoup: 1 });
  assert.equal(result.reason, null);
});

test("a cooking whose pieces are gone at its end gives nothing and takes nothing", () => {
  const result = campLanded(
    campStore({ berry: 2 }, { fire: 10 }),
    cook(),
    ending(COOK),
  );
  assert.deepEqual(result.store.chest.pieces, { berry: 2 });
  assert.equal(result.made, null);
  assert.deepEqual(result.reason, { kind: "missing", item: "berry" });
});

test("a campfire of the camp leaves embers for 60 minutes after it goes out", () => {
  const after = (minutes) =>
    passed(game([{}], { fire: 2 }), minutes).camp.emberMinutesLeft;
  assert.equal(after(1), 0);
  assert.equal(after(2), 60);
  assert.equal(after(61), 1);
  assert.equal(after(62), 0);
});

test("one cooking starts on the embers for all cooks together, by one that has „Gotowanie na żarze”", () => {
  // decision: D-1024 "The start uses the try up, also that of a cooking an attack then breaks off, and the try belongs to the campfire and not to the cook, so the common campfire of the camp has one for all characters."
  // Catches a try for each cook, and a start that leaves the embers to the next one.
  const rules = [rule(COOK)];
  const state = passed(
    game(
      [{ rules }, { rules, ranks: EMBER_RANKS }, { rules, ranks: EMBER_RANKS }],
      { pieces: { berry: 30 }, embers: 30 },
    ),
    1,
  );
  assert.equal(entryOf(state, 0).current, null);
  assert.deepEqual(entryOf(state, 1).current.action, COOK);
  assert.equal(entryOf(state, 2).current, null);
  assert.deepEqual(entryOf(state, 2).stop, { kind: "fire", noEnergy: false });
  assert.equal(state.camp.embersUsed, true);
  assert.equal(state.camp.emberMinutesLeft, 0);
});

test("a pot started on the embers uses up the try", () => {
  // decision: D-1024 "The start uses the try up, also that of a cooking an attack then breaks off, and the try belongs to the campfire and not to the cook, so the common campfire of the camp has one for all characters."
  const ranks = {
    cooking: { practice: 0, ranks: { embersCooking: 1, bigPot: 1 } },
  };
  const state = passed(
    game([{ rules: [rule(POT)], ranks }], {
      pieces: { berry: 9 },
      embers: 30,
    }),
    1,
  );
  assert.deepEqual(entryOf(state).current.action, POT);
  assert.equal(state.camp.embersUsed, true);
  assert.equal(state.camp.emberMinutesLeft, 0);
});

test("a cooking on a burning campfire of the camp leaves the try on its embers", () => {
  // decision: D-1024 "The one exception is a try on the embers: a character with „Gotowanie na żarze” (D-1026) may start one cooking within 60 game minutes after the campfire went out."
  const state = passed(
    game([{ rules: [rule(COOK)], ranks: EMBER_RANKS }], {
      pieces: { berry: 3 },
      fire: 60,
    }),
    1,
  );
  assert.deepEqual(entryOf(state).current.action, COOK);
  assert.equal(state.camp.embersUsed, false);
});

test("eating while the embers of the camp glow leaves the try on them", () => {
  // decision: D-1024 "The one exception is a try on the embers: a character with „Gotowanie na żarze” (D-1026) may start one cooking within 60 game minutes after the campfire went out."
  const state = passed(
    game(
      [{ rules: [rule(EAT_SOUP)], ranks: EMBER_RANKS, entry: { satiety: 10 } }],
      { pieces: { berrySoup: 1 }, embers: 30 },
    ),
    1,
  );
  assert.deepEqual(entryOf(state).current.action, EAT_SOUP);
  assert.equal(state.camp.embersUsed, false);
  assert.ok(state.camp.emberMinutesLeft > 0);
});

test("a waiting cook looks again when the embers run out", () => {
  // Catches a stop left naming the pieces after the embers that let the pieces be asked have gone.
  const start = game([{ rules: [rule(COOK)], ranks: EMBER_RANKS }], {
    embers: 3,
  });
  assert.deepEqual(entryOf(passed(start, 1)).stop, {
    kind: "missing",
    item: "berry",
  });
  assert.deepEqual(entryOf(passed(start, 5)).stop, {
    kind: "fire",
    noEnergy: false,
  });
});

test("feeding the campfire brings the fire back without renewing the try on the embers, lighting renews it", () => {
  // decision: D-1024 "Only a lighting renews it, and a feeding that brings the fire back does not."
  const spent = {
    ...campStore({ stick: 5 }, { fire: 1 }),
    emberMinutesLeft: 0,
    embersUsed: true,
  };
  const fed = campLanded(spent, cook(), ending(FEED)).store;
  assert.equal(fed.embersUsed, true);
  assert.equal(fed.emberMinutesLeft, 0);
  const lit = campLanded(
    { ...spent, campfireMinutes: 0, emberMinutesLeft: 0 },
    campCharacter("elementalMage"),
    ending(LIGHT),
  ).store;
  assert.equal(lit.campfireMinutes, 480);
  assert.equal(lit.embersUsed, false);
  const onEmbers = campLanded(
    { ...spent, campfireMinutes: 0, emberMinutesLeft: 20, embersUsed: false },
    campCharacter("elementalMage"),
    ending(LIGHT),
  ).store;
  assert.equal(onEmbers.emberMinutesLeft, 0);
});

test("the embers and their use load as the camp left them", () => {
  const state = passed(game([{}], { fire: 1 }), 2);
  const loaded = loadSavedGame(
    JSON.parse(JSON.stringify(savedGame(withSaveTime(state, 5)))),
  );
  assert.equal(loaded.ok, true);
  assert.equal(loaded.state.camp.emberMinutesLeft, 59);
});

test("a soup eaten at the camp slows the fall of satiety by half and passes with every minute", () => {
  // decision: D-1023 "At the camp they pass with every game minute of the camp, where the brew gives its satiety alone, since the camp has no cold."
  const eaten = campLanded(
    campStore({ berrySoup: 1 }),
    cook(),
    ending(EAT_SOUP, { satiety: 40 }),
  ).camp;
  assert.equal(eaten.satiety, 90);
  assert.deepEqual(eaten.dish, { item: "berrySoup", minutesLeft: 180 });
  const state = game([{ entry: { satiety: 90, dish: eaten.dish } }]);
  assert.equal(entryOf(passed(state, 10)).satiety, 87);
  assert.equal(entryOf(passed(state, 10)).dish.minutesLeft, 170);
  const over = entryOf(passed(state, 181));
  assert.equal(over.dish, null);
  // 180 slowed minutes at 0.3 and one at 0.6.
  assert.equal(over.satiety, 35.4);
});

test("a brew eaten at the camp gives its satiety alone, and its minutes pass", () => {
  const eaten = campLanded(
    campStore({ mossBrew: 1 }),
    cook(),
    ending(EAT_BREW, { satiety: 40 }),
  ).camp;
  assert.equal(eaten.satiety, 50);
  assert.deepEqual(eaten.dish, { item: "mossBrew", minutesLeft: 240 });
  const after = entryOf(
    passed(game([{ entry: { satiety: 90, dish: eaten.dish } }]), 10),
  );
  assert.equal(after.satiety, 84);
  assert.equal(after.dish.minutesLeft, 230);
});

test("a character that leaves for a map loses its dish for good, and the dish of a run does not come back", () => {
  // decision: D-1005 "The effect of a dish eaten at the camp does not go with it into a map run, so a dish that is to act on a map is carried there."
  const state = game([
    { entry: { dish: { item: "berrySoup", minutesLeft: 100 } } },
  ]);
  const { id } = state.team.characters[0];
  const left = leftCamp(state, id);
  assert.equal(left.camp.characters[id].dish, null);
  const back = returnedToCamp(left, id, {
    body: { temperature: 36, satiety: 70, health: 100 },
    natureEnergy: 10,
    dish: { item: "mossBrew", minutesLeft: 9 },
  });
  assert.equal(back.camp.characters[id].dish, null);
});

test("a character with no camp program eats a dish only where the chest gives no other food", () => {
  // decision: D-1004 "A character with no camp program eats a dish only where the chest holds no other food."
  const hungry = campEntry({ satiety: 10 });
  const eats = (pieces, leave) =>
    campPick(campStore(pieces, { leave }), cook(), hungry, null).action.item;
  assert.equal(eats({ berrySoup: 9, berry: 1 }), "berry");
  assert.equal(eats({ berrySoup: 2, mossBrew: 3 }), "mossBrew");
  assert.equal(eats({ berrySoup: 1, berry: 4 }, { berry: 4 }), "berrySoup");
});

test("the report of an absence counts every portion made, not every cooking", () => {
  // decision: D-1009 "A cooking counts in what that line says the character made by the portions it gave."
  const state = game(
    [
      {
        rules: [rule(POT)],
        ranks: { cooking: { practice: 0, ranks: { bigPot: 1 } } },
      },
    ],
    { pieces: { berry: 18 }, fire: 100 },
  );
  const [line] = passed(state, 51, true).camp.report;
  assert.deepEqual(line.made, { berrySoup: 6 });
  assert.equal(line.practice.cooking, 2);
});

test("a cook cooking at the camp pauses with „Działanie potrawy” and cooks once the dish runs low", () => {
  const rules = [rule(EAT_SOUP, { kind: "dishBelow", value: 1 }), rule(COOK)];
  const state = passed(
    game([{ rules }], { pieces: { berry: 3 }, fire: 60 }),
    25,
  );
  assert.equal(entryOf(state).dish?.item, "berrySoup");
  assert.equal(state.team.chest.pieces.berrySoup, undefined);
});
