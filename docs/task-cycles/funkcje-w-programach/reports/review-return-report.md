FAIL 973915da7048b89bec01493407490a878c6867c0

# Review of the return step, a283e651c..973915da7

## Critical

None.

## Important (blocking)

**1. The row of a rule with a function contradicts D-500, and the return step wrote a styleguide rule on D-500 without correcting it.**

- Place: `foundations/decisions.md`, D-500 (second sentence) and D-1147 (second paragraph and *Relations*); `guidelines/styleguide-browser-view.md:1030`.
- What is wrong: D-500 says "The whole row of a collapser takes `highlight` under the pointer and folds or unfolds as the collapser does on a click or a touch". Its one exception is the header of a rule group. The row of a use of a function also holds the shared collapser, and a click on the rest of that row opens the editing of the rule. The new styleguide rule states exactly that and cites D-500 for the collapser: „Wiersz reguły z funkcją rozwija się zwijakiem (D-500) … a kliknięcie reszty wiersza otwiera edycję reguły (D-288, D-1147)”. D-1147 names an exception to D-288 alone, and its *Relations* now narrow D-288, D-292, D-334 and D-335 but not D-500. No decision text of the whole task names D-500.
- Why it matters: two decisions in force give opposite answers for a click on this row (D-288: opens the editing; D-500: folds). An author who follows D-500 would make the row fold, so the player could no longer open the rule by its row. The return step compares the entries its search finds with the code and corrects what no longer matches; this is such an entry, and the step had D-500 in hand when it wrote the rule. The behaviour itself is right by D-288 and needs no code change.
- Evidence: `src/browser/view/rule-row.tsx`, `RuleFrame`: `onClick` of the row and `Gap onOpen={open}` call `open`, only `ReactButton kind="collapser"` calls `onToggle`. `git diff b86c3c01 973915da7 -- foundations/decisions.md` holds no "D-500".
- A fix that would do: D-1147 says that only the collapser folds and unfolds the row and that a click elsewhere on it opens the editing, an exception to D-500, with `narrows D-500` in *Relations*; and the part gets its test or is named unchecked with a pair (WAY-419).

## Minor

**2. The pair of D-296 keeps a part that a test now holds.** *Verification* no longer names where „Zrób z tego funkcję” stands as unchecked, but "complies" still ends with "the button at the bottom of the editing of a group" and "violates" with "the button in the header of a group". `return_step.md` removes such a part from the pair too. The part is held by `tests/view/program-copy.test.mjs`, which reads the buttons of the bottom of the editing.

**3. The styleguide rule calls the sign of the collapser „ten trójkąt”.** D-500 gives it as a thick chevron and rejects the small „▸”. The word „zwijak” in the same line makes the meaning clear, so nobody would build the wrong thing, but „ten zwijak” would agree with D-500.

## Checked and found right

- D-1147, the row with nothing to hold: `useJudgement` in `src/browser/sim/program-functions.ts` returns `unmet` with no reason for a use whose rules hold no condition and for an empty function; `function-rows.test.mjs` checks the bar and the absent reason of both an unmet use and an empty function.
- D-1147, the numbers: `ActingLines` in `function-rows.tsx` writes the place in the function (`at + 1`), and the test reads „potem: 4. …”. So `narrows D-292` is right.
- D-1147, the plaques: `plaqueWordsOf` gives them to the folded row, `[]` once unfolded; tests check both states. So `narrows D-334` and `narrows D-335` are right.
- D-1147, *Verification*: the bar, the mark, the unfolding that stays and the control are each held by a test opened here; the folded row on the screen after the end is named unchecked with a pair.
- D-93, D-292, D-310, D-1140, D-1146: each part taken out of *Verification* has a test that would fail without the behaviour (`function-copy`, `function-make`, `function-rows`, `program-functions`).
- D-293: the time at a use is tested, the time at each rule of a function is named unchecked with a pair.
- D-386: `inUse(7, 9)` names a rule the copy does not hold in all three places that name a rule; two functions of one name come back from a save. Hostile numbers stay refused in the same test.
- D-96: the description of tests is gone as the template asks. The parts taken out of the pair are held: the first screen after a sign-in and a reload, a map run back in its pause, the sentence of a failed load as an alert. The four parts left are named.
- The parts the report lists as unchecked in D-40, D-164, D-165, D-309, D-990 and D-1149 are named in each *Verification*.
- The comments of `rule-panel.tsx` and `rule-editing.tsx` no longer name „← Program” alone; the four places left in `src` name both buttons. The comment over `DOCUMENT` lists no versions.
- `tests/view/function-panel.mjs` holds the two helpers word for word; no test lost an assertion.
- The step changes comments alone in `src`, so its judgment that no walk is due agrees with the change. No invariant test changed, no reserved choice, no screenshot in the commits, no code made for a test.

## Declined to judge

- D-296, D-93, D-96: gaps of tests older than this task (phone layout, sums in a header) — outside the task.

## Checks

- `heavy.py -- node --test --test-concurrency=2` on `function-rows`, `function-make`, `function-editing`, `carried-notice` (tests/view) and `function-copy`, `program-functions`, `saved-game-functions`, `saved-game` (tests/sim): exit 0, 205 of 205, about 2 minutes. Run on the `dist` standing in the worktree, built after the last change of `src`.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors, 0 warnings.
- `git diff --check a283e651c 973915da7`: clean. `git rev-parse HEAD`: the head given.
- Not run: the full gate and `tests/browser` (the cycle's own run). No probe by breaking code: the parts were judged by reading each test against its code. No browser: the range changes no behaviour.

## Reaches

- `foundations/decisions.md`: D-500 and D-288 (the styleguide rule cites them), D-305, D-308, D-310, D-334, D-335, D-292 (D-1147 narrows or rests on them), D-40, D-164, D-165, D-309, D-990, D-1149 (*Verification* fields).
- `plan.md` and `foundation-report.md`: searched for D-500 alone, to see whether the exception was settled there; no hit.
- `tests/view/program-copy.test.mjs`, `page-saved-game.test.mjs`, `page-screens-by-address.test.mjs`, `shared-controls.test.mjs`: tests behind D-96, D-296 and D-500.

## Working copies

`.runs/review-return/` in the worktree (a reader script, two old versions of the decisions, a log): removed.

## Unread material

- `guidelines/testing.md`, `guidelines/coding.md` and `guidelines/styleguide-browser-view.md`: searched and read in passages, not whole; the handoff named no guideline file.
- `task.md`: read from *To do* to the questions M1 to M4; the *Context* after them was not read.
- D-288, D-40, D-164, D-309: read in part.

## Searches not found or unclear

- `heavy.py` stands in the main checkout's `.runs/heavy/`, as the handoff gives, not in the worktree. Otherwise none.
