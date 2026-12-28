PASS 1d40d302ca8f0396b76f1fa6607dd0662a872843

# Review of the renumbering and of the merge of `main` (cc739032..1d40d302)

The two sides hold together. A camp program neither offers, takes nor loads a craft that needs the furnace, and the saved game is version 36 with version 35 of `main` carried. No blocking finding.

## Findings

### Critical, Important

none

### Minor

1. **Two comments cite the wrong decision for the camp's rule.** `src/browser/sim/camp-programs.ts:42` and `src/browser/view/program-editor.ts:363` give D-996 for "a camp program makes nothing whose recipe asks for a place of work". D-996 says what the sword is. The rule is the first sentence of D-992 („Wytwórz” "with every thing that needs no furnace"). A reader who follows the number does not find the rule. Every other comment on the camp's lists cites D-992.
2. **No test holds the kind passed from the rule panel to `switchItems`.** `src/browser/view/rule-panel.tsx:220`. With `programKind` taken out of that call in the built code, both files `camp-programs.test.mjs` still pass, because the parameter defaults to `"map"` and so its omission is silent. The consequence is small: the switch writes the first known target in the data's order, and rope, which the sword needs, stands before the sword. The program check would refuse the sword anyway. `switchItems` itself is held by a test.

## What was judged

**Renumbering (f9433fbb).** I applied the map D-991..D-999 to D-993..D-1001 in one pass, on whole numbers, to the blobs of cc739032. The result is byte for byte f9433fbb in all 49 files that held such a number, and the commit changes no other file. No line of the merged tree carries D-991 or D-992 in the task's old meaning: the lines with these numbers are those of `main` plus the four new `decision:` lines of the merge, all of which quote D-992 of `main`. In the record directory the two numbers stand only in `cycle.md` and the handoffs and reports of this merge. The merger's counts for the record could not be repeated, since that directory has no earlier state.

**Decisions.** The two sides changed no decision in common (61 entries changed or added by the branch, 28 by `main`). Every changed entry stands in the merge as its side wrote it, and none is lost. The one entry the merge altered is D-992, in *Verification* only: the words dropped are the part the new tests hold, and the rest (the stock, the campfire of the camp) stays named as unchecked. No binding sentence changed.

**Entries of `main` that bear on the touched parts.**

- D-991, D-992: the code, the check, the strict load and the reader do what they say about the furnace; the closed lists hold no furnace action or condition.
- D-206: every program of a version 35 document keeps its kind and both assignments. `DOCUMENT_OF_35` is deep-equal to `DOCUMENT` of `main`, and `DOCUMENT_OF_34` is the same on both sides.
- D-240, D-242 and `catch-up-state`: `passTogether` in `loop.ts` runs each map run to its end on its own and relies on no character reaching another inside a map run. The furnace and the counts of things made there belong to one map run, so they do not break this.
- D-170, D-165, D-166, D-167, D-169: they changed the assignment and naming of programs; no new file of the branch uses the removed fields `pickedPrograms` and `lastUsedPrograms`.
- D-213, D-546, D-547 and the guideline `coding-saved-game.md`: version 35 has its document, its own file of the fields test and its row of refusals, as the guideline of `main` asks.
- `stryker-mutant-first-failure`, and the new sentence on the test runs of the mutation tool: they touch no part of this change.

**Changed invariant tests:** `saved-game-reader` (new file for version 35, the furnace rows moved to the shared fixture) and `save-version` (version 35 added). Neither is weakened. The branch's plain test of version 34 was dropped for `main`'s fuller one, which makes both of its assertions.

**The failing test of `tests/quality`.** `test_child_left_running_by_an_exited_process_is_killed` is not caused by this change. With the Python of `.runs/quality-venv` it fails on `origin/main` 0fb06f6e (2 of 2 runs) and on the head (2 of 2). With this computer's own Python, no virtual environment, it passes on `origin/main`. A likely cause, inferred from the code and not proved: `python.exe` of a virtual environment on Windows is a launcher that starts the real Python as its child, so the child the test leaves is a grandchild of the process `kill_tree` looks under. `npm test` runs `python -B scripts/test.py`, which passes its own interpreter on, so the gate should meet the failure only when started with the environment's Python. I did not run the gate to confirm that.

## Declined to judge

- The fragility of `kill_tree` under a virtual environment's Python: outside the task, the same on `main`.
- Whether the changes of `main` meet their own tasks: reviewed there; judged here only against the furnace change.

## Checks

| Check | Result |
| --- | --- |
| The map applied to cc739032 and compared with f9433fbb (script) | equal, 49 of 49 files |
| Decisions of the merge base, both sides and the merge compared entry by entry (script) | no entry changed by both; only D-992 altered in the merge |
| `npm run typecheck`, `npm run build` in a copy of the head | passed |
| `heavy.py -- node --test --test-concurrency=4` on the camp, carried, furnace, saved-game, forge, reforge, sword, catch-up, loop and rule-editing files | 649 tests, 649 passed, 392 s |
| Nine guards of the camp rule removed one at a time from the built code, against the two `camp-programs.test.mjs` | six caught; three survived: the panel's call (Minor 2), and the check in `mayBePicked` and the filter in `addedRuleAction`, which cover each other |
| `DOCUMENT_OF_35` and `DOCUMENT_OF_34` compared with `main` | deep-equal |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 error, 0 warn |
| `test_invariant_support.WindowsExitedProcessCleanup` on `main` and on the head | as above |

Free memory before the runs: 15.9 GB.

**Not run:** the full gate (as the handoff says); `tests/browser`, `tests/invariants` and a walk in a real browser, so the camp editor beside the furnace is unverified there; the merger did not run them either. `known-game.mjs` of the browser tests now makes a camp program and is held only by CI.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-170, D-991 to D-1001 read whole, and the binding sentences of D-94, D-140, D-164, D-165, D-171, D-180, D-182, D-190, D-239 to D-243, D-246, D-247, D-206, D-384, D-386, D-402, D-447 and D-546, to judge what `main` brought against the furnace.
- `src/browser/sim/loop.ts`, `game.ts`, `carried-save.ts`, `program-check.ts` and the picks of the view: the diff of `main`, for what the furnace may meet.
- `tests/invariants/loop2_invariant_support.py`, `kill_tree`: for the cause of the failing test.

## Working copies

Two worktrees, `.runs/review-merge/head` and `.runs/review-merge/main`, with helper scripts: all removed, the directory too. By mistake one typecheck and build ran in the reviewed worktree itself, before the copy existed: it rewrote the ignored `dist/` from the same head. No tracked file changed (`git status` is empty, HEAD is 1d40d302).

## Unread material

- The rationale and the rejected options of the decisions `main` changed: read as a diff, with long lines cut. Their binding sentences were read whole, save those of D-166, D-167, D-169 and D-446, read as a diff only.
- `guidelines/testing.md`, `coding.md`, `coding-saved-game.md`, `styleguide-browser-view.md`: only the changes of both sides were read, not the files whole.

## Searches not found or unclear

none
