PASS 2bae3c417f76206ce43e5b3f168736645307bc98

Review of the return step (effda7469) and of the merge of main (request 300), range 69ffc6e80..2bae3c417. No blocking finding, no new Minor. D-546 and D-386 were read whole at the orchestrator's later request; the reader of saved games holds against both.

## Critical, Important, Minor

None.

## What was judged

**The return step.**

- D-549, *Verification*: it now names what nothing checks, in place of "the parts no invariant and no test holds". Each other part of the entry has a holder. The register, the successor and the direction of a condition are quoted by `decision: D-549` lines in `former-names`, `carried-programs`, `carried-save` and `carried-decisions`. The sentence on the wear is held by `carried-team.test.mjs:226`, which I opened: it covers a renamed key alone, both orders of the two keys, two former keys, and a count above the blows. The binding text is not altered by this commit.
- `guidelines/testing.md`, the run of one file: "nobody requires a full run on the computer the change is made on" says what D-77 says. The former words told the reader to run single files, which D-77 does not. The *Command* row and `README.md` say the same.
- Repeated search over the tree for the old rule ("before a request", "przed requestem", "full gate", "pełny przebieg"): no place outside `foundations/decisions.md` still states it.
- `AGENTS.md` does not differ from the base 76717179d.

**The merge.**

- The tree of 2bae3c417 equals what `git merge-tree` makes of effda7469 and 98a2a30c3 (8ac726fba), so nothing was changed by hand in it.
- Three files are touched by both sides, each in separate passages. D-1070 stands apart from D-77 and D-549. The part map has both new rows. In `coding-saved-game.md` main's sentence on `stepTo` and the task's step 4 do not bear on one another.
- `saved-game.ts` is the one place where the code of the two sides meets: the reader takes its checks from there and passes its result through the load. Main replaced the list `MOVES` by `movesCharacter`. Run on every row of the actions, it gives the same four as the removed list: `wander`, `walkTo`, `walkToCampfire`, `walkToFurnace`. The reader does not read `game.run.current`, so the field stays rightly listed as skipped. The shape of the saved game did not change and no version was raised.
- The new `tests/sim/saved-game-moves.test.mjs` moves 371 Node files to the next share of `PARTS`, all under `tests/sim/saved-game-pieces` and later or `tests/view/`. No `tests/sim/carried-*` and no `tests/balance/` file moves, so the slow files stay where the task weighed them. Whether the four parts still end together only the run on GitHub shows.

**D-546 and D-386, the reader `carried-team.ts` and its tests, range 76717179d..HEAD.**

- **D-546 holds.** The gear of a run and of a loop goes back to its character with its wear. `readOuting` reads the wear of an outing through the same `carriedTeam`, and passes on the former names, so the change reaches the team, the manual run and the loops alike. A run going on gives its own wear; a run that ended gives nothing back a second time. Probe: in each of the 9 full documents, `stick` renamed to a former key in the wear of the team, the run and the loops gave the same game and the same losses as today's key. A run going on carried the run's count, an ended one the team's.
- **D-386 holds.** The change adds no limit: a count at or above the blows a weapon bears is carried as it stands, and `wear` of the load compares it with nothing. The test has the case 9 for a weapon that breaks at 8. In the probe counts up to 19 were carried, and the load took each of the 9 games. The load itself is not changed by the task.
- What no committed test holds: the renamed key in the wear of a run or a loop, as against the team. It is one function with one call, so this is not a finding; the probe covers it today.

## Declined to judge

- The rules of request 300 themselves (the price, the landing and the camp refusals moved to a case of each kind): reviewed and merged on main; judged here only where they meet this task.

## Checks

| Command or method | Result |
|---|---|
| `node scripts/build.mjs` | exit 0 |
| `node --test --test-concurrency=2` on every `tests/sim/carried-*.test.mjs` and `saved-game*.test.mjs`, with `former-names`, `gear-wear`, `cooking-tree`, `archetypes`, `content-identifiers` and `tests/open-in-browser.test.mjs` | 569 pass, 0 fail, 0 skipped; 406 s on this computer |
| `python -B scripts/test.py <file>` for `test_new_mechanic_entries`, `test_node_script_rules`, `test_guideline_tables`, `test_gate_parts`, `test_node_test_selection`, `test_mutation_test_selection`, `test_ci_workflow`, `test_function_and_file_size` | exit 0 each |
| `foundation_check.py` | exit 0, 0 errors |
| `check_instructions.py` | exit 0, 0 error, 0 warn |
| Probe of the renamed wear in 9 documents, and of `movesCharacter` over all actions | as above |
| `git merge-tree`, the files both sides touch, the shares of `PARTS` before and after | as above |

Not run: the other tests of the simulation, the view, the balance, the server and the browser, and the remaining tests of `tests/quality` and `tests/invariants` (no full gate locally, by the handoff); the run on GitHub is their check. The times on GitHub (500 s, 15 s, 90 s) are unverified for the same reason. No check ran over 15 minutes. The first start of the Node batch ended with exit 127, before its script existed; it ran no test and was started again.

## Reaches beyond the dispatch

- D-413 in `foundations/decisions.md`: D-77 rests on it.
- D-1070 and the invariants `new-mechanic-entries` and `former-identifiers`: what the merge brought and what D-549 names.
- `carried-closing.ts`, `carried-outings.ts`, `closed-outings.ts`, `former-names-lookup.ts`, `action-kinds.ts`, in passages: the way of the wear for D-546, and `movesCharacter`.
- `author-return-report.md`, `review-whole-findings.md`, `review-fix-report.md`: the claims to verify and what was already found.

## Working copies

`.runs/review-return/` (two run scripts, a probe, outputs), removed with its directory. The build wrote the ignored `dist/` of the reviewed worktree, as `npm test` does; no tracked file changed.

## Unread material

- `guidelines/testing.md` and `guidelines/coding-saved-game.md`: read in their changed passages and the sections around them, not whole. They were not compared with the templates of the-way.
- The diff of request 300 in the simulation: read whole for `saved-game.ts`, its new test, the new invariant test, the foundation and the guidelines; `action-kinds.ts` in part; the other files by name only.

## Searches not found or unclear

None.
