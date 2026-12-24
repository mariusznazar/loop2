import {readPicture} from "../../.claude/skills/loop2-scene-art/image.mjs";
const V="assets/sprite-variants/things/",S="assets/sprites/",K="../krajobrazy-map/assets/sprites/";
const px=(p,x,y)=>[...p.data.subarray((y*p.width+x)*4,(y*p.width+x)*4+4)];
const hx=c=>"#"+c.slice(0,3).map(v=>v.toString(16).padStart(2,"0")).join("");
const lin=v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;};
const lum=c=>.2126*lin(c[0])+.7152*lin(c[1])+.0722*lin(c[2]);
const cr=(a,b)=>{const [x,y]=[lum(a),lum(b)].sort((p,q)=>q-p);return (x+.05)/(y+.05);};
const cols=(p,x0=0,w=p.width)=>{const m=new Map();for(let y=0;y<p.height;y++)for(let x=x0;x<x0+w;x++){const c=px(p,x,y);if(c[3]){if(c[3]!==255)throw Error("alpha");m.set(hx(c),(m.get(hx(c))??0)+1);}}return m;};
const present={stick:"sticks.png",berry:"berry-bush.png",moss:"moss.png"};
const box=(p,x0=0,w=p.width)=>{let l=99,r=-1,t=99,b=-1,n=0;for(let y=0;y<p.height;y++)for(let x=0;x<w;x++)if(px(p,x0+x,y)[3]){n++;l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);}return {l,r,t,b,n};};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
// share of filled pixels with the very colour the present picture has at the same place, centres aligned
const same=(p,q,n=1,m=1)=>{const w=p.width/n,W=q.width/m,ox=Math.round((W-w)/2),oy=q.height-p.height;let a=0,k=0;for(let y=0;y<p.height;y++)for(let x=0;x<w;x++){const c=px(p,x,y);if(!c[3])continue;k++;const X=x+ox,Y=y+oy;if(X>=0&&X<W&&Y>=0&&Y<q.height&&hx(px(q,X,Y))===hx(c)&&px(q,X,Y)[3])a++;}return `${a}/${k}`;};
for(const k of Object.keys(present))for(const n of [0,1,2,3]){const q=readPicture(S+present[k]);const p=n?readPicture(V+`${k}/${n}/picture.png`):q;const b=box(p);const c=[...cols(p).keys()],qc=cols(q);
 console.log(k,n||"present",`${p.width}x${p.height}`,`figure ${b.r-b.l+1}x${b.b-b.t+1}`,`pixels ${b.n}`,`colours ${c.length} shared ${n?c.filter(x=>qc.has(x)).length:"-"} samepx ${n?same(p,q):"-"}`);}
for(const n of [0,1,2,3]){const q=readPicture(S+"dust.png"),p=n?readPicture(V+`dust/${n}/picture.png`):q,f=p.width/16;console.log("dust",n||"present",`frames ${f}`,Array.from({length:f},(_,i)=>{const b=box(p,i*16,16);return `${b.r-b.l+1}x${b.b-b.t+1}(${b.n})`;}).join(" "),n?`shared ${[...cols(p).keys()].filter(x=>cols(q).has(x)).length} samepx ${same(p,q,f,8)}`:"", "ms/frame",(300/f).toFixed(1));}
const ember=c=>lin(c[0])>=5*Math.max(lin(c[1]),lin(c[2]));
const FL=new Set(["#a81614","#e24a18","#f59328","#ffd65c"]);
for(const n of [0,1,2,3]){const F=readPicture(n?V+`campfire/${n}/full.png`:S+"fire.png"),L=readPicture(n?V+`campfire/${n}/low.png`:S+"fire-small.png");const o=[];let bad=0,moving=0;
 for(let f=0;f<4;f++){let ef=0,el=0,ff=0,fl=0;for(let y=0;y<32;y++)for(let x=0;x<32;x++){const a=px(F,f*32+x,y),b=px(L,f*32+x,y);if(a[3]&&ember(a))ef++;if(b[3]&&ember(b))el++;if(n){if(FL.has(hx(a))&&a[3])ff++;if(FL.has(hx(b))&&b[3])fl++;if((hx(a)!==hx(b)||a[3]!==b[3])&&(!FL.has(hx(a))||(b[3]&&FL.has(hx(b)))))bad++;
   const b0=px(L,x,y);if(!FL.has(hx(b))&&!FL.has(hx(b0))&&(hx(b)!==hx(b0)||b[3]!==b0[3]))moving++;}}o.push(`embers ${ef}/${el}`+(n?` flame ${ff}/${fl}`:""));}
 const shared=n?[...cols(F).keys()].filter(x=>cols(readPicture(S+"fire.png")).has(x)).length:"-";
 console.log("campfire",n||"present",`${F.width/4}x${F.height}`,o.join("; "),`wrong-cut ${bad} base-moves ${moving} new-colours-in-low ${[...cols(L).keys()].filter(x=>!cols(F).has(x)).length} shared ${shared} samepx ${n?same(F,readPicture(S+"fire.png"),4,4):"-"}`);
 const holes=[];if(n)for(let y=0;y<32;y++)for(let x=0;x<32;x++){let c=false;for(let f=0;f<4;f++)if(!px(L,f*32+x,y)[3])c=true;if(c){let l=0,r=0;for(let i=0;i<x;i++)l||=px(L,i,y)[3];for(let i=x+1;i<32;i++)r||=px(L,i,y)[3];if(l&&r)holes.push(`${x},${y}`);}}
 if(n)console.log("  clear pixels between filled ones in low:",holes.length,holes.slice(0,30).join(" "));}
// contrast of the dust, before the light: median colour of the ground band, and the main colours of what stands by
const median=(p,x0,y0,w,h)=>[0,1,2].map(i=>{const a=[];for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++)a.push(px(p,x,y)[i]);return a.sort((q,r)=>q-r)[a.length>>1];});
const G={};for(const f of ["forest","edge","deep","pack","clearcut","wasteland","den","lair","ravine","dead-zone","slope","ridge"])G[f]=median(readPicture((K+f+"-scene.png")),60,124,150,14);G["edge, grass"]=median(readPicture(K+"edge-scene.png"),250,95,60,10);G["lair, litter"]=median(readPicture(K+"lair-scene.png"),60,117,60,6);
const main=(f,n=1)=>{const p=readPicture(f);return [...cols(p,0,p.width/n)].sort((a,b)=>b[1]-a[1]).slice(0,4).map(e=>rgb(e[0]));};
const P={"sticks now":main(S+"sticks.png"),"stick 1":main(V+"stick/1/picture.png"),"stick 2":main(V+"stick/2/picture.png"),"stick 3":main(V+"stick/3/picture.png"),"bush now":main(S+"berry-bush.png"),"berry 1":main(V+"berry/1/picture.png"),"berry 2":main(V+"berry/2/picture.png"),"berry 3":main(V+"berry/3/picture.png"),"moss now":main(S+"moss.png"),"moss 1":main(V+"moss/1/picture.png"),"moss 2":main(V+"moss/2/picture.png"),"moss 3":main(V+"moss/3/picture.png"),fibre:main(S+"dry-grass.png"),stone:main(S+"stones.png"),mushroom:main(S+"mushrooms.png"),herb:main(S+"herb.png"),mage:main(S+"mage-idle.png",4),craftsman:main(S+"craftsman-idle.png",4),wolf:main(S+"wolf-idle.png"),bear:main(S+"bear-idle.png"),fox:main(S+"fox-idle.png")};
const rim={now:"#352b28",own:"#4c3b32"},core={now:"#88673f",own:"#cbbca8"},lit={now:"#88673f",own:"#eee4d3"};
console.log("\nground: colour | own rim, body, lit | present rim, body");
for(const [k,c] of Object.entries(G))console.log(k,hx(c),"|",...["own"].flatMap(w=>[rim[w],core[w],lit[w]]).map(h=>cr(rgb(h),c).toFixed(2)),"|",cr(rgb(rim.now),c).toFixed(2),cr(rgb(core.now),c).toFixed(2));
console.log("\nbeside: four commonest colours | contrast of own rim / body / lit to each");
for(const [k,l] of Object.entries(P))console.log(k,l.map(hx).join(" "),"|",[rim.own,core.own,lit.own].map(h=>l.map(c=>cr(rgb(h),c).toFixed(1)).join(" ")).join(" / "));
