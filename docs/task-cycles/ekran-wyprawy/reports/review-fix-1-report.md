PASS fedf2d12aab33b54884f17cc44e4528d36f470a0

# Review of the fix of the review of the whole change — task `ekran-wyprawy`

Range `4dd6f99c6ac61f370de71527238cda6f7322e9bd..fedf2d12aab33b54884f17cc44e4528d36f470a0` (14 commits, 36 files); `git rev-parse HEAD` confirmed. Method: `.the-way/task-cycle/review/SKILL.md` with `fix.md`. Bounded by `reports/fix-1-findings.md` (5 blocking, 18 Minor). Claims of `reports/fix-1-report.md` and `reports/fix-2-report.md` verified as below.

Counts: 5 of 5 blocking fixed, 0 remain; no new Critical or Important finding in the fix diff. Minor: 14 fixed, 4 remain (4, 6, 16 and 11 in part); 5 new Minor notes, none blocking.

## Blocking findings

1. **D-178 against the number in `text-strong` — fixed.** `foundations/decisions.md` D-178 now reads „… in the role `text-strong` at every value of the energy, zero included”, its *Verification* „in `text-strong` at 0, 90 and 100, never in `danger`”, and its *Rationale* gives the reason (the value looked at first, D-40; never `danger`, D-39). The two `decision: D-178` lines that quoted `text` (`tests/view/body-row-cells.test.mjs:170`, `tests/view/body-row.test.mjs:332`) quote the new sentence; `body-row-cells` asserts `var(--text-strong)` at 0, 90 and 100. The task passages the fix report quotes stand word for word in the frozen task: To do 8 (line 63, „… a jej liczba w `text-strong`, w rozmiarze treści, jak w makiecie … bo liczba to wartość, na którą patrzy się najpierw …”) and To do 24 (line 113, „44 (komórki wiersza ciała: role nazwy i liczby — punkt 8, liczba w `text-strong` jak w makiecie; …)”). The entry is well formed: its fields stand in order, *Relations* need no `narrows` (`text-strong` keeps the meaning D-40 gives it), and the foundation check passes. *Rejected* kept its old line, not `unknown`, which the template gives a decision marked `the cycle's` — see Minor note B.
2. **A second „Zakończ” from „⋯” drops the focus — fixed.** `src/browser/view/controls/react-more-menu.tsx` `pick`: after `onPick`, a focus on nothing (body, null, or inside the menu that goes) returns to „⋯”; a result that took the focus (the question) keeps it. My probe of the review, re-run at `fedf2d12` (copy of `run-screen-phone-acts.test.mjs`, focus on „⋯”, press, focus on the menu's „Zakończ”, press, with the question standing): exit 0, the focus on „⋯”, the question still standing. The fixer's own cases (`run-screen-phone-acts.test.mjs`, second „Zakończ” and after halt; `shared-controls.test.mjs:5006`) pass.
3. **Card in a card, the layout against the mock-up — fixed.** `src/browser/view/run-screen.tsx:344` — the world section carries no `card`; `run-screen.css` `.screen-area.run-world` takes off the area's frame, background, padding and minimum height; `world-area.tsx` gives the scene with „Teraz / Potem” the shared `card now-frame`, leaves the body row on the page, and makes the two parts `card world-pack` and `card world-map` (the copied look under `.world-pack, .world-map` is gone, only `min-width: 0` stays). The phone half-cards (`.now-frame` open at the bottom, `.body-row` open at the top) are gone. The comments that described the world card were changed (`run-screen.css`, `styles.css:279-285`, `world-area.tsx`, `run-screen.tsx`) and the styleguide's screen rule (`guidelines/styleguide-browser-view.md:1675`); `run-screen.test.mjs` counts no card inside another and checks the three cards of the world.
4. **The inert declaration — fixed.** `grid-template-columns: minmax(0, 1fr)` and its comment are gone from the phone block of `.run-screen-areas`; the phone half of the left-column case of `tests/view/world-goods-look.test.mjs` is dropped, pointing to `run-screen-phone-look.test.mjs`, whose first case asserts the flex column.
5. **The whole screen beside the mock-up — fixed.** `fix-1-report.md` section 5: both layouts, the states of the first acceptance criterion (going on, paused, band, question, after a death and a completion with the window closed, „Plecak” on the phone), 13 screenshots published, and a table of 24 differences. I checked every passage the table cites against the frozen task: rows 1, 2, 4, 6, 9, 10, 11, 13, 14, 15, 16, 18 cite passages that name the difference („Różnica od makiety …” or the requirement itself) and stand as cited; rows 3 (gaps of task 1's shared card look), 5, 7, 8, 12, 19, 20, 22 cite passages that give the outcome or put the part outside the task, and are true; row 24 was fixed in `55f03a4d` (the bar of the phone tabs has no frame now, asserted by `run-screen-phone-look.test.mjs`). Row 17 rests on a reading (Minor note C); rows 21 and 23 are named as having no passage and listed as defects (Minor notes D and F). I could not open the screenshots of the mock-up, which stayed in the fixer's working copies; the table is checked against the task, not against the pictures.

## Minor findings of the review

| # | State | Evidence |
|---|---|---|
| 1 | fixed | the *Verification* of D-130, D-320, D-334, D-335, D-501, D-515 names the tests now holding their parts (`run-controls-look`, `run-header-look`, `scene-badge-words`, `now-frame`, `world-look`, `rule-plaques*`, `shared-controls:4510-5006`, `chronicle-picks`, `run-screen-phone*`), keeping pairs only for what no test reads; foundation check 0 errors |
| 2 | fixed | `decision: D-509` lines on the pulse and shake cases of `tests/view/body-row-motion.test.mjs` (9 pass) |
| 3 | fixed | `--main-button-min-width: 96px` with its `Source:` (`tokens.css:88`), `.run-header > .button.main` in `run-screen.css`, the phone block restating `--touch-target-min`; `run-header-look` 13 pass |
| 4 | remains | 2 px for the mock-up's 3 px; no step of the scale holds 3 px |
| 5 | fixed (its consequence) | the bar of the phone tabs has no frame since `55f03a4d`, so nothing stands visibly out of line; the measure still lists the bar 348 > 344, the room of the focus ring |
| 6 | remains | reading order of „Plecak” on the phone; markup unchanged |
| 7 | fixed | `ReactMoreMenuBlock` exported and drawn by both the menu and the sample of the open menu (`run-control-samples.tsx`); `shared-controls` 174 pass |
| 8 | fixed | the sample reads „3 × Patyk” |
| 9 | fixed by the rule | `guidelines/styleguide-browser-view.md:905-907` now names the sample's box in `kitchen-sink.css` beside the skill and the rule |
| 10 | fixed | `.backpack-text` and its assertion are gone |
| 11 | fixed in part | `backpackBadges` moved to `src/browser/view/backpack-badges.ts`, `ItemBadge` to `controls/react-item-badge.tsx`; `gear-lines.ts` keeps its name while holding the badges of the gear |
| 12 | fixed | `tests/view/stylesheet-rules.mjs` shared by the four media-aware look tests |
| 13 | fixed | `nowAndNext` keeps its result per state in a `WeakMap` (`src/browser/sim/game.ts:270-281`); no code changes a `GameState` in place (searched for assignments to `state.run`, `realMsCarry`, `paused`, `pace`, `minute` and `Object.assign(state` in `src/browser`: none), so the cache cannot go stale; the returned lines are equivalent to before (`nextLine` never returns null); `rule-signs` 52 pass |
| 14 | fixed | `RunScreen.dispose()` unmounts the root, `run-entry.ts` calls it before `panel.dispose()`; the case of `run-screen-phone.test.mjs` sees the `resize` listeners leave (12 pass) |
| 15 | fixed | the header of `run-screen.tsx` and the phone-block comments of `run-screen.css` shortened to reasons |
| 16 | remains | „▶︎” on Chrome for Android unchecked; the request has to name it for the human |
| 17 | fixed | „plakietka przedmiotu” in `guidelines/coding-browser-module.md:362` |
| 18 | fixed by documenting | the rule "Bars of the game" names `--radius-tree-bar` of Postać |

## New Minor notes (none blocking)

- A. `foundations/decisions.md` D-178 — the change is marked `the cycle's` in the fix report; the request has to show it to the human for acceptance at the merge, since no row of *Settlements to record* carries it.
- B. D-178 *Rejected* kept „the body row as it stood, with no nature energy.” The template (`.the-way/elements/decisions/template.md:106-108`) gives a decision marked `the cycle's` `unknown` unless ways move from another entry or the human named them; the fixer read the old line as belonging to the entry's whole question. A form matter; the content agrees with the code (WAY-364).
- C. Comparison row 17 („Teraz”/„Potem” action text in `text`, the mock-up `--strong`) rests on a reading: the projected D-40 sentence on a control's text and the row being a control (D-336); the row of a rule writes its action in `text-strong` (D-40's rationale). No passage names the difference; the request should show it to the human as a reading, not as an agreed difference.
- D. Outside the fix diff, named by the first fixer (row 21, defect 1): where the data part of a program row wraps, the plaques „teraz”/„potem” stand under the action at the left (rule 2.2, 1280 and 360 px), where To do 6 gives „po prawej stronie wiersza reguły”. A defect of Slice 11b (`cf15593a`) that this review of the fix does not reopen; it should go into the request among the defects left.
- E. Outside the fix diff (fix-1 defect 2): the phone block at the end of `src/browser/run-screen.css` draws the band, the program place, the chronicle and the table with a copy of the card look (`background`, `border`, `border-radius`, `padding`), the kind of copy finding 3 named, left from Slice 22.
- F. Outside the task (fix-1 defect 3, row 23): the page's menu bar wraps „Konto” onto a line of its own on the phone (D-280, task 1).

## Checks

| Check | Command or method | Exit / result |
|---|---|---|
| head | `git rev-parse HEAD` | `fedf2d12…` |
| range | `git log --format='%h %s' 4dd6f99c..HEAD`; `git diff --stat 4dd6f99c..HEAD` | 14 commits, 36 files, +496/−479 |
| instruction files | `python -B .the-way/instruction-files/check_instructions.py` | exit 0; 0 error, 0 warn, 126 info |
| foundation | `python -B .the-way/elements/common/foundation_check.py` | exit 0; 0 errors |
| size of functions and files | `node tests/quality/eslint-size-rules.mjs` | exit 0; 0 over a threshold in 551 files |
| file sizes | `python -B .the-way/task-cycle/change_file_sizes.py 4dd6f99c fedf2d12` | exit 0; +17 lines in all, `game.ts` 1020→1026, `react-more-menu.tsx` 148→172 |
| guideline size, the five files of the Acceptance criteria (`styleguide-browser-view.md`, `testing.md`, `coding.md`, `coding-browser-module.md`, `coding-browser-api-client.md`) | `python -B -c "…sum(len(read_text())) …; print(n, n / 2.5)"` | exit 0; `313980 125592.0` — under 127 000 (the second fixer's 124 767.6 used another set; the first fixer's 125 482.0 was before `fix-2`) |
| focused tests, worktree of `fedf2d12` | `npm test -- <file>` for `run-screen-phone-acts`, `shared-controls`, `run-screen`, `run-screen-phone`, `run-screen-phone-look`, `world-goods-look`, `world-area`, `world-goods`, `body-row-cells`, `body-row`, `run-header-look`, `item-badges`, `world-look`, `body-row-motion`, `now-frame`, `hints-run-screen` (tests/view), `tests/sim/rule-signs.test.mjs`, `tests/invariants/test_design_token_sources.py`, `tests/invariants/test_application_build_kitchen_sink.py` | each exit 0 (9, 174, 25, 12, 8, 6, 20, 7, 9, 25, 13, 20, 10, 9, 5, 8, 52 pass; OK, OK) |
| probe of finding 2 | the review's probe case appended to a copy of `run-screen-phone-acts.test.mjs`, `npm test -- tests/view/review-probe.test.mjs` | exit 0; 10 pass |
| quotations of the comparison table | each cited passage looked up in `.runs/task-cycles/ekran-wyprawy/frozen-task.md` | all stand as cited |

Not run: the full `npm test` (CI on the request); a walk in a browser (a fix reports none, and the fixers' walk of finding 5 stands as their claim); Chrome on Android. No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `guidelines/coding-simulation-module.md` whole — `src/browser/sim/game.ts` changed (Minor 13).
- `.the-way/elements/decisions/template.md:100-112` and `:148-160` — the mark `the cycle's` (notes A, B).
- `src/browser/sim/game.ts:264-295` and a search of `src/browser` for in-place changes of a game state — Minor 13.

## Working copies

`.runs/review-fix-1/` of the reviewed worktree: the saved diffs, a worktree of `fedf2d12` (`.runs/review-fix-1/head`, with a junction to the worktree's `node_modules`, removed first with `rmdir` so that its target stayed, the probe file removed after its run, and `dist/`). All removed: `git worktree remove --force`, `rm -rf .runs/review-fix-1`; `git status` of the reviewed worktree is clean at `fedf2d12`. Seen and not mine, left as found: `.runs/slice-1/`, `.runs/probe1.txt`, `.runs/dec1.txt`.

## Unread material

The findings file `reports/fix-1-findings.md` was not reread (the findings are mine, from `review-whole-report.md`). Handoffs `fix-1-handoff.md` and `fix-2-handoff.md` not read. The fix diff of `foundations/`, `guidelines/`, the two skill copies and `src/` read whole; of `tests/`, read the changes of `run-screen.test.mjs`, `run-screen-phone-look.test.mjs`, `world-goods-look.test.mjs`, `run-screen-phone.test.mjs` and `tests/sim/rule-signs.test.mjs`, and the case list of `shared-controls.test.mjs` and `run-controls-look.test.mjs`; the other test changes (`stylesheet-rules.mjs`, `world-look`, `run-header-look`, `run-controls-look`, `body-row-motion`, `item-badges`, `world-area`, `world-goods`, `body-row`, `body-row-cells`) were checked by running them, not read line by line. The fixers' screenshots and the mock-up's screenshots were not opened. Decisions read whole: D-178 (changed). Read in their changed parts: D-130, D-320, D-334, D-335, D-501, D-515.

## Searches not found or unclear

- Not found: the mock-up's screenshots of the comparison (kept only in the first fixer's removed working copies), so the table was checked against the task's passages and not against the pictures.
- Unclear: whether the template's `unknown` for *Rejected* binds an existing entry the cycle changes, or only a new one (note B).
