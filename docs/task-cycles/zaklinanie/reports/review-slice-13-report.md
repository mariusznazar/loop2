PASS 7d2512cfcaff789e4f42f5ebc0707ff48cea80ee

Review of slice 13, range `1cdf6fb6..7d2512cf`. Blocking: 0. Minor: 1. Out of scope: 1.

## Critical

None.

## Important

None within the slice.

## Minor

1. **Two foundation sentences became untrue.** `foundations/decisions.md`, D-290, *Verification*: "No test holds yet the places of the four actions „Zaklnij”"; D-306, *Verification*: "No test holds yet the targets of the four actions „Zaklnij” standing with no note".
   - Why: `tests/view/spells-pick.test.mjs` now holds both, so a reader would check by hand what a test checks. The binding sentences agree with the code. The entry's author is the return step; the executor reported both.
   - Evidence: the cases "„Czary” is the sixth group of the pick…" and "the targets of the four „Zaklnij” take no note…" pass.

## Out of scope of the slice

1. **Important in weight; caused by neither this range nor its icons.** On the phone layout the row „Teraz” cuts the name of the running action. Place: `src/browser/run-screen.css`, `.now-row` in the phone layout, whose height holds two lines, with `overflow: hidden`.
   - What is wrong: at 360 px the row is 52 px high. Its text takes 63 px for „Zaklnij płomykiem — Tłuk” and 84 px for „Zaklnij płomykiem — Kamienny nóż” and „Zaklnij ciepłem — Kaftan z włókna”: 10.5 and 21 px cut at the top. In the second case the whole first line, „Zaklnij”, is gone, for an action of 60 minutes.
   - Why it matters: D-396 asks that the phone layout have no text over the border of its frame.
   - Why it does not block the slice: the slice changes only which icon file is drawn, not its size, and does not touch the row. The fault is also older than the task: „Załataj — Kaftan z włókna” and „Wytwórz — Kaftan z włókna” measure 63 px in the same row. The task makes it worse (four lines instead of three).
   - For the orchestrator: this needs a decision before the review of the whole change, either a fix in this task or a task of its own.
   - Evidence: `reports/review-slice-13-probe-now-row.test.mjs`, run on the built game with the text of the real row replaced; its value for „Tłuk” agrees with the executor's screenshot.

## Declined to judge

- The window „Autorzy grafiki”: „✕” over the text scrolling under it (the executor's side observation). It is older than the slice, which only adds credit lines.
- The 14 stale quotations and the four red cases of `tests/sim/spells-data.test.mjs`: none is in a file of this range. The plan gives them to the slices that follow (slice 14 names `spells-data`, `data` and `skills`; slice 16 names `rule-picks`, `rule-pick-view`, `character-skills` and `spell-trees`). Slice 15 names `tests/sim/tending.test.mjs` and `tests/sim/tiers.test.mjs`.

## What the review verified

- **Files from outside.** I fetched the four sources, and `frozen-orb` as a control, from the commit `ICON_SOURCE_COMMIT` names. With the background path removed and `#fff` turned into `#f4f4f5`, each equals the committed file byte for byte. Each holds one `svg` and one `path`, with only `viewBox`, `d` and `fill`: no script, handler or reference.
- **Titles, author, page.** The headings of the four live pages give the four titles and Lorc, as in the data, the credits and the environment facts.
- **Saved game.** The handoff names it as the boundary; this range changes no reader of a saved game, no identifier and no shape, so there was no crafted input to try there. The boundary the slice does touch is `assets/icons/`. The hostile forms in the control of `icon-file-content` are all flagged.
- **`USES_BACKPACK`.** The four kinds are in it. The test calls `sceneEffect` with a hit that would otherwise show dust, so it fails without them, as the executor saw.
- **The "no note" case is not empty.** `targetNote` gives null for a greyed cell too, so I read the cells: every target of the four stands not greyed, and null comes from the rule under test.
- **Code made for a test, reserved choice, screenshot among the commits:** none. No invariant test changed its meaning; `icon-credits` gained four rows in its lists by hand.
- **The walk.** Its judgment (the change is visible) is right and the unchecked cases give reasons. The executor's two screenshots agree with its report: own icons, order, price, descriptions, targets without a note. Icons over the head for „żar”, „szron” and „ciepło” were not walked; the case per action in `icons.test.mjs` covers them. `scene-picture.test.mjs` outside *Change* is justified, since the file the plan named does not exist.

## Checks

| Command | Exit |
|---|---|
| `npm run build` | output showed no error (exit not read, piped) |
| `npm test -- tests/view/icon-credits.test.mjs` | 0 (3) |
| `npm test -- tests/view/icons.test.mjs` | 0 (51) |
| `npm test -- tests/view/spells-pick.test.mjs` | 0 (12) |
| `npm test -- tests/view/scene-picture.test.mjs` | 0 (86) |
| `npm test -- tests/view/gear-words.test.mjs` | 0 (11) |
| `npm test -- tests/invariants/test_icon_file_content.py` | 0 (2) |
| `npm test -- tests/sim/spells-data.test.mjs` | 1 (4 of 15: lists by hand of slice 14, none about icons) |
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | 1 (14 errors, none in a file of the range) |
| `npx prettier --check` on the changed TS/JS files | passed |
| `node tests/quality/eslint-size-rules.mjs` | 0 over a threshold |
| `node --test .runs/task-cycles/zaklinanie/reports/review-slice-13-probe-now-row.test.mjs` | ran; the measures above |

Not run: `npm run typecheck` and ESLint (the executor reports 0; not repeated); `tests/view/scene-gathering.test.mjs` (does not exist); the failing runs before the change (taken from the executor's report); a walk of my own beyond the measurement; the whole gate (the cycle's own run).

No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `foundations/decisions.md`, D-396, and parts of D-334 and D-336: to judge the cut row.
- `foundations/environment_facts.md`, the four title facts: to compare them with the pages.
- `src/browser/run-screen.css`, `now-rows.tsx`, `rule-picks.ts`: the cut row and the origin of the notes.
- `tests/browser/local-game.mjs`: to run the probe.
- `tests/sim/spells-data.test.mjs`: it lists icons of spells.
- `.runs/task-cycles/zaklinanie/plan.md`: slice 14 and lines found by search, slice 15 among them, to place the red tests.
- The executor's screenshots, the source repository of the icons and the four pages of game-icons.net.

## Working copies

`.runs/review-slice-13/` (fetched icons, screenshots, small scripts, outputs) was removed. No worktree and no junction was made. The probe is kept in `reports/`.

## Unread material

- `.claude/skills/loop2-play/SKILL.md`: only its opening; the probe used the helper of the browser tests.
- `.the-way/task-cycle/change/ui_check.md`: not read.
- `guidelines/testing.md`: lines 1-155 and the row of `assets/icons/`, not the whole file.
- `guidelines/styleguide-browser-view.md`: lines 1-104 and 1571-1596, the ranges named, not the whole file.
- `guidelines/coding-browser-module.md`: its table of files not read row by row, and one long paragraph of its examples (the shared controls) seen cut.

## Searches not found or unclear

- `tests/view/scene-gathering.test.mjs`, named in the plan's *Checks*: does not exist.
- The handoff names "a saved game read from outside" as the boundary of the slice, while the slice's *Risk* names `assets/icons/`; I followed the slice and checked that the range reaches no reader of a saved game.
