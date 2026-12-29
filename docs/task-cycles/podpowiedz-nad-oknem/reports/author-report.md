# Author report: podpowiedz-nad-oknem

**Status:** done; one finding about `waited-things.ts` below, left unchanged by the orchestrator's answer.

## `cooksAt` (Q1, answered by the orchestrator from the acceptance criterion)

The criterion "Test `cooksAt` pada, gdy funkcja zawsze zwraca prawdę" is met for the exported function `cooksAt` (`camp-pick.ts`).

- **Existing tests already failed under that probe**, though none calls `cooksAt` by name: they go through `campPick`. In `tests/sim/camp-cooking-pick.test.mjs`: "a character that cannot cook passes the cooking over and the next rule starts", "a cook without the big pot passes „Ugotuj w garnku” over and the next rule starts", "a reset that takes the branches leaves the rule „Ugotuj w garnku” in its camp program, passed over".
- **Added** in the same file a test that states the refusal directly: "`cooksAt` refuses a character that is no cook, and the pot to a cook without the big pot" (with the two allowed cases).
- **Probe:** `return true;` as the first statement of `cooksAt` in the built `dist/browser/sim/camp-pick.js`, then `node --test --test-concurrency=2` over camp-cooking-pick, camp-cooking, cooking-start, cooking-tree, cooking-run, camp-pick, waited-things: 104 tests, 104 pass clean, 4 fail mutated (the new one and the three named); rebuilt afterwards.

### Finding: the use of `cooksAt` in `waited-things.ts` refuses nothing today, and its comment is untrue

`src/browser/sim/waited-things.ts` is unchanged, by the orchestrator's answer. `atCamp` reads the program from `campProgramFor` (`camp-pick.ts`), which already cuts to the character's repertoire: `ruleInRepertoire(own, rule)` asks that a skill of the archetype grows the cooking and that the branch of the big pot is bought, the two things `cooksAt` asks. So `!cooksDish(action) || cooksAt(character, action)` (line 55) is true for every rule that reaches it, and the comment at line 54 ("The cut to the repertoire keeps a cooking the character still passes over (D-126)") is not true of the code.

Evidence: with that call replaced by `true`, the build passes and `tests/sim/waited-things.test.mjs` gives 13/13. The probe `reports/author-probe.mjs` (copy to `.runs/author/probe.mjs`, `node scripts/build.mjs`, `node .runs/author/probe.mjs`) tried every archetype, with and without the big pot, both cooking actions and every dish: `{ dishes: 2, tried: 24, kept: 6, refused: 0 }`. So the task's sentence about "`cooksAt` w `waited-things.ts`" can be held by no test at that call site; a follow-up may remove the condition, its comment and the two imports.

## Commits and files

- `33b3cd5fd` fix: keep what the player opened when a hint of the tutorial is pressed
- `d2b720ebe` docs: say what a missing resource row and a move really are
- `7bcf18166` docs: keep only the code requirement of D-1130 in the styleguide (the first wording repeated the decision's binding sentence, against the rule What a general rule holds)
- `4b11f1d86` test: hold the refusal of `cooksAt` by a test of its own

| File | + | - |
|---|---|---|
| `src/browser/view/controls/tutorial-reach.ts` | 17 | 1 |
| `src/browser/view/over-screen.tsx` | 4 | 1 |
| `src/browser/view/controls/react-more-menu.tsx` | 3 | 1 |
| `src/browser/view/menu-bar.tsx` | 4 | 1 |
| `tests/sim/camp-cooking-pick.test.mjs` | 17 | 1 |
| `tests/view/map-window.test.mjs` | 40 | 0 |
| `tests/view/menu-bar.test.mjs` | 18 | 0 |
| `tests/view/tutorial-step-reach.test.mjs` | 75 | 0 |
| `foundations/decisions.md` | 13 | 0 |
| `guidelines/styleguide-browser-view.md` | 3 | 1 |
| `guidelines/coding-simulation-module.md` | 4 | 2 |
| `guidelines/coding-saved-game.md` | 1 | 1 |
| `src/browser/sim/data/actions.ts` (comment only) | 2 | 1 |

The fix: one predicate `onHint(event)` in `tutorial-reach.ts`, asked by the three click-outside listeners of the view (the block over the screen, the menu „⋯”, the menu „Konto”). There are no other document click listeners in `src/browser/view`.

## For the request's description: windows and menus checked

All behaved the same before the change (each closed at a press on a hint), since each closes at a click outside it; all are fixed in the common place.

| Window or menu | How checked |
|---|---|
| Window of the large map (D-1100) | test on jsdom and walk in a browser |
| Menu „Konto” | test on jsdom and walk in a browser |
| Menu „⋯” of the header of a map run (phone layout), and the same control as „Działania warunku” in the program editor | test on jsdom of the control; walk in a browser for the header's |
| Details of an item of the chest (window and phone sheet) | same block (`OverScreen`): read from code, test of the block |
| Details of an item on Wiedza | same block: read from code, test of the block |
| Window „Autorzy grafiki” | same block: read from code, test of the block |
| Explanation of the plaque of the resurrections | same block: read from code, test of the block |

Not of this kind (no closing at a click outside): the end-of-run window, the windows of the tutorial themselves, the other views.

Escape is unchanged: with a block open it closes the block first and the hint at the next (D-529).

## Foundation entry

**D-1130** (the cycle's), section Tutorial: "A press on a step or a window of the tutorial, on its buttons or on any other place of it, is no click outside anything the player opened: a block over the screen, the menu „⋯” and the menu „Konto” stay as they stood, though each closes at a click outside it elsewhere."

- In English: pressing a tutorial hint does not close what the player has open.
- In the task's language: naciśnięcie podpowiedzi samouczka nie zamyka tego, co gracz otworzył.
- Relations: derives from D-482; narrows D-27, D-217, D-285, D-501, D-503, D-1100 (their entries unchanged). Verification `none`: tests hold the sentence. *Rejected* `unknown`.

## Checks

| Command | Exit | Note |
|---|---|---|
| `node scripts/build.mjs` (queue) | 0 | each build |
| new tests before the fix: `node --test --test-concurrency=2` tutorial-step-reach, map-window, menu-bar | 1 | 4 of 67 failed, the new ones |
| after the fix, same plus over-screen, shared-controls | 1 | 2 of 287 failed: my first form of the test opened the menu and the block at once, and opening the menu closes the block; split into separate cases |
| `node --test tests/view/tutorial-step-reach.test.mjs` after the split | 1 | 2 of 23: the button lookup of the window case searched the step's frame |
| same, lookup corrected | 0 | 23/23 |
| mutation: `HINT_FRAMES = ".none"`, three test files | 1 | 6 of 69 failed (all cases of the rule); code restored |
| 12 named test files: tutorial-step-reach, tutorial-step, tutorial-window, map-window, menu-bar, over-screen, shared-controls, item-details, knowledge-kind-tab, headquarters-screen, character-screen, sim/waited-things | 0 | 497/497 |
| `scripts/test.py` with each of test_quality_invariants, test_function_and_file_size, test_guideline_tables, test_styleguide_length, invariants/test_new_mechanic_entries (queue) | 0 | |
| `foundation_check.py` | 0 | 0 errors |
| `check_instructions.py` | 0 | 0 error, 0 warn |
| `cooksAt` probe, seven named sim files (queue) | 0 clean, 1 mutated | 104/104 clean; 4 fail mutated |
| after the fourth commit: test_quality_invariants, test_function_and_file_size (queue), `foundation_check.py` | 0 | 8 and 2 tests OK; 0 errors |

Not run: the full gate and whole test directories (the human's limits; CI on the request runs them). No command ran over 15 minutes.

## Own-work check

The requirement most likely unmet: in a real browser, where the hint lies over the window and takes real pointer and focus events, „Rozumiem” leaves the window. Checked by the walk below; it held.

## Walk

System: the local game of this worktree (`scripts/local-start.mjs` through `tests/browser/local-game.mjs`), headless Chromium of the pinned playwright-core, computer layout 1280 × 720 and phone 360 × 740. Script: `reports/author-walk.mjs` (copy to `.runs/author/walk.mjs`, `node --test --test-concurrency=1 .runs/author/walk.mjs`; one start takes five accounts at most, so the „⋯” cases run with `--test-name-pattern="menu more"`). State: a paused first map run, temperature 34.5, only the hint of the chill not yet shown.

| Case | Verdict |
|---|---|
| Window of the large map, „Rozumiem” of the hint: hint goes, window stays; a click beside it still closes it | pass |
| Window of the large map, press on the hint's title | pass |
| Menu „Konto”, „Rozumiem” and the title | pass |
| Menu „⋯” (phone), „Rozumiem” and the title | pass |

The window was opened while the hint already stood; a hint appearing over an open window is the jsdom test's order. First tries with a fresh game waiting for a discovery, and with a temperature of 35.2 (not below the chill line of 35.0), showed no hint: faults of the walk's state, not of the product.

Unchecked in the browser: item details, credits window and plaque explanation under a hint (no later-moment hint is easily made to stand on those screens); the phone sheet; a window of the tutorial (jsdom only); Enter on „Rozumiem” by keyboard.

No screenshot check of `ui_check.md`: no look changed.

## Other places that state what changed

Searched, over tracked files without `.the-way`: "click outside", "klikni… poza", "naciśni… poza", "podaje minut", "nie zawęża", "has no row here takes", "keeps a cooking".

- Changed: the module comments of `over-screen.tsx` and `react-more-menu.tsx`, the effect comment of `menu-bar.tsx`, the rule "A block over the screen closes where the click lands" of the styleguide, and the comment of `resourceTargets` in `data/actions.ts`, which said the same untruth as the guideline sentence.
- Left as true with D-1130, since a press on a hint is by it no click outside: `chest-grid.tsx:9`, `credits-section.tsx:81`, `styles.css:1777`, `kitchen-sink/run-control-samples.tsx:166`, `coding-browser-module.md:370`, styleguide lines on the menu „⋯” and „Konto”, decisions D-27, D-217, D-285, D-501, D-503, D-1100.
- Named only, by the finding above: `src/browser/sim/waited-things.ts:54`, the comment on the cut to the repertoire.
- No code was taken over; no repeat added.

## Findings outside the task's scope

- Read from code, not verified: in the phone layout a sheet closes when the page scrolls (D-503), and a step that comes to stand may scroll the page to its element, so a hint appearing (not a press on it) may close an open sheet.

## Choices

- A press anywhere on a step or window counts, its text too, not its buttons alone. Rejected: buttons only — a press on the text would still close the window. Cost if wrong: one line.
- The rule is one predicate by the hint's two classes in `tutorial-reach.ts`. Rejected: the hint stopping the click (would take it from other listeners, and the capture listener of the block runs before the hint); a marker attribute (a second thing to keep on both frames).

## Reads, working copies

- Reach beyond the dispatch: D-285, D-501 (by search), D-27, D-217 (grep and the search of click-outside sentences), the decisions template and way of working for D-1130; the walkthrough, `loop2-play` skill and browser test helpers for the walk.
- **Unread material:** none of the guidelines: `coding.md`, `testing.md`, `coding-simulation-module.md`, `coding-saved-game.md`, `coding-browser-module.md` and `styleguide-browser-view.md` are read whole (the last five in full only after the first two commits; the one thing this turned up is the third commit). `loop2-play` and `walkthrough.md` in part.
- After the third commit: test_styleguide_length and test_guideline_tables (queue) exit 0, `foundation_check.py` 0 errors; the other checks were not run again, since only that sentence changed.
- Working copies: `.runs/author/` (walk, probe, screenshot, logs) and `.runs/author-*` logs and edit scripts, all removed; the walk and probe are kept in `reports/`. Product files the tools made (`node_modules`, `dist`, `.runs/quality-venv`, `.runs/local-start`) stay.
- **Searches not found or unclear:** none.

## Fix of the review's finding

- **Finding 1** (`react-more-menu.tsx`, module comment line of about 160 characters): fixed, the paragraph wrapped again, commit `a61a851f5` alone (4 lines added, 3 removed, comment only). Contested: none.
- Prettier `--check` and ESLint `--max-warnings=0` (as `prettier.config.mjs` and `eslint.config.mjs` give) on the changed `.ts`, `.tsx` and `.mjs` files: exit 0 and 0.
- **Defects left uncorrected:** none beside the finding about `waited-things.ts` above and the two under "Return step".

## Return step

Compared with the code: D-1130, the one entry the change writes. The task names no entry; the styleguide rule that cites D-1130 and the entries it narrows were compared too.

- D-1130 matches the code: every listener of `src/browser` that closes something at a press beside it (`over-screen.tsx`, `controls/react-more-menu.tsx`, `menu-bar.tsx`) asks `onHint` first. Searched: `addEventListener` of click, pointer, mouse, touch and focus events, `onBlur`, `onHint`, `HINT_FRAMES`, `D-1130`, `tutorial-step`, `tutorial-window`.
- Part map: every touched file stays in its part (`browser-view`, `simulation` for the comment of `data/actions.ts` and its test); no new file, no new dependency between parts, no sentence of a part altered.
- No settlement written: no environment fact (no outside source), no glossary term, no invariant (neither the task nor a decision sets one), no row of *Settlements to record* or projected entry. The choice that binds after the merge is D-1130, written before.
- Corrected: the header of `tests/view/tutorial-step-reach.test.mjs` did not say that the file now holds cases of D-1130; commit `3adc5546b`.
- Named only, read from code, not verified: (1) on a map run, a tap with a finger anywhere but on a drawing of the terrain, a hint included, takes off the mark of a tapped tile (`run-screen.tsx`, the `pointerup` listener, D-19). A mark is a selection and not one of the things D-1130 names (a block, the menu „⋯”, the menu „Konto”), so it is left. (2) The phone sheet closing on page scroll, under "Findings outside the task's scope".

**Parts and their checks:** D-1130, the one binding sentence:

| Part | Holds it |
|---|---|
| a press on a button of a step or a window leaves a block over the screen open | `tutorial-step-reach.test.mjs`, "a press on the button or the title of a step / window of the tutorial leaves a block over the screen open"; for the large map, `map-window.test.mjs`, "„Rozumiem” of a hint that stands over the window…" |
| the same for the menu „⋯” | the two cases of that loop for „⋯” |
| the same for the menu „Konto” | `menu-bar.test.mjs`, "a press on a step or a window of the tutorial leaves the menu „Konto” open" (frames by their classes, made up) |
| a press on any other place of a step or window | the title in the four cases of the loop; no test presses the frame or the text |
| each still closes at a click outside it elsewhere | `over-screen.test.mjs`, "a click outside closes the block and acts where it landed…"; `shared-controls.test.mjs`, "a click outside the menu closes it…"; `menu-bar.test.mjs`, "a click outside the menu closes it…" |

Checks after the return step: build exit 0; `node --test --test-concurrency=2` over tutorial-step-reach, over-screen, menu-bar, shared-controls, map-window, 289 of 289, exit 0 (run directly, not through the queue); Prettier and ESLint on the edited test file exit 0; `foundation_check.py` 0 errors; `check_instructions.py` 0 errors, 0 warnings. Full gate not run.
