    // whole pages: the map list, the page of a map with its card, the run screen
    await hold();
    for (const n of Object.keys(docs)) await each(n, async()=>{ const id=n.split("-")[0]; await put(n); await enter(); await page.locator(".scene canvas").waitFor(); await go(); await step(1300); await shot("page-run-"+id,true);
      await page.goto(origin+"/#/mapy/"+id); await step(300); await shot("page-map-"+id,true); await page.goto(origin+"/#/mapy"); await step(300); await shot("page-maps",true); await page.clock.resume(); });
    log.push(JSON.stringify(await read()));
