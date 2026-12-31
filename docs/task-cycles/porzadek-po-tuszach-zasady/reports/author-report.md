# Author report — porzadek-po-tuszach-zasady

**Status:** done

## Commits and files

- `dd9c51109` test: :white_check_mark: pin the dodge sign and fault where the creature gets no strike (before any code moved)
- `7235ea965` refactor: :recycle: gather the rules of the carcass, the defence turn and the map recipe

Added/removed lines over base `9f21e54c9`:

| File | + | - |
| --- | --- | --- |
| guidelines/coding-simulation-module.md | 2 | 0 |
| src/browser/sim/combat.ts | 7 | 3 |
| src/browser/sim/dressing.ts | 54 | 4 |
| src/browser/sim/fault-marks.ts | 4 | 4 |
| src/browser/sim/game.ts | 7 | 10 |
| src/browser/sim/loot.ts | 2 | 22 |
| src/browser/sim/map-loot.ts (new) | 11 | 0 |
| src/browser/sim/map-recipe.ts (new) | 53 | 0 |
| src/browser/sim/rule-faults.ts | 20 | 32 |
| src/browser/sim/run-readouts.ts | 4 | 6 |
| src/browser/sim/understanding.ts | 0 | 35 |
| src/browser/view/status-row.ts | 2 | 8 |
| tests/sim/rule-faults.test.mjs | 27 | 0 |
| tests/sim/rule-signs.test.mjs | 35 | 17 |

No foundation entry: the task carries no settlement row and no projected entry, and the change makes none needed. Save shape, save version and game numbers untouched.

## Where each rule stands now

1. Carcass: `dressing.ts` — `wantedFromLoot` (pieces of a loot row the character takes by „Wynieś”), `carcassNotBrought` (rule „Opraw” will not start), private `isCarcass`. `loot.ts` and `rule-faults.ts` call them.
2. In sight at once: `inSightAtOnce(kind)` in `rule-faults.ts`, read by `faultInSight` there and `withInSightAtOnce` in `fault-marks.ts`.
3. Defence turn: `firstDefenceTurn(run, creatureId, program, repertoire)` in `combat.ts` now cuts the program to the character's repertoire itself; `run-readouts.ts` (`bothTurns`) and `rule-faults.ts` (`judgedIn`) pass the whole program and `reach.repertoire`. The difference stays: `bothTurns` judges the rule even where the creature does not strike, `judgedIn` says it will not start.
4. Recipe: `map-recipe.ts` — `withRecipe(run, map, understanding, revealed)` (completion by hand, map with a dish in its data, not a second time) and `isRecipe`. `game.ts` and `status-row.ts` call them.

## The task's "Context" against main with PR 329

The named places were where the task says, in behaviour. `isCarcass` had no reader left but `loot.ts` (the chronicle's use is gone with PR 328, which is on main), so it is no longer exported. Nothing moved in a way that changes the game.

## Choices

- New second file `map-loot.ts` for `leftOnMap`: both `dressing.ts` and `rule-faults.ts` need it. Rejected: exporting it from `dressing.ts` (a general fact about a map's creatures in the dressing file, read there by the threshold fault); keeping it in `rule-faults.ts` and passing its answer in (splits the rule of D-1315 again); `loot.ts` (import circle with `dressing.ts`). Cost if wrong: one small file to merge back.
- Kept the name `firstDefenceTurn` and added the parameter. Rejected: a second wrapper beside it, which would have no other caller. Cost if wrong: a rename.
- `combat.ts` now imports `understanding.ts` (`programInRepertoire`); `import-cycles.test.mjs` passes.
- `run-readouts.ts` took the repertoire through `programOf` before; `reachOf(state).repertoire` is built from the same archetype, skills and suppressed skills.
- `inSightAtOnce` stays in `rule-faults.ts`, which says what is in sight; fault marks already import it.
- `withRecipe` takes the run and the map, so that the whole condition is in the rule's file and `game.ts` only calls.
- Changed existing test, no assertion altered: „no defence wins where the character's turn beats the creature” now builds its club through the new helper `withDeadlyClub`, shared with the new test.

## Checks

| Command | Exit | Note |
| --- | --- | --- |
| `npm ci` (queue) | 0 | |
| `npm run build` | 0 | |
| `npm run typecheck` | 0 | |
| `node --test --test-concurrency=2 tests/sim/rule-signs.test.mjs tests/sim/rule-faults.test.mjs` on unmoved code, with the two new tests | 0 | 133 pass |
| same file `rule-signs`, `--test-name-pattern="still shows the judging of the state"`, with `bothTurns` broken (`for (const rule of turn.strikes ? defending : [])`) | 1 | fails as meant: `unmet` for `go`; restored |
| `rule-faults`, `--test-name-pattern="not in sight where the creature does not get to strike"`, with `judgedIn` broken (returns the view although `strikes` is false) | 1 | fails as meant: `true` for `false`; restored |
| `node --test --test-concurrency=2` on rule-signs, rule-faults, fault-marks, fight-turns, loot, carcass-runs, carcass-discovery, dressing, map-recipe, combat, import-cycles, view/status-row | 0 | 391 pass |
| same on camp-dressing, dressing-tree, combat-discovery, discovery, mushrooms-with-berries, pick-reading, understanding-order, judging, knowledge-seen | 0 | 157 pass |
| `python -B -m unittest discover -s tests/invariants -p test_<name>.py` for cross_part_imports, simulation_isolation, new_mechanic_entries, simulation_type_check | 0 (all four OK) | |
| `tests/quality/test_function_and_file_size.py` (queue) | 0 | OK |
| `foundation_check.py` | 0 errors | |
| `check_instructions.py` | 0 errors, 0 warnings | |
| `prettier --check src tests guidelines`, `eslint src tests` | 0 | |

One first try at the break of the signs test (judging on `run` but with the context after the turn) left the test passing, as the condition reads the context; the break above replaced it.

Not run, by the rules of this computer: the whole `npm test`, whole test directories, the gate (the orchestrator orders them from GitHub). No browser walk: the change alters no behaviour a user sees.

## Proof by `sweep`

74 of 74 reference programs, seeds 1-500, one thread, same flags; before = `dd9c51109` (product code of the base), after = `7235ea965`; `--out` files compared with `cmp`: **74 identical, 0 different**. The change touches no code of enchanted things. Each side took about 13 and 22 minutes of wall time on this computer (the before side ended at 21:41, the after side ran 21:48-22:09).

| Program | Result |
| --- | --- |
| deadZoneClubAndBandages | identical |
| deadZoneNoFire | identical |
| deadZoneSevenBandages | identical |
| deadZoneTenBandages | identical |
| emptyProgram | identical |
| forestBandages | identical |
| forestBest | identical |
| forestClearcut2Bandages | identical |
| forestClearcutMaker | identical |
| forestClearcutRoam | identical |
| forestClearcutStay | identical |
| forestCrossroadsSoups | identical |
| forestDecent | identical |
| forestDeepBest | identical |
| forestDeepBestNoStock | identical |
| forestDeepDecent | identical |
| forestDeepNaive | identical |
| forestDeepSettledPatrol | identical |
| forestDeepSoup | identical |
| forestDeepSparkBest | identical |
| forestGladeNineRopes | identical |
| forestGladeRopes | identical |
| forestHidesCarrier | identical |
| forestHuntSword | identical |
| forestLairClub | identical |
| forestLairFlameClub | identical |
| forestLoopWithStock | identical |
| forestLoopWithStockV1 | identical |
| forestNaive | identical |
| forestOldAcceptance | identical |
| forestSaplingsRopes | identical |
| forestSaplingsSoups | identical |
| forestSettled | identical |
| forestSettledPatrol | identical |
| forestSettledVariantExample | identical |
| forestSettledWrap | identical |
| forestThreeBearsSword | identical |
| forestWolfTrailKnives | identical |
| forestWolfTrailSixKnives | identical |
| forestWorkingS4B2M4F4 | identical |
| forestWorkingS5B3M6F0 | identical |
| forestWorkingS5B3M6F0CampAtMoss | identical |
| forestWorkingS6B3M3F3 | identical |
| measureFireOnly | identical |
| measureFireOnlyWithSticks | identical |
| ravineClub | identical |
| ravineFrostEmber | identical |
| slopeAlpLanterns | identical |
| slopeAlpSoups | identical |
| slopeBandages | identical |
| slopeBlizzardCamp | identical |
| slopeFlintCamp | identical |
| slopeForgeArms | identical |
| slopeFurnaceSword | identical |
| slopeGullyNineOre | identical |
| slopeGullyOre | identical |
| slopeLongIronSwords | identical |
| slopeLongSwords | identical |
| slopePassClothes | identical |
| slopeRidgeFire | identical |
| slopeRidgeTunic | identical |
| slopeRidgeWarmTunic | identical |
| slopeScreeFiveHatchets | identical |
| slopeScreeHatchets | identical |
| slopeStoneCarrier | identical |
| slopeStoneKeeper | identical |
| slopeToporekKeeper | identical |
| wastelandCleanFlame | identical |
| wastelandDenEmber | identical |
| wastelandDenFight | identical |
| wastelandDenFrost | identical |
| wastelandDenGust | identical |
| wastelandHushSword | identical |
| wastelandWrap | identical |

Script (`.runs/author/sweep.mjs`, run from the worktree's root after `npm run build` as `node .runs/author/sweep.mjs before|after`):

```js
// Usage, from the worktree's root after `npm run build`: node .runs/author/sweep.mjs before|after
// Every reference program plays the map it is written for on the seeds 1-500 (one thread).
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import {
  REFERENCE_PROGRAMS,
  REFERENCE_PROGRAM_MAPS,
  REFERENCE_PROGRAM_NEEDS,
  REFERENCE_PROGRAM_ARCHETYPES,
} from "../../tests/sim/reference-programs.mjs";
import { BRANCHES } from "../../dist/browser/sim/data/skills.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { GEAR_SLOTS } from "../../dist/browser/sim/data/gear.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";

const side = process.argv[2];
if (side !== "before" && side !== "after") throw new Error("before|after");
const out = `.runs/author/sweep/${side}`;
mkdirSync(out, { recursive: true });
const commands = [];

/** Every action kind the rules of a program hold, wherever they stand. */
function actionKinds(node, found = new Set()) {
  if (node === null || typeof node !== "object") return found;
  if (node.action?.kind) found.add(node.action.kind);
  for (const value of Object.values(node)) actionKinds(value, found);
  return found;
}

for (const [id, map] of Object.entries(REFERENCE_PROGRAM_MAPS)) {
  const program = REFERENCE_PROGRAMS[id];
  const needs = REFERENCE_PROGRAM_NEEDS[id] ?? {};
  const kinds = actionKinds(program);
  const branches = new Set(needs.branches ?? []);
  for (const [name, branch] of Object.entries(BRANCHES))
    if (branch.effect.kind === "action" && kinds.has(branch.effect.action))
      branches.add(name);
  const ranks = [...branches]
    .map((name) => `${name}=${BRANCHES[name].costs.length}`)
    .join(",");
  const taken = new Set();
  const gear = (needs.gear ?? []).map((item) => {
    const slot = Object.keys(GEAR_SLOTS).find(
      (each) => GEAR_SLOTS[each] === ITEMS[item].fits && !taken.has(each),
    );
    if (!slot) throw new Error(`no slot for ${item} of ${id}`);
    taken.add(slot);
    return `${slot}=${item}`;
  });
  const chest = program.tripPlan.take
    .map(({ item, count }) => `${item}=${count}`)
    .join(",");
  const archetype = REFERENCE_PROGRAM_ARCHETYPES[id];
  const args = [
    "balance/cli.mjs",
    "sweep",
    "--map",
    map,
    "--program",
    id,
    "--seeds",
    "1-500",
    ...(ranks ? ["--ranks", ranks] : []),
    ...(gear.length ? ["--gear", gear.join(",")] : []),
    ...(chest ? ["--chest", chest] : []),
  ];
  if (archetype !== (MAPS[map].measuredBy ?? "elementalMage")) {
    const overlay = `.runs/author/sweep/overlay-${map}-${archetype}.json`;
    writeFileSync(
      overlay,
      JSON.stringify({ MAPS: { [map]: { measuredBy: archetype } } }),
    );
    args.push("--overlay", overlay);
  }
  args.push("--out", `${out}/${id}.json`);
  commands.push(`node ${args.join(" ")}`);
  try {
    execFileSync("node", args, { stdio: ["ignore", "ignore", "pipe"] });
  } catch (error) {
    console.log(`FAILED ${id}: ${error.stderr}`);
    process.exitCode = 1;
  }
}
writeFileSync(`.runs/author/sweep/commands-${side}.txt`, commands.join("\n"));
console.log(`${commands.length} programs played (${side})`);
```

## Checks that ran over 15 minutes

The after side of the sweep: `python <the shared queue script for heavy commands on the author's computer> -- node .runs/author/sweep.mjs after`, about 22 minutes (the before side about 13). `sweep` runs on one thread and the script plays the 74 programs one after another, so they could run as parallel processes; this run kept one.

## Mutation testing of the moved code

The testing guidelines ask it of whoever moves rules, before the move. I ran it after the commits, on the product code as it was before the move (`dd9c51109` checked out detached, then back to the branch), so it came late but measures the right code. Command, through the queue: `node node_modules/@stryker-mutator/core/bin/stryker.js run --concurrency 2 --mutate <the moved statements of loot, rule-faults, fault-marks, run-readouts, game, understanding> --testFiles <loot, carcass-runs, rule-faults, fault-marks, rule-signs, map-recipe>`, exit 0, 8 min 30 s. 110 mutants, 107 killed, 3 survived, under these six test files only:

- `game.ts:820`, `map.teaches !== undefined` replaced by `true`: none of these files completes a map without a recipe and reads the Understanding. In the new code the check is `dish === undefined` in `map-recipe.ts`. Whether another test file catches it was not run. Left for the reviewer.
- `rule-faults.ts:243`, the early return for an action that is no dressing removed: no test of these files sees a difference.
- `understanding.ts:973`, a made-up entry in the empty `items` list: makes no difference, since the list is rebuilt from the items of the data.

## Long measurements left to the orchestrator

none

## Own-work check

Requirement most at risk: "the game plays the same" (same seed, same result). Check: the `sweep` comparison above, 74 identical. For the words and marks: the tests of signs, faults, fault marks, status row and map recipe pass.

## Walk

The change alters no behaviour a user sees in the running product: it only moves rules between files of the simulation and one helper of the view into it.

## Other places that state what changed

Searched all tracked files (without `.the-way`) for `wantedOf`, `leftOnMap`, `isRecipe`, `withRecipe`, `firstDefenceTurn`, `notBrought(`, `isCarcass`, `bothTurns`, `judgedIn`, `withInSightAtOnce`, and `foundations`, `guidelines`, `.claude/skills` for the names of the changed files. Changed: the header comments of `dressing.ts` and `rule-faults.ts`, the comments over `withInSightAtOnce` and `firstDefenceTurn`, the comment of `passMinutes` moved into the header of `map-recipe.ts`, two rows of "Files of this kind" in `guidelines/coding-simulation-module.md`. Found nothing else that states where these rules stand.

Code taken over: none copied; all four items are moves or merges of the repeats the task names.

## Reaches beyond the handoff

`surroundings.ts` (head), `understanding.ts` (repertoire and reach functions) and `.claude/skills/loop2-balance/SKILL.md` (flags), to place `leftOnMap`, to confirm both callers have the same repertoire, and to write the sweep commands.

## Working copies

No worktree or clone. All under the worktree the task's worktree, all made by me, all removed: `.runs/author/` (sweep script and outputs, logs, edit scripts), `.runs/stryker/` (the mutation report). The break copies of `run-readouts.ts` and `rule-faults.ts` were restored and deleted.

## Unread material

- `guidelines/testing.md`, `guidelines/coding-browser-module.md` and `guidelines/styleguide-browser-view.md` were read whole only after the commits; nothing in them asked for a change.
- `foundations/part_map.md`: the `browser-view` and `simulation` entries read; glossary entries not read, as no term is introduced.

## Searches not found or unclear

none
