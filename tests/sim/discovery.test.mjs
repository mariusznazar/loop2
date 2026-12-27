// Discovery in the game minute of a map run: what a minute reveals, the Understanding growing and
// the rule written at the first chill. Expectations come from D-118 (what the Understanding holds
// at the start), D-121 (what each discovery brings), D-122 (the pause after the minute of a
// discovery), D-123 (the rule written at the first chill, only where the copy holds no rule
// „Eksploruj”) and D-195 (the tree of Eksploracja, which enters with the first finished
// exploration). The first chill of the program of a new game, which holds no rule, is minute 84:
// Las cools the body by 0.002 × (37 − 25) = 0,024 °C a minute, so minute 83 ends at 35,008 °C and
// minute 84 at 34,984 °C, below the 35,0 °C of a chill.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { BALANCE } from "../../dist/browser/sim/data/balance.js";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { backpackCap, newGear } from "../../dist/browser/sim/character.js";
import {
  advanceMinutes,
  createCharacter,
  end,
  newGame,
  passRealTime,
  restart,
  send,
  setPaused,
  setProgram,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { sameHex, tileAt } from "../../dist/browser/sim/hex.js";
import { nextRandom } from "../../dist/browser/sim/random.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import {
  chillRuleGroupName,
  discover,
} from "../../dist/browser/sim/understanding.js";
import { programFromRules } from "./program-fixture.mjs";
import {
  completeRevelation,
  completeUnderstanding,
  fullUnderstanding,
  withEdgeSolved,
} from "./understanding-fixture.mjs";

const MAP_ID = "forest";
// A real time whose seed lays berries and moss, but no sticks, on the entrance tile.
const REAL_MS = 1760000000003;
const EXPLORE_RULE = {
  condition: { kind: "always" },
  action: { kind: "explore" },
};

// The Understanding after the first chill, from the first row of D-121: the chill adds „Wędruj”
// and „Temperatura” to the start, and „Otul” with its tree, „Rzucanie czaru Otulina” (D-195).
const CHILLED = completeUnderstanding({
  actions: ["explore", "wander", "wrap"],
  conditions: ["always", "temperatureBelow"],
  trees: ["wrapSpell"],
});
// The Understanding of a new game (D-118): the condition „Zawsze”, the action „Eksploruj” and the
// archetype of the mage.
const START = completeUnderstanding({
  actions: ["explore"],
  conditions: ["always"],
});
const RESOURCES = ["stick", "berry", "moss", "fiber", "stone"];

function kinds(events) {
  return events.map((event) => event.kind);
}

function discoveries(events) {
  return events.filter((event) => event.kind === "discovered");
}

// A new game with one character sent: its program is the one empty group of a new game, or `program`.
function sentNew(program) {
  let state = withEdgeSolved(newGame());
  if (program) state = setProgram(state, program).state;
  state = createCharacter(state, "Ala").state;
  return send(state, { mapId: MAP_ID, characterId: 1 }, REAL_MS).state;
}

// A sent game whose Understanding is `understanding`, its map run changed by `patch(run)`.
function prepared(understanding, patch) {
  const state = { ...sentNew(), understanding };
  return { ...state, run: { ...state.run, ...patch(state.run) } };
}

function onStandingTile(run, change) {
  return run.tiles.map((tile) =>
    sameHex(tile.at, run.character.at) ? { ...tile, ...change } : tile,
  );
}

// The activity `action`, ending in the next game minute.
function ending(run, action) {
  return {
    activity: { kind: "rule", ruleId: 1, action },
    startMinute: run.minute,
    endMinute: run.minute + 1,
    stepTo: null,
  };
}

// A state of the generator whose next draw is a hit of a gathering, or a miss.
function gatherRandomOf(hit) {
  for (let state = 1; ; state += 1) {
    if (nextRandom(state).value < BALANCE.gatherChance === hit) return state;
  }
}

// The span `minutes` called again after each stop at a discovery, until the character dies: the
// stops are the game's, so a test that wants the minutes past them goes on as the player does.
function toDeath(state) {
  let current = state;
  for (let calls = 0; !current.run.death; calls += 1) {
    assert.ok(calls < 100, "the character dies");
    current = advanceMinutes(current, 3000).state;
  }
  return current;
}

function explorationRule(id) {
  return { id, condition: { kind: "always" }, action: { kind: "explore" } };
}

// D-123: the rule written at the first chill goes into the copy the map run carries out, into its
// base and into program 1, the copy's program, alike.
function assertWritten(state, program) {
  assert.deepEqual(state.run.copy.program, program, "the copy");
  assert.deepEqual(state.run.copy.base, program, "the copy's base");
  assert.deepEqual(state.programs[0].program, program, "program 1");
}

test("a new game sent with its one empty group waits until the minute of the first chill, which learns Wędruj and Temperatura, writes Zawsze → Eksploruj into the group Grupa 1 and starts exploring in that minute", () => {
  // decision: D-71 "Discoveries of a manual map run enter the Understanding where their cause occurs"
  // decision: D-118 "The condition „Zawsze”, the action „Eksploruj” and the archetype of the mage are in the Understanding from the start of a new game; every other action, item, condition, creature, archetype and branch enters the Understanding only when discovered in play, each by the need, action, item, encounter or revealed tile that reveals it"
  // decision: D-121 "The Understanding of a new game holds the action „Eksploruj”"
  // decision: D-121 "The first game minute in which a character is chilled brings „Wędruj” and the condition „Temperatura”"
  // decision: D-123 "A program rule the game writes at a discovery goes into the first rule group of the copy the map run carries out and into the first rule group of the program the copy belongs to"
  // decision: D-123 "The game writes one such rule, „Zawsze → Eksploruj”, at the first chill"
  // decision: D-123 "The rule so written counts neither as an unsaved change of the copy nor as a change of the program that a save of the copy announces"
  // decision: D-341 "A loss of the streak gives an entry of the chronicle only where a streak above zero falls to zero"
  // decision: D-348 "The chronicle learns what happened in a game minute from the events the simulation returns"
  const before = advanceMinutes(sentNew(), 83);
  assert.equal(before.state.run.minute, 83);
  assert.equal(before.state.run.body.temperature, 35.008);
  assert.deepEqual(before.state.run.current.activity, { kind: "wait" });
  assert.deepEqual(discoveries(before.events), []);
  assert.deepEqual(before.state.understanding, START);

  const chilled = advanceMinutes(before.state, 1);
  const state = chilled.state;
  assert.equal(state.run.minute, 84);
  assert.equal(state.run.body.temperature, 34.984);
  // D-341, D-348: minute 84 takes the streak of 83 to zero, so its events begin with the loss of
  // the streak, before the finish of the wait.
  assert.deepEqual(chilled.events, [
    { kind: "streakLost", minute: 84, streak: 83, cause: "cold" },
    { kind: "activityFinished", minute: 84, activity: { kind: "wait" } },
    {
      kind: "discovered",
      minute: 84,
      actions: ["wander", "wrap"],
      conditions: ["temperatureBelow"],
      items: [],
      trees: ["wrapSpell"],
      creatures: [],
      archetypes: [],
    },
    {
      kind: "activityStarted",
      minute: 84,
      activity: { kind: "rule", ruleId: 1, action: { kind: "explore" } },
      stepTo: null,
    },
  ]);
  assert.deepEqual(state.understanding, CHILLED);
  assertWritten(state, {
    groups: [
      {
        id: 1,
        name: "Grupa 1",
        condition: { kind: "always" },
        rules: [explorationRule(1)],
      },
    ],
    tripPlan: { take: [], bring: [] },
    nextGroupId: 2,
    nextRuleId: 2,
  });
  assert.deepEqual(state.run.current.activity, {
    kind: "rule",
    ruleId: 1,
    action: { kind: "explore" },
  });
  assert.equal(state.run.current.startMinute, 84);
  // The rule written at the first chill starts at zero and counts the firing of that minute.
  assert.deepEqual(state.ruleCounts, { 1: 1 });
});

test("the same span of minutes, however split, reaches the same game state with the same events through the first chill", () => {
  // decision: D-348 "The chronicle learns what happened in a game minute from the events the simulation returns"
  // One minute a call, up to and including the minute of the first finished exploration, 104.
  let state = sentNew();
  const reference = [];
  while (state.run.minute < 104) {
    const result = advanceMinutes(state, 1);
    state = result.state;
    reference.push(...result.events);
  }
  // A span of 100 minutes called twice stops at the first chill, 84, and goes on to 104.
  const first = advanceMinutes(sentNew(), 100);
  const second = advanceMinutes(first.state, 100);
  assert.equal(first.state.run.minute, 84);
  assert.equal(second.state.run.minute, 104);
  assert.deepEqual(second.state, state);
  assert.deepEqual([...first.events, ...second.events], reference);
  // The first chill at minute 84 and the first finished exploration at minute 104.
  assert.deepEqual(
    discoveries(reference).map((event) => event.minute),
    [84, 104],
  );
});

test("a program with no group gets the group Grupa 1 with the condition Zawsze at the first chill, holding the rule", () => {
  // decision: D-123 "A program rule the game writes at a discovery goes into the first rule group of the copy the map run carries out and into the first rule group of the program the copy belongs to, while that program is on the player's list, and where either holds no rule group, the game adds a rule group with the condition „Zawsze”, named „Grupa” with its number as „+ grupa” names one"
  // decision: D-123 "The rule so written counts neither as an unsaved change of the copy nor as a change of the program that a save of the copy announces"
  const empty = {
    tripPlan: { take: [], bring: [] },
    groups: [],
    nextGroupId: 1,
    nextRuleId: 1,
  };
  const state = advanceMinutes(sentNew(empty), 84).state;
  assertWritten(state, {
    groups: [
      {
        id: 1,
        name: "Grupa 1",
        condition: { kind: "always" },
        rules: [explorationRule(1)],
      },
    ],
    tripPlan: { take: [], bring: [] },
    nextGroupId: 2,
    nextRuleId: 2,
  });
  assert.deepEqual(state.ruleCounts, { 1: 1 });
});

test("the rule is appended to the first group only, after its rules, with an identity no rule or group had", () => {
  // decision: D-123 "A program rule the game writes at a discovery goes into the first rule group of the copy the map run carries out and into the first rule group of the program the copy belongs to"
  // decision: D-123 "The rule so written counts neither as an unsaved change of the copy nor as a change of the program that a save of the copy announces"
  // A rule that does not hold at the first chill, so that the new rule fires.
  const idle = {
    condition: { kind: "temperatureBelow", value: 30 },
    action: { kind: "wander" },
  };
  const program = {
    groups: [
      {
        id: 4,
        name: "Zimno",
        condition: { kind: "always" },
        rules: [{ id: 6, ...idle }],
      },
      { id: 5, name: "Reszta", condition: { kind: "always" }, rules: [] },
    ],
    tripPlan: { take: [], bring: [] },
    nextGroupId: 9,
    nextRuleId: 12,
  };
  const state = advanceMinutes(sentNew(program), 84).state;
  assertWritten(state, {
    groups: [
      {
        id: 4,
        name: "Zimno",
        condition: { kind: "always" },
        rules: [{ id: 6, ...idle }, explorationRule(12)],
      },
      program.groups[1],
    ],
    tripPlan: { take: [], bring: [] },
    nextGroupId: 9,
    nextRuleId: 13,
  });
  // The new rule counts its firing, the old one stays at its count.
  assert.deepEqual(state.ruleCounts, { 6: 0, 12: 1 });
});

test("a second chill and the minutes after reveal nothing and write no second rule", () => {
  // decision: D-121 "The first game minute in which a character is chilled brings „Wędruj” and the condition „Temperatura”"
  // decision: D-123 "The game writes one such rule, „Zawsze → Eksploruj”, at the first chill"
  const first = advanceMinutes(sentNew(), 84).state;
  const later = advanceMinutes(first, 10);
  assert.deepEqual(discoveries(later.events), []);
  // D-123: neither the copy nor a program gains a second rule.
  assert.deepEqual(later.state.run.copy, first.run.copy);
  assert.deepEqual(later.state.programs, first.programs);
  assert.deepEqual(later.state.understanding, CHILLED);
});

test("a chill that reveals nothing new writes no rule", () => {
  // decision: D-123 "The game writes one such rule, „Zawsze → Eksploruj”, at the first chill"
  const state = advanceMinutes(sentNew(), 83).state;
  const knowing = { ...state, understanding: CHILLED };
  const result = advanceMinutes(knowing, 1);
  assert.deepEqual(discoveries(result.events), []);
  // D-123: neither the copy nor a program gains a rule.
  assert.deepEqual(result.state.run.copy, state.run.copy);
  assert.deepEqual(result.state.programs, state.programs);
  assert.deepEqual(result.state.ruleCounts, {});
});

test("a copy that holds a rule „Eksploruj” of the player's own gets none from the game at the first chill, and none after it", () => {
  // decision: D-123 "The game writes one such rule, „Zawsze → Eksploruj”, at the first chill, and only where the copy holds no rule with the action „Eksploruj”"
  const given = programFromRules(EXPLORE_RULE);
  // The character explores from minute 0, so the first discovery is the exploration, in minute 20.
  const exploring = advanceMinutes(sentNew(given), 100);
  assert.equal(exploring.state.run.minute, 20, "precondition: the exploration");
  const chilled = advanceMinutes(exploring.state, 100);
  assert.equal(chilled.state.run.minute, 84, "precondition: the first chill");
  assert.deepEqual(chilled.state.discovery, CHILL_REVEALED);
  assert.deepEqual(chilled.state.run.copy.program, given);
  assert.deepEqual(chilled.state.run.copy.base, given);
  assert.deepEqual(chilled.state.programs[0].program, given);
  const later = advanceMinutes(chilled.state, 100);
  assert.deepEqual(later.state.run.copy.program, given);
  assert.deepEqual(later.state.programs[0].program, given);
});

test("a copy whose rule „Eksploruj” stands under a condition that does not hold, in any group, gets no second one at the first chill", () => {
  // decision: D-123 "The game writes one such rule, „Zawsze → Eksploruj”, at the first chill, and only where the copy holds no rule with the action „Eksploruj”"
  const blocked = {
    condition: { kind: "temperatureBelow", value: 30 },
    action: { kind: "explore" },
  };
  const given = programOfGroups(group(1, "Zimno", [{ id: 1, ...blocked }]));
  const chilled = advanceMinutes(sentNew(given), 100);
  assert.equal(chilled.state.run.minute, 84, "precondition: the first chill");
  assert.deepEqual(chilled.state.discovery, CHILL_REVEALED);
  assert.deepEqual(chilled.state.run.copy.program, given);
  assert.deepEqual(chilled.state.run.copy.base, given);
  assert.deepEqual(chilled.state.programs[0].program, given);
});

// The goal of the first action of a new game: whoever writes „Zawsze → Eksploruj” sees the first
// discovery in the twentieth game minute at the latest, on every map.
// invariant: first-exploration-discovery
test("a character of a new game whose program holds Zawsze → Eksploruj from the entrance makes the first discovery by game minute 20, on every map", () => {
  for (const mapId of Object.keys(MAPS)) {
    // Every other map solved, so that the map is open whichever it follows, and it is not solved.
    const solvedMaps = Object.keys(MAPS).filter((id) => id !== mapId);
    let state = setProgram(
      { ...newGame(), solvedMaps },
      programFromRules(EXPLORE_RULE),
    ).state;
    state = createCharacter(state, "Ala").state;
    state = send(state, { mapId, characterId: 1 }, REAL_MS).state;
    assert.equal(state.run.mapId, mapId, "precondition: the map is sent to");
    const first = advanceMinutes(state, 20);
    const found = discoveries(first.events);
    assert.equal(found.length, 1, `a discovery on ${mapId}`);
    assert.ok(found[0].minute <= 20, `by minute 20 on ${mapId}`);
    assert.equal(first.state.paused, true, `paused at it on ${mapId}`);
  }
});

test("the first finished exploration reveals Idź, Zbierz, Tu leży, Zapas, the items of the tile, read from the tile, and the tree Eksploracja beside the gathering tree", () => {
  // decision: D-958 "An ore that enters the backpack counts for the Understanding as a thing gathered, so it brings „Wytwórz” too where the player does not know it yet, while „Zapas”, the condition on how many pieces of a thing the backpack holds, is known from the first finished exploration (D-121)."
  // decision: D-118 "The condition „Zawsze”, the action „Eksploruj” and the archetype of the mage are in the Understanding from the start of a new game; every other action, item, condition, creature, archetype and branch enters the Understanding only when discovered in play, each by the need, action, item, encounter or revealed tile that reveals it"
  // decision: D-121 "The first game minute in which a character is chilled brings „Wędruj” and the condition „Temperatura”, and the first finished exploration brings „Idź”, „Zbierz”, the conditions „Tu leży” and „Zapas” and the items lying on the tile it reveals"
  // decision: D-195 "A character skill tree with all its branches enters the Understanding in the game minute in which the player discovers the first action grown by that skill, together with any action a branch of that tree opens, and a tree whose first action the Understanding holds from the start enters with the first finished action of that skill"
  const explored = advanceMinutes(advanceMinutes(sentNew(), 84).state, 20);
  const run = explored.state.run;
  assert.equal(run.minute, 104);
  const tile = tileAt(run.tiles, run.character.at);
  assert.equal(tile.revealed, true);
  const held = RESOURCES.filter((item) => Object.hasOwn(tile.stock, item));
  assert.ok(
    held.length > 0,
    "precondition: the explored tile holds a resource",
  );
  assert.deepEqual(discoveries(explored.events), [
    {
      kind: "discovered",
      minute: 104,
      // D-775: „Przywołaj” enters with its tree „Rzucanie czaru Wyczucie”, which the exploration reveals.
      actions: ["walkTo", "gather", "patrol", "sense", "summon"],
      conditions: ["hereBelow", "itemBelow"],
      items: held,
      trees: ["exploration", "smallItemGathering", "senseSpell"],
      creatures: [],
      archetypes: [],
    },
  ]);
  assert.deepEqual(kinds(explored.events.slice(-4)), [
    "activityFinished",
    "tileRevealed",
    "discovered",
    "activityStarted",
  ]);
  assert.deepEqual(
    explored.state.understanding,
    completeUnderstanding({
      actions: [
        "explore",
        "wander",
        "wrap",
        "walkTo",
        "gather",
        "patrol",
        "sense",
        "summon",
      ],
      conditions: ["always", "temperatureBelow", "hereBelow", "itemBelow"],
      items: held,
      trees: ["wrapSpell", "exploration", "smallItemGathering", "senseSpell"],
    }),
  );
});

test("a later revealed tile adds its new items only, and a tile of known items reveals nothing", () => {
  // decision: D-121 "The first game minute in which a character is chilled brings „Wędruj” and the condition „Temperatura”, and the first finished exploration brings „Idź”, „Zbierz”, the conditions „Tu leży” and „Zapas” and the items lying on the tile it reveals, each tile revealed later adding the items lying on it, moss, fibre and stone included"
  // The first finished exploration is already known here, with „Wyczuj” and its tree, so the tile
  // reveals its items alone.
  const understanding = completeUnderstanding({
    actions: ["explore", "wander", "walkTo", "gather", "patrol", "sense"],
    conditions: ["always", "temperatureBelow", "hereBelow", "itemBelow"],
    items: ["stick"],
    trees: ["exploration", "smallItemGathering", "senseSpell"],
  });
  const exploring = (stock) =>
    prepared(understanding, (run) => ({
      tiles: onStandingTile(run, { revealed: false, stock }),
      current: ending(run, { kind: "explore" }),
    }));
  const added = advanceMinutes(
    exploring({ stick: 4, moss: 2, fiber: 1, stone: 3 }),
    1,
  );
  assert.deepEqual(discoveries(added.events), [
    {
      kind: "discovered",
      minute: 1,
      actions: [],
      conditions: [],
      items: ["moss", "fiber", "stone"],
      trees: [],
      creatures: [],
      archetypes: [],
    },
  ]);
  assert.deepEqual(added.state.understanding.items, [
    "stick",
    "moss",
    "fiber",
    "stone",
  ]);
  const known = advanceMinutes(exploring({ stick: 4 }), 1);
  assert.deepEqual(discoveries(known.events), []);
  assert.deepEqual(known.state.understanding, understanding);
});

// The rows of D-121 after the first two, each as the finish that the row names and exactly what it
// reveals.
// A piece of the flint in the backpack, unused (D-560): the one a lighting with the flint takes its use from.
const FLINT_PIECE = {
  kind: "flint",
  numbers: { shortening: 0, uses: 20 },
  wear: 0,
};

const ROWS = [
  {
    name: "the first gathered stick",
    prepare: (run) => ({
      tiles: onStandingTile(run, { revealed: true, stock: { stick: 5 } }),
      gatherRandom: gatherRandomOf(true),
      current: ending(run, { kind: "gather", resource: "stick" }),
    }),
    // D-121: with the first piece of the stick, an item a recipe uses, comes „Wytwórz”.
    // D-772: „Rozbierz — ognisko” enters with its tree „Wytwarzanie ogniska”, which the stick reveals (D-195).
    actions: [
      "craftCampfire",
      "lightCampfire",
      "lightItem",
      "dismantleCampfire",
      "craft",
    ],
    conditions: [],
    // D-121: the first gathered stick brings the campfire and the firewood; the items of the data come first.
    items: ["firewood", "campfire"],
    trees: ["campfireCrafting", "flameSpell"],
    creatures: [],
    archetypes: [],
  },
  {
    name: "the first gathered berry",
    prepare: (run) => ({
      tiles: onStandingTile(run, { revealed: true, stock: { berry: 5 } }),
      gatherRandom: gatherRandomOf(true),
      current: ending(run, { kind: "gather", resource: "berry" }),
    }),
    // D-121: the berry is a piece a recipe uses, so „Wytwórz” comes with it.
    actions: ["eat", "craft"],
    conditions: ["satietyBelow"],
    // D-121: the first gathered berry brings the dried berry.
    items: ["driedBerry"],
    trees: ["eating"],
    creatures: [],
    archetypes: [],
  },
  {
    // D-121: the fibre is a piece a recipe uses, so „Wytwórz” comes with it. „Napraw” does not come with
    // the fibre: it enters with the first stone (the tree of weapons). The rope's pair with „Wytwórz”
    // enters the tree of tools, the fibre garments' pairs the tree of clothing, and the torch's pair the
    // tree of the campfire's making, all in the same minute (D-195). „Naostrz” and „Załataj” come with
    // the tree of tools and the tree of clothing, which the rope and the garments open (D-121).
    name: "the first gathered fibre",
    prepare: (run) => ({
      tiles: onStandingTile(run, { revealed: true, stock: { fiber: 5 } }),
      gatherRandom: gatherRandomOf(true),
      current: ending(run, { kind: "gather", resource: "fiber" }),
    }),
    // D-772, D-195: the fibre's torch brings the tree „Wytwarzanie ogniska”, and „Rozbierz — ognisko” with it.
    actions: ["dismantleCampfire", "craft", "sharpen", "patch"],
    conditions: [],
    // D-121: the first gathered fibre brings the rope, the torch and the three fibre garments.
    items: ["rope", "torch", "fiberCap", "fiberTunic", "fiberLeggings"],
    trees: ["campfireCrafting", "toolCrafting", "clothingCrafting"],
    creatures: [],
    archetypes: [],
  },
  {
    // D-121: the first gathered herb brings the poultice, and „Wytwórz” with the herb, which a recipe
    // uses; the poultice's pair with „Wytwórz” enters the tree of tending, which brings „Ucisk” (D-195).
    name: "the first gathered herb",
    prepare: (run) => ({
      tiles: onStandingTile(run, { revealed: true, stock: { herb: 5 } }),
      gatherRandom: gatherRandomOf(true),
      current: ending(run, { kind: "gather", resource: "herb" }),
    }),
    actions: ["pressure", "craft"],
    conditions: [],
    items: ["poultice"],
    trees: ["tending"],
    creatures: [],
    archetypes: [],
  },
  {
    name: "the first gathered stone",
    prepare: (run) => ({
      tiles: onStandingTile(run, { revealed: true, stock: { stone: 5 } }),
      gatherRandom: gatherRandomOf(true),
      current: ending(run, { kind: "gather", resource: "stone" }),
    }),
    // D-121: „Wytwórz” comes with the stone, a piece a recipe uses, and „Napraw” with the tree of weapons
    // that the club's pair with „Wytwórz” and its pair with „Napraw” enter (D-195). „Naostrz” comes with
    // the tree of tools, which the hatchet brings (D-121, D-561).
    actions: ["craft", "repair", "sharpen"],
    conditions: [],
    // D-121: the first gathered stone brings the club, and the stone knife and the spear of the data with it;
    // it brings the hatchet, the flint and the pickaxe as well, in the order of the data. The making of the weapons
    // grows the tree of weapons, the hatchet's making the tree of tools (D-479).
    items: ["club", "stoneKnife", "spear", "stoneHatchet", "flint", "pickaxe"],
    trees: ["weaponCrafting", "toolCrafting"],
    creatures: [],
    archetypes: [],
  },
  {
    name: "the first crafted campfire",
    prepare: (run) => ({
      character: {
        ...run.character,
        backpack: { ...run.character.backpack, stick: 6 },
      },
      current: ending(run, { kind: "craftCampfire" }),
    }),
    actions: ["walkToCampfire"],
    conditions: ["campfireLeftBelow", "awayFromCampfire"],
    items: [],
    trees: [],
    creatures: [],
    archetypes: [],
  },
  {
    name: "the first finished Zapal of a campfire",
    prepare: (run) => ({
      character: {
        ...run.character,
        backpack: { ...run.character.backpack, stick: 2 },
      },
      campfires: [{ at: { ...run.character.at }, minutesLeft: 0 }],
      current: ending(run, { kind: "lightCampfire" }),
    }),
    actions: ["feedCampfire", "dismantleCampfire"],
    // D-121: with „Zasil”, in one discovery line.
    conditions: ["natureEnergyBelow"],
    items: [],
    trees: ["campfireCrafting"],
    creatures: [],
    archetypes: [],
  },
  {
    name: "the first finished Zapal of a stick",
    prepare: (run) => ({
      character: {
        ...run.character,
        backpack: { ...run.character.backpack, stick: 1 },
      },
      current: ending(run, { kind: "lightItem", item: "stick" }),
    }),
    actions: ["feedCampfire", "dismantleCampfire"],
    conditions: ["natureEnergyBelow"],
    items: [],
    trees: ["campfireCrafting"],
    creatures: [],
    archetypes: [],
  },
  {
    name: "the first finished Skrzesaj of a campfire",
    prepare: (run) => ({
      character: {
        ...run.character,
        backpack: { ...run.character.backpack, stick: 2, flint: 1 },
        backpackPieces: [FLINT_PIECE],
      },
      campfires: [{ at: { ...run.character.at }, minutesLeft: 0 }],
      current: ending(run, { kind: "flintCampfire" }),
    }),
    // D-121: the first finished „Skrzesaj” brings „Zasil” and not the condition on nature energy.
    actions: ["feedCampfire", "dismantleCampfire"],
    conditions: [],
    items: [],
    trees: ["campfireCrafting"],
    creatures: [],
    archetypes: [],
  },
  {
    name: "the first finished Skrzesaj of a stick",
    prepare: (run) => ({
      character: {
        ...run.character,
        backpack: { ...run.character.backpack, stick: 1, flint: 1 },
        backpackPieces: [FLINT_PIECE],
      },
      current: ending(run, { kind: "flintItem", item: "stick" }),
    }),
    actions: ["feedCampfire", "dismantleCampfire"],
    conditions: [],
    items: [],
    trees: ["campfireCrafting"],
    creatures: [],
    archetypes: [],
  },
  {
    // D-121: the first club crafted brings „Odnów”, and its tree „Rzucanie czaru Odnowa” brings
    // „Wielka odnowa” with it (D-195, D-773). It is the first weapon that can be enchanted too, so it
    // brings „Zaklnij płomykiem” and the tree of enchanting. The club itself is not revealed by its making.
    name: "the first crafted club",
    prepare: (run) => ({
      character: {
        ...run.character,
        backpack: { ...run.character.backpack, stone: 1, stick: 1, rope: 1 },
      },
      current: ending(run, { kind: "craft", item: "club" }),
    }),
    actions: [
      "renew",
      "greatRenewal",
      "enchantFlame",
      "enchantEmber",
      "enchantFrost",
    ],
    conditions: [],
    items: [],
    trees: ["renewSpell", "enchanting"],
    creatures: [],
    archetypes: [],
  },
];

for (const row of ROWS) {
  test(`${row.name} reveals exactly its row of the table, between the finish and the pick`, () => {
    // decision: D-121 "The mushroom and the herb come with each revealed tile that holds them; the first gathered berry brings the dried berry, the first gathered stick the firewood, the first gathered fibre the torch, the fibre cap, the fibre tunic and the fibre leggings"
    // decision: D-118 "The condition „Zawsze”, the action „Eksploruj” and the archetype of the mage are in the Understanding from the start of a new game; every other action, item, condition, creature, archetype and branch enters the Understanding only when discovered in play, each by the need, action, item, encounter or revealed tile that reveals it"
    // decision: D-121 "The first gathered stick brings „Wytwórz — ognisko”, „Zapal — ognisko”, „Zapal” and the campfire, the first crafted campfire brings „Idź — ognisko” and the conditions „Czas palenia ogniska” and „Ognisko tutaj”, the first finished „Zapal”, of a campfire or of a thing to light, brings „Zasil” and the condition „Energia natury”, and the first gathered berry brings „Zjedz” and the condition „Sytość”"
    // decision: D-121 "The first gathered fibre brings the rope, the first gathered stone brings the club, and the first attack of the fox brings the fox"
    // decision: D-195 "A character skill tree with all its branches enters the Understanding in the game minute in which the player discovers the first action grown by that skill, together with any action a branch of that tree opens, and a tree whose first action the Understanding holds from the start enters with the first finished action of that skill"
    // decision: D-121 "The first gathered stone also brings the hatchet, the flint and the pickaxe."
    const result = advanceMinutes(prepared(START, row.prepare), 1);
    assert.deepEqual(discoveries(result.events), [
      {
        kind: "discovered",
        minute: 1,
        actions: row.actions,
        conditions: row.conditions,
        items: row.items,
        trees: row.trees,
        creatures: [],
        archetypes: [],
      },
    ]);
    assert.deepEqual(result.state.understanding, {
      actions: ["explore", ...row.actions],
      conditions: ["always", ...row.conditions],
      items: row.items,
      trees: row.trees,
      creatures: [],
      archetypes: ["elementalMage"],
    });
    assert.deepEqual(kinds(result.events), [
      "activityFinished",
      "discovered",
      "activityStarted",
    ]);
  });
}

/**
 * The discoveries of the minute that ends the crafting of `item` from `uses`, on a sent game that
 * holds the recipe and knows the actions and trees given.
 */
function craftedOnce(item, uses, actions = ["explore", "craft"], trees = []) {
  const understanding = completeUnderstanding({
    actions,
    conditions: ["always"],
    items: [item],
    trees,
  });
  const state = prepared(understanding, (run) => ({
    character: {
      ...run.character,
      backpack: { ...run.character.backpack, ...uses },
    },
    current: ending(run, { kind: "craft", item }),
  }));
  const result = advanceMinutes(state, 1);
  assert.equal(result.state.run.character.backpack[item], 1, "precondition");
  return discoveries(result.events);
}

const ENCHANTABLE_WEAPONS = [
  ["stoneKnife", { stone: 2 }],
  ["spear", { stick: 1, stone: 1, rope: 1 }],
  ["fangKnife", { wolfFang: 1 }],
];
const CLOTHING = [
  ["fiberCap", { fiber: 4 }],
  ["fiberTunic", { fiber: 8 }],
  ["fiberLeggings", { fiber: 6 }],
  ["leatherTunic", { wolfHide: 2 }],
  ["furTunic", { bearFur: 1 }],
];

test("the first stone knife, spear or fang knife crafted brings „Zaklnij płomykiem”, „żarem” and „szronem” with their tree", () => {
  // decision: D-121 "The first piece crafted of a weapon that can be enchanted (D-792), the club, the stone knife, the spear or the fang knife, brings „Zaklnij płomykiem”, and the first piece of clothing crafted brings „Zaklnij ciepłem”. Whichever of the two comes first brings their tree, „Zaklinanie przedmiotów” (D-195), and with the tree come „Zaklnij żarem” and „Zaklnij szronem”."
  for (const [item, uses] of ENCHANTABLE_WEAPONS) {
    const [found, ...others] = craftedOnce(item, uses);
    assert.deepEqual(others, [], item);
    assert.deepEqual(
      found.actions,
      ["enchantFlame", "enchantEmber", "enchantFrost"],
      item,
    );
    assert.deepEqual(found.trees, ["enchanting"], item);
  }
});

test("the first clothing crafted brings „Zaklnij ciepłem”, „żarem” and „szronem” with their tree", () => {
  // decision: D-121 "The first piece crafted of a weapon that can be enchanted (D-792), the club, the stone knife, the spear or the fang knife, brings „Zaklnij płomykiem”, and the first piece of clothing crafted brings „Zaklnij ciepłem”. Whichever of the two comes first brings their tree, „Zaklinanie przedmiotów” (D-195), and with the tree come „Zaklnij żarem” and „Zaklnij szronem”."
  for (const [item, uses] of CLOTHING) {
    const [found, ...others] = craftedOnce(item, uses);
    assert.deepEqual(others, [], item);
    assert.deepEqual(
      found.actions,
      ["enchantEmber", "enchantFrost", "enchantWarmth"],
      item,
    );
    assert.deepEqual(found.trees, ["enchanting"], item);
  }
});

test("a weapon or clothing crafted after the other kind brings its own action alone, and a second one of a kind nothing", () => {
  // decision: D-121 "The first piece crafted of a weapon that can be enchanted (D-792), the club, the stone knife, the spear or the fang knife, brings „Zaklnij płomykiem”, and the first piece of clothing crafted brings „Zaklnij ciepłem”. Whichever of the two comes first brings their tree, „Zaklinanie przedmiotów” (D-195), and with the tree come „Zaklnij żarem” and „Zaklnij szronem”."
  const afterWeapon = [
    ["explore", "craft", "enchantFlame", "enchantEmber", "enchantFrost"],
    ["enchanting"],
  ];
  const [clothing] = craftedOnce("fiberCap", { fiber: 4 }, ...afterWeapon);
  assert.deepEqual(clothing.actions, ["enchantWarmth"]);
  assert.deepEqual(clothing.trees, []);
  assert.deepEqual(craftedOnce("stoneKnife", { stone: 2 }, ...afterWeapon), []);

  const afterClothing = [
    ["explore", "craft", "enchantEmber", "enchantFrost", "enchantWarmth"],
    ["enchanting"],
  ];
  const [weapon] = craftedOnce("stoneKnife", { stone: 2 }, ...afterClothing);
  assert.deepEqual(weapon.actions, ["enchantFlame"]);
  assert.deepEqual(weapon.trees, []);
  assert.deepEqual(craftedOnce("fiberCap", { fiber: 4 }, ...afterClothing), []);
});

// D-121: „Wytwórz” comes with the first piece of an item some recipe uses that enters the backpack, by
// „Zbierz”, by „Obchód” or from a beaten creature. The items the recipes of the data use, as the data
// list them: the stick, the berry, the moss, the fibre, the herb and the stone gathered, the rope
// crafted, and the wolf's skin and fang and the bear's fur left by a creature.
for (const resource of ["stick", "berry", "moss", "fiber", "herb", "stone"]) {
  test(`the first gathered ${resource}, a piece a recipe uses, brings „Wytwórz” though no moss was gathered before`, () => {
    // decision: D-121 "„Wytwórz” comes with the first piece of any item that some recipe uses to enter a character's backpack, by „Zbierz”, by „Obchód” or as the loot of a beaten creature, and loot lost for want of room (D-480) brings nothing."
    const state = prepared(START, (run) => ({
      tiles: onStandingTile(run, { revealed: true, stock: { [resource]: 5 } }),
      gatherRandom: gatherRandomOf(true),
      current: ending(run, { kind: "gather", resource }),
    }));
    const result = advanceMinutes(state, 1);
    assert.equal(result.state.run.character.backpack[resource], 1, "gathered");
    assert.ok(result.state.understanding.actions.includes("craft"));
  });
}

test("the first gathered mushroom, which no recipe uses, brings no „Wytwórz”", () => {
  // decision: D-121 "„Wytwórz” comes with the first piece of any item that some recipe uses to enter a character's backpack, by „Zbierz”, by „Obchód” or as the loot of a beaten creature, and loot lost for want of room (D-480) brings nothing."
  const state = prepared(START, (run) => ({
    tiles: onStandingTile(run, { revealed: true, stock: { mushroom: 5 } }),
    gatherRandom: gatherRandomOf(true),
    current: ending(run, { kind: "gather", resource: "mushroom" }),
  }));
  const result = advanceMinutes(state, 1);
  assert.equal(result.state.run.character.backpack.mushroom, 1, "gathered");
  assert.ok(!result.state.understanding.actions.includes("craft"));
});

// A map run of the fields the revealing events read, holding `backpack` in counts.
function runHolding(backpack) {
  return {
    body: { temperature: 37 },
    character: {
      backpack,
      gear: newGear(),
      traits: { carryingCapacity: 15 },
    },
    campfires: [],
    tiles: [],
    practice: {},
    death: undefined,
  };
}

test("a patrol that brings a stone into the backpack brings „Wytwórz”, and one that brings no piece brings none", () => {
  // decision: D-121 "„Wytwórz” comes with the first piece of any item that some recipe uses to enter a character's backpack, by „Zbierz”, by „Obchód” or as the loot of a beaten creature, and loot lost for want of room (D-480) brings nothing."
  const patrol = [
    {
      kind: "activityFinished",
      minute: 1,
      activity: {
        kind: "rule",
        action: { kind: "patrol", resource: "stone" },
      },
    },
  ];
  const nothing = {
    conditions: [],
    creatures: [],
    trees: [],
    items: [],
    archetypes: [],
  };
  const brought = discover(
    { ...nothing, actions: [] },
    runHolding({ stone: 0 }),
    runHolding({ stone: 1 }),
    patrol,
  );
  assert.ok(brought.revealed.actions.includes("craft"));
  const empty = discover(
    { ...nothing, actions: [] },
    runHolding({ stone: 0 }),
    runHolding({ stone: 0 }),
    patrol,
  );
  assert.equal(empty, null);
});

test("a piece that a recipe uses only beside another item brings „Wytwórz”, as one a recipe of its own uses does", () => {
  // decision: D-121 "„Wytwórz” comes with the first piece of any item that some recipe uses to enter a character's backpack, by „Zbierz”, by „Obchód” or as the loot of a beaten creature, and loot lost for want of room (D-480) brings nothing."
  // No gatherable item of the data is used only in a recipe of several kinds, so a recipe of a mushroom and a stick is laid on a new item.
  assert.ok(!Object.hasOwn(ITEMS, "splint"), "precondition: no item splint");
  ITEMS.splint = {
    name: "szyna",
    plural: { few: "szyny", many: "szyn" },
    icon: "first-aid-kit",
    iconTitle: "First aid kit icon",
    revealedBy: { kind: "chilled" },
    recipe: {
      uses: [
        { item: "mushroom", count: 1 },
        { item: "stick", count: 1 },
      ],
      minutes: 5,
    },
  };
  try {
    const gathering = [
      {
        kind: "activityFinished",
        minute: 1,
        activity: {
          kind: "rule",
          action: { kind: "gather", resource: "mushroom" },
        },
      },
    ];
    const nothing = {
      conditions: [],
      creatures: [],
      trees: [],
      items: [],
      archetypes: [],
    };
    const brought = discover(
      { ...nothing, actions: [] },
      runHolding({ mushroom: 0 }),
      runHolding({ mushroom: 1 }),
      gathering,
    );
    assert.ok(brought.revealed.actions.includes("craft"));
  } finally {
    delete ITEMS.splint;
  }
});

/** The game minute in which a wolf is beaten, the backpack holding `backpack` before it. */
function beatenWolfMinute(backpack) {
  const kick = programFromRules({
    condition: { kind: "always" },
    action: { kind: "kick" },
  });
  const { run } = newMapRun(MAPS.forest, 1, kick, {
    mapId: "forest",
    characterId: 1,
  });
  const before = {
    ...run,
    character: {
      ...run.character,
      backpack: { ...run.character.backpack, ...backpack },
    },
    activeCombat: { creatureId: "wolf", attackMinute: 0, resolveMinute: 1 },
  };
  const { run: after, events } = stepMinute(before, MAPS.forest, kick);
  return { before, after, events };
}

// What the first beaten wolf brings, as D-121 gives it, whether or not the backpack had room for its loot.
const WOLF_ITEMS = [
  "wolfHide",
  "wolfFang",
  "fangKnife",
  "leatherTunic",
  "hideShield",
  "hideCarrier",
];

test("a wolf beaten with room in the backpack brings „Wytwórz” with its skin and fang, and one whose loot is lost for want of room brings the skin and the fang but not „Wytwórz”", () => {
  // decision: D-121 "„Wytwórz” comes with the first piece of any item that some recipe uses to enter a character's backpack, by „Zbierz”, by „Obchód” or as the loot of a beaten creature, and loot lost for want of room (D-480) brings nothing."
  // decision: D-128 "The first beaten attack of a creature is such a kind too, read in the game minute in which the turns of its encounter resolve, whether or not the backpack had room for what the attack leaves (D-480)"
  const rooms = beatenWolfMinute({});
  assert.equal(rooms.after.character.backpack.wolfFang, 1, "precondition");
  const withRoom = discover(START, rooms.before, rooms.after, rooms.events);
  assert.deepEqual(withRoom.revealed.items, WOLF_ITEMS);
  assert.ok(withRoom.revealed.actions.includes("craft"));

  const full = beatenWolfMinute({ mushroom: 15 });
  assert.equal(full.after.character.backpack.wolfFang, 0, "precondition");
  assert.equal(full.after.character.backpack.wolfHide, 0, "precondition");
  const lost = discover(START, full.before, full.after, full.events);
  assert.deepEqual(lost.revealed.items, WOLF_ITEMS);
  assert.ok(!lost.revealed.actions.includes("craft"));
});

test("loot that holds a piece no recipe uses beside one a recipe uses brings „Wytwórz” where the second is taken, and not where only the first is taken for want of room", () => {
  // decision: D-121 "„Wytwórz” comes with the first piece of any item that some recipe uses to enter a character's backpack, by „Zbierz”, by „Obchód” or as the loot of a beaten creature, and loot lost for want of room (D-480) brings nothing."
  // No row of the data leaves a piece no recipe uses beside one that a recipe uses, so a row of a mushroom and a fang is laid on the wolf.
  const row = CREATURES.wolf.loot;
  CREATURES.wolf.loot = [
    { item: "mushroom", count: 1 },
    { item: "wolfFang", count: 1 },
  ];
  try {
    const room = beatenWolfMinute({});
    assert.equal(room.after.character.backpack.wolfFang, 1, "precondition");
    const both = discover(START, room.before, room.after, room.events);
    assert.ok(both.revealed.actions.includes("craft"), "the fang is taken");

    const tight = beatenWolfMinute({ stone: 14 });
    assert.equal(tight.after.character.backpack.mushroom, 1, "precondition");
    assert.equal(tight.after.character.backpack.wolfFang, 0, "precondition");
    const first = discover(START, tight.before, tight.after, tight.events);
    assert.ok(
      !first.revealed.actions.includes("craft"),
      "only the mushroom is taken",
    );
  } finally {
    CREATURES.wolf.loot = row;
  }
});

test("a gathering that misses reveals nothing", () => {
  // decision: D-118 "The condition „Zawsze”, the action „Eksploruj” and the archetype of the mage are in the Understanding from the start of a new game; every other action, item, condition, creature, archetype and branch enters the Understanding only when discovered in play, each by the need, action, item, encounter or revealed tile that reveals it"
  // decision: D-121 "The first gathered stick brings „Wytwórz — ognisko”, „Zapal — ognisko”, „Zapal” and the campfire, the first crafted campfire brings „Idź — ognisko” and the conditions „Czas palenia ogniska” and „Ognisko tutaj”, the first finished „Zapal”, of a campfire or of a thing to light, brings „Zasil” and the condition „Energia natury”, and the first gathered berry brings „Zjedz” and the condition „Sytość”"
  const state = prepared(START, (run) => ({
    tiles: onStandingTile(run, { revealed: true, stock: { stick: 5 } }),
    gatherRandom: gatherRandomOf(false),
    current: ending(run, { kind: "gather", resource: "stick" }),
  }));
  const result = advanceMinutes(state, 1);
  assert.equal(result.state.run.character.backpack.stick, 0, "it missed");
  assert.deepEqual(discoveries(result.events), []);
  assert.deepEqual(result.state.understanding, START);
});

test("a lighting that takes no hold, for want of sticks, reveals nothing", () => {
  // decision: D-118 "The condition „Zawsze”, the action „Eksploruj” and the archetype of the mage are in the Understanding from the start of a new game; every other action, item, condition, creature, archetype and branch enters the Understanding only when discovered in play, each by the need, action, item, encounter or revealed tile that reveals it"
  // decision: D-121 "The first gathered stick brings „Wytwórz — ognisko”, „Zapal — ognisko”, „Zapal” and the campfire, the first crafted campfire brings „Idź — ognisko” and the conditions „Czas palenia ogniska” and „Ognisko tutaj”, the first finished „Zapal”, of a campfire or of a thing to light, brings „Zasil” and the condition „Energia natury”, and the first gathered berry brings „Zjedz” and the condition „Sytość”"
  const state = prepared(START, (run) => ({
    current: ending(run, { kind: "lightItem", item: "stick" }),
  }));
  const result = advanceMinutes(state, 1);
  assert.deepEqual(discoveries(result.events), []);
  assert.deepEqual(result.state.understanding, START);
});

test("a finished Skrzesaj with no flint in the backpack, or with no stick for a thing, reveals neither „Zasil” nor the condition", () => {
  // decision: D-121 "The first finished „Skrzesaj”, of a campfire or of a thing to light, brings „Zasil” and not the condition „Energia natury”"
  const noFlint = prepared(START, (run) => ({
    campfires: [{ at: { ...run.character.at }, minutesLeft: 0 }],
    character: {
      ...run.character,
      backpack: { ...run.character.backpack, stick: 2, flint: 0 },
      backpackPieces: [],
    },
    current: ending(run, { kind: "flintCampfire" }),
  }));
  const noStick = prepared(START, (run) => ({
    character: {
      ...run.character,
      backpack: { ...run.character.backpack, stick: 0, flint: 1 },
      backpackPieces: [FLINT_PIECE],
    },
    current: ending(run, { kind: "flintItem", item: "stick" }),
  }));
  for (const state of [noFlint, noStick]) {
    const result = advanceMinutes(state, 1);
    assert.deepEqual(discoveries(result.events), []);
    assert.deepEqual(result.state.understanding, START);
  }
});

test("after the first finished Skrzesaj, a finished Zapal brings the condition on nature energy alone, with „Zasil” already known", () => {
  // decision: D-121 "The first finished „Skrzesaj”, of a campfire or of a thing to light, brings „Zasil” and not the condition „Energia natury”"
  const known = completeUnderstanding({
    actions: ["explore", "feedCampfire"],
    conditions: ["always"],
    trees: ["campfireCrafting"],
  });
  const state = prepared(known, (run) => ({
    character: {
      ...run.character,
      backpack: { ...run.character.backpack, stick: 2 },
    },
    campfires: [{ at: { ...run.character.at }, minutesLeft: 0 }],
    current: ending(run, { kind: "lightCampfire" }),
  }));
  const result = advanceMinutes(state, 1);
  assert.deepEqual(discoveries(result.events), [
    {
      kind: "discovered",
      minute: 1,
      actions: [],
      conditions: ["natureEnergyBelow"],
      items: [],
      trees: [],
      creatures: [],
      archetypes: [],
    },
  ]);
});

test("a crafting that puts no campfire on the tile, for want of sticks, reveals nothing", () => {
  // decision: D-118 "The condition „Zawsze”, the action „Eksploruj” and the archetype of the mage are in the Understanding from the start of a new game; every other action, item, condition, creature, archetype and branch enters the Understanding only when discovered in play, each by the need, action, item, encounter or revealed tile that reveals it"
  // decision: D-121 "The first gathered stick brings „Wytwórz — ognisko”, „Zapal — ognisko”, „Zapal” and the campfire, the first crafted campfire brings „Idź — ognisko” and the conditions „Czas palenia ogniska” and „Ognisko tutaj”, the first finished „Zapal”, of a campfire or of a thing to light, brings „Zasil” and the condition „Energia natury”, and the first gathered berry brings „Zjedz” and the condition „Sytość”"
  const state = prepared(START, (run) => ({
    current: ending(run, { kind: "craftCampfire" }),
  }));
  const result = advanceMinutes(state, 1);
  assert.deepEqual(result.state.run.campfires, []);
  assert.deepEqual(discoveries(result.events), []);
});

test("a known item and its actions, revealed again, reveal nothing", () => {
  // decision: D-121 "The first gathered stick brings „Wytwórz — ognisko”, „Zapal — ognisko”, „Zapal” and the campfire, the first crafted campfire brings „Idź — ognisko” and the conditions „Czas palenia ogniska” and „Ognisko tutaj”, the first finished „Zapal”, of a campfire or of a thing to light, brings „Zasil” and the condition „Energia natury”, and the first gathered berry brings „Zjedz” and the condition „Sytość”"
  const known = {
    actions: ["craftCampfire", "lightCampfire", "lightItem", "craft"],
    conditions: ["always"],
    items: ["campfire", "firewood"],
    trees: ["campfireCrafting", "flameSpell"],
    creatures: [],
    archetypes: [],
  };
  const state = prepared(known, (run) => ({
    tiles: onStandingTile(run, { revealed: true, stock: { stick: 5 } }),
    gatherRandom: gatherRandomOf(true),
    current: ending(run, { kind: "gather", resource: "stick" }),
  }));
  const result = advanceMinutes(state, 1);
  assert.equal(result.state.run.character.backpack.stick, 1, "it was gathered");
  assert.deepEqual(discoveries(result.events), []);
  assert.deepEqual(result.state.understanding, known);
});

test("a gathering ending in the minute of the character's death reveals nothing, and the same gathering without death does", () => {
  // decision: D-71 "Outside combat a game minute takes effect in this order"
  const dying = (health) =>
    prepared(CHILLED, (run) => ({
      tiles: onStandingTile(run, { revealed: true, stock: { stick: 5 } }),
      gatherRandom: gatherRandomOf(true),
      body: { temperature: 34.9, satiety: 100, health },
      current: ending(run, { kind: "gather", resource: "stick" }),
    }));
  const control = advanceMinutes(dying(50), 1);
  assert.equal(control.state.run.character.backpack.stick, 1);
  assert.deepEqual(
    discoveries(control.events).map((event) => event.actions),
    [
      [
        "craftCampfire",
        "lightCampfire",
        "lightItem",
        "dismantleCampfire",
        "craft",
      ],
    ],
  );

  const dead = advanceMinutes(dying(0.2), 1);
  assert.equal(dead.state.run.death.cause, "cold");
  assert.deepEqual(kinds(dead.events), ["characterDied"]);
  assert.deepEqual(dead.state.understanding, CHILLED);
});

test("the first chill in the minute of death still reveals what the body step reveals", () => {
  // decision: D-71 "Discoveries of a manual map run enter the Understanding where their cause occurs"
  const state = prepared(START, () => ({
    body: { temperature: 34.9, satiety: 100, health: 0.2 },
  }));
  const dead = advanceMinutes(state, 1);
  assert.equal(dead.state.run.death.cause, "cold");
  assert.deepEqual(kinds(dead.events), ["characterDied", "discovered"]);
  assert.deepEqual(dead.state.understanding, CHILLED);
});

// Catches a map run ended in the character's death that stands in the pause of a discovery: the
// end-of-run window takes the pause's place, so the game is not paused and still holds the discovery.
test("a death in the minute of the first chill leaves the game not paused, holding what the minute revealed", () => {
  // decision: D-122 "Where the map run ends in a completion or a character's death in the game minute of a discovery, the end-of-run window (D-368) takes the place of the pause and names that discovery in its part about what happened"
  const state = prepared(START, () => ({
    body: { temperature: 34.9, satiety: 100, health: 0.2 },
  }));
  const dead = advanceMinutes(state, 1).state;
  assert.ok(dead.run.death, "precondition: the character died in that minute");
  assert.equal(dead.paused, false);
  assert.deepEqual(dead.discovery?.actions, CHILL_REVEALED.actions);
});

test("the Understanding stands after death, Restart and Zakończ, and stands for the next character sent", () => {
  // decision: D-119 "The Understanding belongs to the player and is one for all characters, and what any character discovers enters it for every character"
  // decision: D-123 "The game writes one such rule, „Zawsze → Eksploruj”, at the first chill, and only where the copy holds no rule with the action „Eksploruj”"
  let state = setProgram(
    withEdgeSolved(newGame()),
    programFromRules(EXPLORE_RULE),
  ).state;
  state = createCharacter(state, "Ala").state;
  state = createCharacter(state, "Bartek").state;
  state = send(state, { mapId: MAP_ID, characterId: 1 }, REAL_MS).state;
  const dead = toDeath(state);
  assert.ok(dead.run.death, "the character died");
  const tile = tileAt(dead.run.tiles, dead.run.character.at);
  const held = RESOURCES.filter((item) => Object.hasOwn(tile.stock, item));
  assert.ok(
    held.length > 0,
    "precondition: the explored tile holds a resource",
  );
  // The exploration of minute 0 finished first; the first chill came after it.
  const learned = {
    actions: [
      "explore",
      "walkTo",
      "gather",
      "patrol",
      "sense",
      "summon",
      "wander",
      "wrap",
    ],
    conditions: ["always", "hereBelow", "itemBelow", "temperatureBelow"],
    items: held,
    trees: ["exploration", "smallItemGathering", "senseSpell", "wrapSpell"],
    creatures: [],
    archetypes: ["elementalMage"],
  };
  assert.deepEqual(dead.understanding, learned);

  const restarted = restart(dead).state;
  assert.deepEqual(restarted.understanding, learned);
  // What the first run learned is known to the run started again: it explores in minute 0.
  assert.equal(restarted.run.current.activity.action.kind, "explore");
  // The program holds the one rule given: the copy held a rule „Eksploruj” at the first chill, so
  // the game wrote none (D-123).
  assert.deepEqual(restarted.ruleCounts, { 1: 1 });

  const ended = end(restarted).state;
  assert.deepEqual(ended.understanding, learned);
  const next = send(
    ended,
    { mapId: MAP_ID, characterId: 2 },
    REAL_MS + 1,
  ).state;
  assert.deepEqual(next.understanding, learned);
  assert.equal(next.run.minute, 0);
  assert.equal(next.run.current.activity.action.kind, "explore");
  assert.deepEqual(next.ruleCounts, { 1: 1 });
});

test("advancing minutes through the first chill changes neither the game state given nor its program", () => {
  const state = sentNew();
  const copy = structuredClone(state);
  advanceMinutes(state, 90);
  assert.deepEqual(state, copy);
});

// D-121, first row: the first minute in which the body temperature is below 35,0 °C. The forest
// cools a body by 0,024 °C a minute, so these bodies end the minute at 35,0 and at 34,999 °C.
test("a body temperature of exactly 35,0 °C after the minute is not a chill, one thousandth below it is", () => {
  // decision: D-121 "The first game minute in which a character is chilled brings „Wędruj” and the condition „Temperatura”"
  const cooling = (temperature) =>
    prepared(START, () => ({
      body: { temperature, satiety: 100, health: 100 },
    }));
  const exactly = advanceMinutes(cooling(35.024), 1);
  assert.equal(exactly.state.run.body.temperature, 35);
  assert.deepEqual(discoveries(exactly.events), []);
  const below = advanceMinutes(cooling(35.023), 1);
  assert.equal(below.state.run.body.temperature, 34.999);
  assert.equal(discoveries(below.events).length, 1);
});

test("what the chill reveals is exactly its row, and the condition Zawsze and the action Eksploruj, which nothing reveals, are not added to an Understanding that lacks them", () => {
  // decision: D-121 "The first game minute in which a character is chilled brings „Wędruj” and the condition „Temperatura”"
  const state = prepared(completeUnderstanding(), () => ({
    body: { temperature: 34.9, satiety: 100, health: 100 },
  }));
  const result = advanceMinutes(state, 1);
  assert.deepEqual(
    result.state.understanding,
    completeUnderstanding({
      actions: ["wander", "wrap"],
      conditions: ["temperatureBelow"],
      trees: ["wrapSpell"],
    }),
  );
});

test("a revealing event reveals what of its row is still new, though its actions outnumber or equal the new items and conditions", () => {
  // decision: D-121 "The first gathered stick brings „Wytwórz — ognisko”, „Zapal — ognisko”, „Zapal” and the campfire, the first crafted campfire brings „Idź — ognisko” and the conditions „Czas palenia ogniska” and „Ognisko tutaj”, the first finished „Zapal”, of a campfire or of a thing to light, brings „Zasil” and the condition „Energia natury”, and the first gathered berry brings „Zjedz” and the condition „Sytość”"
  // Gathering a stick: only Zapal — Patyk, the campfire and the firewood are new, the rest of the row is known.
  const known = completeUnderstanding({
    actions: ["craftCampfire", "lightCampfire", "craft"],
    conditions: ["always"],
    trees: ["campfireCrafting", "flameSpell"],
  });
  const state = prepared(known, (run) => ({
    tiles: onStandingTile(run, { revealed: true, stock: { stick: 5 } }),
    gatherRandom: gatherRandomOf(true),
    current: ending(run, { kind: "gather", resource: "stick" }),
  }));
  const result = advanceMinutes(state, 1);
  assert.deepEqual(discoveries(result.events), [
    {
      kind: "discovered",
      minute: 1,
      actions: ["lightItem"],
      conditions: [],
      items: ["firewood", "campfire"],
      trees: [],
      creatures: [],
      archetypes: [],
    },
  ]);
});

test("a map run ended in death passes no further minute at the level of the run", () => {
  // decision: D-62 "After a character's death the screen stays on the state of the game minute of death and time stands still for that map run, the end-of-run window D-368 gives opens of itself over the screen, its header included and the menu bar not, and the player has „Restart”, which starts the map run again with the same seed from game minute zero, and „Zakończ”, which returns to the screen D-53 gives, in the window and, with the window closed, in the header"
  const dead = toDeath(sentNew());
  assert.ok(dead.run.death, "the character died");
  // The map run carries out its copy.
  assert.deepEqual(stepMinute(dead.run, MAPS[MAP_ID], dead.run.copy.program), {
    run: dead.run,
    events: [],
  });
});

// D-71, D-122: game time stops after the whole minute of a discovery, in the pause of "Pauza", and
// the game state holds what that minute revealed until the player moves on. Minute 84 is the first
// chill; the first exploration ends at minute 104.
const CHILL_REVEALED = completeRevelation({
  actions: ["wander", "wrap"],
  conditions: ["temperatureBelow"],
  trees: ["wrapSpell"],
});

test("a span of minutes of a new game sent, given 100, ends at the minute of the first chill, paused, holding what the chill revealed, and called again goes on", () => {
  // decision: D-71 "Discoveries of a manual map run enter the Understanding where their cause occurs"
  // decision: D-121 "The first game minute in which a character is chilled brings „Wędruj” and the condition „Temperatura”"
  const first = advanceMinutes(sentNew(), 100);
  assert.equal(first.state.run.minute, 84);
  assert.equal(first.state.paused, true);
  assert.deepEqual(first.state.discovery, CHILL_REVEALED);
  assert.deepEqual(
    discoveries(first.events).map((event) => event.minute),
    [84],
  );
  // The span goes on from there, also while paused, and ends at the next discovery.
  const second = advanceMinutes(first.state, 100);
  assert.equal(second.state.run.minute, 104);
  assert.equal(second.state.paused, true);
  assert.deepEqual(
    discoveries(second.events).map((event) => event.minute),
    [104],
  );
  assert.deepEqual(
    second.state.discovery,
    completeRevelation({
      actions: discoveries(second.events)[0].actions,
      conditions: discoveries(second.events)[0].conditions,
      items: discoveries(second.events)[0].items,
      trees: ["exploration", "smallItemGathering", "senseSpell"],
    }),
  );
  assert.ok(second.state.discovery.actions.includes("walkTo"));
});

test("a span that meets no discovery leaves the game unpaused and holding no discovery", () => {
  const state = advanceMinutes(sentNew(), 83).state;
  assert.equal(state.paused, false);
  assert.equal(state.discovery, null);
});

test("real time passed across the first chill ends at minute 84 paused with no carry, moves nothing more until the player goes on, and going on clears the discovery", () => {
  // decision: D-122 "A band in the role `discovery` above the program names what was discovered and the program rule the game wrote, the discoveries of one game minute in one band, with „Wznów”, whose „Wznów” goes on as the „Wznów” of the header does, and it stands until the player goes on"
  for (const realMs of [84500, 100000]) {
    const stopped = passRealTime(sentNew(), realMs);
    assert.equal(stopped.state.run.minute, 84, `real time ${realMs}`);
    assert.equal(stopped.state.paused, true);
    assert.equal(stopped.state.realMsCarry, 0);
    assert.deepEqual(stopped.state.discovery, CHILL_REVEALED);
    const later = passRealTime(stopped.state, 5000);
    assert.deepEqual(later.state, stopped.state);
    assert.deepEqual(later.events, []);
    const resumed = setPaused(stopped.state, false).state;
    assert.equal(resumed.paused, false);
    assert.equal(resumed.discovery, null);
    assert.equal(resumed.run.minute, 84);
    assert.equal(passRealTime(resumed, 1000).state.run.minute, 85);
  }
});

test("a pause the player sets keeps what the last minute revealed, and going on clears it", () => {
  // decision: D-122 "A band in the role `discovery` above the program names what was discovered and the program rule the game wrote, the discoveries of one game minute in one band, with „Wznów”, whose „Wznów” goes on as the „Wznów” of the header does, and it stands until the player goes on"
  const stopped = advanceMinutes(sentNew(), 100).state;
  const pausing = setPaused(stopped, true);
  const held = pausing.state;
  assert.deepEqual(held.discovery, CHILL_REVEALED);
  assert.deepEqual(pausing.events, []);
  const resuming = setPaused(held, false);
  assert.equal(resuming.state.discovery, null);
  assert.deepEqual(resuming.events, []);
});

test("restart, end and send clear what the last minute revealed, and a new game holds none", () => {
  // decision: D-122 "Where the map run ends in a completion or a character's death in the game minute of a discovery, the end-of-run window (D-368) takes the place of the pause and names that discovery in its part about what happened, with the text of the band in the role `discovery` and with no button, until „Restart” or „Zakończ”"
  assert.equal(newGame().discovery, null);
  const stopped = advanceMinutes(sentNew(), 100).state;
  assert.deepEqual(stopped.discovery, CHILL_REVEALED);
  const restarted = restart(stopped).state;
  assert.equal(restarted.discovery, null);
  assert.equal(restarted.paused, false);
  const ended = end(stopped).state;
  assert.equal(ended.discovery, null);
  assert.equal(ended.paused, false);
  const next = send(ended, { mapId: MAP_ID, characterId: 1 }, REAL_MS).state;
  assert.equal(next.discovery, null);
});

test("real time passed over a minute that gave events but no discovery keeps its carry and does not pause", () => {
  const state = prepared(START, (run) => ({
    tiles: onStandingTile(run, { revealed: true, stock: { stick: 5 } }),
    gatherRandom: gatherRandomOf(false),
    current: ending(run, { kind: "gather", resource: "stick" }),
  }));
  const result = passRealTime(state, 1500);
  assert.ok(result.events.length > 0, "precondition: the minute gave events");
  assert.deepEqual(discoveries(result.events), []);
  assert.equal(result.state.run.minute, 1);
  assert.equal(result.state.realMsCarry, 500);
  assert.equal(result.state.paused, false);
  assert.equal(result.state.discovery, null);
});

// The band of a discovery names the group of the copy that holds the rule the game wrote at the
// first chill (D-312): the first group, in the copy's order, holding "Zawsze → Eksploruj", read at
// the time of asking, while the held discovery is the one at the first chill.

function group(id, name, rules = []) {
  return { id, name, condition: { kind: "always" }, rules };
}

// A program of the groups `groups`, the next identities past every identity they hold.
function programOfGroups(...groups) {
  return {
    groups,
    tripPlan: { take: [], bring: [] },
    nextGroupId: Math.max(0, ...groups.map((one) => one.id)) + 1,
    nextRuleId:
      Math.max(
        0,
        ...groups.flatMap((one) => one.rules.map((rule) => rule.id)),
      ) + 1,
  };
}

// The game stopped at the first chill, the copy of a program of `groups` carried out.
function chilledIn(...groups) {
  const state = advanceMinutes(sentNew(programOfGroups(...groups)), 100).state;
  assert.equal(
    state.run.minute,
    84,
    "precondition: stopped at the first chill",
  );
  assert.deepEqual(state.discovery, CHILL_REVEALED, "precondition: the chill");
  return state;
}

// The copy the player edits while the band stands: `change` is given a clone of its program.
function editedCopy(state, change) {
  const program = structuredClone(state.run.copy.program);
  change(program);
  return setProgram(state, program).state;
}

function deepFreeze(value) {
  if (value && typeof value === "object" && !Object.isFrozen(value)) {
    Object.freeze(value);
    for (const inner of Object.values(value)) deepFreeze(inner);
  }
  return value;
}

test("the first chill of a new game names the group Grupa 1, where the game wrote the rule", () => {
  // decision: D-312 "Where a band names the discovery at which the game wrote a program rule"
  const state = advanceMinutes(sentNew(), 100).state;
  assert.equal(chillRuleGroupName(state), "Grupa 1");
});

test("a copy whose first group the player renamed before the first chill names that name", () => {
  // decision: D-123 "A program rule the game writes at a discovery goes into the first rule group of the copy the map run carries out and into the first rule group of the program the copy belongs to"
  // decision: D-312 "Where a band names the discovery at which the game wrote a program rule"
  const state = chilledIn(group(1, "Ogień"), group(2, "Głód"));
  assert.deepEqual(
    state.run.copy.program.groups.map((one) => one.rules.length),
    [1, 0],
    "precondition: the rule stands in the first group",
  );
  assert.equal(chillRuleGroupName(state), "Ogień");
});

test("a copy with no rule group gets the group Grupa 1 at the first chill, and the name is Grupa 1", () => {
  // decision: D-123 "A program rule the game writes at a discovery goes into the first rule group of the copy the map run carries out and into the first rule group of the program the copy belongs to, while that program is on the player's list, and where either holds no rule group, the game adds a rule group with the condition „Zawsze”, named „Grupa” with its number as „+ grupa” names one"
  // decision: D-312 "Where a band names the discovery at which the game wrote a program rule"
  const state = chilledIn();
  assert.equal(chillRuleGroupName(state), "Grupa 1");
});

test("a group dragged above the one holding the rule while the band stands leaves the name where the rule stands", () => {
  // decision: D-312 "Where a band names the discovery at which the game wrote a program rule"
  const state = chilledIn(group(1, "Ogień"), group(2, "Głód"));
  const dragged = editedCopy(state, (program) => program.groups.reverse());
  assert.deepEqual(
    dragged.run.copy.program.groups.map((one) => one.name),
    ["Głód", "Ogień"],
    "precondition: Głód stands first",
  );
  assert.equal(chillRuleGroupName(dragged), "Ogień");
});

test("a group renamed while the band stands gives the new name", () => {
  // decision: D-312 "Where a band names the discovery at which the game wrote a program rule"
  const state = chilledIn(group(1, "Ogień"), group(2, "Głód"));
  const renamed = editedCopy(state, (program) => {
    program.groups[0].name = "Ciepło";
  });
  assert.equal(chillRuleGroupName(renamed), "Ciepło");
});

test("the rule moved into another group while the band stands gives that group", () => {
  // decision: D-312 "Where a band names the discovery at which the game wrote a program rule"
  const state = chilledIn(group(1, "Ogień"), group(2, "Głód"));
  const moved = editedCopy(state, (program) => {
    program.groups[1].rules = program.groups[0].rules;
    program.groups[0].rules = [];
  });
  assert.equal(chillRuleGroupName(moved), "Głód");
});

test("another group holding its own Zawsze → Eksploruj, dragged above the one the game wrote into, gives that group", () => {
  // decision: D-312 "Where a band names the discovery at which the game wrote a program rule"
  const state = chilledIn(group(1, "Ogień"), group(2, "Głód"));
  const dragged = editedCopy(state, (program) => {
    program.groups[1].rules.push(explorationRule(program.nextRuleId));
    program.nextRuleId += 1;
    program.groups.reverse();
  });
  assert.equal(chillRuleGroupName(dragged), "Głód");
});

test("the rule deleted while the band stands gives null, and the first other group holding such a rule once there is one", () => {
  // decision: D-312 "Where a band names the discovery at which the game wrote a program rule"
  // decision: D-312 "Where no rule group of the copy holds such a rule"
  const state = chilledIn(group(1, "Ogień"), group(2, "Głód"));
  const deleted = editedCopy(state, (program) => {
    program.groups[0].rules = [];
  });
  assert.equal(chillRuleGroupName(deleted), null);
  const another = editedCopy(deleted, (program) => {
    program.groups[1].rules.push(explorationRule(program.nextRuleId));
    program.nextRuleId += 1;
  });
  assert.equal(chillRuleGroupName(another), "Głód");
});

test("the group of the rule deleted while the band stands gives null", () => {
  // decision: D-312 "Where no rule group of the copy holds such a rule"
  const state = chilledIn(group(1, "Ogień"), group(2, "Głód"));
  const deleted = editedCopy(state, (program) => {
    program.groups.splice(0, 1);
  });
  assert.equal(chillRuleGroupName(deleted), null);
});

test("a rule that is not Zawsze → Eksploruj does not name its group", () => {
  // decision: D-312 "Where a band names the discovery at which the game wrote a program rule"
  // decision: D-312 "Where no rule group of the copy holds such a rule"
  const state = chilledIn(group(1, "Ogień"), group(2, "Głód"));
  const changed = editedCopy(state, (program) => {
    program.groups[0].rules = [
      {
        id: 1,
        condition: { kind: "always" },
        action: { kind: "wander" },
      },
      {
        id: program.nextRuleId,
        condition: { kind: "temperatureBelow", value: 30 },
        action: { kind: "explore" },
      },
    ];
    program.nextRuleId += 1;
  });
  assert.equal(chillRuleGroupName(changed), null);
});

test("the first finished exploration, a discovery that wrote no rule, gives null though the copy holds the rule", () => {
  // decision: D-312 "Where a band names the discovery at which the game wrote a program rule"
  const chilled = advanceMinutes(sentNew(), 100).state;
  const explored = advanceMinutes(chilled, 100).state;
  assert.equal(explored.run.minute, 104, "precondition: the exploration");
  assert.ok(explored.discovery.actions.includes("walkTo"));
  assert.equal(
    explored.run.copy.program.groups[0].rules.length,
    1,
    "precondition: the copy still holds the rule",
  );
  assert.equal(chillRuleGroupName(explored), null);
});

test("a state holding no discovery gives null, before the first chill and after Wznów", () => {
  assert.equal(chillRuleGroupName(sentNew()), null);
  assert.equal(chillRuleGroupName(advanceMinutes(sentNew(), 83).state), null);
  const chilled = advanceMinutes(sentNew(), 100).state;
  const resumed = setPaused(chilled, false).state;
  assert.equal(resumed.run.copy.program.groups[0].rules.length, 1);
  assert.equal(chillRuleGroupName(resumed), null);
});

test("a state holding no map run gives null, whatever it holds", () => {
  assert.equal(chillRuleGroupName(newGame()), null);
  const chilled = advanceMinutes(sentNew(), 100).state;
  assert.equal(chillRuleGroupName({ ...chilled, run: null }), null);
});

test("a saved document of the paused state, loaded again, gives the same name, with the shape unchanged", () => {
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make, so the game never writes a saved game state that its own load discards"
  // decision: D-312 "Where a band names the discovery at which the game wrote a program rule"
  const state = chilledIn(group(1, "Ogień"), group(2, "Głód"));
  const dragged = editedCopy(state, (program) => program.groups.reverse());
  const document = JSON.parse(
    JSON.stringify(savedGame(withSaveTime(dragged, REAL_MS))),
  );
  const loaded = loadSavedGame(document);
  assert.equal(loaded.ok, true);
  assert.equal(loaded.state.discovery !== null, true);
  assert.equal(chillRuleGroupName(loaded.state), "Ogień");
  assert.deepEqual(Object.keys(document).sort(), ["game", "version"]);
});

test("asking changes neither the state nor anything reachable from it", () => {
  const state = deepFreeze(chilledIn(group(1, "Ogień"), group(2, "Głód")));
  const copy = structuredClone(state);
  assert.equal(chillRuleGroupName(state), "Ogień");
  assert.deepEqual(state, copy);
});

// D-484 and D-121: „Wyrzuć” and „Wolne miejsca w plecaku” come with the first game minute in which
// the backpack is full. Every other action, item and condition is known in these tests, so the only
// discovery a minute can make is the one under test.
const KNOWN_BUT_DROP = {
  ...fullUnderstanding(),
  actions: Object.keys(ACTIONS).filter((id) => id !== "drop"),
  conditions: fullUnderstanding().conditions.filter(
    (id) => id !== "backpackRoomBelow",
  ),
};
const KNOWN_WITH_DROP = {
  ...KNOWN_BUT_DROP,
  actions: [...KNOWN_BUT_DROP.actions, "drop"],
  conditions: [...KNOWN_BUT_DROP.conditions, "backpackRoomBelow"],
};
const HEALTHY_BODY = { temperature: 37, satiety: 100, health: 100 };

// A sent game whose backpack holds `held` sticks before one stick is gathered in the next minute.
function gatheringWith(held, understanding, body = HEALTHY_BODY) {
  return prepared(understanding, (run) => ({
    character: {
      ...run.character,
      backpack: { ...run.character.backpack, stick: held },
    },
    tiles: onStandingTile(run, { revealed: true, stock: { stick: 5 } }),
    gatherRandom: gatherRandomOf(true),
    body,
    current: ending(run, { kind: "gather", resource: "stick" }),
  }));
}

test("the first game minute after which the backpack holds as many pieces as its height brings „Wyrzuć” and „Wolne miejsca w plecaku”, and a minute below that brings nothing", () => {
  // decision: D-121 "The first beaten attack of a wolf (D-128) brings the hide carrier too, and the first game minute in which a character's backpack is full brings „Wyrzuć” and the condition „Wolne miejsca w plecaku”."
  // decision: D-484 "„Wyrzuć — {rzecz}” is an ordinary action of the character, carried out outside combat"
  // decision: D-290 "The pick of an action sets the actions in seven named groups: Ruch — „Eksploruj”, „Wędruj”, „Idź”, „Idź — ognisko”; Zbieranie — „Zbierz”, „Obchód”, „Odłup”, „Rozłup”, „Wyrzuć”; Ogień — „Wytwórz — ognisko”"
  const cap = backpackCap(sentNew().run.character);
  const full = advanceMinutes(gatheringWith(cap - 1, KNOWN_BUT_DROP), 1);
  assert.equal(
    full.state.run.character.backpack.stick,
    cap,
    "the backpack is full",
  );
  assert.deepEqual(
    discoveries(full.events).map(({ actions, conditions }) => ({
      actions,
      conditions,
    })),
    [{ actions: ["drop"], conditions: ["backpackRoomBelow"] }],
  );
  assert.ok(full.state.understanding.actions.includes("drop"));

  const below = advanceMinutes(gatheringWith(cap - 2, KNOWN_BUT_DROP), 1);
  assert.equal(
    below.state.run.character.backpack.stick,
    cap - 1,
    "one place still free",
  );
  assert.deepEqual(discoveries(below.events), []);
  assert.ok(!below.state.understanding.actions.includes("drop"));
});

test("a second full backpack reveals nothing new once „Wyrzuć” and „Wolne miejsca w plecaku” are known", () => {
  // decision: D-121 "The first beaten attack of a wolf (D-128) brings the hide carrier too, and the first game minute in which a character's backpack is full brings „Wyrzuć” and the condition „Wolne miejsca w plecaku”."
  const cap = backpackCap(sentNew().run.character);
  const again = advanceMinutes(gatheringWith(cap - 1, KNOWN_WITH_DROP), 1);
  assert.equal(
    again.state.run.character.backpack.stick,
    cap,
    "the backpack is full",
  );
  assert.deepEqual(discoveries(again.events), []);
  assert.deepEqual(again.state.understanding, KNOWN_WITH_DROP);
});

test("a gathering that fills the backpack in the minute of the character's death brings no „Wyrzuć”", () => {
  // decision: D-71 "Discoveries of a manual map run enter the Understanding where their cause occurs — body, ending action or attack — and the following effects and picks read that updated Understanding"
  // decision: D-122 "Where the map run ends in a completion or a character's death in the game minute of a discovery, the end-of-run window (D-368) takes the place of the pause and names that discovery in its part about what happened"
  const cap = backpackCap(sentNew().run.character);
  const dead = advanceMinutes(
    gatheringWith(cap - 1, KNOWN_BUT_DROP, {
      temperature: 34.9,
      satiety: 100,
      health: 0.2,
    }),
    1,
  );
  assert.equal(
    dead.state.run.death.cause,
    "cold",
    "precondition: died in that minute",
  );
  assert.deepEqual(
    dead.events.map((event) => event.kind),
    ["characterDied"],
  );
  assert.ok(!dead.state.understanding.actions.includes("drop"));
});
