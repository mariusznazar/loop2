// The list „Funkcje” of Programy and the function opened on the right (D-1144, D-1146, D-1148, D-165,
// D-166, D-169, D-281) on jsdom through tests/view/page-document.mjs: the entry of Programy stands over
// the acts the game gives, with a port that keeps the screen shown, so an address, a rename and a
// deletion go the way they go in the game. A saved game cannot hold a function, so no test starts the
// page from one. The look, the phone layout and the back button are the browser walk's.
import { assert, inAct, press, typeInto, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { send } from "../../dist/browser/sim/game.js";
import { createProgramPanelActs } from "../../dist/browser/view/program-panel-acts.js";
import { createFolding } from "../../dist/browser/view/program-panel.js";
import { createProgramsEntry } from "../../dist/browser/view/programs-entry.js";
import {
  markedMenuItem,
  readScreenAddress,
  resolveScreen,
  screenAddress,
} from "../../dist/browser/view/screen-address.js";
import {
  ALWAYS,
  EXPLORE,
  WANDER,
  below,
  functionOf,
  gameWith,
  listed,
  listedFunction,
  programOf,
  rule,
  saved,
} from "../sim/function-fixture.mjs";

const use = { use: 5 };
const PACK = functionOf(5, "Zdobądź", [
  rule(1, ALWAYS, EXPLORE),
  rule(2, below("healthBelow", 30), WANDER),
]);
const CAMP = functionOf(7, "Przy ogniu", [], "camp");

/** A program numbered `id` whose first `uses` rules use the function 5. */
const using = (id, name, uses = 1) =>
  saved(
    id,
    name,
    programOf(
      Array.from({ length: uses }, (_, at) => rule(at + 1, ALWAYS, use)),
    ),
  );

const fn = (functionId) => ({ kind: "function", functionId });

/** The entry of Programy on `screen` over `start`, with a port that keeps the screen shown. */
async function mounted({ root }, start, screen) {
  const held = { state: start, screen, shows: [] };
  const store = {
    get: () => held.state,
    act: (body) =>
      body((result) => {
        held.state = result.state;
        held.instance.drawResult(result.events);
      }),
    halted: () => false,
    hints: { report() {} },
  };
  const entry = createProgramsEntry({
    store,
    acts: createProgramPanelActs(store, {
      on: () => false,
      set() {},
      subscribe: () => () => {},
    }),
    folding: createFolding(),
  });
  const port = {
    current: () => held.screen,
    show(next, how) {
      held.screen = next;
      held.shows.push([screenAddress(next), how]);
      held.instance.placed(next);
    },
    focusShown() {},
    focusIfLost() {},
  };
  await inAct(() => {
    held.instance = entry.build(port, screen);
    root.append(held.instance.element);
    held.instance.drawResult([]);
    held.instance.placed(screen);
  });
  [held.list, held.panel] = held.instance.element.children;
  held.open = (next) => inAct(() => port.show(next, "go"));
  return held;
}

const texts = (scope, selector) =>
  [...scope.querySelectorAll(selector)].map((each) => each.textContent);
const buttons = (scope) => texts(scope, "button");
const button = (scope, text) =>
  [...scope.querySelectorAll("button")].find(
    (each) => each.textContent === text,
  );
const title = (held) => held.panel.querySelector(".program-title").textContent;
const numbers = (held) => texts(held.panel, ".rule-number");
/** The links of the list „Funkcje” as `[text, href, aria-current]`. */
const links = (held) =>
  [...held.list.querySelectorAll(".function-list a")].map((each) => [
    each.textContent,
    each.getAttribute("href"),
    each.getAttribute("aria-current"),
  ]);
const key = (target, name) => {
  const { KeyboardEvent } = target.ownerDocument.defaultView;
  return inAct(() =>
    target.dispatchEvent(
      new KeyboardEvent("keydown", {
        key: name,
        bubbles: true,
        cancelable: true,
      }),
    ),
  );
};

test("the address of a function is read, written and marked as Programy", () => {
  // decision: D-281 "The address `#/programy/funkcja/{n}` names the screen Programy with the function of the number {n} (D-165) open, and with no such function it opens `#/programy`."
  assert.deepEqual(readScreenAddress("#/programy/funkcja/5"), fn(5));
  assert.equal(screenAddress(fn(5)), "#/programy/funkcja/5");
  assert.equal(markedMenuItem(fn(5)), "programs");
  for (const hash of [
    "#/programy/funkcja/",
    "#/programy/funkcja/0",
    "#/programy/funkcja/05",
    "#/programy/funkcja/x",
    "#/programy/funkcja/5/x",
    "#/programy/funkcja/" + "9".repeat(30),
  ])
    assert.equal(readScreenAddress(hash), null, hash);
  const state = gameWith([using(1, "A")], [PACK]);
  assert.deepEqual(resolveScreen(fn(5), state, false), fn(5));
  assert.deepEqual(resolveScreen(fn(9), state, false), { kind: "programs" });
  assert.deepEqual(resolveScreen(fn(5), gameWith([using(1, "A")]), false), {
    kind: "programs",
  });
});

test("the list „Funkcje” stands under the programs once the player has a function", async () => {
  // decision: D-166 "Under the list of programs stands the list „Funkcje” (D-1148), and a function picked there stands on the right in place of the program editor."
  await withPage(async (page) => {
    const held = await mounted(page, gameWith([using(1, "A")]), {
      kind: "programs",
    });
    assert.equal(held.list.querySelector(".function-list"), null);
  });
  await withPage(async (page) => {
    // decision: D-1146 "A function of the kind „obóz” holds only what a camp program holds (D-992), and stands on the list of functions with the mark „obóz”."
    const held = await mounted(page, gameWith([using(1, "A")], [PACK, CAMP]), {
      kind: "programs",
    });
    assert.deepEqual(links(held), [
      ["Zdobądź", "#/programy/funkcja/5", null],
      ["Przy ogniu obóz", "#/programy/funkcja/7", null],
    ]);
    const list = held.list.querySelector(".function-list");
    assert.equal(list.querySelector("h2").textContent, "Funkcje");
    assert.equal(
      list.previousElementSibling.className,
      "program-actions",
      "under the programs",
    );
  });
});

test("a picked function stands on the right in place of the program editor", async () => {
  // decision: D-1148 "Programy holds under the list of programs the list „Funkcje” of the player's functions, a function picked there opening on the right as a program does, with the list of the programs that use it, and there the player renames and deletes it."
  await withPage(async (page) => {
    const start = gameWith([using(1, "A")], [PACK, CAMP]);
    const held = await mounted(page, start, { kind: "programs" });
    await held.open(fn(5));
    assert.equal(title(held), "Zdobądź");
    assert.deepEqual(numbers(held), ["1", "2"]);
    assert.equal(
      held.panel.querySelector(".rule-function-users").textContent,
      "Używa jej: A (reguła 1.1). Zmiana działa w tym programie.",
    );
    assert.deepEqual(links(held)[0], [
      "Zdobądź",
      "#/programy/funkcja/5",
      "page",
    ]);
    assert.equal(
      held.list.querySelector('[aria-current="page"]').textContent,
      "Zdobądź",
    );
    assert.equal(held.panel.querySelector(".trip-plan"), null);
    // decision: D-1148 "A function may be left empty, and a program then passes it over, and no button makes a new function or copies one"
    for (const text of ["Nowa funkcja", "Kopiuj", "+ grupa"])
      assert.equal(button(held.panel, text), undefined, text);

    await held.open({ kind: "program", programId: 1 });
    assert.equal(title(held), "A");
    assert.equal(links(held)[0][2], null);
    assert.notEqual(held.panel.querySelector(".trip-plan"), null);
  });
  await withPage(async (page) => {
    const held = await mounted(page, gameWith([using(1, "A")], [CAMP]), fn(7));
    assert.equal(title(held), "Przy ogniu");
    assert.equal(held.panel.querySelector(".rule-function-users"), null);
    assert.equal(
      held.panel.querySelector(".program-title + *").textContent,
      "obóz",
    );
  });
});

test("the rules of the function are edited there, and it may be left empty", async () =>
  withPage(async (page) => {
    // decision: D-1148 "The player adds, removes, reorders and corrects its rules there, and the change acts in every program that uses it"
    const held = await mounted(page, gameWith([using(1, "A")], [PACK]), fn(5));
    await press(held.panel.querySelector('[data-rule="-2"]'));
    assert.equal(
      held.panel.querySelector(".rule-panel-crumb").textContent,
      "Funkcja „Zdobądź” › Reguła 2",
    );
    // decision: D-1148 "The editing of a rule of a function opened on its own holds „← Funkcja” in the place of „← Program” (D-288)."
    assert.ok(buttons(held.panel).includes("← Funkcja"));
    assert.ok(!buttons(held.panel).includes("← Program"));
    await press(button(held.panel, "Usuń regułę"));
    assert.deepEqual(
      listedFunction(held.state, 5).rules.map((each) => each.id),
      [1],
    );
    await press(held.panel.querySelector('[data-rule="-1"]'));
    await press(button(held.panel, "Usuń regułę"));
    assert.deepEqual(listedFunction(held.state, 5).rules, []);
    await press(button(held.panel, "+ reguła"));
    assert.equal(listedFunction(held.state, 5).rules.length, 1);
    assert.deepEqual(listed(held.state, 1).program.groups[0].rules, [
      rule(1, ALWAYS, use),
    ]);
  }));

test("the name of a function changes under the rules of the names of programs", async () =>
  withPage(async (page) => {
    // decision: D-169 "The game takes for a function no name another function bears, by the same rules as among programs."
    const held = await mounted(
      page,
      gameWith([using(1, "A")], [PACK, CAMP]),
      fn(5),
    );
    await press(button(held.panel, "Zmień nazwę"));
    const field = held.panel.querySelector(".program-name input");
    assert.equal(field.value, "Zdobądź");
    assert.equal(page.document.activeElement, field);
    for (const [text, message] of [
      ["przy OGNIU", "Funkcja o tej nazwie już istnieje."],
      ["  ", "Wpisz nazwę funkcji."],
    ]) {
      await typeInto(field, text);
      assert.ok(held.panel.textContent.includes(message), message);
      await key(field, "Enter");
      assert.equal(listedFunction(held.state, 5).name, "Zdobądź");
    }
    await typeInto(field, " Łów ");
    await press(button(held.panel, "Zapisz"));
    assert.equal(listedFunction(held.state, 5).name, "Łów");
    assert.equal(title(held), "Łów");
    assert.equal(links(held)[0][0], "Łów");
    assert.equal(held.panel.querySelector(".program-name"), null);
    assert.equal(
      page.document.activeElement,
      button(held.panel, "Zmień nazwę"),
    );
    // A program may bear the name a function has.
    await press(button(held.panel, "Zmień nazwę"));
    await typeInto(held.panel.querySelector(".program-name input"), "A");
    await press(button(held.panel, "Zapisz"));
    assert.equal(listedFunction(held.state, 5).name, "A");
  }));

test("„Usuń” stands off at a function something uses, and says what", async () => {
  // decision: D-1144 "A function that a program of the player's list or the copy of a map run going on uses is not deleted: „Usuń” stands off, and beside it stands „Nie usuniesz: używają jej 2 programy.” with the number of the programs."
  // decision: D-1144 "A map run that ended holds the function until „Zakończ”, since „Restart” starts a map run with the same copy, and where it alone uses the function, the sentence reads „Nie usuniesz: używa jej zakończone przejście. Zrób „Zakończ”.”."
  const many = (count) =>
    Array.from({ length: count }, (_, at) => using(at + 1, `P${at + 1}`));
  const run = send(
    gameWith([using(1, "A")], [PACK]),
    { mapId: "forest", characterId: 1 },
    1760000000000,
  ).state;
  const ended = {
    ...run,
    programs: [saved(1, "A", programOf([]))],
    run: { ...run.run, death: { minute: 1 } },
  };
  const cases = [
    [gameWith(many(1), [PACK]), "Nie usuniesz: używa jej 1 program."],
    [gameWith(many(2), [PACK]), "Nie usuniesz: używają jej 2 programy."],
    [gameWith(many(5), [PACK]), "Nie usuniesz: używa jej 5 programów."],
    [ended, "Nie usuniesz: używa jej zakończone przejście. Zrób „Zakończ”."],
  ];
  for (const [start, sentence] of cases)
    await withPage(async (page) => {
      const held = await mounted(page, start, fn(5));
      assert.equal(button(held.panel, "Usuń").disabled, true, sentence);
      assert.equal(
        held.panel.querySelector(".function-refusal").textContent,
        sentence,
      );
    });
});

test("„Usuń” deletes a function nothing uses and opens Programy", async () =>
  withPage(async (page) => {
    const held = await mounted(
      page,
      gameWith([saved(1, "A", programOf([]))], [PACK]),
      fn(5),
    );
    assert.equal(held.panel.querySelector(".function-refusal"), null);
    assert.ok(buttons(held.panel).includes("Usuń"));
    await press(button(held.panel, "Usuń"));
    assert.deepEqual(held.state.functions, []);
    assert.deepEqual(held.shows, [["#/programy", "replace"]]);
    assert.equal(title(held), "A");
    assert.equal(held.list.querySelector(".function-list"), null);
  }));

test("after „Usuń” the focus goes to the function beside the deleted one, or else to the program shown", async () =>
  withPage(async (page) => {
    const spare = functionOf(6, "Zapas", []);
    const held = await mounted(
      page,
      gameWith([saved(1, "A", programOf([]))], [PACK, spare]),
      fn(6),
    );
    const focused = () => page.document.activeElement.textContent;
    await press(button(held.panel, "Usuń"));
    assert.equal(focused(), "Zdobądź");
    await held.open(fn(5));
    await press(button(held.panel, "Usuń"));
    assert.equal(focused(), "A");
  }));

test("a camp function is edited with what a camp program holds", async () =>
  withPage(async (page) => {
    // decision: D-1146 "A function of the kind „obóz” holds only what a camp program holds (D-992), and stands on the list of functions with the mark „obóz”."
    const held = await mounted(page, gameWith([using(1, "A")], [CAMP]), fn(7));
    await press(button(held.panel, "+ reguła"));
    await press(held.panel.querySelector(".rule-panel-action-row > .button"));
    const groups = texts(held.panel, '[aria-label="Grupy czynności"] button');
    assert.ok(groups.length > 0, "precondition: the pick of an action is open");
    assert.ok(!groups.includes("Ruch"), "no action of a map");
    const [added] = listedFunction(held.state, 7).rules;
    assert.ok(!["explore", "wander"].includes(added.action.kind));
  }));
