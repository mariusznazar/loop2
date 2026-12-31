# merge-6: main (PR 318) merged into task/walka-z-zapowiedzia

- **Status:** done with concerns (one concern: rule rows below the first still move when a fight starts, from behaviour `main` already has)
- **Commit:** `3412861c6` (merge of `036f360c0` and `origin/main` at `5d8a9392d`), not pushed
- **Files:** those of PR 318 (29). No textual conflict; `foundations/decisions.md` and `src/browser/program-panel.css` merged by themselves. No file edited by hand.

## Checks

| Command | Result |
|---|---|
| `heavy.py -- npm run build` | exit 0 |
| `heavy.py -- node --test --test-concurrency=2` on the 12 test files PR 318 changes or adds (browser tests included) and `tests/view/program-panel.test.mjs` | exit 0, 249 pass, 0 fail, 0 skipped |
| `heavy.py -- node --test ...` `tests/view/program-panel`, `rule-*`, `tutorial-moments`, `tutorial-tracker`, `tutorial-copy-amber`, `pick-animation-*`, `run-screen*`, `over-screen`, `menu-hints`, `function-*`, `tests/sim/saved-game.test.mjs` | exit 0, 696 pass, 0 fail, 0 skipped |
| `heavy.py -- python -B -m unittest discover -s tests/quality -p "test_styleguide_length.py"` | OK, 2 tests |
| `python -B .the-way/elements/common/foundation_check.py` | before the merge 0 errors, after it 0 errors |

No failure to compare with `036f360c0` or `origin/main`, so none was run on either. Not run: the full gate (CI on the request), `check_instructions.py`.

- **Saved game version:** 47 (`SAVED_GAME_VERSION`), unchanged by the merge.
- **Decision numbers:** `main` bears none of D-1240 to D-1264; it adds D-1190 to D-1193. Nothing to report.
- **Read for compatibility:** `sameRulesAdvice` and `longGroupAdvice` compare conditions and actions as data, so the branch's new conditions need no entry there. The new phone header stayed 75 px before, during and after a fight.

## The list at 360 px in a fight

Probe: `reports/merge-6-jump-probe.mjs` (summary of its log: `reports/merge-6-jump-summary.py <log>`). To run it, copy it as `jump-probe.mjs` to a directory `.runs/<name>/` of the worktree, build, then `node --test .runs/<name>/jump-probe.mjs`. It stands on the browser tests' local game with headless Chromium, 360 x 740, a map run with 8 rules; the fight starts by itself two minutes in. The file holds its last, narrowed form (Las - głębiej, hint standing, one scroll position, row texts). The earlier forms also took the positions `top`, `tabs`, `mid`, `end`, `forestRavine` and `hinted=false`.

Top of an element in the window, px, before the fight -> in it (after the fight every value was back to the one before):

| Scroll | Hint | row 1.4 | row 1.8 |
|---|---|---|---|
| tabs stuck | stands | 636.2 -> 635.6 | 840.2 -> 939.6 |
| list at the top | stands | 362.2 -> 360.6 | 566.2 -> 664.6 |
| end of the page | stands | 123.2 -> 142.6 | 327.2 -> 446.6 |
| list at the top | none | 362.2 -> 360.6 | 566.2 -> 664.6 |

- The row of the creature (76 px) and what else the branch adds above the list are taken up by the browser's scroll anchoring: the list's first rows stay within 1.6 px. A standing hint and its longer page change nothing, save that at the very end of the page the anchor is another row (row 1.4 then moves 19 px, the growth of the two rows above it).
- **Concern:** each rule that cannot act in a fight gains a line with the reason „trwa walka”, and its row grows from 51 to 76 px. So a row low in the list moves about 100 px against the first rows, with or without a hint. `origin/main` gives the same reason (`src/browser/sim/program.ts:613` there), so neither the branch nor PR 318 added it. I changed nothing: keeping the height would mean reserving or moving the reason line, a design choice about the row (D-308). The way left as is costs that jump under a finger on a low row at the start and end of each fight. The way of fixing it costs a decision on where the reason stands.
- Before the fight the probe's rows also show what `main` shows (first row's reason, „teraz”). The probe did not measure a creature's row at the top of the page, which the handoff lets move.

## The plan's unmade slices

Only Slice 33 is unmade (by the list of executor reports).

- `guidelines/styleguide-browser-view.md`: PR 318 changed the bullet „Nagłówek grupy” (near line 1021) and the section „Hints of the tutorial”. Slice 33 writes in the screen of a map run and in the program editor and must keep these words.
- Slice 33's line ranges of `foundations/decisions.md` in *Read* are out of date again (D-1190 to D-1193 added); find each entry by its number.
- No file of its *Change* was moved or renamed, and PR 318 brings no variables to the editor or a reader.

## Other

- **Choice:** beyond the files the handoff asks for, I ran the panel, rule, tutorial and saved-game tests of the second row, as PR 318 changes the panel the branch's captions stand in.
- **Reach beyond the dispatch:** `.claude/skills/loop2-play/SKILL.md` (named by the handoff), `tests/browser/local-game.mjs` and `tutorial-phone.test.mjs` to build the probe.
- **Working copies:** `.runs/merge-6/` (probe, logs, summary script), removed; the probe and the summary script are kept in `reports/`. No screenshot, no worktree.
- **Other places that state what changed:** none.
- **Unread material:** `plan.md` read in part (steps, the Goals up to Slice 42 as the first page showed them, Slice 33); `task.md` not read; the logs' full text not read.
- **Searches not found or unclear:** none.
