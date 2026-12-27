import { inAct, press, withPage } from "../../tests/view/page-document.mjs";
import { test } from "node:test";
import { createCharacter, newGame } from "../../dist/browser/sim/game.js";
import { createHeadquartersEntry } from "../../dist/browser/view/headquarters-entry.js";
const club = (wear) => ({ kind: "club", numbers: { damage: 14, blows: 22 }, wear });
const withChest = (s, pieces, chestPieces = []) => ({ ...s, team: { ...s.team, chest: { pieces }, chestPieces } });
async function open({ root }, pieces, chestPieces, i) {
  let state = withChest(createCharacter(newGame(1), "Ala").state, pieces, chestPieces), view;
  const store = { get: () => state, moment: () => 1, act(b) { b((r) => { state = r.state; view.drawResult(); }); }, actWithoutCatchUp() {} };
  await inAct(() => { view = createHeadquartersEntry({ store }).build(); root.append(view.element); });
  const tabs = [...root.querySelectorAll(".tabs button")];
  await press(tabs.find((t) => t.textContent.startsWith("Skrzynka ")));
  await press([...root.querySelectorAll(".chest-grid > li > button")][i]);
  return { tabs, async change(p, c) { state = withChest(state, p, c); await inAct(() => view.drawResult()); } };
}
const show = (d, l) => console.log("PROBE", l, d.activeElement.tagName, d.activeElement.title, "|", d.activeElement.textContent.slice(0, 20), "| details", d.querySelector(".over-screen") !== null);
const btn = (d, t) => [...d.querySelectorAll(".over-screen button")].find((b) => b.textContent === t);
test("other club left", () => withPage(async (p) => {
  const s = await open(p, { club: 2 }, [club(6), club(9)], 0);
  await press(btn(p.document, "Wyrzuć")); await s.change({ club: 1 }, [club(9)]); show(p.document, "other club left"); }));
test("chest empties", () => withPage(async (p) => {
  const s = await open(p, { stick: 1 }, [], 0);
  await inAct(() => p.document.querySelector(".over-screen input").focus()); await s.change({}); show(p.document, "chest empties"); }));
test("focus elsewhere kept", () => withPage(async (p) => {
  const s = await open(p, { stick: 1, stone: 1 }, [], 0);
  await inAct(() => s.tabs[0].focus()); await s.change({ stone: 1 }); show(p.document, "focus elsewhere"); }));
test("tab left", () => withPage(async (p) => {
  const s = await open(p, { stick: 1 }, [], 0);
  await inAct(() => p.document.activeElement.blur()); await inAct(() => s.tabs[0].click()); show(p.document, "tab left"); }));
