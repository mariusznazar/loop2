PASS 4330f7ef00f9c8955515e7dc79c0b83f6d798ac3

Review of the fix of Slice 14's finding, range `e9c4acade..4330f7ef0`. HEAD of the worktree is the head given.

## The finding of the findings file

**Important 1, the notice does not name a lost function: fixed.** `carriedFunctions` gives the names of the lost functions and, apart from them, whether the list could be read. The report has the loss `function`, and the notice writes „funkcja {nazwa}”. Case 1 of `review-slice-14-probe.mjs` now gives „Przepadło: funkcja Ognisko nocą.”, with „Jedzenie” and „Zwiad” on the list and no part „Funkcje” named. The part stands only where the list itself cannot be read, which the test "a list of functions nobody can read is named…" holds.

## Findings in the fix

- **Critical, Important:** none.
- **Minor:** none.

What I looked at in the diff:

- D-96 names „a function” among the lost things, which agrees with the code. The tests of the notice and of the report hold it.
- The changed expectations follow from D-96 and D-206. They name each function where they named one part, so no assertion is weaker. The new test holds the case of the finding.
- I found no other place that states the old behaviour: I searched `functions.unread`, „część Funkcje”, `LostKind`, `loss.kind` and `kind: "part"` in `src`, `balance`, `guidelines` and `foundations`.
- No code is made for a test.
- Not in „Przepadło”: a function unreadable only in the copy of a map run (probe, case 4). I agree with the author's choice: the player's list keeps its own version, and the kept program is named and shows the name in its rule.

Minor findings 2 and 3 of the review of Slice 14 are not in the findings file and stand as they were; they block nothing.

## Declined to judge

None.

## Checks

| Check | Exit | Result |
|---|---|---|
| `node .runs/task-cycles/funkcje-w-programach/reports/review-slice-14-probe.mjs .` | 0 | finding fixed; 0 faults in 18 125 damaged documents |
| `heavy.py -- node --test --test-concurrency=2` of `carried-functions`, `carried-notice`, `carried-save`, `carried-programs`, `carried-outings`, `page-carried-save` | 0 | 131 pass |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | |
| `npx eslint` of the five changed code and test files | 0 | |
| The built files of the three changed modules compared with a compilation of their sources | – | same |

Not run by me: the sweeps, the size test and Prettier, which the fix report gives as passing; no browser, so the new sentence was read from the output of `carriedNotice` and not seen on a page. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

None beyond the search above.

## Working copies

No working copy. One log of the tests stood in the session's scratch directory, against the handoff's rule on places; it is removed.

## Unread material

None.

## Searches not found or unclear

None.
