FAIL 48fc57e416944fb5ad0f39d10dc47036786dc01c

# Review of the whole change — task samouczek

Range `3c0112826ab5734129b19169a4d23add34ecc40e..48fc57e416944fb5ad0f39d10dc47036786dc01c`, 35 commits, 68 files; `git rev-parse HEAD` in the worktree is the head given. Frozen task sha256 `2b75d118c2db6a9c…` checked.

Counts: blocking 1 (Important 1, Critical 0); Minor 5, all within the task; out of scope 3 (the lines of *Declined to judge*).

## Findings

### Important

**I-1. The shared control of the hint imports a module of a screen that uses it, against D-395.**

- Place: `src/browser/view/controls/react-hint.tsx:18` — `import { liesUnder } from "../rule-window.js";` — while `src/browser/view/rule-window.tsx:25` imports `focusClearOfHints` and `ReactHints` from `./controls/react-hint.js` and draws the control in the window of a rule (`useWindowHint`, `rule-window.tsx:226-265`).
- What is wrong: D-395 binds „A shared control in `src/browser/view/controls/` imports no module of a screen that uses it”. `rule-window.tsx` is the module of the window of a rule of the program panel, a screen part, and since commit `9e390e87` it uses the control; the control has imported it since `24db0b79`. The two modules now import each other.
- Why it matters: the decision's reason is that a control that leans on its users cannot be read or changed without reading the screens it serves; here a change of `liesUnder` in the window's file changes what the shared control takes out of reach on every screen (Mapy, the screen of a map run, the program column). The mutual import works today only because neither module uses the other at load time, as the executor of slice 12 noted; a top-level use added later in either file breaks the load order.
- Evidence: the two import lines above; `executor-12-report-3.md`, *Problems observed*, second item. The fix is small: `liesUnder` moved into the control (or a neutral module of `controls/`), and `rule-window.tsx` importing it from there.
- Slice: spans slices 6 (`24db0b79`, the import, which the plan's *Goal* of slice 6 mandated: „with the `liesUnder` that file exports, `rule-window.tsx` itself unchanged”) and 12 (`9e390e87`, which made `rule-window.tsx` a user of the control). The plan mandated the first half; it is a defect all the same.
- Contradiction: yes — D-395

### Minor (all within the task)

**M-1. No test holds the order 4, 7, 8, 5 of the stack of the column of the program.** `tests/view/hints-program-panel.test.mjs:206` — `const idsOn = (root) => framesOn(root).map(idOf).sort();` — sorts the frames before the case at `:339` („hints 4, 7, 8 and 5 stand in one stack …”) compares them, so the order `COLUMN_ORDER` gives (`src/browser/view/program-panel.tsx:226-231`) is never read. The plan's slice 11 asked for the four hints „in that order”, and the styleguide's rule „Hints of the tutorial” binds „w kolejności 4, 7, 8, 5” (`guidelines/styleguide-browser-view.md:1604-1607`). Probe: `COLUMN_ORDER` with „discovery” and „ruleOrder” swapped, rebuilt, `node scripts/test-node-file.mjs tests/view/hints-program-panel.test.mjs` — exit 0, 28 of 28 pass (`reports/review-whole-probe-order.patch`, `reports/review-whole-probe-order.log`). An order broken later would reach the player with no test failing. Slice 11 (`ffd174d8`).

**M-2. No test reaches the wiring that brings the hints back in the game.** `src/browser/view/app.ts:408-411` (`onRestoreHints` → `shown.view.restoreHints()`) and `src/browser/view/game-view.ts:322-327` (`restoreHints` through `store.act`, a moment of saving). `tests/view/menu-hints.test.mjs` holds that the bar calls `onRestoreHints` once; no test calls the game view's `restoreHints` or the page's callback (search of `restoreHints` in `tests/view/*.mjs`: only the simulation's function in the tracker and moment tests). `onRestoreHints: () => {}` in `app.ts`, or a `restoreHints` that does nothing, passes every test; only the walks of slices 15 and 19 saw it work. D-280's *Verification* gives the click a pair of examples, so this is coverage, not a part left with neither. The executor of slice 15 named it (*Own-work check*), and Q-29 left it here. Slice 15 (`e3dd5099`).

**M-3. Hint 7's second place is held at the pick of „Zapal — ognisko” alone.** The cases of `tests/view/hints-program-panel.test.mjs` (`:563`, `:595`, `:619`, `:696`, `:726`, `:759`) pick only lighting; no case picks „Wytwórz — ognisko” or „Zasil” with a target, which To do 4 names („wytwarzania, zapalania albo zasilania ogniska — jakkolwiek nazywa się jej cel”). `tests/sim/hints.test.mjs:95` holds the three action ids in the data and `useWindowHint` (`rule-window.tsx:247-257`) reads them from there by one path, so the risk is small; a case of feeding with a target would hold the words „jakkolwiek nazywa się jej cel”. Q-20 named it. Slice 11 (`ffd174d8`).

**M-4. The *Verification* of the entries the change writes puts in the part no test holds what tests now hold, and D-482 has no clause `tests:`.** `foundations/decisions.md:13998` (D-482: „an agent compares a change with the decision” only, while `tests/sim/hints.test.mjs`, `tests/view/hint-tracker.test.mjs`, `hint-moments.test.mjs`, `hints-*.test.mjs` and `saved-game.test.mjs` quote it by `decision:` lines and hold its sentences — the Minor of `review-2-report.md`, graded here the same); `:8549` (D-313, the reason at the disabled button, held by `tests/view/add-rule-reason.test.mjs`); `:4599` and `:4755` (D-280 and D-285, „Pokaż podpowiedzi od nowa”, held by `tests/view/menu-hints.test.mjs` and `menu-bar.test.mjs`); `:11864` (D-337, the health cell as a button, held by `body-row-cells.test.mjs` and `shared-controls.test.mjs`); `:12188` (D-450, the explanation of health, held by `body-row.test.mjs` and `body-row-explanation.test.mjs`). The content of each entry agrees with the code; only the split between tests and the agent's comparison is stale, so a later reviewer may skip a part a test already holds or think one unheld (WAY-364). Q-33 leaves these to the return step. From the plan's *Foundation entries* (`f698edb4`, `8cec8673`) with the tests of slices 2–19.

**M-5. The styleguide names the places of hints 1, 2 and 4 by their first moment.** `guidelines/styleguide-browser-view.md:1598` „1, przed pierwszym „Wejdź””, `:1600` „2, w pierwszym przejściu”, `:1604` „4 (pierwsze odkrycie)”. After „Pokaż podpowiedzi od nowa” these hints stand at their next moments, read without „pierwszy” (To do 4; D-482, third paragraph), and the code does so; a reader of the rule alone may take the place as one of the first moment only. The labels say which hint is meant, so the risk is small; „przed „Wejdź”” / „w przejściu” / „przy odkryciu” would say it whole. Slice 1 (`5e10126b`).

### Minor and out-of-scope findings of the slice reviews

- `review-2-report.md`, its Minor (D-482 *Verification* holds no clause `tests:`): graded as M-4 above, Minor, within the task.
- `review-2-report.md`, declined (no test then held every hint, row 6 of *Settlements to record*): resolved at the head — `tests/sim/hints.test.mjs` holds each hint's words, place and moment, hint 7's campfire and three actions and the two reasons; run, exit 0.

## The whole task

- Required outcomes: the eight hints at their places with their words from `src/browser/sim/data/hints.ts`; the reason at the disabled „Dodaj regułę z tym” in the band and the end-of-run window, from the data, in `text-secondary`, named by `aria-describedby`; the health cell a button opening the explanation with the losses from the data and the regain of the run's character with the map's suppression (`skillsOn`). Met.
- To do 1–10: met as read against the code, the tests run and the walks of slices 10, 12, 14–16 and 19, with I-1 and the Minors above. To do 1 bullets: the end of a map run ends every hint of the run (`hint-moments.ts` reads a run not ended; `runStopped` at „Restart” and „Zakończ”; `endRunWindowHints` for the window); hint 1 none with an empty team, on the first character's list, ended by `sent()` at „Wejdź”; hint 5 counted in all groups, a state, lasting to the run's end; hint 8 by `copyHasUnsavedChanges` and none without its program. To do 3: counted only after `onShown`, which a hidden screen, a stack outside the page and a frame the window covers whole never call; the store's `act` saves the mark (D-207). To do 4: the item, its sentence, the return at the next moment, hint 7 in the window from the pick until the window closes. To do 10: hint 2's words changed under Choice C4 (see *Declined to judge*).
- *Settlements to record* rows 1–11: row 1, 2, 7, 8, 9, 11 in D-482; row 3 in D-280; row 4 in D-313; row 5 in D-450; row 6 in the data with `tests/sim/hints.test.mjs`; row 10 in D-285. The projected entry is D-482 with *Relations* and *Verification* (M-4 on its form).
- Trust boundary: `hints` in `src/browser/sim/saved-game.ts:1839-1846` read by `fields` (exactly two own keys, `__proto__` counted), `uniqueOf` (a list with no hole or extra key, each an own key of `HINTS`, each once) and `flag`; `tests/sim/saved-game.test.mjs` refuses 19 crafted `hints` as `shape` (`toString`, `__proto__`, case, number, `null`, hole, extra key among them), version 17 as `version`, and its sweep reaches `game.hints.shown.0`. `previous-programs.ts` reads up to `SAVED_GAME_VERSION` and only programs; its test reads 1 to 18. No hole found.
- No reserved choice taken; no code found that exists for a test's input.
- Walks taken over (WAY-406): slice 10 walked what slices 6 and 8 left (frame over, not behind, nothing moved, reach, focus after „✕”, both layouts, kitchen-sink samples, hints 2 and 3 at 360 px apart), each with a case and verdict; slice 19 walked what slices 14, 15 and 16 left (empty team at 360 px, the item at 360 px, a hint at once after the click, hint 7 in the window at „Zapal — ognisko”, the end-of-run window with the reason, screenshots on `loop2/samouczek`), each with a case and verdict. None left without either.
- Structure: no function or file over the thresholds of D-425 on the base or the head (checks below). `react-hint.tsx` 374 lines, `rule-window.tsx` 266 → 395, `program-panel.tsx` 922 → 1043 counted with comments; the rule counts without, and passes.

## Declined to judge

- Hint 2's words differ from the table the human accepted „wszystkie linie bez poprawek” (Choice C4: „…, a zimno, głód i zmiana programu ją zerują. Mapa jest rozwiązana, gdy pełne są naraz wszystkie paski jej warunku w nagłówku.”) — out of scope as a finding: To do 10 and row 7 ask a hint untrue at the cycle's time to be corrected and the plan gives the maps where the old words are untrue; whether the human accepts the new words is the request's question, which the request must put to the human.
- The blow text 1 px over the health bar at 360 px and the scene wider than the world area at 360 px (executor-19-report, observed) — not compared with the base, a layout the change did not set.
- A frame drawn while the browser tab is hidden calling `onShown` from a layout effect — whether a hidden tab draws and takes results at all is a matter of D-207 and the clock, which the task does not settle.

## Checks

- `python -B .the-way/instruction-files/check_instructions.py`, in the reviewed worktree at the head: exit 0, 0 error, 0 warn, 120 info.
- `python -B .the-way/elements/common/foundation_check.py`, in the reviewed worktree: exit 0, 0 errors.
- `python -B .the-way/task-cycle/change_file_sizes.py 3c0112826ab5734129b19169a4d23add34ecc40e 48fc57e416944fb5ad0f39d10dc47036786dc01c`: exit 0, 68 files, +6357 lines.
- `python -B scripts/test.py tests/quality/test_function_and_file_size.py` in a worktree of the base and of the head: exit 0 each, 2 tests OK; the invariant is not marked violated, so the change pushed nothing over a threshold.
- In the worktree of the head, `npm run build` (exit 0), then `node scripts/test-node-file.mjs <file>`, exit 0 each, no failure: `tests/sim/hints.test.mjs`, `tests/sim/saved-game.test.mjs`, `tests/sim/previous-programs.test.mjs`, `tests/view/hint-moments.test.mjs`, `tests/view/hint-tracker.test.mjs`, `tests/view/hint-frame.test.mjs`, `tests/view/hints-run-screen.test.mjs`, `tests/view/hints-program-panel.test.mjs`, `tests/view/hints-maps-screen.test.mjs`, `tests/view/menu-hints.test.mjs`, `tests/view/menu-bar.test.mjs`, `tests/view/add-rule-reason.test.mjs`, `tests/view/body-row-explanation.test.mjs`, `tests/view/body-row.test.mjs`, `tests/view/body-row-cells.test.mjs`, `tests/view/shared-controls.test.mjs`, `tests/view/state-store.test.mjs`.
- Probe of M-1: `COLUMN_ORDER` swapped in the head's worktree, rebuilt, `tests/view/hints-program-panel.test.mjs` exit 0, 28 pass (files in `reports/`); the source restored before removal.
- Not run: the whole gate and `npm test` with no file (the handoff forbids it); no browser walk of my own (the walks of the slices were read and checked against the task); a changed invariant test: `tests/invariants/test_design_token_contrast.py` (docstring only, the frame of a hint named among the uses of `window-frame`), not run by me — run by the executor of slice 19, exit 0.

## Reaches beyond the dispatch

- `foundations/decisions.md`, D-60, D-395, D-421, D-267, each whole: from the run through the headings of the index — what health does (the explanation), what a shared control may import (I-1), where the look of the frame stands, the rules of Effects in the new Hooks.
- `src/browser/sim/saved-game.ts:150-284`: the readers `fields`, `list`, `uniqueOf`, `oneOf`, `flag` that the new `hints` reader rests on, for the trust boundary.
- `src/browser/sim/game.ts` `send`, `src/browser/sim/run.ts` and `src/browser/sim/body.ts` around `healthRegain` and `chilledBelow`, `src/browser/view/page-places.ts:36-85`, `src/browser/view/maps-screen.tsx:248-330`, `tests/view/hint-moments.test.mjs:118-150`, `tests/view/hints-program-panel.test.mjs:200-215, 339-388`: to check the sends that end hint 1, the regain and the chill, the menu's page kind, the first character's list, the campfire band of the tests and the order case.
- `.runs/task-cycles/samouczek/reports/executor-10-report.md`, `executor-19-report.md` whole; `executor-8`, `-12-report-3`, `-14`, `-15`, `-16` by their *Status*, *Own-work check* and *Problems* sections.

## Working copies

- `.runs/review-whole/base` and `.runs/review-whole/head`, worktrees of the base and the head, each with a junction `node_modules` to the reviewed worktree's: the junctions removed with `rmdir` first, then both worktrees removed with `git worktree remove --force` and `git worktree prune`; the reviewed worktree's `node_modules` checked present after.
- `.runs/review-whole/` (the decision index, the list of sections, build and probe logs): removed. Kept in `reports/`: `review-whole-probe-order.patch` and `review-whole-probe-order.log`, the probe of M-1.

## Unread material

Decisions of the index of my selection read whole: 5 (D-60, D-395, D-421, D-267, D-482). The index (`--section` Tutorial, Saving the game state, Look of the browser view, Screen of a map run; `--part browser-view`, `--part simulation`; `--decision` for those *Decisions in play* names and those the tests quote) listed 84 in full and 310 by heading; I read the headings of the 310 and four of the 84 in full (D-04, D-18, D-213, D-425 from its head), not the rest of the 84. Of the decisions the change changes — D-04, D-207, D-40, D-42, D-44, D-280, D-285, D-313, D-337, D-450 — I read the changed passages in the diff with their surrounding paragraphs, not each entry whole. Unread decisions that bear on the change: D-288, D-311, D-396, D-122, D-123, D-171, D-173, D-370, D-407, read only by the sentences the task quotes.

Guideline files not read whole: `guidelines/styleguide-browser-view.md` (its diff alone, 222 lines, read; the file's 2416 lines not); `guidelines/testing.md` (its diff alone); `guidelines/coding-browser-module.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-content-data.md`, `guidelines/coding-saved-game.md` (their diffs alone); `guidelines/coding.md` read lines 1-310, not 311-416. The part map's entries of browser-view and simulation, the invariants of those parts beyond `design-token-contrast`, `content-identifiers` and `save-version` (as the task quotes them), and the glossary: not read. `.the-way/product-guidelines/template.md` and the styleguide template: not read, so the styleguide's new rule was not compared with them.

## Searches not found or unclear

- `restoreHints` in `tests/view/*.mjs` as a call of the game view's or the page's: not found (M-2).
- A case picking `craftCampfire` or `feedCampfire` in a window of a rule: not found (M-3).
- `decision_index.py` given the file path as its root printed „foundations/decisions.md is missing”; run with the repository as root it worked.
