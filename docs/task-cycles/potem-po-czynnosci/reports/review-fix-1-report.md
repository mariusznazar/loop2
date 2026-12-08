FAIL eb3170b43523efa148fe31f1c0fb21b24b21c2c7

# Review of fix 1 — potem-po-czynnosci

Range of the fix `92b047f43f9fd9480688bd87032d316c361f2190..eb3170b43523efa148fe31f1c0fb21b24b21c2c7`
(one commit, `eb3170b4`). `git rev-parse HEAD` in the reviewed worktree is
`eb3170b43523efa148fe31f1c0fb21b24b21c2c7`, the head given; `.the-way` at the pinned `06d828db`.
Bounded by `reports/review-whole-findings.md` (2 blocking, 3 Minor within the task) and the fix
report `reports/fix-1-report.md`. No plan: no finding comes from a slice.

Result: finding 1 remains in part (blocking), findings 2, 3 and 4 fixed, finding 5 needed no fix;
two new Minor findings in the fix diff, which block nothing. Counts: blocking 1, Minor 2, out of
scope 0.

## Findings of the findings file

**1. (Important) The tests of the forecast's window pass without the code they stand for — remains, in
part.**

- Fixed in these parts, each with a test that now fails when its code breaks (rerun by me where named):
  - the death and the completion in the window: the two tests now change the program during the
    explore so that wander (8) wins now while explore (7) is under way. My original probe
    `reports/review-whole-probe-death-completion.diff`, made by hand on the fix head (the saved diff no
    longer applies by line number), now gives exit 1, 48 pass, 2 fail — the death and the completion
    tests;
  - the branch of the minute an attack resolves removed (`game.ts:296` `false`): the new test „the
    minute an attack resolves names the rule of the action that started in it, though the forecast
    from the next minute names another” expects explore 7 where the forecast gives wander 8;
  - `endMinute + run.minute` (`game.ts:300`): the new test „a death in the minutes between the end of
    the action and the end of the forecast from a later minute …” forecasts from minute 12;
  - `minutes <= 1` (`game.ts:301`): the new test „a wait names the pick of the next minute, which
    differs from the rule that wins now”.
- Remains: the check that the minute is the minute the attack resolved (`game.ts:296`,
  `run.lastCombat.resolveMinute === run.minute`). My finding listed it as „`game.ts:297` `true &&` —
  after any earlier fight with a result, every minute in which an action starts would name that action
  itself instead of the forecast; no test has an earlier fight and a later action.” The fix report
  answers a different mutant: it replaced the *result* check (`run.lastCombat?.result &&` →
  `true && run.lastCombat !== null &&`) and argued that one equivalent — which I agree it is — but it
  never broke the resolve-minute comparison the finding names. That comparison is not equivalent:
  `lastCombat` with its result stays in the map run after the fight until another attack, „Restart”
  or „Zakończ” (D-147), so in every later minute in which an action starts, a code without it names
  the action just started — the same rule „Teraz” shows — instead of the rule the pick takes when
  that action ends, against D-335's first sentence and To do 1. No test of the fix, or before it,
  forecasts after a fight at a minute other than its resolution.
- Evidence: probe `reports/review-fix-1-probe-resolve-minute.diff` (`resolveMinute === run.minute` →
  `resolveMinute <= run.minute`, type-correct), applied in a worktree of `eb3170b4`, then
  `npm test -- tests/sim/rule-signs.test.mjs`: exit 0, 50 pass, 0 fail; file restored with
  `git checkout`. StrykerJS on the fix head confirms it: the mutant `game.ts:296`
  `run.lastCombat.resolveMinute === run.minute &&` → `true &&` survives
  (`reports/review-fix-1-stryker-survived.txt`). The other 15 survivors are the equivalent ones of my
  first classification, at their new line numbers (`:278`, `:293` both, `:297` `true` and optional
  chaining, `:301` three, `:305` both, `:308` both, `:310` both, `:318`).
- What would close it: a test from a state after a won fight — e.g. the resolution test's state
  advanced to minute 206, where the explore started at 186 ends and wander starts — expecting the
  forecast after that wander, not wander itself (or, if the pick there gives the same rule again,
  a program where it does not).
- Contradiction: no

**2. (Important) The doc comment of `nowAndNext` states two different rules for „Potem” — fixed.**
`src/browser/sim/game.ts:266-273` at the fix head no longer holds the sentence „„Potem” is the winner
of the judgement `ruleSigns` gives for the same state …” as a general rule; the winner now stands
only for the fallback windows, the ended map run and the minutes of an attack, which is what D-335
says and the code does.

**3. (Minor) A comment of the view still says „Potem” names the rule that wins now — fixed.**
`src/browser/view/now-rows.tsx:2-4` now reads „what the character does now and the rule the program
picks when that action ends”. The new line 5 runs to about 120 characters where its neighbours stop
at 100 (Prettier does not rewrap comments); polish only, see below.

**4. (Minor) The new simulation module is missing from the table of its kind — fixed.**
`guidelines/coding-simulation-module.md` now lists `src/browser/sim/now-next.ts | copy | —` in
alphabetical place; `foundation_check.py` exit 0.

**5. (Minor) The forecast runs on every draw of the rows — not a defect to fix; unchanged, as the
findings file says.**

## New in the fix diff

**A. (Minor) The title of a new test says the opposite of what it asserts.**
`tests/sim/rule-signs.test.mjs`, test „a death in the minutes between the end of the action and the
end of the forecast from a later minute gives the rule that wins now”. Its death lies *after* the end
of the action, outside the forecast's window, so the row gives the forecast — wander (8) — and the
test asserts wander; the rule that wins now at minute 12 is explore (7). The title, and its
`decision:` line quoting the fallback sentence of D-335, describe the fallback the test shows does
*not* happen. The test protects the right behaviour (it fails for `endMinute + run.minute`), but a
reader of a failure is told the wrong requirement. Testing guidelines, recipe „unit test”, *Shape*:
„Nazwa opisuje zachowanie i warunek”. Something like „a death after the end of the action leaves the
forecast in force, counted from a later minute of the action” would say it.

**B. (Minor) An over-long comment line.** `src/browser/view/now-rows.tsx:5` (see finding 3).

Nothing else in the fix diff breaks behaviour: the code change is the doc comment alone; the new
tests choose their fixtures by search (health in tenths, temperature in hundredths) with
preconditions that fail loudly when the search finds nothing, and take their expected values from
D-335, not from the search.

## Declined to judge

- none

## Checks run

- `python -B .the-way/instruction-files/check_instructions.py` (reviewed worktree, fix head): exit 0,
  „0 error, 0 warn, 114 info”.
- `python -B .the-way/elements/common/foundation_check.py` (reviewed worktree): exit 0, „0 errors”.
- `npm ci` (worktree of `eb3170b4`): exit 0.
- `npm test -- tests/sim/rule-signs.test.mjs` (worktree of `eb3170b4`): exit 0, 50 pass, 0 fail.
- Probe of my first finding's death/completion part, made by hand (`mapRunEnded(after) ||` and the
  start-minute check removed), `npm test -- tests/sim/rule-signs.test.mjs`: exit 1, 48 pass, 2 fail
  (the death and the completion tests); restored.
- Probe `reports/review-fix-1-probe-resolve-minute.diff`, `npm test -- tests/sim/rule-signs.test.mjs`:
  exit 0, 50 pass, 0 fail; restored.
- `node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/game.ts:275-326"`
  (worktree of `eb3170b4`, about 23:20:40 to 23:22:26, under 2 minutes): exit 0; 68 mutants, 52 killed,
  16 survived; one real (finding 1), fifteen equivalent.
- Not run: the full `npm test` (the handoff leaves it to CI); `tests/view/*` (the fix changes no view
  code, only a comment of `now-rows.tsx`).

## Reaches beyond the dispatch

- `tests/sim/rule-signs.test.mjs:804-821` (`fighting`): to judge whether the new resolution test, and
  any test, leaves a fight with a result behind it before a later action starts.

## Working copies

- `.runs/review-whole/head`, a worktree of
  `eb3170b4` with `.the-way` populated and `npm ci` run (StrykerJS's `.stryker-tmp/` inside it), and the
  logs beside it in `…/.runs/review-whole/`. The worktree removed with `git worktree remove --force`,
  then `git worktree prune`; the directory `…/.runs/review-whole` removed whole. No remainder. The
  reviewed worktree, its index and branch were not changed (`git status --short` empty, HEAD
  `eb3170b4`).
- Kept in `reports/`: `review-fix-1-probe-resolve-minute.diff` (the probe of finding 1's remaining
  part; command `npm test -- tests/sim/rule-signs.test.mjs` in a worktree of `eb3170b4` with it
  applied) and `review-fix-1-stryker-survived.txt` (survivors of the StrykerJS run on the fix head).

## Unread material

Decisions: none newly selected for this review; the selection of the review of the whole change
stands (18 read whole there); the fix changes no foundation entry, and D-147 (the last encounter kept
until another attack, „Restart” or „Zakończ”) and D-335, read whole there, are what finding 1's
remaining part rests on.
Guidelines: `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/coding-simulation-module.md`
read whole in the review of the whole change and not changed since but for the one table row read
here; `guidelines/styleguide-browser-view.md` read in part, as in the review of the whole change —
the fix changes only a comment of a `browser-view` module, which no rule of the part read governs.
`.the-way/product-guidelines/coding/SKILL.md` not read: the row the fix adds copies the form and the
status of its neighbours, and no finding of mine asked for a status.

## Searches not found or unclear

- none
