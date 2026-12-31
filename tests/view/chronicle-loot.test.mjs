// The chronicle's entry of the loot of a beaten attack (D-340, D-480): one entry with no actor, at the
// game minute the turns of the encounter resolve, after the paragraph of the encounter and after the
// entries of its turns; its words in the three forms — all taken, some lost, all lost — with the
// names of the items in lower case and a count before a name only above one. The expected words are
// written out by hand (D-73); the item names are the data's, „skóra wilka” and „kieł wilka”.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { createChronicle } from "../../dist/browser/view/chronicle.js";
import { eventEntry } from "../../dist/browser/view/chronicle-entries.js";
import { programFromRules } from "../sim/program-fixture.mjs";

const ALWAYS = { kind: "always" };
const entry = (item, count) => ({ item, count });
const KICK = programFromRules({ condition: ALWAYS, action: { kind: "kick" } });
const NO_STATE = { run: null };
// The character waits once the fight ends, since KICK fits no minute outside it: the simulation's own
// event after the loot, in the minute the turns resolve (D-340).
const WAITING_AFTER_THE_FIGHT = {
  minute: 1,
  text: "Czeka — żadna reguła nie pasuje",
};

/** A looted event of a wolf, in game minute 7. */
const looted = (taken, lost) => ({
  kind: "looted",
  minute: 7,
  creature: "wolf",
  taken,
  lost,
});

/** The chronicle's rows, oldest first: each a paragraph's minute or an entry's minute and text. */
function linesOf(chronicle) {
  return chronicle
    .window("all", 100)
    .rows.map((row) =>
      row.kind === "paragraph"
        ? { paragraph: row.minute }
        : { minute: row.entry.minute, text: row.entry.text },
    )
    .reverse();
}

/** A map run of Las at minute 0 whose character holds `stone` in the backpack, and whose wolf is beaten in minute 1. */
function wolfEncounter(stone) {
  const { run } = newMapRun(MAPS.forest, 1, KICK, {
    mapId: "forest",
    characterId: 1,
  });
  return {
    ...run,
    character: {
      ...run.character,
      backpack: { ...run.character.backpack, stone },
    },
    activeCombat: { creatureId: "wolf", attackMinute: 0, resolveMinute: 1 },
  };
}

test("the loot all taken gives „Bierze łup: skóra wilka, kieł wilka” with no actor, in the minute of the loot, as an action whose text has its own role", () => {
  // decision: D-340 "The loot a beaten attack leaves (D-480) gives one entry of its own, with no name of an actor, at the game minute the turns of its encounter resolve, after the paragraph of its encounter and the entries of its turns"
  // decision: D-480 "What the backpack cannot hold is lost, and the chronicle gives the loot and what of it was lost in an entry of its own (D-340)."
  assert.deepEqual(
    eventEntry(
      looted([entry("wolfHide", 1), entry("wolfFang", 1)], []),
      NO_STATE,
    ),
    {
      kind: "action",
      minute: 7,
      text: "Bierze łup: skóra wilka, kieł wilka",
      role: "text",
    },
  );
});

test("the loot some lost gives „Bierze łup: skóra wilka; przepada, bo plecak pełny: kieł wilka”", () => {
  // decision: D-340 "The loot a beaten attack leaves (D-480) gives one entry of its own, with no name of an actor, at the game minute the turns of its encounter resolve, after the paragraph of its encounter and the entries of its turns"
  // decision: D-480 "What the backpack cannot hold is lost, and the chronicle gives the loot and what of it was lost in an entry of its own (D-340)."
  assert.equal(
    eventEntry(looted([entry("wolfHide", 1)], [entry("wolfFang", 1)]), NO_STATE)
      ?.text,
    "Bierze łup: skóra wilka; przepada, bo plecak pełny: kieł wilka",
  );
});

test("the loot all lost gives „Łup przepada, bo plecak pełny: skóra wilka, kieł wilka”", () => {
  // decision: D-340 "The loot a beaten attack leaves (D-480) gives one entry of its own, with no name of an actor, at the game minute the turns of its encounter resolve, after the paragraph of its encounter and the entries of its turns"
  // decision: D-480 "What the backpack cannot hold is lost, and the chronicle gives the loot and what of it was lost in an entry of its own (D-340)."
  assert.equal(
    eventEntry(
      looted([], [entry("wolfHide", 1), entry("wolfFang", 1)]),
      NO_STATE,
    )?.text,
    "Łup przepada, bo plecak pełny: skóra wilka, kieł wilka",
  );
});

test("a lost carcass among a loot partly taken gives „za mało miejsca w plecaku” in place of „plecak pełny”", () => {
  // decision: D-1314 "Where a carcass that the list „Wynieś” asks for (D-480) is among the loot lost for want of room, the entry of the loot gives the reason „za mało miejsca w plecaku” in place of „plecak pełny” of D-340"
  assert.equal(
    eventEntry(
      looted(
        [entry("wolfHide", 1), entry("wolfFang", 1)],
        [entry("wolfCarcass", 1)],
      ),
      NO_STATE,
    )?.text,
    "Bierze łup: skóra wilka, kieł wilka; przepada, bo za mało miejsca w plecaku: tusza wilka",
  );
});

test("a lost carcass of a loot all lost gives „Łup przepada, bo za mało miejsca w plecaku: …”", () => {
  // decision: D-1314 "Where a carcass that the list „Wynieś” asks for (D-480) is among the loot lost for want of room, the entry of the loot gives the reason „za mało miejsca w plecaku” in place of „plecak pełny” of D-340"
  assert.equal(
    eventEntry(
      looted(
        [],
        [entry("wolfHide", 1), entry("wolfFang", 1), entry("wolfCarcass", 1)],
      ),
      NO_STATE,
    )?.text,
    "Łup przepada, bo za mało miejsca w plecaku: skóra wilka, kieł wilka, tusza wilka",
  );
});

test("a lost thing that is no carcass and takes more than one place gives „za mało miejsca w plecaku”", (t) => {
  // No thing of the data but a carcass takes more than one place, so the case lays 5 places on another.
  ITEMS.wolfHide.places = 5;
  t.after(() => delete ITEMS.wolfHide.places);
  assert.equal(
    eventEntry(looted([entry("wolfFang", 1)], [entry("wolfHide", 1)]), NO_STATE)
      .text,
    "Bierze łup: kieł wilka; przepada, bo za mało miejsca w plecaku: skóra wilka",
  );
});

test("a count above one stands before its name, and a count of one does not", () => {
  // decision: D-340 "Each list holds the names of its things in lower case joined by „, ”, with „{n} × ” before a name only where {n} is above 1"
  assert.equal(
    eventEntry(
      looted([entry("wolfHide", 2), entry("wolfFang", 1)], []),
      NO_STATE,
    )?.text,
    "Bierze łup: 2 × skóra wilka, kieł wilka",
  );
});

test("a loot with nothing taken and nothing lost gives no entry", () => {
  // decision: D-340 "The loot a beaten attack leaves (D-480) gives one entry of its own, with no name of an actor, at the game minute the turns of its encounter resolve, after the paragraph of its encounter and the entries of its turns"
  assert.equal(eventEntry(looted([], []), NO_STATE), null);
});

test("the entry of the loot comes after the paragraph and after the entries of the turns of its encounter", () => {
  // decision: D-340 "The loot a beaten attack leaves (D-480) gives one entry of its own, with no name of an actor, at the game minute the turns of its encounter resolve, after the paragraph of its encounter and the entries of its turns"
  // decision: D-340 "The entries of one encounter follow the order of its turns: in one turn the refill of the hand comes before the strike"
  const chronicle = createChronicle(NO_STATE);
  const refillTurn = {
    kind: "combatExchange",
    minute: 1,
    exchange: {
      characterAction: {
        action: { kind: "strike", item: "stick" },
        refill: true,
        broke: false,
      },
    },
  };
  chronicle.record(
    {
      state: NO_STATE,
      events: [
        { kind: "attacked", minute: 0, creature: "wolf" },
        refillTurn,
        { kind: "combatEnded", minute: 1, outcome: "creatureDefeated" },
        {
          ...looted([entry("wolfHide", 1), entry("wolfFang", 1)], []),
          minute: 1,
        },
      ],
    },
    NO_STATE,
  );
  assert.deepEqual(linesOf(chronicle), [
    { paragraph: 0 },
    { minute: 1, text: "Bierze patyk z plecaka do ręki" },
    { minute: 1, text: "Bierze łup: skóra wilka, kieł wilka" },
  ]);
});

test("a real encounter with a wolf that a character with room in the backpack beats gives the loot after its paragraph", () => {
  // decision: D-340 "The loot a beaten attack leaves (D-480) gives one entry of its own, with no name of an actor, at the game minute the turns of its encounter resolve, after the paragraph of its encounter and the entries of its turns"
  // decision: D-480 "A beaten attack leaves the loot the data of its creature give — from each wolf 1 skin and 1 fang, from the bear 1 fur, always"
  // decision: D-1314 "Of a carcass that stayed behind because the list does not ask for it the chronicle says nothing."
  const run = wolfEncounter(0);
  const step = stepMinute(run, MAPS.forest, KICK);
  assert.ok(
    step.events.some(
      (event) =>
        event.kind === "combatEnded" && event.outcome === "creatureDefeated",
    ),
    "precondition: the wolf is beaten",
  );
  const chronicle = createChronicle(NO_STATE);
  chronicle.record(
    {
      state: { run: step.run },
      events: [
        { kind: "attacked", minute: 0, creature: "wolf" },
        ...step.events,
      ],
    },
    NO_STATE,
  );
  assert.deepEqual(linesOf(chronicle), [
    { paragraph: 0 },
    { minute: 1, text: "Bierze łup: skóra wilka, kieł wilka" },
    WAITING_AFTER_THE_FIGHT,
  ]);
});

test("a real encounter with a wolf and room for one piece gives the taken skin and the lost fang in one entry", () => {
  // decision: D-340 "The loot a beaten attack leaves (D-480) gives one entry of its own, with no name of an actor, at the game minute the turns of its encounter resolve, after the paragraph of its encounter and the entries of its turns: „Bierze łup: {lista}” where all of it goes into the backpack, „Bierze łup: {wzięte}; przepada, bo plecak pełny: {stracone}” where a part of it does"
  // decision: D-480 "What the backpack cannot hold is lost, and the chronicle gives the loot and what of it was lost in an entry of its own (D-340)."
  const step = stepMinute(wolfEncounter(14), MAPS.forest, KICK);
  const chronicle = createChronicle(NO_STATE);
  chronicle.record(
    {
      state: { run: step.run },
      events: [
        { kind: "attacked", minute: 0, creature: "wolf" },
        ...step.events,
      ],
    },
    NO_STATE,
  );
  assert.deepEqual(linesOf(chronicle), [
    { paragraph: 0 },
    {
      minute: 1,
      text: "Bierze łup: skóra wilka; przepada, bo plecak pełny: kieł wilka",
    },
    WAITING_AFTER_THE_FIGHT,
  ]);
});

test("a real encounter with a wolf and a full backpack gives the whole loot as lost in one entry", () => {
  // decision: D-340 "The loot a beaten attack leaves (D-480) gives one entry of its own, with no name of an actor, at the game minute the turns of its encounter resolve, after the paragraph of its encounter and the entries of its turns: „Bierze łup: {lista}” where all of it goes into the backpack, „Bierze łup: {wzięte}; przepada, bo plecak pełny: {stracone}” where a part of it does, and „Łup przepada, bo plecak pełny: {lista}” where none does"
  // decision: D-480 "What the backpack cannot hold is lost, and the chronicle gives the loot and what of it was lost in an entry of its own (D-340)."
  const step = stepMinute(wolfEncounter(15), MAPS.forest, KICK);
  const chronicle = createChronicle(NO_STATE);
  chronicle.record(
    {
      state: { run: step.run },
      events: [
        { kind: "attacked", minute: 0, creature: "wolf" },
        ...step.events,
      ],
    },
    NO_STATE,
  );
  assert.deepEqual(linesOf(chronicle), [
    { paragraph: 0 },
    {
      minute: 1,
      text: "Łup przepada, bo plecak pełny: skóra wilka, kieł wilka",
    },
    WAITING_AFTER_THE_FIGHT,
  ]);
});
