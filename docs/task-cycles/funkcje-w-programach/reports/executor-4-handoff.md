# Handoff: executor of Slice 4

Method: read .the-way/task-cycle/change/SKILL.md whole and follow it. Your variant: "a slice, or the retry of a slice".
- Report path: .runs/task-cycles/funkcje-w-programach/reports/executor-4-report.md (write the file: the cycle's scripts read it; if the write is refused, return the report whole). Your directory for working copies: .runs/executor-4/
- Base of your slice: 8458ed089
- Worktree (work from its root): the worktree
- Branch: task/funkcje-w-programach
- Frozen task: .runs/task-cycles/funkcje-w-programach/task.md ; plan: .runs/task-cycles/funkcje-w-programach/plan.md (read only the passages this handoff names)
- Spec: none. Base of the task: c5b4d6638777df004ae5c0d52f55e12e76a8ab91
- Answers of step 4: trust boundary yes (saved-game reader, carried-*.ts, program-check.ts, assets/icons, screen-address.ts); irreversible operation no.
- Other files of the record directory (cycle.md, other agents' handoffs and reports) are not yours to read unless named here.
- The person who requested the cycle delegated intermediate choices to the orchestrator. Questions come back to me; ask the human nothing.
- New decisions of this task are numbered D-1140 to D-1159, as the plan's table gives.
- Another cycle merges into main first and raises the saved game's version; do not fetch, merge or push, and change no saved-game shape unless your slice says so.
- Machine limits: never run a whole tests/sim or tests/view directory or the full gate; run only the files your Checks name. Before tests or a build at least 5 GB of memory free, tests in 2 processes; npm ci, builds, tests/quality and larger test batches run in the background through: python .runs/heavy/heavy.py -- <command> ; wait for a result in a loop, not with a fixed sleep. Break code as a probe only together with the test that must catch it. A browser: one at a time, only with at least 6 GB free, headless. Dependencies are installed (npm ci done).
- Do not commit with git add -A or -a: add by path; commit messages in English in the repository's form, ending with the line "Co-Authored-By: Claude <noreply@anthropic.com>".

## Working copies (copied word for word from the cycle's skill)
An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.


## Foundation entries of your Read, at their present ranges (these hold over the plan's ranges)
- `foundations/decisions.md:10479-10495` D-1141
- `foundations/invariants.md:263-272` program-functions-as-rules
- `foundations/decisions.md:15573-15600` D-440
- `foundations/decisions.md:15548-15572` D-439
- `foundations/decisions.md:10406-10426` D-442
- `foundations/decisions.md:11657-11677` D-292
- `foundations/decisions.md:13363-13406` D-334
- `foundations/decisions.md:13407-13463` D-335
- `foundations/decisions.md:12362-12402` D-310
- `foundations/decisions.md:12251-12319` D-308
- `foundations/decisions.md:12320-12361` D-309
- `foundations/decisions.md:10573-10589` D-1147
- `foundations/decisions.md:10159-10177` D-164
- `foundations/decisions.md:11875-11946` D-305

Ranges of code and tests in the section below are those of the task's base; where an earlier slice changed a file, find the passage by its name.

## Answers that bind, given after the plan (the day's advisor deciding for the author, not confirmed by the author)
1. „Rozwiń na reguły” stands off, with a sentence why, where the joined condition would be deeper than the program check takes (D-1143).
2. A function used several times and changed in a map run: the chronicle gives one entry, with the number of the first use.
3. The address of a function on Programy is `#/programy/funkcja/{n}`.
4. A function used only by an ended map run: „Nie usuniesz: używa jej zakończone przejście. Zrób „Zakończ”.” — „Restart” keeps the copy.
5. Where the condition of a use holds and no rule of the function has a holding condition, or the function is empty, the collapsed row looks as a plain rule whose condition does not hold, with no reason.
6. The plaques „teraz” and „potem” stand on the collapsed row, and unfolded on the inner rule.
7. The sentences why a button stands off: „Grupa nie ma reguł.” · „Grupa używa już funkcji, a funkcja nie może używać innej.” · „Grupa ma element, który nie działa w tej wersji gry.” · „Warunek reguły ma element, który nie działa w tej wersji gry.” · „Funkcja ma element, który nie działa w tej wersji gry.” · „Połączony warunek byłby zbyt złożony.”
8. With one program: „Nie usuniesz: używa jej 1 program.”
9. The control that unfolds the row of a function is a small triangle button, as at the folding of a rule group.
(Answers 5-9 are the orchestrator's choices, sent to the advisor; they hold until the advisor changes one.)

## Notes from Slice 3 and its review
`src/browser/sim/program-functions.ts` holds `expandedProgram(program, functions)`, `innerRuleId`, `innerRuleOf`, `functionsOfCopy`; the expansion is remembered per program object, and `fault-marks.ts` compares programs by identity. Gaps Slice 3 left to you: `fault-marks.ts` (`startedFaults`, `judgedNow`) reads the program as written while `game.ts` gives the expanded one to `faultSearch` and `faultsAfterMinute`; add the marks to the comparison of the pair test once they agree; `loop.ts` and `judging.ts` give `programOf` the program as written. An expanded program stored by a loop can hold a condition one joining deeper than a player may write; Slice 13 reads it.

## Your slice (word for word from the plan)

### Slice 4 — everything that reads a program's rules reads the rules of its functions

- **Goal:** What the game says of a program looks inside its functions. The signs of the rules, „Teraz” and „Potem”, the reading of a choice and the marks of a rule that surely will not start are found on the expanded program that `src/browser/sim/program-functions.ts` gives (each function's rules in the place of the use, with composed negative numbers), so a mark stands by the number of the inner rule and is judged with the condition of the use. The same file gains the reading of a whole use: some rule of it can go; the condition of the use does not hold; or it holds and none can go, with the reason of the first rule from the top whose condition holds; and the sum of its counters. An earning loop stores its program already expanded, with new plain numbers, so it plays on a copy that no change of a function reaches and its shape does not change. The judging on twelve seeds plays the program with the functions of the list, and the fingerprint kept with a judging is taken of the expanded program, so a change of a function's rules makes it another one, a change of a name does not, and a program without functions keeps today's fingerprint. The last two checks show that the reference programs, which hold no function, play as before; it is the proof of an unchanged simulation, not a measurement of maps.
- **Change:** `src/browser/sim/program-functions.ts` · `src/browser/sim/run-readouts.ts` · `src/browser/sim/pick-reading.ts` · `src/browser/sim/fault-marks.ts` · `src/browser/sim/loop.ts` · `src/browser/sim/judging.ts` · `src/browser/sim/judging-record.ts` · `tests/sim/program-functions-reading.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/sim/rule-faults.ts` · `src/browser/sim/types.ts:165-265` the program's types · `.runs/task-cycles/funkcje-w-programach/task.md:40-42` To do, items 11 to 13 · `.runs/task-cycles/funkcje-w-programach/task.md:44-44` To do, item 15 · `.runs/task-cycles/funkcje-w-programach/task.md:57-59` Acceptance criteria · Foundation entries, row 2, Foundation entries, row 11, Foundation entries, row 15, Foundation entries, row 17 and Foundation entries, row 19 · `foundations/decisions.md:10165-10176` D-164 · `foundations/decisions.md:11674-11744` D-305 · `foundations/decisions.md:12046-12125` D-308 · `foundations/decisions.md:12127-12175` D-309 · `foundations/decisions.md:12177-12226` D-310 · `foundations/decisions.md:15389-15410` D-439 · `foundations/decisions.md:15412-15436` D-440 · `.claude/skills/loop2-balance/SKILL.md:824-900` A rebuild of the simulation · `tests/sim/program-fixture.mjs` · `tests/sim/fault-marks-fixture.mjs`
- **Model:** same — each reader has to use the same numbers of the inner rules, and one that is missed shows a wrong sign without an error
- **Risk:** none
- **Checks:** written first, failing: `tests/sim/program-functions-reading.test.mjs`; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/sim/program-functions-reading.test.mjs tests/sim/program-functions.test.mjs tests/sim/rule-signs.test.mjs tests/sim/pick-reading.test.mjs tests/sim/fault-marks.test.mjs tests/sim/fault-marks-kept.test.mjs tests/sim/rule-faults.test.mjs tests/sim/rule-faults-reference.test.mjs`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/sim/judging.test.mjs tests/sim/judging-record.test.mjs tests/sim/judging-whole-take.test.mjs tests/sim/loop.test.mjs tests/sim/loop-record.test.mjs tests/sim/waiting-loop.test.mjs tests/sim/catch-up.test.mjs tests/sim/import-cycles.test.mjs tests/view/judging-cache-page.test.mjs`; `python .runs/heavy/heavy.py -- npm run --silent balance -- sweep …` for every reference program on the base and on the change, with the flags the read section gives; `cmp` of each pair of its files, which finds them identical; `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 3 · Foundation entries, row 2, Foundation entries, row 11, Foundation entries, row 15, Foundation entries, row 17 and Foundation entries, row 19

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Użycie funkcji w regule działa tak, jakby reguły funkcji stały w tym miejscu programu, a funkcja niczego nie pamięta między wyborami. — D-1141
- Settlements to record, row 3 — Program zapisany z funkcjami i ten sam program rozwinięty na zwykłe reguły dają przy tym samym ziarnie identyczny przebieg. — program-functions-as-rules
- Settlements to record, row 10 — Zapisana zmiana reguł funkcji kasuje zapamiętane oceny wszystkich programów, które jej używają; zmiana nazwy nie. — D-440
- Settlements to record, row 17 — Reguły funkcji mają numery 3.1.1, 3.1.2 i dalej, a „Teraz”, „Potem” i kronika podają numer reguły ze środka funkcji. — D-292
- Settlements to record, row 22 — Gdy żadna reguła funkcji nie może ruszyć, zwinięty wiersz podaje powód pierwszej od góry reguły, której warunek jest spełniony. — D-310

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — D-1141, what a use of a function in a rule does: as if its rules stood in that place of the program, and it remembers nothing between choices, in a turn of a fight neither — D-1141
- Foundation entries, row 11 — `program-functions-as-rules`: a program written with functions and the same program unfolded into plain rules give at the same seed the same course and result, on a map, in a fight and at the camp; a program with no function is played as written. Check: `tests/sim/program-functions.test.mjs` — program-functions-as-rules
- Foundation entries, row 15 — D-440, D-439 and D-442, a saved change of a function's rules erases the judgings of every program that uses it and raises their content revisions, a change of its name does not; a judging plays a program with its functions — D-440
- Foundation entries, row 17 — D-292, D-334 and D-335, the numbers 3.1.1, 3.1.2, and „Teraz”, „Potem”, the chronicle and the window of the end give the number of the rule inside the function — D-292
- Foundation entries, row 19 — D-310, D-308, D-309 and D-305, the collapsed row gives the reason of the first rule from the top whose condition holds; the rules inside a function carry the signs and the fault mark of a plain rule, judged with the condition of the use, and the mark stands on the collapsed row too — D-310

