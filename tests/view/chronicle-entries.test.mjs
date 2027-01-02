// The entries of a change of the copy (D-342, D-348, D-292): the
// comparison of the copy's program before an act and after it, with the hint of a move the editor
// gives. The programs are written out by hand, so each case states the words it expects (D-73): the
// numbers are the editor's, the group's number and the rule's in the group (D-292), and a sentence
// is the rule in one string, „{condition} → {action}”, in the words of the data's labels.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { sameHex } from "../../dist/browser/sim/hex.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import {
  copyChangeTexts,
  eventEntries,
  eventEntry,
} from "../../dist/browser/view/chronicle-entries.js";
import { programFromRules, ruleActivity } from "../sim/program-fixture.mjs";

const ALWAYS = { kind: "always" };
const rule = (id, action, condition = ALWAYS) => ({ id, condition, action });
const group = (id, name, rules, condition = ALWAYS) => ({
  id,
  name,
  condition,
  rules,
});

// Group 1 „Ogień”: 1.1 „Zawsze → Eksploruj”, 1.2 „Zawsze → Zbierz — Patyk”,
// 1.3 „Zawsze → Wytwórz — ognisko”. Group 2 „Głód”: 2.1 „Zawsze → Zjedz — Jagoda”,
// 2.2 „Zawsze → Wędruj”. Rule ids do not follow the places, so a number counted from an id shows.
const R_EXPLORE = rule(11, { kind: "explore" });
const R_STICK = rule(7, { kind: "gather", resource: "stick" });
const R_CRAFT = rule(3, { kind: "craftCampfire" });
const R_EAT = rule(20, { kind: "eat", item: "berry" });
const R_WANDER = rule(5, { kind: "wander" });

/** A program of the given groups, its trip plan empty unless given. */
function program(groups, tripPlan = { take: [], bring: [] }) {
  return { groups, tripPlan, nextGroupId: 10, nextRuleId: 30 };
}

const fire = (rules = [R_EXPLORE, R_STICK, R_CRAFT]) =>
  group(1, "Ogień", rules);
const hunger = (rules = [R_EAT, R_WANDER]) => group(2, "Głód", rules);
const BEFORE = program([fire(), hunger()]);

// Catches a number counted from the rule's id or before the act, or a sentence missing its condition.
test("a rule added at the end of the second group gives its number and sentence after the act", () => {
  // decision: D-342 "Each change of the copy a map run carries out gives an entry of the chronicle"
  // decision: D-348 "The browser view describes an act of the player on the copy"
  const after = program([
    fire(),
    hunger([R_EAT, R_WANDER, rule(30, { kind: "wander" })]),
  ]);
  assert.deepEqual(copyChangeTexts(BEFORE, after, null), [
    "Dodano regułę 2.3: Zawsze → Wędruj",
  ]);
});

// Catches the number after the act („1.2” of the rule that took the place), or an entry for the rule
// whose number fell from 1.3 to 1.2 only because another went.
test("a rule removed gives its number and sentence before the act, and the rule moving up gives none", () => {
  // decision: D-342 "Each change of the copy a map run carries out gives an entry of the chronicle"
  // decision: D-348 "The browser view describes an act of the player on the copy"
  const after = program([fire([R_EXPLORE, R_CRAFT]), hunger()]);
  assert.deepEqual(copyChangeTexts(BEFORE, after, null), [
    "Usunięto regułę 1.2: Zawsze → Zbierz — Patyk",
  ]);
});

// Catches the whole sentence before or after left out, or a change of the condition missed.
test("a rule whose action or condition changed gives the whole sentence before and the whole sentence after, each in quotation marks, joined by „na”", () => {
  // decision: D-342 "Each change of the copy a map run carries out gives an entry of the chronicle"
  // decision: D-348 "The browser view describes an act of the player on the copy"
  const action = program([
    fire([rule(11, { kind: "wander" }), R_STICK, R_CRAFT]),
    hunger(),
  ]);
  assert.deepEqual(copyChangeTexts(BEFORE, action, null), [
    "Zmieniono regułę 1.1: „Zawsze → Eksploruj” na „Zawsze → Wędruj”",
  ]);
  const condition = program([
    fire(),
    hunger([
      rule(
        20,
        { kind: "eat", item: "berry" },
        { kind: "satietyBelow", value: 40 },
      ),
      R_WANDER,
    ]),
  ]);
  assert.deepEqual(copyChangeTexts(BEFORE, condition, null), [
    "Zmieniono regułę 2.1: „Zawsze → Zjedz — Jagoda” na „Sytość poniżej 40 % → Zjedz — Jagoda”",
  ]);
});

// Catches the swapped neighbour named in place of the rule the player moved: „↓” on 1.1 and „↑” on
// 1.2 give the same two copies, and only the hint tells them apart.
test("a swap of two neighbours names the rule the hint names, and only that one", () => {
  // decision: D-342 "Each change of the copy a map run carries out gives an entry of the chronicle"
  // decision: D-348 "The browser view describes an act of the player on the copy"
  const swapped = program([fire([R_STICK, R_EXPLORE, R_CRAFT]), hunger()]);
  assert.deepEqual(
    copyChangeTexts(BEFORE, swapped, { kind: "rule", ruleId: 11 }),
    ["Przesunięto regułę 1.1 na 1.2: Zawsze → Eksploruj"],
  );
  assert.deepEqual(
    copyChangeTexts(BEFORE, swapped, { kind: "rule", ruleId: 7 }),
    ["Przesunięto regułę 1.2 na 1.1: Zawsze → Zbierz — Patyk"],
  );
});

// Catches a swap with no hint giving two entries, or none: the copies say one rule moved.
test("a swap of two neighbours with no hint gives one entry of a move", () => {
  // decision: D-342 "Each change of the copy a map run carries out gives an entry of the chronicle"
  // decision: D-348 "The browser view describes an act of the player on the copy"
  const swapped = program([fire([R_STICK, R_EXPLORE, R_CRAFT]), hunger()]);
  const texts = copyChangeTexts(BEFORE, swapped, null);
  assert.equal(texts.length, 1);
  assert.match(texts[0], /^Przesunięto regułę 1\.[12] na 1\.[12]: /);
});

// Catches the rules whose numbers shifted named as moved: only the dragged rule changed its order
// against the others, which kept theirs.
test("a rule dragged from the start to the end of its group with no hint is the one rule moved", () => {
  // decision: D-342 "Each change of the copy a map run carries out gives an entry of the chronicle"
  // decision: D-348 "The browser view describes an act of the player on the copy"
  const after = program([fire([R_STICK, R_CRAFT, R_EXPLORE]), hunger()]);
  assert.deepEqual(copyChangeTexts(BEFORE, after, null), [
    "Przesunięto regułę 1.1 na 1.3: Zawsze → Eksploruj",
  ]);
});

// Catches a move across groups missed with no hint, or the rules of the second group, whose numbers
// grew by one, named as moved („↓” on the last rule of a group, D-297).
test("a rule moved into the next group is named with its numbers before and after, and no other rule is", () => {
  // decision: D-342 "Each change of the copy a map run carries out gives an entry of the chronicle"
  // decision: D-348 "The browser view describes an act of the player on the copy"
  const after = program([
    fire([R_EXPLORE, R_STICK]),
    hunger([R_CRAFT, R_EAT, R_WANDER]),
  ]);
  const expected = [
    "Przesunięto regułę 1.3 na 2.1: Zawsze → Wytwórz — ognisko",
  ];
  assert.deepEqual(copyChangeTexts(BEFORE, after, null), expected);
  assert.deepEqual(
    copyChangeTexts(BEFORE, after, { kind: "rule", ruleId: 3 }),
    expected,
  );
});

// Catches an entry for each rule of a removed group, or a group named by its number.
test("a group removed with its rules gives one entry with the group's name and none for its rules", () => {
  // decision: D-342 "Each change of the copy a map run carries out gives an entry of the chronicle"
  // decision: D-348 "The browser view describes an act of the player on the copy"
  const after = program([hunger()]);
  assert.deepEqual(copyChangeTexts(BEFORE, after, null), [
    "Usunięto grupę „Ogień”",
  ]);
});

test("a group added gives its name", () => {
  // decision: D-342 "Each change of the copy a map run carries out gives an entry of the chronicle"
  // decision: D-348 "The browser view describes an act of the player on the copy"
  const after = program([fire(), hunger(), group(9, "Woda", [])]);
  assert.deepEqual(copyChangeTexts(BEFORE, after, null), [
    "Dodano grupę „Woda”",
  ]);
});

// Catches the old name given for a renamed group, or a change of a group's condition missed.
test("a group renamed or given another condition gives its name after the act", () => {
  // decision: D-342 "Each change of the copy a map run carries out gives an entry of the chronicle"
  // decision: D-348 "The browser view describes an act of the player on the copy"
  const renamed = program([group(1, "Ciepło", fire().rules), hunger()]);
  assert.deepEqual(copyChangeTexts(BEFORE, renamed, null), [
    "Zmieniono grupę „Ciepło”",
  ]);
  const conditioned = program([
    group(1, "Ogień", fire().rules, { kind: "temperatureBelow", value: 30 }),
    hunger(),
  ]);
  assert.deepEqual(copyChangeTexts(BEFORE, conditioned, null), [
    "Zmieniono grupę „Ogień”",
  ]);
});

// Catches the group not dragged named as moved, or entries for the rules whose numbers changed with
// their group's.
test("a group dragged above its neighbour names the group the hint names, and none of the rules", () => {
  // decision: D-342 "Each change of the copy a map run carries out gives an entry of the chronicle"
  // decision: D-348 "The browser view describes an act of the player on the copy"
  const after = program([hunger(), fire()]);
  assert.deepEqual(
    copyChangeTexts(BEFORE, after, { kind: "group", groupId: 2 }),
    ["Przesunięto grupę „Głód”"],
  );
  assert.deepEqual(
    copyChangeTexts(BEFORE, after, { kind: "group", groupId: 1 }),
    ["Przesunięto grupę „Ogień”"],
  );
  const texts = copyChangeTexts(BEFORE, after, null);
  assert.equal(texts.length, 1);
  assert.match(texts[0], /^Przesunięto grupę „(Głód|Ogień)”$/);
});

test("a changed trip plan gives one entry that names no item", () => {
  // decision: D-342 "Each change of the copy a map run carries out gives an entry of the chronicle"
  // decision: D-348 "The browser view describes an act of the player on the copy"
  const after = program([fire(), hunger()], {
    take: [{ item: "stick", count: 4 }],
    bring: [],
  });
  assert.deepEqual(copyChangeTexts(BEFORE, after, null), [
    "Zmieniono plan wyprawy",
  ]);
});

// Catches an entry for an act after which the copy is as it was, such as „↑” refused or a value
// typed again, and an entry for the identity counters alone.
test("an edit after which the copy is the same gives nothing", () => {
  // decision: D-348 "The browser view describes an act of the player on the copy"
  assert.deepEqual(copyChangeTexts(BEFORE, structuredClone(BEFORE), null), []);
  assert.deepEqual(
    copyChangeTexts(
      BEFORE,
      { ...structuredClone(BEFORE), nextRuleId: 31 },
      { kind: "rule", ruleId: 11 },
    ),
    [],
  );
});

const CRAFT_BANDAGE = { kind: "craft", item: "bandage" };
const TEND_BANDAGE = { kind: "tend", item: "bandage" };

// Catches a rule with „Wytwórz” or „Opatrz” written without its target, with its price, or with the
// data's key of the target, in the sentence of an added rule or of a changed one.
test("a rule added or changed to „Wytwórz” or „Opatrz” gives its sentence with the target, and a change of the target alone is a change", () => {
  // decision: D-342 "Each change of the copy a map run carries out gives an entry of the chronicle"
  // decision: D-348 "The browser view describes an act of the player on the copy"
  const added = program([
    fire(),
    hunger([R_EAT, R_WANDER, rule(30, TEND_BANDAGE)]),
  ]);
  assert.deepEqual(copyChangeTexts(BEFORE, added, null), [
    "Dodano regułę 2.3: Zawsze → Opatrz — Opatrunek",
  ]);
  const crafting = program([
    fire([R_EXPLORE, R_STICK, rule(3, CRAFT_BANDAGE)]),
    hunger(),
  ]);
  assert.deepEqual(copyChangeTexts(BEFORE, crafting, null), [
    "Zmieniono regułę 1.3: „Zawsze → Wytwórz — ognisko” na „Zawsze → Wytwórz — Opatrunek”",
  ]);
  const tending = program([
    fire([R_EXPLORE, R_STICK, rule(3, TEND_BANDAGE)]),
    hunger(),
  ]);
  assert.deepEqual(copyChangeTexts(crafting, tending, null), [
    "Zmieniono regułę 1.3: „Zawsze → Wytwórz — Opatrunek” na „Zawsze → Opatrz — Opatrunek”",
  ]);
});

// Catches the start of an action of the chronicle written without the target of „Wytwórz” and „Opatrz”,
// or with the number of the rule.
test("the start of „Wytwórz” and of „Opatrz” gives its entry in the words of the rule's row, with the target and no number of a rule", () => {
  // decision: D-340 "The start of each action of the character outside an encounter gives an entry of the chronicle"
  const entryOf = (action) =>
    eventEntry(
      {
        kind: "activityStarted",
        minute: 12,
        activity: { kind: "rule", ruleId: 4, action },
        stepTo: null,
      },
      null,
    );
  assert.deepEqual(entryOf(CRAFT_BANDAGE), {
    kind: "action",
    minute: 12,
    text: "Wytwórz — Opatrunek",
    role: "text",
  });
  assert.equal(entryOf(TEND_BANDAGE).text, "Opatrz — Opatrunek");
});

/**
 * A map run of Las at minute 40, one minute before the end of a „Zbierz — Patyk” of 6 minutes that
 * started at minute 35, its character holding in the first pocket a toporek of 4 minutes with one use
 * left of its 30.
 */
function lastUseOfToporek() {
  const forest = MAPS.forest;
  const stick = forest.resources[0].id;
  const idle = programFromRules();
  const { run } = newMapRun(forest, 3, idle, {
    mapId: "forest",
    characterId: 1,
  });
  const gathering = {
    ...run,
    minute: 40,
    tiles: run.tiles.map((tile) =>
      sameHex(tile.at, run.character.at)
        ? { ...tile, revealed: true, stock: { [stick]: 12 } }
        : tile,
    ),
    character: {
      ...run.character,
      gear: { ...run.character.gear, pocket1: "stoneHatchet" },
      gearPieces: {
        ...run.character.gearPieces,
        pocket1: {
          kind: "stoneHatchet",
          numbers: { shortening: 4, uses: 30 },
          wear: 29,
        },
      },
    },
    current: {
      activity: ruleActivity({ kind: "gather", resource: stick }),
      startMinute: 35,
      endMinute: 41,
      stepTo: null,
    },
  };
  return { gathering, forest, idle };
}

// Catches a break with no entry of the chronicle, an entry with an actor or other words, one given twice,
// and one at the minute the gathering started instead of the one in which it ends.
test("the gathering that takes the last use of a toporek gives one entry „Toporek pękł” with no actor, at the game minute in which the gathering ends", () => {
  // decision: D-340 "The break of a hatchet (D-145) gives one entry of its own, „Toporek pękł”, with no name of an actor, at the game minute in which the „Zbierz — Patyk” that took its last use ends."
  const { gathering, forest, idle } = lastUseOfToporek();
  const stepped = stepMinute(gathering, forest, idle);
  const entries = stepped.events.flatMap((event) =>
    eventEntries(event, { run: stepped.run }),
  );
  assert.deepEqual(
    entries.filter((entry) => entry.text.includes("pękł")),
    [{ kind: "action", minute: 41, text: "Toporek pękł", role: "text" }],
  );
});

/**
 * A map run of Las at minute 40, one minute before the end of a „Skrzesaj — ognisko” of 5 minutes that
 * started at minute 35 on an unlit campfire of its tile, its character holding in the backpack two sticks
 * and one flint of 18 uses with 17 borne, so that the lighting takes its last use. The flint is neuter,
 * so its break is written in that form.
 */
function lastUseOfFlint() {
  const forest = MAPS.forest;
  const idle = programFromRules();
  const { run } = newMapRun(forest, 3, idle, {
    mapId: "forest",
    characterId: 1,
  });
  const lighting = {
    ...run,
    minute: 40,
    campfires: [{ at: { ...run.character.at }, minutesLeft: 0 }],
    character: {
      ...run.character,
      backpack: { ...run.character.backpack, flint: 1, stick: 2 },
      backpackPieces: [
        {
          kind: "flint",
          numbers: { shortening: 0, uses: 18 },
          wear: 17,
        },
      ],
    },
    current: {
      activity: ruleActivity({ kind: "flintCampfire" }),
      startMinute: 35,
      endMinute: 41,
      stepTo: null,
    },
  };
  return { lighting, forest, idle };
}

// Catches a break of the flint with no entry, an entry that names an actor, the masculine form of the
// toporek's entry, and one written at the minute the lighting started instead of the one it ends in.
test("the lighting that takes the last use of a flint gives one entry „Krzesiwo pękło” with no actor, at the game minute in which the lighting ends", () => {
  // decision: D-340 "The break of a flint (D-561) gives one entry of its own, „Krzesiwo pękło”, with no name of an actor, at the game minute in which the „Skrzesaj” that took its last use ends."
  const { lighting, forest, idle } = lastUseOfFlint();
  const stepped = stepMinute(lighting, forest, idle);
  const entries = stepped.events.flatMap((event) =>
    eventEntries(event, { run: stepped.run }),
  );
  assert.deepEqual(
    entries.filter((entry) => entry.text.includes("pękł")),
    [{ kind: "action", minute: 41, text: "Krzesiwo pękło", role: "text" }],
  );
});

/** `run` with each piece of clothing of `worn`, by its slot, one minute from its break. */
function lastMinuteOf(run, worn) {
  const gear = { ...run.character.gear };
  const gearPieces = { ...run.character.gearPieces };
  for (const [slot, kind] of Object.entries(worn)) {
    gear[slot] = kind;
    gearPieces[slot] = {
      kind,
      numbers: { insulation: 10, minutes: 480 },
      wear: 479,
    };
  }
  return { ...run, character: { ...run.character, gear, gearPieces } };
}

/** The texts and minutes of the entries of one game minute of `run`, in the order of the chronicle. */
function minuteEntries(run, map, program) {
  const stepped = stepMinute(run, map, program);
  // The words of a death are those of the archetype of the character that runs.
  const characters = [
    { id: stepped.run.character.id, archetypeId: "elementalMage" },
  ];
  return stepped.events
    .flatMap((event) =>
      eventEntries(event, { run: stepped.run, team: { characters } }),
    )
    .map(({ minute, text }) => `${minute} ${text}`);
}

// Catches clothing that breaks with no entry, one entry for several pieces, pieces out of the order of
// the slots, an entry after the start of the next action or before what ended in the minute, and words
// that do not take the gender of the name.
test("pieces of clothing that break give one entry each, in the order of the slots, after what ended in that minute and before the next start", () => {
  // decision: D-340 "The break of a piece of clothing (D-481) gives one entry of its own for each piece, „{Przedmiot} pękł” in the gender of the item's name, with no name of an actor, at the game minute in which the piece breaks."
  // decision: D-340 "Such entries of one game minute follow the order of the slots of the gear, after the entry of what ended in that minute and before the start of the next action and before a death."
  const { gathering, forest, idle } = lastUseOfToporek();
  const run = lastMinuteOf(gathering, {
    legs: "fiberLeggings",
    head: "fiberCap",
    torso: "fiberTunic",
  });
  assert.deepEqual(minuteEntries(run, forest, idle), [
    "41 Toporek pękł",
    "41 Czapka z włókna pękła",
    "41 Kaftan z włókna pękł",
    "41 Nogawice z włókna pękły",
    "41 Czeka — żadna reguła nie pasuje",
  ]);
});

// Catches a break lost in the minute of a death, or written after it.
test("clothing that breaks in the minute of a death gives its entry before the death", () => {
  // decision: D-340 "Such entries of one game minute follow the order of the slots of the gear, after the entry of what ended in that minute and before the start of the next action and before a death."
  const { gathering, forest, idle } = lastUseOfToporek();
  const worn = lastMinuteOf(gathering, { head: "fiberCap" });
  const dying = { ...worn, body: { ...worn.body, health: 0.001, satiety: 0 } };
  const entries = minuteEntries(dying, forest, idle);
  assert.equal(entries.at(-2), "41 Czapka z włókna pękła");
  assert.match(entries.at(-1), /^41 .* umarł/);
});
