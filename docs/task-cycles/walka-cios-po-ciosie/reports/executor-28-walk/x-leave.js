await resume(); await page.clock.runFor(2600); await run(2);
await page.getByRole("link",{name:"Siedziba",exact:true}).first().click(); await page.clock.runFor(700);
await page.getByRole("link",{name:"Wróć do przejścia"}).click(); await page.locator(".scene canvas").waitFor(); log.push(await minute()); await run(5);
const t2=await page.evaluate(()=>Date.now()); await page.reload(); await page.clock.runFor(300);
await page.getByRole("link",{name:"Siedziba",exact:true}).first().click(); await page.clock.runFor(100);
await page.getByRole("link",{name:"Wróć do przejścia"}).click(); await page.locator(".scene canvas").waitFor(); log.push(await minute()); await run(2);
if(await page.getByRole("button",{name:"Wznów"}).count()) { log.push("paused after reload"); await resume(); } await run(20);
