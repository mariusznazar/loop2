    await hold();
    for (const n of Object.keys(docs)) await each(n, async () => { await put(n); await enter(); await page.locator(".scene canvas").waitFor(); await go(); let at=0; for(const t of [1060,1130,1200,1280]){ await step(t-at); at=t; await shot(n+"-run"+t); } await page.clock.resume(); });
