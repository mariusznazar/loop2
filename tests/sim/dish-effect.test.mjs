// The working dish of a map run (D-1023, D-58, D-71): the dish a character ate last works from the
// end of its eating. „Zupa jagodowa” (berrySoup) halves the fall of satiety for 180 game minutes;
// „Gorący wywar z mchu” (mossBrew) slows the cooling by 25 points for 240, under the one cap of 70 %
// that it shares with worn clothing and a warm meal. Every number below is written out by hand: a
// body cools by 0.0004 × d + 0.00004 × d² °C a minute, d being the degrees the map's air lies below
// 20 °C (D-387); forestDeep has its air at −6 °C, so 0.0104 + 0.02704 = 0.03744 °C a minute; satiety
// falls 0.6 a minute; the leather tunic takes 26 % and a warm meal 50 %.
import assert from "node:assert/strict";
import { test } from "node:test";
import { needNotes } from "../../dist/browser/sim/body.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { createCharacter, restart, send } from "../../dist/browser/sim/game.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { programFromRules, ruleActivity } from "./program-fixture.mjs";
import { newKnowingGame, withEdgeSolved } from "./understanding-fixture.mjs";

const deep = MAPS.forestDeep;
const ids = { mapId: "forestDeep", characterId: 1 };
const IDLE = programFromRules();
const SOUP = { item: "berrySoup", minutesLeft: 180 };
const BREW = { item: "mossBrew", minutesLeft: 240 };
/** 80 practice give „Jedzenie” level 4 and 3 points, the price of „Ciepły posiłek”. */
const BOUGHT = { eating: { practice: 80, ranks: { warmMeal: 1 } } };

/**
 * A map run of `map` at minute 0 with the given body temperature, a warm meal, a working `dish`,
 * pieces of clothing by their slots, the character's `skills` and `fields` put over the run.
 */
function runWith({
  map = deep,
  temperature = 37,
  meal = null,
  dish = null,
  worn = {},
  skills = undefined,
  fields = {},
} = {}) {
  const { run } = newMapRun(
    map,
    3,
    IDLE,
    ids,
    skills === undefined ? {} : { skills },
  );
  const gear = { ...run.character.gear };
  const gearPieces = { ...run.character.gearPieces };
  for (const [slot, piece] of Object.entries(worn)) {
    gear[slot] = piece.kind;
    gearPieces[slot] = piece;
  }
  return {
    ...run,
    body: { ...run.body, temperature },
    warmMeal: meal === null ? null : { minutesLeft: meal },
    dish,
    character: { ...run.character, gear, gearPieces },
    ...fields,
  };
}

/** `run` in the last minute of eating `item`, its backpack holding one piece of it. */
function eating(run, item) {
  return {
    ...run,
    character: {
      ...run.character,
      backpack: { ...run.character.backpack, [item]: 1 },
    },
    current: {
      activity: ruleActivity({ kind: "eat", item }),
      startMinute: run.minute - 4,
      endMinute: run.minute + 1,
      stepTo: null,
    },
  };
}

/** The run after `count` minutes of `map`. */
function after(run, count, map = deep) {
  let current = run;
  for (let minute = 0; minute < count; minute += 1)
    current = stepMinute(current, map, IDLE).run;
  return current;
}

/** The result of one game minute of `run`, with its events. */
const oneMinute = (run, map = deep) => stepMinute(run, map, IDLE);

/** The events of one game minute that name a dish replaced by another. */
const replacements = (events) =>
  events.filter((event) => event.kind === "dishReplaced");

test("„Zjedz” of the soup or the brew sets the working dish with its whole minutes", () => {
  // decision: D-1023 "Only the dish a character ate last works on it, from the moment it finishes eating it: a second portion of the same dish sets its time anew and adds nothing, another dish takes its place, and ordinary food leaves it working."
  // decision: D-1023 "„Zupa jagodowa” is cooked of 3 berries, gives 50 satiety, and for 180 game minutes satiety falls 50 % slower. „Gorący wywar z mchu” is cooked of 3 pieces of moss, gives 10 satiety, and for 240 game minutes the body cools 25 % slower (D-58)."
  const soup = after(eating(runWith(), "berrySoup"), 1);
  assert.deepEqual(soup.dish, { item: "berrySoup", minutesLeft: 180 });
  const brew = after(eating(runWith(), "mossBrew"), 1);
  assert.deepEqual(brew.dish, { item: "mossBrew", minutesLeft: 240 });
});

test("the satiety of a body falls 50 % slower while the soup works", () => {
  // decision: D-387 "That cooling and that fall of satiety are those of a body with no working dish too (D-1023)."
  // decision: D-1023 "„Zupa jagodowa” is cooked of 3 berries, gives 50 satiety, and for 180 game minutes satiety falls 50 % slower."
  // 0.6 a minute falls to 0.3: 100 − 0.3 = 99.7; without the soup 100 − 0.6 = 99.4.
  const working = after(runWith({ dish: SOUP }), 1);
  assert.equal(working.body.satiety, 99.7);
  assert.equal(after(runWith(), 1).body.satiety, 99.4);
});

test("the cooling of a body is 25 points lower while the brew works", () => {
  // decision: D-387 "That cooling and that fall of satiety are those of a body with no working dish too (D-1023)."
  // decision: D-1023 "„Gorący wywar z mchu” is cooked of 3 pieces of moss, gives 10 satiety, and for 240 game minutes the body cools 25 % slower (D-58)."
  // 0.03744 × (100 − 25) / 100 = 0.02808: 36 − 0.02808 = 35.97192; without the brew 36 − 0.03744 = 35.96256.
  const brewed = after(runWith({ temperature: 36, dish: BREW }), 1);
  assert.equal(brewed.body.temperature, 35.97192);
  assert.equal(
    after(runWith({ temperature: 36 }), 1).body.temperature,
    35.96256,
  );
});

test("the soup does not slow the cooling and the brew does not slow the satiety", () => {
  // decision: D-58 "While „Gorący wywar z mchu” works on a character (D-1023), the cooling of its body is slowed by 25 % more"
  assert.equal(after(runWith({ dish: SOUP }), 1).body.temperature, 36.96256);
  assert.equal(after(runWith({ dish: BREW }), 1).body.satiety, 99.4);
});

test("the brew's 25 points share the cap of 70 % with the clothing and the warm meal", () => {
  // decision: D-58 "While „Gorący wywar z mchu” works on a character (D-1023), the cooling of its body is slowed by 25 % more, and those 25 percent add to the insulation of the worn clothing and to a warm meal under the same cap."
  const worn = { torso: pieceOfKind("leatherTunic") };
  // The tunic and the brew: 26 + 25 = 51 percent, so 0.03744 × 49 / 100 = 0.0183456, kept at
  // six places as 0.018346: 37 − 0.018346 = 36.981654.
  assert.equal(
    after(runWith({ worn, dish: BREW }), 1).body.temperature,
    36.981654,
  );
  // The brew and a warm meal: 25 + 50 = 75 percent, held at 70: 0.03744 × 30 / 100 = 0.011232.
  assert.equal(
    after(runWith({ meal: 60, dish: BREW }), 1).body.temperature,
    36.988768,
  );
  // The tunic, the meal and the brew: 26 + 50 + 25 = 101 percent, held at 70 as well.
  assert.equal(
    after(runWith({ worn, meal: 60, dish: BREW }), 1).body.temperature,
    36.988768,
  );
});

test("the minutes until the character starves count the soup's slowed fall", () => {
  // decision: D-1023 "„Zupa jagodowa” is cooked of 3 berries, gives 50 satiety, and for 180 game minutes satiety falls 50 % slower."
  // 100 falls 0.3 in each of the 180 minutes of the soup to 46; then 0.6 a minute, and 26 more minutes
  // keep it at 30 or above (46 − 15.6 = 30.4), the 27th falls it below. 180 + 26 = 206; without the soup 116.
  assert.equal(needNotes(runWith({ dish: SOUP }), deep).satiety.minutes, 206);
  assert.equal(needNotes(runWith(), deep).satiety.minutes, 116);
});

test("the minutes until the character is chilled count the brew's slowed cooling", () => {
  // decision: D-58 "While „Gorący wywar z mchu” works on a character (D-1023), the cooling of its body is slowed by 25 % more, and those 25 percent add to the insulation of the worn clothing and to a warm meal under the same cap."
  // 37 − 0.02808 n stays at 35 or above up to n = 71 (37 − 1.99368 = 35.00632); without the brew, up to 53.
  assert.equal(
    needNotes(runWith({ dish: BREW }), deep).temperature.minutes,
    71,
  );
  assert.equal(needNotes(runWith(), deep).temperature.minutes, 53);
});

test("the same dish eaten again sets its minutes anew and gives no event", () => {
  // decision: D-344 "„Zupa jagodowa przestała działać” or „Gorący wywar z mchu przestał działać” stands there too, in `text`, when another dish takes the place of one still working (D-1023); a dish whose time passed writes no entry, and neither does the same dish eaten again."
  // decision: D-1023 "Only the dish a character ate last works on it, from the moment it finishes eating it: a second portion of the same dish sets its time anew and adds nothing, another dish takes its place, and ordinary food leaves it working."
  const run = runWith({ dish: { item: "berrySoup", minutesLeft: 50 } });
  const result = oneMinute(eating(run, "berrySoup"));
  assert.deepEqual(result.run.dish, { item: "berrySoup", minutesLeft: 180 });
  assert.deepEqual(replacements(result.events), []);
});

test("another dish takes the place of the one working and names it in an event", () => {
  // decision: D-1023 "Only the dish a character ate last works on it, from the moment it finishes eating it: a second portion of the same dish sets its time anew and adds nothing, another dish takes its place, and ordinary food leaves it working."
  const run = runWith({ dish: { item: "berrySoup", minutesLeft: 50 } });
  const result = oneMinute(eating(run, "mossBrew"));
  assert.deepEqual(result.run.dish, { item: "mossBrew", minutesLeft: 240 });
  assert.deepEqual(replacements(result.events), [
    { kind: "dishReplaced", minute: run.minute + 1, item: "berrySoup" },
  ]);
});

test("a dish whose time passed is replaced by no event", () => {
  // decision: D-344 "„Zupa jagodowa przestała działać” or „Gorący wywar z mchu przestał działać” stands there too, in `text`, when another dish takes the place of one still working (D-1023); a dish whose time passed writes no entry, and neither does the same dish eaten again."
  // decision: D-1023 "Only the dish a character ate last works on it, from the moment it finishes eating it: a second portion of the same dish sets its time anew and adds nothing, another dish takes its place, and ordinary food leaves it working."
  const result = oneMinute(eating(runWith(), "mossBrew"));
  assert.deepEqual(result.run.dish, { item: "mossBrew", minutesLeft: 240 });
  assert.deepEqual(replacements(result.events), []);
  // The minute in which the time of a working dish passes.
  const passed = oneMinute(
    runWith({ dish: { item: "berrySoup", minutesLeft: 1 } }),
  );
  assert.equal(passed.run.dish, null);
  assert.deepEqual(replacements(passed.events), []);
});

test("ordinary food leaves the working dish as it is", () => {
  // decision: D-1023 "Only the dish a character ate last works on it, from the moment it finishes eating it: a second portion of the same dish sets its time anew and adds nothing, another dish takes its place, and ordinary food leaves it working."
  const result = oneMinute(
    eating(runWith({ dish: { item: "berrySoup", minutesLeft: 50 } }), "berry"),
  );
  assert.deepEqual(result.run.dish, { item: "berrySoup", minutesLeft: 49 });
  assert.deepEqual(replacements(result.events), []);
});

test("the dish stands still through a fight", () => {
  // decision: D-1023 "The minutes of a working dish pass in the step of the body, as those of a warm meal do (D-71), stand still in each game minute of combat, and the dish ends with the map run."
  const fighting = runWith({
    dish: SOUP,
    fields: {
      current: null,
      activeCombat: { creatureId: "wolf", attackMinute: 0, resolveMinute: 5 },
    },
  });
  assert.deepEqual(after(fighting, 5).dish, SOUP);
});

test("the dish counts down one minute a step and ends with its last minute", () => {
  // decision: D-1023 "The minutes of a working dish pass in the step of the body, as those of a warm meal do (D-71)"
  assert.deepEqual(
    after(runWith({ dish: { item: "mossBrew", minutesLeft: 2 } }), 1).dish,
    {
      item: "mossBrew",
      minutesLeft: 1,
    },
  );
  assert.equal(
    after(runWith({ dish: { item: "mossBrew", minutesLeft: 1 } }), 1).dish,
    null,
  );
});

test("a soup eaten at a burning campfire works and slows the cooling of the meal too", () => {
  // decision: D-58 "Food that a character with „Ciepły posiłek” finishes eating on a tile whose campfire burns at that moment slows the cooling of its body by 50 % for 60 game minutes"
  const run = runWith({ temperature: 36, skills: BOUGHT });
  const eaten = after(
    {
      ...eating(run, "berrySoup"),
      campfires: [{ at: { ...run.character.at }, minutesLeft: 30 }],
    },
    1,
  );
  assert.deepEqual(eaten.dish, SOUP);
  assert.deepEqual(eaten.warmMeal, { minutesLeft: 60 });
});

test("the soup's 50 satiety is added on top of the fall of the minute it is eaten in", () => {
  // decision: D-1023 "„Zupa jagodowa” is cooked of 3 berries, gives 50 satiety, and for 180 game minutes satiety falls 50 % slower."
  // 10 − 0.6 = 9.4 in the body's step of the minute, then 9.4 + 50 = 59.4.
  const run = runWith();
  const eaten = after(
    { ...eating(run, "berrySoup"), body: { ...run.body, satiety: 10 } },
    1,
  );
  assert.equal(eaten.body.satiety, 59.4);
});

test("the working dish ends with the map run", () => {
  // decision: D-1023 "The minutes of a working dish pass in the step of the body, as those of a warm meal do (D-71), stand still in each game minute of combat, and the dish ends with the map run."
  const created = createCharacter(withEdgeSolved(newKnowingGame()), "Ala");
  const sent = send(created.state, { mapId: "forest", characterId: 1 }, 1000);
  const warmed = {
    ...sent.state,
    run: { ...sent.state.run, dish: { item: "berrySoup", minutesLeft: 12 } },
  };
  assert.equal(restart(warmed).state.run.dish, null);
});
