FAIL 37fbbc116d4344ad777a4404f3b55161c3959c7f

# Review of the fix of the whole-change findings — task cycle "samouczek"

Range `ac6e8fcd..37fbbc11` (HEAD confirmed `37fbbc116d4344ad777a4404f3b55161c3959c7f`; 7 commits: `a63c18e7`, `99872793`, `340d4642`, `f1b51623`, `83f484f6` (fix A), `9d7c8470` (fix B), `37fbbc11` (fix A addendum); 25 files, +458 −227). Method: `SKILL.md` and `fix.md`. The findings file `reports/review-whole-findings.md` bounds the review.

Result: the four blocking findings I1–I4 are fixed. The fix brings **one new Important finding (N1)**, which counts as one that remains, so the review is FAIL. Two new Minor findings, N2 and N3.

## Each finding of the findings file

### Blocking

- **I1 — fixed** (`9d7c8470`). `python -B .the-way/instruction-files/check_instructions.py` → exit 0, "0 error, 0 warn, 128 info" (was 5 warn). `:1524` now holds full paths. `:1529` holds `src/browser/view/tutorial-{picture,loop,bracket}.tsx`, which is a brace form and not a path; see N3.
- **I2 — fixed** (`9d7c8470`). `styleguide-browser-view.md:1641` now reads "Pasek telefonu leży nad ekranem i jego warstwami; krok go omija jako strefę wolną (D-329)." That is what the code does: the bar carries `data-tutorial-clear`, and `stepPlace` keeps off zones. `git grep "ramkami podpowiedzi\|ramce podpowiedzi"` finds nothing.
- **I3 — fixed** (`a63c18e7`). `measuredStandingScroll` (`react-tutorial-step.tsx`) returns 0 for a step of a later moment while any part of its element is in the window. Where the element is wholly out of the window, `standingScroll` gets `nearest: true`, which aims at the current scroll (`aim = 0`) rather than the middle, so the page scrolls as little as shows element and frame. The frame placement is unchanged for I3. The test „a step of a later moment scrolls the page only where its element stands wholly out of the window…” (`tests/view/tutorial-step.test.mjs`) covers in-window, partly in, and wholly under (scroll 180, not 540). It passes on the fix head. Fix A's walk measured `scrollY` 0 before and after the chill step at both sizes, with „▶ Wznów” in sight. The steps of a path still scroll to the middle, as their mockup does. The contradiction with D-482 no longer stands.
- **I4, first group — fixed** (`99872793`).
  - `.tutorial-window-heading` has `text-transform: uppercase` and `letter-spacing: var(--tutorial-window-heading-letter-spacing)` (0.08em).
  - `.tutorial-window-title` has `font-size: var(--font-size-tutorial-window-title)` (22px). Both tokens carry the `Source:` of the mockups' lines, and `test_design_token_sources.py` passes.
  - The points are an `ol`; test „the points stand numbered…” passes.
  - The indent moved from `--space-m` to `--space-l` to keep the numbers flush with the heading. That is a reasonable consequence, not a new difference from the mockup: the mockup's `ol` indents 20 px, the scale has no 20.
  - The second group was left for the request by assignment, so it is not judged here. The request must name each difference for the human, and the two new tokens with them.

### Minor findings of the file

- **Minor 2 — fixed** (`83f484f6`). `saved-game.test.mjs:2261` reads „the one before version 22”.
- **Minor 3 — fixed** (`83f484f6`). `underNow` and `underCells` are removed. `body-row-explanation.test.mjs` now draws the stand-in after the row, as `world-area.tsx` does, and still asserts the order "cells, explanation, what follows". The cause of the test change lies in the data, and the test passes.
- **Minor 4 — fixed** (`340d4642`). The fact `endedRunShown` is dropped. `canStand` refuses every hint while the registry shows the screen of a map run and `mapRunGoesOn(state)` is false, an editing opened there included. The rewritten test drives a real ended run with an editing that holds a bracket, and passes. The window still stands on Programy, which D-524 allows.
- **Minor 5 — fixed** (`f1b51623`).
  - `ConditionMark` is exported with an optional `className`, and `tutorial-bracket.tsx` draws its marks with it.
  - `playPickHeld` lives in the new `src/browser/view/pick-pause.ts`, and `run-entry.ts` and the layer both call it.
  - `NAME_PLACE` is exported from `src/browser/sim/data/hints.ts`.
  - The leftover const `HOLDS` in `tutorial-bracket.tsx` only compares the data's string, which is fine.
- **Minor 6 — remains**, left on purpose. Fix A's reason holds: telling a later run from the first after a restore needs a new field in the saved game (version 23, trust boundary). Minor; blocks nothing.
- **Minor 7 — fixed in part** (`f1b51623`). A scan now runs at every `resize`, which covers the media query, and at the first change inside a game element after it comes into the document. A game element that arrives and never changes stays unread. The reason is sound: the document-wide watch broke 22 tests on React `act` warnings, and in the game the clock always changes something. The rest remains, Minor.
- **Minor 8 — fixed** (`99872793`). The sample „Okno z punktami i dopiskiem” is on the kitchen-sink page. `npx tsc -p tsconfig.kitchen-sink.json --noEmit` → exit 0. The page was not opened, by fix A or by me.
- **Minor 10 — remains**, contested by fix A with evidence. I keep it as Minor. The argument holds that task item 1 and *Questions carried to cycle* name only under, above and stuck to the bottom, so a frame beside the program is a change for the human. The top of the program stays cut 28/74 px at 1280 × 720. The request should name this for the human.
- **Minor 11 — fixed** (`a63c18e7`). The side `over` is gone. Where both sides lie on a zone, the frame stands under the element past each zone it would lie on, out of the window if need be. Two tests that held the old fallback changed for a cause in the requirement („Krok nigdy nie zakrywa elementu”), and both pass. One trade-off stays, which fix A names: while the player scrolls through that band, the frame is out of the window.
- **Minor 12 — fixed as the finding asked, and it makes the new Important N1** (`9d7c8470`, `37fbbc11`). Only a window or a path of steps now waits for the menu „Konto” (`isModal` in `tutorial-tracker.ts` `update()`). A step of a later moment stands at once, and D-528's example says so. See N1.
- **Minor 13 — fixed** (`f1b51623`). `touchesMarks` scans only on a record that touches a mark, a marked element, or an element holding one. Changes of the clock make no scan. The test counts `getComputedStyle`. Fix A names the case the filter misses: a sibling or `:has()` rule that hides a mark when an unmarked element changes. None exists today; Minor at most.
- **Minor 14 — fixed** (`9d7c8470`). D-522, D-528 and D-530 name their rejected ways, each with the reason the task's row or the *Rationale* gives. No binding sentence changed.
- **Minors 1, 9, 15, 16** — not in scope of this fix (assignment: return step, no change, outside the task, informational).

## New findings in the fix

### Important

**N1. A step of a later moment now stands over the open menu „Konto”: its dimming lies over the menu, and its frame can lie on „Wyloguj”.** `37fbbc11` lets a later step stand while the menu „Konto” is open (`src/browser/view/tutorial-tracker.ts`, `update()`, `!(facts.accountMenu && isModal(each))`). `9d7c8470` rewrote D-528's example to match: "the step of a discovery standing at that band at once, with the menu „Konto” still open under it".

What the player meets: they click „Pokaż podpowiedzi od nowa” while the band of a discovery stands. The step stands at once, and the menu they just used lies under the step's dimming. Fix A's addendum measured the frame over the menu's last button „Wyloguj”: a click at its middle lands on the step.

Why this follows from the code:
- The menu is `.account-menu-block`, `position: absolute; top: 100%; z-index: 1` inside the header (`src/browser/styles.css:138-142`). So it hangs below the header's rectangle.
- The step keeps clear only the `header` element's rectangle and the zones the screens mark (`zonesOf`, `react-tutorial-step.tsx`), so the open menu is no zone.
- The hole's shadow at `z-index: 3` in `body` covers the menu, as it covers the save line, which needs its own `z-index: 4` rule to rise above.

Why it matters:
- Settlement row 14 and acceptance criterion 3: „Ramka kroku i okno samouczka nie leżą na pasku menu…”. The open menu is the menu bar's.
- D-482's last paragraph: a step of a later moment leaves „everything on the screen … in reach”, and „Wyloguj” stops answering at its middle.
- The decision's example now writes the defect down as compliant.

The behaviour it replaced, the step waiting until the menu closes, was only my Minor 12.

Smallest fix, either of these:
- **(a)** Keep D-528 as written and make the open menu a zone and lift it over the dimming. Add `.account-menu-block` to `zonesOf` while it is in the document, and add one rule beside the save-line rule, `body:has(> .tutorial-step-hole) header .account-menu-block { z-index: 4; }`. These are two short changes, plus a case in `tutorial-step.test.mjs` with an open menu block as a zone. This keeps „od razu” (row 13, acceptance criterion 4).
- **(b)** Revert `37fbbc11` and put back the example of D-528 that `9d7c8470` changed, so that every hint waits for the menu to close. This is less code, but my Minor 12 comes back as an accepted Minor, and the request must say so.

I recommend (a).
- From: `37fbbc11` (fix A addendum), with `9d7c8470` (fix B, the example of D-528).
- Contradiction: yes — Settlements to record, row 14 (no frame on the menu bar), and D-482 (a step of a later moment leaves everything on the screen in reach); D-528's new *complies* example now states the defect.

### Minor

- **N2. A later step whose element is only partly in the window gets no scroll, even where its frame then stands out of the window** — `react-tutorial-step.tsx`, `measuredStandingScroll`.
  - The player sees the page dimmed and a sliver lit, and must scroll to find „Rozumiem”.
  - In practice the frame mostly fits above, or stuck to the bottom on the phone. Fix A names this trade-off, and the finding I3 chose it ("scroll only when the element is out of the window").
  - A finer rule, no scroll unless the frame can stand in the window, would remove it.
  - From `a63c18e7`; within the task; blocks nothing.
- **N3. A brace form stands where a path should** — `guidelines/styleguide-browser-view.md:1529`, `src/browser/view/tutorial-{picture,loop,bracket}.tsx`.
  - It is not a path: `git grep` and a click find nothing.
  - The instruction-file check passes because it does not read it as a path, not because it found the files.
  - It was written so to stay under the token margin.
  - The three files exist, and a human reads the brace form correctly. It still meets I1's aim, paths a reader can follow, only by convention.
  - Writing the three paths costs about 25 tokens, which the margin (2 left) does not hold. See (b) below.
  - From `9d7c8470`; within the task.

## The two questions of the coordinator

- **(a)** See N1. It is a new **Important** finding of the fix, within the task, and not Minor or "within the decision": D-528's new example cannot make lawful a frame on the menu bar's menu, which settlement row 14 and acceptance criterion 3 forbid, nor a dimmed „Wyloguj” that no longer answers a click at its middle. Smallest fix: (a) above, the open menu as a zone of the step and lifted over the dimming.
- **(b)** The four browser-view guideline files count **126 998** tokens (characters ÷ 2.5, the `slice_size.py` method, computed by me), 2 under the 127 000 limit. The acceptance criterion is met. This is no finding. The request must say that any further word in these four files first needs a shorter wording elsewhere, the return step included. Fix B estimated its own growth at about 11 tokens; the real total grew by 11 (126 987 → 126 998).

## Checks

| Command | Exit / result |
|---|---|
| `python -B .the-way/instruction-files/check_instructions.py` (reviewed worktree) | 0; "0 error, 0 warn, 128 info" |
| `python -B .the-way/elements/common/foundation_check.py` (reviewed worktree) | 0; "0 errors" |
| `python -B .the-way/task-cycle/change_file_sizes.py ac6e8fcd 37fbbc11` | 0; 25 files, +231 lines; `tutorial-layer.tsx` 677 → 699, `tutorial-tracker.ts` 630 → 639, `react-tutorial-step.tsx` 529 → 519 |
| token count of the four browser-view guideline files (`python -B -c …` characters ÷ 2.5) | 126 998 |
| `npm test -- <file>` in a worktree of `37fbbc11`, 15:49:32–15:53:19, each exit 0: `tests/quality/test_function_and_file_size.py`, `tests/invariants/test_browser_view_token_values.py`, `tests/invariants/test_design_token_sources.py`, `tests/view/tutorial-step.test.mjs`, `tutorial-window`, `tutorial-tracker`, `tutorial-layer`, `tutorial-menu-wait`, `tutorial-paths`, `tutorial-band-chill`, `tutorial-bracket`, `tutorial-map-page`, `tutorial-first-run-steps`, `tutorial-copy-amber`, `pick-animation-button`, `pick-animation-hint`, `body-row-explanation`, `body-row-cells`, `account-screen`, `screen-focus`, `shared-controls`, `rule-editor`, `tests/sim/saved-game.test.mjs` | all 0 (log `.runs/review-whole/tests2.log`) |
| `npx tsc -p tsconfig.kitchen-sink.json --noEmit` (same worktree) | 0 |
| Manual: N1 from the code — `.account-menu-block` styles (`styles.css:138-142`), `zonesOf` in `react-tutorial-step.tsx`, `isModal` in `tutorial-tracker.ts` | as described; I did not repeat fix A's browser measurement |

Not run: the full gate (forbidden by the handoff); a browser walk of my own; the kitchen-sink page in a browser. No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `src/browser/styles.css:138-150` (`.account-menu-block`) and the save-line rule: for N1.

## Working copies

- `.runs/review-whole/head2`: a worktree of `37fbbc11`, `.the-way` initialized at `0a0ec260`, `node_modules` a junction to the reviewed worktree's. The junction was removed with `rmdir`, then the worktree with `git worktree remove --force`, then `git worktree prune`. `git worktree list` shows no `review-whole` entry.
- Plain files that remain in `.runs/review-whole/` (ignored): `ci2.txt`, `tests2.log`, `t2.out`, besides the files of the first review.
- The reviewed worktree is unchanged (`git status --short` empty).

## Unread material

- `reports/review-whole-findings.md`: read its head and the assignment, not its whole body. Its text is my own report's.
- `reports/fix-a-report.md`: read lines 41–277 (each finding, UI check, own-work check, choices, defects left, other places, addendum); not lines 1–40 (the commit list) and 113–137 (its check list) beyond a glance.
- The diffs of the tests `tests/view/tutorial-layer.test.mjs` (+77) and `tests/view/tutorial-step.test.mjs` (+37): read only through the reports and their passing runs, not line by line.
- The screenshots of fix A: not opened.
- Guideline files: none read whole for this review. The changes touch the styleguide's three lines, which I read.

## Searches not found or unclear

- No zone for the open menu „Konto” in `zonesOf` and no rule lifting `.account-menu-block` over the step's dimming (N1).
- `git grep "ramkami podpowiedzi\|ramce podpowiedzi"`: none (I2 fixed).
- Unclear: whether the instruction-file check skips the brace form on purpose or by accident (N3).
