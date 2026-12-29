// The one entry of the reader of saved game states (D-206, D-213): which documents it carries, what the
// joints of its units keep, pay, give back and name, and the invariant of the whole reader.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import {
  carriedSave,
  FIRST_CARRIED_VERSION,
} from "../../dist/browser/sim/carried-save.js";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import {
  CONDITIONS,
  CONNECTIVES,
} from "../../dist/browser/sim/data/conditions.js";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { GEAR_PLACES } from "../../dist/browser/sim/data/gear.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { BRANCHES, SKILLS } from "../../dist/browser/sim/data/skills.js";
import { emptyProgram } from "../../dist/browser/sim/programs.js";
import {
  loadSavedGame,
  SAVED_GAME_VERSION,
  savedGame,
} from "../../dist/browser/sim/saved-game.js";
import {
  DOCUMENT,
  HEADQUARTERS,
  HOSTILE_VALUES,
  placesIn,
} from "./saved-game-fixture.mjs";

/** The real moment of the carrying, after the save of every document here. */
const NOW = 1_760_000_100_000;
const MAX = Number.MAX_SAFE_INTEGER;

/**
 * Two full documents as version 24 wrote them, frozen from the test of the load of that version: they
 * keep that shape whatever the current one becomes, which `older` cannot.
 */
const VERSION_24 = JSON.parse(
  readFileSync(
    new URL("./saved-game-version-24.json", import.meta.url),
    "utf8",
  ),
);

/** A copy of the game of `document` under version 25 with `change` applied to it. */
function older(document, change = () => {}) {
  const copy = structuredClone(document);
  copy.version = 25;
  change(copy.game);
  return copy;
}

/** What the carrying of `document` gives, which the case takes as carried. */
function carried(document, source) {
  const answer = carriedSave(document, NOW, source);
  assert.equal(answer.kind, "carried");
  return answer;
}

/** `HEADQUARTERS`, Ala in her loop, with `change` applied to its game, carried. */
const fromLoop = (change) => carried(older(HEADQUARTERS, change));
/** `DOCUMENT`, Ala on the manual run and Ola in a loop, with `change` applied to its game, carried. */
const fromRun = (change) => carried(older(DOCUMENT, change));

/** The game with Ala alone at the headquarters, no outing and an empty chest, changed by `change`. */
const fromHome = (change = () => {}, source) =>
  carried(
    older(HEADQUARTERS, (game) => {
      game.loops = {};
      game.team.chest.pieces = {};
      const [ala] = game.team.characters;
      ala.changedSlots = [];
      change(game, ala);
    }),
    source,
  );

const club = (damage) => ({
  kind: "club",
  numbers: { damage, blows: 20 },
  wear: 1,
});

const byName = (state, name) =>
  state.team.characters.find((character) => character.name === name);

const lossesOf = (report, kind) =>
  report.lost.filter((loss) => loss.kind === kind);

/** Former names made up beside today's data. */
const formerly = (rows) => ({
  today: {
    actions: ACTIONS,
    conditions: CONDITIONS,
    connectives: CONNECTIVES,
    gearPlaces: GEAR_PLACES,
    items: ITEMS,
    skills: SKILLS,
    branches: BRANCHES,
    maps: MAPS,
    creatures: CREATURES,
    archetypes: ARCHETYPES,
  },
  former: {
    actions: {},
    conditions: {},
    connectives: {},
    gearPlaces: {},
    items: {},
    skills: {},
    branches: {},
    maps: {},
    creatures: {},
    archetypes: {},
    ...rows,
  },
});

test("the full document of the current version, carried, keeps the characters and the programs and reports the outing ended", () => {
  // decision: D-206 "A saved game state of an older version, from 24 up, is carried into the game in parts, for every player: a reader of its own, beside the load, puts what it understands into a new game, passes over the rest and names to the player what was lost (D-96)"
  // decision: D-213 "The load stays as strict as above and is the last gate of every game the reader makes"
  // decision: D-546 "The manual map run and the earning loops of a carried game (D-206) end: every character gets its gear back as at the end of a map run"
  const { state, report } = carried(DOCUMENT);
  assert.deepEqual(
    state.team.characters.map(({ id, name, archetypeId }) => [
      id,
      name,
      archetypeId,
    ]),
    [
      [1, "Ala", "elementalMage"],
      [2, "Ola", "elementalMage"],
      [3, "Ewa", "craftsman"],
      [4, "Ula", "cook"],
    ],
  );
  assert.deepEqual(
    state.programs.map(({ id, name, contentRevision }) => [
      id,
      name,
      contentRevision,
    ]),
    [
      [1, "Program", 0],
      [3, "Las nocą", 0],
      [4, "Trzy czasowniki", 0],
      [5, "Obóz", 0],
      [6, "Program 2 (z wyprawy)", 0],
    ],
  );
  assert.deepEqual(
    state.programs[1].program,
    DOCUMENT.game.programs[1].program,
  );
  assert.equal(state.nextProgramId, 7);
  assert.equal(state.run, null);
  assert.deepEqual(state.loops, {});
  // The loop's waiting 12 and 30 and the 2 of its run going on; the manual run pays nothing.
  assert.equal(byName(state, "Ola").skills.exploration.practice, 14);
  assert.equal(byName(state, "Ola").skills.smallItemGathering.practice, 30);
  assert.equal(byName(state, "Ala").skills.exploration.practice, 50);
  // The chest's 2 sticks, 10 of the manual backpack and 3 of the loop's.
  assert.equal(state.team.chest.pieces.stick, 15);
  // The chest's club, the one of the slot Ola changed and the one of the manual backpack, each once.
  assert.equal(state.team.chest.pieces.club, 3);
  assert.deepEqual(
    state.team.chestPieces
      .filter(({ kind }) => kind === "club")
      .map(({ numbers }) => numbers.damage),
    [11, 14, 13],
  );
  assert.deepEqual(report, {
    rescued: true,
    outingEnded: true,
    emptiedTrees: [],
    lost: [],
    programsWithGone: ["Las nocą", "Trzy czasowniki", "Program 2 (z wyprawy)"],
    programsPassedOver: [],
    passedOverWords: { mageWord: "mag", makerWord: "rzemieślnik" },
    keptProgram: "Program 2 (z wyprawy)",
  });
});

test("the same rule of making a club is named only in a document from before version 27", () => {
  // decision: D-563 "The last sentence of the notice of such a game, standing only where a program of the player's list holds a rule „Wytwórz” of a thing the craftsman alone makes or a rule „Napraw”"
  // The mage passes over the craftsman's rules from version 27 on (D-563): the current version's save
  // gets no sentence about them, and the same save read as version 26 names its programs.
  const document = structuredClone(DOCUMENT);
  for (const { program } of document.game.programs)
    for (const group of program.groups)
      for (const rule of group.rules)
        if (rule.action.kind === "craft" && rule.action.item === "bandage")
          rule.action = { kind: "craft", item: "club" };
  assert.deepEqual(carried(document).report.programsPassedOver, []);
  assert.notDeepEqual(
    carried({ ...document, version: 26 }).report.programsPassedOver,
    [],
  );
});

test("only a document from version 24 up to the current one, with a plain object as its game, is carried", () => {
  // invariant: save-version
  const answer = (document) => carriedSave(document, NOW).kind;
  const { game } = HEADQUARTERS;
  assert.equal(FIRST_CARRIED_VERSION, 24);
  assert.equal(answer({ version: 23, game }), "tooOld");
  assert.equal(answer({ version: 24, game }), "carried");
  assert.equal(answer({ version: SAVED_GAME_VERSION, game }), "carried");
  assert.equal(
    answer({ version: SAVED_GAME_VERSION + 1, game }),
    "notReadable",
  );
  for (const document of [
    null,
    "x",
    [],
    { game },
    { version: "25", game },
    { version: 24.5, game },
    { version: 25 },
    { version: 25, game: null },
    { version: 25, game: [] },
  ])
    assert.equal(answer(document), "notReadable", JSON.stringify(document));
});

test("a document of the true shape of version 24 is carried with no loss but that of the gone skill practised, what that version did not have named as none", () => {
  // decision: D-206 "A saved game state of an older version, from 24 up, is carried into the game in parts, for every player: a reader of its own, beside the load, puts what it understands into a new game, passes over the rest and names to the player what was lost (D-96)"
  // Ala had practice of the gone skill on the manual run, and none at the headquarters.
  const lost = {
    onManualRun: [
      {
        kind: "skill",
        name: "Wytwarzanie prostych narzędzi",
        of: "Ala",
        count: 1,
      },
    ],
    atHeadquarters: [],
  };
  for (const [name, document] of Object.entries(VERSION_24)) {
    assert.equal(document.version, 24);
    const { state, report } = carried(document);
    assert.deepEqual(report.lost, lost[name], name);
    assert.equal(state.team.characters[0].name, "Ala");
    assert.deepEqual(state.understanding.archetypes, ["elementalMage"]);
  }
});

test("a list of the Understanding its version had, or one there in a shape nobody can read, is still named", () => {
  const { atHeadquarters } = VERSION_24;
  const lostAfter = (change) => {
    const document = structuredClone(atHeadquarters);
    change(document);
    return carried(document).report.lost;
  };
  for (const change of [
    (document) => (document.version = 25),
    (document) => (document.game.understanding.archetypes = 5),
    (document) => delete document.game.understanding.creatures,
    (document) => delete document.game.understanding,
  ])
    assert.deepEqual(lostAfter(change), [
      { kind: "part", name: "Wiedza", count: 1 },
    ]);
});

test("a game of an older version is carried and one of the current version rescued, an outing told only where one went on", () => {
  assert.equal(fromHome().report.rescued, false);
  assert.equal(fromHome().report.outingEnded, false);
  assert.equal(fromLoop(() => {}).report.outingEnded, true);
  const settled = fromRun((game) => {
    game.loops = {};
    game.run.death = { minute: 212, cause: "cold" };
    game.run.deathSettlement = { kind: "noPractice" };
  });
  assert.equal(settled.report.outingEnded, false);
});

test("a carried game is made, and saved, at the moment of its carrying, and its document stays as it was", () => {
  // decision: D-04 "A carried game (D-206) takes the moment of its carrying"
  const before = structuredClone(DOCUMENT);
  const { state } = carried(DOCUMENT);
  assert.equal(state.madeAtMs, NOW);
  assert.equal(state.saveTimeMs, NOW);
  assert.deepEqual(DOCUMENT, before);
});

test("gear of a slot the data no longer has reaches the chest once, though the character and its loop both hold it", () => {
  const { state } = fromLoop((game) => {
    const [ala] = game.team.characters;
    const worn = game.loops[1].run.character;
    for (const one of [ala, worn]) {
      one.gear.belt = "club";
      one.gearPieces.belt = club(17);
      one.gear.tail = "bandage";
    }
  });
  assert.equal(state.team.chest.pieces.club, 1);
  assert.deepEqual(state.team.chestPieces, [club(17)]);
  assert.equal(state.team.chest.pieces.bandage, 1);
});

test("gear of a gone slot the player changed during the loop reaches the chest beside the gear of the loop", () => {
  const { state } = fromLoop((game) => {
    const [ala] = game.team.characters;
    ala.gear.belt = "bandage";
    ala.changedSlots.push("belt");
    game.loops[1].run.character.gear.belt = "stone";
  });
  assert.equal(state.team.chest.pieces.bandage, 1);
  assert.equal(state.team.chest.pieces.stone, 1);
});

test("an unknown item the character and its outing both hold is named once", () => {
  for (const wear of [fromLoop, fromRun]) {
    const { report } = wear((game) => {
      const held = game.run ?? game.loops[1].run;
      for (const one of [game.team.characters[0], held.character])
        one.gear.legs = "oldBoots";
    });
    assert.deepEqual(lossesOf(report, "item"), [
      { kind: "item", name: "oldBoots", count: 1 },
    ]);
  }
});

test("a run that ended with its end settled names no gear a second time and gives nothing back", () => {
  const { state, report } = fromRun((game) => {
    game.loops = {};
    game.run.completion = { minute: 212 };
    game.run.completionSettlement = { kind: "resurrectionReady" };
    for (const one of [game.team.characters[0], game.run.character])
      one.gear.legs = "oldBoots";
  });
  assert.deepEqual(lossesOf(report, "item"), [
    { kind: "item", name: "oldBoots", count: 1 },
  ]);
  assert.equal(state.team.chest.pieces.stick, 2);
  assert.equal(byName(state, "Ala").gear.secondHand, "hideShield");
});

test("a death or a completion already settled spends and returns no use of the resurrection again", () => {
  for (const [end, settlement] of [
    ["death", "deathSettlement"],
    ["completion", "completionSettlement"],
  ]) {
    const { state } = fromRun((game) => {
      game.loops = {};
      game.team.resurrectionUsesSpent = 2;
      game.run[end] = { minute: 212 };
      game.run[settlement] = { kind: "noPractice" };
    });
    assert.equal(state.team.resurrectionUsesSpent, 2, end);
  }
});

test("a last used program and a counter above the numbers in use are kept, and a manual run alone tells of its end", () => {
  const home = fromHome((game) => {
    game.mapPrograms = { 1: 1 };
    game.nextCharacterId = 9;
    game.nextProgramId = 12;
  }).state;
  assert.deepEqual(home.mapPrograms, { 1: 1 });
  assert.equal(home.nextCharacterId, 9);
  assert.equal(home.nextProgramId, 12);
  const manual = fromRun((game) => {
    game.loops = {};
  });
  assert.equal(manual.report.outingEnded, true);
});

test("a lost character's gear reaches the chest once, from its loop, with the loop's backpack and no practice", () => {
  // decision: D-546 "An outing of a character that was itself lost gives its gear and its backpack to the chest and pays no practice"
  const { state, report } = fromLoop((game) => {
    const [ala] = game.team.characters;
    ala.archetypeId = "druid";
    ala.gear = { ...ala.gear, mainHand: "stick", head: null, pocket1: null };
    ala.gearPieces.mainHand = null;
    ala.changedSlots = [];
  });
  assert.deepEqual(state.team.characters, []);
  // One stick of the hand and three of the backpack.
  assert.equal(state.team.chest.pieces.stick, 4);
  assert.deepEqual(report.lost, [{ kind: "character", name: "Ala", count: 1 }]);
});

test("a character whose number is too great to hand out the next keeps no gear its untied loop gave to the chest", () => {
  const { state } = fromLoop((game) => {
    const [ala] = game.team.characters;
    ala.id = MAX;
    ala.changedSlots = [];
    game.loops = { [MAX]: game.loops[1] };
    game.loops[MAX].run.character.id = MAX;
    game.nextCharacterId = MAX;
  });
  const [ala] = state.team.characters;
  assert.equal(ala.id, 1);
  assert.equal(state.nextCharacterId, 2);
  assert.equal(ala.gear.mainHand, null);
  assert.equal(ala.skills.exploration.practice, 0);
  assert.equal(state.team.chest.pieces.stick, 4);
});

test("of two characters of one number the loop is of the one still carried, and the lost one's gear reaches the chest", () => {
  // Carried under today's archetype, and under a former one that the data renamed to it (D-549).
  const source = formerly({
    archetypes: { oldMage: { became: "elementalMage" } },
  });
  for (const archetypeId of ["elementalMage", "oldMage"]) {
    const document = older(HEADQUARTERS, (game) => {
      const [ala] = game.team.characters;
      const druid = { ...structuredClone(ala), archetypeId: "druid" };
      druid.gear = { ...druid.gear, mainHand: "stone", pocket1: null };
      druid.gearPieces.mainHand = null;
      druid.changedSlots = [];
      ala.archetypeId = archetypeId;
      ala.changedSlots = [];
      game.team.characters = [druid, ala];
    });
    const { state } = carried(document, source);
    assert.equal(state.team.chest.pieces.stone, 1, archetypeId);
    assert.equal(byName(state, "Ala").gear.mainHand, "stick", archetypeId);
  }
});

test("of two characters of one number both still carried, the loop is of the first, and the second keeps its own gear", () => {
  // decision: D-206 "A bad or unknown value takes with it only the thing it belongs to — a piece, a skill, a program — and not the character that holds it"
  const { state } = fromLoop((game) => {
    const [ala] = game.team.characters;
    ala.changedSlots = [];
    const bea = { ...structuredClone(ala), name: "Bea" };
    bea.gear.mainHand = "club";
    bea.gearPieces.mainHand = club(17);
    game.team.characters = [ala, bea];
  });
  // The loop went out with a stick in the hand.
  assert.equal(byName(state, "Ala").gear.mainHand, "stick");
  assert.equal(byName(state, "Bea").gear.mainHand, "club");
  assert.deepEqual(byName(state, "Bea").gearPieces.mainHand, club(17));
});

test("a loop is of the character its key names, or its run where the key names none, so no gear is doubled", () => {
  const beltsAfter = (change) =>
    fromLoop((game) => {
      const [ala] = game.team.characters;
      for (const one of [ala, game.loops[1].run.character])
        one.gear.belt = "stone";
      change(game);
    }).state.team.chest.pieces.stone;
  assert.equal(
    beltsAfter((game) => {
      game.loops[1].run.character.id = "x";
    }),
    1,
  );
  assert.equal(
    beltsAfter((game) => {
      game.loops = { x: game.loops[1] };
    }),
    1,
  );
});

test("a slot an outing gives a piece alone for keeps that piece once, in the chest", () => {
  const { state } = fromLoop((game) => {
    game.team.characters[0].changedSlots = [];
    const worn = game.loops[1].run.character;
    delete worn.gear.mainHand;
    worn.gearPieces.mainHand = club(17);
  });
  assert.equal(state.team.characters[0].gear.mainHand, null);
  assert.deepEqual(state.team.chestPieces, [club(17)]);
});

test("gear the player changed stays on the character alone where the outing's gear cannot be read", () => {
  const { state } = fromLoop((game) => {
    delete game.loops[1].run.character.gear;
    delete game.loops[1].run.character.gearPieces;
  });
  assert.equal(state.team.characters[0].gear.mainHand, "club");
  assert.deepEqual(state.team.chestPieces, []);
});

test("a character both on the manual run and in a loop takes its loop's gear, and the run's goes to the chest", () => {
  const { state } = fromRun((game) => {
    game.loops = { 1: game.loops[2] };
    game.loops[1].run.character.id = 1;
  });
  const ala = byName(state, "Ala");
  assert.equal(ala.gear.mainHand, "club");
  assert.equal(ala.gearPieces.mainHand.numbers.damage, 14);
  // The stick of the run's hand beside the chest's 2 and the 10 and 3 of the backpacks.
  assert.equal(state.team.chest.pieces.stick, 16);
  // The chest's one, and two of the run's pockets and one of its backpack.
  assert.equal(state.team.chest.pieces.bandage, 4);
  assert.equal(ala.skills.exploration.practice, 64);
});

test("an outing whose gear and wear cannot be read leaves the character's own, and an unread backpack is named", () => {
  const { state, report } = fromLoop((game) => {
    const [ala] = game.team.characters;
    ala.changedSlots = [];
    game.loops[1].run.character = { id: 1 };
  });
  const [ala] = state.team.characters;
  assert.equal(ala.gear.mainHand, "club");
  assert.equal(ala.gearPieces.mainHand.wear, 5);
  assert.equal(ala.gear.pocket1, "bandage");
  assert.equal(ala.wear.stick, 5);
  assert.equal(ala.skills.exploration.practice, 14);
  assert.deepEqual(report.lost, [{ kind: "part", name: "Pętle", count: 1 }]);
});

test("a run going on whose backpack cannot be read is named, and its gear still comes back", () => {
  const { state, report } = fromRun((game) => {
    game.run.character.backpackPieces = "x";
  });
  assert.equal(byName(state, "Ala").gear.pocket1, "bandage");
  assert.deepEqual(report.lost, [{ kind: "part", name: "Wyprawa", count: 1 }]);
});

test("a run whose end cannot be read names what it held with the counts, none of it in the chest", () => {
  // decision: D-546 "A manual map run whose end cannot be read is the exception: it gives nothing back, since it may have ended, and what it held that no character wears is named as lost."
  const { state, report } = fromRun((game) => {
    game.loops = {};
    delete game.run.death;
  });
  assert.equal(state.team.chest.pieces.stick, 2);
  // Ten of the backpack; the stick in the hand stays with the character.
  assert.deepEqual(
    lossesOf(report, "item").find(({ name }) => name === ITEMS.stick.name),
    { kind: "item", name: ITEMS.stick.name, count: 10 },
  );
  assert.equal(report.outingEnded, true);
});

test("a first completion not settled gives a use back, and one of a map solved before gives none", () => {
  // decision: D-546 "A manual map run that had already ended in a completion or a death gives nothing back a second time, and a completion or a death not yet settled is settled first, at the moment of the carrying"
  const spentAfter = (solvedMapRun) =>
    fromRun((game) => {
      game.run.completion = { minute: 212 };
      game.run.solvedMapRun = solvedMapRun;
    }).state.team.resurrectionUsesSpent;
  assert.equal(spentAfter(false), 1);
  assert.equal(spentAfter(true), 2);
  assert.equal(spentAfter("x"), 2);
});

test("a death not settled spends the last use and gives the gear back, and with none left takes it, naming nothing", () => {
  const died = (usesSpent) =>
    fromRun((game) => {
      game.loops = {};
      game.team.resurrectionUsesSpent = usesSpent;
      game.run.death = { minute: 212, cause: "cold" };
      game.run.character.gear.belt = "stone";
      game.run.character.gear.legs = "oldBoots";
      game.run.character.backpack.oldNut = 4;
      game.run.character.backpackPieces.push({ kind: "oldAxe" });
    });
  const saved = died(2);
  assert.equal(saved.state.team.resurrectionUsesSpent, 3);
  assert.equal(byName(saved.state, "Ala").gear.mainHand, "stick");
  assert.equal(saved.state.team.chest.pieces.stone, 4);
  assert.equal(saved.state.team.chest.pieces.stick, 2);
  assert.deepEqual(saved.report.lost, [
    { kind: "item", name: "oldBoots", count: 1 },
  ]);
  const taken = died(3);
  const ala = byName(taken.state, "Ala");
  assert.equal(ala.gear.mainHand, null);
  assert.equal(ala.generation, 3);
  assert.equal(ala.skills.exploration.practice, 0);
  assert.equal(taken.state.team.chest.pieces.stone, 3);
  assert.deepEqual(taken.report.lost, []);
});

test("what finds no room in the chest is named with its count, a piece taken off standing before a backpack", () => {
  // decision: D-546 "The chest takes first the gear that finds no place on a character, then the backpack of the manual map run, then those of the loops in the order of the characters"
  const { state, report } = fromLoop((game) => {
    game.team.chest.pieces = { berry: 58 };
    game.loops[1].run.character.gear.belt = "bandage";
    game.team.characters[0].changedSlots = [];
  });
  assert.deepEqual(state.team.chest.pieces, {
    berry: 58,
    bandage: 1,
    stick: 1,
  });
  assert.deepEqual(report.lost, [
    { kind: "item", name: ITEMS.stick.name, count: 2 },
  ]);
});

test("a piece in a slot it does not fit reaches the chest once, in its counts and in its pieces", () => {
  const { state } = fromHome((game, ala) => {
    ala.gear.head = "club";
    ala.gearPieces.head = club(17);
  });
  assert.equal(state.team.chest.pieces.club, 1);
  assert.deepEqual(state.team.chestPieces, [club(17)]);
});

test("a chest beside characters nobody can read is kept, and the team is named", () => {
  const { state, report } = fromHome((game) => {
    game.team.characters = 5;
    game.team.chest.pieces = { stone: 3 };
  });
  assert.deepEqual(state.team.characters, []);
  assert.deepEqual(state.team.chest.pieces, { stone: 3 });
  assert.deepEqual(report.lost, [{ kind: "part", name: "Drużyna", count: 1 }]);
});

test("a flint of the chest of a save of the current version is kept with its uses, its shortening of 0 and its wear", () => {
  // decision: D-469 "The flint is a tool kept piece by piece as the hatchet is"
  // decision: D-121 "The first gathered stone also brings the hatchet, the flint and the pickaxe."
  const { state, report } = carried(structuredClone(DOCUMENT));
  assert.equal(state.team.chest.pieces.flint, 1);
  assert.deepEqual(
    state.team.chestPieces.filter((piece) => piece.kind === "flint"),
    [{ kind: "flint", numbers: { shortening: 0, uses: 18 }, wear: 6 }],
  );
  assert.deepEqual(lossesOf(report, "item"), []);
});

test("a flint of the chest of a save of the current version with a part nobody can read is carried as the club beside it is", () => {
  // decision: D-206 "A saved game state of an older version, from 24 up, is carried into the game in parts, for every player: a reader of its own, beside the load, puts what it understands into a new game, passes over the rest and names to the player what was lost (D-96)"
  // decision: D-469 "The flint is a tool kept piece by piece as the hatchet is"
  const whole = carried(structuredClone(DOCUMENT));
  const damaged = structuredClone(DOCUMENT);
  damaged.game.loops = 5;
  const { state, report } = carried(damaged);
  assert.ok(
    lossesOf(report, "part").some((loss) => loss.name === "Pętle"),
    "precondition: the loops are named",
  );
  // The chest's own pieces come first, in the order of the document; the loops' pieces follow them.
  const own = (game) => game.team.chestPieces.slice(0, 4);
  assert.deepEqual(own(state), own(whole.state));
  assert.deepEqual(
    own(state).map((piece) => piece.kind),
    ["club", "fiberCap", "hideShield", "flint"],
  );
});

test("a damaged flint in the chest is carried as a damaged club is: a wear out of range is kept at 0, a shortening below 0 is lost and named", () => {
  // decision: D-469 "The flint is a tool kept piece by piece as the hatchet is"
  // decision: D-206 "A saved game state of an older version, from 24 up, is carried into the game in parts, for every player: a reader of its own, beside the load, puts what it understands into a new game, passes over the rest and names to the player what was lost (D-96)"
  // The chest's own piece comes first in the list of the chest's pieces, the loops' pieces follow it.
  const chestWith = (piece) => {
    const document = structuredClone(DOCUMENT);
    document.game.team.chestPieces = [piece];
    return carried(document);
  };
  const worn = {
    kind: "flint",
    numbers: { shortening: 0, uses: 18 },
    wear: 99,
  };
  const wornClub = {
    kind: "club",
    numbers: { damage: 11, blows: 19 },
    wear: 99,
  };
  assert.deepEqual(chestWith(worn).state.team.chestPieces[0], {
    ...worn,
    wear: 0,
  });
  assert.deepEqual(chestWith(wornClub).state.team.chestPieces[0], {
    ...wornClub,
    wear: 0,
  });

  const bent = {
    kind: "flint",
    numbers: { shortening: -1, uses: 18 },
    wear: 6,
  };
  const bentClub = {
    kind: "club",
    numbers: { damage: -1, blows: 19 },
    wear: 4,
  };
  for (const piece of [bent, bentClub]) {
    const { state, report } = chestWith(piece);
    assert.ok(
      state.team.chestPieces.every(
        (kept) => !Object.values(kept.numbers).includes(-1),
      ),
      `${piece.kind}: no piece with a number below 0 is carried`,
    );
    assert.deepEqual(
      report.lost.filter((loss) => loss.name === ITEMS[piece.kind].name),
      [{ kind: "item", name: ITEMS[piece.kind].name, count: 1 }],
      piece.kind,
    );
  }
});

test("a save before the flint gives no flint, and none enters the Understanding of a player with stones in the chest", () => {
  // decision: D-121 "The first gathered stone also brings the hatchet, the flint and the pickaxe."
  // decision: D-548 "Carrying adds to the Understanding of the document what a new game holds from its start and what follows from the held itself, again until nothing new comes"
  const { state } = fromHome((game) => {
    game.team.chest.pieces = { stone: 3 };
  });
  assert.equal(state.team.chest.pieces.stone, 3, "precondition: stones held");
  assert.equal(state.team.chest.pieces.flint, undefined);
  assert.ok(!state.understanding.items.includes("flint"));
});

// Catches a carrying that stops completing the Understanding: the tree of a held action stays out,
// though no character practised it.
test("a tree that follows from a held action enters the carried Understanding with no practice in it, not yet seen", () => {
  // decision: D-548 "Carrying adds to the Understanding of the document what a new game holds from its start and what follows from the held itself, again until nothing new comes"
  // decision: D-195 "In a game carried from a saved game state (D-206) a tree enters also as D-548 gives, with no band of a discovery."
  // decision: D-118 "The one exception is the carrying of a saved game state (D-206), which adds to the Understanding, outside play and with no stop of game time, what D-548 gives."
  const { state } = fromHome((game, ala) => {
    game.understanding.actions = ["explore", "gather"];
    game.understanding.trees = [];
    ala.skills = {};
  });
  assert.ok(state.understanding.trees.includes("smallItemGathering"));
  assert.equal(state.knowledgeSeen.trees, 0);
});

test("the archetype of a character and the tree of a skill it practised enter the Understanding, not yet seen", () => {
  // decision: D-548 "It adds as well the archetype of every carried character and the tree of every skill in which such a character has practice or ranks."
  const { state } = fromHome((game, ala) => {
    ala.archetypeId = "craftsman";
    ala.skills = {
      kicking: { practice: 12, ranks: {} },
      dodging: { practice: 0, ranks: { oldStep: 1 } },
    };
  });
  assert.ok(state.understanding.archetypes.includes("craftsman"));
  assert.ok(state.understanding.trees.includes("kicking"));
  assert.ok(state.understanding.trees.includes("dodging"));
  assert.equal(state.understanding.trees.includes("tending"), false);
  assert.equal(state.knowledgeSeen.trees, 0);
});

test("a tree whose branch is gone comes back empty and is named, its practice counted with what the loop pays", () => {
  // decision: D-545 "The practice is counted with what the carrying pays (D-546), a branch that only took another identifier stays bought (D-549), and the notice names each emptied tree with its character (D-96)."
  const { state, report } = fromLoop((game) => {
    const { skills } = game.team.characters[0];
    skills.flameSpell = { practice: 6, ranks: { oldSpark: 1 } };
    // The first tier needs 15; the loop pays 14.
    skills.exploration = { practice: 1, ranks: { practicedStep: 1 } };
  });
  const [ala] = state.team.characters;
  assert.deepEqual(ala.skills.flameSpell, { practice: 6, ranks: {} });
  assert.deepEqual(ala.skills.exploration, {
    practice: 15,
    ranks: { practicedStep: 1 },
  });
  assert.deepEqual(
    report.emptiedTrees.map(({ skill, characterName }) => [
      skill,
      characterName,
    ]),
    [["flameSpell", "Ala"]],
  );
});

/**
 * A copy of `document` with each identifier of the game's data written under a former one, at every
 * place of a full document where the reader looks one up, and the former names that lead each back.
 */
function underFormerNames(document) {
  const rows = {};
  const old = (catalogue, id) => {
    (rows[catalogue] ??= {})[`old-${id}`] = { became: id };
    return `old-${id}`;
  };
  // The campfire is discovered as an item and is none of the data.
  const item = (id) => (Object.hasOwn(ITEMS, id) ? old("items", id) : id);
  const keys = (record, rename) =>
    Object.fromEntries(
      Object.entries(record).map(([key, value]) => [rename(key), value]),
    );
  const skill = (id) => old("skills", id);
  const map = (id) => old("maps", id);

  const element = (held, catalogue) => {
    if (held.gone !== undefined) return;
    if (held.connective !== undefined) {
      held.connective = old("connectives", held.connective);
      for (const part of held.parts) element(part, "conditions");
      return;
    }
    held.kind = old(catalogue, held.kind);
    for (const field of ["item", "resource"])
      if (held[field] !== undefined) held[field] = item(held[field]);
    if (held.place !== undefined) held.place = old("gearPlaces", held.place);
  };
  const program = ({ groups, tripPlan }) => {
    for (const group of groups) {
      element(group.condition, "conditions");
      for (const rule of group.rules) {
        element(rule.condition, "conditions");
        element(rule.action, "actions");
      }
    }
    for (const entry of [...tripPlan.take, ...tripPlan.bring])
      if (entry.item !== undefined) entry.item = item(entry.item);
  };
  const pieces = (list) => {
    for (const piece of list) if (piece) piece.kind = item(piece.kind);
  };
  const outfit = (holder) => {
    for (const [slot, id] of Object.entries(holder.gear))
      if (id !== null) holder.gear[slot] = item(id);
    pieces(Object.values(holder.gearPieces));
  };

  // Through JSON, so that no object stands at two places and is renamed twice.
  const copy = JSON.parse(JSON.stringify(document));
  const { game } = copy;
  for (const saved of game.programs) program(saved.program);
  program(game.run.copy.program);
  program(game.run.copy.base);
  for (const character of game.team.characters) {
    character.archetypeId = old("archetypes", character.archetypeId);
    character.skills = keys(character.skills, skill);
    for (const held of Object.values(character.skills))
      held.ranks = keys(held.ranks, (id) => old("branches", id));
    character.completedMaps = character.completedMaps.map(map);
    outfit(character);
  }
  game.team.chest.pieces = keys(game.team.chest.pieces, item);
  pieces(game.team.chestPieces);
  const loops = Object.values(game.loops);
  for (const loop of loops) loop.practice = keys(loop.practice, skill);
  for (const run of [game.run, ...loops.map((loop) => loop.run)]) {
    run.practice = keys(run.practice, skill);
    outfit(run.character);
    run.character.backpack = keys(run.character.backpack, item);
    pieces(run.character.backpackPieces);
  }
  for (const [list, rename] of Object.entries({
    trees: skill,
    actions: (id) => old("actions", id),
    conditions: (id) => old("conditions", id),
    items: item,
    creatures: (id) => old("creatures", id),
    archetypes: (id) => old("archetypes", id),
  }))
    game.understanding[list] = game.understanding[list].map(rename);
  game.solvedMaps = game.solvedMaps.map(map);
  game.camp.leaveAtLeast = keys(game.camp.leaveAtLeast, item);
  return { document: copy, source: formerly(rows) };
}

test("a full document whose identifiers the data renamed since is carried as the one under today's", () => {
  // decision: D-549 "The reader of D-206 takes an element with such a successor as that successor, following entry after entry to today's data or to a removal, names a removed one by its former name, and names one with no entry by its identifier."
  // The copy of the full document holds unsaved changes and is kept as a program; the second copy
  // holds none, so that its program or its base alone read under a former identifier would differ.
  const changed = structuredClone(DOCUMENT);
  // What the full document lacks: a condition that names a place of the gear.
  changed.game.programs[1].program.groups[0].rules[3].condition = {
    kind: "emptyPlace",
    place: "head",
  };
  const unchanged = structuredClone(changed);
  const { program } = unchanged.game.programs[1];
  unchanged.game.run.copy = {
    program,
    programId: 3,
    deletedName: null,
    base: program,
  };
  for (const [document, kept] of [
    [changed, "Program 2 (z wyprawy)"],
    [unchanged, null],
  ]) {
    const expected = carried(document);
    assert.deepEqual(expected.report.lost, [], "precondition: nothing is lost");
    assert.equal(expected.report.keptProgram, kept, "precondition: the copy");
    const renamed = underFormerNames(document);
    assert.deepEqual(carried(renamed.document, renamed.source), expected);
  }
});

test("practice that waits under a skill's former identifier is paid with that under today's", () => {
  // decision: D-546 "The manual map run and the earning loops of a carried game (D-206) end: every character gets its gear back as at the end of a map run, the contents of each backpack go to the chest as far as it has room, whatever the trip plan and the map's exit cap give, and each loop pays the practice waiting in it, that of its map run going on included"
  const { state } = carried(
    older(HEADQUARTERS, (game) => {
      game.team.characters[0].skills.exploration.practice = 1;
      game.loops[1].practice = { exploration: 4, oldExploration: 2 };
      game.loops[1].run.practice = {};
    }),
    formerly({ skills: { oldExploration: { became: "exploration" } } }),
  );
  assert.equal(state.team.characters[0].skills.exploration.practice, 7);
});

test("a gone discovery is lost and named and lowers what was seen by itself alone, the campfire staying", () => {
  const { state, report } = fromHome((game) => {
    game.understanding.items = [
      "oldNut",
      "campfire",
      "campfire",
      "stick",
      "oldRope",
    ];
    game.knowledgeSeen.items = 3;
  });
  assert.deepEqual(state.understanding.items, ["campfire", "stick"]);
  assert.equal(state.knowledgeSeen.items, 1);
  assert.deepEqual(report.lost, [
    { kind: "discovery", name: "oldNut", count: 1 },
    { kind: "discovery", name: "oldRope", count: 1 },
  ]);
});

/** The loss of simple tools as the notice names it, for the character `of`. */
const toolsLost = (of) => ({
  kind: "skill",
  name: "Wytwarzanie prostych narzędzi",
  of,
  count: 1,
});

test("a gone skill is named only where practice in it is lost, an unreadable practice among it", () => {
  // decision: D-563 "A game carried (D-206) from a version whose data hold „Wytwarzanie prostych narzędzi” loses the practice of that character skill and the branches bought in it"
  const lostWith = (entry) =>
    fromHome((game, ala) => {
      ala.skills.toolmaking = entry;
    }).report.lost;
  assert.deepEqual(lostWith({ practice: 0, ranks: {} }), []);
  assert.deepEqual(lostWith({ practice: 1, ranks: {} }), [toolsLost("Ala")]);
  assert.deepEqual(lostWith({ practice: "x", ranks: {} }), [toolsLost("Ala")]);
});

test("a gone skill's practice waiting at a loop is lost and named, of a map run that ended in it not", () => {
  const lostWith = (change) =>
    fromLoop((game) => {
      const [ala] = game.team.characters;
      ala.skills.toolmaking = { practice: 0, ranks: {} };
      change(game.loops[ala.id]);
    }).report.lost;
  assert.deepEqual(
    lostWith(() => {}),
    [],
  );
  assert.deepEqual(
    lostWith((loop) => (loop.practice.toolmaking = 2)),
    [toolsLost("Ala")],
  );
  assert.deepEqual(
    lostWith((loop) => (loop.run.practice.toolmaking = 1)),
    [toolsLost("Ala")],
  );
  assert.deepEqual(
    lostWith((loop) => {
      loop.run.practice.toolmaking = 1;
      loop.run.death = { minute: 1, cause: "cold" };
    }),
    [],
  );
});

test("a gone skill's practice both at the character and waiting at its loop is named once", () => {
  // decision: D-563 "A game carried (D-206) from a version whose data hold „Wytwarzanie prostych narzędzi” loses the practice of that character skill and the branches bought in it, and the notice of D-96 names the skill among the lost things once for each mage that had practice in it"
  const { report } = fromLoop((game) => {
    const [ala] = game.team.characters;
    ala.skills.toolmaking = { practice: 3, ranks: {} };
    game.loops[ala.id].practice.toolmaking = 2;
  });
  assert.deepEqual(report.lost, [toolsLost("Ala")]);
});

// Catches an identifier of a tree that no version of the data named dropped with no word, and the tree
// of a removed skill named for itself.
test("a tree of the Understanding that no version of the data named is lost and named, a removed skill's tree is not", () => {
  const { state, report } = fromHome((game) => {
    game.understanding.trees = ["toolmaking", "stargazing"];
  });
  assert.deepEqual(report.lost, [
    { kind: "discovery", name: "stargazing", count: 1 },
  ]);
  assert.equal(state.understanding.trees.includes("stargazing"), false);
});

test("a death not settled that takes all practice leaves none of a gone skill for the carrying to lose", () => {
  const diedWith = (usesSpent) =>
    fromRun((game) => {
      game.loops = {};
      game.team.resurrectionUsesSpent = usesSpent;
      game.team.resurrectionNextReturnAtMs = NOW + 1000;
      game.team.characters[0].skills.toolmaking = { practice: 5, ranks: {} };
      game.run.death = { minute: 212, cause: "cold" };
      game.run.deathSettlement = null;
    });
  assert.deepEqual(
    diedWith(0).report.lost.filter(({ kind }) => kind === "skill"),
    [toolsLost("Ala")],
  );
  const gone = diedWith(3);
  assert.equal(
    gone.state.team.characters[0].generation,
    DOCUMENT.game.team.characters[0].generation + 1,
    "precondition: the death took all the practice",
  );
  assert.deepEqual(
    gone.report.lost.filter(({ kind }) => kind === "skill"),
    [],
  );
});

test("a gone tree from the middle of the list is no discovery, and lowers what was seen by itself alone", () => {
  const trees = ["exploration", "toolmaking", "tending", "kicking"];
  const carriedWith = (seen) =>
    fromHome((game) => {
      game.understanding.trees = trees;
      game.knowledgeSeen.trees = seen;
    });
  const { state, report } = carriedWith(3);
  assert.deepEqual(report.lost, []);
  assert.equal(state.understanding.trees.includes("toolmaking"), false);
  assert.equal(state.knowledgeSeen.trees, 2);
  // The gone tree was not seen yet.
  assert.equal(carriedWith(1).state.knowledgeSeen.trees, 1);
});

test("a held „Wytwórz” with the club, the rope or the fibre cap gives their trees, and a craftsman starts them at practice 0", () => {
  const TREES = ["weaponCrafting", "toolCrafting", "clothingCrafting"];
  const carriedWith = (items) =>
    fromHome((game, ala) => {
      game.understanding.trees = ["exploration"];
      game.understanding.actions = ["explore", "craft"];
      game.understanding.items = items;
      ala.archetypeId = "craftsman";
      ala.skills = {};
    }).state;
  const made = (state) =>
    TREES.filter((tree) => state.understanding.trees.includes(tree));
  assert.deepEqual(made(carriedWith(["club"])), ["weaponCrafting"]);
  assert.deepEqual(made(carriedWith(["rope"])), ["toolCrafting"]);
  assert.deepEqual(made(carriedWith(["fiberCap"])), ["clothingCrafting"]);
  const all = carriedWith(["club", "rope", "fiberCap"]);
  assert.ok(all.understanding.actions.includes("repair"));
  for (const tree of TREES)
    assert.deepEqual(all.team.characters[0].skills[tree], {
      practice: 0,
      ranks: {},
    });
});

test("a map a character completed is opened, and a gone map is one loss, whichever fields name it", () => {
  const { state, report } = fromHome((game, ala) => {
    ala.completedMaps = ["forest", "oldMarsh"];
    game.solvedMaps = ["forestEdge", "oldMarsh"];
  });
  assert.deepEqual(state.solvedMaps, ["forestEdge", "forest"]);
  assert.deepEqual(report.lost, [{ kind: "map", name: "oldMarsh", count: 1 }]);
});

test("an entry of the opened maps that is no text leaves the readable maps and names the part of the maps as unreadable", () => {
  const { state, report } = fromHome((game) => {
    game.solvedMaps = ["forestEdge", 7];
  });
  assert.deepEqual(state.solvedMaps, ["forestEdge", "forest"]);
  assert.ok(
    lossesOf(report, "part").some((loss) => loss.name === "Mapy"),
    "the maps are named as unreadable",
  );
});

test("a choice stays where it names a carried character and a carried program, and else goes in silence", () => {
  const { state, report } = fromHome((game) => {
    game.mapPrograms = { 1: 1, 7: 1, "01": 1 };
    game.campPrograms = { 1: 9 };
    game.lastEnteredProgram = 1;
  });
  assert.deepEqual(state.mapPrograms, { 1: 1 });
  assert.deepEqual(state.campPrograms, {});
  assert.equal(state.lastEnteredProgram, 1);
  assert.deepEqual(report.lost, []);
});

test("the hints of the data and the pace are kept, a gone hint and an unknown pace going in silence", () => {
  const kept = fromHome((game) => {
    game.hints = {
      shown: ["pickAnimation", "oldHint", "pickAnimation", 5],
      restored: true,
    };
    game.pace = 8;
  });
  assert.deepEqual(kept.state.hints, {
    shown: ["pickAnimation"],
    restored: true,
  });
  assert.equal(kept.state.pace, 8);
  assert.deepEqual(kept.report.lost, []);
  const none = fromHome((game) => {
    game.hints = { shown: 5, restored: "x" };
    game.pace = 3;
  });
  assert.deepEqual(none.state.hints, { shown: [], restored: false });
  assert.equal(none.state.pace, 1);
});

test("the losses stand in the notice's order, equal ones added up with their counts", () => {
  const { report } = carried(
    older(HEADQUARTERS, (game) => {
      const [ala] = game.team.characters;
      const druid = { ...structuredClone(ala), id: 5, archetypeId: "druid" };
      druid.gear.mainHand = "oldClub";
      ala.skills.oldSong = { practice: 1, ranks: {} };
      game.team.characters = [ala, druid, { ...druid, id: 6 }];
      game.team.chest.pieces = { oldClub: 5, oldNut: 0 };
      game.solvedMaps = ["oldMarsh"];
      game.understanding.creatures = ["oldFox"];
      game.programs.push({ id: 2, name: "Zepsuty", kind: "map", program: 5 });
      game.team.resurrectionUsesSpent = "x";
      game.loops = 5;
    }),
  );
  assert.deepEqual(report.lost, [
    { kind: "character", name: "Ala", count: 2 },
    { kind: "skill", name: "oldSong", of: "Ala", count: 1 },
    { kind: "item", name: "oldClub", count: 7 },
    { kind: "map", name: "oldMarsh", count: 1 },
    { kind: "discovery", name: "oldFox", count: 1 },
    { kind: "program", name: "Zepsuty", count: 1 },
    { kind: "part", name: "Wskrzeszenia", count: 1 },
    { kind: "part", name: "Pętle", count: 1 },
  ]);
});

test("each whole part nobody can read stands as in a new game and is named", () => {
  const PARTS = {
    team: "Drużyna",
    understanding: "Wiedza",
    solvedMaps: "Mapy",
    programs: "Programy",
    loops: "Pętle",
    run: "Wyprawa",
  };
  for (const [key, name] of Object.entries(PARTS)) {
    const { report } = fromHome((game) => {
      game[key] = 5;
    });
    assert.ok(
      lossesOf(report, "part").some((loss) => loss.name === name),
      key,
    );
  }
});

test("a copy with an unreadable base is kept, and a copy of a program the reader loses is kept under its name", () => {
  const onRun = (change) =>
    fromRun((game) => {
      game.run.copy = {
        program: emptyProgram(),
        programId: 3,
        deletedName: null,
        base: emptyProgram(),
      };
      change(game);
    }).report;
  assert.equal(onRun(() => {}).keptProgram, null);
  assert.equal(
    onRun((game) => {
      game.run.copy.base = 5;
    }).keptProgram,
    "Las nocą (z wyprawy)",
  );
  const lost = onRun((game) => {
    game.programs[1].program = 5;
  });
  assert.equal(lost.keptProgram, "Las nocą (z wyprawy)");
  assert.deepEqual(lost.lost, [
    { kind: "program", name: "Las nocą", count: 1 },
  ]);
  const unread = onRun((game) => {
    game.run.copy.program = 5;
    game.run.completion = { minute: 212 };
  });
  assert.equal(unread.keptProgram, null);
  assert.deepEqual(unread.lost, [
    { kind: "program", name: "Las nocą (z wyprawy)", count: 1 },
  ]);
});

test("numbers at the edge of the safe integers are carried, a sum stopping at the largest", () => {
  const merged = fromHome(
    (game) => {
      game.team.chest.pieces = { oldHide: MAX, bandage: MAX };
      game.programs[0].program.tripPlan.take = [
        { item: "oldNut", count: MAX },
        { item: "oldNut", count: MAX },
      ];
      game.programs[0].id = MAX;
      game.nextProgramId = MAX;
    },
    formerly({ items: { oldHide: { became: "bandage" } } }),
  );
  assert.equal(merged.state.team.chest.pieces.bandage, MAX);
  assert.deepEqual(merged.state.programs[0].program.tripPlan.take, [
    { gone: "oldNut", count: MAX },
  ]);
  assert.equal(merged.state.programs[0].id, 1);
  assert.equal(merged.state.nextProgramId, 2);
  const paid = fromLoop((game) => {
    game.team.characters[0].skills.exploration.practice = 1;
    game.loops[1].practice.exploration = MAX;
  });
  assert.equal(paid.state.team.characters[0].skills.exploration.practice, MAX);
  for (const moment of [MAX, -MAX]) {
    const { state } = fromHome((game) => {
      game.team.resurrectionUsesSpent = 1;
      game.team.resurrectionNextReturnAtMs = moment;
    });
    // The late moment starts the clock anew, 240 minutes from now; the early one returned the use.
    assert.equal(
      state.team.resurrectionNextReturnAtMs,
      moment > 0 ? NOW + 14_400_000 : null,
    );
  }
});

/** Whether a place stands in a tile after the first of its map, of the same shape as the first. */
const inLaterTile = (path) => {
  const at = path.indexOf("tiles");
  return at >= 0 && path[at + 1] !== undefined && path[at + 1] !== "0";
};

/** The places an end not settled is read with: the character and the ends of the run, and the team. */
const readAtTheEnd = ([, part, field]) =>
  part === "team" ||
  (part === "run" && /^(character|death|completion|solved)/.test(field));

/** Carries `document` and fails where that throws, or where the load refuses the game it gives. */
function carriedWithoutThrowing(name, document) {
  let answer;
  assert.doesNotThrow(() => {
    answer = carriedSave(document, NOW);
  }, name);
  if (answer.kind === "carried")
    assert.equal(loadSavedGame(savedGame(answer.state)).ok, true, name);
}

/**
 * Carries a copy of `document` with each hostile value in each of `places`, and with the place taken
 * out. One copy serves the sweep, each place put back after its turn, as the carrying changes nothing
 * of a document and a copy for each value would take most of the time.
 */
function sweep(document, places) {
  assert.ok(places.length > 50, "precondition: the sweep reaches the game");
  const copy = structuredClone(document);
  for (const path of places) {
    const label = path.join(".");
    const key = path.at(-1);
    const holder = path.slice(0, -1).reduce((value, step) => value[step], copy);
    const stood = holder[key];
    for (const hostile of [...HOSTILE_VALUES, MAX, "__proto__"]) {
      holder[key] = hostile;
      carriedWithoutThrowing(label, copy);
    }
    delete holder[key];
    carriedWithoutThrowing(`${label} removed`, copy);
    holder[key] = stood;
  }
  assert.deepEqual(copy, document);
}

// invariant: saved-game-reader
// Fault: a value nobody thought of makes the reader throw, or give a game its last gate refuses, and
// the player cannot open the game until a fix.
test("no value a document can hold, at any place of it, throws out of the carrying, and the load takes each game it gives", () => {
  for (const document of [DOCUMENT, HEADQUARTERS])
    sweep(
      document,
      placesIn(document).filter((path) => !inLaterTile(path)),
    );
  for (const end of ["death", "completion"]) {
    const document = structuredClone(DOCUMENT);
    document.game.run[end] = { minute: 212, cause: "cold" };
    sweep(document, placesIn(document).filter(readAtTheEnd));
  }
});
