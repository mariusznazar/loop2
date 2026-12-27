// Probe: focus stands in the details' controls while the chest changes from outside.
import { assert, inAct, press, typeInto, withPage } from "../../tests/view/page-document.mjs";
import { test } from "node:test";
import { createCharacter, newGame } from "../../dist/browser/sim/game.js";
import { createHeadquartersEntry } from "../../dist/browser/view/headquarters-entry.js";
const CLUB = { kind: "club", numbers: { damage: 14, blows: 22 }, wear: 6 };
const withChest = (s, pieces, chestPieces = []) => ({ ...s, team: { ...s.team, chest: { pieces }, chestPieces } });
async function open({ root, document }, pieces, chestPieces) {
  let state = withChest(createCharacter(newGame(1), "Ala").state, pieces, chestPieces);
  let view;
  const store = { get: () => state, moment: () => 1_800_000_000_000,
    act(b) { b((r) => { state = r.state; view.drawResult(); }); }, actWithoutCatchUp() {} };
  await inAct(() => { view = createHeadquartersEntry({ store }).build(); root.append(view.element); });
  await press([...root.querySelectorAll(".tabs button")].find((t) => t.textContent.startsWith("Skrzynka ")));
  const tiles = [...root.querySelectorAll(".chest-grid > li > button")];
  await press(tiles.find((t) => t.title.startsWith(chestPieces ? "T" : "patyk")) ?? tiles[0]);
  return { details: () => document.querySelector(".over-screen"),
    async change(p, c) { state = withChest(state, p, c); await inAct(() => view.drawResult()); } };
}
const active = (d) => `${d.activeElement.tagName}:${d.activeElement.textContent.slice(0, 12)}`;
test("counted item: the loop takes the last stick while the player types", async () => {
  await withPage(async (page) => {
    const s = await open(page, { stick: 4, stone: 2 });
    const input = s.details().querySelector("input");
    await inAct(() => input.focus());
    await typeInto(input, "3");
    await s.change({ stone: 2 });
    assert.equal(s.details(), null);
    assert.equal(active(page.document).split(":")[0], "BUTTON");
  });
});
test("piece: the loop takes the club while the question stands", async () => {
  await withPage(async (page) => {
    const s = await open(page, { club: 1, stone: 2 }, [CLUB]);
    await press([...s.details().querySelectorAll("button")].find((b) => b.textContent === "Wyrzuć"));
    assert.equal(active(page.document), "BUTTON:Wróć");
    await s.change({ stone: 2 });
    assert.equal(s.details(), null);
    assert.equal(active(page.document).split(":")[0], "BUTTON");
  });
});
