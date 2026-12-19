// The plaques „teraz” and „potem” at the rows of the program of a map run (D-334, D-335), on jsdom
// through tests/view/page-document.mjs: which row carries which plaque, that one row carries both in
// the order of the rows „Teraz” and „Potem”, the place of the plaques at the right of their row, over its
// time and its count, that a
// folded group draws none, and where no plaque stands at all. The look of a plaque, its colour, frame and size, is the stylesheet's, which jsdom
// does not judge (D-88). Every comparison is of plain data (D-268).
import { assert, inAct, withPage } from "./page-document.mjs";
import { test } from "node:test";
import {
  createCharacter,
  end,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { copyProgram } from "../../dist/browser/sim/programs.js";
import { createProgramPanel } from "../../dist/browser/view/program-panel.js";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const SENT = { mapId: "forest", characterId: 1 };
const REAL_MS = 1760000000000;
const ALWAYS = { kind: "always" };
const NEVER = { kind: "hereBelow", resource: "stick", value: 0 };
const act = (kind) => ({ kind });
const rule = (id, condition, action) => ({ id, condition, action });
const group = (id, condition, rules) => ({
  id,
  name: `Group ${id}`,
  condition,
  rules,
});
const program = (...groups) => ({
  tripPlan: { take: [], bring: [] },
  nextGroupId: 100,
  nextRuleId: 1000,
  groups,
});

// Explore takes 20 game minutes and reveals the tile, which turns the rule below it, wander, on: at
// the start the action under way is explore and the rule the pick takes when it ends is wander.
const EXPLORE = rule(7, ALWAYS, act("explore"));
const WANDER = rule(8, ALWAYS, act("wander"));
const EAT = rule(9, ALWAYS, { kind: "eat", item: "berry" });
const BLOCKED = rule(10, NEVER, act("explore"));

/** The panel of the screen of a map run (`mode`), the copy edits being real simulation calls. */
async function wired({ root }, start, mode = "run") {
  const game = {
    state: start,
    apply(result) {
      game.state = result.state;
      game.panel.update(game.state, result.events);
    },
    change: (result) => inAct(() => game.apply(result)),
  };
  const refused = () => {
    throw new Error("the case calls no other control");
  };
  game.panel = createProgramPanel(
    {
      editCopy: (edited) => game.apply(setProgram(game.state, edited)),
      editProgram: refused,
      createProgram: refused,
      renameProgram: refused,
      deleteProgram: refused,
      saveCopy: refused,
      saveCopyAsNew: refused,
      discardCopy: refused,
      switchProgram: refused,
    },
    mode,
  );
  game.root = game.panel.element;
  root.append(game.root);
  await inAct(() => game.panel.update(game.state, []));
  return game;
}

/** A game whose program 1 holds `groups`, the character Ala in the team, sent to the forest. */
function sentWith(...groups) {
  const created = createCharacter(
    withEdgeSolved(newKnowingGame()),
    "Ala",
  ).state;
  const set = setProgram(created, program(...groups)).state;
  return send(set, SENT, REAL_MS).state;
}

/** Every plaque of the list as the number of the row that carries it and its word, in the page's order. */
const plaques = (root) =>
  [...root.querySelectorAll(".rule-plaque")].map((each) => [
    each.closest("[data-rule]")?.getAttribute("data-rule") ?? null,
    each.textContent,
  ]);
const rowOf = (root, id) => root.querySelector(`[data-rule="${id}"]`);
const foldButton = (root, id) =>
  root.querySelector(`[data-group="${id}"] .rule-list-header button`);

// Catches a plaque put on the winning row instead of the row the forecast names, on a row besides the
// two, or a plaque left out (D-334, D-335).
test("the plaque „teraz” stands at the row of the action under way and „potem” at the row the pick takes when it ends, and no other row carries one", async () => {
  // decision: D-334 "In the program of the screen of a map run, while the row „Teraz” names a rule, the row of that rule carries the plaque „teraz”, its word and its frame in `running`, and no other row carries it"
  // decision: D-335 "In the program of the screen of a map run, while the row „Potem” names a rule, the row of that rule carries the plaque „potem”, its word and its frame in `positive`, and no other row carries it"
  await withPage(async (page) => {
    const game = await wired(
      page,
      sentWith(group(1, ALWAYS, [EAT, EXPLORE, WANDER])),
    );
    assert.deepEqual(plaques(game.root), [
      ["7", "teraz"],
      ["8", "potem"],
    ]);
  });
});

// Catches the two plaques spread over two rows when both rows name one rule, or standing in the
// order „potem”, „teraz” where „Teraz” stands over „Potem”.
test("a rule that both rows name carries both plaques, „teraz” before „potem”", async () => {
  // decision: D-334 "In the program of the screen of a map run, while the row „Teraz” names a rule, the row of that rule carries the plaque „teraz”, its word and its frame in `running`, and no other row carries it"
  await withPage(async (page) => {
    const game = await wired(
      page,
      sentWith(group(1, ALWAYS, [EAT, WANDER, EXPLORE])),
    );
    assert.deepEqual(plaques(game.root), [
      ["8", "teraz"],
      ["8", "potem"],
    ]);
    const first = game.root.querySelector(".rule-plaque");
    assert.equal(
      first.nextElementSibling?.textContent,
      "potem",
      "the plaques stand side by side in one line, „teraz” first",
    );
  });
});

// Catches the plaques left in the sentence of their row, after its condition or in the line of its action,
// where a row whose data wraps drops them under the action at the left of the row; the plaques put after
// the time and the count instead of over them; the time and the count left in the line of the action while
// the plaques stand at the right; and a plaque drawn where the row has none. The right of the row is its
// column `.rule-side`, which holds what is not the sentence: the plaques, then the time, then the count; the
// stylesheet sets it (tests/view/rule-plaques-look.test.mjs).
test("the plaques stand at the right of their row, over its time and its count, in a column that is no part of the sentence", async () => {
  await withPage(async (page) => {
    const game = await wired(
      page,
      sentWith(group(1, ALWAYS, [EAT, WANDER, EXPLORE])),
    );
    const row = rowOf(game.root, 8);
    const plaques = row.querySelector(".rule-plaques");
    assert.ok(plaques, "precondition: the row carries its plaques");
    const side = row.querySelector(".rule-side");
    assert.ok(side, "the right of the row stands as its column");
    const sentence = row.querySelector(".rule-sentence");
    assert.ok(
      !sentence.contains(side) && !side.contains(sentence),
      "the column is beside the sentence",
    );
    assert.ok(
      sentence.compareDocumentPosition(side) & 4,
      "the column comes after the sentence",
    );
    assert.deepEqual(
      [".rule-condition", ".rule-action"].map(
        (name) => sentence.querySelector(name) !== null,
      ),
      [true, true],
      "the sentence holds the condition and the action",
    );
    assert.equal(
      sentence.querySelector(".rule-plaque, .rule-time, .rule-count"),
      null,
      "no plaque, time or count in the sentence",
    );
    const parts = [".rule-plaques", ".rule-time", ".rule-count"].map((name) =>
      side.querySelector(name),
    );
    assert.ok(
      parts.every((part) => part !== null),
      "the column holds all three",
    );
    assert.ok(parts[0].compareDocumentPosition(parts[1]) & 4, "plaques first");
    assert.ok(
      parts[1].compareDocumentPosition(parts[2]) & 4,
      "time, then count",
    );

    const bare = rowOf(game.root, 7).querySelector(".rule-side");
    assert.equal(bare.querySelector(".rule-plaque"), null, "precondition");
    assert.ok(bare.querySelector(".rule-time"), "the row without a plaque");
  });
});

// Catches a plaque on the header of a folded group or standing for a rule whose row is not drawn,
// and a plaque that does not return with the row.
test("a folded group draws no plaque, its header none, and the rule's row carries them again once the group is unfolded", async () => {
  // decision: D-334 "While that rule lies in a folded rule group the plaque „teraz” stands nowhere, since the heading of the group is another row, and it stands at the row of the rule once the group is unfolded"
  // decision: D-335 "While that rule lies in a folded rule group the plaque „potem” stands nowhere, since the heading of the group is another row, and it stands at the row of the rule once the group is unfolded"
  await withPage(async (page) => {
    const game = await wired(
      page,
      sentWith(group(1, ALWAYS, [EXPLORE, WANDER])),
    );
    assert.deepEqual(plaques(game.root).length, 2, "precondition");
    await inAct(() => foldButton(game.root, 1).click());
    assert.equal(rowOf(game.root, 7), null, "precondition: the rows are gone");
    assert.deepEqual(plaques(game.root), []);
    assert.equal(
      game.root.querySelector(".rule-list-header .rule-plaque"),
      null,
      "the header of the folded group carries none",
    );
    await inAct(() => foldButton(game.root, 1).click());
    assert.deepEqual(plaques(game.root), [
      ["7", "teraz"],
      ["8", "potem"],
    ]);
  });
});

// Catches the plaques standing beside a saved program picked during a map run (D-174) or on Programy.
test("a saved program picked during a map run and the screen Programy carry no plaque", async () => {
  // decision: D-308 "A rule whose condition holds and whose action cannot be carried out names the reason, such as „tu nie leży mech”, and a bar at each program rule and rule group of the copy, below the winning rule too"
  await withPage(async (page) => {
    const run = copyProgram(
      sentWith(group(1, ALWAYS, [EXPLORE, WANDER])),
      1,
    ).state;
    const game = await wired(page, run);
    assert.equal(plaques(game.root).length, 2, "precondition: the copy has");
    const list = game.root.querySelector('select[aria-label="Program:"]');
    const { Event } = list.ownerDocument.defaultView;
    const { set } = Object.getOwnPropertyDescriptor(
      Object.getPrototypeOf(list),
      "value",
    );
    await inAct(() => {
      set.call(list, "2");
      list.dispatchEvent(new Event("change", { bubbles: true }));
    });
    assert.equal(list.value, "2", "precondition: a saved program is picked");
    assert.ok(rowOf(game.root, 7), "precondition: a saved program is shown");
    assert.deepEqual(plaques(game.root), []);
  });
  await withPage(async (page) => {
    const game = await wired(
      page,
      sentWith(group(1, ALWAYS, [EXPLORE, WANDER])),
      "programs",
    );
    assert.ok(rowOf(game.root, 7), "precondition: Programy shows the rules");
    assert.deepEqual(plaques(game.root), []);
  });
});

// Catches „teraz” left at a row after the map run ended, where the row „Teraz” names no rule but the
// cause or the completion, also while the bar of that rule stands as running on the stopped minute.
test("after a death or a completion no plaque „teraz” stands, though the bar of the rule whose action goes on stands as running, and „potem” names the rule that wins at the stopped minute", async () => {
  // decision: D-334 "In the program of the screen of a map run, while the row „Teraz” names a rule, the row of that rule carries the plaque „teraz”, its word and its frame in `running`, and no other row carries it"
  // decision: D-335 "On the screen after the end of a map run it names the rule that wins at the stopped game minute, as the background `rule-winning` does (D-308)"
  for (const ending of [
    { death: { minute: 3, cause: "cold" } },
    { completion: { minute: 3 } },
  ]) {
    await withPage(async (page) => {
      const game = await wired(
        page,
        sentWith(group(1, ALWAYS, [EXPLORE, WANDER])),
      );
      // The copy now puts wander first: it wins, explore, whose action goes on, stands as running.
      await game.change(
        setProgram(game.state, program(group(1, ALWAYS, [WANDER, EXPLORE]))),
      );
      assert.ok(
        rowOf(game.root, 7).classList.contains("running"),
        "precondition",
      );
      // Wander stands first in the copy, so its row, which „Potem” names, comes before explore's.
      assert.deepEqual(plaques(game.root), [
        ["8", "potem"],
        ["7", "teraz"],
      ]);
      await game.change({
        state: { ...game.state, run: { ...game.state.run, ...ending } },
        events: [],
      });
      assert.ok(
        rowOf(game.root, 7).classList.contains("running"),
        "precondition: the bar of the action that goes on stands",
      );
      assert.deepEqual(
        plaques(game.root),
        [["8", "potem"]],
        `after ${Object.keys(ending)[0]}`,
      );
      await game.change(end(game.state));
      assert.deepEqual(plaques(game.root), [], "after „Zakończ”");
    });
  }
});

// Catches a plaque drawn for a rule of a wait, where no rule is picked and „Teraz” and „Potem” name none.
test("a wait names no rule, so no plaque stands", async () => {
  // decision: D-334 "While the character waits the row reads „Czeka — żadna reguła nie pasuje”, with no rule, no minutes and no bar"
  await withPage(async (page) => {
    const game = await wired(page, sentWith(group(1, ALWAYS, [BLOCKED])));
    assert.ok(rowOf(game.root, 10), "precondition: the rule is drawn");
    assert.deepEqual(plaques(game.root), []);
  });
});

// Catches a plaque that carries no class of its word, which leaves the stylesheet no way to give
// „teraz” and „potem” their own colours, or the two classes given to the wrong words (D-334, D-335).
test("each plaque carries the class of its own word, which the stylesheet colours by", async () => {
  await withPage(async (page) => {
    const game = await wired(
      page,
      sentWith(group(1, ALWAYS, [EAT, EXPLORE, WANDER])),
    );
    const classes = [...game.root.querySelectorAll(".rule-plaque")].map(
      (each) => [
        each.textContent,
        each.classList.contains("rule-plaque-now"),
        each.classList.contains("rule-plaque-next"),
      ],
    );
    assert.deepEqual(classes, [
      ["teraz", true, false],
      ["potem", false, true],
    ]);
  });
});
