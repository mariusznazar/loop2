async (page) => {
 const saved = {"version":25,"game":{"programs":[{"id":1,"name":"Program","program":{"groups":[{"id":1,"name":"Program","condition":{"kind":"always"},"rules":[{"id":1,"condition":{"kind":"always"},"action":{"kind":"explore"}},{"id":2,"condition":{"kind":"always"},"action":{"kind":"wander"}}]}],"nextGroupId":2,"nextRuleId":3,"tripPlan":{"take":[],"bring":[]}},"contentRevision":1}],"nextProgramId":2,"pickedPrograms":{},"lastUsedPrograms":{},"lastEnteredProgram":null,"understanding":{"actions":["explore"],"conditions":["always"],"items":[],"creatures":[],"trees":[],"archetypes":["elementalMage"]},"knowledgeSeen":{"trees":0,"actions":1,"conditions":1,"items":0,"creatures":0},"ruleCounts":null,"countsProgram":null,"team":{"characters":[{"id":1,"name":"Agent","archetypeId":"elementalMage","traits":{"carryingCapacity":15},"skills":{"exploration":{"practice":0,"ranks":{}},"smallItemGathering":{"practice":0,"ranks":{}},"campfireCrafting":{"practice":0,"ranks":{}},"eating":{"practice":0,"ranks":{}},"flameSpell":{"practice":0,"ranks":{}},"oneHandedCombat":{"practice":0,"ranks":{}},"kicking":{"practice":0,"ranks":{}},"dodging":{"practice":0,"ranks":{}},"tending":{"practice":0,"ranks":{}},"toolmaking":{"practice":0,"ranks":{}},"wrapSpell":{"practice":0,"ranks":{}},"sparkSpell":{"practice":0,"ranks":{}},"gustSpell":{"practice":0,"ranks":{}},"senseSpell":{"practice":0,"ranks":{}},"renewSpell":{"practice":0,"ranks":{}}},"generation":1,"gear":{"mainHand":null,"secondHand":null,"head":null,"torso":null,"legs":null,"pocket1":null,"pocket2":null,"pocket3":null,"back":null},"gearPieces":{"mainHand":null,"secondHand":null,"head":null,"torso":null,"legs":null,"pocket1":null,"pocket2":null,"pocket3":null,"back":null},"changedSlots":[],"judgingResets":0,"wear":{"stick":0},"completedMaps":[]}],"chest":{"pieces":{}},"chestPieces":[],"resurrectionUsesSpent":0,"resurrectionNextReturnAtMs":null},"nextCharacterId":2,"run":null,"lastSeed":1,"paused":false,"solvedMaps":["forestEdge","forest","forestDeep"],"pace":1,"discovery":null,"realMsCarry":0,"loops":{},"stoppedLoops":{},"awayReport":[],"saveTimeMs":1797958023740,"madeAtMs":0,"hints":{"shown":[],"restored":false}}};
 await page.emulateMedia({ reducedMotion: "reduce" });
 await page.getByRole("button", { name: "Załóż konto" }).first().click();
 await page.getByLabel("Adres e-mail").fill("review@example.test");
 await page.getByLabel("Hasło", { exact: true }).fill("dlugiehaslo12345");
 await page.getByLabel("Powtórz hasło").fill("dlugiehaslo12345");
 await page.getByRole("button", { name: "Załóż konto" }).last().click();
 await page.getByRole("link", { name: "Mapy", exact: true }).waitFor();
 const sent = await page.evaluate(async (saved) => {
  const c = await (await fetch("/api/saved-game")).json();
  const r = await fetch("/api/saved-game", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ version: saved.version, basedOn: c.save?.revision ?? 0, game: saved.game }) });
  return r.status + " " + await r.text();
 }, saved);
 await page.reload();
 await page.getByRole("link", { name: "Mapy", exact: true }).click();
 await page.waitForTimeout(500);
 return { sent, reduced: await page.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches), text: (await page.evaluate(() => document.body.innerText)).slice(0, 700), links: await page.evaluate(() => [...document.querySelectorAll("a")].map(a => (a.getAttribute("aria-label") ?? a.textContent) + " " + a.getAttribute("href"))) };
}
