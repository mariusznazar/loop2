# Report — the fix of the findings of the review of the return step

**Status:** done

## Commits and files

- 57e6ef3d `test: :white_check_mark: hold the fallback scroll of a step below the zones fixed at the top of the window, ...`
  - `tests/view/tutorial-step-place.test.mjs` +53 −0
  - `foundations/decisions.md` +1 −1 (D-536 *Verification*)
- 0dec33fc `docs: :memo: give the measurement in the rationale of D-268 as it was taken: ...`
  - `foundations/decisions.md` +13 −8 (D-268 *Rationale*)

No product code changed. No binding sentence of D-268 or D-536 changed.

## Each finding

### Important 1 — D-268, 105 and "sixteen more" files: fixed

Recounted: `git grep -l 'page-document.mjs' <commit> -- 'tests/*.test.mjs' | wc -l` gives 105 at be1c3c1c, 111 at b6e03ef6 and 121 at HEAD; `git -C .runs/base rev-parse HEAD` is b6e03ef6. The rationale now says "with 111 test files on an imitation" and "ten more files".

### Important 2 — D-268, 644 MiB given as the largest file: fixed

The rationale now says "the largest file on an imitation at 1279 MiB" for the base and "the largest file on an imitation at 644 MiB" for the head. It adds: "A test on no imitation, `tests/sim/saved-game.test.mjs`, peaked at 1959 MiB in one of the three runs with 121 files and under 400 MiB in another; whether that is memory running away the measurement does not show." Where the numbers come from: `head-node-memory-run2.txt` (peak_largest_process_MiB=1959, and the command line ends in `tests\sim\saved-game.test.mjs`) and `head-node-memory-perfile.txt`. In that per-file run the file is not among the twelve largest, whose smallest is 393 MiB, so it stayed under 400 MiB. `peak-memory.ps1` records every `*.test.mjs` process, so the list is not limited to files on an imitation. `grep -c 'page-document\|jsdom' tests/sim/saved-game.test.mjs` gives 0, so it is a test on no imitation.

### Important 3 — D-536, the clause claims a test of the fallback scroll; two parts held by nothing: fixed with two tests

Two tests are added to `tests/view/tutorial-step-place.test.mjs`. Their expected values are worked out by hand from D-536 and written out in their comments:

- "where no scroll holds the frame whole in the window, a step scrolls its element's top to the top of the window, below the zones fixed at its top". The element is as wide as the window, from 250 to 1750, and the page can scroll 600 px. One zone is fixed from 0 to 100 and a bar is pinned from 660 to 720, both staying in the window. No scroll holds the frame whole, so the expected scroll is 250 − 100 = 150. It carries the line `decision: D-536` with the whole first sentence of the second paragraph. That quotation has to start at the start of a sentence, and its part "where no scroll does so…" follows a semicolon.
- "a step of a later moment at an element taller than the window leaves it where half of the window's height of it stands in the window, and scrolls it in where less does". The element is 1000 px tall. With 420 px of it in the window (more than 360, less than 500) the expected scroll is 0. With 320 px in the window it is 400: the least of it out of the window, 280 px, then none of it above. It carries `decision: D-536` lines with the later-moment sentence and the first-visit sentence.

Mutation probes, run in a detached worktree of 8bc58654 at `.runs/fix-return/wt` with the new test file copied in, `.the-way` initialized at fad4c659 (the pinned commit) and `npm ci` run:

| Probe | Command | Exit | What failed |
|---|---|---|---|
| unmutated copy | `npm test -- tests/view/tutorial-step-place.test.mjs` | 0 | — (7 pass) |
| A: `return Math.min(high, Math.max(low, Math.round(element.top - freeTop)));` → `return 0;` (react-tutorial-step.tsx:264) | same | 1 | the fallback test, "expected 150, got 0" |
| B: `const wanted = Math.min(element.bottom - element.top, area.height) / 2;` → `const wanted = (element.bottom - element.top) / 2;` (:278) | same | 1 | the later-moment tall test, "expected 0, got 300" |
| C: `.filter((zone) => zone.stays && zone.rect.top <= 0)` → `.filter((zone) => zone.stays)` (:262) | same | 1 | the fallback test |

The code was restored after each probe with `git diff -- src` empty, and the worktree was then removed. Logs: `.runs/fix-return/mutA.log`, `mutB.log`, `mutC.log`, `copy-pass.log`.

The `tests:` clause of D-536 now reads, for these parts: "…or, where no scroll holds the frame whole, the element's top to the top of the window below each zone fixed at its top; the scroll of a step of a later moment only where less than half of its element, or less than half of the window's height for an element taller than the window, stands in the window, or where its place gives its frame no room whole in the window, the least from where the page stands; …". Both parts are now held by a test, so no pair of examples is needed.

### Minor 1 — D-268, "a noise of about 300 MiB": fixed

The base summed peaks are 5517 and 5863 MiB, a spread of 346. The head summed peaks are 5666, 5437 and 5222 MiB, a spread of 444. The rationale now says "within the spread between runs of the same files, about 350 to 450 MiB". The GiB ranges stay as written: 5517/1024 = 5.39 and 5863/1024 = 5.73 give 5.4 to 5.7; 5222/1024 = 5.10 and 5666/1024 = 5.53 give 5.1 to 5.5.

### Minor 2 — D-268, the "So" draws more than the data give: fixed

The rationale now says: "The limit fired in none of these runs: the size of each file and the number of processes at once kept them in bounds. So no count of files is needed to keep the memory of a run in bounds, and none reopens the question; the limit on each process is what stands between a file that runs away and the machine, …". The binding sentence is unchanged.

### Minor 3 — D-536, the clause's "most of its element or its frame stands out of the window": fixed

The clause now follows the sentence: "or where its place gives its frame no room whole in the window" (see the clause quoted under Important 3).

## Checks

| Command | Exit |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` (after `git add` of both files) | 0, "0 errors" |
| `python -B .the-way/instruction-files/check_instructions.py` | 0, "0 error, 0 warn, 134 info" |
| `npm test -- tests/view/tutorial-step-place.test.mjs` | 0 (7 pass), before and after the commits |
| `npm test -- tests/view/tutorial-step.test.mjs` | 0 (30 pass) |
| `npm test -- tests/quality/test_quality_invariants.py` | 0 (8 tests OK) |

Not run: `npm test` without an argument and the whole of `tests/invariants`, as the handoff and D-77 say. No command ran longer than 15 minutes; the three test files together took 17:55:59 to 17:56:56.

## Own-work check

- The requirement this fix most likely misses: the two new tests might pass whatever the code does, as the earlier test at line 100 did. The check was mutations A, B and C above, the same mutations the reviewer used plus one on the zone filter. Each new test fails under its mutation and passes on the code.
- A second risk: the new `decision:` quotations might fail the rule that a quotation starts at the start of a sentence. The foundation check after `git add` reports 0 errors.

## Reaches beyond the dispatch

- `guidelines/coding.md` and `guidelines/testing.md`, read whole, because `AGENTS.md` asks for them before a test is changed.
- `guidelines/styleguide-browser-view.md`, read in part (see Unread material), because `AGENTS.md` asks for it before a file of `browser-view` changes, and `tests/view/**` belongs to that part (`foundations/part_map.md:15`).
- `.the-way/elements/decisions/template.md`, the passages on the `decision:` line and on *Verification*, to check where a quotation may start.
- `.runs/measure/peak-memory.ps1`, to check that the per-file list covers test files on no imitation too.

## Working copies

- `.runs/fix-return/wt`, the detached worktree of 8bc58654 for the mutation probes, with the copied `orig.tsx` and the patch files beside it: removed (`git worktree remove --force`, then `git worktree prune`).
- Left on purpose: the logs of the runs and probes in `.runs/fix-return/`: `mutA.log`, `mutB.log`, `mutC.log`, `copy-pass.log`, `place-pass.log`, `npm-ci.log`, `fc.log`, `ci.log`, `run-*.log`. They are the evidence this report cites. The directory is ignored by git.

## Other places that state what changed

- What I searched for: `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -n` for `105\s+test\s+files|sixteen\s+more|644\s+MiB|1279\s+MiB|300\s+MiB|1959|noise\s+of\s+about|most\s+of\s+its\s+element|where\s+no\s+scroll\s+holds`, and, case-insensitively, for `number\s+of\s+(test\s+)?files|count\s+of\s+files|liczb\w*\s+plików`.
- What I found: no other place states the D-268 numbers; the `1959` hits in `foundations/environment_facts.md` are parts of commit hashes. "most of its element" stands in `src/browser/view/controls/react-tutorial-step.tsx:23` and in the name of the test at `tests/view/tutorial-step.test.mjs:808`. My fix did not change what those two places say, since only the clause's wording changed and not the behaviour. They are listed under Defects left uncorrected. No other statement about a count of files needs a change.
- Code taken over: none.

## Defects left uncorrected

- `src/browser/view/controls/react-tutorial-step.tsx:23-24`, the comment on the component: "it scrolls the page only where most of its element stands out of the window or its frame has no place whole in it". For an element taller than the window, the code at :278 scrolls only where less than half of the window's height of it stands in the window, not where most of the element stands out. The comment of `laterScroll` (:272) says this correctly.
- `tests/view/tutorial-step.test.mjs:808`, the test name "a step of a later moment scrolls the page only where most of its element stands out of the window, …": the same imprecision for an element taller than the window. The test's own cases are not affected.
- `tests/view/tutorial-step-place.test.mjs:124` (before this fix; now further down the file): the existing later-moment test quotes the clause "or less than half of the window's height for an element taller than the window", but none of its cases covers an element taller than the window. The new test now holds that part. The old line still quotes more than its cases hold, and the review's probe B showed that. I did not change it, since that would change an existing test beyond the findings.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1–120, the section "Every value with its source" (690–739), the section "Hints of the tutorial" (1519–1535) and the list of headings. The rest, about colours, controls and screens, I did not read; the change is a test of pure functions of rectangles, with no style.
- `reports/review-return-report.md`, `reports/return-report.md` and the frozen `task.md`, which the handoff offers as context: not read. The findings file was enough for each finding.

## Searches not found or unclear

- The handoff gives the findings file as `.runs/task-cycles/testy-karty-i-python/reports/review-return-findings.md` with no root. Under the main checkout `.runs/task-cycles/testy-karty-i-python/reports/` only `executor-5-report.md` stands. The files are under the task's worktree `.runs/`, which is where I worked.

## Choices

- The two tests go in `tests/view/tutorial-step-place.test.mjs`, beside the other tests of `standingScroll` and `laterScroll`, not in `tests/view/tutorial-step.test.mjs`. Rejected: a page test in `tutorial-step.test.mjs`, which would build the scroll through jsdom; it is slower and holds the same rule less directly. Cost if wrong: none to behaviour; the test could be moved.
- The fallback test quotes the whole first sentence of the second paragraph of D-536, since a quotation must start at the start of a sentence. Rejected: no `decision:` line, which would leave the part unlinked to the decision.
- The later-moment tall test also asserts the 320 px case (expected scroll 400), so both sides of the threshold of half the window are held. Mutation B alone is caught by the 420 px case.
- In D-268 the open question about saved-game.test.mjs is worded as what the measurement does not show, not as something to settle later, since no entry is deferred.
