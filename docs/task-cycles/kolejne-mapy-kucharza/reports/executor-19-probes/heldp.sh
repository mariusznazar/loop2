# held.sh <layout tag> <dir of states> <state...>: run going, clock held, 2300 ms after „Wznów”
L=$1; D=$2; shift 2; X=$(cat .runs/executor-19/X.txt)
for n in "$@"; do cp $D/$n.json .runs/executor-19/_held.json 
sh .runs/executor-19/send.sh _held >/dev/null
cat > .playwright-cli/held.js <<Y
async (page) => { const X=$X;
 await page.clock.install({time:new Date(X+1000)}).catch(()=>{}); await page.evaluate(()=>{location.hash="#/"}); await page.evaluate(()=>console.log("--- reload ---")); await page.reload();
 await page.locator(".game-view").waitFor(); await page.clock.pauseAt(new Date(X+60000));
 await page.evaluate(()=>{location.hash="#/postac/1/przejscie"}); await page.clock.runFor(100); await page.locator(".scene canvas").waitFor(); await page.clock.runFor(200);
 const b=page.getByRole("button",{name:"Wznów"}); await b.click({noWaitAfter:true}); await page.clock.runFor(2300); await page.mouse.move(0,0); await page.waitForTimeout(500);
 await page.evaluate(()=>{const s=document.querySelector(".scene");scrollTo(0,s.getBoundingClientRect().top+scrollY-12)}); await page.waitForTimeout(200); await page.screenshot({path:".playwright-cli/$n-$L.png"}); await page.locator(".scene").screenshot({path:".playwright-cli/$n-$L-scene.png"});
 const r=await page.evaluate(()=>[performance.now(),document.querySelector(".scene .scene-still")!==null,document.querySelector(".fed-row, [class*=fed]")?.innerText.replace(/\n+/g," · ")].join(" | "));
 await page.clock.resume(); return r; }
Y
playwright-cli close >/dev/null; sh .runs/executor-19/reopen.sh; echo "$n: $(playwright-cli --raw run-code --filename .playwright-cli/held.js)"; done
