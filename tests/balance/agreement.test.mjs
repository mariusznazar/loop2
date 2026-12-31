import assert from "node:assert/strict";
import { test } from "node:test";
import {
  advanceMinutes,
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { stepMinute } from "../../dist/browser/sim/run.js";
import { mapRunEnded } from "../../dist/browser/sim/run-end.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import {
  buildSkills,
  makeState,
  prerequisitesOf,
  runOnce,
  startOf,
} from "../../balance/engine.mjs";
import { checkProgram } from "../../dist/browser/sim/program-check.js";
import {
  all,
  always,
  craftFire,
  dodge,
  eat,
  explore,
  feedFire,
  fireLeftBelow,
  forestBandages,
  forestBest,
  forestDeepBest,
  forestDeepDecent,
  forestDeepSparkBest,
  forestLoopWithStock,
  forestSettledPatrol,
  forestSettledWrap,
  gather,
  healthBelow,
  itemAtLeast,
  itemBelow,
  kick,
  lightFire,
  program,
  ravineClub,
  satietyBelow,
  slopeToporekKeeper,
  strikeWith,
  temperatureBelow,
  walkTo,
  walkToFire,
  wander,
} from "../sim/reference-programs.mjs";
import { newKnowingGame } from "../sim/understanding-fixture.mjs";

// The instrument runs a map run through the functions the game steps one with, so a seed sent
// through the game and run through the instrument must give the same map run: the same end minute,
// outcome, cause and practice, and the same backpack and loot, which come from the equipment the
// take list draws from the chest, and the pieces of the kinds kept piece by piece, which the character
// takes, makes and strikes with, with their numbers and wear. Each case sends 40 real moments, 104729 ms apart from
// FIRST_REAL_MS, through the game's `send` and `advanceMinutes` with an Understanding that holds
// everything, and runs the seed each send took through the instrument.

const FIRST_REAL_MS = 1760000000000;
const MOMENT_STEP_MS = 104729;
const SEEDS_PER_CASE = 40;
/** The map runs of a case in which a club has to be made by the character, which a seed in fifteen does. */
const SEEDS_PER_CLUB_CASE = 150;
/** A map run still open after this many game minutes counts as stopped at the cap. */
const CAP_MINUTES = 4000;

/**
 * The game as a player holds it before a send: the character "Ala" with the program, the chest
 * and the solved maps given, the entries of `skills` laid over the skills of a new character, the
 * entries of `gear` laid over its empty gear and the entries of `wear` over its counts of blows. The
 * chest holds the pieces `chestPieces` gives of the kinds kept piece by piece it counts.
 */
function readyGame({
  program,
  chest,
  chestPieces = [],
  solvedMaps,
  skills = {},
  gear = {},
  wear = {},
  archetype,
}) {
  let state = newKnowingGame();
  state = setProgram({ ...state, solvedMaps }, program).state;
  state = createCharacter(state, "Ala", archetype).state;
  const [character] = state.team.characters;
  return {
    ...state,
    team: {
      ...state.team,
      characters: [
        {
          ...character,
          skills: { ...character.skills, ...skills },
          gear: { ...character.gear, ...gear },
          wear: { ...character.wear, ...wear },
        },
      ],
      chest: { pieces: { ...chest } },
      chestPieces,
    },
  };
}

/** What the game made of the map run sent at the real moment: how it ended and what it held. */
function throughTheGame(ready, mapId, momentMs) {
  const sent = send(ready, { mapId, characterId: 1 }, momentMs).state;
  const { run } = advanceMinutes(sent, CAP_MINUTES).state;
  return {
    seed: sent.run.seed,
    enteredWith: sent.run.enteredWith,
    ended: {
      outcome: run.completion ? "solved" : run.death ? "death" : "cap",
      minute: run.minute,
      cause: run.death?.cause ?? null,
      practice: run.practice,
      backpack: run.character.backpack,
      backpackPieces: run.character.backpackPieces,
      gear: run.character.gear,
      gearPieces: run.character.gearPieces,
      loot: Object.fromEntries(
        (run.deposited ?? []).map(({ item, count }) => [item, count]),
      ),
    },
  };
}

/** The same fields from the instrument's result. */
function endOf(result) {
  const {
    outcome,
    minute,
    cause,
    practice,
    backpack,
    backpackPieces,
    gear,
    gearPieces,
    loot,
  } = result;
  return {
    outcome,
    minute,
    cause,
    practice,
    backpack,
    backpackPieces,
    gear,
    gearPieces,
    loot,
  };
}

/**
 * Sends the case's seeds through both ways and checks each pair of map runs for equality; gives
 * the set of the minutes the map runs ended in, and, under `ended`, what each game map run ended with.
 * `skills` is the skills as the game holds them, `skillSpec` the same as the instrument is told them.
 */
function agrees({
  mapId,
  program,
  chest,
  chestPieces,
  solvedMaps,
  skills,
  skillSpec,
  gear,
  archetype,
  seedsPerCase = SEEDS_PER_CASE,
}) {
  const ready = readyGame({
    program,
    chest,
    chestPieces,
    solvedMaps,
    skills,
    gear,
    archetype,
  });
  const minutes = new Set();
  const ended = [];
  for (let index = 0; index < seedsPerCase; index += 1) {
    const game = throughTheGame(
      ready,
      mapId,
      FIRST_REAL_MS + index * MOMENT_STEP_MS,
    );
    const instrument = runOnce({
      mapId,
      program,
      seed: game.seed,
      chest,
      chestPieces,
      archetype,
      capMinutes: CAP_MINUTES,
      ...(skillSpec && { skills: buildSkills(skillSpec) }),
      ...(gear && { gear }),
    });
    assert.deepEqual(endOf(instrument), game.ended, `seed ${game.seed}`);
    minutes.add(game.ended.minute);
    ended.push(game.ended);
  }
  return Object.assign(minutes, { ended });
}

test("precondition: a program that takes eight sticks starts the map run with them, an empty chest leaves the backpack empty", () => {
  const withSticks = readyGame({
    program: forestLoopWithStock,
    chest: { stick: 8 },
    solvedMaps: ["forestEdge"],
  });
  const sent = send(withSticks, { mapId: "forest", characterId: 1 }, 1).state;
  assert.deepEqual(sent.run.enteredWith, [{ item: "stick", count: 8 }]);
  const emptyChest = readyGame({
    program: forestLoopWithStock,
    chest: {},
    solvedMaps: ["forestEdge"],
  });
  const none = send(emptyChest, { mapId: "forest", characterId: 1 }, 1).state;
  assert.deepEqual(none.run.enteredWith, []);
});

// invariant: instrument-game-agreement
test("on Las with the best program and an empty chest the instrument ends each seed as the game does", () => {
  const minutes = agrees({
    mapId: "forest",
    program: forestBest,
    chest: {},
    solvedMaps: ["forestEdge"],
  });
  // The map runs compared differ in length: the case is not forty copies of one.
  assert.ok(minutes.size > 1);
});

// invariant: instrument-game-agreement
test("on Las with the loop program and eight sticks in the chest the instrument ends each seed as the game does", () => {
  agrees({
    mapId: "forest",
    program: forestLoopWithStock,
    chest: { stick: 8 },
    solvedMaps: ["forestEdge"],
  });
});

// invariant: instrument-game-agreement
test("on Las — głębiej with its best program and its chest the instrument ends each seed as the game does", () => {
  agrees({
    mapId: "forestDeep",
    program: forestDeepBest,
    chest: { stick: 8, berry: 7 },
    solvedMaps: ["forestEdge", "forest"],
  });
});

// invariant: instrument-game-agreement
test("on Las — głębiej with its best program, its chest and a stick in the main hand the instrument ends each seed as the game does", () => {
  const minutes = agrees({
    mapId: "forestDeep",
    program: forestDeepBest,
    chest: { stick: 8, berry: 7 },
    solvedMaps: ["forestEdge", "forest"],
    gear: { mainHand: "stick" },
  });
  assert.ok(minutes.size > 1);
});

// invariant: instrument-game-agreement
test("on Las — głębiej with its decent program and its chest the instrument ends each seed as the game does", () => {
  agrees({
    mapId: "forestDeep",
    program: forestDeepDecent,
    chest: { stick: 12, berry: 3 },
    solvedMaps: ["forestEdge", "forest"],
  });
});

// invariant: instrument-game-agreement
test("with practice and a bought rank the instrument ends each seed as the game does", () => {
  // 160 practice in gathering reaches three thresholds, so three points; the rank of "Obchód" costs
  // three, and the patrol program carries its patrol out only where the rank is bought.
  const minutes = agrees({
    mapId: "forest",
    program: forestSettledPatrol,
    chest: {},
    solvedMaps: ["forestEdge"],
    skills: { smallItemGathering: { practice: 160, ranks: { patrol: 1 } } },
    skillSpec: { practice: { smallItemGathering: 160 }, ranks: { patrol: 1 } },
  });
  assert.ok(minutes.size > 1);
});

// A program written out here, which gathers moss, crafts the bandage of it and dresses with it as soon
// as the health is hurt: the two verbs with an item as their target, carried out in a map run. It
// gathers as many pieces of moss as one making of the bandage uses, which the data hold (D-82).
const MOSS_FOR_BANDAGE = ITEMS.bandage.recipe.uses.find(
  (use) => use.item === "moss",
).count;
const DRESSING = program({
  groups: [
    {
      name: "Opatrunek",
      rules: [
        [healthBelow(100), { kind: "tend", item: "bandage" }],
        [itemBelow("bandage", 1), { kind: "craft", item: "bandage" }],
      ],
    },
    {
      name: "Zapasy",
      rules: [
        [itemBelow("moss", MOSS_FOR_BANDAGE), gather("moss")],
        [itemBelow("moss", MOSS_FOR_BANDAGE), walkTo("moss")],
        [always, explore],
      ],
    },
  ],
});

test("precondition: the program that gathers moss, crafts the bandage and dresses with it carries out both verbs on Las — głębiej", () => {
  const result = runOnce({
    mapId: "forestDeep",
    program: DRESSING,
    // A program with no rule of combat: on most seeds an attack kills before a bandage is made.
    seed: 3,
    capMinutes: CAP_MINUTES,
  });
  assert.ok(result.minutesBy.craft > 0, "it crafted");
  assert.ok(result.minutesBy.tend > 0, "it dressed");
});

// invariant: instrument-game-agreement
test("on Las — głębiej with a program that gathers moss, crafts the bandage and dresses with it the instrument ends each seed as the game does", () => {
  const minutes = agrees({
    mapId: "forestDeep",
    program: DRESSING,
    chest: {},
    solvedMaps: ["forestEdge", "forest"],
  });
  assert.ok(minutes.size > 1);
});

// The program that brings bandages from the chest and dresses with them, on Las — wataha with the
// branch „Ucisk” bought and a bandage in the first pocket. The chest holds more than the cap of 15
// pieces lets in, so the take list's order decides which piece stays behind.
const PACK_MAPS = ["forestEdge", "forest", "forestDeep"];
const BANDAGE_CHEST = { bandage: 4, stick: 8, berry: 7 };
const PRESSURE_RANK = { tending: { practice: 0, ranks: { pressure: 1 } } };

/** How many turns of combat the program spent on „Ucisk” in one map run, stepped by the game's own function. */
function pressureTurns(seed) {
  const skills = buildSkills({ ranks: { pressure: 1 } });
  const state = makeState({
    program: forestBandages,
    skills,
    gear: { pocket1: "bandage" },
    chest: BANDAGE_CHEST,
    solvedMaps: prerequisitesOf("forestPack"),
  });
  const started = startOf(state, "forestPack", seed, skills);
  let run = started.run;
  let turns = 0;
  while (!mapRunEnded(run) && run.minute < CAP_MINUTES) {
    const before = run;
    run = stepMinute(run, started.map, started.reduced).run;
    if (before.activeCombat && !run.activeCombat && run.lastCombat?.result)
      turns += run.lastCombat.result.exchanges.filter(
        ({ characterAction }) => characterAction?.action.kind === "pressure",
      ).length;
  }
  return turns;
}

test("precondition: the program of bandages takes the bandages first, so the berries are the pieces that give way to the cap of 15", () => {
  const ready = readyGame({
    program: forestBandages,
    chest: BANDAGE_CHEST,
    solvedMaps: PACK_MAPS,
  });
  const sent = send(ready, { mapId: "forestPack", characterId: 1 }, 1).state;
  // The game lists what entered in the order of its items, not of the take list: read the counts.
  assert.deepEqual(
    Object.fromEntries(
      sent.run.enteredWith.map(({ item, count }) => [item, count]),
    ),
    { bandage: 4, stick: 8, berry: 3 },
  );
});

test("precondition: the program of bandages dresses outside a fight and presses in one on Las — wataha, with the branch bought and a bandage in a pocket", () => {
  let pressed = 0;
  // Ten seeds whose map runs lose health outside a fight too, so that there is something to dress.
  for (const seed of [1, 2, 3, 4, 5, 7, 8, 9, 10, 11]) {
    const result = runOnce({
      mapId: "forestPack",
      program: forestBandages,
      seed,
      capMinutes: CAP_MINUTES,
      chest: BANDAGE_CHEST,
      skills: buildSkills({ ranks: { pressure: 1 } }),
      gear: { pocket1: "bandage" },
    });
    assert.ok(result.minutesBy.tend > 0, `seed ${seed} dressed`);
    if (pressureTurns(seed) > 0) pressed += 1;
  }
  assert.ok(pressed > 0, "some seed pressed in a fight");
});

// invariant: instrument-game-agreement
test("on Las — wataha with the program of bandages, its chest, the branch „Ucisk” bought and a bandage in a pocket the instrument ends each seed as the game does", () => {
  const minutes = agrees({
    mapId: "forestPack",
    program: forestBandages,
    chest: BANDAGE_CHEST,
    solvedMaps: PACK_MAPS,
    skills: PRESSURE_RANK,
    skillSpec: { ranks: { pressure: 1 } },
    gear: { pocket1: "bandage" },
  });
  assert.ok(minutes.size > 1);
});

// A character whose counts of blows stand above 0 (D-145): the stick in the main hand two blows short
// of the limit its data give, so it breaks at the second strike of a map run. The engine's `runOnce` takes no counts, so the instrument's run
// starts here through `startOf` from a state whose character holds them, and is stepped with the game's
// `stepMinute`, as `runOnce` steps it.
const WORN = { stick: ITEMS.stick.weapon.blows - 2 };
const WORN_CASE = {
  mapId: "forestDeep",
  program: forestDeepBest,
  chest: { stick: 8, berry: 7 },
  solvedMaps: ["forestEdge", "forest"],
  gear: { mainHand: "stick" },
};

/** How the instrument's map run of the seed, started from the worn character, ends: its minute and counts. */
function wornThroughTheInstrument(seed) {
  const { mapId, program, chest, solvedMaps, gear } = WORN_CASE;
  const skills = buildSkills();
  const made = makeState({ program, skills, gear, chest, solvedMaps });
  const [character] = made.team.characters;
  const state = {
    ...made,
    team: {
      ...made.team,
      characters: [{ ...character, wear: { ...character.wear, ...WORN } }],
    },
  };
  const started = startOf(state, mapId, seed, skills);
  let run = started.run;
  while (!mapRunEnded(run) && run.minute < CAP_MINUTES)
    run = stepMinute(run, started.map, started.reduced).run;
  return { minute: run.minute, wear: run.character.wear };
}

// invariant: instrument-game-agreement
test("on Las — głębiej from a character whose counts of blows stand above 0 the instrument's run ends each seed in the game's minute with the game's counts", () => {
  const ready = readyGame({ ...WORN_CASE, wear: WORN });
  let broke = 0;
  const minutes = new Set();
  for (let index = 0; index < SEEDS_PER_CASE; index += 1) {
    const sent = send(
      ready,
      { mapId: WORN_CASE.mapId, characterId: 1 },
      FIRST_REAL_MS + index * MOMENT_STEP_MS,
    ).state;
    const { run } = advanceMinutes(sent, CAP_MINUTES).state;
    const game = { minute: run.minute, wear: run.character.wear };
    assert.deepEqual(
      wornThroughTheInstrument(sent.run.seed),
      game,
      `seed ${sent.run.seed}`,
    );
    if (game.wear.stick < WORN.stick) broke += 1;
    minutes.add(game.minute);
  }
  assert.ok(broke > 0, "precondition: some map run broke the worn stick");
  assert.ok(minutes.size > 1);
});

// The pieces of a kind kept piece by piece (D-469, D-471). The program of Las — jar that takes two clubs
// from the chest and strikes with them: each club is a piece of the chest, worn by each blow, and ends
// the map run in the hand or broken, alike in the game and in the instrument.
const CHEST_CLUB = {
  kind: "club",
  numbers: { damage: 12, blows: 20 },
  wear: 0,
};
// invariant: instrument-game-agreement
test("on Las — jar with the program that takes two clubs and strikes with them the instrument ends each seed as the game does, the pieces of the backpack and the hand with it", () => {
  const minutes = agrees({
    mapId: "forestRavine",
    program: ravineClub,
    chest: { club: 2, stick: 8, berry: 5 },
    chestPieces: [CHEST_CLUB, CHEST_CLUB],
    solvedMaps: prerequisitesOf("forestRavine"),
    seedsPerCase: SEEDS_PER_CLUB_CASE,
  });
  assert.ok(minutes.size > 1);
  const struck = minutes.ended.filter(
    ({ gearPieces }) => gearPieces.mainHand?.wear > 0,
  );
  assert.ok(
    struck.length > 0,
    "precondition: some map run struck with a club of the chest, so that its piece stands worn in the hand",
  );
  for (const { gearPieces } of struck)
    assert.equal(gearPieces.mainHand.kind, "club");
});

// A club that is not made: two pieces in the chest, one worn and one not, that a take list brings into
// the backpack, from which the character puts the first into the hand, where the second piece stays.
const WORN_PIECE = {
  kind: "club",
  numbers: { damage: 14, blows: 23 },
  wear: 5,
};
const NEW_PIECE = { kind: "club", numbers: { damage: 10, blows: 17 }, wear: 0 };
const TAKING_CLUBS = program({
  take: [
    ["club", 2],
    ["stick", 8],
    ["berry", 5],
  ],
  bring: ravineClub.tripPlan.bring.map(({ item, count }) => [item, count]),
  groups: ravineClub.groups.map((group) => ({
    name: group.name,
    when: group.condition,
    rules: group.rules.map((rule) => [rule.condition, rule.action]),
  })),
});

/** How many turns of combat the program of „Iskra” spent on the spell in one map run, stepped by the game's own function. */
function sparkTurns(seed) {
  const skills = buildSkills();
  const state = makeState({
    program: forestDeepSparkBest,
    skills,
    chest: { stick: 8, berry: 7 },
    solvedMaps: ["forestEdge", "forest"],
  });
  const started = startOf(state, "forestDeep", seed, skills);
  let run = started.run;
  let turns = 0;
  while (!mapRunEnded(run) && run.minute < CAP_MINUTES) {
    const before = run;
    run = stepMinute(run, started.map, started.reduced).run;
    if (before.activeCombat && !run.activeCombat && run.lastCombat?.result)
      turns += run.lastCombat.result.exchanges.filter(
        ({ characterAction }) => characterAction?.action.kind === "spark",
      ).length;
  }
  return turns;
}

// The two reference programs of the spells, both on Las — głębiej, a map that cools the body: one keeps a camp and
// casts „Otul” when cold, the other fights with „Iskra” while its energy lasts.
test("precondition: on Las — głębiej the program that keeps a camp casts Otulina on some seed, and the program that fights casts Iskra on some seed", () => {
  for (const one of [forestSettledWrap, forestDeepSparkBest])
    assert.doesNotThrow(() => checkProgram(one, null));
  const seeds = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const wrapped = seeds.filter(
    (seed) =>
      runOnce({
        mapId: "forestDeep",
        program: forestSettledWrap,
        seed,
        capMinutes: CAP_MINUTES,
      }).minutesBy.wrap > 0,
  );
  assert.ok(wrapped.length > 0, "some seed cast Otulina");
  const sparked = seeds.filter((seed) => sparkTurns(seed) > 0);
  assert.ok(sparked.length > 0, "some seed cast Iskra");
});

// invariant: instrument-game-agreement
test("on Las — głębiej with the program that keeps a camp and casts Otulina when cold the instrument ends each seed as the game does", () => {
  const minutes = agrees({
    mapId: "forestDeep",
    program: forestSettledWrap,
    chest: {},
    solvedMaps: ["forestEdge", "forest"],
  });
  assert.ok(minutes.size > 1);
});

// invariant: instrument-game-agreement
test("on Las — głębiej with the program that fights with Iskra and its chest the instrument ends each seed as the game does", () => {
  const minutes = agrees({
    mapId: "forestDeep",
    program: forestDeepSparkBest,
    chest: { stick: 8, berry: 7 },
    solvedMaps: ["forestEdge", "forest"],
  });
  assert.ok(minutes.size > 1);
});

// Martwa strefa suppresses every spell tree of the mage (D-120), so there the program that fights with
// „Iskra” and lights its fire with „Płomyk” is passed over at those rules, alike in the game and in the
// instrument.
const DEAD_ZONE_CASE = {
  mapId: "deadZone",
  program: forestDeepSparkBest,
  chest: { stick: 8, berry: 7 },
  solvedMaps: prerequisitesOf("deadZone"),
};

test("precondition: on Martwa strefa the program that fights with Iskra meets an attack on some seed", () => {
  const seeds = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const attacked = seeds.filter(
    (seed) =>
      runOnce({
        mapId: DEAD_ZONE_CASE.mapId,
        program: DEAD_ZONE_CASE.program,
        chest: DEAD_ZONE_CASE.chest,
        seed,
        capMinutes: CAP_MINUTES,
      }).attacks > 0,
  );
  assert.ok(attacked.length > 0, "some seed met an attack");
});

// invariant: instrument-game-agreement
test("on Martwa strefa, which suppresses the spells, with the program that fights with Iskra and its chest the instrument ends each seed as the game does", () => {
  const minutes = agrees(DEAD_ZONE_CASE);
  assert.ok(minutes.size > 1);
});

// invariant: instrument-game-agreement
test("on Las — jar with two pieces of the chest, one of them worn, taken by the program the instrument ends each seed as the game does, the pieces with it", () => {
  const minutes = agrees({
    mapId: "forestRavine",
    program: TAKING_CLUBS,
    chest: { club: 2, stick: 8, berry: 5 },
    chestPieces: [WORN_PIECE, NEW_PIECE],
    solvedMaps: prerequisitesOf("forestRavine"),
  });
  assert.ok(minutes.size > 1);
  // A long fight breaks the worn piece and the character goes on with the new one, so the two are
  // told apart by their damage, and each keeps its own numbers.
  const held = minutes.ended.flatMap(
    ({ gearPieces }) => gearPieces.mainHand ?? [],
  );
  for (const piece of held)
    assert.deepEqual(
      piece.numbers,
      piece.numbers.damage === WORN_PIECE.numbers.damage
        ? WORN_PIECE.numbers
        : NEW_PIECE.numbers,
    );
  assert.ok(
    held.some(
      (piece) =>
        piece.numbers.damage === WORN_PIECE.numbers.damage &&
        piece.wear > WORN_PIECE.wear,
    ),
    "precondition: some map run struck with the worn piece, so that it ends with more wear than it started with",
  );
});

// The toporek (D-456, D-458, D-467): the program of Zbocze takes a toporek from the chest, puts it on
// with „Załóż — Toporek” and gathers sticks with it. Where a map run ends with a toporek in a pocket that
// has worn, the game and the instrument agree on it, alike.
const CHEST_TOPOREK = {
  kind: "stoneHatchet",
  numbers: { shortening: 4, uses: 30 },
  wear: 0,
};
// invariant: instrument-game-agreement
test("on Zbocze with the program that takes a toporek and gathers sticks with it the instrument ends each seed as the game does, the pockets with it", () => {
  const minutes = agrees({
    mapId: "slope",
    program: slopeToporekKeeper,
    chest: { stoneHatchet: 1, stick: 8, berry: 4 },
    chestPieces: [CHEST_TOPOREK],
    solvedMaps: prerequisitesOf("slope"),
  });
  assert.ok(minutes.size > 1);
  const toporki = ({ gearPieces }) =>
    Object.values(gearPieces).filter((piece) => piece?.kind === "stoneHatchet");
  assert.ok(
    minutes.ended.some((game) => toporki(game).length > 0),
    "precondition: some map run put the toporek of the chest on",
  );
  assert.ok(
    minutes.ended.some((game) => toporki(game).some(({ wear }) => wear > 0)),
    "precondition: some map run gathered sticks with the toporek, so that it stands worn in a pocket",
  );
});

// A cook's program of Las — wataha, which asks for two wolf carcasses and dresses one only when it is
// hungry: a carcass takes 5 places (D-64), so a second one has no room beside what the cook carries.
const CARCASSES = program({
  take: [
    ["club", 1],
    ["berry", 3],
  ],
  bring: [
    ["wolfCarcass", 2],
    ["meat", 5],
  ],
  groups: [
    {
      name: "Walka",
      rules: [
        [healthBelow(40), dodge],
        [always, strikeWith("club")],
        [always, kick],
      ],
    },
    {
      name: "Reszta",
      rules: [
        [
          all(itemAtLeast("wolfCarcass", 1), satietyBelow(40)),
          { kind: "dress", item: "wolfCarcass" },
        ],
        [satietyBelow(50), eat],
        [temperatureBelow(36), lightFire],
        [temperatureBelow(36.5), feedFire],
        [temperatureBelow(35.2), walkToFire],
        [fireLeftBelow(1), craftFire],
        [itemBelow("berry", 3), gather("berry")],
        [itemBelow("berry", 3), walkTo("berry")],
        [itemBelow("stick", 4), gather("stick")],
        [itemBelow("stick", 4), walkTo("stick")],
        [always, explore],
        [always, wander],
      ],
    },
  ],
});

// invariant: instrument-game-agreement
test("on Las — wataha a cook whose program carries wolf carcasses of 5 places and dresses them ends each seed in the instrument as in the game", () => {
  const { ended } = agrees({
    mapId: "forestPack",
    program: CARCASSES,
    archetype: "cook",
    chest: { club: 1, berry: 3 },
    chestPieces: [pieceOfKind("club")],
    solvedMaps: PACK_MAPS,
  });

  assert.ok(
    ended.some(({ backpack }) => backpack.meat > 0),
    "precondition: a carcass is dressed",
  );
  // Two wolves beaten leave one skin each, so the second carcass found no 5 places.
  assert.ok(
    ended.some(
      ({ backpack }) => backpack.wolfHide === 2 && backpack.wolfCarcass === 1,
    ),
    "precondition: a second carcass is left for want of room",
  );
});
