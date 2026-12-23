import json, sys

states = json.load(open(".runs/executor-13/states.json", encoding="utf-8"))
names = sys.argv[1].split(",")
size = sys.argv[2]
width, height = (1280, 720) if size == "wide" else (360, 740)
jobs = []
for name in names:
    if "walk" in name:
        plan = {"pre": 1700, "step": 160, "count": 7}
    elif "Died" in name:
        plan = {"pre": 5900, "step": 240, "count": 6, "death": True}
    else:
        plan = {"pre": 1500, "step": 640, "count": 3}
    jobs.append({"name": name, "saved": states[name], **plan})
code = """async (page) => {
  const jobs = %s;
  const size = %s;
  await page.setViewportSize({ width: %d, height: %d });
  const base = "https://127.0.0.1:61266";
  await page.goto(base);
  await page.getByRole("link", { name: "Siedziba" }).or(page.getByRole("button", { name: "Załóż konto" })).first().waitFor();
  const log = [];
  if (await page.getByRole("button", { name: "Załóż konto" }).count()) {
    await page.getByRole("button", { name: "Załóż konto" }).first().click();
    await page.getByLabel("Adres e-mail").fill(`walk${Date.now()}@example.test`);
    await page.getByLabel("Hasło", { exact: true }).fill("walk-password-13");
    await page.getByLabel("Powtórz hasło").fill("walk-password-13");
    await page.getByRole("button", { name: "Załóż konto" }).last().click();
    await page.getByRole("link", { name: "Siedziba" }).first().waitFor();
  }
  for (const job of jobs) {
    const context = await page.context().browser().newContext({ ignoreHTTPSErrors: true, viewport: { width: %d, height: %d }, storageState: await page.context().storageState() });
    const tab = await context.newPage();
    tab.setDefaultTimeout(20000);
    const started = Date.now();
    await tab.goto(base);
    await tab.getByRole("link", { name: "Siedziba" }).first().waitFor();
    const reply = await tab.evaluate(async (saved) => {
      const current = await (await fetch("/api/saved-game")).json();
      const put = await fetch("/api/saved-game", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ version: saved.version, basedOn: current.save?.revision ?? 0, game: saved.game }),
      });
      return put.status;
    }, job.saved);
    await tab.clock.install();
    await tab.reload();
    await tab.getByRole("link", { name: "Siedziba" }).first().click();
    const back = tab.getByRole("link", { name: "Wróć do przejścia" });
    await back.waitFor();
    await tab.clock.pauseAt(new Date(Date.now() + 60000));
    await back.click();
    await tab.locator(".scene canvas").waitFor();
    await tab.getByRole("button", { name: "Wznów" }).click();
    await tab.waitForTimeout(300);
    let taken = 0;
    await tab.clock.runFor(job.pre);
    for (let i = 0; i < job.count; i++) {
      await tab.clock.runFor(job.step);
      const canvas = await tab.locator(".scene canvas").count();
      if (canvas === 0 || !(await tab.locator(".scene canvas").isVisible())) break;
      await tab.waitForTimeout(job.death ? 30 : 250);
      await tab.locator(".scene canvas").screenshot({ path: `.runs/executor-13/frames/${size}/${job.name}/${String(i).padStart(3, "0")}.png` });
      taken++;
    }
    const renderer = await tab.evaluate(() => {
      const c = document.querySelector(".scene canvas");
      if (!c) return null;
      const gl = c.getContext("webgl2");
      const info = gl.getExtension("WEBGL_debug_renderer_info");
      return gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER);
    });
    log.push({ name: job.name, reply, taken, renderer, text: (await tab.evaluate(() => document.body.innerText)).slice(0, 200) });
    log.push({ name: job.name, seconds: (Date.now() - started) / 1000 });
    await context.close();
  }
  return log;
}
""" % (json.dumps(jobs), json.dumps(size), width, height, width, height)
open(".runs/executor-13/walk.js", "w", encoding="utf-8").write(code)
