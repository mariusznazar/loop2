PASS c361a3072aeccbfea06dc8b9e6494b5f7d7b16ef

Review of the fix of the red CI run, range dd4accbb6..c361a3072, against `ci-findings.md`. One file changed, `tests/browser/credits-window.test.mjs`; no product code.

## Findings

### Critical

None.

### Important

None.

### Minor

1. **When the list stops scrolling again, the test still fails with an error that does not say why** (does not block; the helper is older than the fix). `tests/browser/credits-window.test.mjs`, `atPart`: `scroller` is undefined where nothing scrolls, so `scroller.scrollHeight` throws before the test reaches `assert.ok(start.way > 0, "precondition: the list scrolls")`. That precondition can never be the line that fails. The fix report says that with another list of credits "the test then fails at its precondition and not in silence"; it fails loudly, but not there. With `LOW_HEIGHT` at 600, both layouts end in "TypeError: Cannot read properties of undefined (reading 'scrollHeight')", the message of this CI run, which had to be interpreted. Returning a way of 0 where no scroller is found closes it.

## The finding of the findings file

| Finding | State | Evidence |
|---|---|---|
| The two cases of the ✕ of „Autorzy grafiki”, computer and phone layouts | fixed | Both pass on the head in a real Chromium. The orchestrator's reading holds: in a higher window (600 px) nothing scrolls and the error of CI comes back in both layouts. |

The guard is kept and nothing is loosened: no assertion changed, only the height of the page area. The rule „✕” guards has no lowest height, and a low window is a state a player can reach. The width stays that of each layout, so the threshold of the layouts is not touched. On trial in the built stylesheet, both layouts fail:

- with the heading scrolling together with the list: overlaps 23.1 px wide in the computer layout and 33.6 px in the phone layout;
- with the list brought up under „✕”: overlaps 23.1 and 33.6 px wide.

## Declined to judge

None.

## Checks run

In a worktree of the head with its own `npm ci` (exit 0). 17 GB of memory were free; one headless browser at a time, closed by the test.

| Check | Exit | Result |
|---|---|---|
| `node scripts/build.mjs` | 0 | |
| `node --test --test-concurrency=1 tests/browser/credits-window.test.mjs` | 0 | 2 pass |
| The same with each of the two breaks in `dist/public/credits.css` | 1 each | detected in both layouts |
| The same with `LOW_HEIGHT` at 600 | 1 | the TypeError of CI, Minor 1 |
| `npx eslint` and `npx prettier --check` on the file | 0, 0 | |

A search of `tests/browser/` for the credits finds this file alone.

Not run: the other files of `tests/browser/` and the full suite, which CI on the request runs. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `src/browser/credits.css` and `src/browser/over-screen.css`, to break the rule the test guards; `LAYOUTS` and `onPage` in `tests/browser/local-game.mjs`.

## Working copies

- `.runs/review-whole/`, with a worktree of the head in `head/` and logs: removed, the worktree with `git worktree remove --force` and `git worktree prune`.

## Unread material

none

## Searches not found or unclear

none
