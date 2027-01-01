// „Grzyby z jagodami” (D-1023, D-377, D-1007, D-1025): the third dish, cooked of 2 mushrooms and 1
// berry, which doubles the return of nature energy for 180 game minutes, on a map and at the camp.
// Every number below is written out by hand: nature energy comes back by 0.5 a minute from 60 satiety
// on, and by 1 while the dish works; satiety falls 0.6 a minute.
import assert from "node:assert/strict";
import { test } from "node:test";
import { campLanded } from "../../dist/browser/sim/camp-landing.js";
import {
  campCharacterMinute,
  campFrame,
  campFrameState,
} from "../../dist/browser/sim/camp-minutes.js";
import { completedUnderstanding } from "../../dist/browser/sim/completed-understanding.js";
import { cookingRefusal } from "../../dist/browser/sim/cooking.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { newGame } from "../../dist/browser/sim/game.js";
import { conditionHolds } from "../../dist/browser/sim/program.js";
import { happened } from "../../dist/browser/sim/revealing-events.js";
import {
  newMapRun,
  pickActivity,
  stepMinute,
} from "../../dist/browser/sim/run.js";
import { campCharacter, campEntry, campStore, under } from "./camp-fixture.mjs";
import { programFromRules, ruleActivity } from "./program-fixture.mjs";
import { fullUnderstanding, newKnowingGame } from "./understanding-fixture.mjs";

const DISH = "mushroomsWithBerries";
const forest = MAPS.forest;
const ids = { mapId: "forest", characterId: 1 };
const IDLE = programFromRules();
const working = (minutesLeft) => ({ item: DISH, minutesLeft });

/** A map run of forest at minute 0 with `fields` put over it. */
function runWith(fields = {}, options = {}) {
  const { run } = newMapRun(forest, 3, IDLE, ids, options);
  return { ...run, ...fields };
}

/** The run after `count` minutes. */
function after(run, count) {
  let current = run;
  for (let minute = 0; minute < count; minute += 1)
    current = stepMinute(current, forest, IDLE).run;
  return current;
}

/** `run` with its satiety put at `satiety`. */
const fed = (run, satiety) => ({ ...run, body: { ...run.body, satiety } });

test("„grzyby z jagodami” is a dish of 2 mushrooms and 1 berry that doubles the return of nature energy for 180 minutes", () => {
  // decision: D-1023 "„Grzyby z jagodami” is cooked of 2 mushrooms and 1 berry, gives 45 satiety and is eaten in 5 game minutes, and for 180 game minutes nature energy comes back twice as fast (D-377), all of them starting values of the game's data too."
  const row = ITEMS[DISH];
  assert.deepEqual(row.food, { satiety: 45, minutes: 5 });
  assert.deepEqual(row.dish, {
    of: [
      { item: "mushroom", count: 2 },
      { item: "berry", count: 1 },
    ],
    effect: {
      kind: "hastens",
      what: "natureEnergy",
      percent: 100,
      minutes: 180,
    },
    note: "grzyby",
  });
});

test("a mage on a map gets back 1 of nature energy a minute while the dish works, and 0.5 without it", () => {
  // decision: D-377 "While „Grzyby z jagodami” works on the mage (D-1023), nature energy comes back by 1 in place of 0.5, under the same conditions."
  const run = runWith({ natureEnergy: 10 });
  assert.equal(after({ ...run, dish: working(180) }, 1).natureEnergy, 11);
  assert.equal(after(run, 1).natureEnergy, 10.5);
  // Three minutes of the dish and two after it: 10 + 3 × 1 + 2 × 0.5.
  assert.equal(after({ ...run, dish: working(3) }, 5).natureEnergy, 14);
});

test("the dish returns no nature energy below 60 satiety, and none in a fight", () => {
  // decision: D-377 "In a game minute outside combat in which the mage's satiety, taken after its fall in that minute, is at least 60, the mage's nature energy comes back by 0.5, up to its cap; in a game minute in which satiety after the fall is below 60 it comes back by nothing."
  const run = runWith({ natureEnergy: 10, dish: working(180) });
  // 60.6 falls to 60, which counts as fed; 60.5 falls to 59.9.
  assert.equal(after(fed(run, 60.6), 1).natureEnergy, 11);
  assert.equal(after(fed(run, 60.5), 1).natureEnergy, 10);
  const fighting = {
    ...run,
    current: null,
    activeCombat: { creatureId: "wolf", attackMinute: 0, resolveMinute: 5 },
  };
  assert.equal(after(fighting, 4).natureEnergy, 10);
});

/** A game of one mage at the camp with the entry given. */
function atCamp(entry) {
  const game = newKnowingGame();
  const who = campCharacter("elementalMage");
  return {
    ...game,
    team: { ...game.team, characters: [who], chest: { pieces: {} } },
    camp: {
      campfireMinutes: 0,
      emberMinutesLeft: 0,
      embersUsed: false,
      leaveAtLeast: {},
      characters: { [who.id]: campEntry(entry) },
      report: [],
    },
  };
}

/** The entry of the mage after `minutes` of the camp from `entry`. */
function livedAtCamp(entry, minutes) {
  const state = atCamp(entry);
  let frame = campFrame(state);
  for (let minute = 0; minute < minutes; minute += 1)
    frame = campCharacterMinute(frame, 0, false);
  return campFrameState(frame).camp.characters[state.team.characters[0].id];
}

test("a mage at the camp gets back nature energy twice as fast while the dish works", () => {
  // decision: D-1023 "A dish that hastens the return of nature energy works at the camp as on a map (D-1007)."
  // decision: D-1007 "While „Grzyby z jagodami” works on the mage (D-1023), nature energy comes back there twice as fast, as on a map."
  const energy = (entry, minutes = 1) =>
    livedAtCamp({ natureEnergy: 10, ...entry }, minutes).natureEnergy;
  assert.equal(energy({ dish: working(180) }), 11);
  assert.equal(energy({}), 10.5);
  assert.equal(energy({ dish: working(3) }, 5), 14);
  assert.equal(energy({ dish: working(180), satiety: 60.5 }), 10);
  // The dish slows no need: satiety falls its whole 0.6.
  assert.equal(livedAtCamp({ dish: working(180) }, 1).satiety, 99.4);
});

test("a character without nature energy gets the satiety alone, and the dish replaces the one working", () => {
  // decision: D-1023 "Only the dish a character ate last works on it, from the moment it finishes eating it: a second portion of the same dish sets its time anew and adds nothing, another dish takes its place, and ordinary food leaves it working."
  const run = runWith({}, { hasNatureEnergy: false });
  const eating = {
    ...fed(run, 10),
    dish: { item: "berrySoup", minutesLeft: 50 },
    character: {
      ...run.character,
      backpack: { ...run.character.backpack, [DISH]: 1 },
    },
    current: {
      activity: ruleActivity({ kind: "eat", item: DISH }),
      startMinute: run.minute - 4,
      endMinute: run.minute + 1,
      stepTo: null,
    },
  };
  const { run: done, events } = stepMinute(eating, forest, IDLE);
  // The soup still slows the fall of that minute: 10 − 0.3 + 45.
  assert.equal(done.body.satiety, 54.7);
  assert.deepEqual(done.dish, working(180));
  assert.deepEqual(
    events.filter((event) => event.kind === "dishReplaced"),
    [{ kind: "dishReplaced", minute: run.minute + 1, item: "berrySoup" }],
  );
});

test("„Działanie potrawy” reads the minutes of the new dish", () => {
  // decision: D-376 "Every character has „Działanie potrawy”: 0 to 480 game minutes in steps of 1, 1 at first, on the minutes left to the working dish (D-1023), 0 where none works."
  const run = runWith({ dish: working(180) });
  const below = (value) => conditionHolds(run, { kind: "dishBelow", value });
  assert.equal(below(181), true);
  assert.equal(below(180), false);
});

/** A map run at a burning campfire with a backpack of `pieces` and nothing else. */
function cookRun(pieces, skills = {}) {
  const run = runWith({}, { skills, hasNatureEnergy: false });
  const empty = Object.fromEntries(
    Object.keys(run.character.backpack).map((id) => [id, 0]),
  );
  return {
    ...run,
    campfires: [
      {
        at: { ...run.character.at },
        minutesLeft: 60,
        emberMinutesLeft: 0,
        embersUsed: false,
      },
    ],
    character: { ...run.character, backpack: { ...empty, ...pieces } },
  };
}

/** The backpack after `run` picks the cooking and carries it to its end. */
function cooked(run, kind) {
  const action = { kind, item: DISH };
  const program = programFromRules({
    condition: { kind: "always" },
    action,
  });
  let current = pickActivity(run, program).run;
  assert.deepEqual(current.current.activity.action, action, "precondition");
  const { endMinute } = current.current;
  while (current.minute < endMinute)
    current = stepMinute(current, forest, IDLE).run;
  return current.character.backpack;
}

test("a cooking on a map takes both ingredients of the dish from the backpack", () => {
  const backpack = cooked(cookRun({ mushroom: 3, berry: 2 }), "cookDish");
  assert.deepEqual(
    [backpack.mushroom, backpack.berry, backpack[DISH]],
    [1, 1, 1],
  );
});

test("the large pot cooks 3 portions of the dish of 6 mushrooms and 3 berries", () => {
  const ranks = { cooking: { practice: 0, ranks: { bigPot: 1 } } };
  const backpack = cooked(cookRun({ mushroom: 7, berry: 3 }, ranks), "cookPot");
  assert.deepEqual(
    [backpack.mushroom, backpack.berry, backpack[DISH]],
    [1, 0, 3],
  );
});

test("a cooking names the first ingredient the backpack lacks, the second one too", () => {
  const reason = (pieces, kind = "cookDish") =>
    cookingRefusal(cookRun(pieces), { kind, item: DISH });
  assert.equal(reason({ mushroom: 2, berry: 1 }), null);
  assert.equal(reason({ berry: 1 }), "brakuje 2 × grzyb");
  assert.equal(reason({ mushroom: 2 }), "brakuje 1 × jagoda");
  assert.equal(
    reason({ mushroom: 6, berry: 2 }, "cookPot"),
    "brakuje 1 × jagoda",
  );
});

test("the camp cooks the dish from both ingredients of the chest", () => {
  const who = campCharacter("cook");
  const result = campLanded(
    campStore({ mushroom: 3, berry: 1 }, { fire: 10 }),
    who,
    campEntry({ current: under({ kind: "cookDish", item: DISH }, 15, 1) }),
  );
  assert.deepEqual(result.store.chest.pieces, { mushroom: 1, [DISH]: 1 });
});

test("no crafting, no held entry and no start of a game reveals the dish: its recipe is given by a map", () => {
  // decision: D-1006 "The first completion of a map of the cook brings the recipe that the map's data name into the Understanding, while the two dishes known from the start come with the meeting of the cook (D-1017)."
  assert.deepEqual(ITEMS[DISH].revealedBy, { kind: "recipeGiven", item: DISH });
  const full = fullUnderstanding();
  const without = {
    ...full,
    items: full.items.filter((item) => item !== DISH),
  };
  const completed = completedUnderstanding(without, newGame().understanding);
  assert.ok(!completed.items.includes(DISH));
  assert.ok(completed.items.includes("mushroom"));
});

test("no minute of a map run reveals the dish, not one that ends its cooking", () => {
  const action = { kind: "cookDish", item: DISH };
  const program = programFromRules({
    condition: { kind: "always" },
    action,
  });
  let current = pickActivity(cookRun({ mushroom: 2, berry: 1 }), program).run;
  const revealed = [];
  const { endMinute } = current.current;
  while (current.minute < endMinute) {
    const stepped = stepMinute(current, forest, IDLE);
    revealed.push(...happened(current, stepped.run, stepped.events));
    current = stepped.run;
  }
  assert.equal(current.character.backpack[DISH], 1, "precondition");
  assert.deepEqual(
    revealed.filter((revelation) => revelation.item === DISH),
    [],
  );
});
