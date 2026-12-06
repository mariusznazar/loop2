# Executor report 2 — Slice 20, the screenshots of the walk

**Status:** done

**Note:** Two screenshots of the walk were taken again from a made-up account, looked at, and published to the screenshots repository on the cycle's branch; no other file was published and the local start is stopped.

## Screenshots

Repository `github.com/mariusznazar/screenshots`, branch `loop2/sciany-drabiny` (it already existed from earlier slices; the push fast-forwarded it from `1228eea` to `51875ff`), commit `51875ffe6577be52f314f463b63719855062363a`, which adds only these two files:

- Screen Postać at 1280 × 720 px, „Plecy” worn (nosidło ze skóry on the tile):
  `https://github.com/mariusznazar/screenshots/blob/51875ffe6577be52f314f463b63719855062363a/loop2/sciany-drabiny/postac-1280-worn.png?raw=true`
- Screen Postać at 360 × 740 px (phone layout, touch), the pick of „Plecy” open with „nosidło ze skóry” and „Zdejmij”:
  `https://github.com/mariusznazar/screenshots/blob/51875ffe6577be52f314f463b63719855062363a/loop2/sciany-drabiny/postac-360-pick.png?raw=true`

Both were viewed before publishing: the 1280 px one shows three tiles on each side with the knapsack icon on „Plecy”; the 360 px one shows the three tiles per side, the pockets under, and the pick with the heading „Plecy: nosidło ze skóry”, the cell „1 × nosidło ze skóry” and „Zdejmij”. The account is the made-up `walk20@example.test` (not visible in either image); the character is „Agent”.

The route followed `.the-way/task-cycle/change/ui_check.md` and the skill's section "Show a screenshot to the human": the clone of the screenshots repository in the worktree's `.runs/`, the branch switched to `loop2/sciany-drabiny`, a directory `loop2/sciany-drabiny/`, `git add` by file, one commit, `git push -u origin`, then `git rev-parse HEAD`.

## Walk steps behind the images

- `npm run local` built and started the game (`https://127.0.0.1:51255`); the local start was stopped with `npm run local:stop`.
- The made-up account was created in the login card; a state with two hide carriers in the team's chest (from `compose-state.mjs`, with `team.chest.pieces.hideCarrier = 2`) was sent with the page's own save request (200, revision 1).
- At 1280 × 720 the carrier was put on by a click on the pick cell; the tile then read „Plecy: nosidło ze skóry”.
- At 360 × 740 with touch (`.playwright/cli.phone.config.json`) the same account was signed in, the screen Postać opened, and a tap on the worn „Plecy” tile opened its pick.

## Unread material

- `.the-way/task-cycle/change/ui_check.md`, the skill's "Show a screenshot to the human" section: read in the first round, not re-read.
- `.the-way/task-cycle/change/walkthrough.md`, `slice.md`, `SKILL.md`: read in the first round.
- Nothing else of this round is unread.

## Searches not found or unclear

- None. The clone of the screenshots repository had the branch already, so the `switch -c` path of the skill was not taken; the push fast-forwarded it, and the commit's file list confirmed that the other files of the branch are untouched.

## Working copies

- `.runs\screenshots\` (the clone): removed by its full path after the push.
- `.runs\executor-20\` (state documents, patch and send scripts, the two screenshots' originals, the page snapshots): removed by its full path.
- `.playwright-cli\` (the Playwright CLI session files): removed by its full path.
- `.runs\local-start\` (the local start's database): left in place as the skill describes; ignored by git.
- The worktree is clean; no commit was made in this round.
