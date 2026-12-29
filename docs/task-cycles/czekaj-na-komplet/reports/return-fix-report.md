# Report: fix of the review of the return step

## Status

done

## Commit and files

`68c1b7e22` docs: :memo: name „Kup” as held on the screen Postać and quote the link of the unfinished map run (not pushed)

| File | + | - |
|---|---|---|
| foundations/decisions.md | 2 | 2 |
| tests/view/send-card.test.mjs | 1 | 1 |

Nothing under `src/` changed.

## Findings

1. Important, fixed. D-287 *Verification* now reads "No invariant and no test checks what Siedziba keeps active, or what the screen Postać keeps active besides „Kup”." The pair stays.
2. Minor, fixed. In the test „while a manual map run waits or has ended …” the line `decision:` that began "Under the inactive …" now runs on through the sentence of the link, to "(D-281).". The check reads the two as one sentence, so one line replaces the shorter one. The quotation therefore also holds the words about the tab „Umiejętności”, which this test does not check; `tests/view/character-screen.test.mjs` holds those with its own line.

The return report's statement that no further field says nothing checks something a test checks was wrong for D-287, and its account of the removed D-287 line is completed by finding 2.

## Checks

| Command | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py`, before and after the commit | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 2 warn |
| `node --check tests/view/send-card.test.mjs` | 0 | |
| `npx prettier --check tests/view/send-card.test.mjs` | 0 | |
| `git diff --check` | 0 | |

Not run: any test file (one comment line changed), a build, the full suite.

Own-work check: the requirement most likely unmet is that the new sentence of *Verification* is true for both screens. The check used is the `decision:` lines of D-287: the one that quotes "keep active" on the screen Postać is at the test of „Kup” in `character-screen.test.mjs`, which the review read and ran. It does not show an act on Siedziba held by a test.

Walk: none; no behaviour a user sees changes.

## Other places that state what changed

none: the unchecked part of D-287 and the quotation stand only in the two changed places.

## Defects left uncorrected

none

## Unread material

none of what was named: the review report was read whole.

## Searches not found or unclear

none

## Working copies

`.runs/return/` in the worktree (one script, check outputs) is removed.
