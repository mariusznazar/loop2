// The walk through the five maps in the running game: strips, pages, chest, runs, completions.
import { open, known, MAPS, send, setPaused } from "./browser.mjs";
import { readFileSync } from "node:fs";
const NEW = ["forestHunt", "forestThreeBears", "wastelandHush", "forestHides", "slopeBlizzard"];
const phone = process.argv[2] === "phone";
const g = await open({ phone }); const { page } = g;
const measure = eval(readFileSync(".claude/skills/loop2-play/phone-measure.js", "utf8").replace(/;\s*$/, ""));
const strip = () => page.evaluate((names) => [...document.querySelectorAll(".region-circle")].map((c) => c.innerText.replace(/\s+/g, " ").trim()).filter((t) => /naganka|niedźwiedzie|głusza|łowisko|zamieć|wataha III|^\?/.test(t)).slice(-60), NEW);
const all = Object.keys(MAPS), old = all.filter((m) => !NEW.includes(m));
const see = async (solved, label) => {
  const st = known(); await g.put({ ...st, solvedMaps: solved });
  await page.goto("about:blank"); await page.goto((await import("./browser.mjs")).ORIGIN + "/#/mapy"); await page.locator(".region-circle").first().waitFor();
  const rows = await page.evaluate(() => [...document.querySelectorAll(".region-circle")].map((c) => [c.className.replace("region-circle", "").trim(), c.innerText.replace(/\s+/g, " ").trim(), c.getAttribute("href")]));
  const tail = rows.filter(([, , h]) => h).map((r) => r[2].slice(7)); console.log(label, "open:", NEW.filter((m) => tail.includes(m)).join(","), "| padlocks:", rows.filter(([, , h]) => !h).map((r) => r[1]).join(" / "));
  console.log("  counters", await page.evaluate(() => [...document.querySelectorAll(".region-count")].map((e) => e.innerText).join(", ")));
};
await see(old.filter((m) => m !== "forestPack3"), "before wataha III");
await see(old, "after wataha III");
await see([...old, "forestHunt"], "after naganka");
await see([...old, "forestHides"], "after lowisko");
for (const map of NEW) {
  await page.goto((await import("./browser.mjs")).ORIGIN + "/#/mapy/" + map); await page.waitForTimeout(400);
  console.log("PAGE", map, "\n" + (await page.evaluate(() => document.querySelector("main").innerText)).replace(/\n+/g, " · ").slice(0, 1500));
  if (phone) console.log("measure", JSON.stringify(await measure(page)));
}
console.log(JSON.stringify(g.errors)); await g.browser.close();
