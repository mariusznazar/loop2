async (page) => { const r = {}; for (const name of ["base.html", "index.html"]) { await page.goto("http://127.0.0.1:8931/" + name); r[name] = await page.evaluate(async () => {
  await window.ready; const {S, open, thing, shown, read, px, source, context: gl, canvas} = window; const out = {};
  const sizes = new Map(); let bound = null; const live = {T:0,F:0,P:0,B:0,R:0,V:0}; const wrap=(c,dl,key)=>{const a=gl[c].bind(gl),b=gl[dl].bind(gl); gl[c]=(...x)=>{live[key]++;const o=a(...x); if(key==="T")sizes.set(o,"?"); return o}; gl[dl]=(...x)=>{if(x[0]){live[key]--; sizes.delete(x[0]);}return b(...x)};};
  const bt=gl.bindTexture.bind(gl); gl.bindTexture=(t,x)=>{bound=x;bt(t,x)}; const ts=gl.texStorage2D.bind(gl); gl.texStorage2D=(...a)=>{sizes.set(bound,a[3]+"x"+a[4]);ts(...a)};
  wrap("createTexture","deleteTexture","T");wrap("createProgram","deleteProgram","P");wrap("createFramebuffer","deleteFramebuffer","F");wrap("createBuffer","deleteBuffer","B");wrap("createRenderbuffer","deleteRenderbuffer","R");wrap("createVertexArray","deleteVertexArray","V");
  const M = Object.values(S.SCENE_MAGES)[0], C = S.SCENE_CREATURES; out.live=[];
  const size={width:672,height:304,density:1};
  for (let i=0;i<3;i++){ const st=open(); st.draw(shown([thing(M.idle,42,136)]),size); if(i===0) out.during=[...sizes.values()].join(); st.release(); out.live.push(JSON.stringify(live)); }
  out.left=[...sizes.values()].join();
  const st=open(); const draw=t=>{st.draw(shown(t),size);return read()}; const bare=draw([]);
  const shade=(p,frame,x,y,o={})=>{const b=draw([thing(p,x,y,{frame,...o})]),s=source(p,frame);let n=0,top=p.height;for(let r=0;r<p.height;r++)for(let c=0;c<p.width;c++)if(s[(r*p.width+c)*4+3]>0)top=Math.min(top,r);
    for(let Y=80;Y<152;Y++)for(let X=0;X<336;X++){const r=Y-y+p.height,c=X-x;if(r>=0&&r<p.height&&c>=0&&c<p.width&&s[(r*p.width+c)*4+3]>0)continue;if(px(b,X*2,Y*2)[0]<px(bare,X*2,Y*2)[0]-4)n++;}return {shade:n,tall:p.height-top};};
  out.idle=shade(M.idle,0,140,136); out.death=[...Array(M.death.frames).keys()].map(f=>shade(M.death,f,140,136,{grey:true})); out.wolf=shade(C.wolf.idle,0,200,136); out.wolfDead=shade(C.wolf.death,3,200,136); out.bear=shade(C.bear.idle,0,200,140); out.fox=shade(C.fox.idle,0,200,152);
  draw([thing(M.death,140,136,{grey:true,frame:M.death.frames-1}), thing(C.wolf.idle,230,136), thing(S.SCENE_PROPS.stick.picture,80,132)]); out.canvas=canvas.toDataURL(); return out; }); if (name==="index.html") await page.locator("canvas").screenshot({path:".runs/review-30/dead.png"}); delete r[name].canvas; } return JSON.stringify(r); }
