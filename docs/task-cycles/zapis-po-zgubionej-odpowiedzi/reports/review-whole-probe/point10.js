async (page) => {
  const base = "https://127.0.0.1:54284";
  const out = [];
  const lines = [];
  page.on("console", (m) => lines.push(`[${m.type()}] ${m.text()}`));
  const saves = [];
  page.on("request", (r) => { if (r.url().endsWith("/api/saved-game")) saves.push({ m: r.method(), t: Date.now(), g: r.method() === "PUT" ? JSON.parse(r.postData()) : null }); });
  const btn = (name) => page.getByRole("button", { name, exact: true });
  const seen = () => page.evaluate(() => ({
    minute: (document.body.innerText.match(/Minuta[^\n]*/) || [null])[0],
    failure: document.body.innerText.includes("Coś w grze się zepsuło — odśwież stronę."),
    retrying: document.body.innerText.includes("Nie udało się zapisać postępu. Gra spróbuje ponownie."),
    logout: document.body.innerText.includes("Spróbuj wylogować się ponownie."),
    other: document.body.innerText.includes("w innej przeglądarce"),
    pace: [...document.querySelectorAll("button.selected")].map((b) => b.textContent).filter((t) => /^\d+×$/.test(t)).join(),
  }));
  await page.goto(base + "/");
  await page.evaluate(async () => {
    const r = await fetch("/api/accounts", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: `probe${Date.now()}@example.test`, password: "probeprobeprobe", passwordConfirmation: "probeprobeprobe" }) });
    if (r.status !== 201) throw new Error("account " + r.status);
  });
  await page.reload();
  await page.getByLabel("Imię nowej postaci").fill("Ala");
  await btn("Załóż").click();
  await page.waitForTimeout(800);
  if (await btn("Pomiń").count()) await btn("Pomiń").first().click();
  await page.goto(base + "/#/mapy");
  await page.waitForTimeout(800);
  if (await btn("Pomiń").count()) await btn("Pomiń").first().click();
  await page.getByRole("link", { name: /Skraj lasu/ }).first().click();
  await page.waitForTimeout(800);
  if (await btn("Pomiń").count()) await btn("Pomiń").first().click();
  await page.getByRole("button", { name: /Wejdź jako Ala/ }).click();
  await page.waitForTimeout(800);
  for (const n of ["Pomiń samouczek", "Pomiń"]) if (await btn(n).count()) await btn(n).first().click();
  if (await btn("Wznów").count()) await btn("Wznów").first().click();
  await page.waitForTimeout(3000);
  for (const at of CASES) {
    const mark = lines.length;
    const firstSave = saves.length;
    out.push({ at, step: "running", ...(await seen()) });
    if ((at === "compare" || at === "none")) {
      let cut = true;
      await page.route("**/api/saved-game", async (route) => {
        if (route.request().method() === "PUT" && cut) { cut = false; await route.fetch(); await route.abort(); } else await route.continue();
      });
    }
    await page.evaluate((at) => { globalThis.probeAt = at; }, at);
    await btn("4×").click();
    await page.waitForTimeout((at === "compare" || at === "none") ? 7500 : 1200);
    const after = await seen();
    out.push({ at, step: "after", ...after });
    await page.waitForTimeout(3000);
    out.push({ at, step: "3 s later", ...(await seen()) });
    await btn("8×").click({ timeout: 2000 }).catch((e) => out.push({ at, click8: String(e).slice(0, 80) }));
    await page.waitForTimeout(500);
    out.push({ at, step: "after 8×", ...(await seen()) });
    await page.evaluate(() => { globalThis.probeAt = undefined; });
    await page.waitForTimeout(16000);
    out.push({ at, step: "probe off, 16 s on", ...(await seen()) });
    out.push({ at, saves: saves.slice(firstSave).map((s) => s.g ? `PUT on ${s.g.basedOn} pace ${s.g.game.pace} minute ${s.g.game.run?.minute} time ${s.g.game.saveTimeMs}` : "GET"), console: lines.slice(mark) });
    await page.unroute("**/api/saved-game").catch(() => {});
    await page.reload();
    await page.waitForTimeout(1500);
    out.push({ at, step: "reloaded", ...(await seen()) });
    if (await btn("Wznów").count()) await btn("Wznów").first().click();
    if (await btn("1×").count()) await btn("1×").first().click();
    await page.waitForTimeout(2000);
  }
  return out;
}
