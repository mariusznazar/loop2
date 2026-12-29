# Report of the fix — red CI of spojne-ikony

**Status:** done. Commit `c361a3072` on `task/spojne-ikony`, not pushed: `tests/browser/credits-window.test.mjs` alone, 1 file changed, 8 insertions(+), 1 deletion(-). No product code changed.

## Finding

| Result | How |
|---|---|
| fixed, both layouts | The orchestrator's reading holds: with three credits the list fits the window whole at 1280 × 720 and at 360 × 740, so nothing scrolls and the helper finds no scroller. The test now opens the game in a page area 180 px high, at the width of its layout, where the list scrolls: 62 px of way in the computer layout and 104 px in the phone layout, both more than the 40 and 48 px of „✕”. Every assertion stands as it was. |

A window that low is a state a player can reach, as a browser made low; the guard is of the rule that „✕” lies on no text wherever the list stands. Rejected: a list made longer by copies of its rows, since the test would then check a list the game does not have; dropping the test, since the guard would be lost. Cost if wrong: a longer or shorter list of credits may need another height, and the test then fails at its precondition and not in silence, or passes as before.

**The guard still guards,** on trial in the built stylesheet, each restored:

- the heading scrolling with the list: both layouts fail, overlap 23.1 px wide in the computer layout and 33.6 px in the phone layout;
- the list brought up under „✕”: both layouts fail at the start of the list.

**Other browser tests that depend on the long list:** none. No other file of `tests/browser/` names the credits. `screen-acts.test.mjs` reads how far the whole page scrolls, not the window of the credits. The failed log of the CI run names these two tests and no other.

## Checks

| Command | Exit |
|---|---|
| `npm run build` | 0 |
| `node --test tests/browser/credits-window.test.mjs` at a height of 320 px, the first try | 1, the list still did not scroll |
| the same at 180 px | 0, 2 pass |
| `npm test -- tests/browser/credits-window.test.mjs` | 0 |
| `npx eslint`, `npx prettier --check` on the file | 0, 0 |

18 GB were free before the build and the browser; one headless browser at a time, closed by the test. Not run: the other files of `tests/browser/` and the full `npm test`, which CI on the request runs. No foundation entry changed.

**Working copies removed:** `.runs/author/` in the root of the worktree; a probe of the test beside it, `tests/browser/zz-probe.test.mjs`, was removed by the script that made it.
