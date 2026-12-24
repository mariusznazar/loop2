// The sentence the paragraph of an encounter gives the power of an enchanted weapon (D-147, D-791):
// right after the blow at which the power acted, with the accusative of the creature's name, and
// none for a power that waited. Every paragraph is written out by hand: the wolf strikes 7 and has 24
// health, the bear strikes 12 and has 70 health.
import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { archetypeWords } from "../../dist/browser/view/archetype-words.js";
import { combatText } from "../../dist/browser/view/combat-line.js";
import { programFromRules } from "../sim/program-fixture.mjs";

const mageText = (combat) =>
  combatText(combat, archetypeWords("elementalMage"));

const WOLF_INTRO =
  "Napada wilk (24/24). Wilk: Zdrowie poniżej 8 pkt → Odskocz; Zawsze → Uderz.";
const BEAR_INTRO = "Napada niedźwiedź (70/70). Niedźwiedź: Zawsze → Uderz.";
const FOX_INTRO = "Napada lis (36/36). Lis: Zawsze → Uderz.";

/** A blow of the club that leaves the creature at `creatureHealth`, with the power it carried. */
const blow = (creatureHealth, more = {}) => ({
  ruleId: 1,
  action: { kind: "strike", item: "club" },
  refill: false,
  damage: 2,
  creatureHealth,
  characterHealth: 88,
  broke: false,
  ...more,
});

/** An encounter written out by hand, the creature acting first in every turn. */
const encounter = (creatureId, exchanges) => ({
  creatureId,
  attackMinute: 10,
  resolveMinute: 15,
  result: {
    characterHealth: 88,
    creatureHealth: 1,
    outcome: "creatureDeparted",
    characterFirst: false,
    ruleStarts: { 1: 1 },
    exchanges,
  },
});

const turn = (characterAction, creatureAction = null) => ({
  creatureAction,
  characterAction,
});

// Catches a power told with another sentence, a name in another case than the accusative of the
// creature's data, and the sentence left out or put inside the sentence of the blow.
// decision: D-147 "The power of an enchanted weapon (D-791) has a sentence of its own right after the blow at which it acts, „Płomyk z broni oślepia {creature}”, „Broń podpala {creature}” or „Broń mrozi {creature}”, with the form of the creature's name that its data give, as „Broń mrozi niedźwiedzia”, while of a power that only waits the paragraph says nothing."
test("each power of a weapon has its own sentence right after the blow, with the creature's accusative", () => {
  const cases = [
    [
      "wolf",
      "flame",
      `${WOLF_INTRO} Mag uderza tłukiem: wilk 22/24 · Płomyk z broni oślepia wilka · Wilk odszedł.`,
      22,
    ],
    [
      "bear",
      "ember",
      `${BEAR_INTRO} Mag uderza tłukiem: niedźwiedź 68/70 · Broń podpala niedźwiedzia · Niedźwiedź odszedł.`,
      68,
    ],
    [
      "fox",
      "frost",
      `${FOX_INTRO} Mag uderza tłukiem: lis 34/36 · Broń mrozi lisa · Lis odszedł.`,
      34,
    ],
  ];
  for (const [creatureId, power, words, health] of cases)
    assert.equal(
      mageText(encounter(creatureId, [turn(blow(health, { power }))])),
      words,
    );
});

// Catches a power told after „Uderz” alone, or before the words of the throw.
// decision: D-791 "The power of a weapon acts at the first blow of „Uderz” or throw of „Rzuć” with it at which nothing makes the power wait"
test("a throw of an enchanted weapon reads the sentence of the power right after the throw", () => {
  const thrown = blow(34, {
    action: { kind: "throwWeapon", item: "club" },
    damage: 36,
    power: "ember",
  });
  assert.equal(
    mageText(encounter("bear", [turn(thrown)])),
    `${BEAR_INTRO} Mag rzuca tłukiem: niedźwiedź 34/70 · Broń podpala niedźwiedzia · Niedźwiedź odszedł.`,
  );
});

// Catches the sentence of the power put after the break of the weapon or after the creature's part of
// the next turn, and the sentences of the frost's turns changed by the power.
// decision: D-147 "The power of an enchanted weapon (D-791) has a sentence of its own right after the blow at which it acts, „Płomyk z broni oślepia {creature}”, „Broń podpala {creature}” or „Broń mrozi {creature}”, with the form of the creature's name that its data give, as „Broń mrozi niedźwiedzia”, while of a power that only waits the paragraph says nothing."
test("a frost blow at the bear that breaks the weapon reads the power, the break and then the turn the frost takes", () => {
  const bite = { kind: "strike", damage: 12, characterHealth: 88 };
  const frozen = {
    ...turn(null, { kind: "lost" }),
    creatureEffects: { slow: { takesTurn: true, ends: true } },
  };
  assert.equal(
    mageText(
      encounter("bear", [
        turn(blow(68, { broke: true, power: "frost" }), bite),
        frozen,
      ]),
    ),
    `${BEAR_INTRO} Niedźwiedź gryzie: −12 · Mag uderza tłukiem: niedźwiedź 68/70 · Broń mrozi niedźwiedzia · Tłuk pękł · Niedźwiedź grzęźnie w szronie · Niedźwiedź otrząsa się ze szronu · Niedźwiedź odszedł.`,
  );
});

// Catches a sentence taken from the weapon in the hand and not from the record of the turn: the power
// waits for the end of „Zawierucha”, and the wolf is beaten before it.
// decision: D-147 "The power of an enchanted weapon (D-791) has a sentence of its own right after the blow at which it acts, „Płomyk z broni oślepia {creature}”, „Broń podpala {creature}” or „Broń mrozi {creature}”, with the form of the creature's name that its data give, as „Broń mrozi niedźwiedzia”, while of a power that only waits the paragraph says nothing."
test("a fight in which the power of the weapon only waited says nothing of it", () => {
  const program = programFromRules(
    { condition: { kind: "always" }, action: { kind: "gale" } },
    { condition: { kind: "always" }, action: { kind: "strike", item: "club" } },
  );
  const { run } = newMapRun(
    MAPS.forest,
    1,
    program,
    { mapId: "forest", characterId: 1 },
    { skills: {}, hasNatureEnergy: true },
  );
  const club = pieceOfKind("club");
  const enchanted = {
    ...club,
    numbers: { ...club.numbers, damage: 12, blows: 30 },
    enchantment: { kind: "frost", value: 1 },
  };
  const result = resolveCombat(
    {
      ...run,
      // One „Zawierucha”, which costs 30.
      natureEnergy: 30,
      character: {
        ...run.character,
        gear: { ...run.character.gear, mainHand: "club" },
        gearPieces: { ...run.character.gearPieces, mainHand: enchanted },
      },
    },
    "wolf",
    program,
  );

  assert.equal(
    mageText({
      creatureId: "wolf",
      attackMinute: 10,
      resolveMinute: 15,
      result,
    }),
    `${WOLF_INTRO} Wilk gryzie: −7 · Mag rzuca zawieruchę: wilk 24/24 · Wilk zbiera się z ziemi · Mag uderza tłukiem: wilk 12/24 · Wilk zbiera się z ziemi · Mag uderza tłukiem: wilk 0/24 · Wilk pokonany.`,
  );
});
