// Own-work probe of slice 5: the browser view on a program that holds conditions of several.
import { writeFileSync } from "node:fs";
import { startMemoryLimit } from "../../tests/view/memory-limit.mjs";

startMemoryLimit();
const { inAct, press, withPage } = await import("../../tests/view/page-document.mjs");
const { createElement } = await import("react");
const { flushSync } = await import("react-dom");
const { createRoot } = await import("react-dom/client");
const { createCharacter, send, setProgram, withSaveTime } = await import("../../dist/browser/sim/game.js");
const { loadSavedGame, savedGame } = await import("../../dist/browser/sim/saved-game.js");
const edits = await import("../../dist/browser/view/program-editor.js");
const { RuleListView } = await import("../../dist/browser/view/rule-list.js");
const { RulePanelView } = await import("../../dist/browser/view/rule-panel.js");
const { newKnowingGame, withEdgeSolved } = await import("../../tests/sim/understanding-fixture.mjs");

const out = [];
const log = (name, value) => out.push(`${name}: ${JSON.stringify(value)}`);
const all = (...parts) => ({ connective: "all", parts });
const any = (...parts) => ({ connective: "any", parts });
const stick = { kind: "itemAtLeast", item: "stick", value: 5 };
const cold = { kind: "temperatureBelow", value: 36.5 };
const moss = { kind: "hereBelow", resource: "moss", value: 2 };
const condition = all(stick, any(cold, all(moss)), { kind: "always" });
const program = {
  tripPlan: { take: [], bring: [] },
  nextGroupId: 2,
  nextRuleId: 2,
  groups: [{ id: 1, name: "G", condition: any(all(cold, stick)), rules: [{ id: 1, condition, action: { kind: "walkTo", resource: "stick" } }] }],
};

log("sentence", edits.conditionSentence(condition));
log("group sentence", edits.groupSummary(program.groups[0], null).condition);
log("ruleFields", edits.ruleFields(program.groups[0].rules[0]));
log("conditionFields", edits.conditionFields(condition));
for (const index of [0, null]) {
  log(`kind ${index}`, edits.withConditionKind(program, 1, index, "always", ["stick"], ["stick"]));
  log(`resource ${index}`, edits.withConditionResource(program, 1, index, "moss"));
  log(`place ${index}`, edits.withConditionPlace(program, 1, index, "pocket"));
  log(`item ${index}`, edits.withConditionItem(program, 1, index, "berry"));
  log(`value ${index}`, edits.withConditionValue(program, 1, index, 3));
}

await withPage(async (page) => {
  const draw = async (component, props) => {
    const element = page.root.ownerDocument.createElement("div");
    page.root.append(element);
    const root = createRoot(element);
    await inAct(() => flushSync(() => root.render(createElement(component, props))));
    return element;
  };
  const state = newKnowingGame();
  const none = () => {};
  const list = await draw(RuleListView, { state, program, counts: null, folded: [], open: null, onCommit: none, onOpen: none, onFoldedChange: none });
  log("list row", list.querySelector(".rule-condition").textContent);
  log("list header", list.querySelector(".rule-list-condition").textContent);
  for (const [name, open] of [["rule window", { groupId: 1, ruleId: 1 }], ["group window", { groupId: 1, ruleId: null }]]) {
    const commits = [];
    const panel = await draw(RulePanelView, { state, program, open, copy: false, onCommit: (next) => commits.push(next), onClose: () => commits.push("closed") });
    log(`${name} labels`, [...panel.querySelectorAll(".rule-panel-label")].map((each) => each.textContent));
    log(`${name} grids`, panel.querySelectorAll("[role=grid], .rule-panel-grid, input").length);
    log(`${name} focus inside`, panel.contains(page.root.ownerDocument.activeElement));
    log(`${name} commits`, commits.length);
  }
});

// The counts: the same condition offered with its keys in another order keeps them; another one does not.
const started = send(
  setProgram(createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state, {
    ...program,
    groups: [{ id: 1, name: "G", condition: { kind: "always" }, rules: [{ id: 1, condition: any({ kind: "always" }, cold), action: { kind: "explore" } }] }],
  }).state,
  { mapId: "forest", characterId: 1 },
  1_760_000_000_000,
).state;
const counted = { ...started, ruleCounts: { 1: 7 }, run: { ...started.run, streak: 3 } };
const offered = (joined) =>
  setProgram(counted, {
    ...counted.run.copy.program,
    groups: [{ ...counted.run.copy.program.groups[0], rules: [{ id: 1, condition: joined, action: { kind: "explore" } }] }],
  }).state;
const same = offered({ parts: [{ kind: "always" }, { value: 36.5, kind: "temperatureBelow" }], connective: "any" });
log("same condition, counts and streak", [same.ruleCounts, same.run.streak]);
const other = offered(all({ kind: "always" }, cold));
log("other connective, counts and streak", [other.ruleCounts, other.run.streak]);

// The load of a hostile saved document: lists far deeper than the bound, and one far wider.
const document = JSON.parse(JSON.stringify(savedGame(withSaveTime(started, 1_760_000_000_000))));
const text = JSON.stringify(document).replace('"condition":{"kind":"always"}', '"condition":__DEEP__');
const deep = '{"connective":"all","parts":['.repeat(3000) + '{"kind":"always"}' + "]}".repeat(3000);
const loaded = loadSavedGame(JSON.parse(text.replace("__DEEP__", deep)));
log("load of lists 3000 deep", [loaded.ok, loaded.reason]);

writeFileSync(new URL("./probe-view.txt", import.meta.url), out.join("\n") + "\n", "utf8");
console.log("written", out.length);
// Control of the refusal above: the same document with lists 100 and 101 deep.
for (const depth of [100, 101]) {
  const lists = '{"connective":"all","parts":['.repeat(depth) + '{"kind":"always"}' + "]}".repeat(depth);
  const nested = '{"connective":"all","parts":[{"kind":"always"},'.concat(lists.slice(0), "]}");
  const at = depth - 1;
  const own = '{"connective":"all","parts":['.repeat(at) + '{"kind":"always"}' + "]}".repeat(at);
  const top = `{"connective":"all","parts":[{"kind":"always"},${own}]}`;
  const read = loadSavedGame(JSON.parse(text.replace("__DEEP__", top)));
  console.log(`depth ${depth}: ok=${read.ok}`);
}
