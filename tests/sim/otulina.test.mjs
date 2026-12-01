// „Otul” and its Otulina in the order of a game minute (D-58, D-59, D-71, D-141, D-337, D-380). Every
// number below is written out by hand from the data: „Otul” lasts 5 game minutes and costs 25 nature
// energy, 5 less for each rank of „Tańsza otulina”; its Otulina warms the body by 0.1 °C a game minute
// for 60 minutes, 20 more for each rank of „Dłuższa otulina”, and with „Druga skóra” for no number of
// minutes but until 3 blows. On a map of 7 °C the body cools by 0.002 × (37 − 7) = 0.06 °C a minute,
// so under Otulina it rises by 0.1 − 0.06 = 0.04 °C a minute; a campfire on the tile warms by 0.5 °C.
// Satiety falls by 0.6 a minute, nature energy comes back by 0.5 a minute at satiety 60 or above, and a
// chilled body, below 35 °C, loses 0.35 health a minute.
import assert from "node:assert/strict";
import { test } from "node:test";
import { needNotes } from "../../dist/browser/sim/body.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  advanceMinutes,
  createCharacter,
  restart,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { actionRefusal } from "../../dist/browser/sim/program.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { wrapLeft } from "../../dist/browser/sim/spells.js";
import { programFromRules } from "./program-fixture.mjs";
import { newKnowingGame, withEdgeSolved } from "./understanding-fixture.mjs";

const cold = MAPS.forestDeep;
const characterId = 1;
const REAL_MS = 1760000000000;

const ALWAYS = { kind: "always" };
const rule = (condition, action) => ({ condition, action });
const WRAP = { kind: "wrap" };
const KICK = { kind: "kick" };
const CASTING = programFromRules(rule(ALWAYS, WRAP));

/** The skills with one rank of „Dłuższa otulina”: 5 practice give its 1 point. */
const LONGER_ONCE = { wrapSpell: { practice: 5, ranks: { longerWrap: 1 } } };
/** The skills with one rank of „Tańsza otulina”. */
const CHEAPER_ONCE = { wrapSpell: { practice: 5, ranks: { cheaperWrap: 1 } } };
/** The skills with „Druga skóra”: 35 practice give the 3 points it costs. */
const SECOND_SKIN = { wrapSpell: { practice: 35, ranks: { secondSkin: 1 } } };

const body = (temperature, satiety, health) => ({
  temperature,
  satiety,
  health,
});

/**
 * A map run of `map` at minute 0 whose character, of `skills`, has started the first rule of `program`
 * that it could start with full nature energy and no Otulina, with the given fields then replaced.
 */
function mage({
  map = cold,
  program = CASTING,
  skills = {},
  fields = {},
} = {}) {
  const { run } = newMapRun(
    map,
    3,
    program,
    { mapId: "forestDeep", characterId },
    undefined,
    skills,
  );
  return { ...run, ...fields };
}

/** The map run after each of `minutes` game minutes, the first the minute after `run`'s. */
function minutes(run, map, program, count) {
  const after = [];
  let current = run;
  for (let i = 0; i < count; i += 1) {
    current = stepMinute(current, map, program).run;
    after.push(current);
  }
  return after;
}

/** The change of the body temperature from one map run to the next, at six decimal places. */
function rise(before, after) {
  return (
    Math.round((after.body.temperature - before.body.temperature) * 1e6) / 1e6
  );
}

/** The numbers of the game minutes among `runs` in which the body rose by exactly `amount`. */
function minutesRisingBy(start, runs, amount) {
  return runs
    .map((run, i) => [run, i === 0 ? start : runs[i - 1]])
    .filter(([run, before]) => rise(before, run) === amount)
    .map(([run]) => run.minute);
}

/** The whole game minutes from `first` through `last`. */
function range(first, last) {
  return Array.from({ length: last - first + 1 }, (_, i) => first + i);
}

// Catches an Otulina warming in the minute its „Otul” lands, a count of minutes one too many or too few,
// and an Otulina that never ends.
test("an „Otul” landing in minute 5 warms the body by 0.1 °C a minute from minute 6, for 60 minutes, and then no more", () => {
  // decision: D-71 "An „Otul” that lands in a game minute warms from the next one, as a campfire lit in it does."
  // decision: D-58 "While Otulina lasts, the body gains 0.1 °C in each game minute, wherever the character stands."
  const start = mage({ fields: { body: body(34, 100, 100) } });
  const runs = minutes(start, cold, CASTING, 70);
  const at = (minute) => runs[minute - 1];
  assert.equal(
    at(4).wrap,
    null,
    "precondition: nothing lasts before „Otul” lands",
  );
  assert.equal(
    at(5).body.temperature,
    33.7,
    "minute 5 cools only: 34 − 5 × 0.06",
  );
  assert.deepEqual(wrapLeft(at(5)), { kind: "minutes", minutes: 60 });
  assert.equal(at(6).body.temperature, 33.74, "minute 6: 33.7 + 0.1 − 0.06");
  assert.deepEqual(
    minutesRisingBy(start, runs, 0.04),
    range(6, 65),
    "the 60 minutes after the landing are the warm ones",
  );
  assert.deepEqual(wrapLeft(at(64)), { kind: "minutes", minutes: 1 });
  assert.equal(wrapLeft(at(65)), null, "Otulina ends with its last minute");
  assert.equal(rise(at(65), at(66)), -0.06, "minute 66 cools only");
  assert.equal(at(65).body.temperature, 36.1, "33.7 + 60 × 0.04");
});

// Catches a rank of „Dłuższa otulina” that is not counted, or counted at another number of minutes.
test("a rank of „Dłuższa otulina” gives an Otulina of 80 minutes, 80 warm minutes", () => {
  // decision: D-379 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order:"
  const start = mage({
    skills: LONGER_ONCE,
    fields: { body: body(33, 100, 100) },
  });
  const runs = minutes(start, cold, CASTING, 90);
  assert.deepEqual(wrapLeft(runs[4]), { kind: "minutes", minutes: 80 });
  assert.deepEqual(minutesRisingBy(start, runs, 0.04), range(6, 85));
  assert.equal(wrapLeft(runs[84]), null, "none after minute 85");
});

// Catches an Otulina that passes with time under „Druga skóra”, or one that holds another count of
// blows.
test("with „Druga skóra” the Otulina holds 3 blows and warms through any number of minutes, none of which passes", () => {
  // decision: D-58 "„Otul” gives 60 minutes of Otulina, which ends with the map run, and with „Druga skóra” bought Otulina does not pass with time but breaks after 3 blows."
  const start = mage({
    skills: SECOND_SKIN,
    fields: { body: body(33, 100, 100) },
  });
  const runs = minutes(start, cold, CASTING, 200);
  assert.deepEqual(wrapLeft(runs[4]), { kind: "blows", blows: 3 });
  assert.deepEqual(
    minutesRisingBy(start, runs, 0.04),
    range(6, 112),
    "32.7 + 107 × 0.04 = 36.98 in minute 112, and the cap of 37 holds minute 113 at 37",
  );
  assert.deepEqual(wrapLeft(runs[199]), { kind: "blows", blows: 3 });
  assert.equal(runs[199].body.temperature, 37, "still warmed at minute 200");
});

// Catches the blows of „Druga skóra” read from the effect of any bought branch, so that a mage holding
// a branch of another tree beside it casts an Otulina of minutes, and an Otulina of blows written in a
// form other than the one that holds blows, by the landing „Otul” or by a minute that passes under it.
test("with „Druga skóra” and a branch of another tree bought, „Otul” gives an Otulina of 3 blows in the form of blows, and the minutes keep it so", () => {
  // decision: D-58 "„Otul” gives 60 minutes of Otulina, which ends with the map run, and with „Druga skóra” bought Otulina does not pass with time but breaks after 3 blows."
  const start = mage({
    skills: {
      ...SECOND_SKIN,
      sparkSpell: { practice: 10, ranks: { strongerSpark: 1 } },
    },
  });
  const runs = minutes(start, cold, CASTING, 50);
  assert.equal(
    runs[3].wrap,
    null,
    "precondition: nothing lasts before „Otul” lands",
  );
  assert.deepEqual(runs[4].wrap, { kind: "lasting", blowsLeft: 3 });
  assert.deepEqual(runs[49].wrap, { kind: "lasting", blowsLeft: 3 });
});

// Catches the warmth of Otulina added after the cap, or taking the place of the campfire's.
test("by a burning campfire the body warms by the campfire and by Otulina together, never above 37.0 °C", () => {
  // decision: D-59 "Warming raises a character's body temperature up to its starting body temperature, and eating raises its satiety up to its starting satiety."
  const idle = programFromRules();
  const at = mage({ program: idle }).character.at;
  const campfire = { at, minutesLeft: 30 };
  const fields = (wrap) => ({
    body: body(36, 100, 100),
    campfires: [campfire],
    wrap,
  });
  const both = minutes(
    mage({ program: idle, fields: fields({ kind: "timed", minutesLeft: 20 }) }),
    cold,
    idle,
    3,
  );
  const fireAlone = minutes(
    mage({ program: idle, fields: fields(null) }),
    cold,
    idle,
    1,
  );
  assert.equal(fireAlone[0].body.temperature, 36.44, "36 + 0.5 − 0.06");
  assert.equal(both[0].body.temperature, 36.54, "36 + 0.5 + 0.1 − 0.06");
  assert.equal(both[1].body.temperature, 37, "37.08 is held at 37.0");
  assert.equal(both[2].body.temperature, 37);
  assert.deepEqual(wrapLeft(both[2]), { kind: "minutes", minutes: 17 });
});

// Catches an Otulina that passes or warms in the minutes of combat.
test("in the five minutes of an encounter the Otulina keeps its minutes and the body its temperature", () => {
  // decision: D-141 "During M+1 through M+5 the needs, automatic health recovery, the return of nature energy and Otulina stand still, burning and resource renewal continue and the streak grows; the turns change health in M+5."
  const pack = MAPS.forestPack;
  const program = programFromRules(rule(ALWAYS, KICK));
  const activeCombat = {
    creatureId: "wolf",
    attackMinute: 100,
    resolveMinute: 105,
  };
  const start = mage({
    map: pack,
    program,
    fields: {
      minute: 100,
      body: body(36.5, 80, 100),
      wrap: { kind: "timed", minutesLeft: 40 },
      current: null,
      activeCombat,
      lastCombat: { ...activeCombat, result: null },
      attackCooldownStart: 0,
    },
  });
  const runs = minutes(start, pack, program, 6);
  for (const run of runs.slice(0, 5)) {
    assert.deepEqual(
      wrapLeft(run),
      { kind: "minutes", minutes: 40 },
      `${run.minute}`,
    );
    assert.equal(run.body.temperature, 36.5, `${run.minute}`);
  }
  assert.notEqual(
    runs[4].lastCombat.result.outcome,
    "characterDied",
    "precondition: the turns resolved in minute 105 and the character lives",
  );
  assert.deepEqual(wrapLeft(runs[5]), { kind: "minutes", minutes: 39 });
  assert.equal(
    runs[5].body.temperature,
    36.54,
    "minute 106: 36.5 + 0.1 − 0.06",
  );
});

// Catches a refusal of „Otul” missing while Otulina lasts, or one read after the lack of energy.
test("„Otul” is refused with „otulina trwa” while Otulina lasts, before the lack of energy, and for the lack of energy once it has ended", () => {
  // decision: D-380 "„Otul” while Otulina lasts reads „otulina trwa”; „Wyczuj — {rzecz}” with no unrevealed tile within its radius, „wokół wszystko odkryte”; „Odnów — {rzecz}” with no worn piece in the main hand, „nic do naprawy”; every spell short of nature energy, „brak energii natury: {ma} z {trzeba}”."
  const reason = (wrap, natureEnergy) =>
    actionRefusal(mage({ fields: { wrap, natureEnergy } }), WRAP);
  const timed = { kind: "timed", minutesLeft: 1 };
  const lasting = { kind: "lasting", blowsLeft: 3 };
  assert.equal(reason(timed, 100), "otulina trwa");
  assert.equal(reason(lasting, 100), "otulina trwa");
  assert.equal(reason(timed, 15), "otulina trwa");
  assert.equal(reason(null, 15), "brak energii natury: 15 z 25");
  assert.equal(reason(null, 25), null);
});

// Catches an „Otul” cast again while its Otulina lasts, which would give a fresh count each time.
test("a program whose first rule is „Otul” passes over it while its Otulina lasts and casts it again once it has ended", () => {
  // decision: D-177 "A mage carries out a spell while its nature energy reaches the spell's price in the game's data, and the energy leaves when the spell takes place; with less, the program passes over a program rule with that spell and picks a later one, as for any action of the character not feasible then, and the rule stays in the program, naming „brak energii natury: {ma} z {trzeba}”."
  const start = mage({ fields: { body: body(34, 100, 100) } });
  const runs = minutes(start, cold, CASTING, 70);
  const kinds = runs.slice(5, 64).map((run) => run.current.activity.kind);
  assert.deepEqual(new Set(kinds), new Set(["wait"]), "minutes 6 to 64");
  assert.deepEqual(
    runs[64].current.activity.action,
    WRAP,
    "picked in minute 65",
  );
  assert.deepEqual(
    wrapLeft(runs[69]),
    { kind: "minutes", minutes: 60 },
    "landed in 70",
  );
});

// Catches a price not paid at the landing, paid at the start, paid with no rank of „Tańsza otulina”
// counted, or paid by an „Otul” an attack cut short.
test("„Otul” takes 25 nature energy at its landing, 20 at a rank of „Tańsza otulina”, and none where an attack cuts it short", () => {
  // decision: D-177 "A mage carries out a spell while its nature energy reaches the spell's price in the game's data, and the energy leaves when the spell takes place; with less, the program passes over a program rule with that spell and picks a later one, as for any action of the character not feasible then, and the rule stays in the program, naming „brak energii natury: {ma} z {trzeba}”."
  const energy = (skills) =>
    minutes(
      mage({ skills, fields: { natureEnergy: 50 } }),
      cold,
      CASTING,
      5,
    ).map((run) => run.natureEnergy);
  assert.deepEqual(energy({}), [50.5, 51, 51.5, 52, 27.5], "52.5 − 25");
  assert.deepEqual(
    energy(CHEAPER_ONCE),
    [50.5, 51, 51.5, 52, 32.5],
    "52.5 − 20",
  );

  const attacking = {
    ...cold,
    attackers: [{ id: "wolf", chancePerMinute: 1, cooldownMinutes: 0 }],
  };
  const runs = minutes(
    mage({ map: attacking, fields: { natureEnergy: 50 } }),
    attacking,
    CASTING,
    5,
  );
  assert.equal(
    runs[0].current,
    null,
    "precondition: the attack of minute 1 cut „Otul” short",
  );
  assert.notEqual(
    runs[4].activeCombat,
    null,
    "precondition: minute 5 is one of combat",
  );
  assert.equal(runs[4].natureEnergy, 50.5, "only minute 1's return");
  assert.equal(wrapLeft(runs[4]), null);
  assert.equal(runs[4].practice.wrapSpell ?? 0, 0);
});

// Catches a landing „Otul” that takes no practice, or more than one.
test("an „Otul” that lands adds one practice to the tree of Otulina", () => {
  // decision: D-193 "An action ending in effect adds one practice to the character skill its pair of verb and target grows, in the game minute of that effect, even if the effect includes several pieces or tiles."
  const runs = minutes(mage(), cold, CASTING, 5);
  assert.equal(runs[3].practice.wrapSpell ?? 0, 0, "none before the landing");
  assert.equal(runs[4].practice.wrapSpell, 1);
});

// Catches an „Otul” that takes hold in the minute of a death, and a death that leaves the minute of a
// lasting Otulina unspent while its warmth is counted.
test("in a minute that ends in death the landing „Otul” takes no hold, and an Otulina that lasts spends its minute with its warmth", () => {
  // decision: D-71 "An „Otul” that lands in a game minute warms from the next one, as a campfire lit in it does."
  const dying = minutes(
    mage({ fields: { body: body(30, 100, 1.6), natureEnergy: 50 } }),
    cold,
    CASTING,
    5,
  );
  assert.equal(dying[3].death, null, "precondition: alive after minute 4");
  assert.deepEqual(dying[4].death, { minute: 5, cause: "cold" });
  assert.equal(wrapLeft(dying[4]), null);
  assert.equal(dying[4].natureEnergy, 52.5, "nothing paid");
  assert.equal(dying[4].practice.wrapSpell ?? 0, 0);

  const [lasting] = minutes(
    mage({
      program: programFromRules(),
      fields: {
        body: body(30, 100, 0.2),
        wrap: { kind: "timed", minutesLeft: 10 },
      },
    }),
    cold,
    programFromRules(),
    1,
  );
  assert.deepEqual(lasting.death, { minute: 1, cause: "cold" });
  assert.equal(lasting.body.temperature, 30.04, "30 + 0.1 − 0.06");
  assert.deepEqual(wrapLeft(lasting), { kind: "minutes", minutes: 9 });
});

// Catches an Otulina that goes on into the map run started anew.
test("a map run started anew after an „Otul” has landed holds no Otulina", () => {
  // decision: D-58 "„Otul” gives 60 minutes of Otulina, which ends with the map run, and with „Druga skóra” bought Otulina does not pass with time but breaks after 3 blows."
  const ready = createCharacter(
    setProgram(withEdgeSolved(newKnowingGame()), CASTING).state,
    "Ala",
  ).state;
  const sent = send(ready, { mapId: "forest", characterId }, REAL_MS).state;
  const cast = advanceMinutes(sent, 6).state;
  assert.deepEqual(
    wrapLeft(cast.run),
    { kind: "minutes", minutes: 59 },
    "precondition: Otulina landed in minute 5 and lasts",
  );
  assert.equal(wrapLeft(restart(cast).state.run), null);
});

// Catches the note of Otulina standing in another place of the order, or carrying another number.
test("the note under the temperature reads Otulina after „nie stygnie” and in place of the minutes without fire, with its minutes or its blows", () => {
  // decision: D-337 "The note under temperature reads the first of these that holds"
  const idle = programFromRules();
  const at = mage({ program: idle }).character.at;
  const note = (fields, map = cold) =>
    needNotes(mage({ program: idle, fields }), map).temperature;
  const timed = { kind: "timed", minutesLeft: 42 };
  const lasting = { kind: "lasting", blowsLeft: 2 };
  const warm = { ...cold, ambientTemperature: 37 };
  assert.deepEqual(note({ body: body(36.5, 100, 100), wrap: timed }), {
    kind: "wrap-minutes",
    minutes: 42,
  });
  assert.deepEqual(note({ body: body(36.5, 100, 100), wrap: lasting }), {
    kind: "wrap-blows",
    blows: 2,
  });
  assert.deepEqual(
    note({ body: body(36.5, 100, 100), wrap: null }).kind,
    "minutes",
  );
  assert.deepEqual(note({ body: body(34.9, 100, 100), wrap: timed }), {
    kind: "chilled",
  });
  assert.deepEqual(
    note({
      body: body(36.5, 100, 100),
      wrap: timed,
      campfires: [{ at, minutesLeft: 10 }],
    }),
    { kind: "fire" },
  );
  assert.deepEqual(note({ body: body(37, 100, 100), wrap: timed }, warm), {
    kind: "not-cooling",
  });
});

// Catches a note whose {n} is not the minutes left after the minute just ended.
test("the note of Otulina reads 60 minutes right after „Otul” has landed, 1 in its last minute but one, and gives way to the minutes without fire", () => {
  // decision: D-337 "The note under temperature reads the first of these that holds"
  const runs = minutes(
    mage({ fields: { body: body(36, 100, 100) } }),
    cold,
    CASTING,
    65,
  );
  const note = (minute) => needNotes(runs[minute - 1], cold).temperature;
  assert.deepEqual(note(5), { kind: "wrap-minutes", minutes: 60 });
  assert.deepEqual(note(64), { kind: "wrap-minutes", minutes: 1 });
  assert.equal(note(65).kind, "minutes");
});
