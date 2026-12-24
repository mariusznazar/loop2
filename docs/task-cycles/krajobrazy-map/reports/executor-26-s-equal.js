    await hold();
    for (const n of Object.keys(docs)) await each(n, async()=>{ await put(n); await enter(); await page.locator(".scene canvas").waitFor(); await go(); await step(900); await shot("equal-"+n); await page.clock.resume(); });
    log.push(JSON.stringify(await read()));
