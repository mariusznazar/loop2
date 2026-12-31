// An earning loop of a cook on Las — wataha whose run holds a wolf carcass and lacks one minute or
// two to its completion, so the list „Wynieś” carries it out in the open page.
import { writeFileSync } from "node:fs";
import { createCharacter, setProgram, withSaveTime } from "../../dist/browser/sim/game.js";
import { startLoop, catchUp } from "../../dist/browser/sim/loop.js";
import { savedGame, loadSavedGame } from "../../dist/browser/sim/saved-game.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import * as write from "../../tests/sim/reference-programs.mjs";
import { completedByAll, newKnowingGame } from "../../tests/sim/understanding-fixture.mjs";

function cookProgram(dress) {
  const bring = [
    ["stick", 15],
    ["berry", 15],
  ];
  const dressing = [
    [
      write.itemAtLeast("wolfCarcass", 1),
      { kind: "dress", item: "wolfCarcass" },
    ],
    [write.itemAtLeast("meat", 1), write.craft("driedMeat")],
    [write.satietyBelow(50), write.eatItem("driedMeat")],
  ];
  return write.program({
    take: [
      ["club", 1],
      ["berry", 3],
    ],
    bring: [ ["wolfCarcass", 1], ["meat", 5], ...bring],
    groups: [
      {
        name: "Walka",
        rules: [
          [write.healthBelow(40), write.dodge],
          [write.always, write.strikeWith("club")],
          [write.always, write.kick],
        ],
      },
      {
        name: "Reszta",
        rules: [
          ...(dress ? dressing.slice(0, 1) : []),
          [write.satietyBelow(50), write.eat],
          [write.temperatureBelow(36), write.lightFire],
          [write.temperatureBelow(36.5), write.feedFire],
          [write.temperatureBelow(35.2), write.walkToFire],
          [write.fireLeftBelow(1), write.craftFire],
          [write.itemBelow("berry", 3), write.gather("berry")],
          [write.itemBelow("berry", 3), write.walkTo("berry")],
          [write.itemBelow("stick", 4), write.gather("stick")],
          [write.itemBelow("stick", 4), write.walkTo("stick")],
          [write.always, write.explore],
          [write.always, write.wander],
        ],
      },
    ],
  });
}

const T = Date.now();
for (const dress of [false, true]) {
  let done = false;
  for (let seed = 0; seed < 40 && !done; seed += 1) {
    let state = setProgram(newKnowingGame(), cookProgram(dress)).state;
    state = createCharacter(state, "Agent", "cook").state;
    state = completedByAll({ ...state, solvedMaps: Object.keys(MAPS) });
    state = { ...state, team: { ...state.team, chest: { pieces: { club: 3, berry: 30 } }, chestPieces: [pieceOfKind("club"), pieceOfKind("club"), pieceOfKind("club")] } };
    let loop = startLoop(state, { mapId: "forestPack", characterId: 1 }, T + seed * 104729).state;
    for (let minute = 1; minute < 400; minute += 1) {
      loop = catchUp(withSaveTime(loop, T), T + 60000).state;
      const run = loop.loops[1]?.run;
      if (process.env.SHOW && (!run || run.death || minute % 100 === 0)) console.log(dress, seed, minute, run?.minute, run?.defeatedAttacks, run?.death?.cause);
      if (!run || run.death) break;
      const got = dress ? run.character.backpack.meat : run.character.backpack.wolfCarcass;
      if (got > 0) {
        const near = { ...run, minute: run.minute + 540, streak: 539, defeatedAttacks: 6, body: { ...run.body, temperature: 36.6, health: 100, satiety: 100 } };
        const composed = { ...loop, loops: { ...loop.loops, 1: { ...loop.loops[1], run: near } } };
        const after = catchUp(withSaveTime(composed, T), T + 3 * 60000).state;
        if (process.env.SHOW2) console.log("got", dress, seed, run.minute, run.body.health, JSON.stringify(after.team.chest.pieces), after.loops[1]?.completed, after.loops[1]?.runNumber, after.loops[1]?.run?.streak, after.loops[1]?.run?.defeatedAttacks);
        if (!(after.team.chest.pieces[dress ? "meat" : "wolfCarcass"] > 0)) break;
        const doc = savedGame(withSaveTime(composed, T));
        const back = loadSavedGame(doc);
        if (!back.ok) throw new Error(back.reason);
        writeFileSync(`.runs/fix-whole/loop-${dress ? "meat" : "carcass"}.json`, JSON.stringify(doc));
        console.log(dress, "seed", seed, "minute", run.minute, JSON.stringify(after.team.chest.pieces), after.loops[1].completed);
        done = true;
        break;
      }
    }
  }
}
