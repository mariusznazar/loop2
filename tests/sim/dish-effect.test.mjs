// The working dish of a map run (D-1023, D-58, D-71): the dish a character ate last works from the
// end of its eating. „Zupa jagodowa” (berrySoup) halves the fall of satiety for 180 game minutes;
// „Gorący wywar z mchu” (mossBrew) slows the cooling by 25 points for 240, under the one cap of 70 %
// that it shares with worn clothing and a warm meal; „gulasz” (stew) adds 4 damage to „Uderz” alone for
// 180; „pemikan” (pemmican) slows the fall of satiety by 75 % for 480; „polewka ziołowa” (herbBroth)
// brings health back five times as fast for 240, 0.25 a minute in place of 0.05, beside which each rank
// of „Szybkie gojenie” adds its 0.05. A stick strikes for 6, a club for 12, a club thrown for twice that, a kick for 3 and „Iskra” for
// 12; one rank of „Kontra” takes 2 health at a successful dodge, and seed 1 draws one in the first round.
// The fox has 30 health and defends against nothing. Every number below is written out by hand: a
// body cools by 0.0004 × d + 0.00004 × d² °C a minute, d being the degrees the map's air lies below
// 20 °C (D-387); forestDeep has its air at −6 °C, so 0.0104 + 0.02704 = 0.03744 °C a minute; satiety
// falls 0.6 a minute; the leather tunic takes 26 % and a warm meal 50 %.
import assert from "node:assert/strict";
import { test } from "node:test";
import { needNotes } from "../../dist/browser/sim/body.js";
import { campLanded } from "../../dist/browser/sim/camp-landing.js";
import {
  campCharacterMinute,
  campFrame,
  campFrameState,
} from "../../dist/browser/sim/camp-minutes.js";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { createCharacter, restart, send } from "../../dist/browser/sim/game.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { campCharacter, campEntry, campStore, under } from "./camp-fixture.mjs";
import { programFromRules, ruleActivity } from "./program-fixture.mjs";
import { newKnowingGame, withEdgeSolved } from "./understanding-fixture.mjs";

const deep = MAPS.forestDeep;
const ids = { mapId: "forestDeep", characterId: 1 };
const IDLE = programFromRules();
const SOUP = { item: "berrySoup", minutesLeft: 180 };
const BREW = { item: "mossBrew", minutesLeft: 240 };
const STEW = { item: "stew", minutesLeft: 180 };
const PEMMICAN = { item: "pemmican", minutesLeft: 480 };
const BROTH = { item: "herbBroth", minutesLeft: 240 };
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

/**
 * The first turn against the fox of a character of forest whose program is one rule of `action`,
 * `held` in its main hand, with a working `dish` and the `skills` and `options` of its run.
 */
function firstTurn(
  action,
  { held = null, dish = STEW, skills = {}, hasNatureEnergy = true } = {},
) {
  const program = programFromRules({ condition: { kind: "always" }, action });
  const { run } = newMapRun(
    MAPS.forest,
    1,
    program,
    { mapId: "forest", characterId: 1 },
    { skills, hasNatureEnergy },
  );
  const gear = { ...run.character.gear };
  const gearPieces = { ...run.character.gearPieces };
  if (held !== null) gear.mainHand = held;
  if (held === "club") gearPieces.mainHand = pieceOfKind("club");
  const armed = {
    ...run,
    dish,
    character: { ...run.character, gear, gearPieces },
  };
  return resolveCombat(armed, "fox", program).exchanges[0];
}

const strikeDamage = (held, options) =>
  firstTurn({ kind: "strike", item: held }, { held, ...options })
    .characterAction.damage;

test("„Uderz” deals 4 more with every weapon and for every character while the stew works", () => {
  // decision: D-1023 "For 180 game minutes „Uderz” (D-144) deals 4 more damage with every weapon and for every character"
  // decision: D-144 "While „gulasz” works (D-1023), „Uderz” deals 4 more damage with every weapon"
  for (const hasNatureEnergy of [true, false]) {
    assert.equal(strikeDamage("stick", { hasNatureEnergy }), 10);
    assert.equal(strikeDamage("club", { hasNatureEnergy }), 16);
    assert.equal(strikeDamage("stick", { hasNatureEnergy, dish: null }), 6);
    assert.equal(strikeDamage("club", { hasNatureEnergy, dish: null }), 12);
  }
  const turn = firstTurn({ kind: "strike", item: "club" }, { held: "club" });
  assert.equal(turn.characterAction.creatureHealth, 30 - 16);
});

test("„Rzuć”, „Kopnij”, „Kontra” and a spell deal the same with the stew as without it", () => {
  // decision: D-1023 "For 180 game minutes „Uderz” (D-144) deals 4 more damage with every weapon and for every character, while „Rzuć”, „Kopnij”, „Kontra” and the spells deal what they deal without it"
  // decision: D-144 "While „gulasz” works (D-1023), „Uderz” deals 4 more damage with every weapon, and „Rzuć”, „Kopnij”, „Kontra” and the spells deal what they deal without it."
  const thrown = { kind: "throwWeapon", item: "club" };
  const counter = { dodging: { practice: 1000, ranks: { counter: 1 } } };
  for (const dish of [STEW, null]) {
    const damageOf = (action, options) =>
      firstTurn(action, { dish, ...options }).characterAction.damage;
    assert.equal(damageOf(thrown, { held: "club" }), 24);
    assert.equal(damageOf({ kind: "kick" }), 3);
    assert.equal(damageOf({ kind: "spark" }), 12);
    const turn = firstTurn({ kind: "dodge" }, { dish, skills: counter });
    assert.equal(turn.creatureAction.defence.damage, 2);
  }
});

test("the stew strengthens „Uderz” to the last of its 180 minutes and not after it", () => {
  // decision: D-1023 "For 180 game minutes „Uderz” (D-144) deals 4 more damage"
  const eaten = after(eating(runWith(), "stew"), 1);
  assert.deepEqual(eaten.dish, STEW);
  const dishAfter = (minutes) => {
    let dish = eaten.dish;
    for (let minute = 0; minute < minutes; minute += 1)
      dish = oneMinute(runWith({ dish })).run.dish;
    return dish;
  };
  assert.deepEqual(dishAfter(179), { item: "stew", minutesLeft: 1 });
  assert.equal(strikeDamage("stick", { dish: dishAfter(179) }), 10);
  assert.equal(dishAfter(180), null);
  assert.equal(strikeDamage("stick", { dish: dishAfter(180) }), 6);
});

test("the next dish eaten takes the stew's damage away", () => {
  // decision: D-1023 "Only the dish a character ate last works on it, from the moment it finishes eating it"
  const run = runWith({ dish: STEW });
  const { dish } = oneMinute(eating(run, "mossBrew")).run;
  assert.equal(strikeDamage("stick", { dish }), 6);
});

/** The entry of `who` after `minutes` of a camp with no fire and an empty chest, from `entry`. */
function livedAtCamp(who, entry, minutes) {
  const game = newKnowingGame();
  let frame = campFrame({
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
  });
  for (let minute = 0; minute < minutes; minute += 1)
    frame = campCharacterMinute(frame, 0, false);
  return campFrameState(frame).camp.characters[who.id];
}

test("a stew eaten at the camp gives its satiety alone, and its minutes pass", () => {
  // decision: D-1028 "„Gulasz” gives a character at the camp its satiety alone"
  // decision: D-1023 "At the camp they pass with every game minute of the camp"
  // A mage, whose nature energy would show a return the dish hastened.
  const who = campCharacter("elementalMage");
  const eat = { kind: "eat", item: "stew" };
  const { camp } = campLanded(
    campStore({ stew: 1 }),
    who,
    campEntry({ satiety: 30, natureEnergy: 10, current: under(eat, 15, 1) }),
  );
  assert.equal(camp.satiety, 90);
  assert.equal(camp.natureEnergy, 10);
  assert.deepEqual(camp.dish, STEW);
  const lived = livedAtCamp(
    who,
    { satiety: 90, natureEnergy: 10, dish: camp.dish },
    10,
  );
  // The whole fall of 0.6 a minute and the plain return of 0.5.
  assert.equal(lived.satiety, 84);
  assert.equal(lived.natureEnergy, 15);
  assert.deepEqual(lived.dish, { item: "stew", minutesLeft: 170 });
});

/** A body at 50 health, neither chilled nor starving after the next minute, with `fields` put over it. */
const wounded = (fields = {}) => ({
  temperature: 37,
  satiety: 100,
  health: 50,
  ...fields,
});

/** The health after one minute of a run with the working `dish`, the `body` and the `skills` given. */
const healthAfter = (dish, body = wounded(), skills = undefined) =>
  after(runWith({ dish, skills, fields: { body } }), 1).body.health;

/**
 * What `minutes` minutes leave of `body` and `dish`, each minute lived in a run of its own, with no
 * attack drawn before it, and begun with the fields of `kept` put over the body.
 */
function livedOn({ body, dish }, minutes, kept = { temperature: 37 }) {
  let left = { body, dish };
  for (let minute = 0; minute < minutes; minute += 1)
    left = after(
      runWith({ dish: left.dish, fields: { body: { ...left.body, ...kept } } }),
      1,
    );
  return left;
}

test("health comes back by 0.25 a minute while the broth works, and by 0.05 without it", () => {
  // decision: D-387 "So is the regain of health: while „polewka ziołowa” works, the base alone is multiplied by five, 0.25 health a game minute in place of 0.05, and what the ranks of „Szybkie gojenie” add comes beside it unmultiplied."
  assert.equal(healthAfter(BROTH), 50.25);
  assert.equal(healthAfter(null), 50.05);
});

test("what „Szybkie gojenie” adds comes beside the broth, unmultiplied", () => {
  // decision: D-387 "So is the regain of health: while „polewka ziołowa” works, the base alone is multiplied by five, 0.25 health a game minute in place of 0.05, and what the ranks of „Szybkie gojenie” add comes beside it unmultiplied."
  // One rank adds 0.05 and two add 0.1: 0.25 + 0.05 and 0.25 + 0.1; without the broth 0.05 + 0.1.
  const ranks = (count) => ({
    tending: { practice: 0, ranks: { quickHealing: count } },
  });
  assert.equal(healthAfter(BROTH, wounded(), ranks(1)), 50.3);
  assert.equal(healthAfter(BROTH, wounded(), ranks(2)), 50.35);
  assert.equal(healthAfter(null, wounded(), ranks(2)), 50.15);
});

test("the broth gives no health back to a chilled or a starving character", () => {
  // decision: D-1023 "„Polewka ziołowa” is cooked of 2 herbs and 1 mushroom, gives 30 satiety and is eaten in 5 game minutes, and for 240 game minutes health comes back five times as fast as it does by itself (D-387), in the game minutes in which it comes back at all (D-60)"
  // Each of the two takes its 0.35, as without the dish, and both together 0.7.
  const chilled = { temperature: 34 };
  const starving = { satiety: 20 };
  assert.equal(healthAfter(BROTH, wounded(chilled)), 49.65);
  assert.equal(healthAfter(BROTH, wounded(starving)), 49.65);
  assert.equal(healthAfter(BROTH, wounded({ ...chilled, ...starving })), 49.3);
});

test("in a fight the broth gives no health back and its minutes stand", () => {
  // decision: D-1023 "The minutes of a working dish pass in the step of the body, as those of a warm meal do (D-71), stand still in each game minute of combat"
  const fighting = runWith({
    dish: BROTH,
    fields: {
      body: wounded(),
      current: null,
      activeCombat: { creatureId: "wolf", attackMinute: 0, resolveMinute: 5 },
    },
  });
  const fought = after(fighting, 4);
  assert.equal(fought.body.health, 50);
  assert.deepEqual(fought.dish, BROTH);
});

test("the broth hastens health to the last of its 240 minutes and not after it", () => {
  // decision: D-1023 "„Polewka ziołowa” is cooked of 2 herbs and 1 mushroom, gives 30 satiety and is eaten in 5 game minutes, and for 240 game minutes health comes back five times as fast as it does by itself (D-387), in the game minutes in which it comes back at all (D-60)"
  const run = runWith({ fields: { body: wounded({ health: 20 }) } });
  const eaten = after(eating(run, "herbBroth"), 1);
  assert.deepEqual(eaten.dish, BROTH);
  // The minute of the eating still gives 0.05; then 240 × 0.25 = 60, and 0.05 again.
  assert.equal(eaten.body.health, 20.05);
  const unharmed = { temperature: 37, satiety: 100 };
  const ended = livedOn(eaten, 240, unharmed);
  assert.equal(ended.body.health, 80.05);
  assert.equal(ended.dish, null);
  assert.equal(livedOn(ended, 1, unharmed).body.health, 80.1);
});

test("the broth hastens no nature energy and the mushrooms with berries hasten no health", () => {
  // decision: D-387 "So is the regain of health: while „polewka ziołowa” works, the base alone is multiplied by five, 0.25 health a game minute in place of 0.05, and what the ranks of „Szybkie gojenie” add comes beside it unmultiplied."
  const mushrooms = { item: "mushroomsWithBerries", minutesLeft: 180 };
  const energyAfter = (dish) =>
    after(runWith({ dish, fields: { natureEnergy: 10 } }), 1).natureEnergy;
  assert.equal(energyAfter(BROTH), 10.5);
  assert.equal(energyAfter(mushrooms), 11);
  assert.equal(healthAfter(mushrooms), 50.05);
});

test("satiety falls 75 % slower to the last of the 480 minutes of „pemikan” and not after it", () => {
  // decision: D-1023 "„Pemikan” is cooked of 2 pieces of meat and 3 berries, gives 80 satiety and is eaten in 5 game minutes, and for 480 game minutes satiety falls 75 % slower, at the camp as on a map"
  const run = runWith({ fields: { body: wounded({ satiety: 10 }) } });
  const eaten = after(eating(run, "pemmican"), 1);
  assert.deepEqual(eaten.dish, PEMMICAN);
  // 10 − 0.6 in the minute of the eating, then the 80 of the dish.
  assert.equal(eaten.body.satiety, 89.4);
  // 0.6 a minute falls to 0.15: 100 − 480 × 0.15 = 28, and 0.6 again after it.
  const start = { dish: eaten.dish, body: wounded() };
  assert.equal(livedOn(start, 1).body.satiety, 99.85);
  const ended = livedOn(start, 480);
  assert.equal(ended.body.satiety, 28);
  assert.equal(ended.dish, null);
  assert.equal(livedOn(ended, 1).body.satiety, 27.4);
});

test("a dish eaten after the broth or „pemikan” ends what it did", () => {
  // decision: D-1023 "Only the dish a character ate last works on it, from the moment it finishes eating it"
  const nextDish = (dish, item) =>
    after(eating(runWith({ dish }), item), 1).dish;
  const afterBroth = nextDish(BROTH, "pemmican");
  assert.deepEqual(afterBroth, PEMMICAN);
  assert.equal(healthAfter(afterBroth), 50.05);
  const afterPemmican = nextDish(PEMMICAN, "herbBroth");
  assert.deepEqual(afterPemmican, BROTH);
  assert.equal(after(runWith({ dish: afterPemmican }), 1).body.satiety, 99.4);
});

/** The camp entry of `who` once it finished eating `item`, from `satiety` and 10 of nature energy. */
const eatenAtCamp = (who, item, satiety) =>
  campLanded(
    campStore({ [item]: 1 }),
    who,
    campEntry({
      satiety,
      natureEnergy: 10,
      current: under({ kind: "eat", item }, 5, 1),
    }),
  ).camp;

test("„pemikan” eaten at the camp slows the fall of satiety there as on a map", () => {
  // decision: D-1023 "„Pemikan” is cooked of 2 pieces of meat and 3 berries, gives 80 satiety and is eaten in 5 game minutes, and for 480 game minutes satiety falls 75 % slower, at the camp as on a map"
  const who = campCharacter("cook");
  const { satiety, dish } = eatenAtCamp(who, "pemmican", 15);
  assert.equal(satiety, 95);
  assert.deepEqual(dish, PEMMICAN);
  const lived = livedAtCamp(who, { satiety, dish }, 10);
  // 95 − 10 × 0.15.
  assert.equal(lived.satiety, 93.5);
  assert.deepEqual(lived.dish, { item: "pemmican", minutesLeft: 470 });
});

test("the broth eaten at the camp gives its satiety alone, and its minutes pass", () => {
  // decision: D-1023 "At the camp it gives its satiety alone, since the camp has no health."
  // A mage, whose nature energy would show a return the dish hastened.
  const who = campCharacter("elementalMage");
  const { satiety, natureEnergy, dish } = eatenAtCamp(who, "herbBroth", 60);
  assert.equal(satiety, 90);
  assert.deepEqual(dish, BROTH);
  const lived = livedAtCamp(who, { satiety, natureEnergy, dish }, 10);
  // The whole fall of 0.6 a minute and the plain return of 0.5.
  assert.equal(lived.satiety, 84);
  assert.equal(lived.natureEnergy, 15);
  assert.deepEqual(lived.dish, { item: "herbBroth", minutesLeft: 230 });
});
