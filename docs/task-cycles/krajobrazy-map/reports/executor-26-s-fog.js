    await hold();
    for (const [v,h] of [["0.07","0.45"],["0.05","0.45"],["0.04","0.45"],["0.03","0.4"]]) { let hit=0;
      await page.unroute("**/*.css"); await page.route("**/*.css",async(x)=>{ const q=await x.fetch(); let b=await q.text(); const c=b.replace(/--scene-dust-fog-strength:\s*[\d.]+/,"--scene-dust-fog-strength: "+v).replace(/--scene-dust-haze:\s*[\d.]+/,"--scene-dust-haze: "+h); if(c!==b) hit++; await x.fulfill({response:q,body:c}); });
      for (const n of Object.keys(docs)) await each(n, async()=>{ await put(n); await enter(); await page.locator(".scene canvas").waitFor(); await go(); await step(900); await shot("fog"+v+"-"+n); await page.clock.resume(); }); log.push(v+" patched "+hit); }
