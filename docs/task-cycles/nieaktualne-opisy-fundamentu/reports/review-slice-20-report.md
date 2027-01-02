PASS 6d7f9a52e12103845bd6310b1c707c9ed96a954a

Review of slice 20, range `c555ef3e2..6d7f9a52e`: one comment in `src/server/saved-game-access.ts`.

## Findings

Critical: none. Important: none.

### Minor

1. `src/server/saved-game-access.ts:105-110` beside `:24-28` — the two comments of this file that list the marked saves differ: the one on the field `afterRefusedLoad` names "a rescue", the new one does not. No case is lost: a rescue is the carrying of a document of the current version that the load refused (`src/browser/view/opened-save.ts:69`, D-213), so it falls under "the first save after a refused load, a carrying", and D-399, which the task takes as the measure, does not name it either. A reader who compares the two lists may look for a difference that is not there. One list, with the other comment pointing at it, would also leave one place to keep. Evidence: both comments, read at the head commit. Not blocking.

## What was verified

- Against the task (task.md line 64): the comment names an accepted save of a higher version, as D-210, and a save marked as replacing the stored game by another game, as D-399: after a refused load, a carrying, a restore (D-544), a partial reset (D-402). D-399 counts the carried game within the refused load; D-204 names it beside it, as the comment does. The whole-game reset, the third move of D-399, is no save and goes through `resetSavedGame`, so its absence here is right.
- Against the code: the condition under the comment, `stored.version < save.version || save.afterRefusedLoad === true`, and the one transaction agree with it. "The server reads nothing of the game (D-07)" agrees with the code, which only checks that `game` is a text and stores it.
- Trust boundary: no executable line changes, so crafted input meets the same checks as before (types and ranges of `version`, `basedOn`, `game`, `afterRefusedLoad`; then block, version, revision; bound parameters).
- Guidelines: the rule `### Comments` of `guidelines/coding.md` holds: the decision numbers stand beside the explanation, and no history is told.
- No invariant test and no foundation entry is changed by the range. No reserved choice. No user-visible behaviour, so no walk is due.

## Declined to judge

- `src/browser/account-api.ts:131`: the comment on the same mark in the browser names only the first save after a refused load, not a restore or a partial reset. Out of scope: the task names only the comment in `src/server/saved-game-access.ts`.

## Checks

- `git diff c555ef3e2..6d7f9a52e`: comment lines only, one file; `git rev-parse HEAD` is the head given.
- `npm run typecheck`: exit 0.
- `npx prettier --check src/server/saved-game-access.ts`: exit 0.
- `npx eslint src/server/saved-game-access.ts`: exit 0.
- `git diff --check c555ef3e2..6d7f9a52e`: exit 0.
- Not run: `npm test -- tests/quality/test_quality_invariants.py`. For a change of one comment, Prettier and ESLint on the file are the parts of it the change can reach. The executor reports exit 0, but the log it names, `.runs/slice-20/quality.log`, no longer exists in the worktree, so that result is unverified.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-204, D-206, D-213, D-07, D-435, to see what the mark covers and whether a rescue is a case of its own.
- `src/browser/view/app.ts`, `src/browser/view/opened-save.ts`, `src/browser/account-api.ts`, by search, for the callers that set the mark and the meaning of a rescue.

## Working copies

none made; `.runs/review-slice-20/` was not created.

## Unread material

none

## Searches not found or unclear

- `.runs/slice-20/quality.log`, named by the executor's report: not found.
