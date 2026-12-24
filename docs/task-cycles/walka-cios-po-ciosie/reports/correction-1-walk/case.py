"""case.py name state frames stepMs [--extra f.js] [--min N] [--move N] [--skip ms]: plays a state with a held clock, keeps screenshots of the scene"""
import json,sys,subprocess,io,argparse
p=argparse.ArgumentParser();p.add_argument("name");p.add_argument("state");p.add_argument("frames",type=int);p.add_argument("step",type=float)
p.add_argument("--extra");p.add_argument("--min",type=int);p.add_argument("--move",type=int);p.add_argument("--skip",type=int,default=1000);p.add_argument("--reduced",action="store_true")
a=p.parse_args()
doc=io.open(f".playwright-cli/states/{a.state}.json",encoding="utf-8").read()
body=io.open(a.extra,encoding="utf-8").read() if a.extra else f'await resume(); await page.clock.runFor({a.skip}); log.push(await minute()); await run({a.frames});'
js='''async (page) => {
  const saved = %s;
  const step=%s, name=%s, min=%s, move=%s;
  await page.unroute("**/main.js").catch(()=>{});
  if(min!==null||move!==null) await page.route("**/main.js", async route => { const rs=await route.fetch(); let t=await rs.text(); const n=t.length;
    if(min!==null) t=t.replace("b9=160","b9="+min); if(move!==null) t=t.replace("u9=1.28,FS=400","u9=1.28,FS="+move);
    await route.fulfill({response:rs,body:t}); });
  await page.emulateMedia({reducedMotion:%s});
  await page.clock.install().catch(()=>{});
  await page.clock.resume().catch(()=>{});
  const put = await page.evaluate(async (saved) => {
    const current = await (await fetch("/api/saved-game")).json();
    const reply = await fetch("/api/saved-game",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({version:saved.version,basedOn:current.save?.revision??0,game:saved.game})});
    return reply.status;
  }, saved);
  await page.goto(page.url().split("#")[0]);
  await page.reload();
  await page.getByRole("link",{name:"Siedziba",exact:true}).first().click();
  const back = page.getByRole("link",{name:"Wróć do przejścia"});
  await back.waitFor();
  const t = await page.evaluate(()=>Date.now());
  await page.clock.pauseAt(new Date(t+2000));
  await back.click();
  await page.locator(".scene canvas").waitFor();
  const box = await page.locator(".scene").boundingBox();
  const shot = async (n) => { const b=await page.locator(".scene").evaluate(e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height}}); await page.screenshot({path:`.playwright-cli/shots/${name}-${String(n).padStart(3,"0")}.png`,clip:b}); };
  const minute = () => page.evaluate(()=>document.body.innerText.match(/Minuta[^\\n]*/)?.[0]);
  const log=[]; let n=0;
  const run = async (count,ms=step) => { for(let i=0;i<count;i++){ await page.clock.runFor(ms); await shot(n++); } };
  const resume = async () => page.getByRole("button",{name:"Wznów"}).first().click();
  %s
  const last = await minute();
  await page.evaluate(()=>{const b=[...document.querySelectorAll("button")].find(b=>b.firstChild?.textContent==="Kronika"); b?.click();});
  await page.clock.runFor(200);
  const text = await page.evaluate(()=>[...(document.querySelector(".chronicle-list")?.children??[])].slice(0,6).map(r=>r.innerText).join("\\n"));
  await page.clock.resume();
  return {put,box,log,last,text,n};
}''' % (doc,a.step,json.dumps(a.name),json.dumps(a.min),json.dumps(a.move),json.dumps("reduce" if a.reduced else "no-preference"),body)
f=f".playwright-cli/case.js"
io.open(f,"w",encoding="utf-8").write(js)
r=subprocess.run(f"playwright-cli --raw run-code --filename {f}",shell=True,capture_output=True)
io.open(f".runs/correction-1/{a.name}.out","wb").write(r.stdout+r.stderr)
print(a.name, r.returncode, b"\"n\"" in r.stdout)
