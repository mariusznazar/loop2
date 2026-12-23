import { readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
const side = process.argv[2], D = ".runs/executor-32";
const saved = readFileSync(`${D}/${side}-acts/frostDeathCold.json`, "utf8");
// The state two minutes before a death of cold: the act `deathCold` without the reset of its streak.
const code = `async (page) => {
  const saved = ${readFileSync(`${D}/${side}-acts/deathLive.json`, "utf8")};
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.evaluate(() => { location.hash = "#/"; }); await page.waitForTimeout(500);
  await page.evaluate(async (saved) => {
    for (let i = 0; i < 3; i++) {
      const now = await (await fetch("/api/saved-game")).json();
      const r = await fetch("/api/saved-game", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ version: saved.version, basedOn: now.save?.revision ?? 0, game: saved.game }) });
      if (r.status === 200) return;
    }
  }, saved);
  await page.reload();
  await page.getByRole("link", { name: "Wróć do przejścia" }).click();
  await page.locator(".scene").waitFor();
  const skip = page.getByRole("button", { name: "Pomiń samouczek" }); if (await skip.count()) await skip.click();
  await page.getByRole("button", { name: "Wznów" }).first().click();
  await page.locator('.scene[data-standing="dead"]').waitFor({ timeout: 20000 });
  await page.waitForTimeout(3000);
  const close = page.locator(".end-window button", { hasText: "✕" }); if (await close.count()) { await close.click(); await page.waitForTimeout(800); }
  await page.addStyleTag({ content: ".scene-badge-carrier{display:none!important}.scene,.scene *{filter:none!important}" });
  await page.locator(".scene").screenshot({ path: "${D}/shots/${side}-frostDead-1280.png" });
  return "dead";
}`;
writeFileSync(`${D}/run-death-${side}.js`, code);
console.log(execFileSync("playwright-cli", [`-s=${side}`, "--raw", "run-code", "--filename", `${D}/run-death-${side}.js`], { encoding: "utf8", shell: true, timeout: 150000 }));
