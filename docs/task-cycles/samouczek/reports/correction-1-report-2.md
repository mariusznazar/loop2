# Correction 1 of the request of task samouczek: the screenshots of the changed screens

## Status

done

## Screenshots

Taken from the head `a3993cc866b85d882cc756bf69b1fa1bb2115a87`, each looked at before the push; none shows an account, an address, a password or a token. Repository `github.com/mariusznazar/screenshots`, branch `loop2/samouczek`, commit `1830c8acc7c512e892b8737deb20a7faedc5e87c`.

Hint 1 on the card of Skraj lasu, a character with no earning loop, computer layout 1280 x 720:

![hint 1 under the heading „Kto idzie”, computer](https://github.com/mariusznazar/screenshots/blob/1830c8acc7c512e892b8737deb20a7faedc5e87c/loop2/samouczek/correction1-hint1-card-1280.png?raw=true)

The same at 360 px with touch:

![hint 1 under the heading „Kto idzie”, phone](https://github.com/mariusznazar/screenshots/blob/1830c8acc7c512e892b8737deb20a7faedc5e87c/loop2/samouczek/correction1-hint1-card-360.png?raw=true)

A window of a rule cutting the „✕” of the second hint, which stays in reach, at 360 px with touch:

![a window of a rule over a part of the „✕” of a hint, phone](https://github.com/mariusznazar/screenshots/blob/1830c8acc7c512e892b8737deb20a7faedc5e87c/loop2/samouczek/correction1-window-cuts-close-360.png?raw=true)

The two screenshots of hint 1 take the place of `slice19-hint1-card-1280` and `slice19-hint1-card-360` in the description, which show the screen before this correction.

## Files and commits

No file of the product changed and no commit made on the product's branch; the worktree is clean at the head above. Three commits in the repository of screenshots, one for each file, the last `1830c8acc7c512e892b8737deb20a7faedc5e87c`, pushed to `loop2/samouczek`.

## Checks

| Check | Observed |
|---|---|
| `git rev-parse HEAD` in the worktree, before and after | `a3993cc866b85d882cc756bf69b1fa1bb2115a87` |
| hint 1, computer, boxes top..bottom | heading ..379.1, frame 382.7..435.5 |
| hint 1, phone | heading ..874.4, frame 876.1..960.6; no scroll to the side |
| window over the stack, phone | window from 211.7, „✕” of the second hint 182.9..230.9, in reach |
| console of the phone session | 0 errors |
| `gh api` for each of the three files at the pushed commit | each file found |

No test run: no file of the product changed; the runs of the correction stand in `correction-1-report.md`. The full gate and `npm test` with no file were not run.

## Own-work check

Requirement most likely unmet: a link of the request that does not lead to the file. Check: each file asked of the repository at the commit the links name. All three were found.

## Walk

None: a correction reports no walk, and this stage changes no behaviour.

## Reaches beyond the dispatch

The probes of the correction in `reports/` (`correction-1-probe-compose.mjs`, `-mksend.sh`, `-register.js`, `-hint1.js`, `-window.js`, `-window-second-rule.js`), run to bring the screens up, and then a tap on „↑” in the window of the rule, which moves it up so that it cuts the „✕”. The skill `loop2-play`, section „Show a screenshot to the human”.

## Working copies

- `.runs/correction-1/` (composed states, scripts, the log of the local start and the clone of the repository of screenshots): removed by its full path.
- `.playwright-cli/` in the worktree root (the screenshots as taken, snapshots, console logs): removed. The browser sessions are closed and the local start ended with `npm run local:stop`; its database under `.runs/local-start/` stays, as the play skill gives.

**Other places that state what changed:** none

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The window cutting a „✕” shown in the phone layout, reached by moving the window up | the computer layout, where the walked states put the window clear of each „✕” or over none in part | one more screenshot |

## Defects left uncorrected

none beyond those of `correction-1-report.md`

## Unread material

none

## Searches not found or unclear

none
