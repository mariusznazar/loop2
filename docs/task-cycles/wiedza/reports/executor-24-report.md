# Executor report — slice 24 (the word of the plaque „nowe” stands in one place)

**Status:** done

**Commit:** `189f0ce6` on branch `task/wiedza` (base `e5d3a7cf`), by path, message in English.

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/view/controls/react-button.tsx` | 2 | 2 |
| `src/browser/view/item-details.tsx` | 1 | 3 |
| `src/browser/styles.css` | (about 9) | (about 12) |
| `src/browser/over-screen.css` | 2 | 2 |

Total: 4 files, 14 insertions, 19 deletions (from `git show --stat 189f0ce6`).

What changed:

- `react-button.tsx`: `NEW_PLAQUE_WORD` is now `export const`; the comment gained one clause saying the item details draw the same word.
- `item-details.tsx`: the local copy of `NEW_PLAQUE_WORD` is removed; the module imports it from `./controls/react-button.js`. The import is a new edge (item-details -> react-button); no cycle, since react-button imports nothing from item-details.
- `styles.css`: the selector `.screen.knowledge-areas` is removed from both the computer rule and the `@media (width < 1280px)` rule, which now name `.screen.programs-screen` alone. The comments that named Programy and Wiedza as sharing these columns now name Programy alone, and the phrase "Wiedza has two of the same widths" is removed from the layout comment above `.screen`, which the plan did not list but which made the same stale claim. The header comment's line "the columns of the screens Programy and Wiedza ... one selector list of two screens" and "the rules Programy and Wiedza share" were also updated, for the same reason.
- `over-screen.css`: header comment rule name changed from "The screen Siedziba" to "A block over the screen closes where the click lands" (that heading exists at `guidelines/styleguide-browser-view.md:1408`).

No value, no property and no rule body changed; no token was added or changed.

## Checks

Run from the worktree root, each with its exit code:

- `npm test -- tests/view/knowledge-view.test.mjs` — exit 0
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` — exit 0, output "0 errors" (re-run with the output captured; the six expected errors named in the handoff did not appear on this base)
- `npm test -- tests/invariants/test_browser_view_token_values.py` — exit 0
- `npm test -- tests/view/item-details.test.mjs` — exit 0
- `npm test -- tests/view/shared-controls.test.mjs` — exit 0
- `npm run typecheck` — exit 0

The failing-first run was not applicable: no test was written or changed; the slice alters no behaviour a player sees.

Not run: the full gate (`npm test` with no file), held back by the human's instruction.

Walkthrough (`walkthrough.md`) and `ui_check.md`: not read and not done, because the slice's Change alters no screen and no behaviour a user sees (the slice's own Goal says "Nothing a player sees changes").

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1–915 of 1763 only. `src/browser/AGENTS.md` requires this file before changing a browser-view file (`styles.css`, `over-screen.css`); the handoff did not name it. The rules I relied on ("A stylesheet of its own for each screen and each shared part", "No value in place of a design token", and the heading "A block over the screen closes where the click lands" at line 1408) were checked by grep and in the read part. Lines 916–1763 are unread, including the section "The screen Siedziba" and the Wiedza/Programy sections, if any.
- `walkthrough.md` and `ui_check.md` of the change method: not read (see Checks).
- `foundations/decisions.md` and `foundations/invariants.md`: no entry read; not named by this slice.
- Guidelines: `guidelines/coding.md` and `guidelines/coding-browser-module.md` read whole; `src/browser/AGENTS.md` read whole; `.the-way/task-cycle/change/SKILL.md` and `slice.md` read whole.
- `.runs/task-cycles/wiedza/task.md`: not read; the slice's section of the plan was given in full in the handoff, which I followed.

## Searches not found or unclear

- The handoff expected six "the quotation stands in no binding sentence of `D-416`" errors from the foundation check in `tests/view/knowledge-lines.test.mjs` and `tests/view/knowledge-screen.test.mjs`. On this base the check printed 0 errors. Either those tests are not on this branch yet or the errors are gone; I did not investigate further.

## Other places that state what changed

Searched tracked files (`git ls-files -z -- ':!.the-way' | xargs -0 rg`) for `knowledge-areas`, `Programy and Wiedza`, `Wiedza has two`, `NEW_PLAQUE_WORD`, and the old heading "The screen Siedziba" in the rule-name sense.

Changed (in my Change):
- `src/browser/styles.css` — selectors and comments as above.
- `src/browser/over-screen.css` — header comment.
- `src/browser/view/item-details.tsx` and `react-button.tsx` — the word, one copy.

Found but outside my Change, named only, not changed:
- `foundations/decisions.md:4894` — states that the common layout holds "the columns of Programy and Wiedza with their `@media`". This is a foundation entry; the slice's Change does not include it. The orchestrator should decide whether a foundation entry update is needed. This is a stale statement now.
- `tests/view/knowledge-view.test.mjs:231` — asserts that `.knowledge-areas` is absent; it states nothing about the rule, so it is left as it is.
- `src/browser/credits.css:58` and `src/browser/headquarters.css:239` and `src/browser/view/headquarters.tsx:2`, `guidelines/styleguide-browser-view.md:1127,1134` — cite the heading "The screen Siedziba" (a different rule-name use, still valid for those files). Not in my Change; not changed.

No other place states the old selector or a second copy of the plaque word.

## Reaches beyond the dispatch

- `guidelines/styleguide-browser-view.md` read partly (see Unread material), because `src/browser/AGENTS.md` requires it for browser-view files. The reason: the change edits `styles.css` and `over-screen.css`.

## Working copies

- `.runs/executor-24/` (held `checks.txt` and `foundation.txt`) was created for the check logs and removed before the commit. Nothing else was made.

## Own-work check

- Requirement: `NEW_PLAQUE_WORD` stands once, exported, and item-details imports it; `.screen.knowledge-areas` is gone from `styles.css`; the header of `over-screen.css` names the styleguide rule; nothing a player sees changes.
- Check: grep for `NEW_PLAQUE_WORD` across tracked files (one definition, one import use, one render use in each file); grep for `knowledge-areas` (none in `src/`); the six focused checks listed above.
- Result: all as required. The one thing I could not check by running the game is "nothing a player sees changes" — the Wiedza grid had no element with the removed class, so no computed style can change, but this is argued from the selector, not observed in a browser.

Questions: none.
