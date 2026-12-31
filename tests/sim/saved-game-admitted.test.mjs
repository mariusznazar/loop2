// A well-formed saved document that today's rules and data of the game would not make loads as it stands
// (D-213): the load refuses only a badly formed document, and the simulation keeps the limits of the balance
// data at the move (D-386). Each case takes a document the game's own functions wrote — Ala created in a game
// that knows everything, sent to Las with a fight of the wolf resolved, sent to Martwa strefa, whose data
// suppress every spell tree of the mage — and changes one value of a copy to a number above a limit of the
// data or to a state that only the data of today forbid; the document keeps every key, type, range,
// identifier and reference, and its fields agree with each other, so the load gives back exactly the game
// it holds. The numbers above the limits are chosen far above what the data give, so that a later tuning of
// the data leaves them above it.
import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import {
  createCharacter,
  send,
  setPaused,
  setProgram,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { editProgram } from "../../dist/browser/sim/programs.js";
import { ProgramCheckError } from "../../dist/browser/sim/program-check.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { programFromRules } from "./program-fixture.mjs";
import {
  completedByAll,
  newKnowingGame,
  withEdgeSolved,
} from "./understanding-fixture.mjs";

const REAL_MS = 1760000000000;
const SAVE_MS = REAL_MS + 60000;
const FOREST = { mapId: "forest", characterId: 1 };
const DEAD_ZONE = { mapId: "deadZone", characterId: 1 };
/** The maps that open Martwa strefa, solved. */
const OPENING_DEAD_ZONE = [
  "forestEdge",
  "forest",
  "forestPack",
  "forestRavine",
  "wasteland",
  "deadZone",
];
const DODGE = programFromRules({
  condition: { kind: "always" },
  action: { kind: "dodge" },
});

/** Ala, created in a game that knows everything and has solved `solved`, with the dodging practice `practice`. */
function ala(solved = ["forestEdge"], practice = 65) {
  const state = createCharacter(
    { ...newKnowingGame(), solvedMaps: [...solved] },
    "Ala",
  ).state;
  const [character] = state.team.characters;
  const dodging = { ...character.skills.dodging, practice };
  return {
    ...state,
    team: {
      ...state.team,
      characters: [{ ...character, skills: { ...character.skills, dodging } }],
    },
  };
}

/** The saved document of `state`, paused where a map run goes on, as the page saves it. */
function documentOf(state) {
  const paused = state.run ? setPaused(state, true).state : state;
  return JSON.parse(JSON.stringify(savedGame(withSaveTime(paused, SAVE_MS))));
}

/** The document of Ala in the game, with no map run. */
const teamDocument = () => documentOf(ala());

/** The document of Ala sent to Las with the program that dodges, past a fight of the wolf resolved. */
function foughtDocument() {
  let state = withEdgeSolved(ala([]));
  state = { ...state, programs: [{ ...state.programs[0], program: DODGE }] };
  state = send(state, FOREST, REAL_MS).state;
  const { run } = state;
  const result = resolveCombat(run, "wolf", DODGE);
  return documentOf({
    ...state,
    run: {
      ...run,
      lastCombat: {
        creatureId: "wolf",
        attackMinute: run.minute,
        resolveMinute: run.minute,
        result,
      },
    },
  });
}

/** The document of Ala sent to Martwa strefa, in its first game minute. */
const deadZoneDocument = () =>
  documentOf(
    send(completedByAll(ala(OPENING_DEAD_ZONE)), DEAD_ZONE, REAL_MS).state,
  );

/** `document` with `change` made to a copy of its game. */
function changed(document, change) {
  const copy = structuredClone(document);
  change(copy.game);
  return copy;
}

/** Asserts that `document` loads into exactly the game it holds, first that the unchanged base does. */
function assertAdmitted(name, base, change) {
  assert.deepEqual(
    loadSavedGame(structuredClone(base)),
    { ok: true, state: base.game },
    `precondition: the document the game wrote for ${name} loads`,
  );
  const document = changed(base, change);
  assert.deepEqual(
    loadSavedGame(structuredClone(document)),
    { ok: true, state: document.game },
    name,
  );
}

/** A piece of the hide shield, a kind kept piece by piece. */
const shield = () => ({
  kind: "hideShield",
  numbers: { reduction: 2, blows: 100 },
  wear: 0,
});

/** The turns of the fight of a document's map run. */
const turnsOf = (game) => game.run.lastCombat.result.exchanges;

/**
 * The first turn of the fight, its action of the character replaced by `action` with `more`: a turn the
 * wolf stood and took, whose dodge the program of the fight carried out in the wolf's own turn.
 */
function firstTurnActs(game, action, more = {}) {
  const [turn] = turnsOf(game);
  turn.characterAction = {
    ruleId: 1,
    action,
    refill: false,
    damage: 0,
    creatureHealth: 24,
    characterHealth: game.run.body.health,
    broke: false,
    missed: false,
    reaction: null,
    ...more,
  };
}

// Catches a load that compares the chest with the chest's capacity of the balance data, by its counts or by
// the length of its list of pieces.
test("a chest above the chest's capacity loads as it stands", () => {
  // decision: D-213 "The load refuses a document only where it is badly formed"
  const base = teamDocument();
  assertAdmitted("1000 berries in the chest", base, (game) => {
    game.team.chest.pieces.berry = 1000;
  });
  assertAdmitted("61 shields, each a piece, in the chest", base, (game) => {
    game.team.chest.pieces.hideShield = 61;
    game.team.chestPieces = Array.from({ length: 61 }, shield);
  });
});

// Catches a load that compares what a character carries with the height of its backpack, in a map run, in
// the result of a fight and in what it entered the map run with.
test("a backpack above its height loads as it stands", () => {
  // decision: D-213 "The load refuses a document only where it is badly formed"
  const base = foughtDocument();
  assertAdmitted("1000 berries in the map run's backpack", base, (game) => {
    game.run.character.backpack.berry = 1000;
  });
  assertAdmitted(
    "50 shields, each a piece, in the map run's backpack",
    base,
    (game) => {
      game.run.character.backpack.hideShield = 50;
      game.run.character.backpackPieces = Array.from({ length: 50 }, shield);
    },
  );
  assertAdmitted(
    "1000 berries in the backpack the fight left",
    base,
    (game) => {
      game.run.lastCombat.result.backpack.berry = 1000;
    },
  );
  assertAdmitted("1000 berries the map run was entered with", base, (game) => {
    game.run.enteredWith = [{ item: "berry", count: 1000 }];
  });
});

// Catches a load that refuses uses of the resurrection spent above the number of the balance data, in the
// team or in the settlement of a death.
test("uses of the resurrection spent above the data's number load as they stand", () => {
  // decision: D-386 "Uses spent above the number of uses in the balance data, in the team or in the settlement of a death, leave none to spend and make no refusal of the load"
  assertAdmitted("5 uses spent by the team", teamDocument(), (game) => {
    game.team.resurrectionUsesSpent = 5;
    game.team.resurrectionNextReturnAtMs = SAVE_MS + 1000;
  });
  assertAdmitted(
    "a death settled by the fifth use",
    foughtDocument(),
    (game) => {
      game.run.death = { minute: game.run.minute, cause: "cold" };
      game.run.current = null;
      game.run.deathSettlement = { kind: "resurrectionUsed", usesSpent: 5 };
    },
  );
});

// Catches a load that checks the ranks of a character against the prices of the branches, the thresholds of
// practice or the level of a branch's tier, which the data give.
test("ranks the rules of buying would not give load as they stand", () => {
  // decision: D-213 "The load refuses a document only where it is badly formed"
  const base = teamDocument();
  assertAdmitted(
    "three ranks of „Kontra”, which has two prices",
    base,
    (game) => {
      game.team.characters[0].skills.dodging.ranks = { counter: 3 };
    },
  );
  assertAdmitted(
    "a rank bought with no practice to pay for it",
    base,
    (game) => {
      game.team.characters[0].skills.oneHandedCombat = {
        practice: 0,
        ranks: { strongerStrike: 4 },
      };
    },
  );
  assertAdmitted(
    "a rank of „Kontra” below the level of its tier",
    base,
    (game) => {
      game.team.characters[0].skills.dodging = {
        practice: 15,
        ranks: { counter: 1 },
      };
    },
  );
});

// Catches a load that compares the blows a stick lost with the blows of the data, at a character of the team
// and at the character of a map run.
test("a stick that lost more blows than the data give loads as it stands", () => {
  // decision: D-213 "The load refuses a document only where it is badly formed"
  assertAdmitted(
    "1000 blows lost by the team's character",
    teamDocument(),
    (game) => {
      game.team.characters[0].wear.stick = 1000;
    },
  );
  assertAdmitted("1000 blows lost in the map run", foughtDocument(), (game) => {
    game.run.character.wear.stick = 1000;
  });
});

// Catches a load that compares nature energy with the cap of the balance data, in a map run and in the
// result of a fight.
test("nature energy above the cap loads as it stands", () => {
  // decision: D-386 "The simulation keeps the limits of the balance data at the move that would pass them, not the load"
  const base = foughtDocument();
  assertAdmitted("150 of nature energy in the map run", base, (game) => {
    game.run.natureEnergy = 150;
  });
  assertAdmitted("150 of nature energy after the fight", base, (game) => {
    game.run.lastCombat.result.natureEnergy = 150;
  });
});

// Catches a load that compares an Otulina with what „Otul” and the branches of the character give.
test("an Otulina beyond what the character's skills give loads as it stands", () => {
  // decision: D-213 "The load refuses a document only where it is badly formed"
  const base = foughtDocument();
  assertAdmitted("an Otulina of 1000 minutes", base, (game) => {
    game.run.wrap = { kind: "timed", minutesLeft: 1000 };
  });
  assertAdmitted("blows of an Otulina without „Druga skóra”", base, (game) => {
    game.run.wrap = { kind: "lasting", blowsLeft: 2 };
  });
});

// Catches a load that judges the turns of a fight by what the data of the actions, the branches and the
// creatures give today: the damage of a dodge without „Kontra”, a lost turn without „Zawierucha”, a blow
// beyond the wolf's sequence, a spell a branch opens without the branch, damage of „Podmuch”, which the data
// give none, and the mark of a refill on an action the data give no item.
test("turns of a fight that today's actions and branches would not give load as they stand", () => {
  // decision: D-213 "The load refuses a document only where it is badly formed"
  const base = foughtDocument();
  assertAdmitted("a dodge dealing 3 without „Kontra”", base, (game) => {
    const avoided = turnsOf(game).find((turn) => turn.creatureAction.missed);
    avoided.creatureAction.defence.damage = 3;
  });
  assertAdmitted("a turn the wolf lost without „Zawierucha”", base, (game) => {
    Object.assign(turnsOf(game)[0], {
      announced: null,
      defends: false,
      creatureAction: { kind: "lost" },
    });
  });
  assertAdmitted("a blow the wolf's sequence does not hold", base, (game) => {
    turnsOf(game)[0].announced = 9;
  });
  assertAdmitted("„Zawierucha” without its branch", base, (game) => {
    firstTurnActs(game, { kind: "gale" });
  });
  assertAdmitted("„Podmuch” dealing 4", base, (game) => {
    firstTurnActs(game, { kind: "gust" }, { damage: 4 });
  });
  assertAdmitted("a kick marked as a refill", base, (game) => {
    firstTurnActs(game, { kind: "kick" }, { refill: true });
  });
});

// Catches a load that refuses what only a skill the map suppresses gives there: practice in it, its Otulina,
// its action going on, its fires, its minutes counted, its turn in a fight and a flight no action left there
// gives.
test("on Martwa strefa, what only a suppressed skill gives loads as it stands", () => {
  // decision: D-213 "The load refuses a document only where it is badly formed"
  const base = deadZoneDocument();
  assertAdmitted("practice of „Iskra” gathered there", base, (game) => {
    game.run.practice = { sparkSpell: 3 };
  });
  assertAdmitted("an Otulina there", base, (game) => {
    game.run.wrap = { kind: "timed", minutesLeft: 10 };
  });
  assertAdmitted("„Otul” going on there", base, (game) => {
    game.run.current = {
      activity: { kind: "rule", ruleId: 1, action: { kind: "wrap" } },
      startMinute: 0,
      endMinute: 5,
      stepTo: null,
    };
  });
  assertAdmitted(
    "a campfire burning and a stick burning there",
    base,
    (game) => {
      const { at } = game.run.character;
      game.run.campfires = [
        { at, minutesLeft: 10, emberMinutesLeft: 0, embersUsed: false },
      ];
      game.run.burningItems = [{ item: "stick", at, minutesLeft: 3 }];
    },
  );
  assertAdmitted("5 minutes counted to „Otul” there", base, (game) => {
    game.run.minute = 5;
    game.run.minutesByAction.wrap = 5;
  });
  const fight = foughtDocument().game.run.lastCombat;
  assertAdmitted("a turn of „Iskra” there", base, (game) => {
    game.run.lastCombat = structuredClone(fight);
    firstTurnActs(game, { kind: "spark" }, { damage: 6 });
  });
  assertAdmitted("a flight there", base, (game) => {
    game.run.lastCombat = structuredClone(fight);
    // The flight ends the fight before the creature acts.
    const turn = game.run.lastCombat.result.exchanges.at(-1);
    turn.creatureAction = null;
    turn.characterAction = {
      ruleId: 1,
      action: { kind: "gust" },
      refill: false,
      damage: 0,
      creatureHealth: 24,
      characterHealth: game.run.body.health,
      broke: false,
      missed: false,
      reaction: null,
    };
    game.run.lastCombat.result.outcome = "characterFled";
  });
});

// Catches a load that holds the entries a map run was entered with to the order of the data's items.
test("entries of the backpack out of the data's order load as they stand", () => {
  // decision: D-213 "The load refuses a document only where it is badly formed"
  assertAdmitted(
    "the berry before the stick, which the data list first",
    foughtDocument(),
    (game) => {
      game.run.enteredWith = [
        { item: "berry", count: 1 },
        { item: "stick", count: 1 },
      ];
    },
  );
});

// Catches a load that reads a saved program's condition by the editor's range and step of its number in
// today's data: „Przedmiot poniżej” takes 0 to 50 and „Sytość poniżej” whole numbers there.
test("a saved program whose condition numbers lie beyond today's range or step loads as it stands", () => {
  // decision: D-213 "The load refuses a document only where it is badly formed"
  // decision: D-376 "A number that a stored program already holds is read by the program check as the load of a saved game state reads it (D-213), as any finite number kept as it stands, whether the load reads it or an edit leaves it as it was, an edit leaving a number as it was where the program before the edit holds that number in a condition of the same kind; a number the player writes or changes meets the range and the step above"
  const base = teamDocument();
  const withCondition = (condition) => (game) => {
    game.programs[0].program = programFromRules({
      condition,
      action: { kind: "explore" },
    });
  };
  assertAdmitted(
    "„Przedmiot poniżej” of 80",
    base,
    withCondition({ kind: "itemBelow", item: "berry", value: 80 }),
  );
  assertAdmitted(
    "„Sytość poniżej” of 37.5",
    base,
    withCondition({ kind: "satietyBelow", value: 37.5 }),
  );
});

/** A program of two rules: „Przedmiot poniżej” of `value` and then the explore of `last`. */
const beyondRange = (value, last = { kind: "explore" }) =>
  programFromRules(
    {
      condition: { kind: "itemBelow", item: "berry", value },
      action: { kind: "gather", resource: "berry" },
    },
    { condition: { kind: "always" }, action: last },
  );

/** The game state a document loads into, asserted to load. */
function loaded(document) {
  const result = loadSavedGame(structuredClone(document));
  assert.equal(result.ok, true, "precondition: the document loads");
  return result.state;
}

// Catches an edit of a loaded program that reads its untouched condition by today's range and throws,
// and one that lets the player write a number beyond the range: the condition the edit leaves as it was
// is read as the load reads it, and a number the edit writes as the editor reads it (D-376).
test("a loaded program with a condition beyond today's range takes an edit of another rule, and refuses that condition edited beyond the range", () => {
  // decision: D-376 "A number that a stored program already holds is read by the program check as the load of a saved game state reads it (D-213), as any finite number kept as it stands, whether the load reads it or an edit leaves it as it was, an edit leaving a number as it was where the program before the edit holds that number in a condition of the same kind; a number the player writes or changes meets the range and the step above"
  const document = changed(teamDocument(), (game) => {
    game.programs[0].program = beyondRange(80);
  });
  const state = loaded(document);
  const id = state.programs[0].id;
  const wandering = beyondRange(80, { kind: "wander" });
  const edited = editProgram(state, id, wandering).state;
  assert.deepEqual(edited.programs[0].program, wandering, "on the list");
  const kept = setProgram(state, wandering).state;
  assert.deepEqual(
    kept.programs[0].program,
    wandering,
    "as the team's program",
  );
  assert.throws(
    () => editProgram(state, id, beyondRange(90, { kind: "wander" })),
    ProgramCheckError,
    "the condition edited to 90 on the list",
  );
  assert.throws(
    () => setProgram(state, beyondRange(90, { kind: "wander" })),
    ProgramCheckError,
    "the condition edited to 90 as the team's program",
  );
});

// Catches an edit of the copy of a map run that reads its untouched condition by today's range and throws.
test("the copy of a loaded map run with a condition beyond today's range takes an edit of another rule, and refuses that condition edited beyond the range", () => {
  // decision: D-376 "A number that a stored program already holds is read by the program check as the load of a saved game state reads it (D-213), as any finite number kept as it stands, whether the load reads it or an edit leaves it as it was, an edit leaving a number as it was where the program before the edit holds that number in a condition of the same kind; a number the player writes or changes meets the range and the step above"
  const document = changed(foughtDocument(), (game) => {
    game.run.copy.program = beyondRange(80);
    game.ruleCounts = { 1: 0, 2: 0 };
  });
  const state = loaded(document);
  const wandering = beyondRange(80, { kind: "wander" });
  const edited = setProgram(state, wandering).state;
  assert.deepEqual(edited.run.copy.program, wandering, "the copy");
  assert.throws(
    () => setProgram(state, beyondRange(90, { kind: "wander" })),
    ProgramCheckError,
    "the copy's condition edited to 90",
  );
});
