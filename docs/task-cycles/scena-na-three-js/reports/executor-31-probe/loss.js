async (page) => {
  const shot=(n)=>page.locator(".scene").screenshot({path:".runs/executor-31/shots/"+n+".png",animations:"allow"});
  await page.clock.pauseAt(new Date((await page.evaluate(()=>Date.now()))+2000)); await page.waitForTimeout(400);
  await shot("held-a"); await page.waitForTimeout(700); await shot("held-b");
  await page.evaluate(()=>{const gl=document.querySelector(".scene canvas").getContext("webgl2"); window.l=gl.getExtension("WEBGL_lose_context"); window.l.loseContext();});
  await page.waitForTimeout(500); const still=await page.locator(".scene-still").count(); await shot("held-lost");
  await page.evaluate(()=>window.l.restoreContext()); await page.waitForTimeout(500);
  await shot("held-c"); const after=await page.locator(".scene-still").count(); await page.clock.resume(); return {still,after};
}
