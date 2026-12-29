PASS 90b88a526ad2b581b9d56c158d13caf63711f0e7

# Review of the merge of origin/main e78eadf3c (PR 292) into da8a36452

Range: the merge commit 90b88a526, parents da8a36452 and e78eadf3c, merge base aa9dd939.

## Findings

None: no Critical, Important or Minor finding.

The two sides hold together:

- Conflict resolution (`git show --remerge-diff HEAD`): one file, `tests/sim/waited-things.test.mjs`. Both sets of tests are kept, the conflict markers are gone, and the only further edit is the quotation of D-244 in the test "a character at the camp makes a thing only by the rule that makes that very thing". The new words stand word for word in D-244 as merged. No other file differs from the automatic merge.
- Quotations: all 17 `// decision:` quotations of the three test files PR 292 touched are found in their entries of the merged `foundations/decisions.md`.
- Foundation: PR 292 changed only D-94 among the entries of `decisions.md` (one hunk). The branch did not change D-94, and its changes to the foundation, guidelines and README add no line about mutation testing, StrykerJS, D-94, D-95 or WAY-253. D-179 and D-439, which the new tests of main quote, are the same on both sides; D-244 is changed by the branch only.
- Tests of main against the branch's code: the three files pass on the merged tree. The new restart test of `whole-take.test.mjs` has no positive control of its own, so I checked that with 20 berries in place of 19 the same restart is accepted on the merged tree: it is, so the refusal still comes from the short whole set.

## Declined to judge

- Whether the mutation run of this request fits D-94 as PR 292 rewrote it (once for a request, at most 15 minutes, on altered rules): a step of the cycle, not a property of the merge; the cycle record that would show it is not named by my handoff. Outside the question of this review.

## Checks

- `git rev-parse HEAD`: 90b88a526ad2b581b9d56c158d13caf63711f0e7, exit 0. `.the-way` HEAD equals the pinned gitlink bc3ad67ed.
- `node --test --test-concurrency=2 tests/sim/waited-things.test.mjs tests/sim/judging-whole-take.test.mjs tests/sim/whole-take.test.mjs` (with my probe file in the same command): 30 pass, 1 fail; the one failure was my probe file, which did not load because I wrote its import path wrongly. On `dist/` as built by the orchestrator (file time 15:08:00, commit time 15:08:23); I did not rebuild.
- The probe with the path corrected, `node --test --test-concurrency=2 --test-name-pattern="probe|own character" .runs/review-merge3/restart-probe.test.mjs`: 2 pass, exit 0 (`tail` pipeline).
- Script comparing each `// decision:` quotation of the three files with its entry: 5, 6 and 6 quotations, 0 not found.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors, exit 0.
- Not run by me: `npm run build`, prettier, eslint (the handoff gives them as run with exit 0); the full `npm test` (forbidden on this computer, CI is the gate).

## Reaches beyond the dispatch

- The branch side's diff of `foundations`, `guidelines`, `README.md` and `src/browser/sim` file names (from aa9dd939 to da8a36452), to see whether the two sides meet.

## Working copies

`.runs/review-merge3/` in the worktree (a quotation script and a probe test): removed. `git status --short` is clean.

## Unread material

The diff of PR 292 over `foundations`, `guidelines`, `README.md` and `tests` was read whole. `guidelines/testing.md` was read only as that diff, not as a whole file: the handoff names it as part of what PR 292 brought, and no file of the merge's own change falls under its mutation rule. Of the branch's changes to the foundation I read headings of hunks and searched lines, not the whole diff.

## Searches not found or unclear

- The handoff says the changes of `decisions.md` by PR 292 have D-244 among them. `git diff aa9dd939 e78eadf3c` changes D-94 only; D-244 is the same at aa9dd939 and e78eadf3c.
