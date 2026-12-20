PASS 0dec33fc2cf7c68b188c37fcd00efabdbd7b7311

# Review of the fix of the return step's review — range 8bc58654..0dec33fc (57e6ef3d, 0dec33fc)

`git rev-parse HEAD` in the reviewed worktree: 0dec33fc2cf7c68b188c37fcd00efabdbd7b7311, the head given. `.the-way` at fad4c659, the commit the gitlink records. Files changed in the range: `foundations/decisions.md` (D-268 *Rationale*, D-536 *Verification*) and `tests/view/tutorial-step-place.test.mjs` (+53). No product code changed (`git diff --stat 8bc58654..0dec33fc -- src` is empty).

Counts: 0 blocking, 2 Minor (new in the fix diff or beside it, non-blocking), 0 out of scope.

## Each finding of the findings file

### Important 1 — D-268, 105 files and "sixteen more": fixed

`git grep -l 'page-document.mjs' <commit> -- 'tests/*.test.mjs' | wc -l` gives 105 at be1c3c1c, 111 at b6e03ef6 and 121 at HEAD; `git -C .runs/base rev-parse HEAD` is b6e03ef68398633b4c993baa3e543c2440e4c170. `tests/view/account-screen.test.mjs` names `page-document.mjs` at b6e03ef6. The rationale (`foundations/decisions.md:1529`, `:1532`) now says "with 111 test files on an imitation" and "ten more files", as the finding's fix gives.

### Important 2 — D-268, 644 MiB as the largest file: fixed

`foundations/decisions.md:1529-1535` now limits both figures to "the largest file on an imitation" (1279 MiB base, 644 MiB head) and adds that `tests/sim/saved-game.test.mjs` peaked at 1959 MiB in one of the three runs with 121 files and under 400 MiB in another, and that the measurement does not show whether that is memory running away. Checked against the files:
- `.runs/measure/head-node-memory-run2.txt`: `peak_largest_process_MiB=1959`, command line ending `tests\sim\saved-game.test.mjs`.
- `.runs/measure/head-node-memory-perfile.txt`: twelve largest files, the smallest 393 MiB, no `saved-game`; `.runs/measure/peak-memory.ps1` takes every process whose command line holds a `*.test.mjs` path and globs `tests/sim/*.test.mjs` too, so the file was measured and stayed at or under 393 MiB — "under 400" holds.
- 1279 MiB is `tests\view\account-screen.test.mjs` in `base-node-memory-perfile.txt` (next after the on-purpose `page-document.test.mjs`, 1686); 644 MiB is `tests\view\shared-controls.test.mjs` (next after `page-document.test.mjs`, 1831), which imports `page-document.mjs`.
- `tests/sim/saved-game.test.mjs` has no `page-document` or `jsdom` (grep count 0): a test on no imitation, as the rationale says.

### Important 3 — D-536, the clause claims a test that did not exist; two parts held by nothing: fixed

Two tests were added to `tests/view/tutorial-step-place.test.mjs`: `:123` (fallback scroll) and `:173` (later moment, element taller than the window). The clause (`foundations/decisions.md:14911`) now names "where no scroll holds the frame whole, the element's top to the top of the window below each zone fixed at its top" and "less than half of the window's height for an element taller than the window", and both are held, shown by mutation in a worktree of the head (table under Checks):
- A (`:264` fallback → `return 0`): only the new fallback test fails, "expected 150, got 0".
- B (`:278` `wanted` without the `Math.min` with the window's height): only the new tall later-moment test fails, "expected 0, got 300".
- C (`:262` the zone filter without `zone.rect.top <= 0`): only the new fallback test fails, "expected 150, got 0" — so the "below each zone fixed at its top" part, and not a pinned bar at the bottom, is held.
- D (`:245` cost without the part of the element out of the window, `return [above, above]`): the tall later-moment test fails at "expected 400, got 0" (and the existing later-moment test, "expected 166, got 0"), so its second `decision:` line, the first-visit sentence by whose scroll a later moment scrolls, is held too.

Expected values: worked by hand in this review from D-536 (`foundations/decisions.md:14906`) and the input rectangles, and they agree with the tests' comments. Fallback: no place holds the frame at any scroll 0..600 (beside: 1292 > 1272 and −392 < 8; above: inside the window only for scroll ≤ 38 and then on the zone 0–100; under: ≥ 1162), so the sentence's fallback applies; the element's top 250 less the zone fixed at the top, bottom 100, gives 150; the bar 660–720 stays but does not stand at the top. Later moment, top 300: 420 px in the window ≥ 360 (half of 720), frame at the left from 268, top 300, whole and clear → 0. Top 400: 320 < 360, so the first visit's scroll with the nearest tie-break: least out of the window 280 at every scroll 400–680, least above at 400 → 400. No value comes from a mockup or from D-82's human judgement; the file's header states every number is written out and not computed by the code (D-73). No comment points to a document outside the foundation (task point 17; `guidelines/testing.md` "Where the expected value comes from").

`guidelines/testing.md` (read whole): explicit inputs and expected values in each case ("Test inputs and expected values"), one behaviour per test with a name that states behaviour and condition, a "Catches…" comment naming the defect guarded ("Choosing the level"), no reproduction of the product's algorithm (each expected value is derived by hand from the decision's order of criteria), unit level, Node file under `tests/view/` (recipe *unit test*). Task point 6: each `decision:` line stands at a test that a break against its sentence fails (probes A–D). The quotations start at sentence starts; foundation_check reports 0 errors.

The clause names nothing no test holds: besides the two parts above, "where its place gives its frame no room whole in the window" is held by `tests/view/tutorial-step.test.mjs:843` (30 pass on the head), and the parts carried over from the base were judged in the earlier review.

### Minor 1 — "noise of about 300 MiB": fixed

Recomputed in MiB: base sums 5517 and 5863 → spread 346; head sums 5666 (`head-node-memory.txt` = `run1`), 5437 (`run2`), 5222 (`perfile`) → spread 444. The rationale says "about 350 to 450 MiB". GiB ranges: 5517/1024 = 5.39, 5863/1024 = 5.73 → "5.4 to 5.7"; 5222/1024 = 5.10, 5666/1024 = 5.53 → "5.1 to 5.5". All agree.

### Minor 2 — the "So" drew more than the data: fixed

`foundations/decisions.md:1536-1541`: "The limit fired in none of these runs: the size of each file and the number of processes at once kept them in bounds. So no count of files is needed…; the limit on each process is what stands between a file that runs away and the machine". The conclusion no longer claims the limit did the bounding. Every measured run's stdout shows `fail 0`, `cancelled 0` (5420 tests base, 5515 head) — "no file was killed" holds.

### Minor 3 — "most of its element or its frame stands out of the window": fixed

The clause now reads "or where its place gives its frame no room whole in the window", the sentence's own condition.

## No binding sentence of D-268 changed

The diff of D-268 lies wholly in lines 1526–1541 of its *Rationale*; the binding text ending at `foundations/decisions.md:1495`, its *Verification* (`:1500-1513`) and its other fields are untouched (`git diff 8bc58654..0dec33fc -- foundations/decisions.md` shows one hunk there, starting in the rationale). D-536's binding paragraphs are untouched; only its *Verification* line changed.

## New findings in the fix diff

### Minor

- `foundations/decisions.md:1536`, "The limit fired in none of these runs": `tests/view/page-document.test.mjs:107` ("a file that imports the harness is killed above 2 GiB, by the limit the harness started, and says why") makes the limit fire on purpose in a child process in every run. The set-aside of "the one case that grows to the limit on purpose" stands in the earlier sentence, two sentences back, so read alone this sentence is literally false. A rationale, not a binding sentence, and the earlier set-aside lets a careful reader place it; "save in the case that grows to it on purpose" would close it.
- Beside the fix diff, not stated by what the fix altered (WAY-420 does not reach them): `src/browser/view/controls/react-tutorial-step.tsx:23-24` ("scrolls the page only where most of its element stands out of the window") and the name of `tests/view/tutorial-step.test.mjs:808` state the later-moment condition imprecisely for an element taller than the window; and the existing test at `tests/view/tutorial-step-place.test.mjs:150` quotes "or less than half of the window's height for an element taller than the window" though none of its cases covers such an element (now held by `:173`). The fix report lists all three under *Defects left uncorrected*. They do not state the clause the fix reworded, and behaviour did not change.

## Declined to judge

- Whether the 1959 MiB of `tests/sim/saved-game.test.mjs` is memory running away, which would reopen how the limit is held under D-268's binding sentence: the rationale leaves it to the request, as the findings file's fix asks; not a defect of this fix.
- The 2024 MiB of the first head run, whose process is not recorded: the rationale does not attribute it; nothing in the fix claims what it was.

## Checks

Run in a detached worktree of 0dec33fc at `.runs/review-return-2/wt`, with `.the-way` initialized at fad4c659 and `npm ci` (exit 0, 18:00:01–18:00:38). Each mutation was undone with `git checkout -- src/browser/view/controls/react-tutorial-step.tsx` and `git diff --stat -- src` came out empty after each.

| Check | Exit | What it showed |
|---|---|---|
| `npm test -- tests/view/tutorial-step-place.test.mjs` (unmutated) | 0 | 7 pass |
| same, mutation A (`:264` → `return 0;`) | 1 | fallback test fails, expected 150, got 0; 6 pass |
| same, mutation B (`:278` → `(element.bottom - element.top) / 2`) | 1 | tall later-moment test fails, expected 0, got 300; 6 pass |
| same, mutation C (`:262` → `.filter((zone) => zone.stays)`) | 1 | fallback test fails, expected 150, got 0; 6 pass |
| same, mutation D (`:245` → `return [above, above];`) | 1 | tall later-moment test (expected 400, got 0) and the existing later-moment test (expected 166, got 0) fail |
| `npm test -- tests/view/tutorial-step.test.mjs` (unmutated) | 0 | 30 pass |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | "0 errors", no warning line |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | "0 error, 0 warn, 150 info" |
| recount `git grep -l 'page-document.mjs' <c> -- 'tests/*.test.mjs' \| wc -l` | 0 | 105 be1c3c1c, 111 b6e03ef6, 121 HEAD |
| manual: the measurement files in `.runs/measure/` (and the two copies in `reports/`, byte-equal per `cmp`) | — | figures as under Important 2 and Minor 1 |
| manual: `git grep` for the old values (`105 test files`, `sixteen more`, `noise of about`, `limit on each process, and not the number`, `most of its element`, `where no scroll holds`) outside `.the-way` | — | no other place states the D-268 figures; `most of its element` only at the two places under Minor |

Not run: `npm test` without an argument and the whole of `tests/invariants` (forbidden by the handoff and D-77). No command ran longer than 15 minutes; the longest was `npm ci`, 37 s.

The 150 info lines of check_instructions against the fix report's 134 are info only; the difference likely comes from the throwaway worktree's extra files (`node_modules`, `dist`), not established.

## Reaches beyond the dispatch

- `.runs/measure/peak-memory.ps1` and the `*.stdout` files of the measured runs, `.runs/measure/`: to check that the per-file list covers test files on no imitation and that no file was killed.
- `tests/view/page-document.test.mjs:105-115`: to check whether the on-purpose case makes the limit fire (Minor 1 of the new findings).
- `tests/view/tutorial-step.test.mjs:806-866` (by grep): that the clause's "no room whole" part has its test.
- `.the-way/task-cycle/review/fix.md`, read whole, as the method gives for a fix.

## Working copies

- `.runs/review-return-2/wt`, the detached worktree of 0dec33fc for the probes: removed (`git worktree remove --force`, then `git worktree prune`); its status was clean before removal.
- Left on purpose as evidence, in the ignored `.runs/review-return-2/`: `base.log`, `mutA.log`, `mutB.log`, `mutC.log`, `mutD.log`, `step.log`, `fc.log`, `ci.log`, `npm-ci.log`.

## Unread material

- `.runs/task-cycles/testy-karty-i-python/task.md`: read the outline and points 1–19 (`:30-48`) and the *Settlements to record* table (`:129-133`), which hold points 6, 17, 19 and Settlements row 3; the rest (*Questions to settle*, *Context*, *Decisions in play*, *Out of scope*) not read.
- `reports/review-return-report.md`: not read; the findings file was enough to bound the review.
- `src/browser/view/controls/react-tutorial-step.tsx`: read lines 1–300 (`stepPlace`, `standingScroll`, `laterScroll`); the rest not read.
- `tests/view/tutorial-step.test.mjs`: read only the lines found by grep (`:806-866`).
- D-268: read `foundations/decisions.md:1495-1544` (end of the binding text, fields, rationale); its opening binding lines before 1495 not reread, since the diff does not reach them.

## Searches not found or unclear

- The process of the 2024 MiB peak of the first head run (`head-node-memory-run1.txt`): not recorded in the file; unclear which file it was.
- The cause of 150 info lines of `check_instructions.py` here against 134 in the fix report: not established.
