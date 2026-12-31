// The record of a fight in the saved game: every round the game writes loads back as it was, and a round
// whose own fields disagree is refused whole (D-213, D-386). The rounds of the crafted cases are written out
// by hand; no number of them is compared with the data of the creatures and the actions.
import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { BRANCHES } from "../../dist/browser/sim/data/skills.js";
import {
  createCharacter,
  send,
  setPaused,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { innerRuleId } from "../../dist/browser/sim/program-functions.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { programFromRules } from "./program-fixture.mjs";
import { DOCUMENT } from "./saved-game-fixture.mjs";
import { newKnowingGame, withEdgeSolved } from "./understanding-fixture.mjs";

const REAL_MS = 1760000000000;
const ALWAYS = { kind: "always" };
const does = (kind, condition = ALWAYS) => ({ condition, action: { kind } });
const CLUB = { condition: ALWAYS, action: { kind: "strike", item: "club" } };
const GUARDED = { kind: "opponentPrepares", move: "guard" };

/** A game with a map run in Las, no attack met yet. */
const SENT = send(
  createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state,
  { mapId: "forest", characterId: 1 },
  REAL_MS,
).state;

/** The saved document of that game with `result` as the last fight, against `creatureId`. */
function documentWith(result, creatureId) {
  const { run } = SENT;
  const { minute } = run;
  const lastCombat = {
    creatureId,
    attackMinute: minute,
    resolveMinute: minute,
    result,
  };
  const paused = setPaused({ ...SENT, run: { ...run, lastCombat } }, true);
  return JSON.parse(
    JSON.stringify(savedGame(withSaveTime(paused.state, REAL_MS + 60_000))),
  );
}

const DODGING = { dodging: { practice: 175, ranks: { counter: 1 } } };
const SPARKING = { sparkSpell: { practice: 175, ranks: { firstBlow: 1 } } };
const SWEEPING = { kicking: { practice: 175, ranks: { legSweep: 1 } } };

/** The fights of the game's own rules, each by its rules, its skills and whether it is a mage's. */
const FIGHTS = [
  [[], {}, false],
  [[does("dodge")], DODGING, false],
  [[does("dodge"), CLUB], {}, false],
  [[CLUB], {}, false],
  [[does("dodge"), does("kick", GUARDED), CLUB], SWEEPING, false],
  [[does("dodge"), CLUB, does("kick")], DODGING, true],
  [[does("spark")], SPARKING, true],
  [[does("ember"), does("gale"), does("kick")], {}, true],
  [[does("gust")], {}, true],
];

/** The result of a fight of the game with `creature` by the row `fight`, its dodges drawn from `seed`. */
function resolved([rules, skills, mage], creature, seed) {
  const { run } = SENT;
  const club = pieceOfKind("club");
  const { character } = run;
  return resolveCombat(
    {
      ...run,
      seed,
      hasNatureEnergy: mage,
      natureEnergy: 100,
      character: {
        ...character,
        skills: { ...character.skills, ...skills },
        gear: { ...character.gear, mainHand: "club" },
        gearPieces: { ...character.gearPieces, mainHand: club },
      },
    },
    creature,
    programFromRules(...rules),
  );
}

/** What the rounds of `result` hold, each in a word. */
function heldIn({ exchanges, outcome }) {
  const words = [outcome];
  for (const round of exchanges) {
    const { characterAction: action, creatureAction: part } = round;
    if (action?.reaction)
      words.push(`${action.reaction.kind} ${action.reaction.avoided ?? ""}`);
    if (part === null) words.push("no part");
    if (part?.kind === "lost") words.push("lost turn");
    if (part?.kind === "strike" && part.defence)
      words.push(`own ${part.defence.kind} ${part.defence.avoided ?? ""}`);
    if (round.creatureEffects) words.push("burning");
  }
  return words;
}

// invariant: save-version
test("every fight of the game's own rules loads back as it was saved", () => {
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make, so the game never writes a saved game state that its own load discards."
  const held = new Set();
  for (const creature of ["wolf", "bear", "fox"])
    for (const [at, fight] of FIGHTS.entries())
      for (let seed = 1; seed <= 12; seed += 1) {
        const result = resolved(fight, creature, seed);
        for (const word of heldIn(result)) held.add(word);
        const document = documentWith(result, creature);
        assert.deepEqual(
          loadSavedGame(structuredClone(document)),
          { ok: true, state: document.game },
          `${creature}, fight ${at}, seed ${seed}`,
        );
      }
  assert.deepEqual(
    [...held].sort(),
    [
      "burning",
      "characterDied",
      "characterFled",
      "counterattack ",
      "creatureDefeated",
      "creatureDeparted",
      "dodge false",
      "dodge true",
      "drained ",
      "lost turn",
      "no part",
      "own dodge false",
      "own dodge true",
      "own noStrength ",
    ],
    "the fights hold every form of a round",
  );
});

// invariant: save-version
test("the document of the current version loads with the rounds of its fights", () => {
  // decision: D-206 "A saved game state carries the version number of its shape, and the game loads whole only a saved game state whose version is the game's current one"
  assert.equal(DOCUMENT.version, 47);
  assert.deepEqual(loadSavedGame(structuredClone(DOCUMENT)), {
    ok: true,
    state: DOCUMENT.game,
  });
});

const both = (character, creature) => ({ character, creature });
const act = (action, more) => ({
  ruleId: 1,
  action,
  refill: false,
  damage: 0,
  creatureHealth: 60,
  characterHealth: 90,
  broke: false,
  missed: false,
  reaction: null,
  ...more,
});
const KICK = { kind: "kick" };
const STRIKE = { kind: "strike", item: "club" };
const MISSED = { missed: true, reaction: { kind: "dodge", avoided: true } };

/**
 * Four rounds that agree: a counterattack and a dodge that failed, a missed kick and a dodge that avoided
 * the blow, a turn the creature lost with the character standing, and a kick that beat it.
 */
const rounds = () => [
  {
    announced: 0,
    defends: true,
    characterAction: act(STRIKE, {
      damage: 6,
      reaction: { kind: "counterattack", damage: 15, characterHealth: 75 },
    }),
    creatureAction: {
      kind: "strike",
      damage: 7,
      characterHealth: 68,
      missed: false,
      defence: {
        kind: "dodge",
        ruleId: 2,
        avoided: false,
        damage: 0,
        creatureHealth: 60,
      },
    },
    strengths: {
      afterCharacter: both(60, 0),
      afterCreature: both(50, 0),
      afterReturn: both(70, 50),
    },
  },
  {
    announced: 1,
    defends: true,
    characterAction: act(KICK, { characterHealth: 68, ...MISSED }),
    creatureAction: {
      kind: "strike",
      damage: 0,
      characterHealth: 68,
      missed: true,
      defence: {
        kind: "dodge",
        ruleId: 2,
        avoided: true,
        damage: 3,
        creatureHealth: 57,
      },
    },
    strengths: {
      afterCharacter: both(70, 20),
      afterCreature: both(60, 20),
      afterReturn: both(80, 70),
    },
  },
  {
    announced: null,
    defends: false,
    creatureEffects: { burn: { damage: 3, creatureHealth: 54, ends: true } },
    characterAction: null,
    creatureAction: { kind: "lost" },
    strengths: {
      afterCharacter: both(80, 70),
      afterCreature: both(80, 70),
      afterReturn: both(100, 100),
    },
  },
  {
    announced: 2,
    defends: true,
    characterAction: act(KICK, {
      damage: 54,
      creatureHealth: 0,
      characterHealth: 68,
      reaction: { kind: "dodge", avoided: false },
    }),
    creatureAction: null,
    strengths: {
      afterCharacter: both(100, 0),
      afterCreature: both(100, 0),
      afterReturn: both(100, 0),
    },
  },
];

const RESULT = resolved(FIGHTS[0], "bear", 1);

/** The document of the four rounds, `change` made to them and to the result that holds them. */
function crafted(change = () => {}) {
  const result = structuredClone(RESULT);
  Object.assign(result, {
    exchanges: structuredClone(rounds()),
    outcome: "creatureDefeated",
    ruleStarts: { 1: 3, 2: 2 },
    creatureHealth: 0,
    characterHealth: 68,
  });
  change(result.exchanges, result);
  return documentWith(result, "bear");
}

/** The rounds cut to the first, whose fight ends as `outcome` says. */
function firstRoundAlone(all, result, outcome) {
  all.length = 1;
  result.outcome = outcome;
}

/** The first round with the creature's turn never come, after `action`. */
function endedBy(action, outcome) {
  return (all, result) => {
    firstRoundAlone(all, result, outcome);
    all[0].characterAction = action;
    all[0].creatureAction = null;
  };
}

const BEATEN_BY_COUNTERATTACK = act(STRIKE, {
  characterHealth: 10,
  reaction: { kind: "counterattack", damage: 15, characterHealth: 0 },
});

// invariant: save-version
test("rounds whose fields agree load, whatever numbers the data give", () => {
  // decision: D-213 "The load refuses a document only where it is badly formed"
  const admitted = {
    "the four rounds": undefined,
    "a blow no sequence of today holds": (all) => (all[0].announced = 40),
    "a counterattack above the health it found": endedBy(
      BEATEN_BY_COUNTERATTACK,
      "characterDied",
    ),
    "a flight": endedBy(act({ kind: "gust" }), "characterFled"),
    "a creature that left after its blow": (all, result) =>
      firstRoundAlone(all, result, "creatureDeparted"),
    "a blow that beat the character": (all, result) => {
      firstRoundAlone(all, result, "characterDied");
      all[0].creatureAction.characterHealth = 0;
    },
    "a dodge against „Iskra”": (all) =>
      (all[1].characterAction.action = { kind: "spark" }),
    "a rule with „Odskocz” that the resource did not reach": (all) =>
      (all[0].creatureAction.defence = { kind: "noStrength" }),
    "a creature without a defence": (all, result) => {
      firstRoundAlone(all, result, "creatureDeparted");
      all[0].defends = false;
      all[0].characterAction.reaction = null;
      for (const held of Object.values(all[0].strengths)) held.creature = null;
    },
    "a creature the fire beat before its blow": (all) => {
      const last = all[3];
      last.characterAction = null;
      last.creatureEffects = {
        burn: { damage: 4, creatureHealth: 0, ends: false },
      };
    },
    "a creature „Kontra” beat": (all, result) => {
      all.length = 2;
      all[1].creatureAction.defence.creatureHealth = 0;
      result.outcome = "creatureDefeated";
    },
  };
  for (const [name, change] of Object.entries(admitted)) {
    const document = crafted(change);
    assert.deepEqual(
      loadSavedGame(structuredClone(document)),
      { ok: true, state: document.game },
      name,
    );
  }
});

/** Each field of a round and of its parts, taken away or of a wrong type, and a foreign one added. */
const BADLY_BUILT = Object.fromEntries(
  [
    ["a round", (all) => all[2], { announced: "0", defends: 1, strengths: [] }],
    ["a round of numbers", (all) => all[0], { announced: -1, defends: null }],
    ["a round between blows", (all) => all[0], { announced: 0.5 }],
    [
      "an action",
      (all) => all[1].characterAction,
      { missed: 1, reaction: { kind: "guard" }, characterHealth: -1 },
    ],
    [
      "a counterattack",
      (all) => all[0].characterAction.reaction,
      { damage: -1, characterHealth: -1 },
    ],
    [
      "a dodge of the creature",
      (all) => all[1].characterAction.reaction,
      { avoided: 1 },
    ],
    [
      "a blow",
      (all) => all[0].creatureAction,
      { damage: -1, characterHealth: null, missed: 0, defence: {} },
    ],
    [
      "a dodge of the character",
      (all) => all[1].creatureAction.defence,
      { ruleId: 0, avoided: "true", damage: -1, creatureHealth: -1 },
    ],
    [
      "the burning",
      (all) => all[2].creatureEffects.burn,
      { damage: -1, creatureHealth: "3", ends: 0 },
    ],
    [
      "the strength",
      (all) => all[0].strengths,
      { afterCharacter: null, afterCreature: [], afterReturn: 5 },
    ],
    [
      "the strength of a moment",
      (all) => all[0].strengths.afterCreature,
      { character: -1, creature: -1 },
    ],
  ].flatMap(([name, part, wrong]) => [
    [`${name} with a foreign key`, (all) => (part(all).guard = true)],
    ...Object.entries(wrong).flatMap(([key, value]) => [
      [`${name} without ${key}`, (all) => delete part(all)[key]],
      [`${name} with a wrong ${key}`, (all) => (part(all)[key] = value)],
    ]),
  ]),
);

const DISAGREEING = {
  "a lost turn with an announcement": (all) => (all[2].announced = 0),
  "a lost turn with a defence": (all) => (all[2].defends = true),
  "a blow without an announcement": (all) =>
    Object.assign(all[0], {
      announced: null,
      defends: false,
      characterAction: null,
    }),
  "a defence of a creature without stamina": (all) => {
    all[3].characterAction.reaction = null;
    for (const held of Object.values(all[3].strengths)) held.creature = null;
  },
  "a reaction of a creature that could not defend": (all) =>
    (all[0].defends = false),
  "stamina the creature has only after its turn": (all) => {
    all[2].strengths.afterCharacter.creature = null;
  },
  "stamina the creature has not after its turn": (all) =>
    (all[2].strengths.afterCreature.creature = null),
  "stamina the creature has not after the return": (all) =>
    (all[2].strengths.afterReturn.creature = null),
  "damage of „Załóż”": (all) =>
    (all[0].characterAction = act(
      { kind: "equip", item: "club" },
      { damage: 1 },
    )),
  "a weapon broken by a kick": (all) =>
    (all[0].characterAction = act(KICK, { broke: true })),
  "a power of a kick": (all) =>
    (all[0].characterAction = act(KICK, { power: "ember" })),
  "a power at the blow that beat the creature": (all) =>
    Object.assign(all[3].characterAction, { action: STRIKE, power: "ember" }),
  "an action of no turn of a fight": (all) =>
    (all[0].characterAction = act({ kind: "explore" })),
  "a reaction to „Rzuć”": (all) =>
    (all[0].characterAction.action = { kind: "throwWeapon", item: "club" }),
  "a reaction to „Podmuch”": (all) =>
    (all[1].characterAction.action = { kind: "gust" }),
  "a missed action without a dodge": (all) =>
    (all[1].characterAction.reaction = null),
  "a missed action the dodge did not avoid": (all) =>
    (all[1].characterAction.reaction.avoided = false),
  "an avoided action that is not missed": (all) =>
    (all[1].characterAction.missed = false),
  "a missed action with damage": (all) => (all[1].characterAction.damage = 3),
  "a missed strike with a power": (all) =>
    Object.assign(all[1].characterAction, { action: STRIKE, power: "flame" }),
  "a missed strike that broke its weapon": (all) =>
    Object.assign(all[1].characterAction, { action: STRIKE, broke: true }),
  "a counterattack that gives health": (all) =>
    (all[0].characterAction.reaction.characterHealth = 91),
  "a counterattack of a beaten creature": endedBy(
    act(STRIKE, {
      creatureHealth: 0,
      reaction: { kind: "counterattack", damage: 1, characterHealth: 89 },
    }),
    "creatureDefeated",
  ),
  "a defence drained from a beaten creature": endedBy(
    act(KICK, { creatureHealth: 0, reaction: { kind: "drained" } }),
    "creatureDefeated",
  ),
  "a missed blow with damage": (all) => (all[1].creatureAction.damage = 1),
  "a missed blow no dodge avoided": (all) =>
    Object.assign(all[0].creatureAction, { missed: true, damage: 0 }),
  "an avoided blow that is not missed": (all) =>
    (all[1].creatureAction.missed = false),
  "an avoided blow that took health": (all) =>
    (all[1].creatureAction.characterHealth = 60),
  "an avoided blow that took health of a character with no action": (all) => {
    all[1].characterAction = null;
    all[1].creatureAction.characterHealth = 60;
  },
  "a failed dodge that dealt damage": (all) =>
    (all[0].creatureAction.defence.damage = 3),
  "an action of a beaten character": endedBy(
    act(KICK, { characterHealth: 0 }),
    "characterDied",
  ),
  "a flight before the last round": (all, result) => {
    result.outcome = "characterFled";
    all[2].creatureAction = null;
    delete all[2].creatureEffects;
    all[2].characterAction = act({ kind: "gust" }, { characterHealth: 68 });
    Object.assign(all[3], {
      announced: null,
      defends: false,
      characterAction: null,
      creatureAction: { kind: "lost" },
    });
  },
  "a flight of a character that did nothing": endedBy(null, "characterFled"),
  "a blow of a creature the action beat": (all) =>
    Object.assign(all[0].characterAction, {
      creatureHealth: 0,
      reaction: null,
    }),
  "a blow after a counterattack that beat the character": (all) =>
    Object.assign(all[0].characterAction, BEATEN_BY_COUNTERATTACK),
  "a round after a blow that beat the character": (all) =>
    (all[0].creatureAction.characterHealth = 0),
  "a round after „Kontra” beat the creature": (all) =>
    (all[1].creatureAction.defence.creatureHealth = 0),
  "a round after the fire beat the creature": (all) =>
    Object.assign(all[2], {
      creatureAction: null,
      creatureEffects: { burn: { damage: 3, creatureHealth: 0, ends: false } },
    }),
  "a lost turn of a creature the fire beat": (all, result) => {
    all.length = 3;
    all[2].creatureEffects.burn = { damage: 3, creatureHealth: 0, ends: false };
    result.outcome = "creatureDefeated";
  },
  "no turn of the creature before the last round": (all) =>
    (all[2].creatureAction = null),
  "no turn of the creature in a fight it did not lose": (_, result) =>
    (result.outcome = "creatureDeparted"),
  "no turn of the creature after neither side acted": (all) =>
    (all[3].characterAction = null),
  "a flight with the creature beaten": (_, result) =>
    (result.outcome = "characterFled"),
  "a beaten creature that still has health": (all) =>
    (all[3].characterAction.creatureHealth = 1),
  "a fire that started the turn of a beaten creature": (all) =>
    (all[3].creatureEffects = {
      burn: { damage: 3, creatureHealth: 0, ends: false },
    }),
  "a fire that beat the creature and ends": (all) => {
    all[3].characterAction = null;
    all[3].creatureEffects = {
      burn: { damage: 3, creatureHealth: 0, ends: true },
    };
  },
  "a creature beaten by a last round it stands after": (all, result) =>
    firstRoundAlone(all, result, "creatureDefeated"),
  "a flight after the blow of the creature": (all, result) =>
    firstRoundAlone(all, result, "characterFled"),
  "a creature that left after a blow that beat the character": (
    all,
    result,
  ) => {
    firstRoundAlone(all, result, "creatureDeparted");
    all[0].creatureAction.characterHealth = 0;
  },
  "a creature that left after „Kontra” beat it": (all, result) => {
    all.length = 2;
    all[1].creatureAction.defence.creatureHealth = 0;
    result.outcome = "creatureDeparted";
  },
  "a rule of a function in a game without functions": (all) =>
    (all[0].creatureAction.defence.ruleId = innerRuleId(1, 1)),
};

// Catches a reader that keeps its own list of the actions a creature answers beside the data: an action
// the data of a creature or of a branch gain would have the game refuse the rounds it writes itself.
// invariant: save-version
test("a reaction loads after every action the data of a creature or of a branch name", () => {
  // decision: D-213 "One agreement of fields reads the data of the game, that of the reaction of a creature with the action it follows"
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make, so the game never writes a saved game state that its own load discards."
  const listed = [
    [CREATURES.wolf.defence.against, { kind: "gust" }],
    [BRANCHES.firstBlow.effect.actions, { kind: "throwWeapon", item: "club" }],
  ];
  for (const [actions, action] of listed) {
    const after = (all) => (all[1].characterAction.action = action);
    actions.push(action.kind);
    try {
      const document = crafted(after);
      assert.deepEqual(
        loadSavedGame(structuredClone(document)),
        { ok: true, state: document.game },
        action.kind,
      );
    } finally {
      actions.pop();
    }
    assert.equal(loadSavedGame(crafted(after)).ok, false, action.kind);
  }
});

/** What the record of the versions before the new fight held. */
const OLD_FORM = {
  "the order of the sides": (_, result) => (result.characterFirst = true),
  "a creature on its guard": (all) =>
    (all[2].creatureAction = { kind: "guard" }),
  "a creature that dodges its turn": (all) =>
    (all[2].creatureAction = { kind: "dodge" }),
  "a bounced action": (all) => (all[0].characterAction.bounced = false),
  "a toppling action": (all) => (all[0].characterAction.toppled = false),
  "the slowing": (all) =>
    (all[2].creatureEffects.slow = { takesTurn: true, ends: false }),
  "the slowing alone": (all) =>
    (all[2].creatureEffects = { slow: { takesTurn: true, ends: false } }),
  "no effect": (all) => (all[2].creatureEffects = {}),
  "a round of the sides alone": (all) =>
    (all[0] = {
      creatureAction: { kind: "strike", damage: 7, characterHealth: 86 },
      characterAction: null,
    }),
};

for (const [what, changes] of [
  ["a badly built round", BADLY_BUILT],
  ["a round whose fields disagree", DISAGREEING],
  ["a round of the old form", OLD_FORM],
])
  // invariant: save-version
  test(`${what} is refused`, () => {
    // decision: D-213 "The agreement of fields of the same document with each other that reads no game data belongs to the build of the document, and a document whose fields disagree so is refused."
    assert.equal(loadSavedGame(crafted()).ok, true, "precondition");
    for (const [name, change] of Object.entries(changes))
      assert.deepEqual(
        loadSavedGame(crafted(change)),
        { ok: false, reason: "shape" },
        name,
      );
  });
