// Reads the text after a solving of each new map on the screen, in the end window.
import { open, known, MAPS, send, setPaused, ORIGIN } from "./browser.mjs";
import { makeState } from "../../balance/engine.mjs";
import { skillsFor, slotsOf } from "../../balance/character.mjs";
import { PRACTICE } from "./harness.mjs";
import { REFERENCE_PROGRAMS as P, REFERENCE_PROGRAM_NEEDS as N, REFERENCE_PROGRAM_MAPS as M } from "../../tests/sim/reference-programs.mjs";
import { advanceMinutes } from "../../dist/browser/sim/game.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { ENCHANTMENTS } from "../../dist/browser/sim/data/enchanting.js";
import { mkdirSync, readFileSync } from "node:fs";
const phone = process.argv[2] === "phone", only = process.argv[3]; const OUT = ".runs/author/shots"; mkdirSync(OUT, { recursive: true });
const NEW = ["forestHunt", "forestThreeBears", "wastelandHush", "forestHides", "slopeBlizzard"];
const ids = Object.keys(MAPS);
const start = (map, seed) => {
  const id = Object.keys(M).findLast((p) => M[p] === map), { branches, gear, enchanted } = N[id], worn = {}, pieces = {};
  for (const item of gear) { const slot = slotsOf(item).find((s) => !worn[s]); if (!slot) continue; worn[slot] = item; let p; try { p = pieceOfKind(item); } catch { continue; }
    if (enchanted[item]) p.enchantment = { kind: enchanted[item], value: ENCHANTMENTS[enchanted[item]].value }; pieces[slot] = p; }
  const k = known(), base = makeState({ program: P[id], skills: skillsFor(P[id], PRACTICE, branches), gear: worn, gearPieces: pieces, chest: { stick: 20, berry: 20, bandage: 4 }, solvedMaps: ids.slice(0, ids.indexOf(map)) });
  return send({ ...base, understanding: k.understanding, knowledgeSeen: k.knowledgeSeen, hints: k.hints }, { mapId: map, characterId: 1 }, seed).state;
};
const g = await open({ phone }), { page } = g;
const text = (sel) => page.evaluate((s) => document.querySelector(s)?.innerText.replace(/\n+/g, " · ") ?? null, sel);
for (const map of NEW) { if (only && only !== map) continue;
  let states, seed = 1;
  for (; seed < 40; seed++) { states = [start(map, seed)]; while (states.at(-1).run && !states.at(-1).run.completion && !states.at(-1).run.death && states.length < 1500) states.push(advanceMinutes(states.at(-1), 1).state); if (states.at(-1).run?.completion) break; }
  const end = states.length - 1;
  await g.enter(states[end - 1]);
  const go = page.getByRole("button", { name: "Wznów" }); if (await go.count()) await go.first().click();
  const title = page.getByText(MAPS[map].completionText, { exact: true }).filter({ visible: true });
  await title.first().waitFor({ timeout: 20000 });
  await page.getByRole("button", { name: "Koniec przejścia" }).first().click();
  await page.waitForTimeout(800);
  console.log("  window:", await page.evaluate(() => { const w = document.querySelector("dialog[open], [role=dialog]"); return w?.innerText.replace(/\n+/g, " · ").slice(0, 260) ?? "NO WINDOW"; }));
  console.log(phone ? "phone" : "desktop", map, "| title shown", await title.count(), "|", (await title.first().innerText()));
  await page.screenshot({ path: `${OUT}/end-${map}-${phone ? "phone" : "desktop"}.png` });
}
console.log("errors", JSON.stringify(g.errors)); await g.browser.close();
