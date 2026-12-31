// What the load keeps of a rank above the level of its tier and of the damage of a turn of „Odskocz” that
// the map run's character gives with no rank of „Kontra” bought: a well-formed state the game's rules would
// not make loads as it stands (D-213, D-386), so each such state loads back. The states are made by
// the game's functions: a character created, the ranks bought with `buyBranch`, the map run sent, the earning
// loop started and the encounter resolved by `resolveCombat`; the crafted documents change one number of a
// saved copy. The expectations come from the data: the dodging thresholds 4, 15, 35 and 65 give the levels 2 to
// 5, and „Kontra” sits in the tier of level 4 and costs 2 for each of its two ranks (D-496, D-498). A turn of
// „Odskocz” is the character's defence in the creature's turn, where „Kontra” deals damage after an avoided blow.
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
import { buyBranch } from "../../dist/browser/sim/branch-ranks.js";
import { programFromRules } from "./program-fixture.mjs";
import {
  completedByAll,
  newKnowingGame,
  withEdgeSolved,
} from "./understanding-fixture.mjs";

const REAL_MS = 1760000000000;
const SAVE_MS = REAL_MS + 60000;
const FOREST = { mapId: "forest", characterId: 1 };
const DODGE = programFromRules({
  condition: { kind: "always" },
  action: { kind: "dodge" },
});

/** Ala, created in a game that knows everything, with the dodging practice `practice`. */
function alaWith(practice) {
  let state = createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state;
  return setDodging(state, practice);
}

/** `state` with the practice of the dodging skill of the team's character 1 set to `practice`. */
function setDodging(state, practice) {
  return {
    ...state,
    team: {
      ...state.team,
      characters: state.team.characters.map((character) =>
        character.id === 1
          ? {
              ...character,
              skills: {
                ...character.skills,
                dodging: { ...character.skills.dodging, practice },
              },
            }
          : character,
      ),
    },
  };
}

/** `state` with the rank of „Kontra” bought by the team's character 1, which needs the level of its tier. */
function buyingCounter(state) {
  const bought = buyBranch(state, 1, "counter").state;
  assert.notEqual(bought, state, "precondition: counter bought");
  return bought;
}

/** The saved document of `state`, paused where a map run goes on, as the page saves it. */
function documentOf(state) {
  const paused = state.run ? setPaused(state, true).state : state;
  return JSON.parse(JSON.stringify(savedGame(withSaveTime(paused, SAVE_MS))));
}

function assertLoads(name, document) {
  assert.deepEqual(
    loadSavedGame(structuredClone(document)),
    { ok: true, state: document.game },
    name,
  );
}

/** `document` with `change` made to a copy of its game. */
function changed(document, change) {
  const copy = structuredClone(document);
  change(copy.game);
  return copy;
}

/**
 * A map run of Las sent by Ala, who bought „Kontra” at the level of its tier, and the program that
 * dodges in every turn; `encounter` gives the wolf fight of that program as the run's last combat.
 */
function dodgingRun({ practice, counter, encounter }) {
  let state = alaWith(practice);
  if (counter) state = buyingCounter(state);
  state = {
    ...state,
    programs: [{ ...state.programs[0], program: DODGE }],
  };
  state = send(state, FOREST, REAL_MS).state;
  if (!encounter) return state;
  const { run } = state;
  const result = resolveCombat(run, "wolf", DODGE);
  return {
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
  };
}

/** The defences by „Odskocz” in the turns of the last encounter of a document's map run. */
const dodges = (game) =>
  game.run.lastCombat.result.exchanges
    .map(({ creatureAction }) => creatureAction?.defence)
    .filter((defence) => defence?.kind === "dodge");

// invariant: save-version
// Catches a load that refuses or changes a rank of the dodging branch whose practice in its record does not
// reach the level of its tier: the state is one the rules would not make, and the load keeps it as it stands.
// A rank of „Kontra”, tier 4, costs 2, which the level 3 pays (points 2 - 2 = 0).
test("a rank above the level of its tier loads back at a character of the team", () => {
  const state = buyingCounter(alaWith(35));
  assertLoads("the rank at level 4, the tier of „Kontra”", documentOf(state));
  assertLoads(
    "the rank at level 3, below the tier of „Kontra”",
    changed(documentOf(state), (game) => {
      game.team.characters[0].skills.dodging.practice = 15;
    }),
  );
});

// invariant: save-version
// Catches a load that refuses or changes a map run's character whose practice does not reach the tier of
// the rank it holds: the load keeps such a state as it stands (D-213, D-386).
test("a rank above the level of its tier loads back at the character of a map run", () => {
  const state = dodgingRun({ practice: 35, counter: true });
  assertLoads("the map run at level 4", documentOf(state));
  assertLoads(
    "the map run's character at level 3, below the tier of „Kontra”",
    changed(documentOf(state), (game) => {
      game.run.character.skills.dodging.practice = 15;
    }),
  );
});

// invariant: save-version
// Catches a load that refuses or changes the character of an earning loop whose practice does not reach the
// tier of its rank: the load keeps such a state as it stands (D-213, D-386).
test("a rank above the level of its tier loads back at the character of an earning loop", () => {
  let state = buyingCounter(alaWith(35));
  state = {
    ...state,
    solvedMaps: ["forestEdge", "forest"],
  };
  state = completedByAll(state);
  state = startLoop(state, FOREST, REAL_MS).state;
  state = advanceMinutes(state, 3).state;
  assertLoads("the earning loop at level 4", documentOf(state));
  assertLoads(
    "the earning loop's character at level 3, below the tier of „Kontra”",
    changed(documentOf(state), (game) => {
      game.loops[1].run.character.skills.dodging.practice = 15;
    }),
  );
});

// Catches a load that refuses a rank of the map run's character that the team's character lacks: after a
// take-back the map run waits with the rank it had, and its practice still reaches the tier.
test("a map run's character whose ranks differ from the team's is admitted where its practice reaches the tier", () => {
  const state = dodgingRun({ practice: 35, counter: false });
  assertLoads(
    "the map run's character with no rank, the team's with none",
    documentOf(state),
  );
  const withRank = changed(documentOf(state), (game) => {
    game.run.character.skills.dodging.ranks = { counter: 1 };
  });
  assertLoads("the map run's character with the rank at level 4", withRank);
});

// invariant: save-version
// Catches a load that refuses or changes the damage of „Odskocz” where the map run's own character bought no
// „Kontra”: the team's character holds „Kontra” here, the map run's character, which the dodges belong to, does
// not, and the load keeps the state as it stands (D-213, D-386).
test("a dodge that deals damage loads back where the map run's character bought no „Kontra”", () => {
  const state = dodgingRun({ practice: 65, counter: true, encounter: true });
  assert.ok(
    dodges(documentOf(state).game).some(({ damage }) => damage > 0),
    "precondition: the dodges of the encounter deal damage",
  );
  assertLoads("the encounter with „Kontra” bought", documentOf(state));
  assertLoads(
    "the map run's character without „Kontra”, the team's with it",
    changed(documentOf(state), (game) => {
      game.run.character.skills.dodging.ranks = {};
    }),
  );
});

// invariant: save-version
// Catches a load that refuses every dodge of a combat record, or the dodge that deals no damage, where no
// rank of „Kontra” is bought: a dodge that deals nothing is what the game gives there.
test("a dodge that deals no damage is admitted where no „Kontra” is bought", () => {
  const state = dodgingRun({ practice: 65, counter: false, encounter: true });
  const held = dodges(documentOf(state).game);
  assert.ok(
    held.some(({ avoided }) => avoided) &&
      held.every(({ damage }) => damage === 0),
    "precondition: the dodges of the encounter deal no damage",
  );
  assertLoads("the encounter with no „Kontra”", documentOf(state));
});

// Catches a load that compares the damage of a dodge with the ranks bought, or refuses an amount the game
// would not give: any damage from 0 after an avoided blow is admitted where „Kontra” is bought, with a shield or without.
test("a dodge's damage is admitted for any amount where „Kontra” is bought, with a shield or without", () => {
  const state = dodgingRun({ practice: 65, counter: true, encounter: true });
  const document = documentOf(state);
  const withDamage = (amount) =>
    changed(document, (game) => {
      for (const defence of dodges(game))
        if (defence.avoided) defence.damage = amount;
    });
  assertLoads("the damage of one „Kontra” rank, 2", withDamage(2));
  assertLoads("a damage that no rank gives, 1", withDamage(1));
  assertLoads("a damage that no rank gives, 7", withDamage(7));
  const shielded = changed(withDamage(2), (game) => {
    game.run.character.gear.secondHand = "hideShield";
    game.run.character.gearPieces.secondHand = {
      kind: "hideShield",
      numbers: { reduction: 2, blows: 100 },
      wear: 0,
    };
  });
  assertLoads(
    "the damage of „Kontra” with a shield in the second hand",
    shielded,
  );
});
