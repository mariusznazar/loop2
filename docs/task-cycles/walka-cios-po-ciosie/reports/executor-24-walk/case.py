import json,sys,subprocess,io
# case.py name frames stepMs [extra js file]
name,state,frames,step=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4])
extra=io.open(sys.argv[5],encoding="utf-8").read() if len(sys.argv)>5 else ""
doc=io.open(f".playwright-cli/states/{state}.json",encoding="utf-8").read()
js='''async (page) => {
  const saved = %s;
  const frames=%d, step=%d, name=%s;
  await page.clock.install().catch(()=>{});
  await page.clock.resume().catch(()=>{});
  const put = await page.evaluate(async (saved) => {
    saved.game.savedAtMs !== undefined;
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
  const shot = async (n) => page.screenshot({path:`.playwright-cli/shots/${name}-${String(n).padStart(3,"0")}.png`,clip:box});
  const minute = () => page.evaluate(()=>document.body.innerText.match(/Minuta[^\\n]*/)?.[0]);
  const log=[]; let n=0;
  const run = async (count) => { for(let i=0;i<count;i++){ await page.clock.runFor(step); await shot(n++); } };
  const resume = async () => page.getByRole("button",{name:"Wznów"}).first().click();
  %s
  const chronicle = await page.evaluate(()=>{const b=[...document.querySelectorAll("button")].find(b=>b.firstChild?.textContent==="Kronika"); b?.click(); return null;});
  await page.clock.runFor(200);
  const text = await page.evaluate(()=>[...(document.querySelector(".chronicle-list")?.children??[])].slice(0,4).map(r=>r.innerText).join("\\n"));
  const last = await minute();
  await page.clock.resume();
  return {put,box,log,last,text};
}''' % (doc,frames,step,json.dumps(name),extra or '''await resume(); await page.clock.runFor(1000); log.push(await minute()); await run(frames);''')
io.open(".playwright-cli/case.js","w",encoding="utf-8").write(js)
r=subprocess.run("playwright-cli --raw run-code --filename .playwright-cli/case.js",shell=True,capture_output=True)
io.open(f".runs/executor-24/{name}.out","wb").write(r.stdout+r.stderr)
