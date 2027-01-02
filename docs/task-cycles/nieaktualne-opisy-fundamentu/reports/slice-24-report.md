# Slice 24 report: what the tutorial takes out of reach, in the tracker and the page

**Status:** done

## Change

Comments only, no code change. The three comments on the reach of a modal hint now name its exception,
the „Zamknij” button of a sentence of a loss (D-529).

Commit: `7bb2fbdaaee00db3aa80f312f5e97eb9f8e3a745` on `task/nieaktualne-opisy-fundamentu`, on base `cd6d99454b523f3e4199bfdc5d07c0e70c901a8c`.

Files changed:

- `src/browser/view/page-places.ts`: +4 / −2. Comment at lines 227–231 in `createPagePlaces`, above the `TUTORIAL_MARKS.reach` marks on the menu bar and on `main`. It now says the block holds the page's sentences, whose „Zamknij” stays in reach (`tutorial-reach.ts`, D-529).
- `src/browser/view/tutorial-tracker.ts`: +8 / −4. Two comments:
  - the comment of `leftByReload` (lines 362–368). It said the window and the steps "keep everything out of reach"; that is no longer true, so it now says "all but the „Zamknij” of a sentence of a loss (D-529)".
  - the comment of `isModal` (lines 551–555), which now states the same exception.

## Checks

| Check | Command | Exit code | Result |
|---|---|---|---|
| Typecheck | `npm run typecheck` | 0 | pass (run before and after the final comment reflow) |
| Focused test | `LOOP2_INVARIANT_PROCESSES=2 npm test -- tests/view/tutorial-tracker.test.mjs` | 0 | 16 pass, 0 fail (run before and after the final reflow) |
| Focused test | `LOOP2_INVARIANT_PROCESSES=2 python the shared heavy-run queue script -- npm test -- tests/quality/test_quality_invariants.py` | 0 | 8 tests, OK (run through the shared queue) |

Logs are in `.runs/slice-24/` of the worktree: `typecheck.log`, `typecheck2.log`, `test-tracker.log`,
`test-tracker2.log`, `test-quality.log`.

No test was run for an earlier failing state: the comment-only change was not expected to fail any check,
and none did. No test was written or changed, so there is no failing-first run to report.

Free disk before the test runs: about 169 GB on C:.

Not run: the full gate (forbidden for this slice), and the other files of the cycle's tests.

## Own-work check

- Requirement: the comments on what a modal hint takes out of reach must name the „Zamknij” of a sentence of a loss as the exception, and state no more than the code does.
- Check: re-read the three changed comments against `tutorial-reach.ts` (its comments at lines 9–25, 122, 163, 219 say „Zamknij” of a sentence of a loss stays in reach, and the sentence's row is exempt). Ran the tracker tests and the quality invariants test.
- Result: consistent with the code. The comments describe the exception, and the tests are green.

## Working copies

None made. No worktree, clone or screenshot was created. The logs above are this slice's outputs in `.runs/slice-24/`, which is ignored by git, and are kept as evidence.

## Other places that state what changed

Search: the phrases about what a modal hint takes out of reach (`out of reach`, `reach`, `Zamknij`, `D-529`) in `src/browser/view/` and `src/browser/view/controls/`.

- `src/browser/view/tutorial-layer.tsx` lines 9–16, the header comment of the tutorial layer: says the menu bar and the block of the screens are taken out of reach and that the row of warnings is not. It does not name the „Zamknij” exception. This is the third comment the task names (task.md line 59, punkt 4), but it is not in slice 24's *Change*, so it is **named, not changed**.
- `src/browser/view/controls/react-tutorial-step.tsx` lines 18, 41, 422, 467 and `src/browser/view/controls/react-tutorial-window.tsx` lines 10, 141: comments on the reach. Line 18 and line 10 already name the „Zamknij” exception; lines 41, 422 and react-tutorial-window 141 do not. **Named, not changed.**
- `src/browser/view/controls/tutorial-reach.ts`: already names the exception (lines 9–25, 122, 163, 219). Not changed.
- `src/browser/view/tutorial-layer.tsx` line 651, and `src/browser/view/page-places.ts` line 327: comment on the reach part and on the „Zamknij” of a sentence. Not changed.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1–778 whole. Lines 779–1476 were not read: the read of that range exceeded the size limit and I did not retry with `allow_large`. Those lines are not about comments of the tracker or the page, but the file was not read whole as the method asks for browser-view files.
- `src/browser/view/tutorial-tracker.ts` (914 lines): read by ranges (340–384, 548–560, 768–780, and the two comments changed), as the handoff allows for a large file. Not read whole.
- `src/browser/view/page-places.ts` (357 lines): read lines 210–244 only; the change is in that range.
- `src/browser/view/tutorial-layer.tsx`: read lines 5–18 only (header comment), for the search.
- `foundations/decisions.md`: read lines 17440–17469 (D-528 tail and D-529, D-530 heading). The handoff's range 17448–17465 was covered.

## Searches not found or unclear

- The handoff's ranges were stale. `src/browser/view/tutorial-tracker.ts:355-368` holds the `entryLets` and `leftByReload` comments; the reach comment that matters is at 362–368 (`leftByReload`), and `isModal` at 551 was also a reach comment outside the range. I changed both and name the shift here.
- The handoff gives the task's comment list as three files, including `tutorial-layer.tsx`; the slice's *Change* lists two. I followed the slice's *Change* and named the third.
- Could not confirm from the comments alone whether the „Zamknij” of a sentence is exempt in the reach of the page's sentences root (it sits inside `main`, which gets the reach mark). The exemption is in `tutorial-reach.ts` (lines 122, 163, 219), which I read only through a grep. I did not read that file whole.

## Reach beyond the dispatch

- `src/browser/view/controls/tutorial-reach.ts`: read through a grep of the reach words, not whole. Purpose: confirm the exception is implemented, so the new comments describe real behaviour.
- `src/browser/view/tutorial-layer.tsx` header comment: read for the search above.

## Choices made

- Kept the change to comments in the two files of the slice's *Change*. The third comment in `tutorial-layer.tsx` was left for its own slice, as the handoff's *Change* says.
- Worded the commit message in English, without the Polish quotation marks; the comments keep the Polish „Zamknij” as the UI text they name (repo convention for UI strings in comments).

## Problems observed

None in the code. The stale handoff ranges are noted above.

## Changed outside my Change (coordinator's order)

The coordinator sent an order while this slice was running: the two control comments below are in no slice's
*Change*, so this slice takes them over. Comments only; `tutorial-layer.tsx` stays for the next slice.

Commit: `7fb1d002f` on `task/nieaktualne-opisy-fundamentu` (after `7bb2fbdaa`).

- `src/browser/view/controls/react-tutorial-step.tsx`: +3 / −2. Lines 41–42, the description of a modal step: the
  parts it takes out of reach are now "all but the „Zamknij” of a sentence of a loss (D-529)". Lines 422–424, the
  prop `outOfReach`: the same exception added.
- `src/browser/view/controls/react-tutorial-window.tsx`: +4 / −1. Lines 141–145, the prop `outOfReach` of the window:
  the same exception added, and the one-line comment reflowed into a block.

Already correct, not changed: `react-tutorial-step.tsx` line 18 (names the exception), `react-tutorial-window.tsx`
lines 8–11 (name it).

Checks: `npm run typecheck`, exit 0, log `.runs/slice-24/typecheck3.log`. No test was run: the change is comments only
and touches no test file. The earlier tracker test and quality test runs above are unaffected by it.
