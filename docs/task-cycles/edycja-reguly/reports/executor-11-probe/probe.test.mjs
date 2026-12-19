import { assert, inAct, withPage } from "../../tests/view/page-document.mjs";
import { test } from "node:test";
import { writeFileSync } from "node:fs";
import { createElement } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { createCharacter, send } from "../../dist/browser/sim/game.js";
import { RulePanelView } from "../../dist/browser/view/rule-panel.js";
import { newKnowingGame, withEdgeSolved } from "../../tests/sim/understanding-fixture.mjs";

const ALWAYS = { kind: "always" };
const out = [];
function running() {
  return send(createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state, { mapId: "forest", characterId: 1 }, 1760000000000).state;
}
function prog(action) {
  return { groups: [{ id: 1, name: "P", condition: ALWAYS, rules: [{ id: 1, condition: ALWAYS, action }] }], tripPlan: { take: [], bring: [] }, nextGroupId: 2, nextRuleId: 2 };
}
async function show(label, state, action, field) {
  await withPage(async ({ root }) => {
    const el = root.ownerDocument.createElement("div");
    const r = createRoot(el);
    const draw = (open) => flushSync(() => r.render(createElement(RulePanelView, { state, program: prog(action), open, copy: false, onCommit() {}, onClose() {} })));
    await inAct(() => { draw(null); root.append(el); });
    await inAct(() => draw({ groupId: 1, ruleId: 1, field }));
    const cells = [...el.querySelectorAll(".pick-cell")].map((c) => c.querySelector(".pick-cell-name").textContent + (c.getAttribute("aria-disabled") ? " [GREY:" + (c.querySelector(".pick-cell-reason")?.textContent ?? "") + "]" : "") + (c.getAttribute("aria-pressed") === "true" ? " *" : ""));
    out.push(label + ": " + cells.join(" | "));
  });
}
test("probe", async () => {
  const run = running();
  for (const a of [{kind:"walkTo",resource:"stick"},{kind:"gather",resource:"stick"},{kind:"patrol",resource:"stick"},{kind:"sense",resource:"stick"},{kind:"drop",item:"stick"},{kind:"lightItem",item:"stick"},{kind:"feedCampfire",item:"stick"},{kind:"eat",item:"berry"},{kind:"tend",item:"bandage"},{kind:"equip",item:"stick"},{kind:"strike",item:"stick"},{kind:"repair",item:"club"},{kind:"renew",item:"club"},{kind:"pressure",item:"bandage"},{kind:"craft",item:"rope"}])
    await show("run " + a.kind, run, a, "actionTarget");
  await show("norun walkTo", newKnowingGame(), {kind:"walkTo",resource:"stick"}, "actionTarget");
  await show("norun explore groups", newKnowingGame(), {kind:"explore"}, "action");
  await show("run craft", run, {kind:"craft",item:"rope"}, "action");
  await show("cond", newKnowingGame(), {kind:"explore"}, "condition");
  writeFileSync(".runs/executor-11/probe.out.txt", out.join("\n"), "utf8");
});
