# Report of the fix of the whole-change review, task "edycja-reguly"

**Status:** done with concerns (one test that fails at the head and is not a finding of the file, below; the full gate is the cycle's and was not run).

**Commits** (on `task/edycja-reguly`, from `bb4c75ea`):
- `4ccbc2d2` I-6, I-3
- `3420185f` I-1
- `e18a6c16` I-4, I-2, M-1, M-2, M-3, M-5, M-7
- `f71ef89b` M-6, I-5
- `70acf78c` M-1 (an import of `rule-picks.ts` that eslint found unused after `actionOfKind` went)

## Findings

| Finding | Fixed how | Check |
|---|---|---|
| I-1 | The five `decision:` lines of `tests/sim/condition-marks.test.mjs` now quote words that begin a binding sentence: the three marks cases and the "after one that decided" case quote the beginning of D-300's first sentence, „In the editing of a rule or rule group of the copy, during a manual map run and on its screen after its end”; the connective case quotes D-491's „A condition of several is a list with one connective, „wszystkie” for AND or „którykolwiek” for OR”. | `python -B .the-way/elements/common/foundation_check.py` exit 0, "0 errors" |
| I-2 | New case in `tests/view/rule-pick-view.test.mjs` (the file that now reads the editing): the open pick of conditions holds no `input` but the number field, and its text matches neither `ostatnio` nor `teraz`; lines `decision: D-299 "The pick of the rule panel holds no search field and no row of recent picks"` and `decision: D-300 "No current value, such as „teraz 3”, stands beside a condition"`. | `node --test tests/view/rule-pick-view.test.mjs` 17 pass; foundation check "0 errors" |
| I-3 | `npx prettier --write src/browser/kitchen-sink/hint-samples.tsx` (the `<ReactHints …>` element in one line). | `python -B -m pytest -q tests/quality/test_quality_invariants.py` after eslint fix: see Checks |
| I-4 | `.condition-open` (`src/browser/program-panel.css`) has `color: var(--text); background: var(--panel)` in the base rule, so it stands on `panel` in both layouts; the same two lines in the phone block went. | Walk: at 1400 px the computed background of the open part of a top-level row, of a row in a bracket and of a row in a bracket in a bracket is `rgb(28, 24, 20)`, the value of `--panel`, all three (probe `bg.js`); screenshot read, the frame of the bracket stands against the pick. At 360 px the base rule gives the same. |
| I-5 | `guidelines/styleguide-browser-view.md` (rule of the menu bar, the phone-layout bullet) says that name, items and „Konto” stand in one line where they fit, and in the two-line form (name and „Konto” first, items under) where they do not. | foundation check "0 errors". The measurement of one line at 1279, 900, 800 px and stacked at 700 px is the reviewer's; I did not repeat it. |
| I-6 | `stryker.config.json`: `tests/sim/condition-marks.test.mjs` and `tests/sim/rule-pick-data.test.mjs` added in the list's order. | `python -B -m pytest -q tests/quality/test_mutation_test_selection.py` 1 passed |
| M-1 | As the handoff says. `conditionCells` in `rule-picks.ts` now reads `conditionTarget(kind)` (a `Record<ConditionTarget, boolean>` of what can be named: resource on a map, item, gear and none always) in place of the hand list of three kinds; the data field `target` has a product reader again. Dropped: `actionOfKind` and its case in `tests/view/rule-picks.test.mjs`, the type `PickSection`, the variant `combiner-pill` (type, `styles.css` three places, the kitchen-sink sample, its row in the table of variants and the loop over variants in `tests/view/shared-controls.test.mjs`, the mention in `guidelines/coding-browser-module.md`) and the token `--pill-padding-block`, which only the pill read. | eslint clean; `npm run typecheck` exit 0; `node --test` of rule-picks, shared-controls, rule-pick-view, rule-pick-data pass |
| M-2 | Comments and texts changed as listed: the arrows (`program-panel.tsx`, `rule-panel.tsx`, `chronicle-entries.ts`, `condition-edits.ts`), „+ dodaj grupę” (`rule-editing.tsx`), „Opisy” (`react-switch.tsx`, `program-panel-acts.ts`, `control-samples.tsx`), the window of a rule (all the files of the finding, plus `run-screen.tsx`, `rule-panel.tsx` line 288, `condition-field.tsx` twice more, `hints.ts`), the names of the styleguide rules in `program-panel.css` (three places), the reason of the disabled state of the hint on the kitchen-sink page (now the styleguide's sentence: the „✕” is never switched off or taken out of reach), and `.claude/skills/loop2-play/SKILL.md` with its copy `.agents/skills/loop2-play/SKILL.md` (made byte equal). The plan's own check passes: `rg '„Opisy”'` prints only `descriptions-setting.ts:4` (the old key of the storage, named on purpose) and a test comment that names the old switch. Left as they are, since they are records of a source and not statements: `--condition-row-padding-block` and `--condition-row-padding-inline` of `tokens.css` lines 97–98 say "window of a rule" in their `Source:` comment (the mockup's words). | `rg` above; foundation check; `npm run typecheck` |
| M-3 | As the handoff says, with one change. `rule-drag.ts` sets `--drag-left`, `--drag-width` and `--drag-top` as plain numbers; the stylesheet gives `.rule-drag-lift` `left/top/width: calc(var(--drag-…) * 1vw / 1vh)`. Not `* 1px`: the invariant `browser-view-token-values` flags `1px` in `left` and `top` (only `width` is exempt), and a new token for the unit would need a source settled with the human (styleguide rule "Every value with its source"). The numbers are therefore hundredths of the window's width and height (`box.left / innerWidth * 100`), and `vw` and `vh` are exempt in D-43; `innerWidth` is the width that `vw` measures, so the copy lands on the same pixel. D-43 unchanged. | `python -B -m pytest -q tests/invariants/test_browser_view_token_values.py` pass; `node --test tests/view/rule-drag.test.mjs` pass. The drag itself was not walked in a browser (the handoff asked the walk for I-4, M-6 and M-4); the tests of the drag read no style of the copy, so a wrong unit would not show in them. |
| M-4 | Retaken at the head (`70acf78c`'s tree), 360 px, touch, in a map run on „Las”, rule 1.1 „Wytwórz — Sznur”. Names with the price in brackets stay on one line ("Sznur (3 włókna)", "Pochodnia (1 patyk, 1 włókno)") and the time stands under the cell, none breaks in two. Links below. | screenshots read; account `agent@example.test`, no real value on them |
| M-5 | New file `src/browser/kitchen-sink/pick-samples.tsx` (90 lines), registered in `kitchen-sink.tsx` as `PickStateSamples`: the pick cell with a note under its description at rest, under the pointer, at focus and standing off, and the menu „⋯” open with „W dół” standing off; the reason the other states do not apply. | `npm run typecheck` exit 0, eslint clean, `npx prettier --check`. The page itself was not opened in a browser. |
| M-6 | Code follows the task's wording. In the phone block `.condition-open` no longer takes `grid-column: 1 / -1` and the three nested rules that went back by each bracket are gone; it keeps `padding-left: var(--space-s)`. The styleguide bullet says it stands under the row in its own list's frame, on `panel`, in both layouts, without stepping back over the column of the words or a bracket. Walked at 360 px with a bracket in a bracket (probe `phone.js`): the open part runs 137..307 px, cells 160 px wide (they were 264 px before), nothing scrolls sideways (`scrollWidth` 360). Cost for the request to name: in a bracket the cells of a pick are narrower and their descriptions wrap to more lines (4–5 at depth 2); at the fourth list they are 140 px. No other requirement of the task broke, so the code was not left as it was. | `node --test` of rule-editing, rule-plaques-look, run-screen-phone-look pass |
| M-7 | New property `--tab-bar-height: calc(var(--touch-target-min) + var(--space-xs))`, declared in the phone block of `src/browser/styles.css` on `:root` beside the rule that gives the tabs their height; `program-panel.css` reads it in `.run-program-place .rule-panel-top { top: var(--tab-bar-height) }`. `run-screen.css` holds no copy of the height (it only draws the bar), so the property has one declaration and one reader today. | typecheck; `python -B -m pytest -q tests/invariants/test_browser_view_token_values.py` pass. The sticky bar was not measured again in a browser. |

Screenshots (M-4), commit `4597df6fcddd337fe2e61df506c217a902df365a` of `mariusznazar/screenshots`, branch `loop2/edycja-reguly`:
- ![the pick of an action at 360 px, with step 2 under it](https://github.com/mariusznazar/screenshots/blob/4597df6fcddd337fe2e61df506c217a902df365a/loop2/edycja-reguly/fix-phone-pick-of-action.png?raw=true)
- ![the targets of „Wytwórz” at 360 px with price and time](https://github.com/mariusznazar/screenshots/blob/4597df6fcddd337fe2e61df506c217a902df365a/loop2/edycja-reguly/fix-phone-targets-of-craft.png?raw=true)

## Checks (command, exit code)

- `python -B .the-way/elements/common/foundation_check.py` — 0, "0 errors" (last run after the final commit)
- `python -B .the-way/instruction-files/check_instructions.py` — 0 error, 0 warn, 126 info
- `python -B -m pytest -q tests/quality/test_quality_invariants.py tests/quality/test_mutation_test_selection.py tests/invariants/test_browser_view_token_values.py tests/invariants/test_design_token_sources.py tests/invariants/test_design_token_contrast.py` — first run 19 passed, 1 failed (`test_eslint_source_rules`: unused import `offeredResources` in `rule-picks.ts`, my own, after `actionOfKind` went); fixed in `70acf78c`; after it `npx eslint src tests` printed nothing (clean) and `npx prettier --check` of the changed files passed. I did not rerun the whole pytest line after that fix, only eslint and prettier directly.
- `python -B -m pytest -q tests/agent_workflow` — 89 passed (the two copies of `loop2-play`)
- `npm run typecheck` — 0
- `node --test tests/sim/rule-pick-data.test.mjs tests/sim/condition-marks.test.mjs tests/view/rule-*.test.mjs tests/view/shared-controls.test.mjs tests/view/condition-*.test.mjs tests/view/program-panel*.test.mjs tests/view/hint*.test.mjs tests/view/descriptions*.test.mjs` — 624 pass, 0 fail
- `node --test tests/view/run-screen*.test.mjs tests/view/menu-bar*.test.mjs tests/view/chronicle*.test.mjs tests/view/gear-*.test.mjs tests/view/item-at-least-editor.test.mjs tests/view/program-editor.test.mjs tests/view/programs-screen*.test.mjs` — 271 pass, **1 fail**: `tests/view/menu-bar-look.test.mjs`, „in the phone layout the bar puts the name and „Konto” on its first line and the items under them…" expects `display: grid` in the phone layout and gets `flex`. See Defects.
- Invariant tests seen failing before the fix: I-3 and I-6 were seen failing by the review (its evidence), not by me before I fixed them; I ran the invariant tests passing after the fix. I-1 was seen failing in the foundation check by the review and passing by me.
- Not run, by the handoff: the full gate `npm test` with no file; the mutation tool; `tests/quality/test_function_and_file_size.py`.

## Own-work check

The requirement most likely not met: To do 8 / the plan's I-4 (pick on `panel` also under a row in a bracket) and the task's rule 17 (no stepping back). Checks and results are in the rows I-4 and M-6 above. The check of M-6 also looked for the fault that stepping back had been put in against: at the fifth list the page widens to 374 px (see Defects); I compared with `e18a6c16`'s stylesheet put over `dist/public/program-panel.css` for the one run and the same page width appeared, so it is not an effect of the M-6 change.

## The walk

The handoff asked the walk for I-4, M-6 and M-4 only. Where: Chromium of Playwright CLI 0.1.22, `npm run local` start on this computer, address `https://127.0.0.1:63619`, computer 1400 px and phone 360×740 with touch (`.playwright/cli.phone.config.json`), an account `agent@example.test`, a state built with `tests/sim/understanding-fixture.mjs` and sent by the save request (`reports/fix-probes/state.mjs`, `state2.mjs` for five lists). Cases: I-4 computer (checked, three backgrounds equal to `panel`); I-4 phone (by the same base rule; I did not read the computed value at 360 px); M-6 at depth 2 (checked, above); M-6 at depth 5 (see Defects); M-4 (retaken). Not checked: the drag (M-3), the kitchen-sink page (M-5), the sticky bar under the tab bar (M-7), the menu bar widths (I-5).

## Defects left uncorrected

1. `tests/view/menu-bar-look.test.mjs:60-` fails at this head: it expects the phone layout of the menu bar to be the grid `"name account" "items items"` always, and slice 32 (`dd66ccdc`) made the bar a `flex` line unless it carries `menu-bar-stacked`. The test file was last changed before the base (`6329272e` is an ancestor of `d2bed2fb`), and my diff touches no rule of the menu bar, so it is not my doing; I did not run the base to show it. It will fail the full gate. The case needs to measure the two forms (one line where it fits, stacked where it does not).
2. At a fifth list (`poziom 5`) in the phone layout the page widens: `scrollWidth` 374 against `clientWidth` 360, with the condition of `state2.mjs` (a list in a list in a list in a list in a list). The overflowing box is `.condition-body` of the deep item (scrollWidth 183 over clientWidth 178 at left 142), whatever row is open. Same result with the stylesheet of `e18a6c16`, so it is not from the M-6 change. The comment in `program-panel.css` says the fourth list fits and the indent stops growing from the fifth; the fifth does not fit at 360 px in my probe. D-396 forbids a sideways scroll. A guess, not verified: the top line of the deep list ("poziom 5" with its switch and „W nawias”) is wider than the room.
3. `src/browser/sim/run.ts` holds `export { meetsSolving, solvingRequirements } from "./solving.js";` (the finding outside the task; not touched).
4. `tests/view/condition-window.test.mjs:330` still asserts that no `.combiner-pill` stands in the field; the variant no longer exists, so the assertion cannot fail. Not changed (not a finding of the file).
5. `tests/view/rule-pick-view.test.mjs` header says "They stand against no code yet: Slice 12 draws what they read" — stale; not changed.

## Unread material

- `guidelines/styleguide-browser-view.md`: I did not read it whole (1746 lines). I read the rules "Every value with its source", "The kitchen-sink page", "A stylesheet of its own for each screen…", the menu-bar rule and "Program editor and the editing of a rule".
- `guidelines/coding-browser-module.md` (465 lines): I read only lines 355–368 (the variants of the button); `guidelines/coding-simulation-module.md` and `guidelines/coding-content-data.md`: not read.
- `.runs/task-cycles/edycja-reguly/task-frozen.md`: read To do 1–7 in part, Acceptance criteria and Need, and the lines that name rule 17, D-396 and 360 px by search; not whole (115 KB). `plan.md`: not read.
- Foundation entries read whole: D-300, D-491, D-299, D-43, D-304 (partly seen in the same range). D-396 and D-418/D-419 were not read as entries; the skill `loop2-play` that cites them was read whole except lines 200–330.
- `.the-way/task-cycle/change/ui_check.md`, `walkthrough.md`, `fix.md`: read whole.

## Searches not found or unclear

- The handoff names the invariant tests "by `rg -l`": I found them by the names in the findings (`test_quality_invariants.py`, `test_mutation_test_selection.py`); no search failed.
- The handoff says to fix M-3 with `calc(var(--drag-left) * 1px)`; the invariant `browser-view-token-values` forbids `1px` in `left` and `top`, so I used `vw` and `vh` (row M-3). The orchestrator's autonomous choice was wrong for the invariant as it reads today.
- Unclear: whether `--tab-bar-height` should live in `tokens.css` (it is a computed value of other tokens, so I declared it in `styles.css` where the tab's height is set, and the invariant `design-token-sources` passes); a reviewer may prefer the token file.

## Choices (way rejected, cost if wrong)

- M-3: `vw`/`vh` numbers. Rejected: `* 1px` (the invariant flags it); a new token `--pointer-unit: 1px` (needs a source from the human; I tried it and took it back); changing D-43 (the handoff forbids). Cost if wrong: a copy that lands off by the difference between `innerWidth` and the width `vw` measures where a classic scrollbar stands (none expected, both include it).
- M-1: removed the token `--pill-padding-block` with the pill (only the pill read it). If another change wants it back, the value and its source are in git history.
- M-6: followed the task's wording (the orchestrator's choice). Cost: narrower cells in brackets, to be named in the request.

## Other places that state what changed

- `combiner-pill`: searched the repository (`git ls-files … | xargs -0 rg`): `src/browser/styles.css`, `react-button.tsx`, `control-samples.tsx`, `tests/view/shared-controls.test.mjs`, `guidelines/coding-browser-module.md:362` changed; `tests/view/condition-window.test.mjs:330` names it in an assertion that it is absent (left, Defects 4).
- `actionOfKind`, `PickSection`: no other place.
- „Opisy”, "window of a rule", „+ dodaj grupę”, the arrows: searched with `\s+` between words in the files git lists, outside `.the-way`; the places left are named in row M-2.
- The phone layout of the open part of a condition (M-6): `guidelines/styleguide-browser-view.md` (the bullet of the editing) changed; no other place states it (searched "kolumnę słów", "cofania", "column of the words").
- `loop2-play` skill: both copies changed together, equal byte for byte.

## Working copies

- `.runs/fix/` (state scripts, probes, logs, six screenshots) stood in the worktree and was removed; the probes `state.mjs`, `state2.mjs`, `phone.js`, `phone2.js`, `bg.js`, `exp.js` are kept in `reports/fix-probes/`.
- `.runs/screenshots/` (clone of the screenshots repository) was removed after the push; `.playwright-cli/` removed; the start of the game was stopped with `npm run local:stop` and the browser closed. `.runs/local-start/` is the product's own file and stays.
- `dist/` was rebuilt several times; for one run `dist/public/program-panel.css` held the old stylesheet and was put back from a copy before the next run (the later `npm run build` rewrote it anyway).

## Addendum: menu-bar-look

Commit `47b3b85b`. `tests/view/menu-bar-look.test.mjs` had one case that expected the phone menu bar to be a grid always; slice 32 (`dd66ccdc`) made it a `flex` line that wraps only with the class `menu-bar-stacked`. The case is rewritten and renamed ("the bar keeps one line wherever its parts fit, and the stacked form puts „Konto” on the line of the name with the items under them"). It reads the stylesheet rules: computer layout and unstacked phone layout, `display: flex`, no wrap, no order, `margin-left: auto` on „Konto”; with `menu-bar-stacked` added, the phone layout gives `flex-wrap: wrap`, „Konto” `order: 1`, the items `order: 2` and `flex-basis: 100%`, and the computer layout gets none of it. Whether the parts fit is measured by `menu-bar.tsx` in a real layout, which jsdom lacks, so that stays the walk's (said in the case's comment). The `decision: D-280` line already quoted the entry's current first sentence and was kept.

Checks: `node --test tests/view/menu-bar-look.test.mjs` 1 pass (exit 0); `python -B .the-way/elements/common/foundation_check.py` 0 errors; eslint and prettier clean on the file. Run one file at a time, every other file from `rg -l 'menu-bar' tests`, all pass with 0 fail: `account-screen` 135, `email-status` 3, `menu-hints` 5, `menu-bar` 32, `uncaught-failure` 19, `owner-panel` 4. No other failure. Defect 1 above is closed by this commit.
