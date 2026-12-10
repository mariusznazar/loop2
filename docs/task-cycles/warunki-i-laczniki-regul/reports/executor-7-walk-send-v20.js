async (page) => {
  const saved = {"version":20,"game":{"programs":[{"id":1,"name":"Program","program":{"tripPlan":{"take":[],"bring":[]},"groups":[{"id":1,"name":"Program","condition":{"kind":"always"},"rules":[]}],"nextGroupId":2,"nextRuleId":1},"contentRevision":0}],"nextProgramId":2,"pickedPrograms":{},"lastUsedPrograms":{},"lastEnteredProgram":null,"understanding":{"actions":["explore","wander","wrap","strike","kick","dodge","spark","gust","gale","equip","walkTo","gather","patrol","sense","craftCampfire","lightCampfire","lightItem","craft","eat"],"conditions":["always","temperatureBelow","healthBelow","opponentHealthBelow","emptyPlace","hereBelow","itemBelow","itemAtLeast","satietyBelow"],"items":["stick","berry","firewood","campfire","driedBerry"],"creatures":["wolf"],"trees":["wrapSpell","oneHandedCombat","kicking","dodging","sparkSpell","gustSpell","exploration","smallItemGathering","senseSpell","campfireCrafting","flameSpell","eating"]},"ruleCounts":null,"countsProgram":null,"team":{"characters":[{"id":1,"name":"Agent","archetypeId":"elementalMage","traits":{"carryingCapacity":15},"skills":{"exploration":{"practice":0,"ranks":{}},"smallItemGathering":{"practice":160,"ranks":{"patrol":1}},"campfireCrafting":{"practice":0,"ranks":{}},"eating":{"practice":0,"ranks":{}},"flameSpell":{"practice":0,"ranks":{}},"oneHandedCombat":{"practice":0,"ranks":{}},"kicking":{"practice":0,"ranks":{}},"dodging":{"practice":0,"ranks":{}},"tending":{"practice":0,"ranks":{}},"toolmaking":{"practice":0,"ranks":{}},"wrapSpell":{"practice":0,"ranks":{}},"sparkSpell":{"practice":0,"ranks":{}},"gustSpell":{"practice":0,"ranks":{}},"senseSpell":{"practice":0,"ranks":{}},"renewSpell":{"practice":0,"ranks":{}}},"generation":1,"gear":{"mainHand":null,"secondHand":null,"head":null,"torso":null,"legs":null,"pocket1":null,"pocket2":null,"pocket3":null,"back":null},"gearPieces":{"mainHand":null,"secondHand":null,"head":null,"torso":null,"legs":null,"pocket1":null,"pocket2":null,"pocket3":null,"back":null},"changedSlots":[],"gearChanges":0,"wear":{"stick":0},"completedMaps":[]}],"chest":{"pieces":{}},"chestPieces":[],"resurrectionUsesSpent":0,"resurrectionNextReturnAtMs":null},"nextCharacterId":2,"run":null,"lastSeed":1,"paused":false,"solvedMaps":[],"pace":1,"discovery":null,"realMsCarry":0,"loops":{},"stoppedLoops":{},"awayReport":[],"saveTimeMs":1796904912529,"madeAtMs":0,"hints":{"shown":[],"restored":false}}};
  return page.evaluate(async (saved) => {
    const current = await (await fetch("/api/saved-game")).json();
    const reply = await fetch("/api/saved-game", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        version: saved.version,
        basedOn: current.save?.revision ?? 0,
        game: saved.game,
      }),
    });
    return `${reply.status} ${await reply.text()} | before: ${JSON.stringify(current).slice(0, 80)}`;
  }, saved);
}
