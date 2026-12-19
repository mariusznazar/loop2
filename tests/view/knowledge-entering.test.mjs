// The entering of the screen Wiedza (D-531, D-04, D-207): the entry reads the counts the game state
// holds before the entering, passes the entering to the function of the simulation through the store
// of the game state, and gives the screen the counts read before it. These tests run the entry on
// jsdom through tests/view/page-document.mjs (D-264, D-268) with the real store and a stand-in client
// that counts the saves. What the entry hands the screen is read from what the screen draws of it: the
// plaques „nowe” stand on the things beyond the counts read before the entering, and on no other (D-531).
// The look of the plaques is the browser check's (D-88).
import { assert, inAct, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { newGame } from "../../dist/browser/sim/game.js";
import { createKnowledgeEntry } from "../../dist/browser/view/knowledge-entry.js";
import { createStateStore } from "../../dist/browser/view/state-store.js";

/** The names of the things drawn with the plaque „nowe” on the screen the element holds. */
const newNames = (element) =>
  [...element.querySelectorAll(".thing-tile")]
    .filter((node) => node.querySelector(".plaque-new") !== null)
    .map((node) => node.querySelector(".thing-name").textContent);

/** Gives the page's continuations their turns. */
async function turns() {
  for (let round = 0; round < 8; round += 1) await Promise.resolve();
}

const NO_LISTS = {
  trees: [],
  actions: [],
  conditions: [],
  items: [],
  creatures: [],
};
const NO_COUNTS = {
  trees: 0,
  actions: 0,
  conditions: 0,
  items: 0,
  creatures: 0,
};

/** A new game whose Understanding holds the lists the case gives, and whose counts are the case's. */
function gameWith(understanding, knowledgeSeen) {
  return {
    ...newGame(),
    understanding: { ...NO_LISTS, ...understanding },
    knowledgeSeen: { ...NO_COUNTS, ...knowledgeSeen },
  };
}

/**
 * Runs `body` with a store built on `state`, the entry of Wiedza made on that store, and the saves
 * the store sends kept in `sent`, each answered at once.
 */
async function onEntry(state, body) {
  await withPage(async () => {
    const sent = [];
    const store = createStateStore({
      state,
      revision: 0,
      client: {
        saveGame(submission) {
          sent.push(submission);
          return Promise.resolve({ kind: "saved", revision: sent.length });
        },
      },
      onConflict: () => undefined,
      onOutdated: () => undefined,
      onSignedOut: () => undefined,
      onTaken: () => undefined,
      onReading: () => undefined,
    });
    try {
      await body({ store, sent, entry: createKnowledgeEntry({ store }) });
    } finally {
      store.dispose();
    }
  });
}

// decision: D-531 "At each entering of the screen Wiedza the browser view passes that entering to a function of the simulation, which sets each count to the number of things of its kind and leaves the game state as it was where no kind has grown since, so that such an entering sends no save (D-207)"
// Catches an entering that leaves a count at its old value, so the next visit counts a thing as new again.
test("an entering sets each count to the length of its list and saves the change once", async () => {
  await onEntry(
    gameWith({ conditions: ["always"], items: ["berry"] }, {}),
    async ({ store, sent, entry }) => {
      const instance = await inAct(() => entry.build());
      await turns();
      assert.deepEqual(store.get().knowledgeSeen, {
        trees: 0,
        actions: 0,
        conditions: 1,
        items: 1,
        creatures: 0,
      });
      assert.equal(sent.length, 1);
      await inAct(() => instance.dispose());
    },
  );
});

// decision: D-531 "At each entering of the screen Wiedza the browser view passes that entering to a function of the simulation, which sets each count to the number of things of its kind and leaves the game state as it was where no kind has grown since, so that such an entering sends no save (D-207)"
// Catches an entering that returns a copy of the state where no list grew, which the store would save
// and which would redraw the screen for nothing.
test("an entering that finds no list grown leaves the game state as it was and sends no save", async () => {
  await onEntry(
    gameWith({ items: ["berry"] }, { items: 1 }),
    async ({ store, sent, entry }) => {
      const before = store.get();
      const instance = await inAct(() => entry.build());
      await turns();
      assert.equal(store.get(), before, "the very state given comes back");
      assert.equal(sent.length, 0);
      await inAct(() => instance.dispose());
    },
  );
});

// decision: D-04 "At each entering of the screen Wiedza, an act of the player, the browser view passes the entering to a function of the simulation, which sets the counts that tell what is new, and through the visit draws the plaques „nowe” and the dots of the tabs from the counts held before it, kept in the state of the screen's own component (D-407)"
// Catches a screen given the counts after the entering, which would show nothing as new at all.
test("the screen is given the counts the game held before the entering, not those the entering sets", async () => {
  await onEntry(
    gameWith({ items: ["berry"] }, {}),
    async ({ store, entry }) => {
      const instance = await inAct(() => entry.build());
      await turns();
      assert.equal(
        store.get().knowledgeSeen.items,
        1,
        "precondition: the entering set the count",
      );
      assert.deepEqual(newNames(instance.element), [ITEMS.berry.name]);
      await inAct(() => instance.dispose());
    },
  );
});

// decision: D-531 "At each entering of the screen Wiedza the browser view passes that entering to a function of the simulation, which sets each count to the number of things of its kind and leaves the game state as it was where no kind has grown since, so that such an entering sends no save (D-207)"
// Catches a drawing that enters again: a redraw of the screen must set no count and send no save.
test("a drawing again sets nothing and sends no save", async () => {
  await onEntry(
    gameWith({ items: ["berry"] }, {}),
    async ({ store, sent, entry }) => {
      const instance = await inAct(() => entry.build());
      await turns();
      const after = store.get();
      assert.equal(sent.length, 1, "precondition: the entering saved once");
      await inAct(() => instance.drawResult());
      await inAct(() => instance.drawReading());
      await turns();
      assert.equal(store.get(), after);
      assert.equal(sent.length, 1);
      assert.deepEqual(newNames(instance.element), [ITEMS.berry.name]);
      await inAct(() => instance.dispose());
    },
  );
});

// decision: D-531 "At each entering of the screen Wiedza the browser view passes that entering to a function of the simulation, which sets each count to the number of things of its kind and leaves the game state as it was where no kind has grown since, so that such an entering sends no save (D-207)"
// Catches an entering that sets the counts from what the screen showed instead of from the Understanding,
// so a thing gained during a visit would wait for a later visit than the next one.
test("a thing gained during a visit stands beyond the counts at the next entering", async () => {
  await onEntry(
    gameWith({ items: ["berry"] }, {}),
    async ({ store, sent, entry }) => {
      const first = await inAct(() => entry.build());
      await turns();
      await inAct(() => first.dispose());
      store.act((take) =>
        take({
          state: {
            ...store.get(),
            understanding: {
              ...store.get().understanding,
              items: ["berry", "stick"],
            },
          },
          events: [],
        }),
      );
      await turns();
      assert.equal(sent.length, 2, "precondition: the gain saved once");
      const second = await inAct(() => entry.build());
      await turns();
      // The berry was seen at the first entering; only the stick is beyond the count it left.
      assert.deepEqual(newNames(second.element), [ITEMS.stick.name]);
      assert.equal(store.get().knowledgeSeen.items, 2);
      assert.equal(sent.length, 3);
      await inAct(() => second.dispose());
    },
  );
});
