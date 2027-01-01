PASS 8e429d6ac639720ae38594c2755d5e50824845d5

Range: 300cfd0d3..8e429d6ac. Findings: `review-whole-report.md`. Fix report: `fix-whole-report.md`.

## The findings

- **Important 1** (the two copies of loop2-play differ): fixed. `cmp` of the two files gives 0, and `tests/agent_workflow/test_loop2_play_skill.py` passes (8 tests).
- **Minor 1** (the drawing sentence left out the character's tile): fixed.
- **Minor 2** (D-519, Verification): fixed, now `none`.
- **Minor 3** (D-325, a sentence that was not true): fixed. It is removed, and a `decision: D-325` line stands at the test.
- **Minor 4** (decisions whose tests named no decision): fixed. The lines are at the tests, and the Verification of D-550, D-551 and D-1015 names what stays unchecked.
- **Minor 5** (comment on the version of the pace): fixed.
- **Minor 6** (no test that a journey is read alike under each version): fixed by `checkJourneyIsReadAlike`, run in `tests/sim/carried-version-groups.test.mjs`, which passes.
- **Minor 7** (`coding-saved-game.md`): fixed. It names `contradictory`, `covered` and the null `outing`.
- **Minor 8** (an overlong comment): fixed there. The same kind came in at other places, see New 1.
- **Minor 9** (the journey-links test passed without the comparison it was for): fixed. With `a.journeyEntry === b.journeyEntry` in the built `page-places.js` replaced by `true`, the file fails at "the bar holds the journey's link after the map run's, each on a row of its own in the phone layout"; without the change it passes.
- **Minor 10** (comment of `fitsOnOneLine`): fixed.
- **Minor 11** (places that still said the scene is of a map run alone): fixed in `scene-view.tsx`, `styles.css`, D-552, the styleguide and both copies of loop2-play.
- **Minor 12** (repeated parts): fixed in two of its three parts, the send bar (`PhoneSendBar`) and the rules of the frame, picture and labels. The third part, the page of a journey styled from `maps-screen.css`, is contested: **withdrawn**. The page belongs to the screen Mapy (D-325), and the header of the sheet now says so.
- **Minor 13** (`measure` repeated): fixed, exported from `tests/browser/screens.mjs`.
- **Minor 14** (resources of the run computed again at each reading): fixed. The cache keyed by `world.revealed` is sound: `journey-world.ts` builds a new map at each revealing, each new world and each load, and changes none that is in use.
- **Minor 15** (the walk of the styleguide's checklist): fixed. The fix report gives a verdict for each item.

## New findings in the fix

Critical: none. Important: none.

Minor:

1. Comment lines left unwrapped after the edit: `src/browser/view/scene-view.tsx:6` and `src/browser/styles.css:308`, each over 115 characters. Reflow them as the lines around them are. Formatting only.

The move of the rules `.journey-lands*` into `maps-screen.css` changes no result by reading: that sheet is linked before `journey-strip.css` and `journey-page.css`, no property is set differently in both, and the phone height of the journey's page still wins by its two classes. No browser showed it.

## For the orchestrator

- D-552 has a new paragraph, that its rule holds on the screen of a journey too. It answers Minor 11 and describes what the code does. Its rationale says of the sentence on a journey that what was weighed is `unknown`. I have seen no answer of the human on it; show it at the summary of the task.
- Outside the fix, seen by the author: „Zbierz” reads „nie znasz jeszcze celu” where the targets read „nie ma go w odkrytym świecie”. Not judged here.

## Declined to judge

- The look of the changed styles in a browser: the handoff gives no browser.

## Checks

Run in a detached checkout of 8e429d6ac, `LOOP2_INVARIANT_PROCESSES=2`, each file by `npm test -- <file>`, all exit 0:

- Python: `test_loop2_play_skill` 8, `test_design_token_contrast` 5, `test_browser_view_token_values` 4.
- `tests/sim`: `carried-fields-50` 1, `carried-version-groups` 6, `journey-faults` 7, `outing` 21, `saved-game-journey` 40.
- `tests/view`: `scene-view` 10, `program-editor` 61, `journey-chronicle` 8, `journey-end-window` 6, `journey-page` 9, `journey-picks` 9, `journey-program` 8, `journey-scene-host` 5, `journey-scene` 6, `journey-screen` 18, `journey-strip` 4, `journey-links` 7, `maps-screen` 5, `send-card` 64, `send-card-waiting` 4, `menu-bar` 33, `rule-picks` 19.
- `tsc -p tsconfig.browser.json --noEmit`: 0. `eslint` and `prettier --check` on the changed files: 0. `node tests/quality/eslint-size-rules.mjs`: nothing over a threshold.
- In the reviewed worktree: `foundation_check.py` 0 errors; `check_instructions.py` 0 errors, 0 warnings.

A first run of the JavaScript tests and `tsc` failed because the checkout had no `node_modules`; the link was mended and all were run again with the results above.

Not run: the whole `npm test`, `tests/browser` and the whole packs `tests/sim`, `tests/view` and `tests/quality`; the handoff leaves them to the orchestrator's CI run.

Commands over 15 minutes: none.
Reaches beyond the dispatch: none.
Working copies: `.runs/review-fix/head`, removed with its files. Nothing was changed or committed in the reviewed worktree.

**Unread material:** none of the fix's diff.

**Searches not found or unclear:** none.
