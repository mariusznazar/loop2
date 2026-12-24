    await hold();
    for (const n of Object.keys(docs)) await each(n, async () => {
      await put(n); await enter(); await page.locator(".scene canvas").waitFor(); await go();
      const kind=n.split("-")[1];
      const times= kind==="move"?[500,900]:kind==="found"?[1150,1350]:kind==="fight"?[1700]:[900];
      let at=0; for(const t of times){ await step(t-at); at=t; await shot(n+"-"+t); }
      await page.clock.resume();
    });
    log.push(JSON.stringify(await read()));
