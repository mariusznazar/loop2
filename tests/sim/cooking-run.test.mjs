// A cooking that ends on a map (D-1023, D-1024, D-1025, D-1026): it takes its pieces from the backpack
// and puts the portions there; the campfire burns at the start, or one try on the embers of a campfire
// that does not burn; an attack breaks it with no piece lost; a rank of „Dodatkowa porcja” draws one
// more portion from the cooking generator, and a portion with no room is lost. Every number below is
// written out by hand, except the draws, which come from the generator itself and decide only which
// of two expectations holds.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  campfiresStarted,
  cookingRefusal,
} from "../../dist/browser/sim/cooking.js";
import {
  advanceMinutes,
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { offsetToAxial } from "../../dist/browser/sim/hex.js";
import { nextRandom } from "../../dist/browser/sim/random.js";
import {
  newMapRun,
  pickActivity,
  stepMinute,
} from "../../dist/browser/sim/run.js";
import { worldMinute } from "../../dist/browser/sim/world.js";
import { programFromRules } from "./program-fixture.mjs";
import { newKnowingGame } from "./understanding-fixture.mjs";

const forest = MAPS.forest;
const entrance = offsetToAxial(forest.entrance.col, forest.entrance.row);
const ids = { mapId: "forest", characterId: 1 };
const IDLE = programFromRules();
const cookDish = (item) => ({ kind: "cookDish", item });
const cookPot = (item) => ({ kind: "cookPot", item });

/** The campfire on the entrance, given with the fields it does not state set to a fire never lit. */
function campfire(fields) {
  return {
    at: entrance,
    minutesLeft: 0,
    emberMinutesLeft: 0,
    embersUsed: false,
    ...fields,
  };
}

/**
 * The map run of the forest with its character on the entrance, its backpack holding `pieces` and
 * nothing else, the campfire `fire` on the entrance and the bought ranks `skills`. `capacity` lowers
 * the character's carrying capacity, the height of its backpack, where a test needs a full one.
 */
function cookRun({
  fire = null,
  pieces = {},
  skills = {},
  capacity,
  seed = 1,
}) {
  const { run } = newMapRun(forest, seed, IDLE, ids, {
    skills,
    hasNatureEnergy: false,
  });
  const empty = Object.fromEntries(
    Object.keys(run.character.backpack).map((id) => [id, 0]),
  );
  return {
    ...run,
    campfires: fire === null ? [] : [campfire(fire)],
    character: {
      ...run.character,
      traits:
        capacity === undefined
          ? run.character.traits
          : { ...run.character.traits, carryingCapacity: capacity },
      backpack: { ...empty, ...pieces },
    },
  };
}

/** The rule of the program: the action always chosen when it can start. */
const rule = (action) =>
  programFromRules({ condition: { kind: "always" }, action });

/** `run` after it picks `action` and carries it to its end, stepping one minute at a time. */
function carriedOut(run, action) {
  let current = pickActivity(run, rule(action)).run;
  assert.deepEqual(current.current.activity.action, action, "precondition");
  const { endMinute } = current.current;
  while (current.minute < endMinute)
    current = stepMinute(current, forest, IDLE).run;
  return current;
}

/** `run` after it picks `action` and starts it, with its activity still under way. */
function started(run, action) {
  const picked = pickActivity(run, rule(action)).run;
  assert.deepEqual(picked.current.activity.action, action, "precondition");
  return picked;
}

test("„Ugotuj” takes three berries and gives one berry soup after fifteen minutes, and grows Gotowanie by one", () => {
  // decision: D-1026 "The ingredients leave when the cooking ends, the chance of „Dodatkowa porcja” is drawn once for a cooking, of a pot too, from a random generator of its own (D-22), and a portion with no room is lost."
  const run = cookRun({
    fire: { minutesLeft: 60 },
    pieces: { berry: 3 },
  });
  const done = carriedOut(run, cookDish("berrySoup"));
  assert.equal(done.minute, 15);
  assert.equal(done.character.backpack.berry, 0);
  assert.equal(done.character.backpack.berrySoup, 1);
  assert.equal(done.practice.cooking, 1);
});

test("„Ugotuj w garnku” takes nine moss and gives three moss brews after twenty-five minutes", () => {
  // decision: D-1026 "The ingredients leave when the cooking ends, the chance of „Dodatkowa porcja” is drawn once for a cooking, of a pot too, from a random generator of its own (D-22), and a portion with no room is lost."
  const run = cookRun({
    fire: { minutesLeft: 60 },
    pieces: { moss: 9 },
    skills: { cooking: { practice: 0, ranks: { bigPot: 1 } } },
  });
  const done = carriedOut(run, cookPot("mossBrew"));
  assert.equal(done.minute, 25);
  assert.equal(done.character.backpack.moss, 0);
  assert.equal(done.character.backpack.mossBrew, 3);
  assert.equal(done.practice.cooking, 1);
});

test("with no rank of „Dodatkowa porcja” a cooking draws nothing from its generator", () => {
  const run = cookRun({
    fire: { minutesLeft: 60 },
    pieces: { berry: 3 },
  });
  const done = carriedOut(run, cookDish("berrySoup"));
  assert.equal(done.character.backpack.berrySoup, 1);
  assert.equal(done.cookingRandom, run.cookingRandom);
});

test("a rank of „Dodatkowa porcja” gives a second portion exactly when its draw falls under 15 percent", () => {
  // decision: D-1026 "The ingredients leave when the cooking ends, the chance of „Dodatkowa porcja” is drawn once for a cooking, of a pot too, from a random generator of its own (D-22), and a portion with no room is lost."
  const outcomes = new Set();
  for (let seed = 1; seed <= 30; seed += 1) {
    const run = cookRun({
      fire: { minutesLeft: 60 },
      pieces: { berry: 3 },
      skills: { cooking: { practice: 0, ranks: { extraPortion: 1 } } },
      seed,
    });
    const draw = nextRandom(run.cookingRandom);
    const done = carriedOut(run, cookDish("berrySoup"));
    const expected = draw.value < 0.15 ? 2 : 1;
    assert.equal(done.character.backpack.berrySoup, expected, `seed ${seed}`);
    assert.equal(done.cookingRandom, draw.state, `seed ${seed}`);
    outcomes.add(expected);
  }
  assert.deepEqual([...outcomes].sort(), [1, 2], "both outcomes were seen");
});

test("a pot with a rank of „Dodatkowa porcja” gives three portions, or four when its draw falls under 15 percent", () => {
  // decision: D-1026 "The ingredients leave when the cooking ends, the chance of „Dodatkowa porcja” is drawn once for a cooking, of a pot too, from a random generator of its own (D-22), and a portion with no room is lost."
  const outcomes = new Set();
  for (let seed = 1; seed <= 30; seed += 1) {
    const run = cookRun({
      fire: { minutesLeft: 60 },
      pieces: { berry: 9 },
      skills: {
        cooking: { practice: 0, ranks: { bigPot: 1, extraPortion: 1 } },
      },
      seed,
    });
    const draw = nextRandom(run.cookingRandom);
    const done = carriedOut(run, cookPot("berrySoup"));
    const expected = draw.value < 0.15 ? 4 : 3;
    assert.equal(done.character.backpack.berrySoup, expected, `seed ${seed}`);
    outcomes.add(expected);
  }
  assert.deepEqual([...outcomes].sort(), [3, 4], "both outcomes were seen");
});

test("a second portion with no room in the backpack is lost", () => {
  // decision: D-1026 "The ingredients leave when the cooking ends, the chance of „Dodatkowa porcja” is drawn once for a cooking, of a pot too, from a random generator of its own (D-22), and a portion with no room is lost."
  // Backpack of height 3 holding three berries and two sticks: full at the start. The cooking takes
  // the three berries, leaving room for one portion, so the bare portion fits and an extra one does not.
  for (let seed = 1; seed <= 30; seed += 1) {
    const run = cookRun({
      fire: { minutesLeft: 60 },
      pieces: { berry: 3, stick: 2 },
      skills: { cooking: { practice: 0, ranks: { extraPortion: 1 } } },
      capacity: 3,
      seed,
    });
    const done = carriedOut(run, cookDish("berrySoup"));
    assert.equal(done.character.backpack.berrySoup, 1, `seed ${seed}`);
  }
});

/**
 * A cooking of the soup on the Las deep map, started at minute 180 at the campfire `fire` on the
 * character's tile with `berry` berries, and broken off by the wolf that attacks in the next minute.
 * `before` is the run as the cooking started, `broken` the run after the attack.
 */
function attacked({ fire, berry, skills = {} }) {
  const game = setProgram(
    createCharacter({ ...newKnowingGame(), solvedMaps: ["forest"] }, "Ala")
      .state,
    programFromRules({
      condition: { kind: "always" },
      action: { kind: "kick" },
    }),
  ).state;
  const sent = send(game, { mapId: "forestDeep", characterId: 1 }, 1000).state;
  const before = started(
    {
      ...sent.run,
      minute: 180,
      // The seed of the generator of attacks that draws an attack in minute 181.
      attackRandom: 35,
      campfires: [campfire({ at: { ...sent.run.character.at }, ...fire })],
      character: {
        ...sent.run.character,
        skills: { ...sent.run.character.skills, ...skills },
        backpack: { ...sent.run.character.backpack, berry },
      },
    },
    cookDish("berrySoup"),
  );
  const { state, events } = advanceMinutes({ ...sent, run: before }, 1);
  assert.equal(events[0].kind, "attacked", "precondition");
  return { before, broken: state.run };
}

test("a cooking an attack breaks loses no piece, and the next one takes the whole fifteen minutes again", () => {
  // decision: D-1024 "A campfire that goes out meanwhile does not break the cooking off, and an attack breaks it off with no ingredient lost, the next one taking its whole time again."
  const { before, broken } = attacked({
    fire: { minutesLeft: 60 },
    berry: 3,
  });
  assert.equal(broken.current, null);
  assert.equal(broken.character.backpack.berry, 3);
  assert.equal(broken.character.backpack.berrySoup, 0);
  assert.equal(broken.practice.cooking ?? 0, 0);
  assert.equal(broken.cookingRandom, before.cookingRandom);
  const again = pickActivity(broken, rule(cookDish("berrySoup"))).run;
  assert.equal(again.current.endMinute - again.current.startMinute, 15);
});

test("a fire that goes out during a cooking does not stop it", () => {
  // decision: D-1024 "A campfire that goes out meanwhile does not break the cooking off, and an attack breaks it off with no ingredient lost, the next one taking its whole time again."
  const run = cookRun({
    fire: { minutesLeft: 5 },
    pieces: { berry: 3 },
  });
  const done = carriedOut(run, cookDish("berrySoup"));
  assert.equal(done.minute, 15);
  assert.equal(done.character.backpack.berrySoup, 1);
  assert.equal(done.character.backpack.berry, 0);
});

test("no burning fire and no embers refuse a cooking with „tu nie płonie ognisko”", () => {
  const run = cookRun({ fire: { minutesLeft: 0 }, pieces: { berry: 3 } });
  assert.equal(
    cookingRefusal(run, cookDish("berrySoup")),
    "tu nie płonie ognisko",
  );
});

test("with „Gotowanie na żarze”, the embers of a campfire that does not burn start one cooking, then are used", () => {
  const skills = { cooking: { practice: 0, ranks: { embersCooking: 1 } } };
  const run = cookRun({
    fire: { minutesLeft: 0, emberMinutesLeft: 60 },
    pieces: { berry: 6 },
    skills,
  });
  assert.equal(cookingRefusal(run, cookDish("berrySoup")), null);
  const begun = started(run, cookDish("berrySoup"));
  assert.equal(begun.campfires[0].embersUsed, true);
  assert.equal(
    cookingRefusal(begun, cookDish("berrySoup")),
    "tu nie płonie ognisko",
  );
});

test("a cooking an attack breaks on embers has used them, so the next one has none", () => {
  // decision: D-1024 "The start uses the try up, also that of a cooking an attack then breaks off"
  const { broken } = attacked({
    fire: { minutesLeft: 0, emberMinutesLeft: 60 },
    berry: 6,
    skills: { cooking: { practice: 0, ranks: { embersCooking: 1 } } },
  });
  assert.equal(broken.current, null);
  assert.equal(broken.character.backpack.berry, 6);
  assert.equal(
    cookingRefusal(broken, cookDish("berrySoup")),
    "tu nie płonie ognisko",
  );
});

test("without „Gotowanie na żarze” the embers of a campfire that went out refuse a cooking", () => {
  const run = cookRun({
    fire: { minutesLeft: 0, emberMinutesLeft: 60 },
    pieces: { berry: 3 },
  });
  assert.equal(
    cookingRefusal(run, cookDish("berrySoup")),
    "tu nie płonie ognisko",
  );
});

test("a cooking at a burning fire leaves the embers of the campfire unused", () => {
  const skills = { cooking: { practice: 0, ranks: { embersCooking: 1 } } };
  const run = cookRun({
    fire: { minutesLeft: 30, emberMinutesLeft: 0 },
    pieces: { berry: 3 },
    skills,
  });
  const begun = started(run, cookDish("berrySoup"));
  assert.equal(begun.campfires[0].embersUsed, false);
});

test("with „Gotowanie na żarze” and the big pot, a pot started on the embers uses them", () => {
  // decision: D-1024 "The start uses the try up, also that of a cooking an attack then breaks off"
  const run = cookRun({
    fire: { minutesLeft: 0, emberMinutesLeft: 60 },
    pieces: { berry: 9 },
    skills: {
      cooking: { practice: 0, ranks: { embersCooking: 1, bigPot: 1 } },
    },
  });
  const begun = started(run, cookPot("berrySoup"));
  assert.equal(begun.campfires[0].embersUsed, true);
  assert.equal(begun.campfires[0].emberMinutesLeft, 0);
});

test("eating while the embers of a campfire glow leaves the try on them", () => {
  // decision: D-1024 "The one exception is a try on the embers: a character with „Gotowanie na żarze” (D-1026) may start one cooking within 60 game minutes after the campfire went out."
  const run = cookRun({
    fire: { minutesLeft: 0, emberMinutesLeft: 60 },
    pieces: { berry: 1 },
    skills: { cooking: { practice: 0, ranks: { embersCooking: 1 } } },
  });
  const eat = { kind: "eat", item: "berry" };
  const begun = started(run, eat);
  assert.equal(begun.campfires[0].embersUsed, false);
  assert.equal(begun.campfires[0].emberMinutesLeft, 60);
  // A start asks only a cooking for the embers today, so the function's own answer is asked too.
  assert.deepEqual(campfiresStarted(run, eat), run.campfires);
});

test("two sticks lit and no fuel: after the sixty minutes no cooking starts, and with „Gotowanie na żarze” exactly one does", () => {
  const pieces = { berry: 6 };
  const plain = cookRun({ fire: { minutesLeft: 0 }, pieces });
  const withBranch = cookRun({
    fire: { minutesLeft: 0, emberMinutesLeft: 60 },
    pieces,
    skills: { cooking: { practice: 0, ranks: { embersCooking: 1 } } },
  });
  // The fire burns its sixty minutes out; only the branch keeps embers for a try.
  const world = (run, minutes) => {
    let state = {
      campfires: run.campfires.map((fire) => ({ ...fire })),
      burningItems: [],
      furnace: null,
      tiles: [],
    };
    for (let minute = 1; minute <= minutes; minute += 1)
      state = worldMinute(state, forest, minute);
    return { ...run, campfires: state.campfires };
  };
  const lit = (run) => ({
    ...run,
    campfires: [{ ...run.campfires[0], minutesLeft: 60 }],
  });
  const plainOut = world(lit(plain), 60);
  assert.equal(
    cookingRefusal(plainOut, cookDish("berrySoup")),
    "tu nie płonie ognisko",
  );
  const branchOut = world(lit(withBranch), 60);
  assert.equal(cookingRefusal(branchOut, cookDish("berrySoup")), null);
  const begun = started(branchOut, cookDish("berrySoup"));
  assert.equal(
    cookingRefusal(begun, cookDish("berrySoup")),
    "tu nie płonie ognisko",
  );
  // The embers last sixty minutes from the going out, so at a hundred and twenty minutes they are gone.
  const later = world(lit(withBranch), 120);
  assert.equal(
    cookingRefusal(later, cookDish("berrySoup")),
    "tu nie płonie ognisko",
  );
});
