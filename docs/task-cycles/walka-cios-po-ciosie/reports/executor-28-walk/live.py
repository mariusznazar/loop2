import io,sys,subprocess,json
state,secs=sys.argv[1],int(sys.argv[2])
doc=io.open(f".playwright-cli/states/{state}.json",encoding="utf-8").read()
js='''async (page) => { const saved=%s;
 await page.evaluate(async (saved) => { const c = await (await fetch("/api/saved-game")).json(); await fetch("/api/saved-game",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({version:saved.version,basedOn:c.save?.revision??0,game:saved.game})}); }, saved);
 await page.goto(page.url().split("#")[0]); await page.reload();
 await page.getByRole("link",{name:"Siedziba",exact:true}).first().click(); await page.getByRole("link",{name:"Wróć do przejścia"}).click(); await page.locator(".scene canvas").waitFor(); await page.waitForTimeout(500);
 const frames=[]; await page.screencast.start({quality:80,onFrame:({data,timestamp})=>frames.push({timestamp,data:data.toString("base64")})});
 await page.getByRole("button",{name:"Wznów"}).first().click(); await page.waitForTimeout(%d); await page.screencast.stop(); return frames; }''' % (doc,secs*1000)
io.open(".playwright-cli/live.js","w",encoding="utf-8").write(js)
r=subprocess.run("playwright-cli --raw run-code --filename .playwright-cli/live.js",shell=True,capture_output=True)
io.open(f".playwright-cli/live-{state}.json","wb").write(r.stdout); print(state,len(r.stdout))
