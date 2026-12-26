PASS 8f1b13ab7b7daccf66003643fb64ccb8a20157f1

# Review — the return step's commits, 074025d7..8f1b13ab

One commit, one comment in `tests/view/shared-controls.test.mjs` (+1, -2). No code, assertion, test name or `decision:` line changes. The return step wrote and corrected no foundation entry.

## Findings

### Critical

none

### Important

none

### Minor

1. `tests/view/shared-controls.test.mjs:918-919` — what the comment still names as the source of the card's look, "To do 8 of the task" and "Settlements to record, row 14", is the record of an earlier task, outside the foundation and not in the repository.
   - Why it matters: `guidelines/testing.md:104` says „Komentarz testu nie wskazuje dokumentu spoza fundamentu.” A reader cannot open either source. The words are older than this task (commit ade4a5ff), but the commit edits this very sentence and leaves them.
   - The pointer removed was the reachable one, and it was still partly true. The return report says the look left the styleguide with the entry of `value-cell`. That holds for the number, the name, the frame and the background. The bar's rounded ends still stand in „Bars of the game” (`guidelines/styleguide-browser-view.md:778`: „Paski kart wiersza ciała w `calc(var(--bar-width) * 3)` z promieniem połowy tej grubości.”), and the test asserts them.
   - Effect: none on the test or on a user, and what the comment now says is not false. A possible edit: end the sentence at "The frame is D-44's.", with „Bars of the game” named for the bar if a pointer is wanted.

Blocking 0, Minor 1, out of scope 0.

## Against the task and the foundation

- Acceptance criteria (task.md:55-57): the range touches no file of `src/`, no general rule and no heading of a rule, so it cannot break any of the three. The whole of each criterion belongs to the review of the whole change and was not judged again here.
- D-44: the comment's "the frame is D-44's" agrees with "Its frame stands in `control-border`, as that of the plain button does.", which the case quotes in its `decision:` line.
- Own-work check of the author: its requirement (a comment that still points at the styleguide for text that left it) fits the weakest place of this step. I repeated the search; see the checks.
- Walk: none due; no behaviour a user sees changes. The author's judgment agrees with the diff.
- No reserved choice, no trust boundary, no changed invariant test, no screenshot in the range.

## Declined to judge

- The comments at `tests/view/shared-controls.test.mjs:858`, `:1643` and `:5189`, which also cite "Settlements to record" or "the task" — out of scope: written by an earlier task and not touched by the range.

## Checks

- `git rev-parse HEAD` is the head of the handoff; `git log` and `git diff 074025d7..8f1b13ab`: one commit, one file, comment lines only.
- `.the-way` stands on the pinned commit 41f4444b.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `node node_modules/prettier/bin/prettier.cjs --check --no-config --no-editorconfig --ignore-path .gitignore tests/view/shared-controls.test.mjs`: exit 0.
- `python .runs/heavy/heavy.py -- npm test -- tests/view/shared-controls.test.mjs`, in the background, 18.6 GB of memory free before it: exit 0, 183 pass, 0 fail, 0 skipped.
- Manual, the search for stale pointers: "styleguide" in `src/`, `tests/`, `scripts/` and the scene-art skill (Markdown left out), and "slice 27". I read the list of matches and compared with the current styleguide those that looked likely to have lost their text: `shared-controls.test.mjs:858` („Bars of the game” still gives three times `--bar-width` for these bars), `shared-controls.test.mjs:4790` (the hover entry of „States of shared controls” still says so), `saved-game-controls.test.mjs:212` (the loading entry still gives the return of the focus after the wait) and `styles.css:1090` (the pick cell's entry still stands). No further stale pointer found. The other matches were read as lines of the search only, not each against its rule.

Not run: the full gate and a browser, both excluded by the handoff. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `guidelines/styleguide-browser-view.md` at the head and at 238c6ce5: the rules „States of shared controls” and „Bars of the game” and matches of searches — to see whether the removed pointer was stale.
- `reports/removed-sentences.md`: the entries on the pick cell, the value cell and the „⋯” menu, and matches on focus — where the removed text stands now.
- `foundations/decisions.md`, D-501, its first paragraphs only — whether a comment on focus had lost its source; it had not.
- `src/browser/tokens.css:447-448` — the source of the card's padding and gap.
- Comments in `tests/view/saved-game-controls.test.mjs`, `tests/view/send-card.test.mjs`, `src/browser/styles.css`, `src/browser/credits.css` and `src/browser/program-panel.css` — the search for stale pointers.

## Working copies

`.runs/review-return/` (the output of the foundation check and of the test). Removed. No worktree was made.

## Unread material

none

## Searches not found or unclear

- "Settlements to record, row 14" and "To do 8" of the earlier task the comment names: not in the repository, so whether they give the card's look is unverified.
