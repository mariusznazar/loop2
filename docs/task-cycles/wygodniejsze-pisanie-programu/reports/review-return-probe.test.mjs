import { assert, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { buttonNamed, pressed, wiredPanel, editingOf } from "./wired-program-panel.mjs";
import { copyGroup, copyRule } from "../../dist/browser/view/program-editor.js";
import { setProgram } from "../../dist/browser/sim/game.js";
const ALWAYS = { kind: "always" }, EXPLORE = { kind: "explore" };
const STONE = { kind: "hereBelow", resource: "stone", value: 3 };
const g = (condition, rules) => [{ id: 1, name: "A", condition, rules }];
const cell = (root, field, name) => [...root.querySelectorAll(`.rule-panel-pick[aria-label="${field}"] .pick-cell`)].find((c) => c.textContent === name);
test("a second rule just added gets suggestions of its own", async () => {
  await withPage(async (page) => {
    const game = await wiredPanel(page, "programs", g(ALWAYS, [{ id: 1, condition: ALWAYS, action: EXPLORE }]));
    const p = (n) => pressed(buttonNamed(game.root, n), n);
    const rules = () => game.program().groups[0].rules;
    await p("+ reguła"); await p("Plecak"); await pressed(cell(game.root, "Warunek", "Zapas"), "Zapas");
    await pressed(cell(game.root, "Cel warunku", "Jagoda"), "Jagoda");
    await pressed(game.root.querySelector(".rule-panel-action-row > .button"), "row");
    await pressed(cell(game.root, "Czynność", "Zbierz"), "Zbierz");
    await p("Gotowe");
    await p("+ reguła");
    await pressed(game.root.querySelector(".rule-panel-action-row > .button"), "row");
    await p("Zbieranie"); await pressed(cell(game.root, "Czynność", "Zbierz"), "Zbierz");
    assert.deepEqual(rules()[2].action, { kind: "gather", resource: "stick" });
    await p("Gotowe"); await p("+ reguła"); await p("Plecak");
    await pressed(cell(game.root, "Warunek", "Zapas"), "Zapas");
    assert.deepEqual(rules()[3].action, { kind: "gather", resource: "stick" });
  });
});
for (const [name, c] of [["own condition", STONE], ["bracket", { connective: "any", parts: [STONE, ALWAYS] }]])
  test(`a group whose ${name} names a resource Las lacks is edited and copied`, async () => {
    await withPage(async (page) => {
      const game = await wiredPanel(page, "run", g(c, [{ id: 1, condition: ALWAYS, action: EXPLORE }]));
      const next = copyGroup(game.program(), 1);
      const s = setProgram(game.state, next).state;
      assert.deepEqual(s.run.copy.program.groups.map((x) => x.condition), [c, c]);
    });
  });
