// The signs at the rules of the copy of a map run (D-308, D-310) on
// jsdom through tests/view/page-document.mjs: which rows stand as winning or running, the bar of
// each row and header, the reason, and where the signs and the marks ✓ and ✗ beside the conditions of
// the editing (D-300) do not stand. The look itself, the colours and
// the order of the backgrounds under the pointer, is checked in the browser (D-88); one case here
// reads the order of the rules of the game's stylesheets (D-421), which that look rests on. Every
// comparison is of plain data (D-268).
import { assert, inAct, withPage } from "./page-document.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { test } from "node:test";
import {
  createCharacter,
  end,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { startLoop } from "../../dist/browser/sim/loop.js";
import { copyProgram } from "../../dist/browser/sim/programs.js";
import { createProgramPanel } from "../../dist/browser/view/program-panel.js";
import { functionOf, rule as numbered } from "../sim/function-fixture.mjs";
import {
  completedByAll,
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

const EXPLORE = rule(7, ALWAYS, act("explore"));
const WANDER = rule(8, ALWAYS, act("wander"));
const EAT = rule(9, ALWAYS, { kind: "eat", item: "berry" });
const NEVER_RULE = rule(10, NEVER, act("explore"));
/** „Zawsze i Tu leży mniej niż 0 szt. · Patyk → Eksploruj”: in a map run its first part holds and its second does not. */
const JOINED_RULE = rule(
  11,
  { connective: "all", parts: [ALWAYS, NEVER] },
  act("explore"),
);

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

const rowOf = (root, id) => root.querySelector(`[data-rule="${id}"]`);
const headerOf = (root, id) =>
  root.querySelector(`[data-group="${id}"] .rule-list-header`);
const classes = (element) => [...element.classList].sort();
const reasonOf = (row) =>
  row.querySelector(".rule-reason")?.textContent ?? null;
const signed = (root) => [
  ...root.querySelectorAll(
    ".rule-list-row.winning, .rule-list-row.running, [class*='bar-'], .rule-reason",
  ),
];

/** Picks the program whose list value is `value` on the list „Program:”, as the player picks it. */
async function pickProgram(root, value) {
  const list = root.querySelector('select[aria-label="Program:"]');
  const { Event } = list.ownerDocument.defaultView;
  const { set } = Object.getOwnPropertyDescriptor(
    Object.getPrototypeOf(list),
    "value",
  );
  await inAct(() => {
    set.call(list, value);
    list.dispatchEvent(new Event("change", { bubbles: true }));
  });
  assert.equal(list.value, value, "precondition: the program is picked");
}

/**
 * The editing of rule `id`, opened by a click on its row: the marks beside its conditions, each as
 * its sign and its name for a reader of the screen, and every element of it whose text is ✓ or ✗
 * alone, so that a mark drawn with no name counts too.
 */
async function marksOfEditing(root, id) {
  await inAct(() => rowOf(root, id).click());
  const editing = root.querySelector(".rule-panel");
  assert.ok(editing, "precondition: the editing of the rule stands");
  return {
    named: [...editing.querySelectorAll("[aria-label$='teraz']")].map(
      (mark) => [mark.textContent, mark.getAttribute("aria-label")],
    ),
    signs: [...editing.querySelectorAll("*")]
      .filter((each) => /^[✓✗]$/.test(each.textContent))
      .map((each) => each.textContent),
  };
}

// Catches the winning row not standing out, the bar of a row below the winner going missing, the
// reason missing beside an amber bar and a reason standing beside the other bars.
test("the copy stands with the winner, a bar at each row and header, and the reason of the rule that cannot start", async () => {
  // decision: D-308 "During a manual map run and on its screen after its end, until „Restart” or „Zakończ”, the rule of the copy that wins now stands on the background `rule-winning`"
  // decision: D-308 "A rule whose condition holds and whose action cannot be carried out names the reason, such as „tu nie leży mech”, and a bar at each program rule and rule group of the copy, below the winning rule too"
  // decision: D-310 "The reason names the thing refused as the game writes it, in lower case and without a dot before the name"
  await withPage(async (page) => {
    const game = await wired(
      page,
      sentWith(
        group(1, ALWAYS, [EAT, EXPLORE, WANDER]),
        group(2, NEVER, [NEVER_RULE]),
      ),
    );
    const { root } = game;
    assert.deepEqual(classes(rowOf(root, 9)), ["bar-blocked", "rule-list-row"]);
    assert.equal(reasonOf(rowOf(root, 9)), "brakuje 1 × jagoda");
    assert.deepEqual(classes(rowOf(root, 7)), [
      "bar-go",
      "rule-list-row",
      "winning",
    ]);
    assert.deepEqual(
      classes(rowOf(root, 8)),
      ["bar-go", "rule-list-row"],
      "a rule below the winner that could start has the green bar and no background",
    );
    assert.deepEqual(classes(rowOf(root, 10)), ["bar-unmet", "rule-list-row"]);
    assert.equal(reasonOf(rowOf(root, 10)), null);
    assert.deepEqual(classes(headerOf(root, 1)), [
      "bar-go",
      "rule-list-header",
    ]);
    assert.deepEqual(classes(headerOf(root, 2)), [
      "bar-unmet",
      "rule-list-header",
    ]);
  });
});

// Catches the running row never drawn, drawn while its rule is also the winner, and a fix of the
// copy not showing at once.
test("the rule whose action goes on stands as running while another rule wins, and an edit of the copy shows at once", async () => {
  // decision: D-308 "During a manual map run and on its screen after its end, until „Restart” or „Zakończ”, the rule of the copy that wins now stands on the background `rule-winning`"
  await withPage(async (page) => {
    const game = await wired(page, sentWith(group(1, ALWAYS, [EXPLORE])));
    assert.ok(rowOf(game.root, 7).classList.contains("winning"));
    assert.equal(game.root.querySelector(".running"), null);

    const edited = program(group(1, ALWAYS, [WANDER, EXPLORE]));
    await game.change(setProgram(game.state, edited));
    assert.deepEqual(classes(rowOf(game.root, 8)), [
      "bar-go",
      "rule-list-row",
      "winning",
    ]);
    assert.deepEqual(classes(rowOf(game.root, 7)), [
      "bar-go",
      "rule-list-row",
      "running",
    ]);
  });
});

// Catches the bar of a row going with its background once its editing has stood in place of the list
// and closed, and a row left marked open when the list is back.
test("a row whose editing has closed keeps its bar and its classes of state, none of them „open”", async () => {
  // decision: D-308 "During a manual map run and on its screen after its end, until „Restart” or „Zakończ”, the rule of the copy that wins now stands on the background `rule-winning`"
  await withPage(async (page) => {
    const game = await wired(
      page,
      sentWith(group(1, ALWAYS, [EAT, EXPLORE, WANDER])),
    );
    await inAct(() => rowOf(game.root, 7).click());
    assert.equal(rowOf(game.root, 7), null, "the editing stands, no row does");
    const done = [...game.root.querySelectorAll("button")].find(
      (button) => button.textContent === "Gotowe",
    );
    await inAct(() => done.click());
    assert.deepEqual(classes(rowOf(game.root, 7)), [
      "bar-go",
      "rule-list-row",
      "winning",
    ]);
    assert.deepEqual(classes(rowOf(game.root, 9)), [
      "bar-blocked",
      "rule-list-row",
    ]);
  });
});

// Catches signs standing beside a saved program opened during a map run (D-174) and on Programy.
test("a saved program picked during a map run and the screen Programy show no signs", async () => {
  // decision: D-308 "During a manual map run and on its screen after its end, until „Restart” or „Zakończ”, the rule of the copy that wins now stands on the background `rule-winning`"
  // decision: D-308 "A rule whose condition holds and whose action cannot be carried out names the reason, such as „tu nie leży mech”, and a bar at each program rule and rule group of the copy, below the winning rule too"
  await withPage(async (page) => {
    // Program 2, with the same rules, is a saved program the list offers beside the one played.
    const run = copyProgram(
      sentWith(group(1, ALWAYS, [EAT, EXPLORE])),
      1,
    ).state;
    const game = await wired(page, run);
    assert.ok(signed(game.root).length > 0, "precondition: the copy has signs");
    await pickProgram(game.root, "2");
    assert.ok(rowOf(game.root, 7), "precondition: a saved program is shown");
    assert.deepEqual(signed(game.root), []);
  });
  await withPage(async (page) => {
    const game = await wired(
      page,
      sentWith(group(1, ALWAYS, [EAT, EXPLORE])),
      "programs",
    );
    assert.ok(rowOf(game.root, 7), "precondition: Programy shows the rules");
    assert.deepEqual(signed(game.root), []);
  });
});

// Catches the panel giving the editing of a saved program the marks of the copy: a saved program
// picked on the list during a map run (D-174), or Programy showing a program while a map run
// stands, drawn with ✓ or ✗ beside its conditions.
test("the editing of a saved program picked during a map run and the editing on Programy show no ✓ or ✗ beside a condition", async () => {
  // decision: D-300 "In the editing of a rule or rule group of the copy, during a manual map run and on its screen after its end, until „Restart” or „Zakończ”, as the bars of D-308 stand, ✓ in `positive` stands beside each condition of the closed list that holds now and ✗ in `text-label` beside each that does not, as the function of the simulation that picks the rule gives it; beside a saved program, on Programy and in an earning loop no such mark stands."
  const groups = [group(1, ALWAYS, [JOINED_RULE, EXPLORE])];
  await withPage(async (page) => {
    // Program 2, with the same rules, is a saved program the list offers beside the one played.
    const game = await wired(page, copyProgram(sentWith(...groups), 1).state);
    assert.deepEqual(
      (await marksOfEditing(game.root, 11)).named,
      [
        ["✓", "spełniony teraz"],
        ["✗", "niespełniony teraz"],
      ],
      "precondition: the editing of the copy has its marks",
    );
    const done = [...game.root.querySelectorAll("button")].find(
      (button) => button.textContent === "Gotowe",
    );
    await inAct(() => done.click());
    await pickProgram(game.root, "2");
    assert.deepEqual(await marksOfEditing(game.root, 11), {
      named: [],
      signs: [],
    });
  });
  await withPage(async (page) => {
    const game = await wired(page, sentWith(...groups), "programs");
    assert.notEqual(game.state.run, null, "precondition: a map run stands");
    assert.deepEqual(await marksOfEditing(game.root, 11), {
      named: [],
      signs: [],
    });
  });
});

// Catches marks taken from the map run of an earning loop, which no player watches rule by rule:
// the program of the loop edited on Programy with ✓ or ✗ beside its conditions.
test("while a character runs an earning loop and no manual map run stands, the editing of its program on Programy shows no ✓ or ✗", async () => {
  // decision: D-300 "In the editing of a rule or rule group of the copy, during a manual map run and on its screen after its end, until „Restart” or „Zakończ”, as the bars of D-308 stand, ✓ in `positive` stands beside each condition of the closed list that holds now and ✗ in `text-label` beside each that does not, as the function of the simulation that picks the rule gives it; beside a saved program, on Programy and in an earning loop no such mark stands."
  await withPage(async (page) => {
    const created = createCharacter(
      withEdgeSolved(newKnowingGame()),
      "Ala",
    ).state;
    const set = setProgram(
      completedByAll(created),
      program(group(1, ALWAYS, [JOINED_RULE, EXPLORE])),
    ).state;
    const looping = startLoop(
      set,
      { mapId: "forestEdge", characterId: 1 },
      REAL_MS,
    ).state;
    assert.ok(looping.loops[1], "precondition: Ala runs an earning loop");
    assert.equal(looping.run, null, "precondition: no manual map run stands");
    const game = await wired(page, looping, "programs");
    assert.deepEqual(await marksOfEditing(game.root, 11), {
      named: [],
      signs: [],
    });
  });
});

// Catches the signs going at the end of the map run: after a death they stand, counted on the
// stopped minute, until „Zakończ”, after which the saved program shows none.
test("the signs stand on the screen after a death and go with „Zakończ”", async () => {
  // decision: D-308 "During a manual map run and on its screen after its end, until „Restart” or „Zakończ”, the rule of the copy that wins now stands on the background `rule-winning`"
  await withPage(async (page) => {
    const game = await wired(page, sentWith(group(1, ALWAYS, [EAT, EXPLORE])));
    await game.change({
      state: {
        ...game.state,
        run: { ...game.state.run, death: { minute: 3, cause: "cold" } },
      },
      events: [],
    });
    assert.deepEqual(classes(rowOf(game.root, 7)), [
      "bar-go",
      "rule-list-row",
      "winning",
    ]);
    assert.equal(reasonOf(rowOf(game.root, 9)), "brakuje 1 × jagoda");
    await game.change(end(game.state));
    assert.deepEqual(signed(game.root), []);
  });
});

/** `state`, in the minutes of an attack of the wolf, which does not defend and survives a kick. */
function fighting(state) {
  const activeCombat = {
    creatureId: "wolf",
    attackMinute: 181,
    resolveMinute: 186,
  };
  return {
    ...state,
    run: {
      ...state.run,
      minute: 181,
      current: null,
      activeCombat,
      lastCombat: { ...activeCombat, result: null },
    },
  };
}

const DODGE_RULE = rule(21, ALWAYS, act("dodge"));
const KICK_RULE = rule(22, ALWAYS, act("kick"));

// Catches the defence of the minutes of an attack not standing as winning, in its own row or in that
// of the use it is folded in, and „potem” following it.
test("in the minutes of an attack the rule of the character's turn and that of its defence both stand as winning, „potem” at the first", async () => {
  // decision: D-309 "The combat rule that the defence of the character would choose after that turn, on the state the turn leaves, stands on `rule-winning` too (D-1263)."
  await withPage(async (page) => {
    const state = fighting(sentWith(group(1, ALWAYS, [DODGE_RULE, KICK_RULE])));
    const { root } = await wired(page, state);
    for (const id of [21, 22])
      assert.ok(rowOf(root, id).classList.contains("winning"), `rule ${id}`);
    const plaques = (id) =>
      [...rowOf(root, id).querySelectorAll(".rule-plaque")].map(
        (plaque) => plaque.textContent,
      );
    assert.deepEqual(plaques(21), []);
    assert.deepEqual(plaques(22), ["potem"]);
  });
  await withPage(async (page) => {
    const state = fighting(sentWith(group(1, ALWAYS, [KICK_RULE])));
    const answers = functionOf(1, "Odpowiedź", [
      numbered(1, ALWAYS, act("dodge")),
    ]);
    const copy = {
      ...state.run.copy,
      program: program(
        group(1, ALWAYS, [rule(23, ALWAYS, { use: 1 }), KICK_RULE]),
      ),
      functions: [answers],
    };
    const { root } = await wired(page, {
      ...state,
      run: { ...state.run, copy },
    });
    for (const id of [22, 23])
      assert.ok(rowOf(root, id).classList.contains("winning"), `rule ${id}`);
  });
});

// Catches a reorder of the rules of the game's stylesheets that lets the pointer cover the state of
// a row (D-308): of rules of equal weight the later wins, so the pointer must come first, then the
// states; and a rule that gives a row or a header a background or a colour of its own as an open one,
// where the editing takes the place of the list and no row of the list is open. The stylesheets are
// read in the order the page links them, as the cascade reads them (D-421).
test("the stylesheet puts the background under the pointer before the states, and holds no rule of an open row or header", () => {
  // decision: D-308 "During a manual map run and on its screen after its end, until „Restart” or „Zakończ”, the rule of the copy that wins now stands on the background `rule-winning`"
  const sheet = gameStylesheetText();
  const place = (selector) => {
    const found = sheet.search(
      new RegExp(`^${selector.replace(/[.]/g, "\\.")}[,\\s{]`, "m"),
    );
    assert.ok(found >= 0, `${selector} stands in the stylesheet`);
    return found;
  };
  assert.ok(place(".rule-list-row:hover") < place(".rule-list-row.winning"));
  assert.ok(place(".rule-list-row:hover") < place(".rule-list-row.running"));
  assert.doesNotMatch(sheet, /\.rule-list-(row|header)\.open\b/);
});
