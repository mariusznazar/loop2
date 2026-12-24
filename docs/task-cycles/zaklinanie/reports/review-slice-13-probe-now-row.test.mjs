// Review probe: the row "Teraz" of the phone layout, the text of the running action replaced by the
// words of other actions, old and new. Run from the worktree root after `npm run build`:
//   node --test .runs/task-cycles/zaklinanie/reports/review-slice-13-probe-now-row.test.mjs
import { test } from "node:test";
import { withLocalGame, openGame } from "../../../../tests/browser/local-game.mjs";
import { createCharacter, send, advanceMinutes } from "../../../../dist/browser/sim/game.js";
import { newKnowingGame } from "../../../../tests/sim/understanding-fixture.mjs";
import { withProgramContent } from "../../../../dist/browser/sim/programs.js";
const local = withLocalGame();
test("measure", async () => {
  const made = createCharacter(newKnowingGame(), "Ala").state;
  let state = send(made, { mapId: "forestEdge", characterId: 1 }, Date.now()).state;
  const player = await local.newPlayer();
  await player.putState(state);
  await local.onPage({ layout: "phone", player }, async ({ page }) => {
    await openGame(page, local.origin(), { kind: "run", characterId: 1 });
    const out = await page.evaluate(() => {
      const row = globalThis.document.querySelector(".now-row");
      const rows = [];
      const html = (text, right) => `<span class="now-label">Teraz</span><span class="now-main"><span class="ICON" style="flex:none;width:18px;height:18px"></span><span class="now-text">${text}</span></span><span class="now-right"><span class="now-right-part">reguła 1.1</span> · <span class="now-right-part">${right}</span></span><span class="now-bar"></span>`;
      const real = row.outerHTML;
      for (const [text, right] of [
        ["Zbierz — Patyk", "zostało 3 z 5 min"],
        ["Zaklnij płomykiem — Tłuk", "zostało 46 z 60 min"],
        ["Zaklnij płomykiem — Kamienny nóż", "zostało 46 z 60 min"],
        ["Zaklnij ciepłem — Kaftan z włókna", "zostało 46 z 60 min"],
        ["Załataj — Kaftan z włókna", "zostało 6 z 10 min"],
        ["Wytwórz — Kaftan z włókna", "zostało 46 z 60 min"],
        ["Wytwórz — Nogawice z włókna", "zostało 46 z 60 min"],
        ["Odnów — Kamienny nóż", "zostało 6 z 10 min"],
      ]) {
        row.innerHTML = html(text, right);
        const t = row.querySelector(".now-text").getBoundingClientRect();
        const r = row.getBoundingClientRect();
        rows.push([text, "text w/h", t.width, t.height, "row h", r.height, "cut above", r.top - t.top]);
      }
      return { real, rows };
    });
    console.log(JSON.stringify(out, null, 1));
  });
});
