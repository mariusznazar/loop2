async (page) => { await page.goto("http://127.0.0.1:8941/index.html"); 
 await page.evaluate(async()=>{ await window.ready; const {S,thing}=window; const M=Object.values(S.SCENE_MAGES)[0],F=S.SCENE_FIRE,P=S.SCENE_PROPS; const props=Object.values(P).map(p=>thing(p.picture,p.place.x,p.place.y));
  window.go=(over,frame,low,t)=>{const st=window.open(over); st.draw(window.shown([...props,thing((low?F.low:F).picture,124,132,{frame}),thing(M.idle,80,136)],null,t,0),{width:672,height:304,density:1}); window.read(); st.release();};});
 for (const s of [0,.26,.7,1.2]) for (const f of [0,1,2]) { await page.evaluate(([s,f])=>go({glowStrength:s},f,false,0),[s,f]); await page.waitForTimeout(60); await page.locator("canvas").screenshot({path:`.runs/executor-31/shots/g-${s}-${f}.png`}); } return "ok"; }
