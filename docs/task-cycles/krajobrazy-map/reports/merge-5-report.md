# Report — fifth merge of main, task krajobrazy-map

**Status:** done. No failing check; the two test files expected red until slice 25 pass too.

## Commits

- `ac1d2315` — merge of `origin/main` at b2e70fd8 (PR 250, 252, 255), parents 27a96cca and b2e70fd8. 61 files against the branch, +2298 −1046.
- `97afd0d5` — `test:` the layout rules know the mage's new places. `tests/view/layout-rules.mjs` +13 −7, `tests/view/scene-landscape.test.mjs` +4 −4.

Not pushed, no rebase. Main has no D-620, D-621 or D-622, so the branch's three stand.

## Files both sides changed, and how they are joined

By hand, the nine conflicts:

| File | Joined so |
|---|---|
| `.claude/` and `.agents/skills/loop2-scene-art/SKILL.md` | the branch's look on every kind of ground, main's prop with two places and a movement; the copies are equal |
| `foundations/decisions.md`, D-317 | the branch's "the light" with main's "the movement of a gathering" |
| `guidelines/styleguide-browser-view.md` | main's `movements*.ts` with the branch's sentence on `stage-weather.ts` |
| `src/browser/drawings/drawings-page.tsx` | main removes the trial movement; the branch's `drawnMaps(data)` stays |
| `src/browser/view/scene-memory.ts` | main's round beside the branch's warmth, in place of the tint |
| `src/browser/view/scene-timeline.ts` | `walkSettled` first puts the character where its round is, then ends a walk and a return of the warmth |
| `tests/view/drawings-page.test.mjs` | main's removal of the trial's test, the branch's name and body of the map test |
| `tests/view/scene-pictures.test.mjs` | `COMMON` stays the set with no described movement; `GAME_SET` is `COMMON`, main's two part pictures and the made-up marsh, and replaces `SET` in every case of the loader |

Joined by git, read by me only in their diffs: `README.md`, `foundations/part_map.md`, `guidelines/coding-browser-module.md`, `coding-content-data.md`, `testing.md`, both copies of `loop2-play`, `scripts/drawings.mjs`, `src/browser/sim/data/scene.ts`, `src/browser/view/scene-pictures.ts`, `tests/view/drawings-list`, `drawings-unit`, `scene-picture`, `scene-timeline`, `world-area` `.test.mjs`. The diffs of `testing.md` and `world-area.test.mjs` I did not read to the end.

`merge-5-decisions.py` beside this report compares every decision with both parents: each one changed on one side equals that side; only D-317 was changed on both.

## The places of the props

**The table of `merge-2-report.md`, lines 21-35, still holds**: main moved no prop. New is a second place of the mage on the other side of each prop (`across` in `SCENE_PROPS`), where „Obchód" walks to. The mage can now start at column 2 of the frame (across the fibre), where before the farthest figure to the left started at column 6.

The branch's check of the layouts read only the first place, so a wall in columns 2 to 5 in front of the mage would have passed. It now reads both places. **Every one of the game's layouts passes the stricter check, with no exception;** no layout had to be mended. The test of the rule failed after the change (`node --test tests/view/scene-landscape.test.mjs`: actual `[2]`, expected `[]`), because its made-up wall of 6 columns now stands before the mage; its two walls are 2 and 3 columns wide now. The cause is main's new place, not a weaker test.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm ci` | — | not run: `package-lock.json` is the same on both sides |
| `npm run build` | not read | no error printed; what follows ran on its output |
| `node --test --test-concurrency=3` over `tests/view`, `tests/sim`, `tests/*.test.mjs` | 0 | about 6570 tests by the dots of the reporter, no failure |
| `npm run typecheck`, `npx eslint src tests scripts`, `npx prettier --check src tests scripts` | 0 | |
| `npm test -- tests/quality/<file>`: function and file size, gate parts, CI workflow | 0 | |
| `npm test -- tests/invariants/<file>`: application build drawings / output / kitchen sink; view framework, token values, focus outline; token sources, token contrast; cross-part imports; icon and sprite file content; simulation isolation, simulation type check; node and Python script rules | 0 | |
| `npm test -- tests/agent_workflow/test_loop2_{play,scene_art}_skill.py` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | |

The Node run started before the two commits were made, on the same content of the files. Nothing was run on origin/main, as nothing failed.

Not run: `npm test` whole (CI is the gate), `tests/browser/` (main's new `credits-window.test.mjs` among them), `tests/balance/`, the other Python tests, mutation tests. No check ran over 15 minutes.

## The look on the graphics card

Computer layout, 1280 px, 8 GB free, no other automated browser at the start. Renderer read from the game's canvas: `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU (0x000024A0) Direct3D11 vs_5_0 ps_5_0, D3D11)`, no still picture left, no error in the console.

Eight states on five maps, each at 900, 1700, 2900 and 3600 ms after „Wznów"; I looked at the first three: „Zbocze" (stone, mushroom), „Las — głębiej" (fibre, both actions), „Martwa strefa" (moss), „Pustkowie" (berry), „Las — jar" (fibre, herb). The landscape, the character, the fire and the map's props draw on all. In „Obchód" the mage stands on both sides of the prop and no wall or tree covers it, at the fibre in the ravine included; „Zbierz" stays on one side. The states had a campfire written in by hand.

Not looked at: phone width, the craftsman, the other maps, the drawings page, reduced motion. Scripts: `merge-5-states.mjs` and `merge-5-walk.js` beside this report; the walk is the scenario of `executor-26-run.mjs`.

**Own-work check.** Most likely unmet: that a layout covers the mage at its new places. The stricter rule and the look above showed no such place.

## Sizes (`slice_size.py` on the plan, limit 150000 tokens; `plan-size.md` not rewritten)

**Too large from 16 on: 16 (160559), 17 (160800), 18 (157792), 19 (160419), 20 (161109).** All five are made. The rest fit: 21 (133966), 22a (137458), 22b (114614), 23 (134225), 24 (117314), 25a (143444), 25b (148991), 26 (140569); 22a, 23, 25b and 26 only by ranges of one file. The record holds an executor's report for every slice, so I list no moved line ranges of the plan.

## The rest

- **For the request:** the report of slice 26 says no movement changed against the merge base; since this merge gathering has movements of its own, which come from main.
- **Other places that state what changed:** searched `tint` and `trial` over the tracked sources, tests, guidelines, decisions and skills, and "column 6" and "at the fibre" for the figure's first column. Changed: the comment and the test named above. The other hits speak of other things. No code was taken over.
- **Reaches beyond the handoff:** reports and scripts of slices 23 and 26 and of merge 3 (to reuse their browser scripts and learn that all slices are made), headings of `cycle.md`, D-622 and D-720.
- **Unread material:** `plan.md` not read by me, only by the size script; `task.md` only its first part; `merge-3-report.md` its first part; `guidelines/testing.md` and `styleguide-browser-view.md` only in the places joined, though I changed two test files; `src/browser/AGENTS.md` and `coding-browser-module.md` not read.
- **Problem as observed:** my first try at the browser found another session's browser open and gave up after 170 s. The script I had copied from slice 26 calls `playwright-cli close` also when it never opened a browser. The other browser was still running after it; I moved the close behind my own open before the next try.
- **Working copies:** `.runs/merge-5/` (scripts, logs, screenshots), removed; the local start stopped, the browser closed. `.runs/executor-7/`, `.runs/executor-21/` and `.runs/show/` are not mine and were left.
- **Searches not found or unclear:** none.
- **Questions:** none.
