// Own-work probe of D-386 for the refusals this fix adds: plays map runs with the game's own functions,
// for mages of several bought branches casting the spells, and saves and loads the game state after each
// game minute; prints each state the load refuses, and the counts of what the runs held.
// Run from the worktree root after `npm run build`: node .runs/fix-whole/probe-played.mjs
import { pathToFileURL } from "node:url";
import { join } from "node:path";
const imp = (p) => import(pathToFileURL(join(process.cwd(), p)).href);
const game = await imp("dist/browser/sim/game.js");
const { buyBranch } = await imp("dist/browser/sim/skills.js");
const { savedGame, loadSavedGame } = await imp("dist/browser/sim/saved-game.js");
const { newKnowingGame, withEdgeSolved } = await imp("tests/sim/understanding-fixture.mjs");
const { programFromRules } = await imp("tests/sim/program-fixture.mjs");

const ALWAYS = { kind: "always" };
const rule = (action, condition = ALWAYS) => ({ condition, action });
const MAGES = {
  none: { practice: {}, branches: [] },
  longerTwice: { practice: { wrapSpell: 15 }, branches: ["longerWrap", "longerWrap"] },
  secondSkin: { practice: { wrapSpell: 35 }, branches: ["secondSkin"] },
  galeFlareSkin: {
    practice: { wrapSpell: 35, gustSpell: 30, sparkSpell: 70 },
    branches: ["secondSkin", "galeOpening", "firstBlow"],
  },
  galeOnly: { practice: { gustSpell: 30 }, branches: ["galeOpening"] },
};
const PROGRAMS = {
  wrapGaleSpark: programFromRules(
    rule({ kind: "wrap" }),
    rule({ kind: "gale" }),
    rule({ kind: "spark" }),
    rule({ kind: "kick" }),
    rule({ kind: "explore" }),
  ),
  wrapGust: programFromRules(
    rule({ kind: "wrap" }),
    rule({ kind: "gust" }),
    rule({ kind: "explore" }),
  ),
  galeKick: programFromRules(
    rule({ kind: "gale" }),
    rule({ kind: "kick" }),
    rule({ kind: "wrap" }),
    rule({ kind: "explore" }),
  ),
};
let refused = 0;
const seen = { saves: 0, lasting: 0, timed: 0, lost: 0, fled: 0, gale: 0, gust: 0, spark: 0 };
for (const [mageName, mage] of Object.entries(MAGES))
  for (const [programName, program] of Object.entries(PROGRAMS))
    for (const [mapId, realMs] of [
      ["forest", 1760000000000],
      ["forestDeep", 1760000123456],
      ["forest", 1760009999999],
    ]) {
      let state = game.createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state;
      state = { ...state, solvedMaps: [...state.solvedMaps, "forest"] };
      state = {
        ...state,
        team: {
          ...state.team,
          characters: state.team.characters.map((c) => ({
            ...c,
            skills: Object.fromEntries(
              Object.entries(c.skills).map(([id, s]) => [
                id,
                id in mage.practice ? { ...s, practice: mage.practice[id] } : s,
              ]),
            ),
          })),
        },
      };
      for (const branch of mage.branches) state = buyBranch(state, 1, branch).state;
      state = { ...state, programs: [{ ...state.programs[0], program }] };
      const sent = game.send(state, { mapId, characterId: 1 }, realMs);
      if (sent.state.run === null) {
        console.log(`not sent: ${mageName} ${programName} ${mapId}`);
        continue;
      }
      state = sent.state;
      for (let minute = 0; minute < 900; minute += 1) {
        state = game.advanceMinutes(state, 1).state;
        let ended = false;
        if (state.run.death !== null) {
          state = game.settleDeath(state, realMs + minute * 1000).state;
          ended = true;
        }
        if (state.run.completion !== null) {
          state = game.settleCompletion(state, realMs + minute * 1000).state;
          ended = true;
        }
        const document = JSON.parse(
          JSON.stringify(savedGame(game.withSaveTime(state, realMs + minute * 1000))),
        );
        seen.saves += 1;
        const back = loadSavedGame(document);
        const { run } = state;
        if (run.wrap?.kind === "lasting") seen.lasting += 1;
        if (run.wrap?.kind === "timed") seen.timed += 1;
        const result = run.lastCombat?.result;
        if (result) {
          if (result.exchanges.some((t) => t.creatureAction?.kind === "lost")) seen.lost += 1;
          if (result.outcome === "characterFled") seen.fled += 1;
          for (const kind of ["gale", "gust", "spark"])
            if (result.exchanges.some((t) => t.characterAction?.action.kind === kind)) seen[kind] += 1;
        }
        if (!back.ok) {
          refused += 1;
          if (refused <= 5)
            console.log(`REFUSED ${back.reason}: ${mageName} ${programName} ${mapId} minute ${run.minute}`);
        }
        if (ended) break;
      }
    }
console.log(`refused ${refused}; ${JSON.stringify(seen)}`);
