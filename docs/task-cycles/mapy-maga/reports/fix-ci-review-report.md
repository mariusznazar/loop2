PASS 449f0e7d

# Review of the fix of the red CI run — task mapy-maga

- Range: `9f0f3aa0..449f0e7d`, one commit `449f0e7d` (`git rev-parse HEAD` in the worktree = `449f0e7d9922f9c14a729f613cd8dfc4de19822a`, the head given).
- Files: `tests/view/end-window-lines.test.mjs` (+8 −2), `tests/view/end-window.test.mjs` (+1). No product code, foundation entry or boundary file.
- Method: `.the-way/task-cycle/review/SKILL.md` with `.the-way/task-cycle/review/fix.md`.

## Findings of the findings file (`reports/ci-findings.md`)

1. `tests/view/end-window-lines.test.mjs:429` — the way-on buttons after a completion of Las expected only „Otwarte: Las — głębiej →” — **fixed**.
   - Cause on the requirement side: task *To do* 1 makes Las open Pustkowie (`wasteland`), and the data holds it: `src/browser/sim/data/maps.ts:431` (`wasteland.opensAfter: "forest"`). D-466 puts the buttons in the data's order; `wasteland` stands at `maps.ts:415`, after `forestDeep` (`maps.ts:339`), so „Las — głębiej” then „Pustkowie” is the order the decision gives. D-132 / D-53: one „Otwarte: {mapa} →” for each map opened.
   - The expectation stays an exact `deepEqual` (`end-window-lines.test.mjs:435-438`); no weakening.
   - The second stale expectation the fix found behind it is right too: task *To do* 2 makes Las — jar open Martwa strefa, data `maps.ts:529` (`deadZone.opensAfter: "forestRavine"`). `forestRavine` left the loop of maps that open none and got its own exact assertion (`:460-463`); `wasteland` and `deadZone`, which no row of the data names as `opensAfter` (checked: the `opensAfter` values in `maps.ts` are `forestEdge`, `forest`×2, `forestDeep`×3, `forestDeep2`, `forestDeep3`, `forestPack`×2, `forestRavine`), joined that loop (`:464`). No case removed. The cause of each changed expectation is a requirement of the task with its source, as the guideline „Changing an existing test” of `guidelines/testing.md` asks.
   - Head run: 12 pass, 0 fail.
2. `tests/view/end-window.test.mjs:570` — the buttons after the scrolling part expected no „Otwarte: Pustkowie →” after a completion of Las — **fixed**: the exact list at `:602-607` now holds „Restart”, „Zakończ”, „Otwarte: Las — głębiej →”, „Otwarte: Pustkowie →”, as D-132, D-368 (buttons „Restart”, „Zakończ” and the „Otwarte” buttons fixed at the bottom) and D-466 give. The assertions after it (Las — głębiej: wataha, głębiej II, Zbocze; Las — matecznik: none) agree with the data. Head run: 14 pass, 0 fail.

No finding is contested.

## New findings in the fix diff

None Critical, Important or Minor. Checked against what would make the fix wrong:

- Code that passes a test without meeting the requirement: the range holds no product code, so no branch or value made for a test's input exists in it; the expected values come from the task (*To do* 1, 2) and the decisions, not from today's output alone — and they agree with the data.
- A test asserting nothing: every changed assertion is an exact `deepEqual`, and both tests failed on `9f0f3aa0` in CI for exactly the lines changed, so they fail when the behaviour breaks.
- The added comment at `end-window-lines.test.mjs:434` follows the same pattern as the sibling comments of the test (`:440`, `:448`) and cites D-466; not a finding.
- The renamed test title („name the maps it opens”) matches the assertion of two buttons.
- Size (D-425): the test function grows by 6 lines, far below 200; the file limit does not reach `tests/`.

## Minor and out-of-scope notes

- Out of scope, outside the fix diff (Minor): the comment above the test at `tests/view/end-window.test.mjs:567-569` says „one after a death or a completion of the map it opens”, while the test's „none” case is Las — matecznik (`forestLair`), not a map Las opens; the comment predates the range and the fix report names it as left on purpose. It does not reopen the review.

## Declined to judge

- The rest of `tests/view/end-window-lines.test.mjs` and `tests/view/end-window.test.mjs` outside the changed lines — outside the fix diff; their passing on the head is covered by the focused runs below.
- Whether the Python files and checks the fix report ran (80 files, foundation check, instruction-files check) cover the gate — the full gate is the cycle's own run in CI; not repeated here.

## Checks run

| Command (from the worktree root) | Exit | Result |
|---|---|---|
| `git rev-parse HEAD`; `git log --oneline 9f0f3aa0..449f0e7d`; `git diff 9f0f3aa0..449f0e7d` | 0 | head `449f0e7d`, one commit, two test files |
| `npm test -- tests/view/end-window-lines.test.mjs` | 0 | 12 tests, 12 pass, 0 fail, 0 skipped |
| `npm test -- tests/view/end-window.test.mjs` | 0 | 14 tests, 14 pass, 0 fail, 0 skipped |
| `node node_modules/prettier/bin/prettier.cjs --check tests/view/end-window-lines.test.mjs tests/view/end-window.test.mjs` | 0 | formatted |
| `node node_modules/eslint/bin/eslint.js tests/view/end-window-lines.test.mjs tests/view/end-window.test.mjs` | 0 | no report |
| Manual: `opensAfter` of every row of `src/browser/sim/data/maps.ts` and the order of the map keys (`maps.ts:300-509`) | — | Las opens `forestDeep` then `wasteland`; `forestRavine` opens `deadZone`; `forestLair`, `slope`, `wasteland`, `deadZone` open none |

Not run: the whole `npm test` (forbidden by the handoff; CI runs it); a mutation run (no file of `simulation` changed).

## Reaches beyond the dispatch

- `src/browser/sim/data/maps.ts` (the `opensAfter` rows and the keys of the maps): to check the expected values against the data.
- `foundations/decisions.md`, D-425 whole: the size rule of `guidelines/coding.md`, to judge the grown test function.
- `tests/view/end-window-lines.test.mjs:51-61` (`RUNNING`, `runOf`): that a run with no `mapId` is a run of Las.

## Working copies

One directory, `.runs/review-ci/`, holding the two logs of the focused runs (first written under `.runs/` directly as `.runs/review-ci-lines.log` and `.runs/review-ci-window.log`, then moved into it); removed before the return. Nothing kept in `reports/`: no finding needs a probe. The focused runs built the game in the reviewed worktree by the product's own `npm test`; those build files are the product's own and not a working copy. No background work left running.

## Unread material

none

## Searches not found or unclear

none
