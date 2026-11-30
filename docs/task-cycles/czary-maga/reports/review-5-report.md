FAIL dc2e8966ebcae3bb608bd2b0aae46b04b95700f5

# Review of slice 5 of `czary-maga`: the state of the spells and the saved game of version 15

Range: `5acc081f..dc2e8966ebcae3bb608bd2b0aae46b04b95700f5` (commits `0faeb6dc`, `72d8729d`, `dc2e8966`). `git rev-parse HEAD` in the worktree is `dc2e8966ebcae3bb608bd2b0aae46b04b95700f5`, and `.the-way` is `45802dc2`. Trust boundary: `src/browser/sim/saved-game.ts`.

Counts: 1 blocking (Important), 4 Minor, 0 out of scope.

## Findings

### Important

**I-1. The new test file is missing from the mutation tool's list, so a check of the gate fails, and no slice of the plan fixes it.** `stryker.config.json` (`tap.testFiles`, around line 68) / `tests/sim/saved-game-spells.test.mjs`.

- **What is wrong:** the slice adds `tests/sim/saved-game-spells.test.mjs` but does not add it to `tap.testFiles` in `stryker.config.json`.
- **Why it matters:** `guidelines/testing.md` "Test files in the gate" and "Mutation testing" require that list to name every `tests/sim/*.test.mjs` except `rules.test.mjs`, and `tests/quality/test_mutation_test_selection.py` enforces it. That test is part of `npm test`, so the full gate before the request is red. Separately, a reviewer's StrykerJS run on the slice's lines leaves out the very file that holds the refusals at the trust boundary, unless the reviewer adds it by hand, as I had to.
- **Why it blocks:** the slice's Goal names only `tests/sim/previous-programs.test.mjs` as a test it leaves failing. A grep of `plan.md` for `stryker.config` and `mutation_test_selection` finds no match, so no later slice repairs this.
- **Evidence:** `python -B scripts/test.py tests/quality/test_mutation_test_selection.py` gives exit 1: "Items in the second set but not the first: 'tests/sim/saved-game-spells.test.mjs' 'tests/sim/spells-data.test.mjs' 'tests/sim/spells-discovery.test.mjs'". The output is kept at `.runs/task-cycles/czary-maga/reports/review-5-mutation-selection.log`.
- **Earlier slices too:** the two other files the check names come from earlier slices, not from this range. Fixing all three at once costs one edit of `stryker.config.json`.
- **Fix:** that file lies outside this slice's *Change* list, so the orchestrator has to widen the slice or give the edit to a fix.

Contradiction: no

### Minor

**M-1. The new bounds of Otulina read from the data are not named in the saved-game guidelines.** `src/browser/sim/saved-game.ts:808-864` (`WRAP_MINUTES_MOST`, `WRAP_BLOWS_MOST`).

- **What the code does:** the load now refuses a save whose Otulina stands above a maximum computed from the data: 60 minutes of „Otul” plus 20 for each of the 2 ranks of „Dłuższa otulina”, so 100 minutes, and the 3 blows of „Druga skóra”. Lowering any of those numbers in the data therefore discards, as shape, a save holding an Otulina above the new maximum. That is consistent with the precedent for the blows of weapons (D-145, D-473) and for the uses of the resurrection (D-386).
- **What is missing:** the list "Wczytanie sprawdza też wobec danych" of `guidelines/coding-saved-game.md` does not name these checks yet, and neither does the trust-boundary row of `guidelines/testing.md`. That row still ends at the version-13 case, and does not name the version-14 case or `saved-game-spells.test.mjs`.
- **Why Minor:** the plan's later section with *Change* `guidelines/testing.md` · `guidelines/coding-saved-game.md` (plan.md line 258) appears to cover this. It is Minor only on condition that the later section includes these bounds. See question 1.

**M-2. The maximum minutes assume a fresh count on each cast.** `src/browser/sim/saved-game.ts:818-824` (`WRAP_MINUTES_MOST`).

- The maximum of 100 holds only if a cast of „Otul” while an Otulina lasts resets the count. If slice 8 makes a cast add to the count, the game makes states its own load refuses, which goes against D-386.
- The executor flags this too. It needs to be carried to slice 8 as a constraint. See question 2.

**M-3. The load accepts an Otulina of blows, or 100 minutes of Otulina, for a character without the matching skills.** `src/browser/sim/saved-game.ts:840-864`.

- The load does not compare an Otulina of blows with whether the map run's character bought „Druga skóra”, nor 100 minutes with the ranks of „Dłuższa otulina”. The same holds for a lost turn and a character able to cast „Zawierucha”.
- The guideline allows refusing more but does not require it. A crafted save costs only its own player (D-07). The executor's choice 3 is reasoned, so this is a note, not a defect.

**M-4. A flight and a lost turn loaded from a save read wrongly in the combat record.** `src/browser/view/combat-line.ts:93-95, 124-129`.

- A flight loaded from a crafted version-15 save reads "Wilk odszedł.", which is the creature leaving at the limit of turns, the wording D-146 says such a record must not have. A lost turn reads "Wilk odskakuje".
- Nothing in the game makes either value yet, and neither throws. The plan's later section with *Change* `src/browser/view/combat-line.ts` (plan.md line 188) carries the fix, so this is recorded only so that section is checked against it.

## What I verified and found sound

- **Strictness of the load at the boundary.**
  - `wrap()` reads `kind` as an own data key, chooses the form from a closed list through `Object.hasOwn`, and reads each form with `fields`, so exactly its own key.
  - The counts go through `identity`: a safe integer from 1, then up to the maximum.
  - `natureEnergy` of a result is read as the map run's is.
  - `characterFled` and `lost` are added to closed lists.
  - `wrap` is a required key of the map run (`MAP_RUN_KEYS`, which covers manual and loop runs) and of the combat result.
  - No hostile value I could think of reaches a non-`Refused` throw. That covers an accessor, an own `__proto__`, `toString` as a form, a list, NaN, Infinity and 2^53.
  - The spells test covers each of these, `// invariant: save-version` marks it, and it was seen failing at `0faeb6dc`.
- **Version raise with its document pair (D-206, guideline "Wersja podnoszona razem z kształtem").**
  - `SAVED_GAME_VERSION` is 15, and the version-14 document is kept as `DOCUMENT_V14`.
  - `DOCUMENT_V14` is refused as version, and as shape under the current version.
  - The new `DOCUMENT` fills Otulina of minutes and of blows, a run with none, the flight, a lost turn, the energy of a result, and the three new kinds of `minutesByAction`.
  - The assertion `SAVED_GAME_VERSION === V+1` moved from the version-13 test to the version-14 test, so it is not weakened.
  - The changed tail-order assertions of the Understanding (`slice(-3)`, `at(-2)`) follow from the document's new tree. Their cause is data, as "Changing an existing test" allows.
- **Row 5 / D-58.** `newMapRun` sets `wrap: null`, and every map run is made through it: `game.ts:352` (send and restart), `loop.ts:86` and `judging.ts:97`. A test covers new, sent and restarted runs.
- **D-141 shape.**
  - `resolveCombat` returns the run's energy and a copy of its Otulina.
  - `finishMinute` writes both back in the minute of the turns, with health. `resolveCombat` is called with the run of that same minute (`run.ts:839`), so no value changes today.
  - StrykerJS killed all 4 mutants of the write-back.
- **Half cooldown (D-142).** Reading it from `lastCombat.result.outcome` is sound. Only a new attack replaces `lastCombat` (`run.ts:914`), and a new run starts with `null`.
- **Size of code (D-425).** No function or file passes its threshold.

## Mutation testing (guideline "Mutation testing")

- **Command:** StrykerJS on the slice's changed lines, with a copy of `stryker.config.json` under my working directory.
  - The copy adds `tests/sim/saved-game-spells.test.mjs` to `tap.testFiles` (see I-1).
  - It leaves out `previous-programs`, `team` and `tree-entry`, which fail before mutation.
  - Mutated ranges: `saved-game.ts:341-346,808-864,955-958,1041-1042,1063-1064,1236,1374-1375`, `run.ts:479,853-854`, `combat.ts:264-265`.
- **Result:** 59 mutants: 53 killed, 2 runtime errors and 4 survived.
  - The 2 runtime errors are at `saved-game.ts:810`: `BRANCH_EFFECTS` mapped to nothing crashes the module, which counts as detected.
  - The 4 survivors are at `saved-game.ts:342-345`: `true`→`false` in the values of `COMBAT_OUTCOMES`. This is an **equivalent change**, because `oneOf` reads only own keys (`Object.hasOwn`) and never a value.
- **Verdict:** no real gap.

## Declined to judge

- `tests/sim/team.test.mjs` (1 of 27 fails) and `tests/sim/tree-entry.test.mjs` (2 of 5 fail) fail identically at base `5acc081f`. The failures come from data of an earlier slice (new skills of the mage, entry of the new trees), not from this range.
- `tests/sim/previous-programs.test.mjs` fails at its precondition "the last document of the table is the current version". The slice's Goal announces this failure, and slice 6 repairs it.
- No guideline lines were changed in this range. Their absence is assigned to a later section of the plan (see M-1).

## Checks run

| Command | Exit | Result |
|---|---|---|
| `git rev-parse HEAD` | 0 | `dc2e8966…`, matches |
| `npm run build` | 0 | |
| `npm run typecheck` | 0 | |
| `node scripts/test-node-file.mjs tests/sim/saved-game-spells.test.mjs` | 0 | |
| `node scripts/test-node-file.mjs tests/sim/saved-game.test.mjs` | 0 | |
| `node scripts/test-node-file.mjs tests/sim/saved-game-pieces.test.mjs` | 0 | |
| `node scripts/test-node-file.mjs tests/sim/combat.test.mjs` | 0 | |
| `node scripts/test-node-file.mjs tests/sim/loop-record.test.mjs` | 0 | |
| `node scripts/test-node-file.mjs tests/sim/previous-programs.test.mjs` | 1 | expected failure, announced by the Goal |
| Every `tests/sim/*.test.mjs` at head | — | fail: `previous-programs`, `team`, `tree-entry` |
| The same at base `5acc081f`, in a worktree | — | fail: `saved-game`, `team`, `tree-entry` |
| The spells test and `saved-game.test.mjs` at `0faeb6dc`, the test written first, before the code | 1 / 1 | 6 of 7 failed / 25 of 58 failed |
| `node scripts/test-node-file.mjs` on 11 view files that load saves, plus `tests/account-api.test.mjs` | 0 each | view files: uncaught-failure, trip, scene-picture, previous-save, owner-panel, login-card-focus, judging-cache-page, game-saver, end-window-game, end-question, account-screen |
| `python -B scripts/test.py tests/invariants/test_map_run_repeatability.py` | 0 | |
| `python -B scripts/test.py tests/quality/test_function_and_file_size.py` | 0 | |
| `python -B scripts/test.py tests/quality/test_mutation_test_selection.py` | **1** | I-1 |
| `python -B scripts/test.py tests/quality/test_node_test_selection.py` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | "0 errors" |
| Prettier `--check` and ESLint on the 7 changed files | 0 / 0 | |
| StrykerJS, as above | 0 | |

Not run, by the handoff: the full gate (`npm test`).

## Reaches beyond the dispatch

- **`src/browser/view/combat-line.ts:80-139`, `src/browser/view/body-blow.ts:35-53`, `src/browser/view/scene-picture.ts:725-749`:** to see whether the view throws on a loaded `characterFled` or `lost` value (it does not), giving M-4.
- **`src/browser/sim/run.ts:800-929` (`finishMinute`) and the callers of `newMapRun`:** for the write-back and row 5.
- **`src/browser/sim/data/skills.ts`, `src/browser/sim/data/actions.ts`, by grep:** for the numbers behind the bounds of Otulina.
- **`stryker.config.json`, `tests/quality/test_mutation_test_selection.py`:** for I-1.
- **`.runs/task-cycles/czary-maga/plan.md`:** a grep for `stryker|guidelines/testing.md|coding-saved-game|combat-line`, and another for `stryker.config|mutation_test_selection`. They establish which later section carries M-1 and M-4 and that none carries I-1. I read only the matching lines, not other sections.
- **`a note in the author's private vault`:** the author's rule for one-off scripts, before writing the Stryker config with `node -e`.

## Working copies

- **`.runs/review-5/`:** logs, the review copy of the Stryker config, `mutation.json`, and twice the worktree `…\.runs\review-5\base` of `5acc081f` (later checked out at `0faeb6dc`) with a `node_modules` junction to the main checkout's.
  - Each time, the junction was removed with `rmdir`, then the worktree with `git worktree remove --force` and `git worktree prune`. The main checkout's `node_modules` is intact.
  - The whole directory is removed.
  - Kept: `reports/review-5-mutation-selection.log`, the probe output for I-1.
- **Left by the product's own tool:** `.stryker-tmp/sandbox-97lFrB` and `…\sandbox-XD8yjD`.
  - They come from two Stryker dry runs that stopped on tests already failing.
  - They are left because they may hold links into `node_modules`, and a recursive removal could reach through them.
  - The next StrykerJS run, or a manual removal that leaves links alone, clears them.
- `dist/` was rebuilt by `npm run build`. It is product output that git ignores.
- `git status --short` in the worktree is empty.

## Questions to the orchestrator

1. Does the plan section with *Change* `guidelines/testing.md` · `guidelines/coding-saved-game.md` name the version-14 refusal case, `tests/sim/saved-game-spells.test.mjs` and the data bounds of Otulina (M-1)? Recommended: yes, add them there.
2. Is slice 8 told that a cast of „Otul” sets the count and does not add to it, or that it must raise `WRAP_MINUTES_MOST` with it (M-2)? Recommended: carry this into slice 8's handoff.
3. For I-1: widen this slice to `stryker.config.json` and fix all three missing files in one edit. Recommended: yes.

**Unread material:** `foundations/part_map.md` beyond line 65 (the dispatch names 34-65; I read those). Everything else the dispatch names I read whole. That covers the four guideline files, `src/browser/AGENTS.md`, the passages, and the foundation entries D-58, D-141, D-142, D-146, D-147, D-206, D-213, D-386 and `save-version`. For the test ranges of `tests/sim/saved-game.test.mjs` I read the whole diff of the range instead of each range on its own.

**Searches not found or unclear:**
- `stryker.config` and `mutation_test_selection` in `plan.md`: not found, which is the basis of I-1.
- Whether a cast of „Otul” during an Otulina resets or adds: D-58 says „gives 60 minutes” and does not settle it (M-2).
