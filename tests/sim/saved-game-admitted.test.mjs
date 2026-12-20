// A well-formed saved document that today's rules and data of the game would not make loads as it stands
// (D-213): the load refuses only a badly formed document, and the simulation keeps the limits of the balance
// data at the move (D-386). Each case takes a document the game's own functions wrote — Ala created in a game
// that knows everything, sent to Las with a fight of the wolf resolved, sent to Martwa strefa, whose data
// suppress every spell tree of the mage, or put into an earning loop — and changes one value of a copy to a
// number above a limit of the data or to a state that only a rule of today forbids; the document keeps every
// key, type, range, identifier and reference, so the load gives back exactly the game it holds. The numbers
// above the limits are far above them: the chest takes 60 pieces, a stick withstands its blows of the data,
// nature energy tops at 100, an Otulina lasts at most 130 minutes, and the team has 3 uses of its
// resurrection.
import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import {
  advanceMinutes,
  createCharacter,
  send,
  setPaused,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { startLoop } from "../../dist/browser/sim/loop.js";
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

/** The document of Ala in an earning loop on Las, three game minutes in. */
function loopDocument() {
  let state = completedByAll(ala(["forestEdge", "forest"]));
  state = startLoop(state, FOREST, REAL_MS).state;
  return documentOf(advanceMinutes(state, 3).state);
}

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

/** The first turn of the fight, its action of the character replaced by `action` with `more`. */
function firstTurnActs(game, action, more = {}) {
  const [turn] = turnsOf(game);
  turn.characterAction = {
    ...turn.characterAction,
    action,
    damage: 0,
    ...more,
  };
}

/** A tile of the document's map run at two steps or more from its character, by the axial distance. */
function farTile(game) {
  const { at } = game.run.character;
  const distance = (a, b) =>
    (Math.abs(a.q - b.q) +
      Math.abs(a.r - b.r) +
      Math.abs(a.q + a.r - b.q - b.r)) /
    2;
  const tile = game.run.tiles.find((each) => distance(each.at, at) >= 2);
  assert.ok(tile, "precondition: the map has a tile two steps away");
  return tile.at;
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
// practice, the level of a branch's tier or the trees the Understanding holds.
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
  assertAdmitted("a rank in a tree the Understanding lacks", base, (game) => {
    game.team.characters[0].skills.dodging.ranks = { counter: 1 };
    game.understanding.trees = game.understanding.trees.filter(
      (tree) => tree !== "dodging",
    );
    game.knowledgeSeen.trees = 0;
  });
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

// Catches a load that judges the turns of a fight by what the actions and the branches do today: the damage
// of „Odskocz” without „Kontra”, the mage first without „Rozbłysk”, a lost turn without „Zawierucha”, a spell
// a branch opens without the branch, damage of an action that deals none, the mark of a refill or of a broken
// weapon on an action that has neither, and a turn with no action of the creature that does not end the fight.
test("turns of a fight that today's actions and branches would not give load as they stand", () => {
  // decision: D-213 "The load refuses a document only where it is badly formed"
  const base = foughtDocument();
  assert.ok(
    turnsOf(base.game).length >= 2,
    "precondition: the fight has two turns",
  );
  assertAdmitted("a dodge dealing 3 without „Kontra”", base, (game) => {
    turnsOf(game)[0].characterAction.damage = 3;
  });
  assertAdmitted("the mage first without „Rozbłysk”", base, (game) => {
    game.run.lastCombat.result.characterFirst = true;
  });
  assertAdmitted("a turn the wolf lost without „Zawierucha”", base, (game) => {
    turnsOf(game)[0].creatureAction = { kind: "lost" };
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
  assertAdmitted("a kick marked as breaking a weapon", base, (game) => {
    firstTurnActs(game, { kind: "kick" }, { broke: true });
  });
  assertAdmitted("a first turn with no action of the wolf", base, (game) => {
    turnsOf(game)[0].creatureAction = null;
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
      game.run.campfires = [{ at, minutesLeft: 10 }];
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
    game.run.lastCombat.result.outcome = "characterFled";
  });
});

// Catches a load that holds a map run, an earning loop or the report to the order and the sums today's rules
// give: the entries of the backpack in the data's order, the deposit within the frozen bring plan, a move to a
// neighbouring tile, an earning loop on a map its character completed and a line of the report with a minute.
test("records that today's rules would not write load as they stand", () => {
  // decision: D-213 "The load refuses a document only where it is badly formed"
  const fought = foughtDocument();
  assertAdmitted(
    "entries of the backpack out of the data's order",
    fought,
    (game) => {
      game.run.enteredWith = [
        { item: "berry", count: 1 },
        { item: "stick", count: 1 },
      ];
    },
  );
  assertAdmitted("a deposit the bring plan does not hold", fought, (game) => {
    game.solvedMaps = [...game.solvedMaps, "forest"];
    game.team.characters[0].completedMaps = [...game.solvedMaps];
    game.run.completion = { minute: game.run.minute };
    game.run.current = null;
    game.run.bringPlan = [];
    game.run.deposited = [{ item: "berry", count: 4 }];
  });
  assertAdmitted("a move to a tile two steps away", fought, (game) => {
    game.run.current = {
      activity: { kind: "rule", ruleId: 1, action: { kind: "wander" } },
      startMinute: 0,
      endMinute: 5,
      stepTo: farTile(game),
    };
  });
  assertAdmitted(
    "an earning loop on a map its character has not completed",
    loopDocument(),
    (game) => {
      game.team.characters[0].completedMaps = ["forestEdge"];
    },
  );
  assertAdmitted(
    "an open line of the report with no minute",
    teamDocument(),
    (game) => {
      game.awayReport = [
        {
          characterId: 1,
          minutes: 0,
          chest: {},
          resurrectionUsed: false,
          stop: null,
        },
      ];
    },
  );
});
