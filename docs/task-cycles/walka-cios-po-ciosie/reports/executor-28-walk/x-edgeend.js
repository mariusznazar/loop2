await resume(); await page.clock.runFor(5500); await run(6); log.push(await minute());
const say=await page.evaluate(()=>[...document.querySelectorAll("button")].filter(b=>b.offsetParent).map(b=>b.innerText.trim()).filter(Boolean).slice(0,30)); log.push(say.join("|"));
for (const t of ["Jasne","Dalej","Rozumiem","Zamknij"]) { const b=page.getByRole("button",{name:t}); if(await b.count()) { await b.first().click(); log.push(t); break; } }
const w=page.getByRole("button",{name:"Wznów"}); if(await w.count()) await w.first().click(); await run(8);
