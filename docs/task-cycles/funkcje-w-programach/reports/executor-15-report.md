# Report: executor of Slice 15

**Status:** done with concerns

## Changes and commits

- `tests/browser/known-game.mjs` (+22 -1), `tests/browser/screens.mjs` (+7 -1): commit `fb96320a7`.
- `foundations/decisions.md` (+51 -71): commit `851c75e48`.
- No product code and no behaviour of the game changed. Not pushed, nothing fetched or merged.

The function is made in `knownGame()` with `copyProgram` and `makeFunction`: the group with the most rules (13) of a copy of the program becomes function 1 „Grupa 6”, used by „Program (2)”. `SCREENS.function` opens it.

## Checks

- Failing first: `heavy.py -- npm run build` exit 0, then `heavy.py -- node --test --test-concurrency=1 tests/browser/screen-layout.test.mjs` exit 1 (28 tests, the one failure „every kind of screen the game knows has a screen measured here”).
- First version, function in `knownTeam()`: `screen-layout`, `screen-acts`, `end-window` exit 0 (41 of 41); `lost-answer` and `credits-window` exit 1 (4 failures in `lost-answer.test.mjs`, such as `['Gra druga', 'Grupa 6']` for `['Gra druga']`: the list „Funkcje” draws its items with the class `.program-list-item`, which that test counts). Cause: my change. Fixed by putting the function into `knownGame()` alone.
- Final: `heavy.py -- node --test --test-concurrency=1` with `screen-layout`, `screen-acts`, `end-window`, `lost-answer`, `credits-window`: exit 0, 47 of 47.
- `python -B .the-way/elements/common/foundation_check.py` after the commits: 0 errors.
- Prettier and ESLint on the two test files: exit 0.
- Not run: the full gate and whole test directories (the handoff forbids them).

## Own-work check

Requirement most likely not met: a *Verification* that claims more than the `decision:` lines hold. Check: a script matched every binding sentence of the entries now reading `none` on a function part (D-169, D-991, D-992, D-1142, D-1144, D-1145, D-1150) against the quotations of the test lines. It showed no uncovered text. For the other edited entries I set each quotation against the binding sentences by reading.

## The walk

System: Windows 11, Chromium headless through Playwright CLI 0.1.22, `npm run local` at https://127.0.0.1:63141, one browser at a time. States were built with the functions of the simulation and saved by `PUT /api/saved-game`.

| Case | By what | Verdict |
|---|---|---|
| picking a function sets `#/programy/funkcja/1`; a reload keeps it open | computer | passed |
| back returns to `#/programy`, forward to the function | computer | passed |
| `#/programy/funkcja/99` opens `#/programy` | computer | passed |
| open function, and a rule of it in editing, at 360 px with touch | phone, `phone-measure.js` | passed: no side scroll, no text over a frame, no small touch area |
| running run with the folded row of a use, 360 and 1280 px | screen and `phone-measure.js` | passed: nothing to the side |
| folded row of a use whose rule is under way (materials taken away mid-craft) names no reason; unfolded, the inner rule names none | phone, text of the rows | passed |
| after that action ends, the folded row names „brakuje 6 × patyk” | phone | passed |
| notice above a carried game with one lost function (a save whose function has broken rules) | computer | passed: „Przepadło: …, funkcja Grupa 6.”, „Programy z elementami, które nie działają w tej wersji: Program (2).” |
| side observation | | the only console error is the expected `saved-game-rescue` line of the broken save |

Not checked: a use whose rule is under way while another rule wins (the folded row there was covered by the existing view test, not walked); combat; a camp function on screen. No screen changed, so no screenshot for the human.

## Concerns: parts that stay unchecked for want of a `decision:` line

The Change of this slice holds no test files, so these entries keep their wording, or name the part:

- **D-165, the number of a function.** The Goal expects the tests of Slice 5 to hold it, but no test line quotes that sentence. The entry is unchanged.
- D-1140 „It may be empty.”; D-1143 the plain rules an unfolding writes (the test of `tests/sim/function-acts.test.mjs:138` quotes only the second sentence); D-1146 the pick showing only functions of the program's kind (held only under D-290's sentence); D-164 the drop of a function's change at a switch; D-93 the zeroing at a change of the condition; D-292 the one chronicle entry; D-1147 and D-1148 parts. All now named as unchecked.
- Unchanged, still unchecked: D-23, D-90, D-92, D-291, D-308 (signs of a rule of a function), D-309, D-334, D-335, D-439, D-990, D-1141 (card and waiting loop).
- Tests exist that may check some of these and carry no line, seen by name only: `tests/view/function-words.test.mjs:53`, `tests/view/function-save-lines.test.mjs:189`, `tests/view/function-make.test.mjs:357`, `tests/sim/function-copy.test.mjs:259`, `tests/sim/program-functions.test.mjs:719`.

## Choices

- Function in `knownGame()`, not `knownTeam()`. Rejected: changing `lost-answer.test.mjs`, outside my Change. Cost if wrong: the tests on `knownTeam()` do not see a function.
- Function made in a copy of the program. Rejected: in program 1, where `openActionPick` of `screen-layout.test.mjs` reads `ACTIONS[action.kind]` of every rule and a use of a function has no kind. Cost: one more program on the measured lists.
- Besides the entries the Goal lists, I corrected D-93, D-166, D-281, D-290, D-292, D-310, D-440, D-1147 and D-1148, under its first sentence („entries that tests check by now”). Cost if wrong: revert of those fields.

## Reach beyond the dispatch

- `.the-way/task-cycle/change/slice.md` and `walkthrough.md`, as the method requires.
- Foundation entries D-93, D-290, D-292, D-308, D-310, D-440, D-1147, D-1148 read, and the *Verification* of D-96, D-118, D-206, D-386, D-527, D-546, D-547, D-549, to find claims the tests now hold.
- Invariant `program-functions-as-rules`; `tests/browser/lost-answer.test.mjs`; parts of `src/browser/sim/programs.ts`, `tests/sim/fault-marks-fixture.mjs`, `data/campfire`.

## Other places that state what changed

Searched: claims of parts unchecked that name functions, in every *Verification* of `foundations/decisions.md`; the statements about the state of the browser tests (`guidelines/testing.md`, recipe of the browser test; `.claude/skills/loop2-play/SKILL.md`; headers of the browser test helpers). The guideline and the skill still hold; nothing else to change. No code was taken over.

## Working copies

`.runs/executor-15/` (scripts, state documents, logs, screenshots) stood there and was removed. The local start was stopped and the browser closed.

## Unread material

None of the dispatch's files was skipped. `src/browser/sim/function-acts.ts` was read whole; the named decisions were read whole, save their *Rationale* and *Rejected* where a script printed the entry.

## Searches not found or unclear

- No `decision:` line holds D-165's sentence on the number of a function, though the Goal names D-165.
