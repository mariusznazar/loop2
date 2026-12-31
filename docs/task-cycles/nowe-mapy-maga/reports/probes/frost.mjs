import { open, known, MAPS, send, setPaused } from "./browser.mjs";
import { mkdirSync } from "node:fs";
const maps = process.argv.slice(2);
for (const phone of (process.env.ONE ? [false] : [false, true])) {
  const g = await open({ phone });
  for (const map of maps) for (const fire of [0, 200]) for (const [i, name] of ["streak0", "full", "done", "cold"].entries()) {
    let st = send(known(), { mapId: map, characterId: 1 }, 3).state, r = st.run;
    const need = MAPS[map].solving.streak ?? 0, minute = 700;
    const streak = i === 1 || i === 2 ? need : 0;
    r = { ...r, minute, streak, longestStreak: streak, minutesByAction: { ...r.minutesByAction, wait: minute }, attackCooldownStart: minute,
      body: { ...r.body, temperature: 38 }, campfires: fire ? [{ at: r.character.at, minutesLeft: fire, emberMinutesLeft: 0, embersUsed: false }] : [],
      defeatedAttacks: i === 2 ? (MAPS[map].solving.defeatedAttacks ?? r.defeatedAttacks) : r.defeatedAttacks,
      current: i > 1 ? null : { activity: { kind: "wait" }, startMinute: minute, endMinute: minute + 1, stepTo: null },
      completion: i === 2 ? { minute } : null, deposited: i === 2 ? [] : null, deathSettlement: i === 3 ? { kind: "noPractice" } : null, death: i === 3 ? { minute, cause: "cold" } : null };
    st = { ...st, run: r }; if (i === 2) st.team = { ...st.team, characters: st.team.characters.map((c) => ({ ...c, completedMaps: [map] })) };
    if (i < 2) st = setPaused(st, true).state;
    try { await g.enter(st); } catch (e) { console.log("FAIL", map, name, String(e.message).slice(0, 300)); continue; }
    if (i > 1) { await g.page.locator("button", { hasText: "✕" }).last().click(); await g.page.locator(".scene canvas").waitFor(); }
    await g.page.addStyleTag({ content: `.scene, .scene * { filter: none !important; } .scene-badge-carrier, [class*=badge] { visibility: hidden !important; } dialog, .overlay, [role=dialog], [class*=end-window], .toast { visibility: hidden !important; }` });
    await g.page.waitForTimeout(3500);
    const dir = `.runs/author/w/${map}`; mkdirSync(dir, { recursive: true });
    for (let s = 0; s < 4; s++) { await g.page.locator(".scene").screenshot({ path: `${dir}/${phone ? "p" : "d"}-${i}-${fire ? "fire" : "none"}-${s}.png` }); await g.page.waitForTimeout(350); }
  }
  console.log(JSON.stringify(g.errors)); await g.browser.close();
}
