done

# Slice 11a report — the plaques „teraz” and „potem” on the lines of the program

Base of the slice: `e8617210`. Commits on `task/ekran-wyprawy`, not pushed:

- `6018e19c` test: the plaques at the rows of the program of a map run (`tests/view/rule-plaques.test.mjs`, 255 added)
- `19efbb99` feat: the row of the rule „Teraz” names carries „teraz”, the row of the rule „Potem” names carries „potem” (`src/browser/view/rule-list.tsx`, 39 added, 2 removed)

The tree is clean. The test file was seen failing before the code (below).

## What was made

`rule-list.tsx` gets `plaqueRules(state, signs)`, a function outside `RuleListView`, called once per drawing of the list and put into `ListParts.plaques`. It reads `nowAndNext(state)` only where `signs` is given (the copy of a map run); „teraz” is the rule of `now` only when `now.kind === "action"` (so none after a death or a completion, in a wait or in a fight), „potem” is the rule of `next` when `next.kind === "rule"`. `RuleRow` draws, first inside its `rule-meta` span (above the minutes and „Wykonano {n}×”), `<span class="rule-plaques">` holding one `<span class="rule-plaque">` per word, „teraz” before „potem”. `rule-meta` is now also drawn when only a plaque stands. A folded group draws no rows, so no plaque stands for its rule; `GroupHeader` was not touched. The file header comment states the plaques. The look is Slice 11b's: the classes `rule-plaques` and `rule-plaque` carry no CSS yet (the tokens `--font-size-rule-plaque` and `--rule-plaque-padding-*` already stand in `src/browser/tokens.css:304-306`, which 11b uses).

Size: `node tests/quality/eslint-size-rules.mjs` lists nothing for `rule-list.tsx`, so both thresholds hold (I did not count the lines; the plan estimated 765 of 800).

## Checks (command, exit code)

| Command | Exit |
|---|---|
| `npm test -- tests/view/rule-plaques.test.mjs` before the code, 5 of 6 failing with "expected [[…]], got []" for the expected reason (the sixth, a wait, passes as no plaque stands) | 1 |
| `npm test -- tests/view/rule-plaques.test.mjs` after the code (one expectation of my test corrected first, see below), 6 of 6 | 0 |
| `npm test -- tests/view/rule-signs.test.mjs` (6 pass) | 0 |
| `npm test -- tests/view/program-panel.test.mjs` (63 pass) | 0 |
| `npm test -- tests/view/rule-editor.test.mjs` (92 pass) | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` (2 tests OK) | 0 |
| `npx eslint src/browser/view/rule-list.tsx tests/view/rule-plaques.test.mjs` | 0 |
| `npx prettier --check src/browser/view/rule-list.tsx tests/view/rule-plaques.test.mjs` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` ("0 errors") | 0 |

After the code, the first run had one failing case, and it was my test's mistake: after the program was changed to put wander first, the page order of the rows is 8, 7, not 7, 8, and I had written the expectation in the other order. The code was right. I corrected the expectation to `[["8","potem"],["7","teraz"]]`; no assertion was weakened. Run 1 after the code: exit 1 (that case); the rerun: exit 0. The commit of the tests holds the corrected file; the failing run of the five cases above was of the uncorrected file, and its five failures are for the absent plaques, not for the order.

Failing tests on the base: none failed after my change except the one above, so no base measure was needed.

## Own-work check (WAY-164)

Requirement most likely unmet: the plaque follows what `nowAndNext` names and not the winner or the running rule, and stands on the copy alone. Checks: case 1 of the test has „teraz” on rule 7 and „potem” on rule 8 where the winner is 7 and the third rule (9) carries nothing; case 5 changes the copy so that wander (8) wins and explore (7) is running, and shows „potem” on 8 and „teraz” on 7, then after a death and after a completion „teraz” gone while 7 still carries the class `running`; case 4 shows no plaque on a saved program picked during the run (the saved program's rule also has id 1, as in the walk) and on the screen Programy. Mutations I held in my head: „teraz” taken from `signs.running` or the winner (case 1 and 5 fail), `now.kind` check dropped (case 5 fails), `signs === null` check dropped (case 4 fails), plaque drawn on the header (case 3 fails), the order of the words swapped (case 2 fails).

## The walk (judged: the change alters what the user sees)

Where: Windows 11, Chromium through Playwright CLI 0.1.22, `npm run local` at `https://127.0.0.1:49806`, viewport 1280 × 720 (set by `resize`), one account at `example.test`. The state was composed with the simulation (a program of two groups: explore in group 1, wander and a never-true explore in group 2) and sent by `PUT /api/saved-game`, as `loop2-play` gives, then „Wejdź jako Ala →” on „Skraj lasu”.

What I did not check: the phone layout (360 px) and touch (the plaques have no look yet, 11b's); the look of a plaque (11b's); one rule named by both rows in the live game (the test holds it); a completion and a wait in the live game (the tests hold them); the combat minutes (no test of mine, the plaque is absent there by `now.kind`, `next` names the combat rule and the plaque „potem” stands at it — not seen in the browser). Noticed, no bearing on the task: the first-load console error is the 401 of `/api/account` before login; the 409 of `/api/saved-game` is my own composed save racing the page's save.

| Case | By what | Verdict |
|---|---|---|
| Plaques in the program of a running map run: „teraz” at the row of the action under way, „potem” at the row the pick takes after it, none elsewhere, none on a header | reading the page after „Wejdź jako Ala →”: rule 1.1 (explore, winner) `teraz`, rule 2.1 (wander) `potem`, rule 2.2 none, headers 0; the rows „Teraz”/„Potem” read „Eksploruj · reguła 1.1” and „Wędruj · reguła 2.1” | right |
| The plaques follow the game: after the action ended | the same reading some minutes later: „Teraz” = Wędruj 2.1, „Potem” = Eksploruj 1.1, the plaques were on rule 2 (`teraz`) and rule 1 (`potem`) | right |
| A folded group: plaque of its rule stands nowhere, header carries none, plaque returns on unfolding | click on the collapser of group 2: `teraz` (rule 2.1) gone, `potem` of rule 1 stays, header plaques 0; second click: `teraz` back on 2.1 | right |
| A saved program shown during the run carries no plaque | picked „Program 2” in „Program:”, added a rule (id 1, as the copy's rule 1 which carries `potem`): its row has no plaque; back to the copy: plaques as before | right |
| After a death: no „teraz”, „potem” at the winner | composed state of a death of hunger, settled; page: „Teraz: Mag umarł z głodu”, „Potem: Eksploruj reguła 1.1”; rule 1.1 (`winning`) `potem`, no plaque „teraz” on any row | right |
| Side observation | the console shows the two errors named above, none from the plaques | none from the slice |

The screenshot: one of the screen was looked at (the plaque stands as plain text before „20 min · Wykonano 1×” in the meta part, as the slice leaves the look to 11b); none is kept or shown (the look is not the slice's).

Requirements left to a later slice: the look of the plaques (the pill, the frame in `running` and `positive`, the size 11 px, the rounding) and the bar of the running rule, Slice 11b; the settlement row 17 (the bar „Teraz” growing smoothly) is not this slice's code.

## Choices

- Class names: `rule-plaques` (the one line) and `rule-plaque` (each pill), the second matching the existing tokens `--font-size-rule-plaque`. Rejected: a class per word (`rule-plaque-now`); costs 11b a rename if it wants another, nothing else.
- The plaques stand inside `rule-meta`, which is now drawn also where a row has neither time nor count. Rejected: a new element outside `rule-meta`; the handoff puts it in the part with the data.
- Computed in `RuleListView` through a call of `plaqueRules` (1 line in the function, 1 in `ListParts`), not in the caller `program-panel.tsx`, which is outside my Change.

## Other places that state what changed

Searched: `git ls-files -z -- ':!.the-way' | xargs -0 rg -n "rule-meta|rule-plaque|plakietk\w* .teraz|plaque\s+„teraz”"`. Found, none changed: `src/browser/tokens.css:304-306` (the tokens of the plaque, already there, 11b's); `src/browser/program-panel.css:384` (`.rule-meta` rule, whose layout the new first child lands in; 11b's, outside my Change); `tests/view/condition-lines.test.mjs:313` (reads `.rule-meta` of a last row; passes unchanged on a program with no plaque, not run by me beyond the Checks — it is not in my Checks; it asserts on a row with no `signs`, so no plaque stands there, by reading); the decisions D-334 and D-335 already state the plaques. Changed in my Change: the header comment of `rule-list.tsx`. Code taken over: none.

## Reaches beyond the dispatch

None needed beyond the handoff, except: I read `.claude/skills/loop2-play/SKILL.md` lines 1-102, 404-475 and 489-625 and `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md` for the walk (the handoff names them); `tests/sim/rule-signs.test.mjs:870-1160` and `tests/view/rule-signs.test.mjs`, `tests/view/now-frame.test.mjs` to build fixtures; `src/browser/sim/game.ts:705-735` (`settleDeath`) to compose a death state for the walk; `src/browser/sim/saved-game.ts:1346-1365` for why a death state was refused on loading.

## Unread material

`guidelines/styleguide-browser-view.md` was read whole (1658 lines) in three reads; `guidelines/coding.md`, `coding-browser-module.md`, `testing.md` whole; `src/browser/AGENTS.md` whole; `foundations/decisions.md:865-883` (D-425) and `12321-12447` (D-334, D-335) and `foundations/invariants.md:1228-1236` whole. Not read: `.runs/task-cycles/ekran-wyprawy/frozen-task.md` (the handoff copies the passages; I read those) and `src/browser/sim/now-next.ts:18-36` / `game.ts:205-276` were read as printed by `sed` ranges, which is the whole of the ranges named. Nothing else of the dispatch unread.

## Searches not found or unclear

- The plan says `rule-list.tsx` stands "from 739 to about 765 of its 800" lines; `wc -l` shows 923 physical lines before my change (comments and blank lines count there), and the size test passes, so the plan's figure is the figure without comments and blanks. A small mismatch of counting, no effect.
- A death state composed with the simulation does not load until `settleDeath` has settled it (`loadSavedGame` refuses it as `shape`); `loop2-play` ("Compose a game state") does not say so. Not corrected, outside my Change.

## Working copies

`.runs/slice-11a/` (the composed states, scripts, `local.log`, one screenshot) and `.playwright-cli/` stood in the worktree; both removed. The local start was stopped with `npm run local:stop` (1 start stopped) and the browser closed with `playwright-cli close`.
