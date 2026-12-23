// The words of a turn of combat that a spell of the character or a turn the creature lost to „Zawierucha”
// gives in the paragraph of an encounter (D-147, D-140, D-146): the spells' lines, the lost turn, the end
// after „Podmuch”, the turns of burning and slowing and their ends, and the order of the turns, the
// character first where `characterFirst` says so. Each
// expectation is written out by hand from the words of the task (To do 5, Q8 point 1), and the one case
// that starts from a saved game reads the same words back after a load (D-213).
import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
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
  "Napada wilk (24/24). Wilk: Zdrowie poniżej 8 pkt → Odskocz; Zawsze → Uderz.";
const KICKING = programFromRules({
  condition: { kind: "always" },
  action: { kind: "kick" },
});

const LOST = { kind: "lost" };
const BLOW = { kind: "strike", damage: 7, characterHealth: 93 };

/** The creature's part and the character's part of one turn. */
const turn = (creatureAction, characterAction) => ({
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

/** An encounter with the wolf, written out by hand: whose turn comes first, its turns and its result. */
function encounter({ characterFirst, outcome, exchanges }) {
  return {
    creatureId: "wolf",
    attackMinute: 10,
    resolveMinute: 15,
    result: {
      characterHealth: 93,
      creatureHealth: 24,
      outcome,
      characterFirst,
      ruleStarts: { 1: 1 },
      exchanges,
    },
  };
}

// Catches a spell's line worded with another verb, the health of the creature missing from it, or the
// creature's blow of the turn placed after the spell when the creature acts first.
test("a turn of „Iskra” the creature answers reads the spell's line, then the creature's blow, and the creature's retreat", () => {
  // decision: D-140 "A creature acts by pairs of condition and action kept in its data, of the same form as program rules, and an attack interrupts the action under way, which is lost."
  // decision: D-147 "From an attack the map run keeps its last encounter's facts and shows a wrapping paragraph in `text` as an entry of the chronicle in the game minute of the attack, which adds the turns while the encounter lasts: before the turns it gives the creature's starting health and program formatted from its action pairs, and after them it gives each action and its outcome in order, followed by the encounter's result"
  assert.equal(
    mageText(
      encounter({
        characterFirst: false,
        outcome: "creatureDeparted",
        exchanges: [turn(BLOW, cast("spark", 18, 6))],
      }),
    ),
    `${INTRO} Wilk gryzie: −7 · Mag rzuca iskrę: wilk 18/24 · Wilk odszedł.`,
  );
});

// Catches the creature's blow kept before the spell when the character acts first, which is the order
// the turn gives them (D-147, D-140).
test("with the character first, the spell's line comes before the creature's blow of the same turn", () => {
  // decision: D-140 "An exception to the first strike of the side that attacked is the character with „Rozbłysk” bought: it acts first in every turn of the encounter, also when the creature attacked."
  // decision: D-147 "From an attack the map run keeps its last encounter's facts and shows a wrapping paragraph in `text` as an entry of the chronicle in the game minute of the attack, which adds the turns while the encounter lasts: before the turns it gives the creature's starting health and program formatted from its action pairs, and after them it gives each action and its outcome in order, followed by the encounter's result"
  assert.equal(
    mageText(
      encounter({
        characterFirst: true,
        outcome: "creatureDeparted",
        exchanges: [turn(BLOW, cast("spark", 18, 6))],
      }),
    ),
    `${INTRO} Mag rzuca iskrę: wilk 18/24 · Wilk gryzie: −7 · Wilk odszedł.`,
  );
});

// Catches the flight by „Podmuch” worded as the creature's leaving („Wilk odszedł.”), or its line
// missing from the end of the encounter.
test("a flight by „Podmuch” the creature answers before ends the paragraph with „Wilk odleciał — starcie przerwane.”", () => {
  // decision: D-146 "„Podmuch” ends the encounter at the action of the character with no beaten creature: the attack remains unbeaten, and the record of the encounter gives that end a result of its own, other than the leaving of the creature at the limit of turns."
  // decision: D-147 "From an attack the map run keeps its last encounter's facts and shows a wrapping paragraph in `text` as an entry of the chronicle in the game minute of the attack, which adds the turns while the encounter lasts: before the turns it gives the creature's starting health and program formatted from its action pairs, and after them it gives each action and its outcome in order, followed by the encounter's result"
  assert.equal(
    mageText(
      encounter({
        characterFirst: false,
        outcome: "characterFled",
        exchanges: [turn(BLOW, cast("gust", 24))],
      }),
    ),
    `${INTRO} Wilk gryzie: −7 · Mag rzuca podmuch: wilk 24/24 · Wilk odleciał — starcie przerwane.`,
  );
});

// Catches a flight the character makes first, with no blow of the creature, given the creature's line
// before the spell's or none of the end.
test("a flight by „Podmuch” the character makes first, with no blow of the creature, ends with the spell's line and the flight", () => {
  // decision: D-146 "„Podmuch” ends the encounter at the action of the character with no beaten creature: the attack remains unbeaten, and the record of the encounter gives that end a result of its own, other than the leaving of the creature at the limit of turns."
  // decision: D-140 "An exception to the first strike of the side that attacked is the character with „Rozbłysk” bought: it acts first in every turn of the encounter, also when the creature attacked."
  assert.equal(
    mageText(
      encounter({
        characterFirst: true,
        outcome: "characterFled",
        exchanges: [turn(null, cast("gust", 24))],
      }),
    ),
    `${INTRO} Mag rzuca podmuch: wilk 24/24 · Wilk odleciał — starcie przerwane.`,
  );
});

// Catches a turn the creature loses to „Zawierucha” read as its dodge („Wilk odskakuje”), the lost turn
// stood before the character's spell when the character acts first, and the spell's health left out.
test("„Zawierucha” and the turns the creature loses after it read the creature getting up from the ground, the character first", () => {
  // decision: D-140 "After „Zawierucha” the creature loses its next two turns and the encounter goes on."
  // decision: D-140 "An exception to the first strike of the side that attacked is the character with „Rozbłysk” bought: it acts first in every turn of the encounter, also when the creature attacked."
  // decision: D-147 "From an attack the map run keeps its last encounter's facts and shows a wrapping paragraph in `text` as an entry of the chronicle in the game minute of the attack, which adds the turns while the encounter lasts: before the turns it gives the creature's starting health and program formatted from its action pairs, and after them it gives each action and its outcome in order, followed by the encounter's result"
  assert.equal(
    mageText(
      encounter({
        characterFirst: true,
        outcome: "creatureDefeated",
        exchanges: [
          turn(LOST, cast("gale", 24)),
          turn(LOST, cast("spark", 18, 6)),
          turn(null, cast("spark", 0, 6)),
        ],
      }),
    ),
    `${INTRO} Mag rzuca zawieruchę: wilk 24/24 · Wilk zbiera się z ziemi · Mag rzuca iskrę: wilk 18/24 · Wilk zbiera się z ziemi · Mag rzuca iskrę: wilk 0/24 · Wilk pokonany.`,
  );
});

// Catches the lost turn of the creature worded as a dodge, or put after the spell when the creature
// acts first, where the turn gives it first.
test("with the creature first, a turn it loses to „Zawierucha” reads its getting up before the spell of the same turn", () => {
  // decision: D-140 "After „Zawierucha” the creature loses its next two turns and the encounter goes on."
  // decision: D-147 "From an attack the map run keeps its last encounter's facts and shows a wrapping paragraph in `text` as an entry of the chronicle in the game minute of the attack, which adds the turns while the encounter lasts: before the turns it gives the creature's starting health and program formatted from its action pairs, and after them it gives each action and its outcome in order, followed by the encounter's result"
  assert.equal(
    mageText(
      encounter({
        characterFirst: false,
        outcome: "creatureDefeated",
        exchanges: [
          turn(LOST, cast("gale", 24)),
          turn(LOST, cast("spark", 18, 6)),
          turn(BLOW, cast("spark", 0, 6)),
        ],
      }),
    ),
    `${INTRO} Wilk zbiera się z ziemi · Mag rzuca zawieruchę: wilk 24/24 · Wilk zbiera się z ziemi · Mag rzuca iskrę: wilk 18/24 · Wilk gryzie: −7 · Mag rzuca iskrę: wilk 0/24 · Wilk pokonany.`,
  );
});

// Catches the refill and the break of a strike kept after the creature's blow when the character acts
// first, the order of the turn being broken where the spell lines are right.
test("with the character first, a strike's refill and break come before the creature's blow of the same turn", () => {
  // decision: D-340 "The refill of an empty slot of the gear (D-457) gives one entry of its own, „Bierze {przedmiot} z plecaka do ręki” for the main hand, {przedmiot} being the name of the item in the accusative, such as „Bierze tłuk z plecaka do ręki” and „Bierze włócznię z plecaka do ręki”, with no name of an actor, at the game minute the turns of its encounter resolve."
  // decision: D-340 "The break of a weapon (D-145) gives one entry of its own"
  // decision: D-147 "From an attack the map run keeps its last encounter's facts and shows a wrapping paragraph in `text` as an entry of the chronicle in the game minute of the attack, which adds the turns while the encounter lasts: before the turns it gives the creature's starting health and program formatted from its action pairs, and after them it gives each action and its outcome in order, followed by the encounter's result"
  const strike = {
    ruleId: 1,
    action: { kind: "strike", item: "stick" },
    refill: true,
    damage: 12,
    creatureHealth: 12,
    characterHealth: 93,
    broke: true,
  };
  assert.equal(
    mageText(
      encounter({
        characterFirst: true,
        outcome: "creatureDeparted",
        exchanges: [turn(BLOW, strike)],
      }),
    ),
    `${INTRO} Mag bierze patyk z plecaka do ręki · Mag uderza patykiem: wilk 12/24 · Patyk pękł · Wilk gryzie: −7 · Wilk odszedł.`,
  );
});

// Catches a result that a load gives back in another order, or with its lost turn or its flight worded
// as before the save: the words of a loaded encounter are those of the same encounter as it was played.
test("an encounter loaded from a saved game reads the same words, the character's order and the lost turn kept", () => {
  // decision: D-213 "Saved-game code turns a game state into the saved document of the current version of its shape, and an unknown value — a saved game state downloaded from the server or the unsaved game state kept in the page's memory (D-211) — into a game state or a refusal naming why, inside the simulation, no value a document can hold making it throw, and changing nothing passed to it"
  // decision: D-147 "The paragraph stands through „Wznów”, editing, a load of the saved game state and the frozen death or completion screen until another attack replaces it as the last one or „Restart” or „Zakończ” removes its map run; a completion before the turns keeps the attack description and leaves the outcome absent"
  // Ala bought „Rozbłysk”, so that the saved result may say the character acted first, and „Zawierucha”,
  // so that it may hold the turns the wolf lost to it (D-140).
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
    characterFirst: true,
    outcome: "creatureDefeated",
    exchanges: [
      turn(LOST, cast("gale", 24)),
      turn(LOST, cast("spark", 18, 6)),
      turn(null, cast("spark", 0, 6)),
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
  const { result } = loaded.run.lastCombat;
  assert.equal(result.characterFirst, true, "precondition");
  assert.equal(
    mageText(loaded.run.lastCombat),
    `${INTRO} Mag rzuca zawieruchę: wilk 24/24 · Wilk zbiera się z ziemi · Mag rzuca iskrę: wilk 18/24 · Wilk zbiera się z ziemi · Mag rzuca iskrę: wilk 0/24 · Wilk pokonany.`,
  );
});

/** A turn with what burning and slowing did in it, written out by hand. */
const effectTurn = (creatureAction, characterAction, creatureEffects) => ({
  ...turn(creatureAction, characterAction),
  creatureEffects,
});

/** An encounter with the bear, the creature first unless the case says otherwise. */
const withBear = (exchanges, { characterFirst = false, outcome } = {}) => ({
  ...encounter({
    characterFirst,
    outcome: outcome ?? "creatureDeparted",
    exchanges,
  }),
  creatureId: "bear",
});

const BEAR_INTRO = "Napada niedźwiedź (70/70). Niedźwiedź: Zawsze → Uderz.";
const burn = (creatureHealth, ends = false) => ({
  damage: 5,
  creatureHealth,
  ends,
});
const slow = (takesTurn, ends = false) => ({ takesTurn, ends });
const BITE = { kind: "strike", damage: 12, characterHealth: 80 };

// The two spells that leave the effects do not exist yet, so the case lays on the data, for its time,
// the status each of them reads in the paragraph.
// Catches a turn of an effect left out, the fire's sentence after the creature's action, the frost's
// sentence after it, and a turn slowing took read as getting up from the ground.
// decision: D-147 "The paragraph also gives each turn of an effect that lasts over turns (D-140) and the effect's end: a turn of burning reads „{creature} płonie: {creature} {health}/{most}” before the creature's action or its lost turn, a turn a slowing takes reads „{creature} grzęźnie w szronie”, a turn of a slowing in which the creature acts reads „{creature} brnie przez szron” before its action, and a turn a stunning takes reads „{creature} zbiera się z ziemi”, alone also where a slowing takes it too."
test("the first three turns of a mage with frost and ember read the turns of both effects word for word", () => {
  ACTIONS.testFrost = { status: "Rzuca szron" };
  ACTIONS.testEmber = { status: "Rzuca żar" };
  try {
    assert.equal(
      mageText(
        withBear([
          turn(BITE, cast("testFrost", 70)),
          effectTurn(LOST, cast("testEmber", 70), { slow: slow(true) }),
          effectTurn(BITE, cast("spark", 53, 12), {
            burn: burn(65),
            slow: slow(false),
          }),
        ]),
      ),
      `${BEAR_INTRO} Niedźwiedź gryzie: −12 · Mag rzuca szron: niedźwiedź 70/70 · Niedźwiedź grzęźnie w szronie · Mag rzuca żar: niedźwiedź 70/70 · Niedźwiedź płonie: niedźwiedź 65/70 · Niedźwiedź brnie przez szron · Niedźwiedź gryzie: −12 · Mag rzuca iskrę: niedźwiedź 53/70 · Niedźwiedź odszedł.`,
    );
  } finally {
    delete ACTIONS.testFrost;
    delete ACTIONS.testEmber;
  }
});

// Catches a turn that a stun and slowing take together read with a sentence of the frost, and the
// fire's sentence put after the lost turn.
// decision: D-147 "The paragraph also gives each turn of an effect that lasts over turns (D-140) and the effect's end: a turn of burning reads „{creature} płonie: {creature} {health}/{most}” before the creature's action or its lost turn, a turn a slowing takes reads „{creature} grzęźnie w szronie”, a turn of a slowing in which the creature acts reads „{creature} brnie przez szron” before its action, and a turn a stunning takes reads „{creature} zbiera się z ziemi”, alone also where a slowing takes it too."
test("a turn that a stun and slowing take together reads the getting up alone, the fire before it", () => {
  assert.equal(
    mageText(
      withBear([
        effectTurn(LOST, cast("spark", 53, 12), {
          burn: burn(65),
          slow: slow(false),
        }),
      ]),
    ),
    `${BEAR_INTRO} Niedźwiedź płonie: niedźwiedź 65/70 · Niedźwiedź zbiera się z ziemi · Mag rzuca iskrę: niedźwiedź 53/70 · Niedźwiedź odszedł.`,
  );
});

// Catches an end of an effect missing, put after the character's next action, or the two ends in the
// other order, in a turn the creature acts and in a turn it loses.
// decision: D-147 "The last turn of a burning is closed by „{creature} gaśnie” and the last turn of a slowing by „{creature} otrząsa się ze szronu”, each right after the creature's part of that turn, the burning's first where both end together, and neither where that part ends the encounter."
test("the last turn of burning and of slowing closes the creature's part with its end, the fire's first", () => {
  assert.equal(
    mageText(
      withBear([
        effectTurn(BITE, cast("spark", 53, 12), {
          burn: burn(65, true),
          slow: slow(false, true),
        }),
        effectTurn(LOST, cast("spark", 41, 12), { slow: slow(true, true) }),
        effectTurn(BITE, cast("spark", 29, 12), { burn: burn(36, true) }),
      ]),
    ),
    `${BEAR_INTRO} Niedźwiedź płonie: niedźwiedź 65/70 · Niedźwiedź brnie przez szron · Niedźwiedź gryzie: −12 · Niedźwiedź gaśnie · Niedźwiedź otrząsa się ze szronu · Mag rzuca iskrę: niedźwiedź 53/70 · Niedźwiedź grzęźnie w szronie · Niedźwiedź otrząsa się ze szronu · Mag rzuca iskrę: niedźwiedź 41/70 · Niedźwiedź płonie: niedźwiedź 36/70 · Niedźwiedź gryzie: −12 · Niedźwiedź gaśnie · Mag rzuca iskrę: niedźwiedź 29/70 · Niedźwiedź odszedł.`,
  );
  assert.equal(
    mageText(
      withBear(
        [
          effectTurn(BITE, cast("spark", 53, 12), {
            burn: burn(65, true),
          }),
        ],
        { characterFirst: true },
      ),
    ),
    `${BEAR_INTRO} Mag rzuca iskrę: niedźwiedź 53/70 · Niedźwiedź płonie: niedźwiedź 65/70 · Niedźwiedź gryzie: −12 · Niedźwiedź gaśnie · Niedźwiedź odszedł.`,
  );
});

// Catches the fire's turn left out where the creature has no action in it.
// decision: D-147 "The last turn of a burning is closed by „{creature} gaśnie” and the last turn of a slowing by „{creature} otrząsa się ze szronu”, each right after the creature's part of that turn, the burning's first where both end together, and neither where that part ends the encounter."
test("a fire that beats the creature reads its turn and then that the creature is beaten", () => {
  assert.equal(
    mageText(
      withBear([effectTurn(null, null, { burn: burn(0), slow: slow(false) })], {
        outcome: "creatureDefeated",
      }),
    ),
    `${BEAR_INTRO} Niedźwiedź płonie: niedźwiedź 0/70 · Niedźwiedź pokonany.`,
  );
});
