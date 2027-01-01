// The full documents of the current version that the test of the fields carries (D-206), each made
// from those of `saved-game-fixture.mjs`, so that the tests of the load and of the reader read one
// source. Three kinds (a run going on, a run that ended, headquarters with no outing), and beside
// them the documents in which a field shows that those three leave empty. A value set here that no
// game would need stands off what the reader puts in for a missing one, so that taking it out shows.
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { innerRuleId } from "../../dist/browser/sim/program-functions.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { DOCUMENT, HEADQUARTERS, WITH_JOURNEY } from "./saved-game-fixture.mjs";

/** A copy of `source` with `change` applied to its game. */
function changed(source, change) {
  const document = structuredClone(source);
  change(document.game);
  return document;
}

/** The document's run with its copy taken from program 3, which is still on the list. */
function copyOfListedProgram(game) {
  game.run.copy.programId = 3;
  game.run.copy.deletedName = null;
}

/**
 * The variables of the functions with initial values and a counter off what stands in the rules and what
 * follows from their numbers, since the reader puts those in for a missing one.
 */
function variablesOff(game) {
  const { copy } = game.run;
  for (const held of [game.functions, copy.functions, copy.baseFunctions])
    for (const each of held.filter(({ variables }) => variables)) {
      each.nextVariableId = 9;
      for (const variable of each.variables)
        variable.initial = {
          rzecz: "mushroom",
          opał: "stick",
          sytość: 15,
          żar: 120,
        }[variable.name];
    }
}

/** „Idź” with a variable after its first thing. */
const MARKED_WALK = {
  kind: "walkTo",
  resource: "stick",
  besides: [{ resource: "berry", thingVariable: 1 }],
};

/** The function 2 with a rule more in each place that holds it, `MARKED_WALK`. */
function walkWithVariable(game) {
  const { copy } = game.run;
  for (const held of [game.functions, copy.functions, copy.baseFunctions])
    held
      .find(({ id }) => id === 2)
      .rules.splice(1, 0, {
        id: 2,
        condition: { kind: "always" },
        action: structuredClone(MARKED_WALK),
      });
  for (const { id, action } of copy.program.groups.flatMap(
    ({ rules }) => rules,
  ))
    if (action.use === 2)
      game.ruleCounts[innerRuleId({ user: id, inner: 2 })] = 0;
}

/** The run ended in its game minute: no game minute passes after it, and it is paused no more. */
function ended(game) {
  game.paused = false;
  game.discovery = null;
  game.realMsCarry = 0;
  game.run.current = null;
  // An ended run keeps its faults only as an outing (`RuleFaults`); the documents of this file end without a fault.
  game.ruleFaults = { rules: {}, outing: null };
}

/** The run's map solved and completed by its character, with the deposit at the completion. */
function completed(game) {
  ended(game);
  game.solvedMaps = ["forestEdge", "forest", "forestDeep"];
  game.team.characters[0].completedMaps = [...game.solvedMaps];
  game.run.completion = { minute: 212 };
  game.run.deposited = [{ item: "berry", count: 5 }];
}

/** A run going on, with what the fixture leaves empty on its character, in its loop and on Wiedza. */
function goingOn(game) {
  copyOfListedProgram(game);
  variablesOff(game);
  walkWithVariable(game);
  game.nextProgramId = 9;
  game.nextCharacterId = 9;
  game.knowledgeSeen.items = 3;
  game.knowledgeSeen.creatures = 1;
  game.discovery.trees = ["kicking"];
  game.discovery.items = ["moss"];
  game.discovery.creatures = ["wolf"];
  const { character } = game.run;
  character.backpack.stew = 1;
  character.gear.torso = "leatherTunic";
  character.gearPieces.torso = {
    kind: "leatherTunic",
    numbers: { insulation: 27, minutes: 910 },
    wear: 3,
    madeHere: true,
  };
  const { run } = game.loops[2];
  run.character.backpack.club = 1;
  run.character.backpackPieces = [
    {
      kind: "club",
      numbers: { damage: 15, blows: 24 },
      wear: 2,
      madeHere: true,
    },
  ];
  run.figure = { archetype: "craftsman", at: { q: 1, r: 1 } };
  run.campfires = [
    {
      at: { q: 1, r: 1 },
      minutesLeft: 7,
      emberMinutesLeft: 0,
      embersUsed: false,
    },
  ];
  run.burningItems = [{ item: "stick", at: { q: 1, r: 1 }, minutesLeft: 2 }];
}

/**
 * The run going on and the loop's run, both moved to the map `mapId` with its tiles as a new map run
 * has them, `manual` and `looped` being what each holds of that map.
 */
function bothOn(game, mapId, manual, looped) {
  goingOn(game);
  const { run } = newMapRun(MAPS[mapId], 3, game.run.copy.program, {
    mapId,
    characterId: 1,
  });
  for (const [moved, held] of [
    [game.run, manual],
    [game.loops[2].run, looped],
  ])
    Object.assign(moved, { mapId, tiles: structuredClone(run.tiles) }, held);
  // A loop's run stands on a map its character has completed (D-490).
  game.solvedMaps.push(mapId);
  game.team.characters[1].completedMaps.push(mapId);
  // The manual run's marks say what its character has done of its map.
  game.run.solvedMapRun = true;
}

/** Both runs on Zbocze — stary piec, the manual run by its lit furnace and the loop's by embers. */
function byTheFurnace(game) {
  const at = { q: 1, r: 2 };
  bothOn(
    game,
    "slopeFurnace",
    { furnace: { at: { ...at }, minutesLeft: 41, emberMinutesLeft: 0 } },
    { furnace: { at: { ...at }, minutesLeft: 0, emberMinutesLeft: 7 } },
  );
}

/**
 * Both runs on Las — rozstaje: in the manual run „Starzec” is hungry, so the present stretch is 0 under
 * a longest of 30, and in each run a dish works on one of those fed.
 */
function withThoseFed(game) {
  bothOn(
    game,
    "forestCrossroads",
    {
      fed: [
        { satiety: 24.5, dish: null },
        {
          satiety: 88,
          dish: { item: "mushroomsWithBerries", minutesLeft: 90 },
        },
      ],
      fedStreak: 0,
      longestFedStreak: 30,
    },
    {
      fed: [
        { satiety: 61.6, dish: { item: "berrySoup", minutesLeft: 12 } },
        { satiety: 45, dish: null },
      ],
      fedStreak: 42,
    },
  );
}

export const DOCUMENTS = {
  "a run by the furnace of its map and a loop by one": changed(
    DOCUMENT,
    byTheFurnace,
  ),
  "a run with those fed on its map and a loop with them": changed(
    DOCUMENT,
    withThoseFed,
  ),
  "a run going on with unsaved changes of its copy and a loop": changed(
    DOCUMENT,
    goingOn,
  ),
  "a run going on in a combat": changed(DOCUMENT, (game) => {
    game.run.current = null;
    game.run.activeCombat = {
      creatureId: "wolf",
      attackMinute: 211,
      resolveMinute: 216,
    };
  }),
  "a run that ended in a death, its copy's program deleted": changed(
    DOCUMENT,
    (game) => {
      ended(game);
      game.run.copy.deletedName = "Stara nazwa";
      // A rule uses the function made in the map run, which is empty, so it has no count of its own.
      game.run.copy.program.groups[0].rules[7].action = { use: 7 };
      delete game.ruleCounts["-536870913"];
      delete game.ruleCounts["-536870915"];
      game.run.death = { minute: 212, cause: "cold" };
      game.run.deathSettlement = { kind: "resurrectionUsed", usesSpent: 3 };
    },
  ),
  "a run that completed its map and is settled": changed(DOCUMENT, (game) => {
    completed(game);
    game.run.completionSettlement = { kind: "resurrectionReady" };
    variablesOff(game);
    // One condition by itself, which the functions of the base hold only in a list, „Idź” with a variable,
    // which they hold in another document only beside a copy that differs, and the counts of
    // its rule in the uses by the rules 7 and 8.
    game.run.copy.baseFunctions[0].rules.push({
      id: 2,
      condition: { kind: "satietyBelow", value: 10, numberVariable: 2 },
      action: structuredClone(MARKED_WALK),
    });
    Object.assign(game.ruleCounts, { "-469762050": 0, "-536870914": 0 });
    // The copy holds what its program and base hold, so that only an unreadable one keeps it.
    copyOfListedProgram(game);
    game.programs[1].program = structuredClone(game.run.copy.base);
    game.run.copy.program = structuredClone(game.run.copy.base);
    game.run.copy.functions = structuredClone(game.run.copy.baseFunctions);
    // The base has no rule 6, so no count of one.
    delete game.ruleCounts[6];
  }),
  "a run that completed its map, the completion not settled": changed(
    DOCUMENT,
    completed,
  ),
  "headquarters with a loop": HEADQUARTERS,
  "headquarters with a loop that waits": changed(HEADQUARTERS, (game) => {
    const loop = game.loops[1];
    loop.program.tripPlan.waitForAll = true;
    loop.run = null;
    loop.waiting = { mapId: "forest", seed: 77, sinceMs: 1_760_000_000_000 };
    game.team.characters[0].changedSlots = [];
  }),
  "headquarters with no outing": changed(HEADQUARTERS, (game) => {
    game.loops = {};
    game.team.characters[0].changedSlots = [];
    game.team.characters[0].traits.carryingCapacity = 18;
  }),
};

/** `WITH_JOURNEY` with no other outing beside the journey, and `change` applied to its game. */
const journeyAlone = (change) =>
  changed(WITH_JOURNEY, (game) => {
    Object.assign(game, { run: null, loops: {}, ruleCounts: null });
    Object.assign(game, { paused: false, discovery: null, realMsCarry: 0 });
    game.ruleFaults = { rules: {}, outing: null };
    for (const character of game.team.characters) character.changedSlots = [];
    change(game);
  });

/**
 * The journey with the copy and the counts of the rules of the manual map run of the document `name` of
 * `DOCUMENTS`, so that the two copies show the same fields.
 */
function copyOfRun(game, name) {
  const source = structuredClone(DOCUMENTS[name].game);
  game.journey.copy = source.run.copy;
  game.journey.ruleCounts = source.ruleCounts;
}

/** The journey ended in its game minute: it is paused no more, nothing is left to show and its mark stands. */
function journeyEnded(game) {
  const { journey } = game;
  Object.assign(journey, { paused: false, discovery: null, realMsCarry: 0 });
  journey.current = null;
  journey.ruleFaults.rules = { 1: { reason: "covered", waitedMs: 15000 } };
}

/**
 * The full documents with a journey, beside `DOCUMENTS`: only their places of the journey are taken out,
 * since every other one stands in those. They are read under the current version alone.
 */
export const JOURNEY_DOCUMENTS = {
  "a journey going on with unsaved changes of its copy": journeyAlone(
    (game) => {
      copyOfRun(
        game,
        "a run going on with unsaved changes of its copy and a loop",
      );
      game.journey.copy.deletedName = null;
      game.nextProgramId = 9;
      game.journey.character.gear.torso = "leatherTunic";
      game.journey.character.gearPieces.torso = {
        kind: "leatherTunic",
        numbers: { insulation: 27, minutes: 910 },
        wear: 3,
        madeHere: true,
      };
    },
  ),
  // Its character stands 2 tiles from the camp.
  "a journey in a fight": journeyAlone((game) => {
    const fight = {
      creatureId: "wolf",
      attackMinute: 95,
      resolveMinute: 100,
      tilesToCamp: 2,
    };
    game.journey.current = null;
    game.journey.activeCombat = fight;
    game.journey.lastCombat = { ...fight, result: null };
  }),
  "a journey that ended in a death, its copy's program deleted": journeyAlone(
    (game) => {
      copyOfRun(
        game,
        "a run that ended in a death, its copy's program deleted",
      );
      journeyEnded(game);
      game.journey.death = { minute: 96, cause: "cold" };
      game.journey.deathSettlement = { kind: "resurrectionUsed", usesSpent: 3 };
    },
  ),
  "a journey that ended in its return": journeyAlone((game) => {
    copyOfRun(game, "a run that completed its map and is settled");
    journeyEnded(game);
    game.journey.character.at = { q: 0, r: 0 };
    game.journey.completion = { minute: 96 };
    game.journey.deposited = [{ item: "fiber", count: 5 }];
  }),
};
