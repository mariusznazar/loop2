FAIL 48fc57e416944fb5ad0f39d10dc47036786dc01c

# Review of the whole change, second report — task samouczek

Range `3c0112826ab5734129b19169a4d23add34ecc40e..48fc57e416944fb5ad0f39d10dc47036786dc01c`, head unchanged. This report replaces `review-whole-report.md` whole: it holds every finding that stands after the reading `review-whole-reading-handoff.md` asked for, the findings of the first report included.

Counts: blocking 2 (Important 2, Critical 0); Minor 8, all within the task; out of scope 3 (the lines of *Declined to judge*).

## Findings

### Important

**I-1. The shared control of the hint imports a module of a screen that uses it, against D-395.** (from the first report, unchanged)

- Place: `src/browser/view/controls/react-hint.tsx:18` — `import { liesUnder } from "../rule-window.js";` — while `src/browser/view/rule-window.tsx:25` imports `focusClearOfHints` and `ReactHints` from `./controls/react-hint.js` and draws the control in the window of a rule (`useWindowHint`).
- What is wrong: D-395 binds „A shared control in `src/browser/view/controls/` imports no module of a screen that uses it”. `rule-window.tsx` is a module of the window of a rule of the program panel, and since `9e390e87` it uses the control; the control has imported it since `24db0b79`. The two modules import each other.
- Why it matters: a change of `liesUnder` in the window's file changes what the shared control takes out of reach on every screen (Mapy, the screen of a map run, the program column), against the reason of D-395; and the mutual import works only while neither module uses the other at load time (`executor-12-report-3.md`, *Problems observed*).
- Evidence: the two import lines. The fix is small: `liesUnder` moved into the control or a neutral module of `controls/`, `rule-window.tsx` importing it from there.
- Slice: spans slices 6 (`24db0b79`; the plan's *Goal* of slice 6 mandated the import, „with the `liesUnder` that file exports”) and 12 (`9e390e87`, which made `rule-window.tsx` a user of the control). Mandated by the plan, a defect all the same.
- Contradiction: yes — D-395

**I-2. The tracker of the hints is a memory of the page that several screens share, and the screens read it by calling it while they draw, not through `useSyncExternalStore`, against D-407.** (new)

- Place: the tracker `src/browser/view/hint-tracker.ts` (no subscription of any kind), read during rendering at `src/browser/view/run-screen.tsx:219`, `src/browser/view/program-panel.tsx:836`, `src/browser/view/maps-screen.tsx:612` and `src/browser/view/rule-window.tsx:237`; and the module-level `HOLDERS` map at `src/browser/view/rule-window.tsx:180`, a second memory shared by the panels of Programy and of the screen of a map run, held in module scope and given to no factory.
- What is wrong: D-407 binds „memory several screens share is a memory of the page, given to the factories of the screens and read through `useSyncExternalStore`”. D-04, which this change extends, names the tracker's content „a memory of the page” (stood hints, begun moments), and four screens share it. The folding of rule groups, the one memory of this kind before, is read through `useSyncExternalStore` (`program-panel.tsx:702`). D-407's *Rejected* even weighs „the tutorial hints” as a consumer of such a shared memory.
- Why it matters: a screen redraws the hints only when something else makes it draw — a new game state, a reading, or a local `setState` (`setPicks` in `useWindowHint`, the redraw effect of `WhoHint`). Today every change of the tracker that changes what stands is followed by a change of the game state (a count goes through `act`), so I found no hint left wrong on screen; but the drawing rests on that coincidence, `standing()` also changes the tracker's memory while a screen draws (`follow()`), and any later change of the tracker that changes what stands without a new game state draws nothing until the next reading. That is the fragility D-407 was decided to exclude.
- Evidence: `grep -n "useSyncExternalStore\|subscribe"` over the five files finds none for the hints; the four call sites above.
- Slice: spans slices 8 (`0a0e347a`, the tracker in the store, with no subscription), 10 (`34f18dea`), 12 (`20883870`, `9e390e87`, which adds `HOLDERS`) and 14 (`79de8d87`); the plan's Choice C6 and slices 10, 12, 14 asked the screens to draw „from `standing` of the tracker” without naming how they read it.
- Contradiction: yes — D-407

### Minor (all within the task)

**M-1. No test holds the order 4, 7, 8, 5 of the stack of the column of the program.** `tests/view/hints-program-panel.test.mjs:206` — `const idsOn = (root) => framesOn(root).map(idOf).sort();` — sorts the frames before the case at `:339` compares them, so `COLUMN_ORDER` (`src/browser/view/program-panel.tsx:226-231`) is never read, though the plan's slice 11 asked for „that order” and the styleguide binds „w kolejności 4, 7, 8, 5” (`guidelines/styleguide-browser-view.md:1604-1607`). Probe: the order swapped, rebuilt, the file still passes 28 of 28 (`reports/review-whole-probe-order.patch`, `reports/review-whole-probe-order.log`). Slice 11 (`ffd174d8`).

**M-2. No test reaches the wiring that brings the hints back in the game.** `src/browser/view/app.ts:408-411` and `src/browser/view/game-view.ts:322-327`: `tests/view/menu-hints.test.mjs` holds only that the bar calls `onRestoreHints` once; `onRestoreHints: () => {}`, or a `restoreHints` doing nothing, passes every test (the executor of slice 15 says so in its own-work check). D-280's *Verification* gives the click a pair of examples, so this is coverage. Slice 15 (`e3dd5099`).

**M-3. Hint 7's second place is held at the pick of „Zapal — ognisko” alone.** The cases of `tests/view/hints-program-panel.test.mjs` (`:563`, `:595`, `:619`, `:696`, `:726`, `:759`) pick only lighting; none picks „Wytwórz — ognisko” or „Zasil” with a target, which To do 4 names („jakkolwiek nazywa się jej cel”). One path reads the three ids from the data, held by `tests/sim/hints.test.mjs:95`, so the risk is small. Slice 11 (`ffd174d8`).

**M-4. The *Verification* of the entries the change writes puts in the part no test holds what tests now hold, and D-482 has no clause `tests:`.** `foundations/decisions.md:13998` (D-482; the Minor of `review-2-report.md`, graded the same), `:8549` (D-313, held by `tests/view/add-rule-reason.test.mjs`), `:4599` and `:4755` (D-280, D-285, held by `tests/view/menu-hints.test.mjs`), `:11864` (D-337, held by `body-row-cells.test.mjs`, `shared-controls.test.mjs`), `:12188` (D-450, held by `body-row.test.mjs`, `body-row-explanation.test.mjs`), and D-04 (its complies example „a hint that stood remembered by the page until its moment ends, and standing again after the player leaves the screen of its place and returns”, held by `tests/view/hint-tracker.test.mjs`). The content of each entry agrees with the code; the split between tests and the agent's comparison is stale (WAY-364). Q-33 leaves these to the return step. From the plan's *Foundation entries* (`f698edb4`, `8cec8673`) with the tests of slices 2–19.

**M-5. The styleguide names the places of hints 1, 2 and 4 by their first moment.** `guidelines/styleguide-browser-view.md:1598` „1, przed pierwszym „Wejdź””, `:1600` „2, w pierwszym przejściu”, `:1604` „4 (pierwsze odkrycie)”, while after „Pokaż podpowiedzi od nowa” they stand at their next moments (To do 4; D-482, third paragraph), as the code does. Slice 1 (`5e10126b`).

**M-6. The new attribute of the shared button has no case in the test of the shared controls.** `src/browser/view/controls/react-button.tsx:128, 218` — `describedBy`, drawn as `aria-describedby` — is held only through the band and the window (`tests/view/add-rule-reason.test.mjs`), while the rule „Wspólna kontrolka w jednej postaci” of `guidelines/coding-browser-module.md:179-203` asks that a new state or attribute of a shared control get its case in `tests/view/shared-controls.test.mjs` in the same change (its *Good*: „Nowy atrybut przycisku zapisany raz … z przypadkiem w `tests/view/shared-controls.test.mjs`”). The `data` and `overlay` of slice 19 got one; `describedBy` did not. Slice 16 (`0ad21310`).

**M-7. An Effect that only forces a second drawing.** `src/browser/view/maps-screen.tsx:232-236` — `useEffect(() => { redraw((count) => count + 1); }, []);` in `WhoHint` — exists to make the stack be read again once the screen stands in the page. The rule „Efekty” of `guidelines/coding-browser-module.md:164-177` (D-267) gives an Effect to synchronizing with a system outside React, „nigdy do przekształcania danych na potrzeby rysowania”; `ReactHints` already re-reads the stack when its area or screen changes size (`useWatchedSizes`, `react-hint.tsx:253-284`), so this Effect is a second mechanism for the same thing, kept in one screen. Slice 14 (`79de8d87`).

**M-8. The frame of hint 2 lies over the picture of the scene, and its contrast there is unmeasured.** Hint 2 stands „tuż pod nagłówkiem ekranu przejścia, na górze świata” (`guidelines/styleguide-browser-view.md:1600`), the top of the world being the scene, while D-42 (`foundations/decisions.md`, `window-frame` of a hint „with a contrast ratio of at least 3:1 against the colours it touches”) and the styleguide's rule „Contrast of every pair” (`:202-205`, the frame of a hint held on „tych samych pięciu tłach”) treat the frame as touching the five backgrounds. Over a picture the colours it touches are those of the forest; no check or walk measured them (Q-8 left this to the review). The frame stands on `panel`, so the block stays set apart whatever the frame's ratio; the risk is a less visible edge, not an unreadable hint. Unverified by me: it needs a browser and the scene's pixels. From slice 1 (`5e10126b`, the place) and slice 10 (`34f18dea`, the drawing).

### Minor and out-of-scope findings of the slice reviews

- `review-2-report.md`, its Minor (D-482 *Verification* with no clause `tests:`): graded as part of M-4, Minor, within the task.
- `review-2-report.md`, declined (no test then held every hint, row 6 of *Settlements to record*): resolved at the head — `tests/sim/hints.test.mjs` holds each hint's words, place and moment, hint 7's campfire and actions and the two reasons; run, exit 0, and the mutation run below kills every mutant of `src/browser/sim/hints.ts`.

## The whole task

- Required outcomes, To do 1–10 and *Settlements to record* rows 1–11: met as read against the code, the decisions read whole, the tests run and the walks of slices 10, 12, 14–16 and 19, with I-1, I-2 and the Minors above. The decisions the change changes (D-04, D-207, D-40, D-42, D-44, D-280, D-285, D-313, D-337, D-450), read whole, agree with the code; D-482 holds rows 1, 2, 7, 8, 9 and 11.
- Trust boundary: `hints` in `src/browser/sim/saved-game.ts:1839-1846` read by `fields`, `uniqueOf` and `flag` (exact own keys, a list with no hole or extra key, own keys of `HINTS`, each once, a boolean); 19 crafted `hints` refused as `shape`, version 17 as `version`, the sweep reaching `game.hints.shown.0`; `previous-programs.ts` reads up to the current version and only programs. The mutation run of the testing guidelines kills all 5 mutants of the new reader. No hole found.
- No reserved choice taken; no code found that exists for a test's input.
- Walks taken over (WAY-406): slice 10 walked what slices 6 and 8 left, slice 19 what slices 14, 15 and 16 left, each with a case and its verdict; none left without either.
- Structure: no function or file over the thresholds of D-425 on the base or the head.
- Guidelines changed by the change, compared with `.the-way/product-guidelines/template.md` and `.the-way/product-guidelines/styleguide/template.md`: the new rule „Hints of the tutorial” and the changed rules keep the fields *Decision*, *Invariant*, *Good*, *Bad* and the required order; every rule naming D-280, D-285, D-313, D-337, D-450, D-40, D-44 was brought along (the menu „Konto”, the body row, the end-of-run window, Roles, States of shared controls, Contrast of every pair, The kitchen-sink page). No departure found beyond M-5.

## Declined to judge

- Hint 2's words differ from the table the human accepted „wszystkie linie bez poprawek” (Choice C4) — out of scope as a finding: To do 10 and row 7 ask an untrue hint to be corrected and the plan names the maps where the old words are untrue; the request must put the new words to the human.
- The blow text 1 px over the health bar at 360 px and the scene wider than the world area at 360 px (executor-19-report, observed) — not compared with the base, a layout the change did not set.
- A frame drawn while the browser tab is hidden calling `onShown` from a layout effect — whether a hidden tab draws and takes results is a matter of D-207 and the clock, which the task does not settle.

## Checks

- `python -B .the-way/instruction-files/check_instructions.py`, reviewed worktree at the head: exit 0, 0 error, 0 warn, 120 info.
- `python -B .the-way/elements/common/foundation_check.py`, reviewed worktree: exit 0, 0 errors.
- `python -B .the-way/task-cycle/change_file_sizes.py 3c0112826ab5734129b19169a4d23add34ecc40e 48fc57e416944fb5ad0f39d10dc47036786dc01c`: exit 0.
- `python -B scripts/test.py tests/quality/test_function_and_file_size.py` in worktrees of the base and the head: exit 0 each.
- `python -B scripts/test.py tests/invariants/test_content_identifiers.py`, reviewed worktree: exit 0, 5 tests OK (the hint id `campfire` in `program-panel.tsx:228` names a hint, and the campfire is no item, map, resource or archetype).
- In a worktree of the head, `npm run build` (exit 0) and `node scripts/test-node-file.mjs <file>`, exit 0 each, no failure: `tests/sim/hints.test.mjs`, `tests/sim/saved-game.test.mjs`, `tests/sim/previous-programs.test.mjs`, `tests/view/hint-moments.test.mjs`, `tests/view/hint-tracker.test.mjs`, `tests/view/hint-frame.test.mjs`, `tests/view/hints-run-screen.test.mjs`, `tests/view/hints-program-panel.test.mjs`, `tests/view/hints-maps-screen.test.mjs`, `tests/view/menu-hints.test.mjs`, `tests/view/menu-bar.test.mjs`, `tests/view/add-rule-reason.test.mjs`, `tests/view/body-row-explanation.test.mjs`, `tests/view/body-row.test.mjs`, `tests/view/body-row-cells.test.mjs`, `tests/view/shared-controls.test.mjs`, `tests/view/state-store.test.mjs`.
- Mutation testing of the changed simulation files, as „Mutation testing” of `guidelines/testing.md` asks of the reviewer: `node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/hints.ts,src/browser/sim/saved-game.ts:1839-1847,src/browser/sim/game.ts:450"` in a worktree of the head: exit 0, 15 mutants, 15 killed, none survived (`hints.ts` 10, `saved-game.ts` 5; the line of `newGame` gave no mutant). Summary kept in `reports/review-whole-2-stryker.txt`. `src/browser/sim/data/hints.ts` and `src/browser/sim/types.ts` hold data and a type and were not mutated.
- Probe of M-1 (first report): the order swapped, `tests/view/hints-program-panel.test.mjs` exit 0, 28 pass.
- Not run: the whole gate and `npm test` with no file (the handoff forbids it); no browser walk of my own, so M-8 is unverified; `tests/invariants/test_design_token_contrast.py` (docstring change only) run by the executor of slice 19, not by me.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-60, D-395, D-421, D-267 whole (first report); in this reading the 19 decisions the reading handoff named, whole.
- `foundations/invariants.md`: the 92 entries whose *Part* names browser-view, simulation or every, read whole; `foundations/part_map.md` entries browser-view and simulation; `foundations/glossary.md` whole.
- Source read to check the guidelines: `src/browser/view/maps-screen.tsx:225-330`, `src/browser/sim/saved-game.ts:150-284`, the `useSyncExternalStore` uses of `program-panel.tsx` and `run-screen-reading.ts`, the imports of the nine new test files.

## Working copies

- First report: `.runs/review-whole/base` and `.runs/review-whole/head` (worktrees, junction `node_modules` removed first) and `.runs/review-whole/` — removed.
- This reading: `.runs/review-whole-2/head`, a worktree of the head with a junction `node_modules` to the reviewed worktree's, used for the mutation run: the junction removed with `rmdir`, the worktree removed with `git worktree remove --force` and `git worktree prune`, and `.runs/review-whole-2/` (decision extracts, notes, logs) removed; the reviewed worktree's `node_modules` checked present and its status clean. Kept in `reports/`: `review-whole-probe-order.patch`, `review-whole-probe-order.log`, `review-whole-2-stryker.txt`.

## Unread material

Decisions of the index of my selection read whole: 24 (D-04, D-207, D-40, D-42, D-44, D-280, D-285, D-313, D-337, D-450, D-288, D-311, D-396, D-122, D-123, D-171, D-173, D-370, D-407, D-482, D-60, D-395, D-421, D-267). Of the index's 84 listed in full, the others were read by their binding sentences in the index; of the 310 listed by heading I ran through the questions and opened those above. Decisions that bear on the change and stayed unread: none known. Guideline files not read whole: none — `guidelines/styleguide-browser-view.md`, `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-content-data.md` and `guidelines/coding-saved-game.md` read whole, and `.the-way/product-guidelines/template.md` and `.the-way/product-guidelines/styleguide/template.md` read whole.

## Searches not found or unclear

- `restoreHints` in `tests/view/*.mjs` as a call of the game view's or the page's: not found (M-2).
- A case picking `craftCampfire` or `feedCampfire` in a window of a rule: not found (M-3).
- `describedBy` or `aria-describedby` of `ReactButton` in `tests/view/shared-controls.test.mjs`: not found (M-6; the hits there are of the text field).
- `useSyncExternalStore` or a subscription for the tracker of the hints: not found (I-2).
- `decision_index.py` given the file path as its root printed „foundations/decisions.md is missing”; run with the repository as root it worked.
