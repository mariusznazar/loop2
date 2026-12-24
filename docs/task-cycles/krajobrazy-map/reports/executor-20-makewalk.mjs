import { readFileSync } from "node:fs";
const [,,W,list]=process.argv, D=".runs/executor-20/states/";
const T={walk:[350,900],explore:[900],take:[500,1100,1250],miss:[1050,1150,1250],attack:[1300,1700,2300],found:[1150,1350,1900],fire:[900],still:[0,900]};
const docs=list.split(",").map((n)=>{const k=n.split("-")[1];return{n,times:T[k],still:k==="still",doc:JSON.parse(readFileSync(`${D}${n.replace("-still","-explore")}.json`,"utf8"))};});
process.stdout.write(`async (page) => {
  const W=${JSON.stringify(W)}, docs=${JSON.stringify(docs)}, log=[];
  page.setDefaultTimeout(15000);
  const press=(l)=>W==="phone"?l.tap():l.click();
  await press(page.getByRole("button",{name:"Załóż konto"}).first());
  await page.getByLabel("Adres e-mail").fill("agent"+Date.now()+"@example.test");
  await page.getByLabel("Hasło",{exact:true}).fill("probnehaslogry");
  await page.getByLabel("Powtórz hasło").fill("probnehaslogry");
  await press(page.getByRole("button",{name:"Załóż konto"}).last());
  await page.getByText("Drużyna").first().waitFor();
  await page.waitForTimeout(1500);
  let clock=false;
  for(const {n,times,still,doc} of docs){ try {
    if(clock) await page.clock.resume();
    const home=page.getByRole("link",{name:"Siedziba"}); if(await home.count()) await press(home.first());
    await page.waitForTimeout(700);
    doc.game.saveTimeMs=Date.now();
    const code=await page.evaluate(async(saved)=>{const c=await(await fetch("/api/saved-game")).json();const r=await fetch("/api/saved-game",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({version:saved.version,basedOn:c.save?.revision??0,game:saved.game})});return r.status;},doc);
    if(!clock){await page.clock.install();clock=true;}
    await page.reload();
    const back=page.getByRole("link",{name:"Wróć do przejścia"}); await back.waitFor();
    if(still) await page.evaluate(()=>{window.d=HTMLImageElement.prototype.decode;HTMLImageElement.prototype.decode=()=>Promise.reject(new Error("blocked"));});
    await page.clock.pauseAt(new Date(await page.evaluate(()=>Date.now())+60000));
    await press(back);
    const skip=page.getByRole("button",{name:"Pomiń samouczek"}); await page.clock.runFor(100); await page.waitForTimeout(300); if(await skip.count()) await press(skip);
    if(still){ await page.waitForTimeout(500); log.push(n+" still "+await page.locator(".scene .scene-still").count()); await page.locator(".scene").screenshot({path:".playwright-cli/"+W+"-"+n+"-0.png"}); await page.evaluate(()=>{HTMLImageElement.prototype.decode=window.d;}); await page.clock.runFor(3500); await page.waitForTimeout(700); }
    await page.locator(".scene canvas").waitFor();
    await press(page.locator("[data-tutorial=runResume]"));
    let at=0;
    for(const t of times.filter((t)=>t>0)){ await page.clock.runFor(t-at); at=t; await page.waitForTimeout(350); await page.locator(".scene").screenshot({path:".playwright-cli/"+W+"-"+n+"-"+t+".png"}); }
    log.push(n+" "+code);
  } catch(e){ log.push(n+" FAIL "+String(e).slice(0,300)); await page.screenshot({path:".playwright-cli/fail-"+n+".png"}); } }
  if(clock) await page.clock.resume();
  return log;
}
`);
