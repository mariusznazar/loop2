import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  bodyMinute,
  minutesUntilChilled,
  minutesUntilStarving,
  needNotes,
} from "../../dist/browser/sim/body.js";
import { programFromRules } from "./program-fixture.mjs";
import { newKnowingGame } from "./understanding-fixture.mjs";
import {
  advanceMinutes,
  createCharacter,
  end,
  passRealTime,
  restart,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { frozen as deepFreeze } from "./frozen.mjs";

// Every expected number below is worked out by hand from the numbers of D-387 and D-398: on Skraj lasu,
// at 0 °C, the body cools by 0.0004 × 20 + 0.00004 × 20² = 0.024 °C a minute, satiety falls by 0.6 a
// minute, health falls by 0.35 for chilled (below 35.0 °C) and 0.35 for starving (below 30), and
// rises by 0.05 otherwise.

const mapId = "forestEdge";
const edge = MAPS[mapId];
// The first character a new game creates takes the id 1.
const characterId = 1;
const SENT = { mapId, characterId };
const REAL_MS = 1760000000000;

const ALWAYS = { kind: "always" };
const rule = (action) => ({ condition: ALWAYS, action });
const [stick] = edge.resources.map((resource) => resource.id);
/** A program of today's closed list: explore, walk to sticks, otherwise wander. */
const MIXED = programFromRules(
  rule({ kind: "explore" }),
  rule({ kind: "walkTo", resource: stick }),
  rule({ kind: "wander" }),
);
const EXPLORING = programFromRules(rule({ kind: "explore" }));

/** A game sent to Skraj lasu with the program; the run stands at minute 0. */
function sent(program = MIXED) {
  return send(
    createCharacter(setProgram(newKnowingGame(), program).state, "Ala").state,
    SENT,
    REAL_MS,
  ).state;
}

/** A game sent to Skraj lasu whose body is replaced at minute 0 (explore runs until minute 20). */
function withBody(body) {
  const state = sent(EXPLORING);
  return { ...state, run: { ...state.run, body } };
}

const body = (temperature, satiety, health) => ({
  temperature,
  satiety,
  health,
});

test("Skraj lasu is the map these numbers are worked out for", () => {
  assert.equal(edge.name, "Skraj lasu");
  assert.equal(edge.ambientTemperature, 0);
});

test("a map run starts at 37.0 °C, satiety 100, health 100, alive", () => {
  // decision: D-387 "These numbers are requirements of the game, held in its data (D-18), that tests of the simulation may expect"
  const { run } = sent();
  assert.equal(run.minute, 0);
  assert.deepEqual(run.body, body(37, 100, 100));
  assert.equal(run.death, null);
});

test("on Skraj lasu the body at named minutes is the one worked out by hand", () => {
  // decision: D-58 "A character's body cools in each game minute outside combat"
  // decision: D-60 "Outside combat, a character loses health in each game minute in which it is chilled — its body temperature below the threshold of chill — and loses it again, apart, in each game minute in which it is starving — its satiety below the threshold of hunger"
  // decision: D-387 "These numbers are requirements of the game, held in its data (D-18), that tests of the simulation may expect"
  const expected = [
    [1, body(36.976, 99.4, 100)],
    [83, body(35.008, 50.2, 100)],
    [84, body(34.984, 49.6, 99.65)],
    [116, body(34.216, 30.4, 88.45)],
    [117, body(34.192, 29.8, 87.75)],
    [167, body(32.992, 0, 52.75)],
    [242, body(31.192, 0, 0.25)],
  ];
  let state = sent();
  for (const [minute, value] of expected) {
    state = advanceMinutes(state, minute - state.run.minute).state;
    assert.equal(state.run.minute, minute);
    assert.deepEqual(state.run.body, value, `minute ${minute}`);
    assert.equal(state.run.death, null, `minute ${minute}`);
  }
});

test("on Skraj lasu a program of today's closed list is alive in minute 242 and dies of cold in minute 243", () => {
  // decision: D-61 "A character dies in the game minute in which its health reaches zero, also during the character's action in progress, and the map run then ends in death with its cause"
  // decision: D-61 "For a death of cold or hunger, the cause is cold where the character's body is chilled in that game minute, and hunger otherwise"
  const at242 = advanceMinutes(sent(), 242).state;
  assert.equal(at242.run.death, null);
  assert.ok(
    at242.run.current.endMinute > 243,
    "an action is in progress across minute 243",
  );
  const { state, events } = advanceMinutes(at242, 30);
  assert.equal(state.run.minute, 243, "the span stops at death");
  assert.deepEqual(state.run.body, body(31.168, 0, 0));
  assert.deepEqual(state.run.death, { minute: 243, cause: "cold" });
  assert.deepEqual(events, [
    { kind: "characterDied", minute: 243, cause: "cold" },
  ]);
  assert.deepEqual(
    state.run.current,
    at242.run.current,
    "the action in progress stays as it stood",
  );
  assert.deepEqual(state.run.tiles, at242.run.tiles);
  assert.deepEqual(state.run.character, at242.run.character);
  assert.equal(state.run.wanderRandom, at242.run.wanderRandom);
});

test("death falls during an action in progress, which gives no activityFinished", () => {
  // decision: D-71 "Outside combat a game minute takes effect in this order"
  // decision: D-61 "A character dies in the game minute in which its health reaches zero, also during the character's action in progress, and the map run then ends in death with its cause"
  // decision: D-61 "For a death of cold or hunger, the cause is cold where the character's body is chilled in that game minute, and hunger otherwise"
  // Explore runs from minute 0 to 20; the body dies in minute 1.
  const start = withBody(body(34, 50, 0.7));
  assert.equal(start.run.current.endMinute, 20);
  const { state, events } = advanceMinutes(start, 1);
  assert.equal(state.run.minute, 1);
  assert.deepEqual(state.run.body, body(33.976, 49.4, 0.35));
  assert.equal(state.run.death, null, "0.7 − 0.35 leaves 0.35");
  assert.deepEqual(events, []);
  const died = advanceMinutes(state, 30);
  assert.equal(died.state.run.minute, 2);
  assert.deepEqual(died.state.run.body, body(33.952, 48.8, 0));
  assert.deepEqual(died.state.run.death, { minute: 2, cause: "cold" });
  assert.deepEqual(died.events, [
    { kind: "characterDied", minute: 2, cause: "cold" },
  ]);
  assert.deepEqual(died.state.run.current, start.run.current);
});

test("a map run that is warm but hungry dies of hunger", () => {
  // decision: D-60 "Outside combat, a character loses health in each game minute in which it is chilled — its body temperature below the threshold of chill — and loses it again, apart, in each game minute in which it is starving — its satiety below the threshold of hunger"
  // decision: D-61 "A character dies in the game minute in which its health reaches zero, also during the character's action in progress, and the map run then ends in death with its cause"
  // decision: D-61 "For a death of cold or hunger, the cause is cold where the character's body is chilled in that game minute, and hunger otherwise"
  const { state, events } = advanceMinutes(withBody(body(37, 10, 0.35)), 5);
  assert.equal(state.run.minute, 1);
  assert.deepEqual(state.run.body, body(36.976, 9.4, 0));
  assert.deepEqual(state.run.death, { minute: 1, cause: "hunger" });
  assert.deepEqual(events, [
    { kind: "characterDied", minute: 1, cause: "hunger" },
  ]);
});

test("a map run both chilled and starving loses both and dies of cold", () => {
  // decision: D-60 "Outside combat, a character loses health in each game minute in which it is chilled — its body temperature below the threshold of chill — and loses it again, apart, in each game minute in which it is starving — its satiety below the threshold of hunger"
  // decision: D-61 "For a death of cold or hunger, the cause is cold where the character's body is chilled in that game minute, and hunger otherwise"
  const { state } = advanceMinutes(withBody(body(30, 10, 1)), 5);
  assert.equal(state.run.minute, 2);
  assert.deepEqual(state.run.body, body(29.952, 8.8, 0));
  assert.deepEqual(state.run.death, { minute: 2, cause: "cold" });
});

test("health rises by 0.05 where neither chilled nor starving, not above 100", () => {
  // decision: D-60 "Outside combat, a character loses health in each game minute in which it is chilled — its body temperature below the threshold of chill — and loses it again, apart, in each game minute in which it is starving — its satiety below the threshold of hunger; in a game minute in which it is neither, its health comes back by itself, up to full health"
  // decision: D-387 "These numbers are requirements of the game, held in its data (D-18), that tests of the simulation may expect"
  let state = withBody(body(37, 100, 99.9));
  state = advanceMinutes(state, 1).state;
  assert.equal(state.run.body.health, 99.95);
  state = advanceMinutes(state, 1).state;
  assert.equal(state.run.body.health, 100);
  state = advanceMinutes(state, 1).state;
  assert.equal(state.run.body.health, 100);
});

/** A game sent to Skraj lasu whose body is set at minute 0, its character holding `ranks` of „Szybkie gojenie”. */
function withQuickHealing(bodyNow, ranks) {
  const state = withBody(bodyNow);
  const skills = { tending: { practice: 0, ranks: { quickHealing: ranks } } };
  return {
    ...state,
    run: { ...state.run, character: { ...state.run.character, skills } },
  };
}

test("each bought rank of „Szybkie gojenie” adds 0.05 to the health regained in a game minute neither chilled nor starving", () => {
  // decision: D-387 "These numbers are requirements of the game, held in its data (D-18), that tests of the simulation may expect: the body starts at 37.0 °C, 100 satiety and 100 health, which are also its caps; in a game minute outside combat it cools, with no clothing worn (D-58), by 0.0004 × d + 0.00004 × d² °C, where d is the degrees by which the ambient temperature of its map, or on a journey of the tile on which it stands, lies below 20 °C (D-58), loses 0.6 satiety, is chilled below 35.0 °C and starving below 30 satiety, loses 0.35 health for being chilled and another 0.35 for starving, and regains 0.05 health in a game minute in which it is neither, which is the number of a body with no bought rank of „Szybkie gojenie”, each rank adding 0.05 to it"
  // decision: D-60 "Outside combat, a character loses health in each game minute in which it is chilled — its body temperature below the threshold of chill — and loses it again, apart, in each game minute in which it is starving — its satiety below the threshold of hunger; in a game minute in which it is neither, its health comes back by itself, up to full health"
  const cases = [
    [0, 99.05],
    [1, 99.1],
    [2, 99.15],
  ];
  for (const [ranks, health] of cases) {
    const state = advanceMinutes(withQuickHealing(body(37, 100, 99), ranks), 1);
    assert.equal(state.state.run.body.health, health, `${ranks} ranks`);
  }
});

test("the health regained with bought ranks of „Szybkie gojenie” stops at full health", () => {
  // decision: D-60 "Outside combat, a character loses health in each game minute in which it is chilled — its body temperature below the threshold of chill — and loses it again, apart, in each game minute in which it is starving — its satiety below the threshold of hunger; in a game minute in which it is neither, its health comes back by itself, up to full health"
  // decision: D-387 "These numbers are requirements of the game, held in its data (D-18), that tests of the simulation may expect: the body starts at 37.0 °C, 100 satiety and 100 health, which are also its caps; in a game minute outside combat it cools, with no clothing worn (D-58), by 0.0004 × d + 0.00004 × d² °C, where d is the degrees by which the ambient temperature of its map, or on a journey of the tile on which it stands, lies below 20 °C (D-58), loses 0.6 satiety, is chilled below 35.0 °C and starving below 30 satiety, loses 0.35 health for being chilled and another 0.35 for starving, and regains 0.05 health in a game minute in which it is neither, which is the number of a body with no bought rank of „Szybkie gojenie”, each rank adding 0.05 to it"
  const near = advanceMinutes(withQuickHealing(body(37, 100, 99.95), 2), 1);
  assert.equal(near.state.run.body.health, 100);
  const full = advanceMinutes(withQuickHealing(body(37, 100, 100), 3), 1);
  assert.equal(full.state.run.body.health, 100);
});

test("a minute of combat leaves the body standing still, whatever the bought ranks of „Szybkie gojenie”", () => {
  // decision: D-60 "During the game minutes of combat the character's needs and health stand still until the combat actions change its health."
  // decision: D-387 "These numbers are requirements of the game, held in its data (D-18), that tests of the simulation may expect: the body starts at 37.0 °C, 100 satiety and 100 health, which are also its caps; in a game minute outside combat it cools, with no clothing worn (D-58), by 0.0004 × d + 0.00004 × d² °C, where d is the degrees by which the ambient temperature of its map, or on a journey of the tile on which it stands, lies below 20 °C (D-58), loses 0.6 satiety, is chilled below 35.0 °C and starving below 30 satiety, loses 0.35 health for being chilled and another 0.35 for starving, and regains 0.05 health in a game minute in which it is neither, which is the number of a body with no bought rank of „Szybkie gojenie”, each rank adding 0.05 to it"
  const state = withQuickHealing(body(37, 100, 99), 2);
  const fighting = {
    ...state,
    run: {
      ...state.run,
      current: null,
      activeCombat: {
        creatureId: "wolf",
        attackMinute: 0,
        resolveMinute: 5,
      },
    },
  };
  const next = advanceMinutes(fighting, 1).state;
  assert.equal(next.run.minute, 1);
  assert.equal(next.run.body.health, 99);
});

test("satiety does not fall below 0", () => {
  const { state } = advanceMinutes(withBody(body(37, 0.4, 100)), 2);
  assert.deepEqual(state.run.body, body(36.952, 0, 99.3));
});

test("the warmth on the tile warms the body, capped at 37.0 °C on the sum", () => {
  // decision: D-59 "Warming raises a character's body temperature up to its starting body temperature"
  // decision: D-387 "These numbers are requirements of the game, held in its data (D-18), that tests of the simulation may expect"
  // Nothing burns yet, so the body module is given the warmth directly.
  const cases = [
    [body(37, 100, 100), 0.5, body(37, 99.4, 100)],
    [body(36.9, 100, 100), 0.5, body(37, 99.4, 100)],
    [body(36, 100, 100), 0.15, body(36.126, 99.4, 100)],
    [body(36.98, 100, 100), 0.03, body(36.986, 99.4, 100)],
  ];
  for (const [before, warmth, after] of cases) {
    const result = bodyMinute(before, warmth, edge);
    assert.deepEqual(result.body, after, `${before.temperature} + ${warmth}`);
    assert.equal(result.death, null);
  }
});

test("a value the decimal arithmetic puts exactly on a threshold does not cross it", () => {
  // decision: D-60 "Outside combat, a character loses health in each game minute in which it is chilled — its body temperature below the threshold of chill — and loses it again, apart, in each game minute in which it is starving — its satiety below the threshold of hunger"
  // decision: D-387 "These numbers are requirements of the game, held in its data (D-18), that tests of the simulation may expect"
  // 35.24 − 10 × 0.024 is 35.0 exactly: not chilled; binary arithmetic gives 34.99999999999998.
  let state = advanceMinutes(withBody(body(35.24, 100, 50)), 10).state;
  assert.deepEqual(state.run.body, body(35, 94, 50.5));
  state = advanceMinutes(state, 1).state;
  assert.deepEqual(state.run.body, body(34.976, 93.4, 50.15));
  // 33 − 5 × 0.6 is 30 exactly: not starving; binary arithmetic gives 29.999999999999993.
  state = advanceMinutes(withBody(body(37, 33, 50)), 5).state;
  assert.deepEqual(state.run.body, body(36.88, 30, 50.25));
  state = advanceMinutes(state, 1).state;
  assert.deepEqual(state.run.body, body(36.856, 29.4, 49.9));
});

/** The state after each of `minutes` calls of one minute each, index = calls made. */
function minuteByMinute(start, minutes) {
  const states = [start];
  const events = [];
  let state = start;
  for (let i = 0; i < minutes; i += 1) {
    const result = advanceMinutes(state, 1);
    state = result.state;
    states.push(state);
    events.push(...result.events);
  }
  return { states, events };
}

test("a span split into calls gives the same state and events at every minute up to and including death", () => {
  const reference = minuteByMinute(sent(), 260);
  assert.equal(reference.states[243].run.death?.minute, 243);
  assert.equal(reference.states[260].run.minute, 243);
  const splits = [
    [260],
    [243, 17],
    [242, 1, 17],
    [83, 1, 32, 1, 125, 18],
    [7, 50, 100, 70, 33],
  ];
  for (const split of splits) {
    let state = sent();
    let calls = 0;
    const events = [];
    for (const minutes of split) {
      const result = advanceMinutes(state, minutes);
      state = result.state;
      calls += minutes;
      events.push(...result.events);
      assert.deepEqual(
        state,
        reference.states[calls],
        `split ${split.join("+")} after ${calls} minutes`,
      );
    }
    assert.deepEqual(events, reference.events, `split ${split.join("+")}`);
  }
});

test("real time reaching death gives the same state however it is split", () => {
  const once = passRealTime(sent(), 243500).state;
  const split = passRealTime(passRealTime(sent(), 242500).state, 1500).state;
  assert.equal(once.run.death?.minute, 243);
  assert.deepEqual(split, once);
  const later = passRealTime(sent(), 300000).state;
  assert.deepEqual(later, once);
});

test("a map run ended in death passes no minute", () => {
  // decision: D-61 "A character dies in the game minute in which its health reaches zero, also during the character's action in progress, and the map run then ends in death with its cause"
  // decision: D-62 "After a character's death the screen stays on the state of the game minute of death and time stands still for that map run, the end-of-run window D-368 gives opens of itself over the screen, its header included and the menu bar not, and the player has „Restart”, which starts the map run again with the same seed from game minute zero, and „Zakończ”, which returns to the screen D-53 gives, in the window and, with the window closed, in the header"
  const dead = advanceMinutes(sent(), 300).state;
  assert.equal(dead.run.minute, 243);
  for (const minutes of [0, 1, 50]) {
    assert.deepEqual(advanceMinutes(dead, minutes), {
      state: dead,
      events: [],
    });
  }
  for (const realMs of [1, 1000, 60000]) {
    assert.deepEqual(passRealTime(dead, realMs), { state: dead, events: [] });
  }
});

test("restart and end take a map run ended in death as one in progress", () => {
  // decision: D-62 "After a character's death the screen stays on the state of the game minute of death and time stands still for that map run, the end-of-run window D-368 gives opens of itself over the screen, its header included and the menu bar not, and the player has „Restart”, which starts the map run again with the same seed from game minute zero, and „Zakończ”, which returns to the screen D-53 gives, in the window and, with the window closed, in the header"
  const dead = advanceMinutes(sent(), 300).state;
  const restarted = restart(dead);
  assert.deepEqual(restarted, restart(sent()));
  assert.equal(restarted.state.run.seed, dead.run.seed);
  assert.equal(restarted.state.run.minute, 0);
  assert.deepEqual(restarted.state.run.body, body(37, 100, 100));
  assert.equal(restarted.state.run.death, null);
  assert.equal(restarted.events[0].kind, "mapRunEnded");
  const ended = end(dead);
  assert.equal(ended.state.run, null);
  assert.deepEqual(ended.events, [{ kind: "mapRunEnded" }]);
  // „Zakończ” after death leads to the screen Postać of that character (D-53, D-62): no map run,
  // the team as it was, and the same character sent again.
  assert.deepEqual(ended.state.team, dead.team);
  const again = send(ended.state, SENT, REAL_MS + 1000).state;
  assert.equal(again.run.character.id, characterId);
  assert.equal(again.run.death, null);
});

test("the body step reports a loss only when the character is chilled or starving after it", () => {
  // decision: D-71 "Outside combat a game minute takes effect in this order"
  // decision: D-60 "Outside combat, a character loses health in each game minute in which it is chilled — its body temperature below the threshold of chill — and loses it again, apart, in each game minute in which it is starving — its satiety below the threshold of hunger"
  // Worked by hand: Skraj lasu cools the body by 0.024 °C and satiety falls by 0.6 in a minute.
  const cases = [
    [body(37, 100, 100), false, "warm and fed"],
    [body(35.02, 100, 100), true, "35.02 − 0.024 = 34.996, below 35.0"],
    [body(35.1, 100, 100), false, "35.1 − 0.024 = 35.076, not below 35.0"],
    [body(37, 30.5, 100), true, "30.5 − 0.6 = 29.9, below 30"],
    [body(37, 31, 100), false, "31 − 0.6 = 30.4, not below 30"],
    [body(37, 100, 20), false, "wounded but neither chilled nor starving"],
    [body(34, 50, 0.2), true, "chilled to death in this minute"],
  ];
  for (const [before, lost, why] of cases) {
    assert.equal(bodyMinute(before, 0, edge).lostHealth, lost, why);
  }
});

test("the body step names the cause of its loss from the same reading: cold, hunger, both, or none", () => {
  // decision: D-71 "Outside combat a game minute takes effect in this order"
  // decision: D-60 "Outside combat, a character loses health in each game minute in which it is chilled — its body temperature below the threshold of chill — and loses it again, apart, in each game minute in which it is starving — its satiety below the threshold of hunger"
  // Worked by hand as in the case above: Skraj lasu cools by 0.024 °C and satiety falls by 0.6 in a minute.
  const cases = [
    [body(37, 100, 100), null, "warm and fed"],
    [body(35.02, 100, 100), "cold", "35.02 − 0.024 = 34.996, below 35.0"],
    [body(37, 30.5, 100), "hunger", "30.5 − 0.6 = 29.9, below 30"],
    [body(35.02, 30.5, 100), "coldAndHunger", "chilled and starving together"],
    [body(34, 50, 0.2), "cold", "chilled to death in this minute"],
    [body(37, 30.5, 0.2), "hunger", "starved to death in this minute"],
  ];
  for (const [before, cause, why] of cases) {
    assert.equal(bodyMinute(before, 0, edge).healthLoss, cause, why);
  }
});

// Nature energy (D-176, D-377): the cap is 100 and every map run, a restart included, starts full;
// outside combat a game minute whose satiety after its fall of 0.6 is 60 or above gives back 0.5,
// not above the cap.

/** A game sent to Skraj lasu with the program, its run's fields replaced at minute 0. */
function sentWith(fields, program = EXPLORING) {
  const state = sent(program);
  return { ...state, run: { ...state.run, ...fields } };
}

test("every map run starts with full nature energy, 100: a send, a restart and a send after „Zakończ”", () => {
  // decision: D-176 "A mage starts every map run, a new one and one started by „Restart”, with its nature energy at the cap"
  const first = sent();
  assert.equal(first.run.natureEnergy, 100);
  const spent = advanceMinutes(sentWith({ natureEnergy: 12 }), 3).state;
  assert.equal(restart(spent).state.run.natureEnergy, 100);
  const again = send(end(spent).state, SENT, REAL_MS + 1000).state;
  assert.equal(again.run.natureEnergy, 100);
});

test("nature energy comes back by 0.5 in a game minute whose satiety after its fall is 60 or above", () => {
  // decision: D-71 "Outside combat a game minute takes effect in this order"
  // decision: D-377 "In a game minute outside combat in which the mage's satiety, taken after its fall in that minute, is at least 60, the mage's nature energy comes back by 0.5, up to its cap; in a game minute in which satiety after the fall is below 60 it comes back by nothing"
  // decision: D-175 "Each spell costs the mage nature energy, which comes back by itself only while the mage is well fed"
  const cases = [
    [60.6, 40.5, "60.6 − 0.6 = 60, well fed"],
    [60.5, 40, "60.5 − 0.6 = 59.9, not well fed"],
    [100, 40.5, "99.4, well fed"],
    [30, 40, "29.4, starving"],
  ];
  for (const [satiety, energy, why] of cases) {
    const { state } = advanceMinutes(
      sentWith({ body: body(37, satiety, 100), natureEnergy: 40 }),
      1,
    );
    assert.equal(state.run.natureEnergy, energy, why);
  }
});

test("nature energy does not come back above its cap of 100", () => {
  // decision: D-377 "In a game minute outside combat in which the mage's satiety, taken after its fall in that minute, is at least 60, the mage's nature energy comes back by 0.5, up to its cap"
  for (const [from, to] of [
    [99.75, 100],
    [100, 100],
  ]) {
    const { state } = advanceMinutes(
      sentWith({ body: body(37, 100, 100), natureEnergy: from }),
      1,
    );
    assert.equal(state.run.natureEnergy, to, `from ${from}`);
  }
});

// Invariant nature-energy-range: a nature energy above the cap, 100, as a loaded game state may hold
// (D-386), is raised by no game minute, well fed or hungry. Catches a regain that skips the cap for an
// energy already above it.
test("nature energy above its cap of 100 is raised by no game minute", () => {
  // invariant: nature-energy-range
  for (const satiety of [100, 30]) {
    const { state } = advanceMinutes(
      sentWith({ body: body(37, satiety, 100), natureEnergy: 150 }),
      1,
    );
    assert.ok(
      state.run.natureEnergy <= 150,
      `satiety ${satiety}: ${state.run.natureEnergy}`,
    );
  }
});

// Invariant nature-energy-range: from a start within its cap in the data, 100, the mage's nature
// energy lies between 0 and that cap at every game minute. Two map runs on Skraj lasu are read minute by
// minute: one well fed from a full energy, where every game minute gives energy back at the cap, and
// one hungry, lighting a stick as long as it can, so that its energy reaches 0 and the program goes
// on picking.
test("nature energy stays between 0 and its cap of 100 at every game minute", () => {
  // invariant: nature-energy-range
  const LIGHTING = programFromRules(
    rule({ kind: "lightItem", item: "stick" }),
    rule({ kind: "wander" }),
  );
  const lightingRun = (natureEnergy, satiety) => {
    const state = sentWith({ natureEnergy }, LIGHTING);
    const at = state.run.character.at;
    return {
      ...state,
      run: {
        ...state.run,
        // A free minute next: the program picks on the revealed tile from minute 1.
        current: {
          activity: { kind: "wait" },
          startMinute: 0,
          endMinute: 1,
          stepTo: null,
        },
        body: body(37, satiety, 100),
        tiles: state.run.tiles.map((tile) =>
          tile.at.q === at.q && tile.at.r === at.r
            ? { ...tile, revealed: true }
            : tile,
        ),
        character: {
          ...state.run.character,
          backpack: { ...state.run.character.backpack, [stick]: 15 },
        },
      },
    };
  };
  const scenarios = [
    // Well fed for 66 game minutes (100 − 0.6 × 66 = 60.4), lighting a stick every 5 minutes.
    ["well fed at the cap", lightingRun(100, 100), 120],
    // Hungry from the start: no energy comes back, so ten lightings spend all 100.
    ["hungry, lighting to empty", lightingRun(100, 50), 120],
  ];
  const seen = { atCapWellFed: false, atZero: false, pickedAtZero: false };
  for (const [name, start, minutes] of scenarios) {
    let state = start;
    for (let minute = 1; minute <= minutes; minute += 1) {
      const before = state.run;
      const result = advanceMinutes(state, 1);
      state = result.state;
      const energy = state.run.natureEnergy;
      assert.ok(
        energy >= 0 && energy <= 100,
        `${name}: ${energy} in minute ${state.run.minute}`,
      );
      if (before.natureEnergy === 100 && state.run.body.satiety >= 60)
        seen.atCapWellFed = true;
      if (energy === 0) {
        seen.atZero = true;
        if (result.events.some((event) => event.kind === "activityStarted"))
          seen.pickedAtZero = true;
      }
    }
  }
  // Controls: a minute that would give energy back at the cap, energy at 0, and a pick made there.
  assert.deepEqual(seen, {
    atCapWellFed: true,
    atZero: true,
    pickedAtZero: true,
  });
});

// The minutes each need lasts (D-337). Each expected number is worked out by hand from the numbers
// of D-387, D-388 and D-398: Skraj lasu cools the body by 0.024 °C a minute, Las, at −1 °C, by
// 0.0004 × 21 + 0.00004 × 21² = 0.02604 °C, satiety falls by 0.6 a minute, chilled is below 35.0 °C and
// starving below 30.

const { forest } = MAPS;
/** A map as warm as the body's start, above the 20 °C from which no map cools it. */
const warm = { ...edge, ambientTemperature: 37 };

test("from the starting temperature a body lasts 83 game minutes on Skraj lasu and 76 on Las before it is chilled", () => {
  // decision: D-58 "A character's body cools in each game minute outside combat by more, the further the game map's ambient temperature lies below 20 °C"
  // decision: D-387 "These numbers are requirements of the game, held in its data (D-18), that tests of the simulation may expect"
  // decision: D-337 "{n} is the whole game minutes, rounded down, left until the character starts to be chilled or to starve"
  // Skraj lasu: the 83rd minute ends at 37 − 83 × 0.024 = 35.008 °C, the 84th at 34.984 °C.
  // Las: the 76th ends at 37 − 76 × 0.02604 = 35.02096 °C, the 77th at 34.99492 °C.
  assert.equal(minutesUntilChilled(body(37, 100, 100), edge), 83);
  assert.equal(minutesUntilChilled(body(37, 100, 100), forest), 76);
});

test("from 36.9 °C a body lasts 79 game minutes on Skraj lasu, the whole minutes of 79.2", () => {
  // decision: D-337 "{n} is the whole game minutes, rounded down, left until the character starts to be chilled or to starve"
  // (36.9 − 35) / 0.024 = 79.17: the 79th minute ends at 36.9 − 1.896 = 35.004 °C, the 80th at
  // 34.98 °C.
  assert.equal(minutesUntilChilled(body(36.9, 100, 100), edge), 79);
});

test("a body at exactly 35.0 °C is not chilled but lasts no minute, and a chilled body lasts none either", () => {
  // decision: D-337 "{n} is the whole game minutes, rounded down, left until the character starts to be chilled or to starve"
  // 35.0 − 0.024 = 34.976 °C, below the threshold in the first minute.
  assert.equal(minutesUntilChilled(body(35, 100, 100), edge), 0);
  assert.equal(minutesUntilChilled(body(34, 100, 100), edge), 0);
});

test("a map that does not cool the body below the threshold gives no minutes until chilled", () => {
  // decision: D-18 "The game's content — game maps, items, creatures, character skills and their numbers — stands in data files"
  // decision: D-58 "A character's body cools in each game minute outside combat by more, the further the game map's ambient temperature lies below 20 °C"
  // decision: D-337 "The note under temperature reads the first of these that holds"
  // Ambient 37 °C: no cooling at all, the body keeps the temperature it has.
  assert.equal(minutesUntilChilled(body(37, 100, 100), warm), null);
  assert.equal(minutesUntilChilled(body(36.2, 100, 100), warm), null);
});

test("from full satiety a body lasts 116 game minutes before it starves, from 82 it lasts 86", () => {
  // decision: D-337 "{n} is the whole game minutes, rounded down, left until the character starts to be chilled or to starve"
  // 100 − 116 × 0.6 = 30.4, the 117th minute ends at 29.8 (below 30);
  // 82 − 86 × 0.6 = 30.4, the 87th minute ends at 29.8.
  assert.equal(minutesUntilStarving(body(37, 100, 100), edge), 116);
  assert.equal(minutesUntilStarving(body(37, 82, 100), edge), 86);
});

test("satiety lasts the same on a map of another ambient temperature", () => {
  // decision: D-337 "{n} is the whole game minutes, rounded down, left until the character starts to be chilled or to starve"
  assert.equal(minutesUntilStarving(body(37, 100, 100), forest), 116);
});

test("satiety that falls to exactly 30 is not starving, and one below 30 lasts no minute", () => {
  // decision: D-337 "{n} is the whole game minutes, rounded down, left until the character starts to be chilled or to starve"
  // 30.6 − 0.6 = 30 exactly: not starving; the next minute ends at 29.4.
  assert.equal(minutesUntilStarving(body(37, 30.6, 100), edge), 1);
  // 30 − 0.6 = 29.4 and 29.9 − 0.6 = 29.3: starving in the first minute.
  assert.equal(minutesUntilStarving(body(37, 30, 100), edge), 0);
  assert.equal(minutesUntilStarving(body(37, 29.9, 100), edge), 0);
});

/** The run of a game sent to Skraj lasu, its body replaced and its fields set. */
function noteRun(runBody, fields = {}) {
  const { run } = sent();
  return { ...run, body: runBody, ...fields };
}

test("the notes at minute zero read the minutes of both needs", () => {
  // decision: D-337 "The note under temperature reads the first of these that holds"
  // decision: D-337 "{n} is the whole game minutes, rounded down, left until the character starts to be chilled or to starve"
  assert.deepEqual(needNotes(noteRun(body(37, 100, 100)), edge), {
    temperature: { kind: "minutes", minutes: 83 },
    satiety: { kind: "minutes", minutes: 116 },
  });
  assert.deepEqual(needNotes(noteRun(body(36.9, 82, 100)), edge), {
    temperature: { kind: "minutes", minutes: 79 },
    satiety: { kind: "minutes", minutes: 86 },
  });
});

test("the note of temperature reads chilled below 35.0 °C and minutes at 35.0 °C", () => {
  // decision: D-337 "The note under temperature reads the first of these that holds"
  const at = (temperature) =>
    needNotes(noteRun(body(temperature, 100, 100)), edge).temperature;
  assert.deepEqual(at(35), { kind: "minutes", minutes: 0 });
  assert.deepEqual(at(34.99), { kind: "chilled" });
});

test("the note of satiety reads starving below 30 and minutes at 30", () => {
  // decision: D-337 "The note under temperature reads the first of these that holds"
  const at = (satiety) =>
    needNotes(noteRun(body(37, satiety, 100)), edge).satiety;
  assert.deepEqual(at(30), { kind: "minutes", minutes: 0 });
  assert.deepEqual(at(29.99), { kind: "starving" });
});

test("a stick or a campfire burning on the character's tile gives by fire", () => {
  // decision: D-337 "The note under temperature reads the first of these that holds"
  const at = noteRun(body(37, 100, 100)).character.at;
  const stick = { item: "stick", at, minutesLeft: 3 };
  const campfire = { at, minutesLeft: 40 };
  for (const fields of [{ burningItems: [stick] }, { campfires: [campfire] }]) {
    const notes = needNotes(noteRun(body(36.5, 100, 100), fields), edge);
    assert.deepEqual(notes.temperature, { kind: "fire" });
    assert.deepEqual(notes.satiety, { kind: "minutes", minutes: 116 });
  }
});

test("what does not warm the character's tile gives minutes, not fire", () => {
  // decision: D-337 "The note under temperature reads the first of these that holds"
  const at = noteRun(body(37, 100, 100)).character.at;
  const elsewhere = { q: at.q + 1, r: at.r };
  const cases = [
    ["an extinguished campfire here", { campfires: [{ at, minutesLeft: 0 }] }],
    [
      "a campfire on another tile",
      { campfires: [{ at: elsewhere, minutesLeft: 40 }] },
    ],
    [
      "a stick burning on another tile",
      { burningItems: [{ item: "stick", at: elsewhere, minutesLeft: 3 }] },
    ],
  ];
  for (const [why, fields] of cases) {
    const notes = needNotes(noteRun(body(37, 100, 100), fields), edge);
    assert.deepEqual(notes.temperature, { kind: "minutes", minutes: 83 }, why);
  }
});

test("a chilled body by the fire still reads chilled", () => {
  // decision: D-337 "The note under temperature reads the first of these that holds"
  const at = noteRun(body(37, 100, 100)).character.at;
  const notes = needNotes(
    noteRun(body(34.5, 100, 100), { campfires: [{ at, minutesLeft: 40 }] }),
    edge,
  );
  assert.deepEqual(notes.temperature, { kind: "chilled" });
});

test("a map at the body's starting temperature gives not cooling, and fire is read before it", () => {
  // decision: D-18 "The game's content — game maps, items, creatures, character skills and their numbers — stands in data files"
  // decision: D-58 "A character's body cools in each game minute outside combat by more, the further the game map's ambient temperature lies below 20 °C"
  // decision: D-337 "The note under temperature reads the first of these that holds"
  const at = noteRun(body(37, 100, 100)).character.at;
  assert.deepEqual(needNotes(noteRun(body(37, 100, 100)), warm).temperature, {
    kind: "not-cooling",
  });
  assert.deepEqual(
    needNotes(
      noteRun(body(37, 100, 100), { campfires: [{ at, minutesLeft: 40 }] }),
      warm,
    ).temperature,
    { kind: "fire" },
  );
});

test("the notes read the run they are given and change none of its values", () => {
  const at = noteRun(body(37, 100, 100)).character.at;
  const run = noteRun(body(36.9, 82, 100), {
    campfires: [{ at, minutesLeft: 40 }],
    burningItems: [{ item: "stick", at, minutesLeft: 3 }],
  });
  const before = structuredClone(run);
  needNotes(deepFreeze(run), edge);
  minutesUntilChilled(run.body, edge);
  minutesUntilStarving(run.body, edge);
  assert.deepEqual(run, before);
});
