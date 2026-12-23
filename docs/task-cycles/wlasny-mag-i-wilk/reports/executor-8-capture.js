async (page) => {
  await page.setViewportSize({ width: 2560, height: 900 });
  await page.clock.install();
  await page.reload();
  await page.locator(".drawing-group").first().waitFor();
  await page.waitForTimeout(1500);
  await page.clock.runFor(1000);
  await page.addStyleTag({ content: ".app-main.drawings-page { max-width: none; width: auto; }" });
  await page.clock.pauseAt(new Date(Date.now() + 60000));
  const motions = {
    "Mag żywiołów": { "postój": [4, 160, 0], "bieg": [6, 160, 0], "schylanie": [4, 160, 0], "śmierć": [6, 160, 1000] },
    "wilk": { "postój": [1, 160, 0], "bieg": [5, 60, 0], "gryzienie": [5, 160, 0], "śmierć": [4, 75, 1000] },
  };
  const out = [];
  for (const [group, rows] of Object.entries(motions))
    for (const [name, [frames, per, rest]] of Object.entries(rows)) {
      const row = page.locator(".drawing-group").filter({ has: page.getByRole("heading", { name: group, exact: true }) })
        .locator(".drawing-row").filter({ has: page.getByRole("heading", { name, exact: true }) });
      await row.scrollIntoViewIfNeeded();
      await page.waitForTimeout(600);
      for (let f = 0; f < frames; f++) {
        const period = frames * per + rest;
        const now = await page.evaluate(() => performance.now());
        const target = f * per + per / 2;
        await page.clock.runFor(Math.round(((target - (now % period)) % period + period) % period) || period);
        await page.waitForTimeout(150);
        const data = await row.evaluate((el) => ({
          phase: performance.now(),
          cells: [...el.querySelectorAll("figure")].map((fig) => ({
            label: fig.querySelector("figcaption").textContent,
            png: [...fig.querySelectorAll("canvas")].map((c) => c.toDataURL().split(",")[1]),
          })),
        }));
        const shot = (await row.screenshot()).toString("base64");
        out.push({ group, motion: name, frame: f, phase: data.phase % period, cells: data.cells, shot });
      }
    }
  await page.clock.resume();
  await page.evaluate((all) => { window.loop2Shots = all; }, out);
  return out.map((o) => `${o.group}/${o.motion}/${o.frame}@${Math.round(o.phase)}`).join(" ");
}
