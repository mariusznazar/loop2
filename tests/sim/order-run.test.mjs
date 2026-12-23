// An order (a map whose condition asks for pieces made on it) as a map run reads it and solves it:
// D-136 and D-133 in foundations/decisions.md. No map of the data holds an order, so each case lays
// one on Las, and every number is written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import * as game from "../../dist/browser/sim/game.js";
import { advanceLoopRun, startLoop } from "../../dist/browser/sim/loop.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import * as programs from "../../dist/browser/sim/programs.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { solvingRequirements } from "../../dist/browser/sim/solving.js";
import { withLaidMap } from "./laid-map.mjs";
import { programFromRules } from "./program-fixture.mjs";
import {
  completedByAll,
  newKnowingGame,
  withEdgeSolved,
} from "./understanding-fixture.mjs";

const T0 = 1_760_000_000_000;
const ALWAYS = { kind: "always" };
const IDLE = programFromRules();
const HEALTHY = { temperature: 37, satiety: 100, health: 100 };

const hatchets = (count) => ({
  items: [{ item: "stoneHatchet", count }],
});
const CORDS = { items: [{ item: "rope", count: 3 }] };
const KIT = {
  items: ["fiberCap", "fiberTunic", "fiberLeggings"].map((item) => ({
    item,
    count: 1,
  })),
  kit: { name: "komplet", many: "ubrań z włókna" },
};

/** Runs `run` while Las asks `solving`. */
const onOrder = (solving, run) => () => withLaidMap("forest", { solving }, run);

const made = (kind) => ({ ...pieceOfKind(kind), madeHere: true });

/** The requirement of the order, the last one the map asks. */
const orderOf = (run) => solvingRequirements(run, MAPS.forest).at(-1);

/**
 * A map run of Las at minute 0, healthy, whose backpack holds the counted `items` and the pieces of
 * `backpackPieces`, whose gear holds `gearPieces` in the slots named, and whose counts are `counts`.
 */
function runWith({
  items = {},
  backpackPieces = [],
  gearPieces = {},
  counts = {},
  fields = {},
} = {}) {
  const { run } = newMapRun(MAPS.forest, 3, IDLE, {
    mapId: "forest",
    characterId: 1,
  });
  const backpack = Object.fromEntries(
    Object.keys(run.character.backpack).map((id) => [id, 0]),
  );
  for (const piece of backpackPieces) backpack[piece.kind] += 1;
  const gear = { ...run.character.gear };
  for (const [slot, piece] of Object.entries(gearPieces))
    gear[slot] = piece.kind;
  return {
    ...run,
    body: { ...HEALTHY },
    madeHereCounts: counts,
    ...fields,
    character: {
      ...run.character,
      backpack: { ...backpack, ...items },
      backpackPieces,
      gear,
      gearPieces: { ...run.character.gearPieces, ...gearPieces },
    },
  };
}

/** The run after its next minute, which ends `action`, with no `action` a waiting minute. */
function stepped(run, action) {
  const carrying = action
    ? {
        ...run,
        current: {
          activity: { kind: "rule", ruleId: 1, action },
          startMinute: run.minute - 4,
          endMinute: run.minute + 1,
          stepTo: null,
        },
      }
    : run;
  return stepMinute(carrying, MAPS.forest, IDLE).run;
}

/**
 * A knowing game with one character of `archetype`, program 1 holding `rules` and a trip plan that
 * takes `take`, and the chest holding `take`'s pieces.
 */
function gameWith(archetype, rules, take = {}, chestPieces = []) {
  let state = game.createCharacter(newKnowingGame(), "Ala", archetype).state;
  const program = {
    ...programFromRules(...rules),
    tripPlan: {
      take: Object.entries(take).map(([item, count]) => ({ item, count })),
      bring: [],
    },
  };
  state = withEdgeSolved(state);
  return {
    ...state,
    programs: state.programs.map((entry, index) =>
      index === 0 ? { ...entry, program } : entry,
    ),
    team: { ...state.team, chest: { pieces: take }, chestPieces },
  };
}

const send = (state) =>
  game.send(state, { mapId: "forest", characterId: 1 }, T0).state;

const MAKE_HATCHET = {
  condition: ALWAYS,
  action: { kind: "craft", item: "stoneHatchet" },
};
/** The materials of `count` hatchets: a stone, a stick and a cord each. */
const materials = (count) => ({ stone: count, stick: count, rope: count });

test(
  "a mage with 3 hatchets from the chest stays at 0 and does not solve the order, a craftsman that makes 3 does",
  onOrder({ madeHere: hatchets(3) }, () => {
    // decision: D-136 "Work that a condition asks for counts only where the character did it on that map in that map run, so that a thing brought ready into the map run counts nothing toward it."
    const brought = [1, 2, 3].map(() => pieceOfKind("stoneHatchet"));
    let mage = send(
      gameWith("elementalMage", [MAKE_HATCHET], { stoneHatchet: 3 }, brought),
    );
    assert.equal(
      mage.run.character.backpack.stoneHatchet,
      3,
      "precondition: the hatchets came from the chest",
    );
    mage = game.advanceMinutes(mage, 60).state;
    assert.deepEqual(
      [orderOf(mage.run).count, orderOf(mage.run).met, mage.run.completion],
      [0, false, null],
    );

    let craftsman = send(gameWith("craftsman", [MAKE_HATCHET], materials(3)));
    craftsman = game.advanceMinutes(craftsman, 60).state;
    assert.ok(craftsman.run.completion, "the craftsman solves the order");
    assert.deepEqual(orderOf(craftsman.run), {
      kind: "madeHere",
      parts: [{ item: "stoneHatchet", count: 3, required: 3 }],
      kit: undefined,
      count: 3,
      required: 3,
      met: true,
    });
  }),
);

test(
  "the requirement of the order stands last and its parts in the order of the data, one item with its real count also above the number asked",
  onOrder(
    {
      streak: 480,
      defeatedAttacks: 2,
      madeHere: hatchets(4),
    },
    () => {
      const five = [1, 2, 3, 4, 5].map(() => made("stoneHatchet"));
      const run = runWith({ backpackPieces: five });
      assert.deepEqual(
        solvingRequirements(run, MAPS.forest).map(({ kind }) => kind),
        ["streak", "defeatedAttacks", "madeHere"],
      );
      assert.equal(orderOf(run).count, 5);
      assert.equal(orderOf(run).required, 4);
      assert.equal(orderOf(run).met, true);
    },
  ),
);

test(
  "a made hatchet broken or thrown away leaves the order unsolved until another is made",
  onOrder({ streak: 100, madeHere: hatchets(3) }, () => {
    const spent = {
      ...made("stoneHatchet"),
      numbers: { shortening: 4, uses: 1 },
    };
    const two = [made("stoneHatchet"), made("stoneHatchet")];
    const whole = () =>
      runWith({
        backpackPieces: two,
        gearPieces: { pocket1: spent },
        items: materials(1),
        fields: { streak: 10 },
      });
    assert.equal(orderOf(whole()).met, true, "precondition: all three made");

    const thrown = stepped(whole(), { kind: "drop", item: "stoneHatchet" });
    const at = whole().character.at;
    const broken = stepped(
      {
        ...whole(),
        tiles: whole().tiles.map((tile) =>
          tile.at.q === at.q && tile.at.r === at.r
            ? { ...tile, revealed: true, stock: { stick: 5 } }
            : tile,
        ),
      },
      { kind: "gather", resource: "stick" },
    );
    for (const [name, run] of Object.entries({ thrown, broken })) {
      assert.equal(orderOf(run).count, 2, name);
      assert.equal(orderOf(run).met, false, name);
      const later = stepped({ ...run, streak: 99 });
      assert.equal(later.streak, 100, name);
      assert.equal(later.completion, null, name);
      const again = stepped(later, { kind: "craft", item: "stoneHatchet" });
      assert.equal(orderOf(again).count, 3, name);
      assert.ok(again.completion, name);
    }
  }),
);

test(
  "a change of the program and a switch set the count to 0, „Mam co najmniej” still counting the hatchets in the backpack",
  onOrder({ madeHere: hatchets(3) }, () => {
    // decision: D-136 "Of the pieces of an item made there it counts those the character still has at the completion, in the backpack or in the gear, so that a piece used up, broken or thrown away counts no more; and every change or switch of the program that sets the streak to zero sets the count of these pieces to zero too, the pieces made before it staying with the character and counting nothing."
    const holds = {
      condition: { kind: "itemAtLeast", item: "stoneHatchet", value: 2 },
      action: { kind: "wander" },
    };
    let state = send(gameWith("craftsman", [MAKE_HATCHET], materials(2)));
    state = game.advanceMinutes(state, 40).state;
    assert.equal(orderOf(state.run).count, 2, "precondition: two made");
    state = programs.createProgram(state).state;
    state = programs.editProgram(state, 2, programFromRules(holds)).state;
    const after = {
      change: game.setProgram(state, programFromRules(holds)).state,
      switch: programs.switchProgram(state, 2).state,
    };
    for (const [name, changed] of Object.entries(after)) {
      assert.equal(orderOf(changed.run).count, 0, name);
      assert.equal(changed.run.character.backpack.stoneHatchet, 2, name);
      const next = game.advanceMinutes(changed, 2).state;
      assert.equal(next.run.current.activity.action?.kind, "wander", name);
    }
  }),
);

test(
  "of cords partly brought and partly made, the made ones count, and go after the brought ones",
  onOrder({ madeHere: CORDS }, () => {
    let run = runWith({ items: { rope: 3 }, counts: { rope: 2 } });
    assert.deepEqual([orderOf(run).count, orderOf(run).required], [2, 3]);
    run = stepped(run, { kind: "drop", item: "rope" });
    assert.equal(orderOf(run).count, 2);
    run = stepped(run, { kind: "drop", item: "rope" });
    assert.equal(orderOf(run).count, 1);
    run = stepped(run);
    assert.equal(run.completion, null);

    let state = send(gameWith("craftsman", [], { rope: 3 }));
    state = { ...state, run: { ...state.run, madeHereCounts: { rope: 2 } } };
    state = game.setProgram(state, programFromRules(MAKE_HATCHET)).state;
    assert.equal(orderOf(state.run).count, 0, "after a change of the program");
    assert.equal(state.run.character.backpack.rope, 3);
  }),
);

test(
  "a kit of three pieces of clothing partly worn counts each part up to its number and solves when every part is met",
  onOrder({ madeHere: KIT }, () => {
    const run = runWith({
      gearPieces: {
        head: made("fiberCap"),
        torso: pieceOfKind("fiberTunic"),
      },
      backpackPieces: [made("fiberCap"), made("fiberCap")],
      items: { fiber: 20, rope: 5 },
    });
    assert.deepEqual(orderOf(run), {
      kind: "madeHere",
      parts: [
        { item: "fiberCap", count: 3, required: 1 },
        { item: "fiberTunic", count: 0, required: 1 },
        { item: "fiberLeggings", count: 0, required: 1 },
      ],
      kit: KIT.kit,
      count: 1,
      required: 3,
      met: false,
    });
    const two = stepped(run, { kind: "craft", item: "fiberLeggings" });
    assert.deepEqual([orderOf(two).count, two.completion], [2, null]);
    const three = stepped(two, { kind: "craft", item: "fiberTunic" });
    assert.equal(orderOf(three).count, 3);
    assert.equal(orderOf(three).met, true);
    assert.ok(three.completion);

    let state = send(gameWith("craftsman", []));
    const { character } = state.run;
    state = {
      ...state,
      run: {
        ...state.run,
        character: {
          ...character,
          gear: { ...character.gear, head: "fiberCap" },
          gearPieces: { ...character.gearPieces, head: made("fiberCap") },
        },
      },
    };
    assert.equal(orderOf(state.run).count, 1, "precondition: the cap counts");
    state = game.setProgram(state, programFromRules(MAKE_HATCHET)).state;
    assert.equal(orderOf(state.run).count, 0, "after a change of the program");
  }),
);

test(
  "an order with a streak and attacks is solved only in a minute that meets them all together",
  onOrder({ streak: 10, defeatedAttacks: 1, madeHere: hatchets(1) }, () => {
    const at = (streak, defeatedAttacks, pieces) =>
      stepped(
        runWith({
          backpackPieces: pieces,
          fields: { streak, defeatedAttacks },
        }),
      );
    const one = [made("stoneHatchet")];
    assert.ok(at(9, 1, one).completion, "all met");
    assert.equal(at(8, 1, one).completion, null, "streak short");
    assert.equal(at(9, 0, one).completion, null, "attack missing");
    assert.equal(at(9, 1, []).completion, null, "no hatchet made");
  }),
);

test(
  "cold and hunger end the streak and not the count, and a wound ends neither",
  onOrder({ streak: 100000, madeHere: hatchets(3) }, () => {
    const start = () =>
      runWith({
        backpackPieces: [made("stoneHatchet"), made("stoneHatchet")],
        fields: { streak: 20 },
      });
    for (const [name, body] of Object.entries({
      cold: { temperature: 34, satiety: 50, health: 80 },
      hunger: { temperature: 37, satiety: 0, health: 80 },
    })) {
      const after = stepped({ ...start(), body });
      assert.ok(after.body.health < 80, `precondition: ${name} hurt`);
      assert.equal(after.streak, 0, name);
      assert.equal(orderOf(after).count, 2, name);
    }
    const minute = start();
    const combat = {
      creatureId: "wolf",
      attackMinute: minute.minute,
      resolveMinute: minute.minute + 1,
    };
    const wounded = stepped({
      ...minute,
      current: null,
      activeCombat: combat,
      lastCombat: { ...combat, result: null },
    });
    assert.ok(wounded.body.health < 100, "precondition: the wolf wounded");
    assert.equal(wounded.streak, 21);
    assert.equal(orderOf(wounded).count, 2);
  }),
);

test(
  "a map run that ended in a completion or a death keeps the count of its last minute",
  onOrder({ madeHere: hatchets(2) }, () => {
    let state = send(gameWith("craftsman", [MAKE_HATCHET], materials(2)));
    state = game.advanceMinutes(state, 40).state;
    assert.ok(state.run.completion, "precondition: completed");
    assert.equal(orderOf(state.run).count, 2);
    const died = {
      ...state.run,
      completion: null,
      death: { minute: 3, cause: "cold" },
    };
    assert.equal(orderOf(died).count, 2);
  }),
);

test(
  "a manual map run and a run of a loop saved in the middle of an order load with the same count",
  onOrder({ madeHere: hatchets(3) }, () => {
    const loaded = (state) => {
      const result = loadSavedGame(savedGame(game.withSaveTime(state, T0)));
      assert.ok(result.ok, "the save loads");
      return result.state;
    };
    const base = gameWith("craftsman", [MAKE_HATCHET], materials(1));
    const manual = game.advanceMinutes(send(base), 20).state;
    assert.equal(orderOf(manual.run).count, 1, "precondition: one made");
    assert.deepEqual(orderOf(loaded(manual).run), orderOf(manual.run));

    const ready = completedByAll({
      ...base,
      solvedMaps: ["forestEdge", "forest"],
    });
    const started = startLoop(
      ready,
      { mapId: "forest", characterId: 1 },
      T0,
    ).state;
    const looping = advanceLoopRun(started, 1, 20).state;
    assert.equal(orderOf(looping.loops[1].run).count, 1, "precondition: loop");
    assert.deepEqual(
      orderOf(loaded(looping).loops[1].run),
      orderOf(looping.loops[1].run),
    );
  }),
);
