async (page) => { const out={}; await page.goto("http://127.0.0.1:8941/index.html");
 Object.assign(out, await page.evaluate(async()=>{ await window.ready; const r={}; const {S,thing,open,px,look}=window; const M=Object.values(S.SCENE_MAGES)[0],F=S.SCENE_FIRE,P=S.SCENE_PROPS; const props=Object.values(P).map(p=>thing(p.picture,p.place.x,p.place.y));
  const day=[...props,thing(M.idle,144,136),thing(S.SCENE_CREATURES.wolf.idle,230,136)]; const fire=(f,low)=>[...props,thing((low?F.low:F).picture,124,132,{frame:f}),thing(M.idle,96,136)];
  const raw=(over,things,t=0,c=0,k=2)=>{const st=open(over); st.draw(window.shown(things,null,t,c),{width:336*k,height:152*k,density:1}); const b=window.read(); st.release(); return b;}; window.raw=raw; window.day=day;
  const eo=v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4}; const Y=(b,o)=>.2126*eo(b[o])+.7152*eo(b[o+1])+.0722*eo(b[o+2]);
  const none={cool:{colour:0,opacity:0},warm:{colour:0,opacity:0}};
  // tint keeps luminance
  const bare=raw({tint:none},day); const at=(x,y)=>((303-y)*672+x)*4;
  for(const t of [0,.4,.8,1]){ const b=raw({},day,t); let s=0,s0=0; for(let y=0;y<16;y++)for(let x=0;x<16;x++){const o=at(460+x,266+y); s+=Y(b,o); s0+=Y(bare,o);} let worst=0; for(let o=0;o<b.length;o+=4){worst=Math.max(worst,Math.abs(Y(b,o)-Y(bare,o)));} r["lum"+t]=[(s/s0).toFixed(4),"worst abs "+worst.toFixed(4)+" snow "+px(b,460,270)]; }
  r.bareSnow=px(bare,460,270).join();
  // glow
  const diff=(a,b)=>{let n=0,x0=1e9,x1=-1,y0=1e9,y1=-1,m=0;for(let y=0;y<304;y++)for(let x=0;x<672;x++){const o=at(x,y);const e=Math.max(Math.abs(a[o]-b[o]),Math.abs(a[o+1]-b[o+1]),Math.abs(a[o+2]-b[o+2]));if(e){n++;m=Math.max(m,e);x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}}return [n,"max",m,"x",x0/2,x1/2,"y",y0/2,y1/2].join(" ");};
  r.glowDay=diff(raw({glowStrength:0},day),raw({glowStrength:50},day));
  r.glowOut=diff(raw({glowStrength:0},[...props,thing(F.picture,124,132,{grey:true})]),raw({glowStrength:50},[...props,thing(F.picture,124,132,{grey:true})]));
  for(const f of [0,1,2,3]) {r["glowFull"+f]=diff(raw({glowStrength:0},fire(f)),raw({glowStrength:50},fire(f))); r["glowLow"+f]=diff(raw({glowStrength:0},fire(f,1)),raw({glowStrength:50},fire(f,1)));}
  r.glowWarm=diff(raw({glowStrength:0},day,1),raw({glowStrength:50},day,1));
  r.blur=diff(raw({blurStrength:0},day),raw({},day)); r.blurHuge=diff(raw({blurStrength:0},day),raw({blurStrength:20},day));
  // failure
  const g=window.context, keep=g.checkFramebufferStatus; g.checkFramebufferStatus=()=>g.FRAMEBUFFER_UNSUPPORTED; try{raw({},day);r.fail="no error"}catch(e){r.fail=e.name+": "+e.message} g.checkFramebufferStatus=keep; r.after=diff(raw({},day),raw({},day)); r.err=g.getError(); r.failed=window.failed.join();
  // tint way
  const way=window.tintWay(look.tint); r.way=[0,.1,.25,.4,.5,.65,.8,.9,1].map(s=>{const {colour:c,opacity:o}=way(s);return [s,...[c.r,c.g,c.b].map(v=>Math.round(v*255)),+o.toFixed(3)]}); return r; }));
 // color-mix in the browser, and the old rule of the cold layer over the finished picture
 const shares=out.way.map(w=>w[0]);
 await page.evaluate((shares)=>{document.body.innerHTML='<div id=mix style="display:flex">'+shares.map(s=>`<i style="width:20px;height:20px;background:color-mix(in oklch,var(--scene-tint-cool),var(--scene-tint-warm) ${s*100}%)"></i>`).join("")+"</div>";},shares);
 const dec=async(buf)=>page.evaluate(async(b64)=>{const i=new Image();i.src="data:image/png;base64,"+b64;await i.decode();const c=document.createElement("canvas");c.width=i.width;c.height=i.height;const g=c.getContext("2d");g.drawImage(i,0,0);const d=g.getImageData(0,0,i.width,i.height);window.dec=d;return [i.width,i.height]},buf.toString("base64"));
 await dec(await page.locator("#mix").screenshot()); out.mix=await page.evaluate((n)=>Array.from({length:n},(_,k)=>{const o=(10*window.dec.width+k*20+10)*4;return Array.from(window.dec.data.slice(o,o+3)).join()}),shares.length); out.mixDiff=out.way.map((w,k)=>Math.max(...out.mix[k].split(",").map((v,i)=>Math.abs(v-w[i+1]))));
 for(const t of [0,.8]) for(const c of [1,.5]){ await page.evaluate(([t,c])=>{ const put=(b)=>{const k=document.createElement("canvas");k.width=672;k.height=304;const g=k.getContext("2d");const d=g.createImageData(672,304);for(let y=0;y<304;y++)d.data.set(b.subarray((303-y)*672*4,(304-y)*672*4),y*672*4);g.putImageData(d,0,0);return k;};
   window.mine=raw({},day,t,c); const under=put(raw({},day,t,0)); document.body.innerHTML='<div id=old style="position:relative;isolation:isolate;width:672px;height:304px"></div>'; const box=document.getElementById("old"); under.style.cssText="position:absolute;inset:0;width:672px;height:304px"; box.append(under); const l=document.createElement("div"); l.style.cssText=`position:absolute;inset:0;background:var(--scene-chill);opacity:calc(var(--scene-chill-opacity)*${c});mix-blend-mode:color`; box.append(l); },[t,c]); await page.waitForTimeout(100);
   await dec(await page.locator("#old").screenshot()); out["cold t"+t+" c"+c]=await page.evaluate(()=>{let m=0,h={};for(let y=0;y<304;y++)for(let x=0;x<672;x++){const o=(y*672+x)*4,q=((303-y)*672+x)*4;const e=Math.max(...[0,1,2].map(i=>Math.abs(window.dec.data[o+i]-window.mine[q+i])));h[e]=(h[e]||0)+1;}return h;}); }
 return out; }
