done

# Renumbering of the task's decision and merge of origin/main

Worktree `.runs/merge-wt`, branch `task/czekaj-na-komplet-merge`. Nothing pushed. No tracked file of the first worktree changed.

## Commits

- `9dc2cb21f` renumbering pass alone: the task's D-1021 is now D-1022.
- `2bfeea32b` merge of origin/main `459233816`; saved game version 40.

## Renumbering

Map: D-1021 to D-1022. It was the only new decision of the task against the merge base `b36ae9aa2`; origin/main's highest number was D-1021, and D-1022 was free.

- Branch files: 23 references in 11 files, 23 D-1022 after the pass, no D-1021 left before the merge.
- Record: 42 references rewritten in the files of the record (cycle.md, handoffs, reports, findings).
- Left as they are: the three mentions of D-1021 in the texts of this reconciliation, namely cycle.md's event row "renumbering D-1021 and merge of origin/main" and two in `merge-handoff.md`.
- The Events row of cycle.md still needs the map (step 5 of the renumbering section); I did not write it.

## Merge

Six conflicts, all in `tests/sim/`; `src/`, `foundations/` and `guidelines/` merged with no conflict.

- `SAVED_GAME_VERSION` is 40; `DOCUMENT` and `HEADQUARTERS` of the fixture say 40.
- `carried-document-38.mjs` (added by both sides, documents equal, header comment differs): main's kept. `carried-fields-38.test.mjs` was equal on both sides.
- New `carried-document-39.mjs` (main's `DOCUMENT` at `459233816`, copied whole) and `carried-fields-39.test.mjs`.
- `carried-versions.test.mjs`: the two version 38 tests are one (main's camp and lantern assertions and the branch's "no switch" assertion, so its title names both); a new test for version 39; `DOCUMENT_OF_39` in both loops and the `ROPES` and `ENCHANTED` tables.
- Version refusals extended to 39 in `saved-game.test.mjs`, `saved-game-spells.test.mjs`, `saved-game-pieces.test.mjs`; `camp-programs.test.mjs` asserts `SAVED_GAME_VERSION`.
- `waitForAll` needed no code change: it stays optional with the one value `true`, and a version 39 save, which lacks it, is carried without the switch.

## Step 3: do the two sides hold together

I found no place to change. `tripKomplet`, `waitedThings` (`takenBy`, `makersOf`, `bringersOf`) and the gear rules of a waiting loop read items from the data rows and name no item. The camp can make neither breastplate nor iron pickaxe (both need a furnace, D-992), so neither has a maker at the camp. A probe on the map `forest` with a plan taking `breastplate` and `ironPickaxe` and waiting for the set: both are in the whole set, both missing from an empty chest, nothing missing from a chest that holds them. I did not read main's whole diff; the parts read are the simulation, the two view files `body-row.ts` and `gear-lines.ts`, `item-target-pick.ts`, `program-editor.ts` and the saved game tests. The review of the merge judges the rest.

## Own-work check

Requirement most at risk: a version 39 save, with main's new counts, is carried with nothing lost and no switch. Check: the new version 39 test in `carried-versions.test.mjs` and `carried-fields-39.test.mjs`, both inside the run below. Passed.

No walk: the merge adds no behaviour of its own beyond the version number.

## Checks

| Command (in `.runs/merge-wt`) | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` (after the pass, and before the merge commit) | 0 | 0 errors |
| `npm ci --no-audit --no-fund` (queue) | 0 | needed: the build looks for `node_modules` in the worktree itself |
| `node scripts/build.mjs` (queue) | 0 | first two tries exit 1 for the missing modules; `npm ci` then fixed it (the first `npm ci` call, through `cmd /c`, ran nothing) |
| `node --test --test-concurrency=2 --test-reporter=dot "tests/sim/**/*.test.mjs" "tests/view/**/*.test.mjs"` (queue, `--free 5`) | 0 | all passed; 08:51:32 to about 09:17, with other sessions' tests and a mutation run beside it |
| `python -B -m unittest tests/quality/test_function_and_file_size.py tests/quality/test_guideline_tables.py` (queue) | 0 | 4 tests |
| `npx prettier --check` on the files differing from origin/main | 0 | first run warned on `saved-game.test.mjs`, formatted before the commit (line wrap only, during the test run) |
| `npx eslint` on the same code files | 0 | |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 errors, 0 warnings |

Not run: the full gate, `npm test`, the other tests of the repository, StrykerJS, a browser.

## Working copies

`.runs/merge/` of the task's worktree (two scripts, a probe, logs): removed. `.runs/merge-wt` is the worktree of this handoff and stays; `npm ci`, the build and `.the-way` initialization left `node_modules/` and `dist/` in it.

## Other places that state what changed

Searched for version 38 and 39 and `SAVED_GAME_VERSION` over `foundations`, `guidelines`, `src` and `tests`, and `^+.*39` in the branch's diff of `foundations`. No foundation or guideline text says 39 for this task's change. Changed: the places listed under Merge. `carried-waiting-loop.test.mjs` builds its waiting document under version 37 and was left so: the reader does not depend on the number there.

## Unread material

- `.the-way/task-cycle/skill/SKILL.md`: read whole. `change/SKILL.md`: read whole; `fix.md`, `slice.md`, `walkthrough.md`, `ui_check.md` not read, not my variant.
- Frozen task and plan: not read; the handoff named no section for this stage.

## Searches not found or unclear

- The handoff names the method by `.the-way/...`; in a fresh second worktree it does not exist until the submodule is initialized.
