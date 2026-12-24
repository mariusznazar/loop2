    await hold(); const r={};
    const same=async(ms)=>{ const a=await page.locator(".scene").screenshot(); await step(ms); const b=await page.locator(".scene").screenshot(); return a.equals(b); };
    const closeEnd=async()=>{ const x=page.getByRole("dialog").getByRole("button").first(); if(await x.count()){ await press(x); await step(100); return true; } return false; };
    for (const n of Object.keys(docs)) await each(n, async()=>{ await put(n); await enter(); await page.locator(".scene canvas").waitFor(); await go();
      if(n.endsWith("-full")){ return; }
      await step(1200); await shot(n+"-end1"); await step(400); await shot(n+"-end2"); await step(4000); r[n+" window"]=await closeEnd(); await shot(n+"-end3"); r[n+" stands"]=await same(1500); await page.clock.resume(); });
    const f=Object.keys(docs).find((n)=>n.endsWith("-stand"));
    if(f) await each("reduced", async()=>{ await page.emulateMedia({reducedMotion:"reduce"}); await put(f); await enter(); await page.locator(".scene canvas").waitFor(); await go(); const b=await page.locator(".scene").boundingBox(); const clip={x:b.x+b.width*0.2,y:b.y+20,width:b.width*0.6,height:b.height*0.3}; await step(400); await page.screenshot({clip,path:OUT+"reduced-a.png"}); await step(1500); await page.screenshot({clip,path:OUT+"reduced-b.png"}); await page.emulateMedia({reducedMotion:null}); await page.clock.resume(); });
    log.push(JSON.stringify(r));
