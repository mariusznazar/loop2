# usage: play.sh <mapId> <T> <tag> <programName>: enters at the moment T and plays at 16x to the end, holding the clock.
cat > .playwright-cli/play.js <<X
async (page) => {
  const T = $2, tag = "$3", out = [];
  await page.clock.install({ time: new Date(T - 20000) });
  await page.evaluate(() => console.log("--- reload ---"));
  await page.reload();
  await page.locator(".game-view").waitFor();
  await page.evaluate(() => { location.hash = "#/mapy/$1"; });
  const enter = page.getByRole("button", { name: /^Wejdź jako/ });
  await enter.waitFor();
  const sel = page.locator(".game-view > :not([hidden]) select").first();
  if (await sel.count()) { await sel.selectOption({ label: "$4" }); } else { const b = page.getByRole("button", { name: "$4" }); if (await b.count()) await b.click(); }
  out.push(await page.evaluate(() => [...document.querySelectorAll(".game-view > :not([hidden]) p")].map((p) => p.textContent).filter((t) => /Wejdzie|nie wejdzie|Brakuje|zostan/i.test(t)).join(" | ")));
  await page.clock.pauseAt(new Date(T));
  await enter.click({ noWaitAfter: true });
  await page.clock.runFor(50);
  await page.locator(".scene").waitFor();
  const text = () => page.locator(".game-view > :not([hidden])").innerText();
  const speed = page.getByRole("button", { name: "16×" });
  await speed.click({ noWaitAfter: true });
  let last = "", dishes = 0;
  for (let i = 0; i < 900; i++) {
    await page.clock.runFor(250);
    const end = await page.getByRole("dialog").count();
    const fed = await page.evaluate(() => document.querySelector(".fed-row, [class*=fed]")?.textContent ?? "");
    if (fed !== last && /najedz|głoduje|%/.test(fed)) { const min = (await text()).match(/Minuta\s*(\d+)/)?.[1]; if (i % 20 === 0 || /zupa|grzyby|pemikan/.test(fed) && dishes++ < 12) out.push(min + ": " + fed); last = fed; }
    if (end) break;
    const resume = page.getByRole("button", { name: "Wznów" });
    if (await resume.count()) { const d = (await text()).match(/Odkry[^\n]*|Poznano[^\n]*/g); out.push("pause: " + d); await resume.click({ noWaitAfter: true }); }
  }
  await page.clock.runFor(1500);
  await page.screenshot({ path: ".playwright-cli/" + tag + "-end.png" });
  out.push("END", (await page.getByRole("dialog").allInnerTexts()).join("\n"), (await text()).slice(0, 200));
  await page.clock.resume();
  return out.join("\n");
}
X
playwright-cli --raw run-code --filename .playwright-cli/play.js | sed 's/\\n/\n/g'
