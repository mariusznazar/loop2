    // one kind blocked, on its own map, then another kind; then the browser that cannot draw; then the loss
    const r={}, [a,b]=Object.keys(docs), files="**/sprites/slope-*";
    const asked=[]; page.on("request",(q)=>{ const m=q.url().match(/sprites\/([^?]*)/); if(m && !q.url().startsWith("data")) asked.push(m[1]); });
    await page.route(files,(x)=>x.abort());
    await put(a); await enter(false); await page.waitForTimeout(1500); r.beforeRetry=await read(); await page.waitForTimeout(4000); r.afterRetry=await read(); await shot("blocked-page",true); r.askedSlope=[...new Set(asked)].filter((f)=>!/^mage|^craft|^wolf|^bear|^fox/.test(f)); asked.length=0;
    await page.unroute(files);
    await press(page.getByRole("link",{name:"Siedziba"}).first()); await page.waitForTimeout(400); await press(page.getByRole("link",{name:"Wróć do przejścia"})); await page.waitForTimeout(1500); r.nextEntry=await read();
    await page.route(files,(x)=>x.abort()); asked.length=0; await put(b); await enter(false); await page.waitForTimeout(1500); r.otherKind=await read(); r.askedOther=[...new Set(asked)].filter((f)=>!/^mage|^craft|^wolf|^bear|^fox/.test(f)); await page.unroute(files);
    // no jump of the still on return
    await press(page.getByRole("link",{name:"Siedziba"}).first()); await page.waitForTimeout(300); await page.evaluate(()=>{ window.seen=[]; new MutationObserver(()=>window.seen.push(document.querySelector(".scene .scene-still")!==null)).observe(document.body,{childList:true,subtree:true}); }); await press(page.getByRole("link",{name:"Wróć do przejścia"})); await page.waitForTimeout(800); r.stillOnReturn=await page.evaluate(()=>window.seen.some(Boolean));
    // context lost and back
    await page.evaluate(()=>{ window.l=document.querySelector(".scene canvas").getContext("webgl2").getExtension("WEBGL_lose_context"); window.l.loseContext(); }); await page.waitForTimeout(500); r.lost=await read(); await page.evaluate(()=>window.l.restoreContext()); await page.waitForTimeout(700); r.restored=await read();
    // a browser with no WebGL
    await page.addInitScript(()=>{ const g=HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext=function(k,...x){ return /webgl/.test(k)?null:g.call(this,k,...x); }; });
    for (const n of [a,b]) { await put(n); await enter(false); await page.waitForTimeout(1200); r["noWebgl-"+n]=await read(); await shot("nowebgl-"+n,true); }
    log.push(JSON.stringify(r,null,1));
