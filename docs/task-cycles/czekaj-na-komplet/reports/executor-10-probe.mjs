// Own-work check: judgings without the switch give the same output on two builds.
// usage: node probe.mjs <base checkout> <change checkout>  (file URLs)
const load = async (root) => ({
  judging: await import(`${root}/dist/browser/sim/judging.js`),
  game: await import(`${root}/dist/browser/sim/game.js`),
  programs: await import(`${root}/dist/browser/sim/programs.js`),
  references: await import(`${root}/tests/sim/reference-programs.mjs`),
  fixture: await import(`${root}/tests/sim/understanding-fixture.mjs`),
  maps: await import(`${root}/dist/browser/sim/data/maps.js`),
});
const club = (damage, blows, wear) => ({ kind: "club", numbers: { damage, blows }, wear });
const judged = (side) => {
  const { game, programs, references, fixture, judging, maps } = side;
  const lines = [];
  for (const name of ["forestDeepBest", "ravineClub", "forestDecent", "deadZoneClubAndBandages"]) {
    for (const chest of [{}, { stick: 8, berry: 7, club: 2 }, { club: 1, berry: 2 }]) {
      let state = game.createCharacter(fixture.newKnowingGame(), "Ala").state;
      state = programs.editProgram(state, 1, references.REFERENCE_PROGRAMS[name]).state;
      const pieces = [club(9, 3, 1), club(14, 25, 0)].slice(0, chest.club ?? 0);
      state = fixture.completedByAll({
        ...state,
        solvedMaps: Object.keys(maps.MAPS),
        team: { ...state.team, chest: { pieces: chest }, chestPieces: pieces },
      });
      const made = judging.judgeOnSeeds(state, {
        mapId: references.REFERENCE_PROGRAM_MAPS[name],
        characterId: 1,
        programId: 1,
      });
      delete made.wholeTake;
      lines.push(JSON.stringify(made));
    }
  }
  return lines;
};
const [base, change] = await Promise.all(process.argv.slice(2).map(load));
const before = judged(base);
const after = judged(change);
const differ = before.filter((line, at) => line !== after[at]).length;
console.log(`judgings ${before.length}, distinct ${new Set(before).size}, differing ${differ}`);
process.exit(differ ? 1 : 0);
