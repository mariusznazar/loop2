// One game minute of the camp: the campfire, the body, the action under way, the next one, and what
// of it the report of an absence counts (D-995, D-998).
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  campCharacterMinute,
  campFrame,
  campFrameState,
  campMinuteStarts,
} from "../../dist/browser/sim/camp-minutes.js";
import { createCharacter, withSaveTime } from "../../dist/browser/sim/game.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { newKnowingGame } from "./understanding-fixture.mjs";
import { programWithRules } from "./program-fixture.mjs";

const ALWAYS = { kind: "always" };
const EAT_BERRY = { kind: "eat", item: "berry" };
const LIGHT = { kind: "lightCampfire" };
const FEED = { kind: "feedCampfire", item: "stick" };
const craft = (item) => ({ kind: "craft", item });
const ROPE = craft("rope");

const MISSING = (item) => ({ kind: "missing", item });
const FIRE = (noEnergy) => ({ kind: "fire", noEnergy });
const HUNGER = (cause) => ({ kind: "hunger", cause });

const rule = (action, condition = ALWAYS) => ({ condition, action });

/**
 * A game whose team is `people` in their order, numbered from 1, each with an archetype, the rules of
 * its camp program (none assigned without them) and what its camp entry has otherwise than full and
 * idle; the chest holds `pieces`.
 */
function game(
  people,
  { pieces = {}, chestPieces = [], fire = 0, leave = {}, report = [] } = {},
) {
  let state = newKnowingGame();
  for (const [index, { archetype = "craftsman" }] of people.entries())
    state = createCharacter(state, `Postać ${index + 1}`, archetype).state;
  const programs = [];
  const campPrograms = {};
  const characters = {};
  for (const [index, { rules, ...entry }] of people.entries()) {
    const id = state.team.characters[index].id;
    if (rules) {
      programs.push({
        id: 20 + index,
        name: `Obóz ${index + 1}`,
        kind: "camp",
        program: programWithRules(rules),
        contentRevision: 1,
      });
      campPrograms[id] = 20 + index;
    }
    characters[id] = {
      satiety: 100,
      natureEnergy: 100,
      seed: 7,
      pieceRandom: 11,
      flintRandom: 13,
      current: null,
      stop: null,
      ...entry,
    };
    delete characters[id].archetype;
  }
  return {
    ...state,
    programs: [...state.programs, ...programs],
    nextProgramId: 40,
    campPrograms,
    team: { ...state.team, chest: { pieces }, chestPieces },
    camp: {
      campfireMinutes: fire,
      leaveAtLeast: leave,
      characters,
      report,
    },
  };
}

/** `minutes` of the camp in one pass, every character of the team passing each. */
function passed(state, minutes, counted = true) {
  let frame = campFrame(state);
  for (let minute = 0; minute < minutes; minute += 1) {
    frame = campMinuteStarts(frame);
    for (const index of state.team.characters.keys())
      frame = campCharacterMinute(frame, index, counted);
  }
  return campFrameState(frame);
}

const campOf = (state, index = 0) =>
  state.camp.characters[state.team.characters[index].id];
const under = (action, minutes, minutesLeft) => ({
  action,
  minutes,
  minutesLeft,
});

// Catches a fall at another rate, one multiplied over a span or one that goes below 0.
test("satiety falls at the camp by 0.6 a minute, not below 0", () => {
  // decision: D-995 "A character at the camp works by a camp program of its own, and its satiety falls there as on a map while it eats from the chest."
  const state = game([{ satiety: 100 }, { satiety: 1 }]);
  assert.equal(campOf(passed(state, 1)).satiety, 99.4);
  assert.equal(campOf(passed(state, 7)).satiety, 95.8);
  assert.equal(campOf(passed(state, 1), 1).satiety, 0.4);
  assert.equal(campOf(passed(state, 2), 1).satiety, 0);
});

// Catches hunger that costs a character at the camp anything but its work.
test("a character starved at the camp for days stays as it was", () => {
  // decision: D-995 "No character dies at the camp."
  const state = game([{ satiety: 0, rules: [rule(ROPE)] }]);
  const after = passed(state, 3000);
  assert.deepEqual(after.team, state.team);
  assert.equal(campOf(after).satiety, 0);
  assert.deepEqual(campOf(after).stop, HUNGER("noRule"));
});

// Catches the threshold read before the fall, energy given below it, past the cap, or to a craftsman.
test("nature energy rises by 0.5 a minute from 60 satiety up, only for an archetype that has it", () => {
  // decision: D-998 "Nature energy comes back at the camp as on a map, from 60 satiety (D-377), and where its lack stops the work, that lack is named as the reason of the stop (D-447, D-1000)."
  const mage = (satiety, natureEnergy) => ({
    archetype: "elementalMage",
    satiety,
    natureEnergy,
  });
  const state = game([
    mage(60.6, 40),
    mage(60.5, 40),
    mage(100, 99.8),
    { satiety: 100, natureEnergy: 40 },
  ]);
  const after = passed(state, 1);
  assert.deepEqual(
    [0, 1, 2, 3].map((index) => campOf(after, index).natureEnergy),
    [40.5, 40, 100, 40],
  );
});

// Catches a campfire burnt after the characters' minute, burnt once for each of them, or below 0.
test("the campfire burns one minute at the start of a minute, and work stops in the minute it goes out", () => {
  const people = [{ rules: [rule(ROPE)] }, { rules: [rule(ROPE)] }];
  const pieces = { fiber: 9 };
  assert.equal(
    passed(game(people, { pieces, fire: 9 }), 3).camp.campfireMinutes,
    6,
  );
  const out = passed(game(people, { pieces, fire: 1 }), 1);
  assert.equal(out.camp.campfireMinutes, 0);
  assert.equal(campOf(out).current, null);
  assert.deepEqual(campOf(out).stop, FIRE(false));
  assert.equal(passed(out, 1).camp.campfireMinutes, 0);
});

// Catches an action a minute too short or too long, and its practice or its thing kept back.
test("an action started in one minute lands its whole length later, and the next starts then", () => {
  const state = game([{ rules: [rule(ROPE)] }], {
    pieces: { fiber: 6 },
    fire: 100,
  });
  assert.deepEqual(campOf(passed(state, 1)).current, under(ROPE, 10, 10));
  const before = passed(state, 10);
  assert.deepEqual(before.team.chest.pieces, { fiber: 6 });
  assert.deepEqual(campOf(before).current, under(ROPE, 10, 1));
  const after = passed(state, 11);
  assert.deepEqual(after.team.chest.pieces, { fiber: 3, rope: 1 });
  assert.deepEqual(campOf(after).current, under(ROPE, 10, 10));
  assert.equal(after.team.characters[0].skills.toolCrafting.practice, 1);
});

// Catches an action broken off by hunger or a dead fire, and a next one started in spite of them.
test("an action under way goes on hungry and with no fire, and no next one starts", () => {
  // decision: D-995 "Neither hunger nor an extinguished campfire breaks off an action under way: the character only starts no next one."
  const state = game([{ satiety: 30.6, rules: [rule(ROPE)] }], {
    pieces: { fiber: 6 },
    fire: 2,
  });
  const during = passed(state, 2);
  assert.equal(campOf(during).satiety, 29.4);
  assert.equal(during.camp.campfireMinutes, 0);
  assert.deepEqual(campOf(during).current, under(ROPE, 10, 9));
  const after = passed(state, 11);
  assert.deepEqual(after.team.chest.pieces, { fiber: 3, rope: 1 });
  assert.equal(campOf(after).current, null);
  assert.deepEqual(campOf(after).stop, HUNGER("noRule"));
});

// Catches a character with no program left hungry, or fed before it is hungry.
test("a character with no camp program eats by itself once it is hungry", () => {
  // decision: D-995 "A character with a camp program eats by the rule of that program, and one with none eats by itself."
  const state = game([{ satiety: 30.6 }, { satiety: 30.6, rules: [] }], {
    pieces: { berry: 2 },
  });
  assert.equal(campOf(passed(state, 1)).current, null);
  assert.deepEqual(campOf(passed(state, 2)).current, under(EAT_BERRY, 5, 5));
  const after = passed(state, 7);
  assert.deepEqual(after.team.chest.pieces, { berry: 1 });
  // 30.6 less 7 falls of 0.6, and the berry's 25.
  assert.equal(campOf(after).satiety, 51.4);
  assert.equal(campOf(after, 1).current, null);
});

// Catches a thing left in the chest seen a minute late by a later character, or early by one before.
test("a character takes in the same minute what one before it on the team's list has just made", () => {
  const maker = { rules: [rule(ROPE)] };
  const user = { rules: [rule(craft("club"))] };
  const shared = { pieces: { fiber: 3, stick: 1, stone: 1 }, fire: 100 };
  const club = under(craft("club"), 15, 15);
  const after = game([maker, user], shared);
  assert.deepEqual(campOf(passed(after, 10), 1).stop, MISSING("rope"));
  assert.deepEqual(campOf(passed(after, 11), 1).current, club);
  assert.equal(campOf(passed(after, 11), 1).stop, null);
  const before = game([user, maker], shared);
  assert.deepEqual(campOf(passed(before, 11)).stop, MISSING("rope"));
  assert.deepEqual(campOf(passed(before, 12)).current, club);
});

// Catches a number the pick compares with left out of what wakes a standing character. In each case
// the last number of minutes is the first in which the character may act.
test("a standing character acts in the very minute a number its program compares with is crossed", () => {
  const mage = { archetype: "elementalMage" };
  for (const [name, person, shared, action, minutes, first] of [
    [
      "satiety: 91.2, 90.6, 90, 89.4",
      {
        satiety: 91.2,
        rules: [rule(EAT_BERRY, { kind: "satietyBelow", value: 90 })],
      },
      { pieces: { berry: 1 } },
      EAT_BERRY,
      5,
      3,
    ],
    [
      "nature energy: 9, 9.5, 10, the price of a lighting",
      { ...mage, natureEnergy: 9, rules: [rule(LIGHT)] },
      { pieces: { stick: 2 } },
      LIGHT,
      5,
      2,
    ],
    [
      "the campfire: 6, 5, 4",
      { rules: [rule(FEED, { kind: "campfireLeftBelow", value: 5 })] },
      { pieces: { stick: 1 }, fire: 6 },
      FEED,
      5,
      2,
    ],
  ]) {
    const state = game([person], shared);
    assert.equal(campOf(passed(state, first - 1)).current, null, name);
    assert.deepEqual(
      campOf(passed(state, first)).current,
      under(action, minutes, minutes),
      name,
    );
  }
});

// Catches the reason of a stop kept after the campfire went out under a standing character.
test("the reason of a stop changes in the minute the campfire goes out", () => {
  const state = game([{ rules: [rule(ROPE)] }], { fire: 3 });
  assert.deepEqual(campOf(passed(state, 2)).stop, MISSING("fiber"));
  assert.deepEqual(campOf(passed(state, 3)).stop, FIRE(false));
});

// Catches a reason of the state taken for fresh, as after a program changed by the player.
test("the first minute of a pass picks anew", () => {
  const state = game([{ stop: HUNGER("noRule"), rules: [rule(EAT_BERRY)] }], {
    pieces: { berry: 1 },
  });
  assert.deepEqual(campOf(passed(state, 1)).current, under(EAT_BERRY, 5, 5));
  assert.equal(campOf(passed(state, 1)).stop, null);
  const idle = game([{ stop: MISSING("fiber"), rules: [] }]);
  assert.equal(campOf(passed(idle, 1)).stop, null);
});

// Catches anything the guard of a standing character, the campfire or the report lets differ between
// an absence made up at once and the open game.
test("one pass of many minutes gives the state of as many passes of one minute", () => {
  const state = game(
    [
      {
        archetype: "elementalMage",
        satiety: 70,
        natureEnergy: 4,
        rules: [
          rule(
            { kind: "eat", item: "driedBerry" },
            { kind: "satietyBelow", value: 62 },
          ),
          rule(LIGHT, { kind: "campfireLeftBelow", value: 1 }),
          rule(FEED, { kind: "campfireLeftBelow", value: 30 }),
        ],
      },
      {
        rules: [
          rule(EAT_BERRY, { kind: "satietyBelow", value: 30 }),
          rule(craft("club")),
          rule(craft("driedBerry"), {
            kind: "itemBelow",
            item: "driedBerry",
            value: 2,
          }),
        ],
      },
      { rules: [rule(craft("rope")), rule(craft("flint"))] },
      { satiety: 45 },
    ],
    {
      pieces: { berry: 21, fiber: 9, stick: 13, stone: 6 },
      leave: { stick: 1 },
      fire: 1,
    },
  );
  let stepped = state;
  for (let minute = 0; minute < 1600; minute += 1) stepped = passed(stepped, 1);
  const once = passed(state, 1600);
  assert.deepEqual(once, stepped);
  // Preconditions: the span holds work, stops of several kinds, and an end of the fire and the food.
  assert.ok(once.team.chest.pieces.club > 0);
  assert.equal(once.camp.campfireMinutes, 0);
  assert.equal(once.camp.report.length, 3);
  const reasons = new Set(
    once.camp.report.flatMap((line) =>
      line.stops.map((entry) => entry.stop.kind),
    ),
  );
  assert.ok(reasons.has("hunger") && reasons.has("fire"));
});

/** The lines of the report after `minutes` counted minutes. */
const reported = (people, shared, minutes) =>
  passed(game(people, shared), minutes).camp.report;

// Catches a thing, a practice or a minute left out, and the minute of an end counted twice.
test("the line of an absence holds its minutes, what was made, the practice and the stops", () => {
  // The rope lands in minute 11, which already stands for the lack of fiber, as the nine after it.
  assert.deepEqual(
    reported([{ rules: [rule(ROPE)] }], { pieces: { fiber: 3 }, fire: 99 }, 20),
    [
      {
        characterId: 1,
        minutes: 20,
        made: { rope: 1 },
        practice: { toolCrafting: 1 },
        stops: [{ stop: MISSING("fiber"), minutes: 10 }],
      },
    ],
  );
  // Two meals of 5 minutes, landing in minutes 6 and 11, make nothing.
  const [line] = reported(
    [{ rules: [rule(EAT_BERRY)] }],
    { pieces: { berry: 9 } },
    11,
  );
  assert.deepEqual(line.practice, { eating: 2 });
  assert.deepEqual(line.made, {});
  assert.deepEqual(line.stops, []);
});

// Catches the open game's minutes reported, and a line for a character with no camp program.
test("only counted minutes of a character with a camp program enter the report", () => {
  const state = game([{ rules: [rule(EAT_BERRY)] }, { satiety: 10 }], {
    pieces: { berry: 9 },
  });
  const open = passed(state, 6, false);
  assert.deepEqual(open.camp.report, []);
  assert.equal(open.team.characters[0].skills.eating.practice, 1);
  const away = passed(state, 6);
  assert.deepEqual(
    away.camp.report.map((line) => line.characterId),
    [1],
  );
  assert.equal(away.team.characters[1].skills.eating.practice, 1);
});

// Catches reasons merged that differ, equal ones listed twice, and a line begun anew at each absence.
test("a later absence adds to the line, equal reasons together and others apart", () => {
  const line = (stops) => ({
    characterId: 1,
    minutes: 40,
    made: { rope: 2 },
    practice: { toolCrafting: 2 },
    stops,
  });
  const other = { ...line([]), characterId: 2 };
  const maker = [{ rules: [rule(ROPE)] }];
  const mage = (natureEnergy) => [
    {
      archetype: "elementalMage",
      satiety: 40,
      natureEnergy,
      rules: [rule(LIGHT)],
    },
  ];
  for (const [people, shared, before, after] of [
    [maker, { fire: 99 }, [[MISSING("fiber"), 3]], [[MISSING("fiber"), 8]]],
    [
      maker,
      { fire: 99 },
      [[MISSING("stick"), 3]],
      [
        [MISSING("stick"), 3],
        [MISSING("fiber"), 5],
      ],
    ],
    [
      maker,
      { fire: 99 },
      [[{ kind: "leave", item: "fiber" }, 3]],
      [
        [{ kind: "leave", item: "fiber" }, 3],
        [MISSING("fiber"), 5],
      ],
    ],
    [
      maker,
      { pieces: { fiber: 3, stone: 60 }, fire: 99 },
      [[{ kind: "full" }, 3]],
      [[{ kind: "full" }, 8]],
    ],
    [
      maker,
      { pieces: { fiber: 3 }, leave: { fiber: 1 }, fire: 99 },
      [[{ kind: "leave", item: "stick" }, 3]],
      [
        [{ kind: "leave", item: "stick" }, 3],
        [{ kind: "leave", item: "fiber" }, 5],
      ],
    ],
    [
      mage(0),
      { pieces: { stick: 2 } },
      [
        [FIRE(false), 3],
        [FIRE(true), 2],
      ],
      [
        [FIRE(false), 3],
        [FIRE(true), 7],
      ],
    ],
    [
      [{ satiety: 9, rules: [rule(EAT_BERRY)] }],
      {},
      [
        [HUNGER("noRule"), 3],
        [HUNGER("noFood"), 2],
      ],
      [
        [HUNGER("noRule"), 3],
        [HUNGER("noFood"), 7],
      ],
    ],
  ]) {
    const entries = (list) =>
      list.map(([stop, minutes]) => ({ stop, minutes }));
    assert.deepEqual(
      reported(
        people,
        { ...shared, report: [other, line(entries(before))] },
        5,
      ),
      [other, { ...line(entries(after)), minutes: 45 }],
    );
  }
});

// Catches the minutes of an action that ended in nothing lost, or counted twice with the stop after it.
test("an action that ended in nothing adds its length to its reason", () => {
  // Both make a rope of the same three fibers; the second finds none in minute 11.
  const maker = { rules: [rule(ROPE)] };
  const [, second] = reported(
    [maker, maker],
    { pieces: { fiber: 3 }, fire: 99 },
    11,
  );
  assert.deepEqual(second, {
    characterId: 2,
    minutes: 11,
    made: {},
    practice: {},
    stops: [{ stop: MISSING("fiber"), minutes: 11 }],
  });
  // With another action started at once, the ten minutes stand alone.
  const [, eater] = reported(
    [maker, { rules: [rule(ROPE), rule(EAT_BERRY)] }],
    { pieces: { fiber: 3, berry: 1 }, fire: 99 },
    14,
  );
  assert.deepEqual(eater.stops, [{ stop: MISSING("fiber"), minutes: 10 }]);
});

// Catches a stop longer than the absence, for an action begun before it, and an entry of no minute.
test("an action begun before the absence adds no more than the minutes not yet counted as a stop", () => {
  const begun = (minutesLeft, ...rules) => [
    { current: under(ROPE, 10, minutesLeft), rules },
  ];
  const stops = (people, shared, minutes) =>
    reported(people, { fire: 99, ...shared }, minutes)[0].stops;
  assert.deepEqual(stops(begun(3, rule(ROPE)), {}, 3), [
    { stop: MISSING("fiber"), minutes: 3 },
  ]);
  assert.deepEqual(
    stops(begun(1, rule(EAT_BERRY)), { pieces: { berry: 1 } }, 1),
    [{ stop: MISSING("fiber"), minutes: 1 }],
  );
  assert.deepEqual(stops(begun(1, rule(craft("bandage"))), {}, 1), [
    { stop: MISSING("moss"), minutes: 1 },
  ]);
});

// Catches idleness told as a stop, and a lighting somebody was ahead of told as one.
test("standing with no reason and an action that ended in nothing with none are no stop", () => {
  const [idle] = reported(
    [{ rules: [rule(ROPE, { kind: "itemBelow", item: "rope", value: 1 })] }],
    { pieces: { rope: 1 }, fire: 99 },
    5,
  );
  assert.equal(idle.minutes, 5);
  assert.deepEqual(idle.stops, []);
  const [late] = reported(
    [
      {
        archetype: "elementalMage",
        current: under(LIGHT, 5, 2),
        rules: [rule(LIGHT)],
      },
    ],
    { pieces: { stick: 2 }, fire: 99 },
    4,
  );
  assert.deepEqual(late.stops, []);
  // A loaded entry may hold a reason beside an action under way, which is work.
  const [working] = reported(
    [
      {
        current: under(ROPE, 10, 9),
        stop: MISSING("fiber"),
        rules: [rule(ROPE)],
      },
    ],
    { fire: 99 },
    3,
  );
  assert.deepEqual(working.stops, []);
});

// Catches a load's action no camp program holds, carried out or throwing.
test("an action under way that no camp program holds ends and the work goes on", () => {
  const state = game(
    [{ current: under({ kind: "kick" }, 5, 1), rules: [rule(EAT_BERRY)] }],
    { pieces: { berry: 1 } },
  );
  const after = passed(state, 1);
  assert.deepEqual(campOf(after).current, under(EAT_BERRY, 5, 5));
  assert.deepEqual(after.camp.report[0].stops, []);
});

// Catches a minute passed for a character on a map, and an entry written for one with no minute.
test("a pass changes only the character whose minute it is", () => {
  const state = game([{ satiety: 50 }, { satiety: 50 }, { satiety: 50 }]);
  const third = state.team.characters[2].id;
  delete state.camp.characters[third];
  const after = campFrameState(campCharacterMinute(campFrame(state), 1, true));
  assert.equal(campOf(after, 0).satiety, 50);
  assert.equal(campOf(after, 1).satiety, 49.4);
  assert.equal(Object.hasOwn(after.camp.characters, third), false);
  // A character with no entry starts full.
  assert.equal(campOf(passed(state, 1), 2).satiety, 99.4);
});

// Catches a write into the state given or into a frame already handed out.
test("no state and no frame given is changed", () => {
  // invariant: simulation-inputs
  const frozen = (value) => {
    if (
      typeof value === "object" &&
      value !== null &&
      !Object.isFrozen(value)
    ) {
      Object.freeze(value);
      Object.values(value).forEach(frozen);
    }
    return value;
  };
  const maker = { rules: [rule(ROPE)] };
  const state = frozen(
    game([maker, maker], { pieces: { fiber: 3 }, fire: 30 }),
  );
  let frame = frozen(campFrame(state));
  for (let minute = 0; minute < 40; minute += 1) {
    frame = frozen(campMinuteStarts(frame));
    for (const index of [0, 1])
      frame = frozen(campCharacterMinute(frame, index, true));
  }
  const after = campFrameState(frame);
  assert.deepEqual(after.team.chest.pieces, { rope: 1 });
  assert.equal(after.camp.campfireMinutes, 0);
});

// Catches a number or a line of the camp that the strict load of the game refuses.
test("the camp after an absence loads from its saved game as it stands", () => {
  const maker = { rules: [rule(ROPE), rule(EAT_BERRY)] };
  const state = game([maker, maker], {
    pieces: { fiber: 6, berry: 3 },
    fire: 60,
  });
  const after = passed(state, 45);
  const document = JSON.parse(
    JSON.stringify(savedGame(withSaveTime(after, 5))),
  );
  const loaded = loadSavedGame(document);
  assert.equal(loaded.ok, true);
  assert.deepEqual(loaded.state.camp, after.camp);
});
