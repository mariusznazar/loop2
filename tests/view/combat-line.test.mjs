import assert from "node:assert/strict";
import { test } from "node:test";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { combatText } from "../../dist/browser/view/combat-line.js";
import { archetypeWords } from "../../dist/browser/view/archetype-words.js";

/** The paragraph of an encounter of the mage, whose rows begin with „Mag”. */
const mageText = (combat) =>
  combatText(combat, archetypeWords("elementalMage"));

const creature = {
  creatureId: "wolf",
  attackMinute: 10,
  resolveMinute: 15,
  result: null,
};

test("before the turns, the line reads the creature health and ordered program from creature data", () => {
  // decision: D-147 "From an attack the map run keeps its last encounter's facts and shows a wrapping paragraph in `text` as an entry of the chronicle in the game minute of the attack, which adds the turns while the encounter lasts: before the turns it gives the creature's starting health and program formatted from its action pairs, and after them it gives each action and its outcome in order, followed by the encounter's result"
  // decision: D-147 "The paragraph stands through „Wznów”, editing, a load of the saved game state and the frozen death or completion screen until another attack replaces it as the last one or „Restart” or „Zakończ” removes its map run; a completion before the turns keeps the attack description and leaves the outcome absent"
  // decision: D-148 "An attacking creature appears in the encounter's text"
  assert.equal(
    mageText(creature),
    "Napada wilk (24/24). Wilk: Zdrowie poniżej 8 pkt → Odskocz; Zawsze → Uderz.",
  );
});

test("a resolved encounter lists both actions and ends with its result", () => {
  // decision: D-147 "From an attack the map run keeps its last encounter's facts and shows a wrapping paragraph in `text` as an entry of the chronicle in the game minute of the attack, which adds the turns while the encounter lasts: before the turns it gives the creature's starting health and program formatted from its action pairs, and after them it gives each action and its outcome in order, followed by the encounter's result"
  // decision: D-148 "An attacking creature appears in the encounter's text"
  assert.equal(
    mageText({
      ...creature,
      result: {
        characterHealth: 93,
        creatureHealth: 18,
        outcome: "creatureDefeated",
        ruleStarts: { 1: 1 },
        exchanges: [
          {
            creatureAction: { kind: "strike", damage: 7, characterHealth: 93 },
            characterAction: {
              ruleId: 1,
              action: { kind: "strike", item: "stick" },
              refill: false,
              damage: 6,
              creatureHealth: 18,
              characterHealth: 93,
              broke: false,
            },
          },
        ],
      },
    }),
    "Napada wilk (24/24). Wilk: Zdrowie poniżej 8 pkt → Odskocz; Zawsze → Uderz. Wilk gryzie: −7 · Mag uderza patykiem: wilk 18/24 · Wilk pokonany.",
  );
});

// decision: D-147 "From an attack the map run keeps its last encounter's facts and shows a wrapping paragraph in `text` as an entry of the chronicle in the game minute of the attack, which adds the turns while the encounter lasts: before the turns it gives the creature's starting health and program formatted from its action pairs, and after them it gives each action and its outcome in order, followed by the encounter's result"
test("a turn of „Ucisk” reads „Mag uciska ranę” with the mage's health after the turn cut down to a whole number as the body row writes it, and no creature's health", () => {
  assert.equal(
    mageText({
      ...creature,
      result: {
        characterHealth: 71.1,
        creatureHealth: 24,
        outcome: "creatureDeparted",
        ruleStarts: { 1: 1 },
        exchanges: [
          {
            creatureAction: {
              kind: "strike",
              damage: 7,
              characterHealth: 71.1,
            },
            characterAction: {
              ruleId: 1,
              action: { kind: "pressure" },
              refill: false,
              damage: 0,
              creatureHealth: 24,
              characterHealth: 71.1,
            },
          },
        ],
      },
    }),
    "Napada wilk (24/24). Wilk: Zdrowie poniżej 8 pkt → Odskocz; Zawsze → Uderz. Wilk gryzie: −7 · Mag uciska ranę: zdrowie 71/100 · Wilk odszedł.",
  );
});

test("the health after a turn of „Ucisk” that is whole, or just short of the next whole number, is cut down, never rounded up", () => {
  const text = (health) =>
    mageText({
      ...creature,
      result: {
        characterHealth: health,
        creatureHealth: 24,
        outcome: "creatureDeparted",
        ruleStarts: { 1: 1 },
        exchanges: [
          {
            creatureAction: { kind: "strike", damage: 7, characterHealth: 1 },
            characterAction: {
              ruleId: 1,
              action: { kind: "pressure" },
              refill: false,
              damage: 0,
              creatureHealth: 24,
              characterHealth: health,
            },
          },
        ],
      },
    });
  assert.match(text(100), /Mag uciska ranę: zdrowie 100\/100/);
  assert.match(text(59.95), /Mag uciska ranę: zdrowie 59\/100/);
});

// decision: D-457 "An empty slot of the gear stays empty until a rule puts something on it or the character uses an action that takes a piece from that slot. That action then takes a fitting piece from the backpack into the slot itself and acts at once, with no time besides its own."
test("a turn of „Ucisk” that refilled an empty pocket reads the refill of the pocket before its turn", () => {
  assert.equal(
    mageText({
      ...creature,
      result: {
        characterHealth: 93,
        creatureHealth: 24,
        outcome: "creatureDeparted",
        ruleStarts: { 1: 1 },
        exchanges: [
          {
            creatureAction: { kind: "strike", damage: 7, characterHealth: 93 },
            characterAction: {
              ruleId: 1,
              action: { kind: "pressure", item: "bandage" },
              refill: true,
              damage: 0,
              creatureHealth: 24,
              characterHealth: 93,
            },
          },
        ],
      },
    }),
    "Napada wilk (24/24). Wilk: Zdrowie poniżej 8 pkt → Odskocz; Zawsze → Uderz. Wilk gryzie: −7 · Mag bierze opatrunek z plecaka do kieszeni · Mag uciska ranę: zdrowie 93/100 · Wilk odszedł.",
  );
});

// Catches the words of the refill that stay with the place, with the stick written in, so that the
// club taken into the empty hand reads as the stick.
// decision: D-340 "The refill of an empty slot of the gear (D-457) gives one entry of its own, „Bierze {przedmiot} z plecaka do ręki” for the main hand, {przedmiot} being the name of the item in the accusative, such as „Bierze tłuk z plecaka do ręki” and „Bierze włócznię z plecaka do ręki”, with no name of an actor, at the game minute the turns of its encounter resolve."
test("a strike that refilled the empty main hand reads „Mag bierze {przedmiot} z plecaka do ręki” with the item the strike names, before the strike", () => {
  const text = (item) =>
    mageText({
      ...creature,
      result: {
        characterHealth: 93,
        creatureHealth: 12,
        outcome: "creatureDeparted",
        ruleStarts: { 1: 1 },
        exchanges: [
          {
            creatureAction: { kind: "strike", damage: 7, characterHealth: 93 },
            characterAction: {
              ruleId: 1,
              action: { kind: "strike", item },
              refill: true,
              damage: 12,
              creatureHealth: 12,
              characterHealth: 93,
              broke: false,
            },
          },
        ],
      },
    });
  assert.equal(
    text("club"),
    "Napada wilk (24/24). Wilk: Zdrowie poniżej 8 pkt → Odskocz; Zawsze → Uderz. Wilk gryzie: −7 · Mag bierze tłuk z plecaka do ręki · Mag uderza tłukiem: wilk 12/24 · Wilk odszedł.",
  );
  assert.equal(
    text("stick"),
    "Napada wilk (24/24). Wilk: Zdrowie poniżej 8 pkt → Odskocz; Zawsze → Uderz. Wilk gryzie: −7 · Mag bierze patyk z plecaka do ręki · Mag uderza patykiem: wilk 12/24 · Wilk odszedł.",
  );
});

// Catches a break left out of the paragraph, one worded with another item than the weapon that broke,
// one put after the result, and one given for a strike that did not break its weapon (the case of the
// resolved encounter above has none).
// decision: D-147 "From an attack the map run keeps its last encounter's facts and shows a wrapping paragraph in `text` as an entry of the chronicle in the game minute of the attack, which adds the turns while the encounter lasts: before the turns it gives the creature's starting health and program formatted from its action pairs, and after them it gives each action and its outcome in order, followed by the encounter's result"
test("a strike that broke its weapon reads „{Przedmiot} pękł” right after the strike, before the result", () => {
  const text = (item, outcome, creatureHealth) =>
    mageText({
      ...creature,
      result: {
        characterHealth: 93,
        creatureHealth,
        outcome,
        ruleStarts: { 1: 1 },
        exchanges: [
          {
            creatureAction: { kind: "strike", damage: 7, characterHealth: 93 },
            characterAction: {
              ruleId: 1,
              action: { kind: "strike", item },
              refill: false,
              damage: 6,
              creatureHealth,
              characterHealth: 93,
              broke: true,
            },
          },
        ],
      },
    });
  assert.equal(
    text("stick", "creatureDefeated", 0),
    "Napada wilk (24/24). Wilk: Zdrowie poniżej 8 pkt → Odskocz; Zawsze → Uderz. Wilk gryzie: −7 · Mag uderza patykiem: wilk 0/24 · Patyk pękł · Wilk pokonany.",
  );
  assert.equal(
    text("club", "creatureDeparted", 12),
    "Napada wilk (24/24). Wilk: Zdrowie poniżej 8 pkt → Odskocz; Zawsze → Uderz. Wilk gryzie: −7 · Mag uderza tłukiem: wilk 12/24 · Tłuk pękł · Wilk odszedł.",
  );
});

// Catches a break that stands after the refill of the next turn, and a refill that stands after its
// own strike: the words follow the turns, and within a turn the refill comes before the strike.
// decision: D-147 "From an attack the map run keeps its last encounter's facts and shows a wrapping paragraph in `text` as an entry of the chronicle in the game minute of the attack, which adds the turns while the encounter lasts: before the turns it gives the creature's starting health and program formatted from its action pairs, and after them it gives each action and its outcome in order, followed by the encounter's result"
test("a break in one turn is read before the refill of the next turn, each turn in the order of its actions", () => {
  const turn = (item, refill, broke, creatureHealth) => ({
    creatureAction: { kind: "strike", damage: 7, characterHealth: 93 },
    characterAction: {
      ruleId: 1,
      action: { kind: "strike", item },
      refill,
      damage: 12,
      creatureHealth,
      characterHealth: 93,
      broke,
    },
  });
  assert.equal(
    mageText({
      ...creature,
      result: {
        characterHealth: 93,
        creatureHealth: 0,
        outcome: "creatureDefeated",
        ruleStarts: { 1: 2 },
        exchanges: [
          turn("stick", false, true, 12),
          turn("club", true, false, 0),
        ],
      },
    }),
    "Napada wilk (24/24). Wilk: Zdrowie poniżej 8 pkt → Odskocz; Zawsze → Uderz. Wilk gryzie: −7 · Mag uderza patykiem: wilk 12/24 · Patyk pękł · Wilk gryzie: −7 · Mag bierze tłuk z plecaka do ręki · Mag uderza tłukiem: wilk 0/24 · Wilk pokonany.",
  );
});

// Catches a paragraph that reads a dodge with „Kontra” damage as a bare „Mag odskakuje”, which hides the
// creature's health after the counter, and one that reads the health of a dodge that dealt none.
// decision: D-144 "„Odskocz” with a bought „Kontra” also deals damage to the creature at the moment of the dodge, only while the character holds no shield in the second hand, and that damage can end the encounter (D-146)"
// decision: D-147 "From an attack the map run keeps its last encounter's facts and shows a wrapping paragraph in `text` as an entry of the chronicle in the game minute of the attack, which adds the turns while the encounter lasts: before the turns it gives the creature's starting health and program formatted from its action pairs, and after them it gives each action and its outcome in order, followed by the encounter's result"
test("a dodge that dealt damage with „Kontra” reads „Mag odskakuje” with the creature's health after it, as a strike does", () => {
  const text = (damage, creatureHealth, outcome) =>
    mageText({
      ...creature,
      result: {
        characterHealth: 93,
        creatureHealth,
        outcome,
        ruleStarts: { 1: 1 },
        exchanges: [
          {
            creatureAction: { kind: "strike", damage: 7, characterHealth: 93 },
            characterAction: {
              ruleId: 1,
              action: { kind: "dodge" },
              refill: false,
              damage,
              creatureHealth,
              characterHealth: 93,
              broke: false,
            },
          },
        ],
      },
    });
  assert.equal(
    text(4, 20, "creatureDeparted"),
    "Napada wilk (24/24). Wilk: Zdrowie poniżej 8 pkt → Odskocz; Zawsze → Uderz. Wilk gryzie: −7 · Mag odskakuje: wilk 20/24 · Wilk odszedł.",
  );
  assert.equal(
    text(0, 24, "creatureDeparted"),
    "Napada wilk (24/24). Wilk: Zdrowie poniżej 8 pkt → Odskocz; Zawsze → Uderz. Wilk gryzie: −7 · Mag odskakuje · Wilk odszedł.",
  );
  assert.equal(
    text(24, 0, "creatureDefeated"),
    "Napada wilk (24/24). Wilk: Zdrowie poniżej 8 pkt → Odskocz; Zawsze → Uderz. Wilk gryzie: −7 · Mag odskakuje: wilk 0/24 · Wilk pokonany.",
  );
});

// Catches a blow that takes no health written as „−0”, and the words of a blocked blow written for a
// blow that takes health.
test("a creature's blow that takes no health reads as a blocked blow, with no number", () => {
  // decision: D-147 "A creature's blow that takes no health, its whole damage taken by a shield or by the waiting reduction (D-144), reads in the paragraph „{creature} gryzie: cios zablokowany”, with the creature's name and no number."
  const turn = (damage, characterHealth) => ({
    creatureAction: { kind: "strike", damage, characterHealth },
    characterAction: null,
  });
  const text = (creatureId, exchanges) =>
    mageText({
      ...creature,
      creatureId,
      result: {
        characterHealth: exchanges.at(-1).creatureAction.characterHealth,
        creatureHealth: 24,
        outcome: "creatureDeparted",
        characterFirst: false,
        ruleStarts: {},
        exchanges,
      },
    });
  assert.equal(
    text("wolf", [turn(0, 100), turn(1, 99)]),
    "Napada wilk (24/24). Wilk: Zdrowie poniżej 8 pkt → Odskocz; Zawsze → Uderz. Wilk gryzie: cios zablokowany · Wilk gryzie: −1 · Wilk odszedł.",
  );
  assert.match(
    text("bear", [turn(0, 100)]),
    / Niedźwiedź gryzie: cios zablokowany · Niedźwiedź odszedł\.$/u,
  );
});

// Catches rows that keep the mage's word for a craftsman, and a death that ends with the mage's words.
test("a craftsman's rows begin with „Rzemieślnik”, and its death ends the paragraph with „Rzemieślnik zginął w walce.”", () => {
  assert.equal(
    combatText(
      {
        ...creature,
        result: {
          characterHealth: 0,
          creatureHealth: 18,
          outcome: "characterDied",
          ruleStarts: { 1: 1 },
          exchanges: [
            {
              creatureAction: { kind: "strike", damage: 7, characterHealth: 0 },
              characterAction: {
                ruleId: 1,
                action: { kind: "dodge" },
                refill: false,
                damage: 0,
                creatureHealth: 18,
                characterHealth: 0,
                broke: false,
              },
            },
          ],
        },
      },
      archetypeWords("craftsman"),
    ),
    "Napada wilk (24/24). Wilk: Zdrowie poniżej 8 pkt → Odskocz; Zawsze → Uderz. Wilk gryzie: −7 · Rzemieślnik odskakuje · Rzemieślnik zginął w walce.",
  );
});

// Catches a blow that names no weapon, one that names it in another case than the instrumental, a
// weapon taken from another item than the one the strike names, a kick given a weapon, and a weapon
// that broke at the blow left unnamed.
// decision: D-147 "A blow of „Uderz” names its weapon by the instrumental of that item's name that the items' data give (D-444), as „Mag uderza włócznią: wilk 18/24”, and a kick names no weapon."
test("an ordinary blow names its weapon with the instrumental of the item's name, and a kick names none", () => {
  const text = (action, broke = false) =>
    mageText({
      ...creature,
      result: {
        characterHealth: 93,
        creatureHealth: 18,
        outcome: "creatureDeparted",
        ruleStarts: { 1: 1 },
        exchanges: [
          {
            creatureAction: null,
            characterAction: {
              ruleId: 1,
              action,
              refill: false,
              damage: 6,
              creatureHealth: 18,
              characterHealth: 93,
              broke,
            },
          },
        ],
      },
    });
  const blows = [
    [{ kind: "strike", item: "stick" }, "Mag uderza patykiem: wilk 18/24"],
    [{ kind: "strike", item: "club" }, "Mag uderza tłukiem: wilk 18/24"],
    [
      { kind: "strike", item: "stoneKnife" },
      "Mag uderza kamiennym nożem: wilk 18/24",
    ],
    [{ kind: "strike", item: "spear" }, "Mag uderza włócznią: wilk 18/24"],
    [
      { kind: "strike", item: "fangKnife" },
      "Mag uderza nożem z kła: wilk 18/24",
    ],
    [{ kind: "kick" }, "Mag kopie: wilk 18/24"],
  ];
  for (const [action, words] of blows)
    assert.ok(
      text(action).endsWith(`Zawsze → Uderz. ${words} · Wilk odszedł.`),
      text(action),
    );
  assert.match(
    text({ kind: "strike", item: "spear" }, true),
    / Mag uderza włócznią: wilk 18\/24 · Włócznia pękła · Wilk odszedł\.$/u,
  );
});

// Catches a throw that names no weapon, and one that names it in another case than the instrumental or
// takes it from another item than the one the throw names.
// decision: D-147 "A throw of „Rzuć” names its weapon by the same instrumental from the same data, as „Mag rzuca kamiennym nożem: niedźwiedź 46/70”."
test("a throw names its weapon with the instrumental of the item's name, for each of the four weapons", () => {
  const throws = [
    ["club", "Mag rzuca tłukiem: niedźwiedź 46/70"],
    ["stoneKnife", "Mag rzuca kamiennym nożem: niedźwiedź 46/70"],
    ["fangKnife", "Mag rzuca nożem z kła: niedźwiedź 46/70"],
    ["spear", "Mag rzuca włócznią: niedźwiedź 46/70"],
  ];
  for (const [item, words] of throws) {
    const text = mageText({
      ...creature,
      creatureId: "bear",
      result: {
        characterHealth: 93,
        creatureHealth: 46,
        outcome: "creatureDeparted",
        ruleStarts: { 1: 1 },
        exchanges: [
          {
            creatureAction: null,
            characterAction: {
              ruleId: 1,
              action: { kind: "throwWeapon", item },
              refill: false,
              damage: 24,
              creatureHealth: 46,
              characterHealth: 93,
              broke: false,
            },
          },
        ],
      },
    });
    assert.ok(text.endsWith(` ${words} · Niedźwiedź odszedł.`), text);
  }
});

// Catches a kick in the paw read as a plain kick, one that names a weapon, and one that takes the
// creature's health from another creature.
// decision: D-771 "„Kopnij w łapę”, an action of combat with no target and no item that the bought branch „Kop w łapę” opens, deals no damage and lowers each blow of the creature, from its next one to the end of the encounter, by a third of the damage the creature's data give the blow, rounded down."
test("a kick in the paw reads „Mag kopie w łapę” with the creature's health, and names no weapon", () => {
  const text = mageText({
    ...creature,
    creatureId: "bear",
    result: {
      characterHealth: 93,
      creatureHealth: 70,
      outcome: "creatureDeparted",
      ruleStarts: { 1: 1 },
      exchanges: [
        {
          creatureAction: null,
          characterAction: {
            ruleId: 1,
            action: { kind: "kickPaw" },
            refill: false,
            damage: 0,
            creatureHealth: 70,
            characterHealth: 93,
            broke: false,
          },
        },
      ],
    },
  });
  assert.ok(
    text.endsWith(" Mag kopie w łapę: niedźwiedź 70/70 · Niedźwiedź odszedł."),
    text,
  );
});

// Catches a weapon taken from the backpack that is named once instead of twice, and a throw that reads
// a break, though a thrown weapon is lost and never breaks.
// decision: D-340 "The refill of an empty slot of the gear (D-457) gives one entry of its own, „Bierze {przedmiot} z plecaka do ręki” for the main hand, {przedmiot} being the name of the item in the accusative, such as „Bierze tłuk z plecaka do ręki” and „Bierze włócznię z plecaka do ręki”, with no name of an actor, at the game minute the turns of its encounter resolve."
// decision: D-147 "A throw of „Rzuć” names its weapon by the same instrumental from the same data, as „Mag rzuca kamiennym nożem: niedźwiedź 46/70”."
test("a throw of a weapon taken from the backpack names it twice, and a throw never reads a break", () => {
  const text = mageText({
    ...creature,
    creatureId: "bear",
    result: {
      characterHealth: 93,
      creatureHealth: 46,
      outcome: "creatureDeparted",
      ruleStarts: { 1: 1 },
      exchanges: [
        {
          creatureAction: null,
          characterAction: {
            ruleId: 1,
            action: { kind: "throwWeapon", item: "stoneKnife" },
            refill: true,
            damage: 24,
            creatureHealth: 46,
            characterHealth: 93,
            broke: false,
          },
        },
      ],
    },
  });
  assert.ok(
    text.endsWith(
      " Mag bierze kamienny nóż z plecaka do ręki · Mag rzuca kamiennym nożem: niedźwiedź 46/70 · Niedźwiedź odszedł.",
    ),
    text,
  );
});

// Catches the condition of a creature's rule written without the word of its direction, without the
// item it names, or in another form than the line of a program writes it.
test("the condition of a creature's program reads its name, direction, number and item", () => {
  // decision: D-306 "The name of a condition holds no direction."
  const before = CREATURES.wolf.rules;
  CREATURES.wolf.rules = [
    {
      condition: {
        kind: "itemBelow",
        item: "stick",
        value: 3,
        opposite: true,
      },
      action: { kind: "strike" },
    },
  ];
  try {
    assert.equal(
      mageText(creature),
      "Napada wilk (24/24). Wilk: Zapas co najmniej 3 szt. · Patyk → Uderz.",
    );
  } finally {
    CREATURES.wolf.rules = before;
  }
});
