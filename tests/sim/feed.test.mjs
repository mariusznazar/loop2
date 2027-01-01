// „Nakarm — {jedzenie}” (D-1091): one portion to the hungriest of those fed, and what the first minute
// on a map with those fed reveals (D-1093). Each case lays those fed
// on a map of its choice for its own time. A character starts a map run of Las with seed 3 on the tile of column 1
// and row 1; a minute takes 0.6 of satiety, or 0.3 under „Zupa jagodowa”.
import assert from "node:assert/strict";
import { test } from "node:test";
import { actionPrice } from "../../dist/browser/sim/action-price.js";
import { newBackpack } from "../../dist/browser/sim/character.js";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import { checkMap } from "../../dist/browser/sim/data/map-checks.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import * as game from "../../dist/browser/sim/game.js";
import { startLoop, passLoops } from "../../dist/browser/sim/loop.js";
import { checkStoredProgram } from "../../dist/browser/sim/program-check.js";
import { actionRefusal } from "../../dist/browser/sim/program.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { withLaidMap } from "./laid-map.mjs";
import { programFromRules } from "./program-fixture.mjs";
import {
  completedByAll,
  newKnowingGame,
  withEdgeSolved,
} from "./understanding-fixture.mjs";

const T = 1760000000000;
const MIN = 60_000;
const feed = (item) => ({ kind: "feed", item });
const feeding = (item) =>
  programFromRules({ condition: { kind: "always" }, action: feed(item) });
const IDLE = programFromRules();
const HERE = { at: { col: 1, row: 1 }, people: ["oldMan", "girl"] };
const AWAY = { at: { col: 3, row: 3 }, people: ["oldMan", "girl"] };
const LYNXES = { at: HERE.at, people: ["lynx", "lynxKitten"] };
const LYNXES_AWAY = { at: AWAY.at, people: LYNXES.people };

/** A test whose map Las holds those fed where `fed` says. */
const fedTest = (name, body, fed = HERE) =>
  test(name, () => withLaidMap("forest", { fed }, body));

const backpackOf = (items) => ({ ...newBackpack(), ...items });

/** A map run of Las at minute 0, the character carrying `items` under `program`. */
const sent = (program, items = {}) =>
  newMapRun(
    MAPS.forest,
    3,
    program,
    { mapId: "forest", characterId: 1 },
    { backpack: backpackOf(items) },
  ).run;

/** `run` with the satiety and the dish of each of those fed as given. */
const fedWith = (run, ...people) => ({
  ...run,
  fed: people.map(([satiety, dish = null]) => ({ satiety, dish })),
});

function after(run, minutes, program) {
  let current = run;
  const events = [];
  for (let i = 0; i < minutes; i += 1) {
    const stepped = stepMinute(current, MAPS.forest, program);
    current = stepped.run;
    events.push(...stepped.events);
  }
  return { run: current, events };
}

const satieties = (run) => run.fed.map((person) => person.satiety);

/** The five minutes of one feeding of `item` to people of the given satieties and dishes. */
function fedOnce(item, ...people) {
  const program = feeding(item);
  const run = fedWith(sent(program, { [item]: 1 }), ...people);
  assert.deepEqual(run.current.activity.action, feed(item), "precondition");
  return after(run, 5, program);
}

fedTest("the portion leaves the backpack at the end, to the hungriest", () => {
  // decision: D-1091 "It lasts 5 game minutes and uses the portion up at its end"
  // decision: D-455 "„Nakarm” takes its portion from the backpack and none from the gear."
  const program = feeding("berry");
  const run = fedWith(sent(program, { berry: 1 }), [90], [40]);
  const before = after(run, 4, program).run;
  assert.equal(before.character.backpack.berry, 1);
  assert.deepEqual(satieties(before), [87.6, 37.6]);
  const done = after(before, 1, program).run;
  assert.equal(done.character.backpack.berry, 0);
  assert.deepEqual(satieties(done), [87, 62]);
});

fedTest("the choice is made at the end and not at the start", () => {
  // decision: D-1091 "„Nakarm — {jedzenie}” gives one portion of a thing that those fed on the map (D-1090) eat, a dish or raw meat included where they eat it, from the backpack to the one of them whose satiety is the lowest when the action ends, and at equal satiety to the first in the order of the map's data."
  const soup = { item: "berrySoup", minutesLeft: 100 };
  const { run } = fedOnce("berry", [40, soup], [41]);
  assert.deepEqual(satieties(run), [38.5, 63]);
});

fedTest("at equal satiety the first of the data takes the portion", () => {
  // decision: D-1091 "„Nakarm — {jedzenie}” gives one portion of a thing that those fed on the map (D-1090) eat, a dish or raw meat included where they eat it, from the backpack to the one of them whose satiety is the lowest when the action ends, and at equal satiety to the first in the order of the map's data."
  const { run } = fedOnce("berry", [60], [60]);
  assert.deepEqual(satieties(run), [82, 57]);
});

fedTest("a portion raises satiety to 100 and no higher", () => {
  // decision: D-1091 "The portion gives the satiety that the data of those fed give the thing, up to 100, with nothing added by the branches of the character."
  const { run } = fedOnce("berry", [99], [100]);
  assert.deepEqual(satieties(run), [100, 97]);
});

fedTest("food that is no dish leaves the dish of the one fed", () => {
  const soup = { item: "berrySoup", minutesLeft: 100 };
  const { run } = fedOnce("berry", [40, soup], [90]);
  assert.deepEqual(run.fed[0].dish, { item: "berrySoup", minutesLeft: 95 });
});

fedTest("a soup slows the hunger of the one fed alone", () => {
  // decision: D-1091 "A dish works on one of those fed as on a character (D-1023): the last one given takes the place of the one before, and the soup slows the fall of satiety."
  const { run } = fedOnce("berrySoup", [40], [90]);
  assert.deepEqual(satieties(run), [87, 87]);
  assert.deepEqual(run.fed[0].dish, { item: "berrySoup", minutesLeft: 180 });
  assert.equal(run.fed[1].dish, null);
  const later = after(run, 1, IDLE).run;
  assert.deepEqual(satieties(later), [86.7, 86.4]);
});

for (const [item, satiety, minutesLeft] of [
  ["mossBrew", 48.5, 240],
  ["mushroomsWithBerries", 83.5, 180],
]) {
  fedTest(`${item} gives satiety alone and takes the place of a soup`, () => {
    // decision: D-1091 "A dish that acts on nothing they have, „Gorący wywar z mchu” or „Grzyby z jagodami”, gives them satiety alone and takes that place all the same."
    const soup = { item: "berrySoup", minutesLeft: 100 };
    const { run } = fedOnce(item, [40, soup], [90]);
    assert.deepEqual(satieties(run), [satiety, 87]);
    assert.deepEqual(run.fed[0].dish, { item, minutesLeft });
    assert.deepEqual(satieties(after(run, 1, IDLE).run), [satiety - 0.6, 86.4]);
  });
}

fedTest("the count is read after the portion is given", () => {
  const { run, events } = fedOnce("berry", [32.5], [90]);
  assert.deepEqual(satieties(run), [54.5, 87]);
  assert.equal(run.fedStreak, 5);
  assert.deepEqual(
    events.filter((event) => event.kind === "fedHungry"),
    [],
  );
});

for (const meat of ["meat", "driedMeat"]) {
  fedTest(
    `the lynxes get 50 satiety of a portion of ${meat}`,
    () => {
      // decision: D-1091 "The data of those fed say what they eat and how much satiety a portion of each thing gives them: the wanderers eat everything a character eats, with the satiety it gives a character, and the lynxes eat raw meat and dried meat alone, 50 satiety each, and no dish, „gulasz” included."
      const { run } = fedOnce(meat, [90], [40]);
      assert.deepEqual(satieties(run), [87, 87]);
      assert.equal(run.character.backpack[meat], 0);
      assert.deepEqual(
        run.fed.map((person) => person.dish),
        [null, null],
      );
    },
    LYNXES,
  );
}

fedTest("the wanderers eat dried meat as a character does", () => {
  const { run } = fedOnce("driedMeat", [40], [90]);
  assert.deepEqual(satieties(run), [87, 87]);
});

fedTest(
  "at equal satiety the lynx, the first of the data, takes the meat",
  () => {
    const { run } = fedOnce("meat", [40], [40]);
    assert.deepEqual(satieties(run), [87, 37]);
  },
  LYNXES,
);

for (const item of ["berry", "berrySoup", "mushroomsWithBerries", "stew"]) {
  fedTest(
    `the lynxes do not eat ${item}, with a portion of it or without`,
    () => {
      // decision: D-380 "At „Nakarm” „nie ma tu podopiecznych” stands before „tego tu nie jedzą”, and both stand before the lack of the portion."
      for (const items of [{}, { [item]: 1 }])
        assert.equal(
          actionRefusal(sent(IDLE, items), feed(item)),
          "tego tu nie jedzą",
        );
    },
    LYNXES,
  );
}

fedTest("the wanderers do not eat raw meat", () => {
  // decision: D-1091 "„Nakarm” does not start with a thing that those on the map do not eat."
  for (const items of [{}, { meat: 1 }])
    assert.equal(
      actionRefusal(sent(IDLE, items), feed("meat")),
      "tego tu nie jedzą",
    );
});

fedTest(
  "away from the lynxes their absence is named before what they eat",
  () => {
    // decision: D-380 "At „Nakarm” „nie ma tu podopiecznych” stands before „tego tu nie jedzą”, and both stand before the lack of the portion."
    for (const items of [{}, { berry: 1 }])
      assert.equal(
        actionRefusal(sent(IDLE, items), feed("berry")),
        "nie ma tu podopiecznych",
      );
  },
  LYNXES_AWAY,
);

test("a map that names those of two groups is refused", () => {
  const map = { ...MAPS.forest, fed: HERE };
  assert.doesNotThrow(() => checkMap("probe", map));
  assert.throws(
    () =>
      checkMap("probe", {
        ...map,
        fed: { at: HERE.at, people: ["lynx", "girl"] },
      }),
    /probe.*two groups/,
  );
});

test("„nie ma tu podopiecznych” is named before the missing portion", () => {
  // decision: D-380 "At „Nakarm” „nie ma tu podopiecznych” stands before „tego tu nie jedzą”, and both stand before the lack of the portion."
  const reasons = (items) => actionRefusal(sent(IDLE, items), feed("berry"));
  assert.equal(reasons({}), "nie ma tu podopiecznych");
  assert.equal(reasons({ berry: 1 }), "nie ma tu podopiecznych");
  withLaidMap("forest", { fed: AWAY }, () => {
    assert.equal(reasons({}), "nie ma tu podopiecznych");
    assert.equal(reasons({ berry: 1 }), "nie ma tu podopiecznych");
  });
  withLaidMap("forest", { fed: HERE }, () => {
    assert.equal(reasons({}), "brakuje 1 × jagoda");
    assert.equal(reasons({ berry: 1 }), null);
  });
});

test("an attack breaks the feeding and nothing is lost", () => {
  // decision: D-1091 "It lasts 5 game minutes and uses the portion up at its end, so an attack that breaks it off costs no portion."
  const map = MAPS.forestDeep;
  const ids = { mapId: "forestDeep", characterId: 1 };
  const minute = map.attackers[0].cooldownMinutes;
  const program = feeding("berry");
  const options = { backpack: backpackOf({ berry: 1 }) };
  const probe = newMapRun(map, 3, IDLE, ids, options).run;
  const { col, row } = probe.tiles.find(
    ({ at }) => at.q === probe.character.at.q && at.r === probe.character.at.r,
  );
  const fed = { at: { col, row }, people: ["oldMan", "girl"] };
  withLaidMap("forestDeep", { fed }, () => {
    const run = {
      ...fedWith(
        newMapRun(MAPS.forestDeep, 3, program, ids, options).run,
        [40],
        [90],
      ),
      minute,
      // This generator state draws below every chance of attack.
      attackRandom: 35,
      current: {
        activity: { kind: "rule", ruleId: 1, action: feed("berry") },
        startMinute: minute - 2,
        endMinute: minute + 3,
        stepTo: null,
      },
    };
    const attacked = stepMinute(run, MAPS.forestDeep, program).run;
    assert.ok(attacked.activeCombat, "precondition: an attack");
    assert.equal(attacked.character.backpack.berry, 1);
    assert.deepEqual(satieties(attacked), [39.4, 89.4]);
  });
});

fedTest("a mage feeds", () => {
  let state = game.createCharacter(
    game.setProgram(withEdgeSolved(newKnowingGame()), feeding("berry")).state,
    "Ala",
    "elementalMage",
  ).state;
  state = game.send(state, { mapId: "forest", characterId: 1 }, T).state;
  state = {
    ...state,
    run: {
      ...fedWith(state.run, [40], [90]),
      character: {
        ...state.run.character,
        backpack: backpackOf({ berry: 1 }),
      },
    },
  };
  // The first minute ends the wait of the send, and the five after it are the feeding.
  state = game.advanceMinutes(state, 6).state;
  assert.equal(state.run.character.backpack.berry, 0);
  assert.deepEqual(satieties(state.run), [61.4, 86.4]);
});

fedTest("a game saved in the middle of a feeding loads with it", () => {
  let state = game.createCharacter(
    game.setProgram(withEdgeSolved(newKnowingGame()), feeding("berry")).state,
    "Ala",
  ).state;
  state = game.send(state, { mapId: "forest", characterId: 1 }, T).state;
  state = {
    ...state,
    run: {
      ...state.run,
      character: {
        ...state.run.character,
        backpack: backpackOf({ berry: 1 }),
      },
    },
  };
  state = game.withSaveTime(game.advanceMinutes(state, 3).state, T);
  assert.deepEqual(
    state.run.current.activity.action,
    feed("berry"),
    "precondition",
  );
  const loaded = loadSavedGame(JSON.parse(JSON.stringify(savedGame(state))));
  assert.equal(loaded.ok, true);
  assert.deepEqual(loaded.state.run.current.activity.action, feed("berry"));
});

for (const archetype of Object.keys(ARCHETYPES)) {
  fedTest(
    `the first minute reveals the walk, the feeding and the condition to a ${archetype}`,
    () => {
      // decision: D-1093 "The first game minute passed on a map with those fed (D-1090) brings „Idź — podopieczni”, „Nakarm” and the condition „Sytość podopiecznych”, whichever character passes it and before it reaches them."
      const fresh = game.newGame();
      let state = game.createCharacter(
        {
          ...fresh,
          solvedMaps: ["forestEdge"],
          understanding: {
            ...fresh.understanding,
            archetypes: Object.keys(ARCHETYPES),
          },
        },
        "Ala",
        archetype,
      ).state;
      state = game.send(state, { mapId: "forest", characterId: 1 }, T).state;
      const known = ({ actions, conditions }) => [
        actions.includes("walkToWanderers"),
        actions.includes("feed"),
        conditions.includes("fedSatietyBelow"),
      ];
      assert.deepEqual(known(state.understanding), [false, false, false]);
      state = game.advanceMinutes(state, 1).state;
      assert.deepEqual(known(state.understanding), [true, true, true]);
    },
    AWAY,
  );
}

// The loop runs on Skraj lasu, so those fed lie there and not on Las.
test("a loop on a map with those fed reveals nothing", () =>
  withLaidMap("forestEdge", { fed: AWAY }, () => {
    // decision: D-249 "A map run of an earning loop discovers nothing"
    const fresh = completedByAll({
      ...game.createCharacter(game.newGame(), "Ala").state,
      solvedMaps: ["forestEdge"],
    });
    const looping = game.withSaveTime(
      startLoop(fresh, { mapId: "forestEdge", characterId: 1 }, T).state,
      T,
    );
    const passed = passLoops(looping, T, T + 2 * MIN).state;
    assert.ok(passed.loops[1].run.fed, "precondition: those fed are there");
    assert.equal(passed.loops[1].run.minute > 0, true, "precondition");
    assert.deepEqual(passed.understanding, fresh.understanding);
  }));

test("the price of „Nakarm” is one piece of its food", () => {
  // decision: D-363 "Such is „Nakarm” too, as „Nakarm — Jagoda (1 jagoda)”."
  assert.deepEqual(actionPrice("feed", {}, "berry"), {
    pieces: [{ item: "berry", count: 1 }],
    natureEnergy: 0,
  });
});

test("no camp program holds „Nakarm”", () => {
  assert.throws(() => checkStoredProgram(feeding("berry"), "camp"));
  assert.doesNotThrow(() => checkStoredProgram(feeding("berry")));
});
