# Handoff: the fix of the review of the whole change, second turn, task pierwsze-narzedzie

You are resumed in your fix. Your first handoff (`reports/fix-whole-handoff.md`) holds apart from what follows.

## What to do

Your report names that Prettier fails on `src/browser/sim/tools.ts`, `tests/sim/skills.test.mjs` and `tests/sim/hatchet-gathering.test.mjs`, a failure that entered with this change and that the gate will report. The orchestrator gives it to your fix, so that the review of the fix reads it before the full run: lay the three files out as Prettier leaves them, in a commit of its own that changes nothing but the layout, as the guidelines ask of a format-only change (read the rule of `guidelines/coding.md` on formatting and `.git-blame-ignore-revs`, and follow it, the entry in that file included where it asks one).

## Report and checks

Run, one at a time: the Prettier check as your first report ran it, `npm test -- tests/sim/skills.test.mjs`, `npm test -- tests/sim/hatchet-gathering.test.mjs`, `npm test -- tests/quality/test_quality_invariants.py` and `python -B .the-way/elements/common/foundation_check.py`. Commit by path. Write your report of this turn to `docs/task-cycles/pierwsze-narzedzie/reports/fix-whole-report-2.md`, with the sections your method requires, each with `none` where there is nothing; the report file is the input of the cycle's scripts, so write it as a file, through the shell where your tool refuses it. Your directory for working copies stays `.runs/fix-whole/`; the rule on working copies of the first handoff holds. This computer is low on memory: never the whole suite.
