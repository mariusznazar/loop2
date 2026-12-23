// node mk.mjs <states.json> <out.js> <mode> : builds the session script
import {readFileSync,writeFileSync} from "node:fs";
const [,,src,out,prefix,filter]=process.argv;
let states=JSON.parse(readFileSync(src)); if(filter)states=states.filter(s=>new RegExp(filter).test(s.name));
writeFileSync(out,`async (page) => {
 const states=${JSON.stringify(states)}; const prefix=${JSON.stringify(prefix)}; const log=[];
 await page.clock.install();
 for(const s of states){ try{
  await page.getByRole("link",{name:"Siedziba",exact:true}).first().click(); await page.waitForTimeout(300);
  const put=await page.evaluate(async(s)=>{const c=await(await fetch("/api/saved-game")).json();const r=await fetch("/api/saved-game",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({version:s.version,basedOn:c.save?.revision??0,game:s.game})});return r.status},s);
  await page.evaluate(()=>console.log("--- reload ---")); await page.reload();
  const back=page.getByRole("link",{name:"Wróć do przejścia"}); await back.waitFor({timeout:8000});
  await back.click(); await page.locator(".scene canvas").waitFor({timeout:8000});
  await page.waitForTimeout(600);
  await page.clock.pauseAt(new Date(await page.evaluate(()=>Date.now())+1500));
  const read=()=>page.evaluate(()=>{const b=e=>{const r=e.getBoundingClientRect();return [r.left,r.right,r.top,r.bottom].map(v=>Math.round(v*10)/10)};const q=x=>document.querySelector(x);const gl=q(".scene canvas")?.getContext("webgl2");const i=gl?.getExtension("WEBGL_debug_renderer_info");
   return {card:gl?gl.getParameter(i.UNMASKED_RENDERER_WEBGL):null,still:!!q(".scene .scene-still"),canvas:q(".scene canvas")&&b(q(".scene canvas")),badge:q(".scene-badge")&&b(q(".scene-badge")),words:q(".scene-badge-words")?.textContent,flight:q(".scene-flight-plaque")&&b(q(".scene-flight-plaque")),min:document.body.innerText.match(/Minuta[^\\n]*/)?.[0],warn:document.body.innerText.includes("Zapis był"),wide:document.documentElement.scrollWidth>innerWidth}});
  const resume=page.getByRole("button",{name:"Wznów"}); await resume.click();
  const shot=async(t)=>{await page.waitForTimeout(260);await page.locator(".scene").screenshot({path:".runs/author/shots/"+prefix+s.name+"-"+t+".png"});};
  await page.clock.runFor(1000); await shot("bend"); const bend=await read();
  if(s.name.includes("mage-hit")) await page.screenshot({path:".runs/author/shots/"+prefix+s.name+"-page.png"});
  await page.clock.runFor(1050); await shot("end1"); const e1=await read();
  await page.clock.runFor(150); await shot("end2"); const e2=await read();
  await page.clock.runFor(200); await shot("end3");
  await page.clock.runFor(1500); const later=await read();
  await page.clock.resume();
  log.push({name:s.name,put,bend,e1f:e1.flight,e2f:e2.flight,e1min:e1.min,later:later.min,laterWords:later.words});
 }catch(e){log.push({name:s.name,error:String(e).slice(0,300)});try{await page.clock.resume()}catch{}}}
 return log;
}`);
