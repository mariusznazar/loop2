PASS 40adcae7e70fecbeb3cab04a33e6a2b1c7f728e5

Review of the return step, range d1aab0ea..40adcae7 (one commit, three files). HEAD is the head given; the tree is clean.

## Findings

**Critical:** none.

**Important:** none.

**Minor:**

1. `src/browser/run-screen.css:1258-1276` (and its head comment, lines 6-8) — the corrected comments now say, truly, that `.scene-sheet` serves the picture band of Siedziba alone, yet the rule stands in the stylesheet of the run screen. `guidelines/styleguide-browser-view.md`, "A stylesheet of its own for each screen and each shared part" (D-421), says a screen's rules stand in that screen's stylesheet and never in another screen's. The rule stood here before the task, when Siedziba and Postać shared it; the task left it one user. Effect: none for the player, since the page links every stylesheet; a maintainer of Siedziba looks for it in `headquarters.css`. Evidence: `git grep` finds `<Sheet` in `src/browser/view/camp.tsx:115` and `:125` only. The comment itself is correct; moving the rule is polish.

## What was checked

- The range changes comments only: with comments stripped, each of the three files is equal at base and head.
- The new sentences are true. `Sheet` has two uses, the fire and the chest in `camp.tsx`; `Camp` is drawn by Siedziba and by the tutorial's window, which shows that same band. `percent` is still used by `scene-view.tsx`. Characters are drawn by `standing-figure.tsx`, whose strip of standing frames is clipped by `overflow: hidden`, as is `.camp-team`, so the corrected comment of `headquarters.css` holds.
- Search repeated for other places that state the old: sheet near character, figure, standing, idle, run, death, Siedziba and Postać (code, tests, scripts, skills, guidelines, foundation, README); "arkusz" in the Polish guidelines; removed file names outside the tests. No stale statement found. What is left speaks of creatures' sheets, of the sheets `joinFigure` makes, of the bend sheet that stays, or of the notion of D-710.
- `movements-gathering.ts` lines 2-3, which the human asked to correct, states the current rule.
- "No entry written or corrected": D-271, D-322, D-389, D-445, D-446, D-539, D-540, D-550, D-720 and `scene-picture-coverage` read whole. Compared with the picture band, the standing figure, the finished files and the task's wording, no sentence was found to need a correction. Both *Settlements to record* stand in D-539 and D-540, and the rejected ways of the first are recorded in D-539.
- The range alters no binding sentence, no invariant and no test, so WAY-419 asks nothing of it.
- The report claims no change of behaviour a user sees, and gives no walk; with comments alone changed, that agrees.
- No reserved choice, no trust boundary, no operation that cannot be undone, no screenshot in the range.

## Declined to judge

none

## Checks

| Command or method | Result |
|---|---|
| Comparison of the three files at base and head with comments removed | equal, 3 of 3 |
| `git diff --check d1aab0ea 40adcae7` | no output |
| `npx prettier --check` on the three files | 0 |
| `npx eslint src/browser/view/scene-sheet.tsx` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 errors |
| `npm test -- tests/view/headquarters-screen.test.mjs` | 0, 69 pass |
| `npm test -- tests/view/tutorial-picture.test.mjs` | 0, 5 pass |

22 GB of memory was free. `.the-way` stands at the pinned 41f4444b. No check ran longer than 15 minutes.

Not run: `npm test` whole (left to CI by the cycle), a build, a browser (comments only). The author's list of parts and tests was checked by the tests' `decision:` lines, not by breaking the code.

## Reaches beyond the dispatch

- The foundation entries named above: the handoff names none, and "no entry corrected" is the claim to verify.
- `guidelines/coding.md`, whole: its rule on comments.
- `guidelines/styleguide-browser-view.md`, the rule on stylesheets: for finding 1.
- `camp.tsx`, `standing-figure.tsx`, `standing-figure.css`, `styles.css`: to verify the new comments.

## Working copies

None made; `.runs/review-return/` was not created.

**Unread material:** `guidelines/styleguide-browser-view.md` was not read whole: the rule on stylesheets, and searches for "komentarz" and "arkusz". `guidelines/coding-browser-module.md`: only part of its table of files. Everything the handoff names was read whole.

**Searches not found or unclear:** the handoff names no foundation entries and no guideline files; I selected them from the step's report.
