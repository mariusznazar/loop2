// run.mjs <pc|phone> <scenario file> <docs,comma> : the function of `playwright-cli run-code`
import { readFileSync } from "node:fs";
const [, , W, scenario, names] = process.argv;
const all = JSON.parse(readFileSync(".runs/executor-26/states.json", "utf8"));
const docs = Object.fromEntries((names ? names.split(",") : []).map((n) => { if (!all[n]) throw new Error("no " + n); return [n, all[n]]; }));
process.stdout.write(`async (page) => {
  const W=${JSON.stringify(W)}, docs=${JSON.stringify(docs)}, log=[], OUT=".runs/executor-26/shots/"+W+"-";
  page.setDefaultTimeout(12000);
  const press=(l)=>W==="phone"?l.tap():l.click();
  const origin=new URL(page.url()).origin;
  const api=async(path,body)=>page.request.fetch(origin+path,{method:body?(path.includes("saved")?"PUT":"POST"):"GET",headers:{Origin:origin},...(body?{data:body}:{})});
  if((await api("/api/saved-game")).status()!==200){ const password="a password for the tests", email="walk@example.test"; let m=await api("/api/session",{email,password}); if(!m.ok()) m=await api("/api/accounts",{email,password,passwordConfirmation:password}); log.push("account "+m.status()); }
  const put=async(n)=>{ await page.goto("about:blank"); const doc=structuredClone(docs[n]); doc.game.saveTimeMs=Date.now(); const held=await(await api("/api/saved-game")).json(); const r=await api("/api/saved-game",{version:doc.version,basedOn:held.save?.revision??0,game:doc.game}); if(!r.ok()) throw new Error(n+" put "+r.status()+" "+(await r.text()).slice(0,200)); };
  let clock=false;
  const hold=async()=>{ if(!clock){ await page.clock.install(); clock=true; } else await page.clock.resume(); };
  const enter=async(held=true)=>{ await page.goto(origin+"/#/mapy"); const back=page.getByRole("link",{name:"Wróć do przejścia"}); await back.waitFor(); if(held) await page.clock.pauseAt(new Date(await page.evaluate(()=>Date.now())+60000)); await press(back); };
  const go=()=>press(page.locator("[data-tutorial=runResume]"));
  const step=async(ms)=>{ await page.clock.runFor(ms); await page.waitForTimeout(300); };
  const shot=(n,full)=>(full?page:page.locator(".scene")).screenshot({path:OUT+n+".png"});
  const read=()=>page.evaluate(()=>{ const c=document.querySelector(".scene canvas"); let gpu=null; if(c){ const gl=c.getContext("webgl2"); const i=gl&&gl.getExtension("WEBGL_debug_renderer_info"); gpu=i?gl.getParameter(i.UNMASKED_RENDERER_WEBGL):null; } return { canvas: !!c, gpu, still: document.querySelector(".scene .scene-still")!==null, note:[...document.querySelectorAll(".scene-note")].map((e)=>e.textContent), width: innerWidth, scene: document.querySelector(".scene")?.getBoundingClientRect().toJSON() }; });
  const each=async(n,f)=>{ try{ await f(); }catch(e){ log.push(n+" FAIL "+String(e).slice(0,300)); await page.screenshot({path:OUT+"fail-"+n+".png"}); } };
  try {
${readFileSync(scenario, "utf8")}
  } finally { if(clock) await page.clock.resume(); }
  return log;
}
`);
