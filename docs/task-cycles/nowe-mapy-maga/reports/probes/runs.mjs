// Runs the reference program of each new map in the running game: stands in the middle, then at the completion.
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
  // The middle: a minute of the run in its second half with a fight on, or else any minute with a fire.
  const mid = states.findIndex((s, i) => i > end / 2 && s.run.activeCombat !== null);
  const at = mid > 0 ? mid - 1 : Math.floor(end * 0.6);
  console.log("RUN", map, "seed", seed, "completes at", states[end].run.minute, "shot at", at);
  await g.enter(states[at]); 
  const go = page.getByRole("button", { name: "Wznów" }); if (await go.count()) await go.first().click();
  await page.waitForTimeout(1900);
  await page.screenshot({ path: `${OUT}/${map}-${phone ? "phone" : "desktop"}.png` });
  console.log("  screen", (await text("main")).slice(0, 700));
  if (phone) { const m = eval(readFileSync(".claude/skills/loop2-play/phone-measure.js", "utf8").trim().replace(/;$/, "")); console.log("  measure", JSON.stringify(await m(page))); }
  await g.enter(states[end - 1]);
  if (await go.count()) await go.first().click();
  await page.getByText("Koniec przejścia").waitFor({ timeout: 20000 }).catch(() => console.log("  no end window"));
  console.log("  end", (await page.evaluate(() => { const b = [...document.querySelectorAll("*")].findLast((e) => e.innerText?.includes("Koniec przejścia") && e.innerText.length > 60); return b?.innerText.replace(/\n+/g, " · "); }))?.slice(0, 900));
  await page.waitForTimeout(1500);
  await page.goto(ORIGIN + "/#/mapy"); await page.locator(".region-circle").first().waitFor();
  console.log("  open after", await page.evaluate((n) => [...document.querySelectorAll("a.region-circle")].map((a) => a.getAttribute("href").slice(7) + ":" + a.className.replace("region-circle", "").trim()).filter((t) => n.includes(t.split(":")[0])).join(", "), NEW));
  await page.goto(ORIGIN + "/#/mapy/" + map); await page.waitForTimeout(500);
  if (phone) { const m = eval(readFileSync(".claude/skills/loop2-play/phone-measure.js", "utf8").trim().replace(/;$/, "")); console.log("  page measure", JSON.stringify(await m(page))); }
  else if (map === "forestThreeBears" || map === "wastelandHush") console.log("  PAGE", (await text("main")).slice(0, 1400));
}
console.log("errors", JSON.stringify(g.errors)); await g.browser.close();
