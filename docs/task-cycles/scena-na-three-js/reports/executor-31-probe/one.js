async (page) => { const R={}; const shots=".runs/executor-31/shots/";
 const setup = (tag)=>page.evaluate(async()=>{ await window.ready; const {S,thing,open}=window; const g=window.context, d=g.getExtension("WEBGL_debug_renderer_info"); 
   const M=Object.values(S.SCENE_MAGES)[0],F=S.SCENE_FIRE,P=S.SCENE_PROPS; const props=Object.values(P).map(p=>thing(p.picture,p.place.x,p.place.y));
   const glow={x:150,y:148,width:51,height:56,lying:false};
   window.acts={ day:[[...props,thing(M.idle,144,136)],null], fire0:[[...props,thing(F.picture,124,132),thing(M.idle,80,136)],null], fire1:[[...props,thing(F.picture,124,132,{frame:1}),thing(M.idle,80,136)],null], fire2:[[...props,thing(F.picture,124,132,{frame:2}),thing(M.idle,80,136)],null], low0:[[...props,thing(F.low.picture,124,132),thing(M.idle,80,136)],null], out:[[...props,thing(F.picture,124,132,{grey:true}),thing(M.idle,80,136)],null], ot:[[...props,thing(M.idle,144,136)],glow]};
   window.raw=(over,act,t=0,c=0,k=2)=>{const st=open(over); st.draw(window.shown(...window.acts[act],t,c),{width:336*k,height:152*k,density:1}); const b=window.read(); st.release(); return b;};
   return g.getParameter(d.UNMASKED_RENDERER_WEBGL)+" "+window.failed.join(); });
 await page.goto("http://127.0.0.1:8941/base.html"); R.base=await setup();
 const base=await page.evaluate(()=>Object.fromEntries(Object.keys(acts).map(a=>[a,Array.from(raw({},a))])));
 await page.goto("http://127.0.0.1:8941/index.html"); R.head=await setup();
 R.same=await page.evaluate((base)=>{const t={cool:{colour:0,opacity:0},warm:{colour:0,opacity:0}}; const o={}; for(const a in base){const b=raw({tint:t,glowStrength:0,blurStrength:0},a); let n=0,m=0; for(let i=0;i<b.length;i++){const e=Math.abs(b[i]-base[a][i]); if(e>1)n++; m=Math.max(m,e);} o[a]=n+"/"+m;} return o;},base);
 for(const [n,a,t,c] of [["day0","day",0,0],["day1","day",1,0],["fire0","fire0",0,0],["fire1","fire1",0,0],["fire2","fire2",0,0],["low0","low0",0,0],["fireW","fire0",.8,0],["cold","day",0,1],["ot","ot",0,0]]){ await page.evaluate(([a,t,c])=>{raw({},a,t,c)},[a,t,c]); await page.waitForTimeout(80); await page.locator("canvas").screenshot({path:shots+"p-"+n+".png"}); }
 R.failed=await page.evaluate(()=>failed.join()+" err "+context.getError());
 return R; }
