// The data of an order (D-136, D-187): a map's solving condition may ask for pieces made on it, a map
// may list items that do not go into a map run on it, and a rung takes both from the map that opens
// it, changing counts alone (D-464). The cases of composing a rung lay an order and a list on made-up
// maps and on the map of Las; the cases of the data read the order maps the game holds. Every number
// is written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { composeRung, MAPS } from "../../dist/browser/sim/data/maps.js";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import { SKILLS } from "../../dist/browser/sim/data/skills.js";
import * as game from "../../dist/browser/sim/game.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { keptPieceByPiece } from "../../dist/browser/sim/piece-keeping.js";
import { solvingRequirements } from "../../dist/browser/sim/solving.js";
import { withLaidMap } from "./laid-map.mjs";
import { programFromRules } from "./program-fixture.mjs";
import { newKnowingGame } from "./understanding-fixture.mjs";

const HATCHETS = { items: [{ item: "stoneHatchet", count: 3 }] };
const CLOTHES = {
  items: [
    { item: "fiberCap", count: 1 },
    { item: "fiberTunic", count: 1 },
    { item: "fiberLeggings", count: 1 },
  ],
  kit: { name: "komplet", many: "ubrań z włókna" },
};

/** A made-up opener: Las asking for `madeHere` after its streak, with a list of its own. */
function orderOf(madeHere) {
  return {
    ...MAPS.forest,
    solving: { streak: 480, madeHere },
    keepsOut: ["rope", "stoneHatchet"],
  };
}

/** A rung's row that gives the given solving condition and nothing else of its own. */
function rowOf(solving) {
  return {
    opensAfter: "forest",
    solving,
    solvingText: "",
    goalText: "",
    completionText: "",
  };
}

const composed = (madeHere, counts) =>
  composeRung(
    orderOf(madeHere),
    rowOf({ madeHere: { items: counts } }),
    "Las II",
  );

test("a rung of an order map changes the counts it gives and keeps the opener's other counts, the order of its items, its kit and its list", () => {
  // decision: D-464 "A rung has the same resources in the same order, the same attackers and the same kinds of solving condition as the map that opens it, which its row matches by identifier and by kind and changes in their numbers alone"
  const rung = composed(CLOTHES, [
    { item: "fiberLeggings", count: 3 },
    { item: "fiberCap", count: 2 },
  ]);
  assert.deepEqual(rung.solving, {
    streak: 480,
    madeHere: {
      items: [
        { item: "fiberCap", count: 2 },
        { item: "fiberTunic", count: 1 },
        { item: "fiberLeggings", count: 3 },
      ],
      kit: { name: "komplet", many: "ubrań z włókna" },
    },
  });
  assert.deepEqual(rung.keepsOut, ["rope", "stoneHatchet"]);
});

test("a rung of an order of one item gives its count, and one that says nothing of the order keeps the opener's", () => {
  assert.deepEqual(
    composed(HATCHETS, [{ item: "stoneHatchet", count: 4 }]).solving.madeHere,
    { items: [{ item: "stoneHatchet", count: 4 }] },
  );
  assert.deepEqual(
    composeRung(orderOf(HATCHETS), rowOf({ streak: 540 }), "Las II").solving,
    { streak: 540, madeHere: { items: [{ item: "stoneHatchet", count: 3 }] } },
  );
});

// Catches a rung's row that changes what an order asks for, not only how many.
test("a rung's row that asks for an item its opener does not, names one twice or adds an order is refused, naming the rung", () => {
  // decision: D-464 "A rung has the same resources in the same order, the same attackers and the same kinds of solving condition as the map that opens it, which its row matches by identifier and by kind and changes in their numbers alone"
  assert.throws(
    () => composed(HATCHETS, [{ item: "stoneKnife", count: 3 }]),
    /Las II .*stoneKnife/,
  );
  assert.throws(
    () =>
      composed(HATCHETS, [
        { item: "stoneHatchet", count: 3 },
        { item: "stoneHatchet", count: 4 },
      ]),
    /Las II .*stoneHatchet twice/,
  );
  assert.throws(
    () => composeRung(MAPS.forest, rowOf({ madeHere: HATCHETS }), "Las II"),
    /Las II .*madeHere, which its opener lacks/,
  );
});

/** What is wrong in the made pieces a map asks and in its list, by the words of each fault; none for a map with neither. */
function faultsOf(map) {
  const faults = [];
  const repeated = (ids) => new Set(ids).size !== ids.length;
  const order = map.solving.madeHere;
  if (order !== undefined) {
    const ids = order.items.map(({ item }) => item);
    if (ids.length === 0) faults.push("an order of no item");
    if (repeated(ids)) faults.push("an item asked twice");
    for (const { item, count } of order.items) {
      if (ITEMS[item]?.keeping !== "piece-by-piece" && item !== "rope")
        faults.push("an item that cannot be ordered");
      if (!Number.isInteger(count) || count < 1) faults.push("a wrong count");
    }
    if (ids.length >= 2 !== (order.kit !== undefined))
      faults.push("a kit that does not fit the number of items");
    if (order.kit !== undefined && !(order.kit.name && order.kit.many))
      faults.push("a kit without its words");
  }
  const list = map.keepsOut;
  if (list !== undefined) {
    if (list.length === 0) faults.push("a list of no item");
    if (repeated(list)) faults.push("an item listed twice");
    if (list.some((item) => !Object.hasOwn(ITEMS, item)))
      faults.push("a listed item the game lacks");
  }
  return faults;
}

/** What in an order map's pieces and list a rung does not hold as its opener does, counts apart. */
function rungFaultsOf(rung, opener) {
  const faults = [];
  const asked = (map) => map.solving.madeHere?.items.map(({ item }) => item);
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  if (!same(asked(rung), asked(opener))) faults.push("other items");
  if (!same(rung.solving.madeHere?.kit, opener.solving.madeHere?.kit))
    faults.push("another kit");
  if (!same(rung.keepsOut, opener.keepsOut)) faults.push("another list");
  return faults;
}

// A rung's composed name ends with the numeral of its place in its line (D-465).
const isRungName = (name) => / [IVX]{2,}$| [VX]$/.test(name);

test("every map of the game's data has well-formed made pieces and list where it has them, and each rung holds its opener's but for the counts", () => {
  // decision: D-187 "A map's data can also list items that do not go from the chest into a map run on it, each map with a list of its own or none, and the list keeps out no piece the gear holds"
  let rungs = 0;
  for (const [id, map] of Object.entries(MAPS)) {
    assert.deepEqual(faultsOf(map), [], id);
    if (!isRungName(map.name)) continue;
    rungs += 1;
    assert.deepEqual(rungFaultsOf(map, MAPS[map.opensAfter]), [], id);
  }
  assert.ok(rungs >= 21, "precondition: the rungs of the data were read");
});

test("the check of well-formedness finds each fault of a laid order map and list, and none in well-formed ones", () => {
  assert.deepEqual(faultsOf(orderOf(HATCHETS)), []);
  assert.deepEqual(faultsOf(orderOf(CLOTHES)), []);
  assert.deepEqual(
    faultsOf(orderOf({ items: [{ item: "rope", count: 2 }] })),
    [],
  );
  const laid = (madeHere, keepsOut = ["rope"]) =>
    faultsOf({ ...orderOf(madeHere), keepsOut });
  const one = (item, count) => ({ items: [{ item, count }] });
  assert.deepEqual(laid({ items: [] }), ["an order of no item"]);
  assert.deepEqual(laid(one("bandage", 1)), ["an item that cannot be ordered"]);
  assert.deepEqual(laid(one("rope", 0)), ["a wrong count"]);
  assert.deepEqual(laid(one("rope", 1.5)), ["a wrong count"]);
  assert.deepEqual(
    laid({
      items: [
        { item: "rope", count: 1 },
        { item: "rope", count: 1 },
      ],
      kit: CLOTHES.kit,
    }),
    ["an item asked twice"],
  );
  assert.deepEqual(laid({ items: CLOTHES.items }), [
    "a kit that does not fit the number of items",
  ]);
  assert.deepEqual(laid({ ...one("rope", 1), kit: CLOTHES.kit }), [
    "a kit that does not fit the number of items",
  ]);
  assert.deepEqual(laid({ ...CLOTHES, kit: { name: "komplet", many: "" } }), [
    "a kit without its words",
  ]);
  assert.deepEqual(laid(HATCHETS, []), ["a list of no item"]);
  assert.deepEqual(laid(HATCHETS, ["rope", "rope"]), ["an item listed twice"]);
  assert.deepEqual(laid(HATCHETS, ["wood"]), ["a listed item the game lacks"]);
  const opener = orderOf(CLOTHES);
  const rung = composed(CLOTHES, [{ item: "fiberCap", count: 2 }]);
  assert.deepEqual(rungFaultsOf(rung, opener), []);
  assert.deepEqual(rungFaultsOf(orderOf(HATCHETS), opener), [
    "other items",
    "another kit",
  ]);
  assert.deepEqual(rungFaultsOf({ ...rung, keepsOut: ["rope"] }, opener), [
    "another list",
  ]);
});

// The craftsman's order maps and their rungs, and Zbocze — hala, where the mage makes lanterns. Their
// lists keep out the whole material of what they ask for; a map of another kind of work may leave a part of it out on purpose, so the maps are named
// one by one.
const ORDER_MAP_IDS = [
  "forestGlade",
  "forestGlade2",
  "forestSaplings",
  "slopeScree",
  "slopeScree2",
  "slopePass",
  "slopePass2",
  "forestWolfTrail",
  "forestWolfTrail2",
  "slopeAlp",
];

/** Every item the recipes of `item` take, the half-made ones and those they take in turn. */
function materialOf(item) {
  return (ITEMS[item].recipe?.uses ?? []).flatMap((use) => [
    use.item,
    ...materialOf(use.item),
  ]);
}

test("each order map keeps out every material its ordered things are made of, down to the raw ones", () => {
  for (const id of ORDER_MAP_IDS) {
    const map = MAPS[id];
    const material = map.solving.madeHere.items.flatMap(({ item }) =>
      materialOf(item),
    );
    assert.ok(material.length > 0, `precondition: ${id} orders a made thing`);
    assert.deepEqual(
      material.filter((item) => !map.keepsOut.includes(item)),
      [],
      id,
    );
  }
});

/** The order maps of the data, each with its identifier, the named ones checked to be among them. */
function orderMaps() {
  const found = Object.entries(MAPS).filter(
    ([, map]) => map.solving.madeHere !== undefined,
  );
  const ids = found.map(([id]) => id);
  assert.deepEqual(
    ORDER_MAP_IDS.filter((id) => !ids.includes(id)),
    [],
    "precondition: the data hold each named order map",
  );
  return found;
}

// A map the mage measures may order a thing the mage makes, as Zbocze — hala orders lanterns (D-136, D-1016).
test("no thing a map measured with the craftsman orders is one a skill of the mage makes", () => {
  // decision: D-479 "The making and the use of an item grow the character skill of its kind — food „Jedzenie”, healing „Opatrywanie małych ran”, fuel „Wytwarzanie ogniska” and the use of a weapon „Walka bronią jednoręczną” — and the making of weapons, of tools and of clothing grows three character skills, one for each of these kinds, which stand among the predispositions of the craftsman and not of the mage."
  const madeByTheMage = ARCHETYPES.elementalMage.predispositions.flatMap(
    (skill) =>
      SKILLS[skill].grownBy
        .filter(({ action }) => action === "craft")
        .map(({ item }) => item),
  );
  const measured = orderMaps().filter(
    ([, map]) => map.measuredBy === "craftsman",
  );
  assert.ok(measured.length > 0, "precondition: the craftsman has order maps");
  for (const [id, map] of measured)
    for (const { item } of map.solving.madeHere.items)
      assert.ok(!madeByTheMage.includes(item), `${id} orders ${item}`);
});

/** A mage sent to the order map `id` with as many ready pieces of each item as the map asks. */
function mageWithReadyPieces(id) {
  const { items } = MAPS[id].solving.madeHere;
  const chestPieces = items
    .filter(({ item }) => keptPieceByPiece(item))
    .flatMap(({ item, count }) =>
      Array.from({ length: count }, () => pieceOfKind(item)),
    );
  const created = game.createCharacter(
    newKnowingGame(),
    "Ala",
    "elementalMage",
  ).state;
  const program = {
    ...programFromRules(),
    tripPlan: { take: items.map((entry) => ({ ...entry })), bring: [] },
  };
  const state = {
    ...created,
    solvedMaps: [MAPS[id].opensAfter],
    programs: created.programs.map((entry, index) =>
      index === 0 ? { ...entry, program } : entry,
    ),
    team: {
      ...created.team,
      chest: {
        pieces: Object.fromEntries(
          items.map(({ item, count }) => [item, count]),
        ),
      },
      chestPieces,
    },
  };
  return game.send(state, { mapId: id, characterId: 1 }, 1_760_000_000_000)
    .state;
}

/** `state` a minute later, its streak already what its map asks. */
const withStreakKept = (id, state) =>
  game.advanceMinutes(
    { ...state, run: { ...state.run, streak: MAPS[id].solving.streak } },
    1,
  ).state;

/** `state` with the pieces in the backpack counting as made on the map. */
function asIfMadeHere(id, state) {
  const { run } = state;
  return {
    ...state,
    run: {
      ...run,
      madeHereCounts: Object.fromEntries(
        MAPS[id].solving.madeHere.items
          .filter(({ item }) => !keptPieceByPiece(item))
          .map(({ item, count }) => [item, count]),
      ),
      character: {
        ...run.character,
        backpackPieces: run.character.backpackPieces.map((piece) => ({
          ...piece,
          madeHere: true,
        })),
      },
    },
  };
}

test("a mage that brings as many ready pieces as an order asks counts none of them and does not solve the map", () => {
  // decision: D-136 "Work that a condition asks for counts only where the character did it on that map in that map run, so that a thing brought ready into the map run counts nothing toward it."
  for (const [id, map] of orderMaps()) {
    // Without the map's list, which may keep the ordered thing itself in the chest.
    withLaidMap(id, { keepsOut: [] }, () => {
      const sent = mageWithReadyPieces(id);
      for (const { item, count } of map.solving.madeHere.items)
        assert.equal(
          sent.run.character.backpack[item],
          count,
          `precondition: ${id} got the ready ${item} from the chest`,
        );
      const after = withStreakKept(id, sent);
      assert.equal(solvingRequirements(after.run, map).at(-1).count, 0, id);
      assert.ok(!after.solvedMaps.includes(id), id);
      assert.ok(
        withStreakKept(id, asIfMadeHere(id, sent)).solvedMaps.includes(id),
        `control: ${id} is solved once the same pieces count`,
      );
    });
  }
});

test("a laid map stands for the time of a synchronous callback, whose result comes back, and the old one returns, after a throw too", () => {
  const old = MAPS.forest;
  const result = withLaidMap("forest", { keepsOut: ["rope"] }, () => {
    assert.deepEqual(MAPS.forest, { ...old, keepsOut: ["rope"] });
    return 7;
  });
  assert.equal(result, 7);
  assert.equal(MAPS.forest, old);
  assert.throws(
    () =>
      withLaidMap("forest", { keepsOut: ["rope"] }, () => {
        throw new Error("the callback failed");
      }),
    /the callback failed/,
  );
  assert.equal(MAPS.forest, old);
});

test("a laid map stands until an asynchronous callback settles, and the old one returns, after a rejection too", async () => {
  const old = MAPS.forest;
  const later = () => new Promise((resolve) => setImmediate(resolve));
  const result = await withLaidMap(
    "forest",
    { keepsOut: ["rope"] },
    async () => {
      await later();
      assert.deepEqual(MAPS.forest.keepsOut, ["rope"]);
      return 7;
    },
  );
  assert.equal(result, 7);
  assert.equal(MAPS.forest, old);
  await assert.rejects(
    withLaidMap("forest", { keepsOut: ["rope"] }, async () => {
      await later();
      throw new Error("the callback failed");
    }),
    /the callback failed/,
  );
  assert.equal(MAPS.forest, old);
});

test("laying a map the data lack is refused", () => {
  assert.throws(() => withLaidMap("nowhere", {}, () => {}), /nowhere/);
  assert.equal(Object.hasOwn(MAPS, "nowhere"), false);
});
