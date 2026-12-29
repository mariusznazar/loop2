// The words of the gear on the screen of a map run (D-456 to D-458): „Teraz” and the chronicle write
// „Zakłada {rzecz}” for „Załóż”, the paragraph of an encounter writes the refill of an empty main hand
// as an element of its own before the strike, and the scene counts „Załóż” among the actions that take
// pieces out of the backpack. The input is written out by hand, so each case states the words it
// expects (D-73).
import assert from "node:assert/strict";
import { test } from "node:test";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import {
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { combatText } from "../../dist/browser/view/combat-line.js";
import { archetypeWords } from "../../dist/browser/view/archetype-words.js";
import {
  gearBadges,
  pieceNumbers,
  pieceWords,
} from "../../dist/browser/view/gear-lines.js";
import { eventEntry } from "../../dist/browser/view/chronicle-entries.js";
import { nowRows } from "../../dist/browser/view/now-lines.js";
import { sceneEffect } from "../../dist/browser/view/scene-gathering.js";
import { programFromRules } from "../sim/program-fixture.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const ALWAYS = { kind: "always" };
const EQUIP_STICK = { kind: "equip", item: "stick" };
const EQUIP_BANDAGE = { kind: "equip", item: "bandage" };
const STICK = { kind: "gather", resource: "stick" };
const SENT = { mapId: "forest", characterId: 1 };

/** The paragraph of an encounter of the mage, whose rows begin with „Mag”. */
const mageText = (combat) =>
  combatText(combat, archetypeWords("elementalMage"));

const PROGRAM = {
  groups: [
    {
      id: 1,
      name: "Pierwsza",
      condition: ALWAYS,
      rules: [{ id: 1, condition: ALWAYS, action: EQUIP_STICK }],
    },
  ],
};

const creature = {
  creatureId: "wolf",
  attackMinute: 10,
  resolveMinute: 15,
  result: null,
};

test("Teraz writes „Zakłada {rzecz}” for „Załóż”, the status of the action and the name of its target", () => {
  // decision: D-334 "„Załóż” alone reads otherwise, as „Zakłada {rzecz}”, {rzecz} being the name of the thing in the accusative, such as „Zakłada włócznię”."
  assert.equal(ACTIONS.equip.status, "Zakłada");
  const row = nowRows(
    {
      now: {
        kind: "action",
        ruleId: 1,
        action: EQUIP_STICK,
        minutesLeft: 1,
        minutes: 1,
      },
      next: { kind: "rule", ruleId: 1, action: EQUIP_BANDAGE },
    },
    PROGRAM,
    false,
    archetypeWords("elementalMage"),
  );
  assert.equal(row.now.text, "Zakłada patyk");
  assert.equal(row.now.right, "reguła 1.1 · zostało 1 z 1 min");
  assert.deepEqual(row.now.icon, { icon: "equip", plate: "combat" });
  // „Potem” keeps the sentence of the action: „Załóż — Opatrunek”, the target capitalized.
  assert.equal(row.next.text, "Załóż — Opatrunek");
});

test("the chronicle writes „Zakłada {rzecz}” when „Załóż” starts", () => {
  assert.deepEqual(
    eventEntry(
      {
        kind: "activityStarted",
        minute: 7,
        activity: { kind: "rule", ruleId: 1, action: EQUIP_BANDAGE },
      },
      null,
    ),
    { kind: "action", minute: 7, text: "Zakłada opatrunek", role: "text" },
  );
});

// decision: D-147 "From an attack the map run keeps its last encounter's facts and shows a wrapping paragraph in `text` as an entry of the chronicle in the game minute of the attack, which adds the turns while the encounter lasts: before the turns it gives the creature's starting health and program formatted from its action pairs, and after them it gives each action and its outcome in order, followed by the encounter's result"
test("a turn of „Załóż” gives „Mag zakłada {rzecz}” with no health of the creature", () => {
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
              action: EQUIP_STICK,
              refill: false,
              damage: 0,
              creatureHealth: 24,
              characterHealth: 93,
            },
          },
        ],
      },
    }),
    "Napada wilk (24/24). Wilk: Zdrowie poniżej 8 pkt → Odskocz; Zawsze → Uderz. Wilk gryzie: −7 · Mag zakłada patyk · Wilk odszedł.",
  );
});

/** The words of „Teraz” for a program whose only rule is the „Załóż” of `item`. */
function nowOfEquip(item) {
  const action = { kind: "equip", item };
  const rows = nowRows(
    {
      now: {
        kind: "action",
        ruleId: 1,
        action,
        minutesLeft: 1,
        minutes: 1,
      },
      next: { kind: "rule", ruleId: 1, action },
    },
    PROGRAM,
    false,
    archetypeWords("elementalMage"),
  );
  return { now: rows.now.text, next: rows.next.text };
}

// Catches a sentence that writes the nominative where the name of a feminine or a plural item needs the
// accusative, and „Potem”, which names the rule, losing its nominative.
test("„Teraz” and the chronicle name the item of „Załóż” in the accusative, and „Potem” keeps the rule's words", () => {
  // decision: D-334 "„Załóż” alone reads otherwise, as „Zakłada {rzecz}”, {rzecz} being the name of the thing in the accusative, such as „Zakłada włócznię”."
  assert.deepEqual(nowOfEquip("spear"), {
    now: "Zakłada włócznię",
    next: "Załóż — Włócznia",
  });
  assert.equal(nowOfEquip("fiberCap").now, "Zakłada czapkę z włókna");
  const started = eventEntry(
    {
      kind: "activityStarted",
      minute: 7,
      activity: {
        kind: "rule",
        ruleId: 1,
        action: { kind: "equip", item: "spear" },
      },
    },
    null,
  );
  assert.equal(started.text, "Zakłada włócznię");
});

/** A turn of the mage with the wolf's strike before it, the character's action as given. */
const turnOf = (characterAction) => ({
  creatureAction: { kind: "strike", damage: 7, characterHealth: 93 },
  characterAction: {
    ruleId: 1,
    refill: false,
    damage: 6,
    creatureHealth: 18,
    characterHealth: 93,
    broke: false,
    ...characterAction,
  },
});

/** The elements of the paragraph of an encounter of one turn that are the character's own. */
const ownWords = (characterAction) =>
  mageText({
    ...creature,
    result: {
      characterHealth: 93,
      creatureHealth: 18,
      outcome: "creatureDeparted",
      ruleStarts: { 1: 1 },
      exchanges: [turnOf(characterAction)],
    },
  })
    .split(" · ")
    .filter((part) => part.startsWith("Mag "))
    .filter((part) => !part.includes("uderza"));

test("the paragraph of an encounter and the chronicle write the refill and the break of a spear in the feminine", () => {
  // decision: D-340 "The refill of an empty slot of the gear (D-457) gives one entry of its own, „Bierze {przedmiot} z plecaka do ręki” for the main hand, {przedmiot} being the name of the item in the accusative, such as „Bierze tłuk z plecaka do ręki” and „Bierze włócznię z plecaka do ręki”, with no name of an actor, at the game minute the turns of its encounter resolve."
  // decision: D-340 "The break of a weapon (D-145) gives one entry of its own, „{Przedmiot} pękł”, the verb taking the gender of the item's name, „pękł”, „pękła”, „pękło” or „pękły”, such as „Patyk pękł” and „Włócznia pękła”, with no name of an actor, at the game minute of the strike, when the turns of its encounter resolve, after the paragraph of its encounter as the refill stands."
  const strike = {
    action: { kind: "strike", item: "spear" },
    refill: true,
    broke: true,
  };
  const text = mageText({
    ...creature,
    result: {
      characterHealth: 93,
      creatureHealth: 18,
      outcome: "creatureDeparted",
      ruleStarts: { 1: 1 },
      exchanges: [turnOf(strike)],
    },
  });
  assert.ok(
    text.includes(
      "Mag bierze włócznię z plecaka do ręki · Mag uderza włócznią: wilk 18/24 · Włócznia pękła",
    ),
    text,
  );
  const entry = (event) => eventEntry(event, null).text;
  assert.equal(
    entry({ kind: "combatExchange", minute: 15, exchange: turnOf(strike) }),
    "Bierze włócznię z plecaka do ręki",
  );
  assert.equal(
    entry({ kind: "pieceBroke", minute: 15, item: "spear" }),
    "Włócznia pękła",
  );
  assert.equal(
    entry({ kind: "pieceBroke", minute: 15, item: "fiberLeggings" }),
    "Nogawice z włókna pękły",
  );
  // No weapon is neuter today, so the fourth form is read at a neuter item that no strike breaks.
  assert.equal(
    entry({ kind: "pieceBroke", minute: 15, item: "bearFur" }),
    "Futro niedźwiedzia pękło",
  );
  assert.deepEqual(
    ownWords({ action: { kind: "equip", item: "spear" }, damage: 0 }),
    ["Mag zakłada włócznię"],
  );
  assert.deepEqual(
    ownWords({
      action: { kind: "pressure", item: "poultice" },
      refill: true,
      damage: 0,
    })[0],
    "Mag bierze okład z ziół z plecaka do kieszeni",
  );
});

// decision: D-457 "An empty slot of the gear stays empty until a rule puts something on it or the character uses an action that takes a piece from that slot. That action then takes a fitting piece from the backpack into the slot itself and acts at once, with no time besides its own."
test("a strike that refilled the empty main hand reads its refill as an element before the strike", () => {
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
              refill: true,
              damage: 6,
              creatureHealth: 18,
              characterHealth: 93,
              broke: false,
            },
          },
        ],
      },
    }),
    "Napada wilk (24/24). Wilk: Zdrowie poniżej 8 pkt → Odskocz; Zawsze → Uderz. Wilk gryzie: −7 · Mag bierze patyk z plecaka do ręki · Mag uderza patykiem: wilk 18/24 · Wilk pokonany.",
  );
});

// Catches a refill that leaves no line of its own in the chronicle, a line that keeps the actor the
// paragraph of the encounter gives it, a line for a turn that did not refill, one for a turn in
// which the character did nothing and a line that names the stick whatever piece the strike takes.
test("the chronicle writes the refill of an empty main hand as a line of its own with no actor, naming the piece taken, at the minute the turns resolve", () => {
  // decision: D-340 "The refill of an empty slot of the gear (D-457) gives one entry of its own"
  const turn = (characterAction) => ({
    kind: "combatExchange",
    minute: 15,
    exchange: {
      creatureAction: { kind: "strike", damage: 7, characterHealth: 93 },
      characterAction,
    },
  });
  const strike = (refill, item = "stick") => ({
    ruleId: 1,
    action: { kind: "strike", item },
    refill,
    damage: 6,
    creatureHealth: 18,
    characterHealth: 93,
    broke: false,
  });
  assert.deepEqual(eventEntry(turn(strike(true)), null), {
    kind: "action",
    minute: 15,
    text: "Bierze patyk z plecaka do ręki",
    role: "text",
  });
  assert.deepEqual(eventEntry(turn(strike(true, "club")), null), {
    kind: "action",
    minute: 15,
    text: "Bierze tłuk z plecaka do ręki",
    role: "text",
  });
  assert.equal(eventEntry(turn(strike(false)), null), null);
  assert.equal(eventEntry(turn(null), null), null);
});

// Catches a refill of an empty pocket that the chronicle words with the main hand's refill, and a
// turn of „Ucisk” with no refill that gives an entry.
test("the chronicle writes the refill of an empty pocket by „Ucisk” as a line of its own with no actor, and a turn of „Ucisk” with no refill gives none", () => {
  // decision: D-340 "The refill of an empty slot of the gear (D-457) gives one entry of its own"
  const turn = (refill) => ({
    kind: "combatExchange",
    minute: 15,
    exchange: {
      creatureAction: { kind: "strike", damage: 7, characterHealth: 93 },
      characterAction: {
        ruleId: 1,
        action: { kind: "pressure", item: "bandage" },
        refill,
        damage: 0,
        creatureHealth: 24,
        characterHealth: 93,
        broke: false,
      },
    },
  });
  assert.deepEqual(eventEntry(turn(true), null), {
    kind: "action",
    minute: 15,
    text: "Bierze opatrunek z plecaka do kieszeni",
    role: "text",
  });
  assert.equal(eventEntry(turn(false), null), null);
});

// decision: D-367 "The scene shows an effect of the end of a gathering, D-365 or D-366, only in a reading of a map run that goes on, drawn from a previous reading of the same map run, in which exactly one gathering ended and no action that takes pieces out of the backpack ended, and which a map run started does not accompany; it places the effect at the place the mage stands or walks to at the previous reading, or, with „Obchód”, which walks between the two sides of its prop (D-364), at the place the character has reached, and the icon of D-365 goes on with a character whose „Obchód” goes on."
test("the end of „Załóż” in the same reading as a gathering leaves the scene no effect of the gathering", () => {
  const program = setProgram(
    withEdgeSolved(newKnowingGame()),
    programFromRules({ condition: ALWAYS, action: { kind: "explore" } }),
  ).state;
  const sentState = send(
    createCharacter(program, "Ala").state,
    SENT,
    1760000000000,
  ).state;
  const withStick = (count) => ({
    ...sentState,
    run: {
      ...sentState.run,
      character: {
        ...sentState.run.character,
        backpack: { ...sentState.run.character.backpack, stick: count },
      },
    },
  });
  const finished = (action) => ({
    kind: "activityFinished",
    minute: 10,
    activity: { kind: "rule", ruleId: 1, action },
  });
  // A gathering that hit, alone in its reading, shows its effect; with „Załóż” ending in the same
  // reading the net change of the backpack tells nothing of it, so the scene shows none.
  assert.notEqual(
    sceneEffect(withStick(0), withStick(1), [finished(STICK)], 42),
    null,
  );
  assert.equal(
    sceneEffect(
      withStick(0),
      withStick(1),
      [finished(STICK), finished(EQUIP_STICK)],
      42,
    ),
    null,
  );
});

// Catches the minutes of shortening written after a tool that shortens nothing, a line that reads
// „0 min szybciej” on the tile of a flint, and a count that is not the uses less the wear.
test("the words of a tool that shortens nothing give its uses left and no minutes", () => {
  // decision: D-467 "A flint, which lies in the backpack, gives „Krzesiwo — {n}/{limit} użyć” in the name and the details of its tile in the chest, and „, {m} min szybciej” after it only where its piece shortens something"
  const noShortening = {
    kind: "stoneHatchet",
    numbers: { shortening: 0, uses: 30 },
    wear: 6,
  };
  assert.equal(pieceNumbers(noShortening), "24/30 użyć");
  assert.equal(pieceWords(noShortening), "Toporek — 24/30 użyć");
});

// Catches a tool whose piece holds no shortening at all, which the words read as a missing number: the
// numbers must give its uses alone, with no minutes and no „NaN”, as a shortening of 0 does.
test("the words of a piece whose numbers leave the shortening out give its uses left and no minutes", () => {
  // decision: D-467 "A flint, which lies in the backpack, gives „Krzesiwo — {n}/{limit} użyć” in the name and the details of its tile in the chest, and „, {m} min szybciej” after it only where its piece shortens something"
  const noShorteningNumber = {
    kind: "stoneHatchet",
    numbers: { uses: 27 },
    wear: 3,
  };
  assert.equal(pieceNumbers(noShorteningNumber), "24/27 użyć");
  assert.equal(pieceWords(noShorteningNumber), "Toporek — 24/27 użyć");
});

// Catches the enchantment written by the words of a piece alone, so that the details of the chest, which
// write the numbers under the name, or the badge of the main hand on a map run lose it.
test("the numbers of an enchanted piece and the badge of the main hand carry its enchantment", () => {
  // decision: D-467 "The words of an enchanted piece give its enchantment after its numbers in each of these places, as „Tłuk — 16/22 ciosów, 14 obrażeń, płomyk 4”, „żar 5 na turę” or „szron” there, and „Kaftan ze skóry — 480/900 min, −26 % chłodu, ciepło 60 min”, the whole time of the warmth."
  const club = {
    kind: "club",
    numbers: { damage: 14, blows: 22 },
    wear: 6,
    enchantment: { kind: "ember", value: 5 },
  };
  assert.equal(pieceNumbers(club), "16/22 ciosów, 14 obrażeń, żar 5 na turę");
  const noGear = {
    mainHand: null,
    secondHand: null,
    head: null,
    torso: null,
    legs: null,
    pocket1: null,
    pocket2: null,
    pocket3: null,
    back: null,
  };
  const [badge] = gearBadges({
    gear: { ...noGear, mainHand: "club" },
    gearPieces: { ...noGear, mainHand: club },
    wear: {},
  });
  assert.equal(
    badge.text,
    "tłuk w ręku (Tłuk — 16/22 ciosów, 14 obrażeń, żar 5 na turę)",
  );
});
