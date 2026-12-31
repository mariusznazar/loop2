// The words of a round of a fight that a spell of the character, a round the creature loses or the fire
// gives in the paragraph of an encounter (D-147, D-140, D-146): the spells' lines, the lost turn, the end
// after „Podmuch”, the turns of burning and their end. Each expectation is written out by hand, and the
// one case that starts from a saved game reads the same words back after a load (D-213).
import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import {
  createCharacter,
  send,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { combatText } from "../../dist/browser/view/combat-line.js";
import { archetypeWords } from "../../dist/browser/view/archetype-words.js";
import { programFromRules } from "../sim/program-fixture.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

/** The paragraph of an encounter of the mage, whose rows begin with „Mag”. */
const mageText = (combat) =>
  combatText(combat, archetypeWords("elementalMage"));

const REAL_MS = 1760000000000;
const SAVE_MS = REAL_MS + 60000;
const INTRO =
  "Napada wilk (24/24). Wilk: gryzie (zwykły cios) → skacze (mocny cios). Wilk unika ciosu bronią i kopnięcia.";
const ANNOUNCED = "Wilk szykuje się do ugryzienia";
const KICKING = programFromRules({
  condition: { kind: "always" },
  action: { kind: "kick" },
});

const LOST = { kind: "lost" };
const BLOW = {
  kind: "strike",
  damage: 4,
  characterHealth: 93,
  missed: false,
  defence: null,
};

/** The creature's part and the character's part of one round, the first blow announced where it has one. */
const turn = (creatureAction, characterAction) => ({
  announced: creatureAction?.kind === "lost" ? null : 0,
  defends: false,
  creatureAction,
  characterAction,
});

/** The character's action of a turn: a spell, its health after the turn, and the creature's health. */
const cast = (kind, creatureHealth, damage = 0) => ({
  ruleId: 1,
  action: { kind },
  refill: false,
  damage,
  creatureHealth,
  characterHealth: 93,
  broke: false,
});

/** An encounter with the wolf, written out by hand: its rounds and its result. */
function encounter({ outcome, exchanges }) {
  return {
    creatureId: "wolf",
    attackMinute: 10,
    resolveMinute: 15,
    result: {
      characterHealth: 93,
      creatureHealth: 24,
      outcome,
      ruleStarts: { 1: 1 },
      exchanges,
    },
  };
}

// Catches a spell's line worded with another verb, the health of the creature missing from it, or the
// creature's blow of the round placed before the spell.
test("a round of „Iskra” reads the spell's line, then the creature's blow, and the creature's retreat", () => {
  // decision: D-147 "Each round reads the creature's announcement, then the action of the character and the reaction of the creature, saying whether the blow hit or missed and whether the creature was thrown over, and then the blow of the creature and the defence of the character."
  assert.equal(
    mageText(
      encounter({
        outcome: "creatureDeparted",
        exchanges: [turn(BLOW, cast("spark", 18, 6))],
      }),
    ),
    `${INTRO} ${ANNOUNCED} · Mag rzuca iskrę: wilk 18/24 · Wilk gryzie: −4 · Wilk odszedł.`,
  );
});

// Catches the flight by „Podmuch” worded as the creature's leaving („Wilk odszedł.”), or its line
// missing from the end of the encounter.
test("a flight by „Podmuch” ends the paragraph with „Wilk odleciał — starcie przerwane.”", () => {
  // decision: D-146 "„Podmuch” ends the encounter at the action of the character with no beaten creature: the attack remains unbeaten, and the record of the encounter gives that end a result of its own, other than the leaving of the creature at the limit of turns."
  assert.equal(
    mageText(
      encounter({
        outcome: "characterFled",
        exchanges: [turn(null, cast("gust", 24))],
      }),
    ),
    `${INTRO} ${ANNOUNCED} · Mag rzuca podmuch: wilk 24/24 · Wilk odleciał — starcie przerwane.`,
  );
});

// Catches a round the creature loses to „Zawierucha” read with an announcement or a dodge, and the lost
// turn stood before the character's spell.
test("„Zawierucha” and the rounds the creature loses after it read that it loses its turn, with no announcement", () => {
  // decision: D-140 "After „Zawierucha” the creature loses its next two turns and the encounter goes on."
  // decision: D-147 "A turn the creature loses, whatever took it, reads „{creature} traci turę”."
  assert.equal(
    mageText(
      encounter({
        outcome: "creatureDefeated",
        exchanges: [
          turn(LOST, cast("gale", 24)),
          turn(LOST, cast("spark", 18, 6)),
          turn(null, cast("spark", 0, 6)),
        ],
      }),
    ),
    `${INTRO} Mag rzuca zawieruchę: wilk 24/24 · Wilk traci turę · Mag rzuca iskrę: wilk 18/24 · Wilk traci turę · ${ANNOUNCED} · Mag rzuca iskrę: wilk 0/24 · Wilk pokonany.`,
  );
});

/** A round the wolf loses, whole as the saved game holds it, with one strength of both sides throughout. */
const stored = (creatureAction, characterAction) => {
  const strength = { character: 50, creature: 30 };
  return {
    ...turn(creatureAction, {
      ...characterAction,
      missed: false,
      reaction: null,
    }),
    announced: null,
    strengths: {
      afterCharacter: strength,
      afterCreature: strength,
      afterReturn: strength,
    },
  };
};

// Catches a result that a load gives back with its lost turn or its flight worded
// as before the save: the words of a loaded encounter are those of the same encounter as it was played.
test("an encounter loaded from a saved game reads the same words, the lost turn kept", () => {
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
  // decision: D-147 "The paragraph stands through „Wznów”, editing, a load of the saved game state and the frozen death or completion screen until another attack replaces it as the last one or „Restart” or „Zakończ” removes its map run; a completion before the turns keeps the attack description and leaves the outcome absent"
  // Ala bought „Zawierucha”, so that the saved result may hold the turns the wolf lost to it (D-140).
  const bought = { practice: 130, ranks: { firstBlow: 1 } };
  const gale = { practice: 55, ranks: { galeOpening: 1 } };
  const state = createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state;
  const sent = send(
    {
      ...state,
      programs: [{ ...state.programs[0], program: KICKING }],
    },
    { mapId: "forest", characterId: 1 },
    REAL_MS,
  ).state;
  const character = {
    ...sent.run.character,
    skills: {
      ...sent.run.character.skills,
      sparkSpell: bought,
      gustSpell: gale,
    },
  };
  // A whole result as the simulation gives it, its turns written by hand in place of the played ones.
  const written = {
    ...resolveCombat({ ...sent.run, character }, "wolf", KICKING),
    outcome: "creatureDefeated",
    exchanges: [
      stored(LOST, cast("gale", 24)),
      stored(LOST, cast("spark", 18, 6)),
      stored(null, cast("spark", 0, 6)),
    ],
  };
  const document = JSON.parse(
    JSON.stringify(
      savedGame(
        withSaveTime(
          {
            ...sent,
            paused: true,
            run: {
              ...sent.run,
              character,
              lastCombat: {
                creatureId: "wolf",
                attackMinute: 0,
                resolveMinute: 0,
                result: written,
              },
            },
          },
          SAVE_MS,
        ),
      ),
    ),
  );
  const loadedGame = loadSavedGame(document);
  assert.equal(loadedGame.ok, true, JSON.stringify(loadedGame));
  const loaded = loadedGame.state;
  assert.equal(
    mageText(loaded.run.lastCombat),
    `${INTRO} Mag rzuca zawieruchę: wilk 24/24 · Wilk traci turę · Mag rzuca iskrę: wilk 18/24 · Wilk traci turę · Mag rzuca iskrę: wilk 0/24 · Wilk pokonany.`,
  );
});

/** A round with what burning did in it, written out by hand. */
const burning = (creatureAction, characterAction, burn) => ({
  ...turn(creatureAction, characterAction),
  creatureEffects: { burn },
});

/** An encounter with the bear. */
const withBear = (exchanges, outcome = "creatureDeparted") => ({
  ...encounter({ outcome, exchanges }),
  creatureId: "bear",
});

const BEAR_INTRO =
  "Napada niedźwiedź (66/66). Niedźwiedź: bije łapą (zwykły cios) → bije łapą (zwykły cios) → przygniata (mocny cios). Niedźwiedź na cios bronią odpowiada ciosem.";
const PAW = "Niedźwiedź szykuje się do ciosu łapą";
const burn = (creatureHealth, ends = false) => ({
  damage: 5,
  creatureHealth,
  ends,
});
const SWIPE = { ...BLOW, damage: 7 };

// Catches the fire's sentence put after the creature's blow or after its lost turn, and its end missing
// or put after the character's next action.
// decision: D-147 "The paragraph also gives each turn of a burning (D-140) and its end: a turn of burning reads „{creature} płonie: {creature} {health}/{most}” before the creature's move or its lost turn."
// decision: D-147 "The last turn of a burning is closed by „{creature} gaśnie”, right after the creature's part of that turn, and not where that part ends the encounter."
test("a burning reads its turn before the creature's blow or lost turn, and its end after them", () => {
  assert.equal(
    mageText(
      withBear([
        burning(SWIPE, cast("spark", 53, 12), burn(48)),
        burning(LOST, cast("spark", 36, 12), burn(31)),
        burning(SWIPE, cast("spark", 19, 12), burn(14, true)),
      ]),
    ),
    `${BEAR_INTRO} ${PAW} · Mag rzuca iskrę: niedźwiedź 53/66 · Niedźwiedź płonie: niedźwiedź 48/66 · Niedźwiedź bije łapą: −7 · Mag rzuca iskrę: niedźwiedź 36/66 · Niedźwiedź płonie: niedźwiedź 31/66 · Niedźwiedź traci turę · ${PAW} · Mag rzuca iskrę: niedźwiedź 19/66 · Niedźwiedź płonie: niedźwiedź 14/66 · Niedźwiedź bije łapą: −7 · Niedźwiedź gaśnie · Niedźwiedź odszedł.`,
  );
});

// Catches the fire's turn left out where the creature has no action in it.
// decision: D-147 "The paragraph also gives each turn of a burning (D-140) and its end: a turn of burning reads „{creature} płonie: {creature} {health}/{most}” before the creature's move or its lost turn."
test("a fire that beats the creature reads its turn and then that the creature is beaten", () => {
  assert.equal(
    mageText(withBear([burning(null, null, burn(0))], "creatureDefeated")),
    `${BEAR_INTRO} ${PAW} · Niedźwiedź płonie: niedźwiedź 0/66 · Niedźwiedź pokonany.`,
  );
});
