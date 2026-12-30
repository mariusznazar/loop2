// The spells that a revealing event brings (D-121, D-143), each with the tree it brings with it
// (D-195), in the game minute of the event: the first chill brings „Otul”, the first finished
// exploration „Wyczuj”, the first club crafted „Odnów”, the first attack of a creature „Iskra” and
// „Podmuch”, and „Zawierucha” enters with the tree of „Podmuch”. The minutes are those of
// tests/sim/discovery.test.mjs: the first chill at minute 84, the first finished exploration at
// minute 104; the wolf of Las — wataha attacks at minute 181, long after the quiet of the start.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  advanceMinutes,
  createCharacter,
  newGame,
  send,
} from "../../dist/browser/sim/game.js";
import {
  completeUnderstanding,
  withEdgeSolved,
} from "./understanding-fixture.mjs";

const REAL_MS = 1760000000003;
// The Understanding of a new game (D-118): the condition „Zawsze”, the action „Eksploruj” and the
// archetype of the mage.
const START = completeUnderstanding({
  actions: ["explore"],
  conditions: ["always"],
});
// A real generator state whose next draw is a hit of the wolf's attack, as in
// tests/sim/encounters.test.mjs.
const HIT = 35;

function discoveries(events) {
  return events.filter((event) => event.kind === "discovered");
}

function sentNew() {
  const state = createCharacter(withEdgeSolved(newGame()), "Ala").state;
  return send(state, { mapId: "forest", characterId: 1 }, REAL_MS).state;
}

// A sent game on Las — wataha, the wolf's map, one minute before its first attack, which the
// attack generator's hit makes come in the next minute.
function beforeTheWolf() {
  const state = send(
    createCharacter(
      { ...newGame(), solvedMaps: ["forest", "forestDeep"] },
      "Ala",
    ).state,
    { mapId: "forestPack", characterId: 1 },
    REAL_MS,
  ).state;
  return {
    ...state,
    understanding: START,
    run: { ...state.run, minute: 180, attackRandom: HIT, current: null },
  };
}

// A sent game whose backpack holds the pieces of a club and whose craft of the club ends in the
// next game minute; the Understanding holds the club, so only the crafting can reveal something.
function craftingClub() {
  const state = sentNew();
  const run = state.run;
  return {
    ...state,
    understanding: completeUnderstanding({
      actions: ["explore", "craft"],
      conditions: ["always"],
      items: ["rope", "club"],
    }),
    run: {
      ...run,
      character: {
        ...run.character,
        backpack: { ...run.character.backpack, stone: 1, stick: 1, rope: 1 },
      },
      current: {
        activity: {
          kind: "rule",
          ruleId: 1,
          action: { kind: "craft", item: "club" },
        },
        startMinute: run.minute,
        endMinute: run.minute + 1,
        stepTo: null,
      },
    },
  };
}

test("the first chill brings Otul with its tree in the minute of the chill, and not a minute before", () => {
  // decision: D-121 "The first game minute in which a character is chilled brings „Otul” too, the first finished exploration „Wyczuj” and the first club crafted „Odnów”; „Zawierucha” enters the Understanding together with its tree, „Rzucanie czaru Podmuch” (D-195), as „Napraw” and „Ucisk” enter with theirs."
  // decision: D-195 "A character skill tree with all its branches enters the Understanding in the game minute in which the player discovers the first action grown by that skill, together with any action a branch of that tree opens, and a tree whose first action the Understanding holds from the start enters with the first finished action of that skill"
  // On Las, at −1 °C, minute 76 ends at 37 − 76 × 0.02604 = 35.02096 °C and minute 77 at 34.99492 °C.
  // Breaks: Otul brought by a later minute or not at all, or its tree left out of the band.
  const before = advanceMinutes(sentNew(), 76);
  assert.deepEqual(discoveries(before.events), []);
  assert.ok(!before.state.understanding.actions.includes("wrap"));

  const chilled = advanceMinutes(before.state, 1);
  const found = discoveries(chilled.events);
  assert.equal(found.length, 1);
  assert.equal(found[0].minute, 77);
  assert.deepEqual(found[0].actions, ["wander", "wrap"]);
  assert.deepEqual(found[0].trees, ["wrapSpell"]);
  assert.ok(chilled.state.understanding.actions.includes("wrap"));
  assert.ok(chilled.state.understanding.trees.includes("wrapSpell"));
});

test("the first finished exploration brings Wyczuj with its tree in its minute, and the chill's Otul is not brought again", () => {
  // decision: D-121 "The first game minute in which a character is chilled brings „Otul” too, the first finished exploration „Wyczuj” and the first club crafted „Odnów”; „Zawierucha” enters the Understanding together with its tree, „Rzucanie czaru Podmuch” (D-195), as „Napraw” and „Ucisk” enter with theirs."
  // decision: D-195 "A character skill tree with all its branches enters the Understanding in the game minute in which the player discovers the first action grown by that skill, together with any action a branch of that tree opens, and a tree whose first action the Understanding holds from the start enters with the first finished action of that skill"
  // Breaks: Wyczuj brought by the chill, or by a later minute, or without its tree.
  const chilled = advanceMinutes(sentNew(), 77).state;
  const explored = advanceMinutes(chilled, 20);
  const found = discoveries(explored.events);
  assert.equal(found.length, 1);
  assert.equal(found[0].minute, 97);
  assert.ok(found[0].actions.includes("sense"));
  assert.ok(found[0].trees.includes("senseSpell"));
  assert.ok(!found[0].actions.includes("wrap"));
  assert.ok(!found[0].trees.includes("wrapSpell"));
  assert.ok(explored.state.understanding.actions.includes("sense"));
});

test("the first club crafted brings Odnów and Zaklnij płomykiem with their trees, in the minute the craft ends", () => {
  // decision: D-121 "The first piece crafted of a weapon that can be enchanted (D-792), the club, the stone knife, the spear or the fang knife, brings „Zaklnij płomykiem”, and the first piece of clothing crafted brings „Zaklnij ciepłem”. Whichever of the two comes first brings their tree, „Zaklinanie przedmiotów” (D-195), and with the tree come „Zaklnij żarem” and „Zaklnij szronem”."
  // decision: D-121 "The first game minute in which a character is chilled brings „Otul” too, the first finished exploration „Wyczuj” and the first club crafted „Odnów”; „Zawierucha” enters the Understanding together with its tree, „Rzucanie czaru Podmuch” (D-195), as „Napraw” and „Ucisk” enter with theirs."
  // decision: D-195 "A character skill tree with all its branches enters the Understanding in the game minute in which the player discovers the first action grown by that skill, together with any action a branch of that tree opens, and a tree whose first action the Understanding holds from the start enters with the first finished action of that skill"
  // Breaks: Odnów missing from the club's craft, brought by the wolf instead, or without its tree.
  const crafted = advanceMinutes(craftingClub(), 1);
  assert.equal(crafted.state.run.character.backpack.club, 1, "precondition");
  const found = discoveries(crafted.events);
  assert.equal(found.length, 1);
  assert.equal(found[0].minute, 1);
  // The club is a weapon that can be enchanted too, the first one crafted here.
  assert.deepEqual(found[0].actions, [
    "renew",
    "greatRenewal",
    "enchantFlame",
    "enchantEmber",
    "enchantFrost",
  ]);
  assert.deepEqual(found[0].trees, ["renewSpell", "enchanting"]);
  assert.deepEqual(found[0].items, []);
  assert.ok(crafted.state.understanding.actions.includes("renew"));
});

test("the first wolf attack brings Iskra and Podmuch with their trees, and Zawierucha with the tree of Podmuch, in its minute", () => {
  // decision: D-143 "The first attack of any creature brings the spells „Iskra” and „Podmuch” into the Understanding as well."
  // decision: D-121 "The first game minute in which a character is chilled brings „Otul” too, the first finished exploration „Wyczuj” and the first club crafted „Odnów”; „Zawierucha” enters the Understanding together with its tree, „Rzucanie czaru Podmuch” (D-195), as „Napraw” and „Ucisk” enter with theirs."
  // decision: D-195 "A character skill tree with all its branches enters the Understanding in the game minute in which the player discovers the first action grown by that skill, together with any action a branch of that tree opens, and a tree whose first action the Understanding holds from the start enters with the first finished action of that skill"
  // Breaks: Iskra or Podmuch known before the attack, Zawierucha brought without the tree of
  // Podmuch, Odnów brought by the attack, or a spell's tree left out.
  const before = beforeTheWolf();
  for (const spell of ["spark", "gust", "gale", "renew"])
    assert.ok(!before.understanding.actions.includes(spell), spell);

  const attacked = advanceMinutes(before, 1);
  assert.ok(attacked.events.some((event) => event.kind === "attacked"));
  const found = discoveries(attacked.events);
  assert.equal(found.length, 1);
  assert.equal(found[0].minute, 181);
  assert.ok(found[0].actions.includes("spark"), "Iskra");
  assert.ok(found[0].actions.includes("gust"), "Podmuch");
  assert.ok(found[0].actions.includes("gale"), "Zawierucha");
  assert.ok(found[0].trees.includes("sparkSpell"), "the tree of Iskra");
  assert.ok(found[0].trees.includes("gustSpell"), "the tree of Podmuch");
  assert.ok(!found[0].actions.includes("renew"), "Odnów is not the attack's");
  assert.deepEqual(found[0].creatures, ["wolf"]);
  assert.ok(attacked.state.understanding.actions.includes("gale"));
});
