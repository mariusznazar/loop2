async (page) => { return JSON.stringify(await page.evaluate(async () => {
  await window.ready; const w = window, {S, open, thing, shown, read, px, source, context: gl, canvas} = w; const out = {};
  const d = gl.getExtension("WEBGL_debug_renderer_info"); out.renderer = gl.getParameter(d.UNMASKED_RENDERER_WEBGL);
  let st = open(); const draw = (t, g = null, density = 1, k = 2) => { st.draw(shown(t, g), {width: 336*k, height: 152*k, density}); return read(); };
  const F = S.SCENE_FIRE, M = Object.values(S.SCENE_MAGES)[0];
  const compare = (b, p, frame, x, y, k) => { const s = source(p, frame); let n = 0, darker = 0, worst = 0; const map = {}; let multi = 0;
    for (let r = 0; r < p.height; r++) for (let c = 0; c < p.width; c++) { const o = (r*p.width+c)*4; if (s[o+3] < 255) continue; const X = x+c, Y = y-p.height+r; if (X<0||X>=336||Y>=152) continue;
      for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) { const q = px(b, X*k+i, Y*k+j); n++; const dd = Math.max(s[o]-q[0], s[o+1]-q[1], s[o+2]-q[2]); if (dd > 0) { darker++; worst = Math.max(worst, dd); }
        const key = s[o]+","+s[o+1]+","+s[o+2]; const v = q.join(); if (map[key] === undefined) map[key] = v; else if (map[key] !== v) multi++; } }
    return [n, darker, worst, multi, Object.keys(map).length].join("/"); };
  out.key = "pixels/darker/worst/split colours/colours";
  for (const [k, density] of [[1,1],[2,1],[2,2],[1,3]]) { const K = k*density;
    out["full"+K] = [0,1,2,3].map(f => compare(draw([thing(F.picture, F.place.x, F.place.y, {frame: f})], null, density, k), F.picture, f, F.place.x, F.place.y, K));
    out["small"+K] = [0,1,2,3].map(f => compare(draw([thing(F.low.picture, F.place.x, F.place.y, {frame: f})], null, density, k), F.low.picture, f, F.place.x, F.place.y, K));
    out["mageDay"+K] = compare(draw([thing(M.idle, 42, 136)], null, density, k), M.idle, 0, 42, 136, K);
  }
  const snow = (b, x) => { let s=[0,0,0]; for (let i=0;i<8;i++) for (let j=0;j<8;j++) { const q=px(b,(x+i)*2,(138+j)*2); q.forEach((v,a)=>s[a]+=v/64);} return s.map(Math.round).join(); };
  const xs=[20,60,100,136,170,200,240,300];
  out.none = xs.map(x=>snow(draw([]),x)); out.full = xs.map(x=>snow(draw([thing(F.picture,124,132)]),x)); out.small = xs.map(x=>snow(draw([thing(F.low.picture,124,132)]),x)); out.dead = xs.map(x=>snow(draw([thing(F.picture,124,132,{grey:true})]),x));
  const near = draw([thing(F.picture,124,132), thing(M.idle, 80, 136)]), far = draw([thing(F.picture,124,132), thing(M.idle, 260, 136)]);
  const mean = (b,x)=>{const s=source(M.idle,0);let a=[0,0,0],n=0;for(let r=0;r<M.idle.height;r++)for(let c=0;c<M.idle.width;c++){const o=(r*M.idle.width+c)*4;if(s[o+3]<255||x+c>=336)continue;px(b,(x+c)*2,(136-M.idle.height+r)*2).forEach((v,i)=>a[i]+=v);n++;}return a.map(v=>Math.round(v/n)).join();};
  out.mageNear=mean(near,80); out.mageFar=mean(far,260);
  const first = draw([thing(M.idle,42,136)]);
  const live={T:0,P:0,F:0,B:0}; const wrap=(c,dl,key)=>{const a=gl[c].bind(gl),b=gl[dl].bind(gl); gl[c]=(...x)=>{live[key]++;return a(...x)}; gl[dl]=(...x)=>{if(x[0])live[key]--;return b(...x)};};
  st.release(); wrap("createTexture","deleteTexture","T");wrap("createProgram","deleteProgram","P");wrap("createFramebuffer","deleteFramebuffer","F");wrap("createBuffer","deleteBuffer","B");
  out.live=[]; for (let i=0;i<4;i++){ st=open(); const again=draw([thing(M.idle,42,136)]); out.same = again.every((v,i)=>v===first[i]); st.release(); out.live.push(JSON.stringify(live)); }
  st=open(); const bare = draw([]); const D = M.death;
  const dead = draw([thing(D,140,136,{grey:true,frame:D.frames-1})]); let shade=0; const ds=source(D,D.frames-1);
  for(let y=90;y<152;y++)for(let x=0;x<336;x++){const r=y-136+D.height,c=x-140; const on=r>=0&&r<D.height&&c>=0&&c<D.width&&ds[(r*D.width+c)*4+3]>0; if(!on&&px(dead,x*2,y*2)[0]<px(bare,x*2,y*2)[0]-4)shade++;} out.deadShadowPixels=shade;
  out.err=gl.getError(); out.failed=w.failed; return out; }), null, 1); }
