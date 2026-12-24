# python mkcap.py <out.js> <from> <to> <dir> <step ms> [reduced]
import json,sys
out,a,b,d,step=sys.argv[1:6]; reduced=len(sys.argv)>6
S=json.load(open('.runs/author/states.json',encoding='utf-8'))[int(a):int(b)]
js='''async (page) => {
  const states = %s;
  const log = [];
  await page.emulateMedia({ reducedMotion: "%s" });
  for (const { archetype, kind, item, saved } of states) {
    const name = `${archetype}-${kind.replace(":", "_")}${item ? "-" + item : ""}`;
    const put = await page.evaluate(async (saved) => {
      const current = await (await fetch("/api/saved-game")).json();
      const reply = await fetch("/api/saved-game", { method: "PUT", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ version: saved.version, basedOn: current.save?.revision ?? 0, game: saved.game }) });
      return reply.status;
    }, saved);
    if (!/#/.test(page.url()) || true) await page.reload();
    const back = page.getByRole("link", { name: "Wróć do przejścia" });
    const wait = page.getByRole("button", { name: "Wznów" });
    await back.or(wait).first().waitFor();
    if (await back.count()) await back.click();
    await page.locator(".scene canvas").waitFor();
    await page.clock.pauseAt(new Date(await page.evaluate(() => Date.now()) + 1000));
    await wait.first().click();
    const total = %s;
    for (let i = 0; i * %s <= total; i += 1) {
      await page.locator(".scene").screenshot({ path: `%s/${name}-${String(i).padStart(3, "0")}.png` });
      await page.clock.runFor(%s);
    }
    log.push([name, put, await page.locator(".scene .scene-still").count()].join(" "));
    await page.clock.resume();
    const stop = page.getByRole("link", { name: "Siedziba" });
    await stop.click();
  }
  return log;
}''' % (json.dumps(S,ensure_ascii=False),'reduce' if reduced else 'no-preference','200' if reduced else 'kind.includes("explore") ? 5000 : 2800',step,d,step)
open(out,'w',encoding='utf-8',newline='').write(js)
