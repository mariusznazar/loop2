import assert from "node:assert/strict";
import { test } from "node:test";
import { BRANCHES } from "../../dist/browser/sim/data/skills.js";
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

const WOLF_INTRO =
  "Napada wilk (24/24). Wilk: gryzie (zwykły cios) → skacze (mocny cios). Wilk unika ciosu bronią i kopnięcia.";
const BEAR_INTRO =
  "Napada niedźwiedź (66/66). Niedźwiedź: bije łapą (zwykły cios) → bije łapą (zwykły cios) → przygniata (mocny cios). Niedźwiedź na cios bronią odpowiada ciosem.";
const FOX_INTRO =
  "Napada lis (30/30). Lis: kąsa (zwykły cios) → mocno kąsa (mocny cios). Lis się nie broni.";

/** The creature's blow of a round, hitting with no dodge of the character unless `more` says so. */
const blow = (damage = 4, more = {}) => ({
  kind: "strike",
  damage,
  characterHealth: 93,
  missed: false,
  defence: null,
  ...more,
});

/** The character's action of a round, a blow of the stick unless `more` says so. */
const act = (more = {}) => ({
  ruleId: 1,
  action: { kind: "strike", item: "stick" },
  refill: false,
  damage: 6,
  creatureHealth: 18,
  characterHealth: 93,
  broke: false,
  missed: false,
  reaction: null,
  ...more,
});

/** A round of the fight: its parts, the first blow of the sequence announced with no defence. */
const round = (characterAction, creatureAction = blow(), more = {}) => ({
  announced: 0,
  defends: false,
  characterAction,
  creatureAction,
  ...more,
});

/** The round the creature loses: it announces nothing and does not defend. */
const lostRound = (characterAction) =>
  round(characterAction, { kind: "lost" }, { announced: null });

/** The paragraph of an encounter with `creatureId` whose rounds are `exchanges`. */
const fought = (
  exchanges,
  { creatureId = "wolf", outcome = "creatureDeparted", words } = {},
) =>
  combatText(
    {
      ...creature,
      creatureId,
      result: {
        characterHealth: 93,
        creatureHealth: 18,
        outcome,
        ruleStarts: { 1: 1 },
        exchanges,
      },
    },
    words ?? archetypeWords("elementalMage"),
  );

/** The words of the first round with no defence, before the character's action. */
const ANNOUNCED = "Wilk szykuje się do ugryzienia";

// decision: D-147 "From an attack the map run keeps its last encounter's facts and shows a wrapping paragraph in `text` as an entry of the chronicle in the game minute of the attack, which adds the turns while the encounter lasts: before the turns it gives the creature's starting health and its whole sequence of moves (D-1240) with the kind of each, and after them it gives the turns in order, followed by the encounter's result"
// decision: D-147 "Before the turns the paragraph also gives one sentence on the creature's defence."
// Catches a move left out of the sequence, one given without its kind, and a sentence on the defence
// missing or taken from another creature.
test("before the turns, the line reads the health, the whole sequence with the kind of each blow and the defence, for each creature", () => {
  // decision: D-148 "An attacking creature appears in the encounter's text"
  assert.equal(mageText(creature), WOLF_INTRO);
  assert.equal(mageText({ ...creature, creatureId: "bear" }), BEAR_INTRO);
  assert.equal(mageText({ ...creature, creatureId: "fox" }), FOX_INTRO);
});

// Catches the parts of a round out of order, the announcement left out or without the defence the
// creature is ready for, and a result missing from the end.
// decision: D-147 "Each round reads the creature's announcement, then the action of the character and the reaction of the creature, saying whether the blow hit or missed and whether the creature was thrown over, and then the blow of the creature and the defence of the character."
test("a round reads the announcement with the defence, the action, the reaction and the blow, and the paragraph ends with the result", () => {
  // decision: D-148 "An attacking creature appears in the encounter's text"
  assert.equal(
    fought(
      [
        round(act({ reaction: { kind: "dodge", avoided: false } }), blow(), {
          defends: true,
        }),
      ],
      { outcome: "creatureDefeated" },
    ),
    `${WOLF_INTRO} ${ANNOUNCED}, ma siły na obronę · Mag uderza patykiem: wilk 18/24 · Wilk nie zdąża uskoczyć · Wilk gryzie: −4 · Wilk pokonany.`,
  );
});

// Catches the announcement or the blow worded by another move than the one the round announced.
// decision: D-147 "Each round reads the creature's announcement, then the action of the character and the reaction of the creature, saying whether the blow hit or missed and whether the creature was thrown over, and then the blow of the creature and the defence of the character."
test("the announcement and the blow read the words of the move the round announced", () => {
  const text = fought([round(null, blow(24), { announced: 2 })], {
    creatureId: "bear",
  });
  assert.equal(
    text,
    `${BEAR_INTRO} Niedźwiedź szykuje się do przygniecenia · Niedźwiedź przygniata: −24 · Niedźwiedź odszedł.`,
  );
});

// Catches the paragraph throwing, and with it the page of a loaded game, on a blow the creature's sequence
// does not hold, and the damage or the readiness lost with the words.
// decision: D-213 "The load refuses a document only where it is badly formed — a key missing, foreign or not its own, a number of a wrong type or out of its range, an identifier the game's data do not hold, a reference the simulation follows that leads nowhere, a hole in a list, or a count of pieces other than the pieces in the places they stand in — and it loads as it stands a well-formed game state that today's rules and data of the game would not make, trimming and repairing nothing."
test("a blow the creature's sequence does not hold reads as an attack with no name of its own, with its defence and damage", () => {
  assert.equal(
    fought([
      round(null, blow(4), { announced: 9, defends: true }),
      round(null, blow(0), { announced: 2 }),
    ]),
    `${WOLF_INTRO} Wilk szykuje się do ataku, ma siły na obronę · Wilk atakuje: −4 · Wilk szykuje się do ataku · Wilk atakuje: cios zablokowany · Wilk odszedł.`,
  );
});

// Catches a dodge read as a failed one, a counterattack without its damage or with a blocked one as „−0”,
// and a kick that took the creature's stamina left untold.
// decision: D-147 "Each round reads the creature's announcement, then the action of the character and the reaction of the creature, saying whether the blow hit or missed and whether the creature was thrown over, and then the blow of the creature and the defence of the character."
test("each reaction of the creature has its words after the action, and none where it did not react", () => {
  const after = (creatureId, reaction, more = {}) =>
    fought([round(act({ reaction, ...more }), null)], { creatureId });
  assert.match(
    after("wolf", { kind: "dodge", avoided: true }, { missed: true }),
    / Mag uderza patykiem: wilk 18\/24 · Wilk uskakuje, cios chybia · Wilk odszedł\.$/u,
  );
  assert.match(
    after("bear", { kind: "counterattack", damage: 15, characterHealth: 78 }),
    / niedźwiedź 18\/66 · Niedźwiedź oddaje: −15 · Niedźwiedź odszedł\.$/u,
  );
  assert.match(
    after("bear", { kind: "counterattack", damage: 0, characterHealth: 93 }),
    / · Niedźwiedź oddaje: cios zablokowany · Niedźwiedź odszedł\.$/u,
  );
  assert.match(
    after("bear", { kind: "drained" }, { action: { kind: "kick" } }),
    / Mag kopie: niedźwiedź 18\/66 · Niedźwiedź traci siły na obronę · Niedźwiedź odszedł\.$/u,
  );
  assert.match(
    after("wolf", null),
    / Mag uderza patykiem: wilk 18\/24 · Wilk odszedł\.$/u,
  );
});

// Catches the two failures of a dodge told for each other, a miss told as a blocked blow, and the damage
// of „Kontra” left out or told for a dodge that dealt none.
// decision: D-147 "Each round reads the creature's announcement, then the action of the character and the reaction of the creature, saying whether the blow hit or missed and whether the creature was thrown over, and then the blow of the creature and the defence of the character."
// decision: D-147 "A dodge that fails reads „Unik się nie udał”, and a dodge the character's resource does not reach reads „Brak sił na unik”."
// decision: D-144 "„Kontra” wounds at each successful dodge; its numbers are D-498's."
test("the character's defence reads after the blow: the miss, the failed dodge or the want of strength", () => {
  const text = (more, damage = 4) => fought([round(null, blow(damage, more))]);
  const dodge = (avoided, damage = 0, creatureHealth = 24) => ({
    kind: "dodge",
    ruleId: 2,
    avoided,
    damage,
    creatureHealth,
  });
  const start = `${WOLF_INTRO} ${ANNOUNCED}`;
  assert.equal(
    text({ missed: true, defence: dodge(true) }, 0),
    `${start} · Wilk gryzie · Mag odskakuje, cios chybia · Wilk odszedł.`,
  );
  assert.equal(
    text({ missed: true, defence: dodge(true, 4, 20) }, 0),
    `${start} · Wilk gryzie · Mag odskakuje, cios chybia · Kontra: wilk 20/24 · Wilk odszedł.`,
  );
  assert.equal(
    text({ defence: dodge(false) }),
    `${start} · Wilk gryzie: −4 · Unik się nie udał · Wilk odszedł.`,
  );
  assert.equal(
    text({ defence: { kind: "noStrength" } }),
    `${start} · Wilk gryzie: −4 · Brak sił na unik · Wilk odszedł.`,
  );
});

// Catches a creature thrown over by „Podcięcie” that is not told, and the same words given for a kick it
// dodged or for one after which it takes its turn.
// decision: D-147 "Each round reads the creature's announcement, then the action of the character and the reaction of the creature, saying whether the blow hit or missed and whether the creature was thrown over, and then the blow of the creature and the defence of the character."
// decision: D-147 "A turn the creature loses, whatever took it, reads „{creature} traci turę”."
test("a kick that throws the creature over is told, and the round it then loses reads „traci turę”", () => {
  const kick = (reaction, missed = false) =>
    act({ action: { kind: "kick" }, creatureHealth: 21, reaction, missed });
  const hit = { kind: "dodge", avoided: false };
  assert.equal(
    fought([
      round(kick(hit), blow(), { defends: true }),
      lostRound(kick(null)),
    ]),
    `${WOLF_INTRO} ${ANNOUNCED}, ma siły na obronę · Mag kopie: wilk 21/24 · Wilk nie zdąża uskoczyć · Wilk przewraca się na ziemię · Wilk gryzie: −4 · Mag kopie: wilk 21/24 · Wilk traci turę · Wilk odszedł.`,
  );
  const dodged = fought([
    round(kick({ kind: "dodge", avoided: true }, true)),
    lostRound(null),
  ]);
  assert.doesNotMatch(dodged, /przewraca/u);
  const standing = fought([round(kick(hit)), round(null)]);
  assert.doesNotMatch(standing, /przewraca/u);
});

// Catches a chronicle that knows by name which action throws a creature over, apart from the data of
// the branch that does it.
// decision: D-147 "Each round reads the creature's announcement, then the action of the character and the reaction of the creature, saying whether the blow hit or missed and whether the creature was thrown over, and then the blow of the creature and the defence of the character."
test("a creature thrown over after any action the data of the branch name is told", () => {
  const { actions } = BRANCHES.legSweep.effect;
  const struck = act({
    creatureHealth: 21,
    reaction: { kind: "dodge", avoided: false },
  });
  const rounds = [round(struck, blow(), { defends: true }), lostRound(null)];
  assert.doesNotMatch(fought(rounds), /przewraca/u);
  actions.push("strike");
  try {
    assert.match(fought(rounds), /Wilk przewraca się na ziemię/u);
  } finally {
    actions.pop();
  }
});

// decision: D-147 "From an attack the map run keeps its last encounter's facts and shows a wrapping paragraph in `text` as an entry of the chronicle in the game minute of the attack, which adds the turns while the encounter lasts: before the turns it gives the creature's starting health and its whole sequence of moves (D-1240) with the kind of each, and after them it gives the turns in order, followed by the encounter's result"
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
            announced: 0,
            defends: false,
            creatureAction: blow(),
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
    `${WOLF_INTRO} ${ANNOUNCED} · Mag uciska ranę: zdrowie 71/100 · Wilk gryzie: −4 · Wilk odszedł.`,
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
            announced: 0,
            defends: false,
            creatureAction: blow(),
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
            announced: 0,
            defends: false,
            creatureAction: blow(),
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
    `${WOLF_INTRO} ${ANNOUNCED} · Mag bierze opatrunek z plecaka do kieszeni · Mag uciska ranę: zdrowie 93/100 · Wilk gryzie: −4 · Wilk odszedł.`,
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
            announced: 0,
            defends: false,
            creatureAction: blow(),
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
    `${WOLF_INTRO} ${ANNOUNCED} · Mag bierze tłuk z plecaka do ręki · Mag uderza tłukiem: wilk 12/24 · Wilk gryzie: −4 · Wilk odszedł.`,
  );
  assert.equal(
    text("stick"),
    `${WOLF_INTRO} ${ANNOUNCED} · Mag bierze patyk z plecaka do ręki · Mag uderza patykiem: wilk 12/24 · Wilk gryzie: −4 · Wilk odszedł.`,
  );
});

// Catches a break left out of the paragraph, one worded with another item than the weapon that broke,
// one put after the result, and one given for a strike that did not break its weapon (the case of the
// resolved encounter above has none).
// decision: D-147 "From an attack the map run keeps its last encounter's facts and shows a wrapping paragraph in `text` as an entry of the chronicle in the game minute of the attack, which adds the turns while the encounter lasts: before the turns it gives the creature's starting health and its whole sequence of moves (D-1240) with the kind of each, and after them it gives the turns in order, followed by the encounter's result"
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
            announced: 0,
            defends: false,
            creatureAction: blow(),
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
    `${WOLF_INTRO} ${ANNOUNCED} · Mag uderza patykiem: wilk 0/24 · Patyk pękł · Wilk gryzie: −4 · Wilk pokonany.`,
  );
  assert.equal(
    text("club", "creatureDeparted", 12),
    `${WOLF_INTRO} ${ANNOUNCED} · Mag uderza tłukiem: wilk 12/24 · Tłuk pękł · Wilk gryzie: −4 · Wilk odszedł.`,
  );
});

// Catches a break that stands after the refill of the next turn, and a refill that stands after its
// own strike: the words follow the turns, and within a turn the refill comes before the strike.
// decision: D-147 "From an attack the map run keeps its last encounter's facts and shows a wrapping paragraph in `text` as an entry of the chronicle in the game minute of the attack, which adds the turns while the encounter lasts: before the turns it gives the creature's starting health and its whole sequence of moves (D-1240) with the kind of each, and after them it gives the turns in order, followed by the encounter's result"
test("a break in one turn is read before the refill of the next turn, each turn in the order of its actions", () => {
  const turn = (item, refill, broke, creatureHealth) => ({
    announced: 0,
    defends: false,
    creatureAction: blow(),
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
    `${WOLF_INTRO} ${ANNOUNCED} · Mag uderza patykiem: wilk 12/24 · Patyk pękł · Wilk gryzie: −4 · ${ANNOUNCED} · Mag bierze tłuk z plecaka do ręki · Mag uderza tłukiem: wilk 0/24 · Wilk gryzie: −4 · Wilk pokonany.`,
  );
});

// Catches a blow that takes no health written as „−0”, and the words of a blocked blow written for a
// blow that takes health.
test("a creature's blow that takes no health reads as a blocked blow, with no number", () => {
  // decision: D-147 "A creature's blow that takes no health, its whole damage taken by the protection of the character (D-144), reads in the paragraph as blocked, in the words of its move, as „{creature} gryzie: cios zablokowany” at a bite, with the creature's name and no number."
  assert.equal(
    fought([round(null, blow(0)), round(null, blow(1))]),
    `${WOLF_INTRO} ${ANNOUNCED} · Wilk gryzie: cios zablokowany · ${ANNOUNCED} · Wilk gryzie: −1 · Wilk odszedł.`,
  );
  assert.match(
    fought([round(null, blow(0))], { creatureId: "bear" }),
    / Niedźwiedź bije łapą: cios zablokowany · Niedźwiedź odszedł\.$/u,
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
            round(
              null,
              blow(4, {
                missed: true,
                defence: {
                  kind: "dodge",
                  ruleId: 1,
                  avoided: true,
                  damage: 0,
                  creatureHealth: 18,
                },
              }),
            ),
          ],
        },
      },
      archetypeWords("craftsman"),
    ),
    `${WOLF_INTRO} ${ANNOUNCED} · Wilk gryzie · Rzemieślnik odskakuje, cios chybia · Rzemieślnik zginął w walce.`,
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
            announced: 0,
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
      text(action).endsWith(` ${ANNOUNCED} · ${words} · Wilk odszedł.`),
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
    ["club", "Mag rzuca tłukiem: niedźwiedź 46/66"],
    ["stoneKnife", "Mag rzuca kamiennym nożem: niedźwiedź 46/66"],
    ["fangKnife", "Mag rzuca nożem z kła: niedźwiedź 46/66"],
    ["spear", "Mag rzuca włócznią: niedźwiedź 46/66"],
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
            announced: 0,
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
          announced: 0,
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
      " Mag bierze kamienny nóż z plecaka do ręki · Mag rzuca kamiennym nożem: niedźwiedź 46/66 · Niedźwiedź odszedł.",
    ),
    text,
  );
});

test("the line of a fight on a journey reads the health and the defence of the distance it began at", () => {
  // decision: D-1512 "In a journey the health of the creature that the record of an encounter reads (D-147) is that of the distance from the camp where the fight began."
  // decision: D-1264 "The fight shows no words of that distance."
  const bear = { ...creature, creatureId: "bear", result: null };
  const text = mageText({ ...bear, tilesToCamp: 25 });
  assert.match(text, /^Napada niedźwiedź \(104\/104\)\./);
  // Nothing else differs from the line of the same fight on a map.
  assert.equal(text, mageText(bear).replace("(66/66)", "(104/104)"));
});
