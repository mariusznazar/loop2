// The full documents of the current version that the test of the fields carries (D-206), each made
// from those of `saved-game-fixture.mjs`, so that the tests of the load and of the reader read one
// source. Three kinds (a run going on, a run that ended, headquarters with no outing), and beside
// them the documents in which a field shows that those three leave empty. A value set here that no
// game would need stands off what the reader puts in for a missing one, so that taking it out shows.
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { DOCUMENT, HEADQUARTERS } from "./saved-game-fixture.mjs";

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
  game.nextProgramId = 9;
  game.nextCharacterId = 9;
  game.knowledgeSeen.items = 3;
  game.knowledgeSeen.creatures = 1;
  game.discovery.trees = ["kicking"];
  game.discovery.items = ["moss"];
  game.discovery.creatures = ["wolf"];
  const { character } = game.run;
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
 * The run going on and the loop's run, both moved to Zbocze — stary piec with its tiles as a new map
 * run has them, the manual run by its lit furnace and the loop's by embers.
 */
function byTheFurnace(game) {
  goingOn(game);
  const { run } = newMapRun(MAPS.slopeFurnace, 3, game.run.copy.program, {
    mapId: "slopeFurnace",
    characterId: 1,
  });
  for (const [moved, furnace] of [
    [game.run, { minutesLeft: 41, emberMinutesLeft: 0 }],
    [game.loops[2].run, { minutesLeft: 0, emberMinutesLeft: 7 }],
  ]) {
    moved.mapId = "slopeFurnace";
    moved.tiles = structuredClone(run.tiles);
    moved.furnace = { at: { q: 1, r: 2 }, ...furnace };
  }
  // A loop's run stands on a map its character has completed (D-490).
  game.solvedMaps.push("slopeFurnace");
  game.team.characters[1].completedMaps.push("slopeFurnace");
  // The manual run's marks say what its character has done of its map.
  game.run.solvedMapRun = true;
}

export const DOCUMENTS = {
  "a run by the furnace of its map and a loop by one": changed(
    DOCUMENT,
    byTheFurnace,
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
      game.run.death = { minute: 212, cause: "cold" };
      game.run.deathSettlement = { kind: "resurrectionUsed", usesSpent: 3 };
    },
  ),
  "a run that completed its map and is settled": changed(DOCUMENT, (game) => {
    completed(game);
    game.run.completionSettlement = { kind: "resurrectionReady" };
    // The copy holds what its program and base hold, so that only an unreadable one keeps it.
    copyOfListedProgram(game);
    game.programs[1].program = structuredClone(game.run.copy.base);
    game.run.copy.program = structuredClone(game.run.copy.base);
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
