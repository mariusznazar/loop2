PASS ecea58770d34c892dae95a6c8adb719703f12f33

# Review of Slice 11 — range 9c3e1366e..ecea58770

No blocking finding. 3 Minor, 0 out of scope.

The state `dressingRandom` stands in `MapRun` and `CampCharacter`, starts from the same seeds as `cookingRandom` through the stream `dressing`, passes through the landing on the map (`run.ts:699`, `landing.ts:185`) and at the camp (`camp-landing.ts:87`, `:211`), and is read as a 32-bit whole number at both places of the strict load (`saved-game.ts:2024`, `:2411`). A search for `cookingRandom` over `src/` shows no place where the cooking's generator is carried and the dressing's is not, except `cooking.ts`, which draws from it. No version comparison and no change of the reader is needed: `carried-save.ts` takes each camp entry from `campCharacterOf`. Nothing draws from the generator, as the slice says.

## Critical

none

## Important

none

## Minor

1. **No test refuses a badly formed `dressingRandom`** — `tests/sim/saved-game-dish.test.mjs:119-157` (the cases with `WRONG_STREAMS` and with the missing field name only `cookingRandom`), for `src/browser/sim/saved-game.ts:2024` and `:2411`.
   - What: with `uint32(read.dressingRandom)` replaced by `read.dressingRandom as number`, once in the map run and once in the camp entry, `saved-game` (107), `saved-game-dish` (15) and `saved-game-camp` (16) all still pass. So a later change that drops the check on this number goes unseen; -1, 0.5, "1" or null would enter the game and the draws of Slice 13.
   - Why Minor: the code of the range is right. My probe gave every wrong value to a manual run, two loop runs and a camp entry, and each was refused as `shape`. The boundary has its refusal tests under `save-version`, as `guidelines/testing.md`, "Trust boundaries", requires; what is missing is the case of this one number, which the cooking, the pieces, the flint and the extraction have.
   - Fix: let the two loops of that test run over both `cookingRandom` and `dressingRandom`.
   - Evidence: breaks m1 and m2 in `reports/review-11-breaks.out`, made by `reports/review-11-breaks.sh`; `reports/review-11-probe.mjs`.

2. **The comment over the full document was not changed, though the executor's report says it was** — `tests/sim/saved-game-fixture.mjs:80`.
   - What: it still says "the cooking's generators". The diff of the file is six added lines of numbers and no comment line, and the worktree is clean, so the edit the report names (sections "Files", "Checks" and "Other places") is neither in the commit nor left in the tree. The comment `tests/sim/saved-game.test.mjs:113` ("the stream of cooking of each") likewise leaves out the dressing, as the report itself says.
   - Why: both comments list what the full document holds, so a reader takes the list as complete. No behaviour depends on it.
   - Fix: name the dressing's generators in both comments; correct the report's claim.

3. **On a map run no test notices the generator lost at the end of an action** — `src/browser/sim/run.ts:699`.
   - What: with `dressingRandom: run.cookingRandom` there, `cooking-run` (16), `loop` (47) and `saved-game` (107) still pass. At the camp the same break is caught by `camp-landing` (1 failure), so the report's sentence that no test catches a landing that stops passing the value holds for the map, not for the camp.
   - Why Minor: nothing draws from it yet, so no player can meet it, and the line is right. Slice 13 should bring a test that an action other than a dressing leaves `dressingRandom` as it was and that a dressing moves it by one draw, as `tests/sim/cooking-run.test.mjs:137` and `:154` do for the cooking.
   - Evidence: breaks m5 and m6 in `reports/review-11-breaks.out`.

## Declined to judge

- The draw of „Dokładne cięcie” itself and D-1312's *Verification* — Slice 13 makes the draw.
- The constant of the stream `dressing` in `random.ts` — Slice 10, outside the range.
- `tests/sim/camp-together.test.mjs:342` moves only the seeds of pieces and flint in its team of other seeds — it left out the cooking before this change too.

## What else was checked

- Version: 48 stays, by the exception of `guidelines/coding-saved-game.md`; the comment over the document (`saved-game-fixture.mjs:84`) states it. That no server holds version 48 is the plan's statement; I did not check a server.
- Changes to existing tests: only the new field added to hand-made entries, and two assertions added; no expectation weakened. The files outside the *Change* (`camp-fixture`, `reset-scope`, `saved-game-camp`, `saved-game-dish`) hold entries of version 48 and need the field.
- `SKIPPED` in `carried-fields-fixture.mjs` agrees with the reader, which starts both generators anew.
- No code made for a test, no reserved choice, no changed invariant test, no foundation entry in the range.
- The walk: the judgment that no behaviour a user sees changes agrees with the diff.
- The own-work check: it names the fitting requirement (the carried game), and my probe repeats its result. It did not try a badly formed value, which is where finding 1 lies.

## Checks run

In a worktree of `ecea58770`, after `npm ci` and `node scripts/build.mjs` (exit 0), through the heavy queue, two processes, each file with `node scripts/test-node-file.mjs <file>`, the command `npm test -- <file>` uses for a Node file:

- all exit 0 with 0 failures: random 21, carried-fields 2, carried-fields-47 1, saved-game 107, saved-game-camp 16, saved-game-dish 15, camp-landing 17, loop 47, reset-scope 10, camp-cooking 19, camp-together 14, camp-return 8, simulation-randomness 11.
- `node reports/review-11-probe.mjs <tree>`: exit 0. 13 wrong values, a missing and an inherited field at four places all refused as asked, 0 and 4294967295 loaded; the 3 entries carried from version 47 start at `streamState(seed, "dressing")`.
- Six breaks, each alone, each built (exit 0): m1, m2, m5 not caught (findings 1 and 3); m3 (run started from the stream `cooking`) caught by saved-game-dish, m4 (camp entry likewise) by saved-game-camp, m6 (camp landing) by camp-landing.

In the reviewed worktree, read-only: `npx tsc --noEmit -p tsconfig.sim.json` 0; `npx eslint` and `npx prettier --check` on the changed files 0; `node tests/quality/eslint-size-rules.mjs` 0, nothing over a threshold.

Not run: the full gate (the handoff forbids it). Not repeated: the first red run of the executor on the base code; its result is unverified by me.

No command ran longer than 15 minutes; the longest single file, saved-game, took about 2.5 minutes.

## Reaches beyond the dispatch

- D-22 and D-1312 in `foundations/decisions.md` — the rule on one generator for each kind of draw, and the entry the new comments cite.
- `src/browser/sim/random.ts`, `cooking.ts` and `carried-save.ts` (passages) — how the value starts and is carried.
- `src/browser/AGENTS.md` — the instructions of the directory.

## Working copies

`.runs\review-11\wt` (worktree of the head commit) and its directory `.runs\review-11` with scripts and logs: removed, `git worktree prune` run. Kept in `reports/`: `review-11-probe.mjs`, `review-11-breaks.sh`, `review-11-run.sh`, `review-11-breaks.out`. The scripts expect their old place: `review-11-run.sh` as `run.sh` in the directory above the copy.

## Unread material

`tests/sim/saved-game-fixture.mjs:1770-1850` and `:2430-2525`: read only through the diff and searches, not whole. All four guideline files were read whole.

## Searches not found or unclear

The change of the comment that the executor's report names (finding 2) is not in the range.
