import { freemem } from "node:os";
import { serveDrawings } from "../../scripts/drawings.mjs";
import { chromium } from "playwright-core";
const O=".runs/review-whole/";
const end=Date.now()+200000; while(freemem()<6*2**30){ if(Date.now()>end){console.log("no 6 GB free:",(freemem()/2**30).toFixed(2));process.exit(3)} await new Promise(r=>setTimeout(r,3000)); }
console.log("free",(freemem()/2**30).toFixed(2));
const { pathToFileURL } = await import("node:url");
const server=await serveDrawings(process.cwd().replaceAll("\\","/")+"/dist/drawings/");
const url=`http://127.0.0.1:${server.address().port}/rysunki/`;
const b=await chromium.launch({headless:true,args:["--use-angle=d3d11","--enable-gpu","--ignore-gpu-blocklist"]});
try{ for(const [n,v] of [["wide",{width:1600,height:900}],["phone",{width:360,height:740}]]){const p=await b.newPage({viewport:v});const m=[];p.on("console",x=>m.push(x.text()));p.on("pageerror",x=>m.push(String(x)));await p.goto(url);await p.waitForTimeout(3500);
 const h=await p.evaluate(()=>[...document.querySelectorAll("h2,h3")].map(e=>[e.textContent,Math.round(e.getBoundingClientRect().top+scrollY)]));
 console.log(n,JSON.stringify(h),"console",JSON.stringify(m),"gaps",await p.evaluate(()=>document.body.innerText.match(/Brakuje[^\n]*/g)),"sideways",await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth));
 console.log((await p.evaluate(()=>document.body.innerText)).slice(-2500).replace(/\n+/g," / "));
 if(n==="wide"){let i=0;for(const [t,y] of h){ if(!/patyk|jag|krzak|mech|kurz|py|ognisk/i.test(t))continue; await p.evaluate(q=>scrollTo(0,q-10),y);await p.waitForTimeout(800);const a=await p.screenshot({path:`${O}page-${i++}.png`});await p.waitForTimeout(370);console.log(t,"moves",!a.equals(await p.screenshot()));}}
 await p.close();} } finally{await b.close();server.close()}
