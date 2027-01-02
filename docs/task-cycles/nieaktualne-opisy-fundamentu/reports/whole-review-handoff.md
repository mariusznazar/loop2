# Handoff — review of the whole change

You review the whole change of a task cycle of the-way, which you did not make. Read-only: change
no tracked file, make no commit.

- Worktree (work from its root): `the task's worktree`.
  Write nothing under `the main checkout` outside it.
- Method: `.the-way/task-cycle/review/SKILL.md`, read whole. You select your own foundation and
  guidelines, by the parts of the change.
- Task (frozen): `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md`. Plan: `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md`.
- Range: the task's base is `060e67a25`; the head is the branch's head. The target branch was merged
  twice on the way (`c6852f9a6` of `7978253b1`, `0cb028389` of `a42951e35`). The task's own change is
  `git diff a42951e35...HEAD`; read that diff whole. The second merge had conflicts: judge its
  resolution too (`git show --remerge-diff 0cb028389`).
- The task moved no pin.
- Irreversible operations: none.
- Your report: `docs/task-cycles/nieaktualne-opisy-fundamentu/reports/whole-review-report.md`. It is the input of the cycle's scripts, so
  write it as a file; its first line is `PASS <sha>` or `FAIL <sha>` as your method gives. For each
  blocking finding name the slice it comes from, or that it comes from none.

## All the tests

Run of all the tests in GitHub CI on 47f566f0afc4ff342e8bebff24a86890a5a4c3d7 (the head you review): https://github.com/mariusznazar/loop2/actions/runs/53303823585 — success at 2027-01-02T13:42:35Z. An earlier run on c6852f9a6 also succeeded.

Repeat no test that run gave on the same commit. Do not run all the tests yourself, nor a whole
directory of `tests/sim` or `tests/view`: GitHub's run gives them. A focused probe runs with only
the test that should catch it. `tests/quality` goes in the background through
`python the shared heavy-run queue script -- <command>` with
`LOOP2_INVARIANT_PROCESSES=2`; wait for it in a loop. At least 5 GB of free disk before tests and
builds; one browser at a time, headless, at least 6 GB of free memory.

## What to read about the making

Reports of the executors, all under `docs/task-cycles/nieaktualne-opisy-fundamentu/reports/`:

- the slices without a review of their own: `slice-NN-report.md` for 01-18 and 23-28 (05 and 07
  included), slice 27 with a walk in the running game;
- `foundation-report.md`, the agent of the plan's Foundation entries;
- `merge-report.md`, the agent that resolved the second merge and checked slices 6, 14 and 18 again.

Judge every slice that had no review of its own, and the foundation entries.

Concerns left open by executors, to judge: under the new condition of D-532 no decision may plainly
name the chronicle's tab and filter, and the previous-save privilege the page keeps, as a memory;
D-550 points to D-532 for what the scene may remember, but D-532's first paragraph lists nothing now;
parts of D-04 about tutorial hints are listed as unchecked; one match of the task's phrase search
stays in *Rejected* of D-276; the role `page` got a second use in the table of roles of the
styleguide with no sentence of a decision; the step "Ruszamy" of `src/browser/sim/data/hints.ts`
still makes the promise the task took out of the hint „Odkrycie”.

Minor and out-of-scope findings of the slice reviews are in `review-slice-19-report.md`,
`review-slice-19-fix-report.md`, `review-slice-20-report.md`, `review-slice-21-report.md` and
`review-slice-22-report.md`. Say for each Minor one whether you list it as your own finding.

## The slices

## Slices

| Slice | Base | Class, executor and model | Risk | Head | Mechanical check and retry | Review, fix and review of the fix |
|---|---|---|---|---|---|---|
| Foundation entries | 060e67a25 | strongest, claude-opus-5-6 | none | cbe328163 | 2 entries, 2 commits, clean tree, foundation check 0 errors | judged by the whole-change review |
| 1 | cbe328163 | same, asked for sonnet | none | 3453a0df8 | done with concerns; clean tree, files in Change plus tests/invariants/test_loop2_container_isolation.py (sent back); foundation check 0 errors, 4 test files pass; archived copy of a hooks page unverified (429) | judged by the whole-change review |
| 2 | 3453a0df8 | asked for sonnet | as plan.md | e3e55690d | done; clean tree, decisions.md only; foundation check 0 errors; added sentences with no test went to unchecked parts | judged by the whole-change review |
| 3 | e3e55690d | asked for haiku | as plan.md | 49ba52071 | done; 7 sim test files and quality test pass; sent back for D-309 and D-24 Verification; three edits first made in the main checkout and reverted by the executor, checkout clean | judged by the whole-change review |
| 4 | 49ba52071 | asked for haiku | as plan.md | 7f96da67a | done; 4 sim test files and quality test pass; sent back for the resource clause of D-192 Verification | judged by the whole-change review |
| 5 | 7f96da67a | asked for haiku | as plan.md | 96ecde1e2 | done; 3 view test files and quality test pass; comment lines only; the executor left .runs/slice-05, removed by the orchestrator | judged by the whole-change review |
| 7 | 96ecde1e2 | asked for haiku | as plan.md | b845fe96d | done; view tests and quality test pass; sent back for glossary and comments on the badge over the head; report first written to the main checkout's ignored .runs, moved by the orchestrator | judged by the whole-change review |
| 8 | b845fe96d | asked for haiku | as plan.md | fd12fad3d | done with concerns; view tests and quality test pass; headquarters-screen quotation of D-446 updated outside Change (needed for the check); the concern that the game has one archetype does not hold: assets/sprites holds the pictures of mage, craftsman and cook | judged by the whole-change review |
| 9 | fd12fad3d | asked for sonnet | as plan.md | 9baa396ee | done; 4 test files and quality test pass; D-40 at 597 words; sent back for a Rationale sentence; the comment of --text-label goes to slice 23 | judged by the whole-change review |
| 10 | 9baa396ee | asked for haiku | as plan.md | 0ee381bf0 | done; chronicle and tracker tests and quality test pass; English words of the new D-526 sentence are the executor's | judged by the whole-change review |
| 11 | 0ee381bf0 | asked for haiku | as plan.md | 35ec20c9c | done; 2 view test files and quality test pass; report first written to the main checkout's ignored .runs, moved into the worktree; the executor dispatched an agent of its own against its method, and the work was that agent's | judged by the whole-change review |
| 12 | 35ec20c9c | asked for haiku | as plan.md | 59ca10056 | done; 4 view test files and quality test pass. unread material, reports/slice-12-report.md: the guidelines and the decision template and skill; bears on nothing, since the slice changes two sentences by ready words and the quotations of tests, which the foundation check compares | judged by the whole-change review |
| 13 | 59ca10056 | asked for haiku | as plan.md | 3cc4dc3d0 | done; 4 scene test files and quality test pass; sent back for the mage's head in D-321, D-322 and test comments | judged by the whole-change review |
| 15 | 3cc4dc3d0 | asked for haiku | as plan.md | 2796eee5b | done; 3 view test files and quality test pass; English words of the new sentences of D-518 and D-600 are the executor's. unread material, reports/slice-15-report.md: the styleguide; bears on nothing, since no file of the product's view changes | judged by the whole-change review |
| 16 | 2796eee5b | asked for haiku | as plan.md | 358c2d28e | done; menu-bar, http and quality tests pass; the four questions of the report are answered by the task's rule: lines that exist count, the ready words served a clause that is gone, and the foundation step writes by the element's files without a skill tool | judged by the whole-change review |
| 17 | 358c2d28e | asked for haiku | as plan.md | 02200742d | done; account-api and quality tests pass; sent back for the parts of D-117 Verification, D-400 needs no change. unread material, reports/slice-17-report.md: the coding and testing guidelines before editing; bears on nothing, since testing.md was read after and the change to tests is comment lines | judged by the whole-change review |
| 19 | 02200742d | asked for haiku | as plan.md | 9af1f6543 | done; craftsman-sprites test passes; foundation check 0 errors | FAIL 9af1f6543 (1 Important: a false deferral of the test of D-273, from the task and plan), fix c555ef3e2, review of the fix PASS; 2 Minor kept for the whole-change review |
| 20 | c555ef3e2 | asked for haiku | as plan.md | 6d7f9a52e | done; typecheck and quality test pass; one comment | PASS 6d7f9a52e; 1 Minor and 1 out of scope kept for the whole-change review; the log of the quality test was removed with the working directory by the orchestrator, so the reviewer could not see it |
| 21 | 6d7f9a52e | asked for haiku | as plan.md | f74856a26 | done; 3 invariant test files, png-check and quality test pass; drawings.mjs needed no change | PASS f74856a26; 2 Minor kept for the whole-change review; a real file with ? in its name is checked only by CI on Linux |
| 22 | f74856a26 | asked for haiku | as plan.md | 7a95e22f0 | done; typecheck, drawing-variants, drawings-unit, drawings build and quality tests pass; the comment of drawings-motion was changed by slice 15 | PASS 7a95e22f0; 1 Minor kept for the whole-change review |
| 23 | 7a95e22f0 | asked for sonnet | as plan.md | cd6d99454 | done with concerns; typecheck, 3 test files and quality test pass; concerns for the request: a second case where the container takes the focus, and the role page got a second use in the table with no sentence of a decision | judged by the whole-change review |
| 24 | cd6d99454 | asked for haiku | as plan.md | 7fb1d002f | done; typecheck, tracker and quality tests pass; sent back for two more comments in the controls. unread material, reports/slice-24-report.md: the styleguide after line 778; bears on nothing, since only comments change | judged by the whole-change review |
| 25 | 7fb1d002f | asked for haiku | as plan.md | b1c3eb8c3 | done; typecheck, tutorial-layer and quality tests pass. unread material, reports/slice-25-report.md: the styleguide after line 778; bears on nothing, since only comments change | judged by the whole-change review |
| 26 | b1c3eb8c3 | asked for haiku | as plan.md | 85ad70b4a | done; typecheck, 3 view tests and quality test pass. unread material, reports/slice-26-report.md: the styleguide after line 778; bears on nothing, since the change is a name and a comment | judged by the whole-change review |
| 27 | 85ad70b4a | asked for sonnet | as plan.md | fb90eec46 | done with concerns; hints test failed first and passes, skill, private paths, instructions and quality checks pass; walk passed at 1280x720, phone layout of the hint unchecked; parts of loop2-play not compared with the game are listed in the report; the step Ruszamy still makes the same promise (out of scope) | judged by the whole-change review |
| 28 | fb90eec46 | asked for haiku | as plan.md | 2397fb215 | done; scene-art, deploy, private-paths tests and instruction check pass; the half resolution of a frame confirmed on 286 real frames | judged by the whole-change review |
| 6 | c6852f9a6 | asked for haiku | as plan.md | 5047927d0 | done; headquarters, run-screen-phone and quality tests pass; English words of the new sentences of D-275 and D-502 are the executor's. unread material, reports/slice-06-report.md: guidelines/coding.md, the decision skill, most of the styleguide; bears on nothing, since the change is two sentences of decisions and comment lines of tests | judged by the whole-change review |
| 14 | 5047927d0 | asked for sonnet | as plan.md | ad9ec9d08 | done with concerns; foundation check, instruction check, 3 view test files and quality test pass; concerns for the whole-change review: under D-532's new condition no decision may plainly name the chronicle's tab and filter and the kept previous-save privilege as a memory (grep only); the tutorial-hint parts of D-04 are listed as unchecked | judged by the whole-change review |
| 18 | ad9ec9d08 | asked for haiku | as plan.md | 15d8a29cc | done with concerns; tabs browser test, png-check, directory and quality tests pass; foundation check failed (the new tests/static-files.test.mjs claimed by no part) and one match of the phrase search in Rejected of D-276; the browser test grew from about 10 s to about 230 s; the tab bar of the journey screen in the phone layout seen away from the top after a scroll, cause not established; all taken up at the merge of main | judged by the whole-change review |
