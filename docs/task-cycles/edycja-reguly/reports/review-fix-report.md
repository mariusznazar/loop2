PASS 47b3b85ba65c11e0936aae37e951639e1187e57c

# Review of the fix — task "edycja-reguly"

Range `bb4c75ea..47b3b85b` (6 commits: `4ccbc2d2`, `3420185f`, `e18a6c16`, `f71ef89b`, `70acf78c`, `47b3b85b`; 36 files). Head confirmed by `git rev-parse HEAD`. Bound by `fix-findings.md` (I-1..I-6, M-1..M-7) and the fix report with its addendum.

Summary:

- all six blocking findings are **fixed**;
- of the Minor findings, M-1 and M-3..M-7 are fixed and M-2 is fixed save one sentence;
- **no new Critical or Important finding** in the fix diff;
- two new Minor findings in the fix (N-1, N-2), and two notes outside the fix diff (O-1, O-2). O-1 is a defect of the change itself, which my review of the whole change missed; the orchestrator should look at it before the request.

## Findings of the file

| Finding | Verdict | Evidence |
|---|---|---|
| I-1 | **fixed** | The five lines of `tests/sim/condition-marks.test.mjs` now quote the start of D-300's first sentence and D-491's „A condition of several is a list with one connective, …”, which stands once in `foundations/decisions.md`. `python -B .the-way/elements/common/foundation_check.py` (reviewed worktree, head `47b3b85b`) exits 0 with "0 errors". |
| I-2 | **fixed** | New case in `tests/view/rule-pick-view.test.mjs`: "the open pick of conditions holds no field to type text in, no row „ostatnio” and no current value". It cites D-299 and D-300's sentence „No current value, such as „teraz 3”, stands beside a condition”. It asserts the open pick's `input` types equal `["number"]` (or none for „Zawsze”) and the text matches no `/ostatnio\|teraz/`, for three conditions. A search field, a row „ostatnio” or a „teraz 3” would fail it. `node --test tests/view/rule-pick-view.test.mjs`: 17 pass. |
| I-3 | **fixed** | `hint-samples.tsx` holds `<ReactHints hints={hints} onClose={ignore} onShown={ignore} />`. `python -B -m pytest -q tests/quality/test_quality_invariants.py` gives 8 passed, Prettier and ESLint included. |
| I-4 | **fixed** | `.condition-open` has `background: var(--panel)` and `color: var(--text)` in its base rule, outside `@media`. I read the computed background of the open pick in a real Chromium, under the top-level row, the row of the third list and the row of the fifth list. Each is `rgb(28, 24, 20)` = `--panel` `#1c1814`: at 1280 × 720 without touch, and **at 360 × 740 with touch** (point b), where the fixer had read 1400 px only. |
| I-5 | **fixed** | `guidelines/styleguide-browser-view.md` (rule of the menu bar) now says: one line where name, items and „Konto” fit, else name and „Konto” first and the items under them. This agrees with `menu-bar.tsx` and with my earlier measurement. The addendum rewrites `tests/view/menu-bar-look.test.mjs` to read both forms; it passes (1 pass). |
| I-6 | **fixed** | `stryker.config.json` lists `tests/sim/condition-marks.test.mjs` and `tests/sim/rule-pick-data.test.mjs`. `python -B -m pytest -q tests/quality/test_mutation_test_selection.py`: 1 passed. |
| M-1 | **fixed** | `conditionCells` reads `conditionTarget(kind)` through a `Record<ConditionTarget, boolean>` in place of the hand list, so the data field `target` has a product reader. The reasons are the same as before: a resource is named where a resource lies on the map, an item where the backpack offers one, and gear and none always. `actionOfKind`, `PickSection`, `combiner-pill` (type, three style rules, sample, table row, test loop) and the token `--pill-padding-block` read only by it are gone. `git grep` finds none of them in `src`, `guidelines` or the skills. The dropped case of `actionOfKind` tested no product code. The requirement it named, the first target set at a pick of a kind, stays held by the cases of `withActionKind` in `tests/view/program-editor.test.mjs`. |
| M-2 | **fixed, one sentence left** (N-2) | The plan's check `rg '„Opisy”'` now prints only `descriptions-setting.ts:4` (the old key, on purpose) and a test comment. The arrows, „+ dodaj grupę” and the window of a rule are gone from every place my finding listed. The kitchen-sink reason now says the „✕” is never switched off or taken out of reach. The two skill copies are byte-equal (`cmp`). `src/browser/view/hint-tracker.ts` still says "window of a program rule" (lines 6, 24, 67, 285), but it is untouched by the change and is D-482's vocabulary, left to task 6. |
| M-3 | **fixed**, with a new Minor (N-1) | See point (a). |
| M-4 | **fixed** | The fixer retook the two screenshots at the head (`4597df6f…`, branch `loop2/edycja-reguly`): the pick of an action and the targets of „Wytwórz” at 360 px. I did not open them; the report says the names with prices stay on one line and the time stands under the cell. |
| M-5 | **fixed** | New `src/browser/kitchen-sink/pick-samples.tsx`: a pick cell with a note in four states, and „⋯” open with „W dół” off. `python -B -m pytest -q tests/invariants/test_application_build_kitchen_sink.py`: 3 passed. Not opened in a browser, by the fixer or by me. |
| M-6 | **fixed** | See point (c). The phone block no longer sets `grid-column: 1 / -1` or the three negative margins. The styleguide bullet now says the pick stands under its row in its own list's frame, on `panel`, in both layouts, without stepping back. |
| M-7 | **fixed** | `--tab-bar-height` is declared once (phone block of `styles.css`, on `:root`) and read once (`program-panel.css`). Measured at 360 px with touch, scrolled 1200 and 1800 px: the editing's bar top is 52 px, and the bottom of the tab bar is 52 px. |

## Points the orchestrator asked about

**(a) M-3, the lifted copy in `vw` / `vh`.** The copy is `position: fixed`, so its place is in window coordinates. `getBoundingClientRect` and the pointer's `clientY` are window coordinates too.

- Page scroll and the list's own scroll do not matter: `rule-drag.ts` scrolls `document.scrollingElement`, and the list has no scroller of its own.
- The copy would land elsewhere only under an ancestor that makes a new box for `fixed` (a `transform`, a `filter`, a `contain`). That holds the same as with the former `px`, and slice 26's walk showed the copy in place on both screens.
- Measured:
  - 1280 × 720, no touch, scrolled 100 and 300 px: the copy's computed `left` 767 px and `width` 480 px equal the row's box exactly. Its `top` is the row's top plus 13.3 px, the pointer's movement after the 5 px slop, so the grab point is kept.
  - 360 × 740 with touch: `left` 29 px, `width` 310 px equal the row's box, and `top` is the row's top plus the same 13.3 px.
- What the player sees in Chromium: the copy under the pointer, as before.
- The fixer's reason for `vw`/`vh` holds: `left` and `top` are no layout dimension in D-43, so `* 1px` is a length in px in a style.
- Not reached by the measurement, and so N-1: on a real Android phone with Chrome's collapsing address bar, `1vh` is a hundredth of the **large** window (bar hidden), while `innerHeight`, which the code divides by, is the current one. With the bar shown, the copy would stand below the finger by about the bar's height times y / innerHeight, some tens of pixels near the bottom. It would jump when the bar slides during the drag's own scrolling.
- The line „tu wyląduje” and the landing are computed from the pointer, not from the copy, so the drop is not affected.

**(b) I-4 at 360 px:** read in a real browser at 360 × 740 with touch; `panel` at three depths (table above).

**(c) M-6 at 360 px**, rule 1.1 of the fixer's five-list state:

| Open row | Open part | Cells |
|---|---|---|
| top-level | 71–335 px | 254 px wide |
| third list | 137–325 px | 178 px wide |
| fifth list | 170–320 px | 140 px wide, 114–135 px high |

- No cell's text crosses its frame (`scrollWidth` ≤ `clientWidth` in every cell).
- The cells are narrower than before the fix, and their descriptions wrap to more lines. That is the cost of the task's wording „bez cofania o kolumnę słów”, which the orchestrator chose. It is no defect, but the request should name it, as the fixer says.

**(d) The page 374 px wide at the fifth list:** caused by **this change, not by the fix, and not on the base**. See O-1.

## New findings in the fix

- **N-1 (Minor) — the copy may drift from the finger on a real phone with a collapsing address bar.** `src/browser/view/rule-drag.ts:213-220, 323-326` with `src/browser/program-panel.css:649-651`.
  - `--drag-top` is computed against `innerHeight` but turned into a length with `1vh`, which Chrome on Android takes from the window with the bar hidden.
  - Not verified: Chromium's emulation has no such bar, and both of my measurements agree to the pixel.
  - The landing is unaffected, so the player loses no action; the copy stands lower than the finger by up to some tens of pixels.
  - Fix, if wanted: divide by the height `1vh` measures. Or use a unit of the current window (`dvh`), if D-43's list is read to exempt it: it names `vw` and `vh` only.
- **N-2 (Minor) — the skill's recipe names cells that no longer stand together.** `.claude/skills/loop2-play/SKILL.md:450-452` (and its copy) now says step „1 Czynność” „holds the cells „Uderz”, „Kopnij”, „Odskocz” and „Obchód””.
  - Step 1 shows one named group at a time: „Uderz”, „Kopnij” and „Odskocz” stand in „Żywność i walka”, „Obchód” in „Zbieranie”.
  - An agent following it finds the first three only after clicking the name of their group.

## Notes outside the fix diff (they do not reopen this review)

- **O-1 — a condition of five lists makes the page scroll sideways at 360 px (D-396).** This is a defect of the change itself, from slice 14 (`27b14cdf`), which drew the condition as frames. My review of the whole change missed it.
  - Measured in a real Chromium at 360 × 740 with touch, rule 1.1 of the fixer's state (a list in a list five deep):
    - with the editing open and **no pick open**, `document.documentElement.scrollWidth` is 374 against `clientWidth` 360;
    - the overflowing box is the deep list's `.condition-item-deep` / `.condition-body` (`scrollWidth` 183 against `clientWidth` 178, left 142 px), and its top line ends at 320 px;
    - with the list closed, the page is 360 px.
  - On the base `d2bed2fb`, in its own local start, with the same state at 360 × 740, the page is 360 px wide with the list, and also with the window of rule 1.1 open. So the base does not overflow.
  - D-396 forbids any sideways scroll in the phone layout. D-288's *Rationale* says the indent stops growing at the fourth list precisely so that 360 px holds, and it does not hold here by 5 px.
  - It needs five nested lists, a rare program. It lies outside the fix diff, so by `fix.md` it is a note and does not fail this review. By its effect alone it would be Important. I put it before the orchestrator to decide whether it goes to a further fix or to the request's list.
- **O-2 — my review of the whole change missed a failing test.**
  - `tests/view/menu-bar-look.test.mjs` failed at `bb4c75ea`: slice 32 changed the bar, and the test file was not changed. I ran only the 52 test files the range changed.
  - The fixer found it, and the addendum `47b3b85b` fixed it.
  - I name it so the record of the cycle does not credit my review with it.

## Checks run

| Check | Command | Result |
|---|---|---|
| Foundation check | `python -B .the-way/elements/common/foundation_check.py`, reviewed worktree at `47b3b85b` | 0 — "0 errors" |
| Instruction files | `python -B .the-way/instruction-files/check_instructions.py` | 0 — 0 error, 0 warn, 126 info |
| Invariant test of I-3 | `python -B -m pytest -q tests/quality/test_quality_invariants.py` (worktree of the head) | 0 — 8 passed (01:26) |
| Invariant test of I-6 | `python -B -m pytest -q tests/quality/test_mutation_test_selection.py` | 0 — 1 passed |
| Further invariant and quality tests the fix reaches | `test_browser_view_token_values`, `test_design_token_sources`, `test_design_token_contrast`, `test_application_build_kitchen_sink`, `test_browser_view_focus_outline`, `tests/quality/test_function_and_file_size.py` | 0 each |
| Skill copies | `python -B -m pytest -q tests/agent_workflow` (reviewed worktree) | 0 — 89 passed. In my own worktree one case failed only because that worktree had no `.the-way` submodule; the run in the reviewed worktree, which has it, passes. |
| Focused tests, one file at a time (worktree of `47b3b85b`, after `node scripts/build.mjs`) | `node --test` for the 5 test files the fix changed (`condition-marks`, `menu-bar-look`, `rule-pick-view`, `rule-picks`, `shared-controls`) and 21 files of what the fix touched (`rule-drag`, `rule-editing`, `rule-editing-place`, `condition-frames`, `condition-window`, `condition-edits`, `program-panel`, `hints-program-panel`, `hint-frame`, `rule-editor`, `run-screen`, `run-screen-phone`, `run-screen-phone-look`, `run-screen-phone-acts`, `menu-bar`, `chronicle-entries`, `rule-pick-data`, `descriptions-game`, `rule-panel-descriptions`, `item-verb-panel`, `gear-rule-panel`) | 0 for all 26; 02:04:39 onward |
| Walk, fix head | `npm run local` from a worktree of `47b3b85b`, Playwright CLI 0.1.22, own sessions: `rfp` (360 × 740, touch, `.playwright/cli.phone.config.json`) and `rfd` (1280 × 720); made-up accounts; the fixer's state `reports/fix-probes/state2.mjs` sent by the save request as `loop2-play` gives | points (a), (b), (c), (d), M-7 above |
| Walk, base | `npm run local` from a worktree of `d2bed2fb`, own session `rbp` (360 × 740, touch), same state | O-1 |

- No screenshot was kept.
- No check ran longer than 15 minutes.
- Not run:
  - the full gate (held back by the cycle);
  - the mutation tool (not asked; I-6's test passes);
  - the kitchen-sink page in a browser;
  - a real Android phone, for N-1.

## Working copies

- Worktrees `.runs/review-whole/fixhead` (`47b3b85b`) and `.runs/review-whole/base` (`d2bed2fb`), each with a junction `node_modules` to the main checkout's.
  - Both local starts were stopped (`npm run local:stop`, 1 each).
  - My three Playwright daemons (`rfp`, `rfd`, `rbp`) were stopped; `playwright-cli close` had left them running and holding the directories.
  - Then the junctions were removed, `git worktree remove` / `prune` run, and the directories deleted.
  - `git worktree list` shows no `review-whole` entry, and no orphaned browser of mine remains.
- The main checkout's `node_modules` was checked intact. The reviewed worktree is clean at `47b3b85b`.
- Remaining text files in `.runs\review-whole\`:
  - `fix-checks.txt`, `fix-fc.txt`, `fix-ci.txt`, `fix-tests.txt`;
  - `local-fix.txt`, `local-base.txt`;
  - the files of the first pass.

## Unread material

- **The fix diff (36 files):** read whole, except `tests/view/shared-controls.test.mjs` and `tests/view/menu-bar-look.test.mjs`, whose changes I read in the diff's removed and added lines without their surrounding cases.
- **The findings file:** read in its head; it holds my own words.
- **The fix report with its addendum:** read whole.
- **The fixer's probes:** read `state2.mjs` and `phone2.js`, and used `state2.mjs`; not read: `state.mjs`, `phone.js`, `bg.js`, `exp.js`.
- **The two new screenshots:** not opened.
- **Guideline files:** I relied on my reading of them in the first pass, the same day. I did not read again `guidelines/styleguide-browser-view.md` beyond the two changed bullets, nor `guidelines/coding-browser-module.md` beyond its changed line.

## Searches not found or unclear

- Whether Chrome on Android sizes `vh` against the window with the address bar hidden while `innerHeight` follows the bar (N-1): known behaviour of that browser, not reproduced here, since Chromium's emulation has no such bar.
- Whether D-43's „`vw` albo `vh`” is meant to exempt `dvh` and the other window units: unclear.
