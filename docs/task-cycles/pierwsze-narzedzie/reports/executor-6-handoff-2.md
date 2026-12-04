# Handoff: executor of slice 6, second turn, task pierwsze-narzedzie

You are resumed in your slice. Your first handoff (`reports/executor-6-handoff.md`) holds apart from what follows.

## The place your report names

Your report names the *Verification* of D-443 (`foundations/decisions.md`, about line 8898), which names the case of a program of version 16 holding one of „Zjedz”, „Zasil” or „Zapal” with no target, and says you renamed that case to the current version. The *Verification* of D-401 names the same: „a program of version 16 holding one of the three with no target skipped and named”. Both entries name a document of version 16, which from your slice on is an earlier version the reader still reads.

Make the case of `tests/sim/previous-programs.test.mjs` hold a document of version 16, as both entries name it. Where you keep a case of the current version too, it stands beside it, as a case of its own or in the same case, and takes nothing away from the version 16 one. Follow `guidelines/testing.md`, „Changing an existing test”. The row of `guidelines/testing.md` that names the case follows the title it then has. Change no foundation file. Both files stand in your slice's *Change*.

## Report and checks

Run `npm test -- tests/sim/previous-programs.test.mjs` and `python -B .the-way/elements/common/foundation_check.py`, one at a time. Commit by path. Write your report of this turn to `docs/task-cycles/pierwsze-narzedzie/reports/executor-6-report-2.md`, with the sections your method requires, each with `none` where there is nothing; the report file is the input of the cycle's scripts, so write it as a file. Your directory for working copies stays `.runs/executor-6/`; the rule on working copies of the first handoff holds. This computer is low on memory: never the whole suite.
