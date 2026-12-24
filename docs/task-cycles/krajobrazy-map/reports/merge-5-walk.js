    await hold();
    for (const n of Object.keys(docs)) await each(n, async () => {
      await put(n); await enter(); await page.locator(".scene canvas").waitFor(); await go();
      let at=0; for(const t of [900,1700,2900,3600]){ await step(t-at); at=t; await shot(n+"-"+t); }
      await page.clock.resume();
    });
    log.push(JSON.stringify(await read()));
