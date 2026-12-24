// batch.mjs <pc|phone> <docs.json> <from> <to> <out dir> <times JSON by the 2nd word of the name> <frost:0|1> [dust.png]
// prints the function of `playwright-cli run-code` that sends each document and shoots the scene with the clock held.
import { readFileSync } from "node:fs";
const [, , W, file, from, to, out, times, frost, dust] = process.argv;
const all = Object.entries(JSON.parse(readFileSync(file, "utf8"))).slice(+from, +to);
const T = JSON.parse(times);
const docs = all.map(([n, doc]) => ({ n, times: T[n.split("-")[1]] ?? T.other, doc }));
process.stdout.write(`async (page) => {
  const W=${JSON.stringify(W)}, docs=${JSON.stringify(docs)}, log=[];
  
  page.setDefaultTimeout(12000);
  const press=(l)=>W==="phone"?l.tap():l.click();
  const origin=new URL(page.url()).origin;
  let patched="";
  await page.route("**/main.js*", async (route) => { const r=await route.fetch(); let b=await r.text();
    if(!${frost === "1"}) { const c=b.replace(/(cold:\\w+\\(\\w+,\\w+\\.passed\\),frost:)\\w+\\.frost/, "$10"); patched=String(c!==b); b=c; }
    await route.fulfill({ response:r, body:b }); });
  await page.unroute('**/sprites/dust.png*');
  if(${JSON.stringify(!!dust)}) await page.route('**/sprites/dust.png*', (r)=>{ patched+=' dust'; return r.fulfill({path:${JSON.stringify(dust??'')},contentType:'image/png'}); });
  const api=async (path,body)=>page.request.fetch(origin+path,{method:body?(path.includes("saved")?"PUT":"POST"):"GET",headers:{Origin:origin},...(body?{data:body}:{})});
  if((await api("/api/saved-game")).status()!==200){ const password="a password for the tests"; const email="light@example.test"; let m=await api("/api/session",{email,password}); if(!m.ok()) m=await api("/api/accounts",{email,password,passwordConfirmation:password}); log.push("account "+m.status()); }
  await page.clock.install();
  for(const {n,times,doc} of docs){ try {
    await page.goto("about:blank");
    doc.game.saveTimeMs=Date.now();
    const held=await (await api("/api/saved-game")).json();
    const put=await api("/api/saved-game",{version:doc.version,basedOn:held.save?.revision??0,game:doc.game});
    if(!put.ok()){ log.push(n+" put "+put.status()+" "+(await put.text()).slice(0,100)); continue; }
    await page.goto(origin+"/#/mapy");
    const back=page.getByRole("link",{name:"Wróć do przejścia"}); await back.waitFor();
    await page.clock.pauseAt(new Date(await page.evaluate(()=>Date.now())+60000));
    await press(back);
    await page.locator(".scene canvas").waitFor();
    await press(page.locator("[data-tutorial=runResume]"));
    let at=0;
    for(const t of times){ await page.clock.runFor(t-at); at=t; await page.waitForTimeout(250); const end=page.getByRole("dialog").getByRole("button").first(); if(t>=5000 && await end.count()) { await press(end); await page.clock.runFor(100); await page.waitForTimeout(300); } await page.locator(".scene").screenshot({path:${JSON.stringify(out)}+"/"+W+"-"+n+"-"+t+".png"}); }
  } catch(e){ log.push(n+" FAIL "+String(e).slice(0,250)); await page.screenshot({path:${JSON.stringify(out)}+"/fail-"+n+".png"}); }
    await page.clock.resume();
  }
  log.push(await page.evaluate(()=>{const c=document.querySelector(".scene canvas"); if(!c) return "no canvas"; const gl=c.getContext("webgl2"), i=gl.getExtension("WEBGL_debug_renderer_info"); return gl.getParameter(i.UNMASKED_RENDERER_WEBGL)+" still="+(document.querySelector(".scene .scene-still")!==null)+" canvas="+c.width+"x"+c.height+" page="+innerWidth;}));
  log.push("patched "+patched);
  await page.unroute("**/main.js*");
  return log;
}
`);
