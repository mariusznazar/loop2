import { assert, inAct, withPage } from "../../tests/view/page-document.mjs";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { createCharacter, newGame } from "../../dist/browser/sim/game.js";
import { createMapsScreen } from "../../dist/browser/view/maps-screen.js";

test("every map of the data draws a page whose parts follow its data", async () => {
  const ids = Object.keys(MAPS);
  const state = { ...createCharacter(newGame(), "Ala").state, solvedMaps: ids.slice() };
  let checked = 0;
  await withPage(async (page) => {
    const controls = { pick() {}, enter() {}, startLoop() {}, stop() {}, judge() { throw new Error("x"); } };
    let screen = null;
    const props = (mapId) => ({ state, nowMs: 1, mapId, readRecord: () => null, readMapRecord: () => null });
    await inAct(() => { screen = createMapsScreen({ controls, props: props(ids[0]) }); page.root.append(screen.element); });
    for (const id of ids) {
      await inAct(() => screen.update(props(id)));
      const map = MAPS[id];
      const q = (s) => [...page.root.querySelectorAll(s)];
      if (q(".map-page").length !== 1) { console.log("NO PAGE", id); continue; }
      const wanted = ["streak", "defeatedAttacks", "backpackItem"].filter((k) => map.solving[k] !== undefined).length;
      assert.equal(q(".map-page-bar").length, wanted, `${id} bars`);
      assert.equal(q(".map-page-hold").length, map.solving.backpackItem ? 1 : 0, `${id} hold`);
      assert.equal(q(".map-page-resource").length, map.resources.length, `${id} resources`);
      assert.equal(q(".map-page-attacker").length, (map.attackers ?? []).length, `${id} attackers`);
      const takes = map.carryIn !== undefined || map.carryOut !== undefined || (map.suppresses ?? []).length > 0;
      assert.equal(q(".map-page-part-name").some((h) => h.textContent === "Odbiera"), takes, `${id} Odbiera`);
      assert.equal(q(".map-page-name")[0].textContent, map.name);
      assert.equal(q(".map-page-region")[0].textContent, map.region);
      assert.equal(q(".map-page-tag")[0].textContent, "✓ rozwiązana");
      checked += 1;
    }
  });
  console.log("pages checked:", checked, "of", ids.length);
  assert.equal(checked, ids.length);
});
