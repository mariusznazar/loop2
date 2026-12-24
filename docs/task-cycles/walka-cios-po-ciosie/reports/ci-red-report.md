# Fix of the red CI on 604c4a68

**Status:** done

Commit: `f3d4ed93` — `fix: :bug: reword a shader comment that reads as a colour name`.
Files changed: `src/browser/view/stage-finish.ts` (+1 -1).

## Finding 1 - fixed

The word `canvas` in a GLSL comment inside the `FINISH` template literal of `src/browser/view/stage-finish.ts` read as a CSS system colour. The comment now reads "The line of the scene at the upper edge of the picture, and how many of the scene's lines it holds." The code of the shader is unchanged; the test is unchanged. Shown by `tests/invariants/test_browser_view_token_values.py` (4 tests, OK). The failing run on 604c4a68 is the one in the findings file; I did not repeat it before the edit.

## Checks

| Check | Exit |
|---|---|
| `python -B scripts/test.py tests/invariants/test_browser_view_token_values.py` | 0 |
| `npm run typecheck` | 0 |
| `npm run build` | 0 |
| `npx prettier --check src/browser/view/stage-finish.ts` | 0 |
| `npx eslint src/browser/view/stage-finish.ts` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` (0 errors) | 0 |
| `LOOP2_INVARIANT_PROCESSES=2 heavy.py -- python -B scripts/test.py --part 1` (all files of `tests/invariants/`: 207 tests in 697 s, OK, 2 expected failures, no skip) | 0 |
| `heavy.py -- python -B .the-way/gate/run_tests.py tests/quality` (123 tests in 340 s, OK) | 0 |
| `heavy.py -- node --test --test-concurrency=2 "tests/view/*.test.mjs"` (3939 pass, 0 fail, 0 skipped, 359 s) | 0 |

The three long runs ran after the build and on the committed code. No other failure appeared. No command took over 15 minutes. Logs: `ci-red-invariants.log`, `ci-red-quality.log`, `ci-red-view.log` beside this report.

Not run, by the handoff: the full gate, and with it `tests/sim/`, `tests/balance/`, `tests/*.test.mjs`, the browser tests and the remaining Python directories.

## Own-work check

The requirement most at risk was that no other invariant or quality test fails because of the branch. Check: the whole of both directories, run above; all passed.

## Choices

- Reworded the comment inside the shader rather than moving it out of the literal: moving it would separate it from the uniform it explains. Cost if wrong: one comment line.

## Other places that state what changed

Searched the files git tracks (without `.the-way`) for "lines the canvas holds" and "upper edge of the canvas". One hit, `tests/view/scene-stage-weather.test.mjs:243`, a test's comment on the values it asserts; it is still true (the picture has the canvas's size) and the invariant does not read tests, so it stays.

## Defects left uncorrected

none

## Unread material

`guidelines/styleguide-browser-view.md`: read lines 1-858 of 1970, which hold the rule "No value in place of a design token" whole; the rest not read.

## Searches not found or unclear

none
