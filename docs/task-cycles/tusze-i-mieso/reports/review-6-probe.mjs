import {execFileSync} from "node:child_process"; import {readFileSync,readdirSync,writeFileSync} from "node:fs";
const show=(r,p)=>execFileSync("git",["show",`${r}:${p}`],{encoding:"utf8"});
const md=show("ac2173278",".claude/skills/loop2-scene-art/reserved_icons.md");
const names=["wolf-carcass","bear-carcass","meat","dried-meat"];
const parse=(s)=>{const g={};let extra=s.trim().replace('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges">',"").replace("</svg>","").replace(/<path fill="(#[0-9a-f]{6})" d="([^"]*)"\/>/g,(_,c,d)=>{const rest=d.replace(/M(\d+) (\d+)h(\d+)v1h-(\d+)z/g,(_,x,y,w,b)=>{if(w!==b)throw 1;for(let i=0;i<+w;i++){const k=[+x+i,+y];if(k[0]>15||k[1]>15||g[k])throw Error("sq "+k);g[k]=c}return""});if(rest)throw Error("path "+rest);return""});if(extra)throw Error("extra "+extra);return g};
const blocks=md.split(/^### /m).slice(1);
blocks.forEach((b,i)=>{const pal=Object.fromEntries([...b.matchAll(/`(\S)` `(#\w+)`/g)].map(m=>[m[1],m[2]]));const rows=b.split("```text")[1].split("```")[0].trim().split(/\r?\n/);const g=parse(show("HEAD",`assets/icons/${names[i]}.svg`));let n=0,bad=0;for(let y=0;y<16;y++)for(let x=0;x<16;x++){const e=rows[y][x]==="."?undefined:pal[rows[y][x]];if(e)n++;if(g[ [x,y]]!==e)bad++}console.log(b.split("\n")[0],names[i],rows.length,"squares",n,"differ",bad)});
const old=execFileSync("git",["ls-tree","--name-only","ac2173278","assets/icons/"],{encoding:"utf8"}).trim().split("\n").filter(f=>f.endsWith(".svg"));const cols=new Set(old.flatMap(f=>readFileSync(f,"utf8").match(/#[0-9a-f]{6}/g)??[]));
for(const n of [...names,"cleaver"]){const s=show("HEAD",`assets/icons/${n}.svg`);console.log(n,"new colours",[...new Set(s.match(/#[0-9a-f]{6}/g))].filter(c=>!cols.has(c)),"non-ASCII",/[^\x0a\x20-\x7e]/.test(s))}
const c=parse(show("HEAD","assets/icons/cleaver.svg"));const open=[];for(const k in c){if(c[k]==="#17110d")continue;const[x,y]=k.split(",").map(Number);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(!c[ [x+a,y+b]])open.push(k)}console.log("cleaver squares without dark edge",open);
const uri=n=>"data:image/svg+xml;base64,"+Buffer.from(readFileSync(`assets/icons/${n}.svg`)).toString("base64");
const css=readFileSync("src/browser/tokens.css","utf8");const pl=n=>css.match(new RegExp(`--plate-${n}: (#\\w+)`))[1];
const im=(n,s,p)=>`<span style="display:inline-block;margin:6px;padding:${p?s/8:0}px;background:${p?pl(p):"transparent"};line-height:0"><img src="${uri(n)}" width=${s} height=${s}></span>`;
const has=n=>readdirSync("assets/icons").includes(n+".svg");
const acts=["cleaver",...process.argv.slice(2)].filter(has);const things=[...names,"dried-berry","hide","wolf-hide","fur","bear-fur"].filter(has);console.log(acts,things);
let h="";for(const s of [96,32,16])h+=`<div>${acts.map(n=>im(n,s,"fire")).join("")}</div><div>${things.map(n=>im(n,s)).join("")}</div>`;
writeFileSync(".runs/review-6/p.html",`<body style="background:#241f1b;margin:8px">${h}`);
const {chromium}=await import("playwright-core");let b;for(const ch of["chrome","msedge"])try{b=await chromium.launch({channel:ch});break}catch(e){}
const p=await b.newPage({viewport:{width:1500,height:900}});await p.goto("file:///"+process.cwd().replaceAll("\\","/")+"/.runs/review-6/p.html");await p.screenshot({path:".runs/review-6/p.png"});await b.close();
