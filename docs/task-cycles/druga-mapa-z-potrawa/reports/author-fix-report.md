# Report of the fix: druga-mapa-z-potrawa

- **Status:** done.
- **Commit** on `task/druga-mapa-z-potrawa`, on `a8ab165d0`, not pushed: `f91b3e28a` docs(browser-view): say how the ground of Zbocze — hala was measured for the frost.

## Findings

1. **Minor, the comment of the frost's colours gives a method that was not used for Zbocze — hala: fixed.** The comment above `STATES` in `tests/view/scene-frost-contrast.test.mjs` now has a sentence of its own for that map: the clock running, 8 screenshots of each state with and without a campfire, both sizes, the body set to 38 °C, at which the game draws no frost, and the badge hidden. It matches the measurement as `author-report.md` and the scripts in `author-probes.txt` give it. No colour and no assertion changed.

Files: `tests/view/scene-frost-contrast.test.mjs`, +3 -0.

## Checks

| Check | Result |
|---|---|
| `npm run build` on the merged branch | exit 0 |
| `node --test tests/view/scene-frost-contrast.test.mjs` | 4 pass, 0 fail |
| `npx prettier --check`, `npx eslint` on the file | clean |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |

Not run: every other test, since the fix changes a comment alone; the full gate is left to CI.

## Other places that state what changed

None: the comment is the only place in the tree that says how these colours were measured.

## Seen and left

The same comment covers Las — młodnik, whose author's report (`git show 009e283da:docs/task-cycles/mapy-z-potrawa/reports/author-report.md`) says its clock was not held either and its body was set to 38 °C. The findings file does not hold it, so I left it; it can go to the request's list.

## Rest

- **Working copies:** none made.
- **Unread material, searches not found, choices:** none.
