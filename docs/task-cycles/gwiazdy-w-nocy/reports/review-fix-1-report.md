PASS 527905df7916de3bd46740f6041ca8f9da509a9b

Range reviewed: 0cbe5d399d2a48e36b78eaf08fb775564fd357b2..527905df7916de3bd46740f6041ca8f9da509a9b. `git rev-parse HEAD` is the head.

## Findings of the findings file

- **Minor 1 — fixed.** *Verification* of D-1300 (`foundations/decisions.md`) now also names as unchecked that the stage puts the stars on the canvas, sharp and behind the landscape. The binding sentences did not change.
- **Minor 2 — fixed.** `shareOf`, `boxesMesh` and the type `Box` stand in the new `src/browser/view/stage-boxes.ts`; `stage-stars.ts` no longer imports `stage-weather.ts`. A comparison of the two functions before and after shows one changed line, the comment, which now says that the corners "may be set anew at every instant".

## New findings in the fix diff

Critical: none. Important: none. Minor: none. Out of scope: none.

The search for other places that state what changed was repeated by `shareOf`, `boxesMesh`, `stage-weather`, `stage-boxes` and "corners move" in `src`, `tests`, `guidelines`, `foundations`, `scripts`, `balance`, `.claude` and `.agents`: only right imports and unrelated functions of the same name.

**Declined to judge:** none

## Checks

Run in the copy named below, at the head, after `git submodule update --init -- .the-way` and `npm ci` (both exit 0):

- `npm run build`: exit 0
- `npm run typecheck`: exit 0
- `npx eslint src/browser/view`: exit 0
- `npx prettier --check` on `stage-boxes.ts`, `stage-stars.ts`, `stage-weather.ts`: exit 0
- `node --test --test-concurrency=2` on `tests/view/scene-look`, `scene-stage-stars`, `scene-stage-weather` `.test.mjs`: exit 0, 42 passed, 0 failed

Run in the task's worktree: `python -B .the-way/elements/common/foundation_check.py`: exit 0.

Not run: the full `npm test`, left to CI by the handoff; a browser, since the moved code is the same.

Checks over 15 minutes: none.

Reaches beyond the dispatch: none.

## Working copies

`.runs/review-whole/head`, a git worktree at the head, and its directory `.runs/review-whole` with logs: both removed, `git worktree prune` run. Nothing remains.

**Unread material:** none

**Searches not found or unclear:** none
