// The facts of the card of each kind of thing in the screen Wiedza (D-416, D-293, D-363): the pairs of
// name and value, and whether the closing sentence stands. Every expected value is written out here from
// the data the case names, not computed by the code under test; the maps and the creatures are read
// directly from the data module.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import {
  actionFacts,
  campfireFacts,
  creatureFacts,
  itemFacts,
} from "../../dist/browser/view/knowledge-card-facts.js";
import {
  BASE_NUMBERS_SENTENCE,
  itemBaseValues,
  itemOrigins,
} from "../../dist/browser/view/knowledge-facts.js";

/** `text` with each „_” a no-break space, the one that joins a number to its unit or noun. */
const joined = (text) => text.replaceAll("_", "\u00a0");

// Catches an action whose card shows its minutes in another form than the data give, a combat action that
// shows its minutes, and a movement that shows a time it does not take.
// decision: D-293 "Beside a program rule's action, in its row and in the rule panel, stands the time one carrying out of the action takes"
test("an action shows its minutes as Czas, „tura” in a combat action and no Czas in a movement", () => {
  assert.deepEqual(actionFacts("explore"), {
    facts: [{ name: "Czas", value: joined("20_min") }],
    closingSentence: true,
  });
  for (const kind of ["strike", "kick", "dodge", "pressure"])
    assert.deepEqual(actionFacts(kind), {
      facts: [{ name: "Czas", value: "tura" }],
      closingSentence: false,
    });
  // A spell of combat shows its turn and its nature energy, which its price takes (D-363).
  assert.deepEqual(actionFacts("spark"), {
    facts: [
      { name: "Czas", value: "tura" },
      { name: "Zużywa", value: joined("10_energii natury") },
    ],
    closingSentence: true,
  });
  for (const kind of ["wander", "walkTo", "walkToCampfire"])
    assert.deepEqual(actionFacts(kind), { facts: [], closingSentence: false });
  // An action that takes its minutes also in combat shows them, as the data give them (D-293).
  assert.deepEqual(actionFacts("equip"), {
    facts: [{ name: "Czas", value: joined("1_min") }],
    closingSentence: true,
  });
});

// Catches an action whose time its target gives showing a number of its own, or showing none.
// decision: D-293 "The cell „Wytwórz” of the pick of actions shows no time, since the recipe of its target gives the time"
test("an action whose time its target gives shows that it depends on the thing", () => {
  for (const kind of ["eat", "craft"])
    assert.deepEqual(actionFacts(kind), {
      facts: [{ name: "Czas", value: "zależy od rzeczy" }],
      closingSentence: false,
    });
});

// Catches a price that drops its pieces or its nature energy, or that writes the energy in another form than
// its full name.
// decision: D-363 "The rule panel shows beside an action what it costs, read from the game's data"
test("an action that uses up pieces and nature energy shows Zużywa with the pieces, then the energy", () => {
  assert.deepEqual(actionFacts("lightCampfire"), {
    facts: [
      { name: "Czas", value: joined("5_min") },
      { name: "Zużywa", value: joined("2_patyki, 10_energii natury") },
    ],
    closingSentence: true,
  });
  assert.deepEqual(actionFacts("craftCampfire"), {
    facts: [
      { name: "Czas", value: joined("20_min") },
      { name: "Zużywa", value: joined("6_patyków") },
    ],
    closingSentence: true,
  });
});

// Catches a spell whose energy the card leaves out, since it is the only price the spell has.
// decision: D-363 "The rule panel shows beside an action what it costs, read from the game's data"
test("a spell with nature energy alone shows Zużywa with the energy by its full name", () => {
  assert.deepEqual(actionFacts("wrap"), {
    facts: [
      { name: "Czas", value: joined("5_min") },
      { name: "Zużywa", value: joined("25_energii natury") },
    ],
    closingSentence: true,
  });
  assert.deepEqual(actionFacts("renew"), {
    facts: [
      { name: "Czas", value: joined("10_min") },
      { name: "Zużywa", value: joined("15_energii natury") },
    ],
    closingSentence: true,
  });
});

// Catches an enchanting whose card drops the fang it uses up, the energy or its hour.
// decision: D-416 "The card holds the icon, the name and the description from the game's data and the facts its data hold, computed from those data"
test("an enchanting shows its hour as Czas and the wolf fang and the nature energy as Zużywa", () => {
  assert.deepEqual(actionFacts("enchantFlame"), {
    facts: [
      { name: "Czas", value: joined("60_min") },
      { name: "Zużywa", value: joined("1_kieł wilka, 40_energii natury") },
    ],
    closingSentence: true,
  });
});

// Catches an action whose price its target gives showing a price of its own with no target, while its minutes
// still stand and the closing sentence with them.
// decision: D-363 "An action whose price its target gives, „Wytwórz” and „Opatrz” with an item as the target, shows no price at its cell of the pick of actions"
test("an action whose price its target gives shows no Zużywa with no target", () => {
  assert.deepEqual(actionFacts("tend"), {
    facts: [{ name: "Czas", value: joined("10_min") }],
    closingSentence: true,
  });
  assert.deepEqual(actionFacts("lightItem"), {
    facts: [{ name: "Czas", value: joined("5_min") }],
    closingSentence: true,
  });
});

// Catches an item whose card drops its origin or gains a closing sentence it must not have.
// decision: D-416 "The card holds the icon, the name and the description from the game's data and the facts its data hold, computed from those data"
test("an item shows where it comes from as Skąd and no closing sentence", () => {
  assert.deepEqual(itemFacts("wolfHide"), {
    facts: [{ name: "Skąd", value: "łup po pokonanym ataku — wilk" }],
    closingSentence: false,
  });
});

// Catches a campfire whose origin or base values lose their number joins, or whose base values lack the words
// that say they are base.
// decision: D-416 "The card holds the icon, the name and the description from the game's data and the facts its data hold, computed from those data"
test("the campfire shows its origin and its base values, with no closing sentence", () => {
  assert.deepEqual(campfireFacts(), {
    facts: [
      { name: "Skąd", value: joined("Wytwórz — ognisko (6_patyków)") },
      {
        name: "Bazowo, bez wprawy i umiejętności",
        value: joined(
          "pali się 60_min · grzeje 0,5_°C na minutę na swoim kafelku · zapalenie zużywa 2_patyki · wytwarzanie 20_min",
        ),
      },
    ],
    closingSentence: false,
  });
});

// Catches a pair built from a line of the screen Wiedza that is dropped, split twice, or added where the screen
// writes none. The lines are those the screen Wiedza writes for each item, and no item is left out; the only
// change is the no-break space that joins a number to its noun.
test("for each item the pairs are the lines the screen Wiedza writes, split at the first colon, none lost and none added", () => {
  // decision: D-487 "The line of where a thing comes from names the actions, items and creatures the data give"
  // decision: D-503 "The details hold the icon and the name of the item, how many of it the chest holds, its description, where it comes from and its base values as the screen Wiedza gives them for that item (D-416)"
  for (const id of Object.keys(ITEMS)) {
    const lines = [...itemOrigins(id), itemBaseValues(id)].filter(
      (line) => line !== null,
    );
    assert.deepEqual(
      itemFacts(id).facts.map(({ name, value }) =>
        `${name}: ${value}`.replaceAll("\u00a0", " "),
      ),
      lines.map((line) => line.replaceAll("\u00a0", " ")),
      `the facts of ${id}`,
    );
  }
});

// Catches a creature whose card names the open maps wrongly, or whose loot leaves out its counts.
// decision: D-416 "The card holds the icon, the name and the description from the game's data and the facts its data hold, computed from those data"
test("a creature shows the open maps it attacks on as Skąd and its loot as Łup, with the closing sentence", () => {
  const solved = ["forestEdge", "forest", "forestDeep", "forestPack"];
  assert.deepEqual(creatureFacts("wolf", solved), {
    facts: [
      {
        name: "Skąd",
        value:
          "Las — wataha, Zbocze, Las — jar, Las — wataha II, Las — wykrot, w podróży: Las, Pustkowie, Martwa strefa",
      },
      {
        name: "Łup",
        value: joined("1_skóra wilka, 1_kieł wilka, 1_tusza wilka"),
      },
    ],
    closingSentence: true,
  });
});

// Catches a creature with no loot that shows a Łup line, or a closing sentence over numbers it does not have.
// decision: D-416 "The card holds the icon, the name and the description from the game's data and the facts its data hold, computed from those data"
test("a creature with no loot shows no Łup and no closing sentence", () => {
  assert.deepEqual(
    creatureFacts("fox", ["forestEdge", "forest", "forestDeep", "forestPack"]),
    {
      facts: [
        {
          name: "Skąd",
          value: "Las — głębiej, Las — głębiej II, w podróży: Las",
        },
      ],
      closingSentence: false,
    },
  );
  assert.deepEqual(creatureFacts("fox", []), {
    facts: [],
    closingSentence: false,
  });
});

// Catches a creature whose Skąd names a map that is not open, when no map is open.
// decision: D-416 "The card holds the icon, the name and the description from the game's data and the facts its data hold, computed from those data"
test("a creature shows no Skąd when no open map attacks it", () => {
  assert.deepEqual(creatureFacts("wolf", []), {
    facts: [
      {
        name: "Łup",
        value: joined("1_skóra wilka, 1_kieł wilka, 1_tusza wilka"),
      },
    ],
    closingSentence: true,
  });
});

// Catches the closing sentence written in another wording than D-416 gives.
// decision: D-416 "The card holds the icon, the name and the description from the game's data and the facts its data hold, computed from those data"
test("the closing sentence is the one of the card's numbers", () => {
  assert.equal(
    BASE_NUMBERS_SENTENCE,
    "Liczby bazowe, bez wprawy i umiejętności.",
  );
});

// Catches any fact that joins a number to its unit or noun with an ordinary space, which a narrow column could
// break apart.
// decision: D-416 "The card holds the icon, the name and the description from the game's data and the facts its data hold, computed from those data"
test("no fact of any action or creature breaks a number from its unit with an ordinary space", () => {
  const values = [
    ...Object.keys(ACTIONS).flatMap((kind) => actionFacts(kind).facts),
    ...Object.keys(CREATURES).flatMap((id) => creatureFacts(id, []).facts),
  ].map((fact) => fact.value);
  for (const value of values) assert.doesNotMatch(value, /\d /u, value);
});

// Catches a creature card that leaves out the lands of a journey it attacks in, names them before the
// journeys are open, or joins them to the maps without a comma.
test("with the journeys open, Skąd names after the maps the lands of a journey the creature attacks in", () => {
  // decision: D-1513 "On the screen Wiedza „Skąd” of a creature names after the maps (D-416) the lands of a journey in which it attacks, once the journeys are open."
  const from = (id, solved) =>
    creatureFacts(id, solved).facts.find(({ name }) => name === "Skąd")?.value;
  const open = ["forestEdge", "forest", "forestDeep", "forestPack"];
  assert.equal(
    from("wolf", open),
    "Las — wataha, Zbocze, Las — jar, Las — wataha II, Las — wykrot, w podróży: Las, Pustkowie, Martwa strefa",
  );
  assert.equal(
    from("fox", open),
    "Las — głębiej, Las — głębiej II, w podróży: Las",
  );
  // No open map has the bear here, and the journeys are open.
  assert.equal(from("bear", ["forestDeep"]), "w podróży: Las, Pustkowie");
  assert.equal(from("bear", ["forestEdge", "forest"]), undefined);
});
