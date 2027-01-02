async (page) => {
  const origin = ORIGIN;
  await page.goto("about:blank");
  const who = { email: "new" + Date.now() + "@example.test", password: "made-up-password-123" };
  await page.request.post(origin + "/api/accounts", { headers: { Origin: origin }, data: { ...who, passwordConfirmation: who.password } });
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto(origin);
  await page.waitForTimeout(1500);
  const read = () => page.evaluate(() => ({ y: scrollY, pic: document.querySelector(".camp-view, .camp")?.getBoundingClientRect().top, picBottom: document.querySelector(".camp-view, .camp")?.getBoundingClientRect().bottom, windows: [...document.querySelectorAll("[class*=tutorial]")].map((e) => e.className + " " + Math.round(e.getBoundingClientRect().top) + ".." + Math.round(e.getBoundingClientRect().bottom)).slice(0, 5) }));
  const out = { first: await read() };
  await page.screenshot({ path: ".runs/executor-9/new-TAG-1.png" });
  await page.getByLabel("Imię nowej postaci").fill("Ala").catch((e) => (out.e = String(e).slice(0, 100)));
  await page.getByRole("button", { name: "Załóż", exact: true }).click().catch((e) => (out.e2 = String(e).slice(0, 100)));
  await page.waitForTimeout(1500);
  out.after = await read();
  await page.screenshot({ path: ".runs/executor-9/new-TAG-2.png" });
  out.text = (await page.evaluate(() => document.body.innerText)).slice(0, 300);
  return out;
}
