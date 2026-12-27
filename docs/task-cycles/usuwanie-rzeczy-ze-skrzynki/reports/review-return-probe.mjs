// Probe: where the focus goes after a piece is thrown out of the chest of Siedziba.
import { inAct, press, withPage } from "../../tests/view/page-document.mjs";
import { createCharacter, newGame } from "../../dist/browser/sim/game.js";
import { createHeadquartersEntry } from "../../dist/browser/view/headquarters-entry.js";

const CLUB = { kind: "club", numbers: { damage: 14, blows: 22 }, wear: 6 };
const OTHER = { kind: "club", numbers: { damage: 9, blows: 18 }, wear: 0 };
const CAP = { kind: "fiberCap", numbers: { insulation: 9, minutes: 500 }, wear: 0 };

async function run(name, chestPieces, title) {
  await withPage(async ({ root, document }) => {
    const base = createCharacter(newGame(1), "Ala").state;
    const pieces = {};
    for (const p of chestPieces) pieces[p.kind] = (pieces[p.kind] ?? 0) + 1;
    let state = { ...base, team: { ...base.team, chest: { pieces }, chestPieces } };
    let view = null;
    const store = {
      get: () => state,
      moment: () => 1_800_000_000_000,
      act(body) { body((r) => { state = r.state; view.drawResult(); }); },
      actWithoutCatchUp() {},
    };
    await inAct(() => { view = createHeadquartersEntry({ store }).build(); root.append(view.element); });
    await press([...root.querySelectorAll(".tabs button")].find((b) => b.textContent.startsWith("Skrzynka ")));
    const tiles = () => [...root.querySelectorAll(".chest-grid > li > button")];
    const names = () => tiles().map((t) => t.getAttribute("aria-label") ?? t.title);
    console.log(name, "\n  before:", names());
    const at = tiles().findIndex((t) => t.title.includes(title));
    await press(tiles()[at]);
    const button = (text) => [...document.querySelectorAll(".over-screen button")].find((b) => b.textContent === text);
    await press(button("Wyrzuć"));
    await press(button("Tak, wyrzuć"));
    const active = document.activeElement;
    console.log("  opened tile", at, "| after:", names(), "| focus on:",
      tiles().includes(active) ? `tile ${tiles().indexOf(active)}` : active.textContent || active.tagName);
  });
}
await run("clubs side by side in the chest", [CLUB, OTHER], "14 obra");
await run("a cap came between the clubs", [CLUB, CAP, OTHER], "14 obra");
await run("a cap came before the clubs", [CAP, CLUB, OTHER], "14 obra");
await run("the last of the clubs", [CLUB, OTHER], "9 obra");
