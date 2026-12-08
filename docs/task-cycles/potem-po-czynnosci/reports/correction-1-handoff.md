# Handoff — correction 1, for the remarks on the request

You are the one author of the change, resumed. Variant of your method: "a correction for the human's remarks".

- Worktree: `the task's worktree`, branch `task/potem-po-czynnosci`, head `36741065` (its last two commits add and remove the cycle record; leave them).
- Method: `.the-way/task-cycle/change/SKILL.md`, read again its section "1. Read" and its section "Report" whole before you write.
- Remarks, each binds: `reports/correction-1-remarks.md` (under `.runs/task-cycles/potem-po-czynnosci/`). Written by the day adviser on the human's behalf. You change something only for remarks 1 and 3. Remarks 2 and 4 to 7 ask for no change from you. The comparison of the documents with the code and the refresh from the main branch, named in remark 1, are later stages of the cycle, not part of this one.
- Report path: `.runs/task-cycles/potem-po-czynnosci/reports/correction-1-report.md`. This report file is the input of the cycle's scripts, so writing it is required.
- Directory for working copies: `.runs/author/`, by the paragraph "Working copies" of your first handoff.

## Remark 1 — the missing test

The reviewer's words, from `reports/review-fix-1-report.md`, which you may read, with `reports/review-fix-1-probe-resolve-minute.diff`:

> Remains: the check that the minute is the minute the attack resolved (`game.ts:296`, `run.lastCombat.resolveMinute === run.minute`). [...] `lastCombat` with its result stays in the map run after the fight until another attack, „Restart” or „Zakończ” (D-147), so in every later minute in which an action starts, a code without it names the action just started — the same rule „Teraz” shows — instead of the rule the pick takes when that action ends [...] No test of the fix, or before it, forecasts after a fight at a minute other than its resolution.

> What would close it: a test from a state after a won fight — e.g. the resolution test's state advanced to minute 206, where the explore started at 186 ends and wander starts — expecting the forecast after that wander, not wander itself (or, if the pick there gives the same rule again, a program where it does not).

The condition to break is the comparison of minutes itself, not the check of the result. Show in the report that your new test fails with each of these two breaks of `src/browser/sim/game.ts`, and passes on the code as it stands, each run with its command and exit code, the file restored after each:

1. `run.lastCombat.resolveMinute === run.minute` changed to `run.lastCombat.resolveMinute <= run.minute`;
2. the whole comparison `run.lastCombat.resolveMinute === run.minute &&` removed.

A build error is no failing test. The test must assert its preconditions: a fight with a result lies behind, the minute is past its resolution, an action starts in that minute, and the rule the test expects differs from the rule of that action. The expected value comes from D-335, not from running the code.

## Remark 3 — two texts

1. The *Rationale* of D-309 in `foundations/decisions.md` (the entry starts near line 10905): „Fixing it once keeps every sign that names the rule that wins now, „Potem” among them, from counting those minutes in its own way.” „Potem” no longer names the rule that wins now outside the minutes of an attack. Correct that passage and nothing else of D-309: its binding sentences stay. Write it by following `.the-way/elements/decisions/skill/SKILL.md`, read as a file, as `.the-way/task-cycle/skill/foundation_step.md` gives. The human's remark binds although the task document listed D-309 as unchanged.
2. In `tests/sim/rule-signs.test.mjs`, the test „a death in the minutes between the end of the action and the end of the forecast from a later minute gives the rule that wins now”. The reviewer's words: its death lies after the end of the action, outside the forecast's window, so the row gives the forecast, and the title and its `decision:` line „describe the fallback the test shows does not happen”. A wording the reviewer offered for the title: „a death after the end of the action leaves the forecast in force, counted from a later minute of the action”. Correct the title and the `decision:` line so that both say what the test checks.

## Notes that bind you

- Do not run the full `npm test` and no full gate. Run `npm test -- tests/sim/rule-signs.test.mjs`, `python -B .the-way/elements/common/foundation_check.py`, and `npx prettier --check` and `npx eslint` on the files you change, each reported with its command, its files and its exit code.
- Commit by path, never `git add -A`; messages in English in the form of the repository's log. Push nothing.
- The report holds, under their own headings: **Status** (`done` or another of the method's list); each remark as made, and how; files changed with added and removed line counts, and commits; each check with command and exit code; the own-work check; working copies; reaches beyond the dispatch; **Other places that state what changed**; **Defects left uncorrected**; **Unread material**; **Searches not found or unclear**; choices with the way rejected and its cost.
