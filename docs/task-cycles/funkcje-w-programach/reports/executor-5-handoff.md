# Handoff: executor of Slice 5

Method: read .the-way/task-cycle/change/SKILL.md whole and follow it. Your variant: "a slice, or the retry of a slice".
- Report path: .runs/task-cycles/funkcje-w-programach/reports/executor-5-report.md (write the file: the cycle's scripts read it; if the write is refused, return the report whole). Your directory for working copies: .runs/executor-5/
- Base of your slice: b97ce3007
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
- `foundations/decisions.md:10464-10478` D-1140
- `foundations/decisions.md:10479-10495` D-1141
- `foundations/decisions.md:10496-10512` D-1142
- `foundations/decisions.md:10513-10527` D-1143
- `foundations/decisions.md:10528-10542` D-1144
- `foundations/decisions.md:10543-10557` D-1145
- `foundations/decisions.md:10558-10572` D-1146
- `foundations/glossary.md:71-76` glossary: function
- `foundations/decisions.md:10159-10177` D-164
- `foundations/decisions.md:6451-6482` D-131
- `foundations/decisions.md:15573-15600` D-440
- `foundations/decisions.md:15548-15572` D-439
- `foundations/decisions.md:10406-10426` D-442
- `foundations/decisions.md:10286-10311` D-171
- `foundations/decisions.md:10622-10637` D-1150
- `foundations/decisions.md:10178-10194` D-165
- `foundations/decisions.md:10195-10216` D-166
- `foundations/decisions.md:10250-10270` D-169
- `foundations/decisions.md:4950-4991` D-281
- `foundations/decisions.md:10232-10249` D-168
- `foundations/decisions.md:10312-10329` D-172
- `foundations/decisions.md:4565-4585` D-402
- `foundations/decisions.md:12032-12044` D-987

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

## Notes from earlier slices and reviews
`src/browser/sim/program-functions.ts` holds `expandedProgram`, `plainProgram`, `innerRuleId`, `innerRuleOf`, `functionsOfCopy`, `useJudgement`, `useCount`, `COMPOSED_NUMBER_BOUND`. `program-check.ts`: `checkProgram(..., programKind, functions)`, `checkFunctionContent`, `checkStoredFunctionContent`; the last two take rule numbers too large to compose (review of Slice 3, Minor): refuse them in the acts you write. Gaps left to you by Slice 3: `programs.ts` (`withCopyProgram`, `switchProgram`, `saveCopyAsNewProgram`, `discardCopyChanges`, `editProgram`) knows nothing of functions; an edit of the copy loses the counts of inner rules; `setProgram` in a map run takes only uses of functions the copy already holds.

## Your slice (word for word from the plan)

### Slice 5 — the acts on a function and the save of a map run with functions

- **Goal:** Every act of the player on a function exists in the simulation; the screens call them from Slice 8 on. `src/browser/sim/function-acts.ts` makes a function from a group (its rules move, the group stays with „Zawsze” and one rule, the old condition of the group → the function, a taken name gets the first free „(n)”), says why it may not (the group is empty, holds a use of a function already, or holds an element that does not work in this version), unfolds one use into plain rules with new numbers and says why it may not (a gone element in the condition or the function, or a condition deeper than the program check takes), changes the rules of a function of the list, renames it by the rules of the names of programs among functions, tells its users with the numbers of the using rules, and deletes it unless a saved program, the copy of the map run or its base uses it. A saved change of its rules raises the content revision of every program that uses it, a change of its name raises none, and neither touches the map run or a loop. `src/browser/sim/function-copy.ts` holds what the copy of a map run does: a function made in the map run stands in the copy alone; one picked from the list enters the copy and its base in the version saved then; a change in the map run changes every use, counts as an unsaved change and zeroes progress as a change of a rule does, and a changed condition of the using rule zeroes the counters of its use; „Porzuć zmiany” gives back the base and drops functions made there. „Zapisz w programie” writes the program and only the functions that differ from the base and are still used, a new one with the first free „(n)”; „Zapisz jako nowy program” and the program „(z wyprawy)” make new functions of the changed ones, or of every used one that the list no longer holds, and leave one changed only on Programy shared in its new version. The file also answers for Slice 11: which other programs a save changes, which fixes it loses, which functions changed outside the map run. „Programy” of „Zacznij od nowa” removes the functions; „Mapy” and „Postacie” do not. `function-copy.ts` imports nothing from `src/browser/sim/programs.ts` and takes the choice of a free name as a parameter.
- **Change:** `src/browser/sim/function-acts.ts` · `src/browser/sim/function-copy.ts` · `src/browser/sim/programs.ts` · `src/browser/sim/kept-copy.ts` · `src/browser/sim/reset-scope.ts` · `src/browser/sim/game.ts` · `guidelines/coding-simulation-module.md` · `tests/sim/function-acts.test.mjs` · `tests/sim/function-copy.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · src/browser/sim/program-functions.ts, made in Slices 2 to 4 · `src/browser/sim/program-check.ts` · `src/browser/sim/program-lookup.ts` · `src/browser/sim/types.ts:165-265` the program's types · `.runs/task-cycles/funkcje-w-programach/task.md:34-35` To do, items 5 to 6 · `.runs/task-cycles/funkcje-w-programach/task.md:37-39` To do, items 8 to 10 · `.runs/task-cycles/funkcje-w-programach/task.md:43-44` To do, items 14 to 15 · `.runs/task-cycles/funkcje-w-programach/task.md:47-49` To do, items 18 to 20 · `.runs/task-cycles/funkcje-w-programach/task.md:52-52` To do, item 23 · `.runs/task-cycles/funkcje-w-programach/task.md:223-246` Settlements to record · Foundation entries, rows 1-7, Foundation entries, rows 12-15, Foundation entries, rows 20-21 and Foundation entries, row 25 · `foundations/decisions.md:6453-6481` D-131 · `foundations/decisions.md:10165-10176` D-164 · `foundations/decisions.md:10178-10189` D-165 · `foundations/decisions.md:10226-10242` D-168 · `foundations/decisions.md:10244-10259` D-169 · `foundations/decisions.md:10276-10298` D-171 · `foundations/decisions.md:10300-10320` D-172 · `foundations/decisions.md:4565-4584` D-402 · `foundations/decisions.md:15412-15436` D-440 · `foundations/decisions.md:10398-10415` D-442 · `foundations/decisions.md:11831-11842` D-987 · `foundations/invariants.md:877-885` streak-program-change · `foundations/invariants.md:887-895` saved-program-edit · `tests/sim/program-fixture.mjs`
- **Model:** strongest — the save, the discard and the new program have to agree on one base, and a slip changes other programs of the player without a sign
- **Risk:** none
- **Checks:** written first, failing: `tests/sim/function-acts.test.mjs` and `tests/sim/function-copy.test.mjs`; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/sim/function-acts.test.mjs tests/sim/function-copy.test.mjs tests/sim/program-functions.test.mjs tests/sim/copy.test.mjs tests/sim/copy-save.test.mjs tests/sim/copy-actions.test.mjs tests/sim/saved-program-edit.test.mjs tests/sim/streak-program-change.test.mjs`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/sim/program-list.test.mjs tests/sim/kept-copy.test.mjs tests/sim/reset-scope.test.mjs tests/sim/content-revision.test.mjs tests/sim/program-counts.test.mjs tests/sim/import-cycles.test.mjs tests/view/program-copy.test.mjs`; `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`; `python -B -m unittest discover -s tests/quality -p "test_guideline_tables.py"`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 4 · Foundation entries, rows 1-7, Foundation entries, rows 12-15, Foundation entries, rows 20-21 and Foundation entries, row 25

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Funkcja to nazwana, uporządkowana lista zwykłych reguł, wspólna dla wszystkich postaci; nie ma własnego warunku, nie zawiera grup i nie używa innej funkcji. — D-1140
- Settlements to record, row 2 — Użycie funkcji w regule działa tak, jakby reguły funkcji stały w tym miejscu programu, a funkcja niczego nie pamięta między wyborami. — D-1141
- Settlements to record, row 4 — „Zrób z tego funkcję” zamienia reguły grupy w funkcję, a grupa zostaje z warunkiem „Zawsze” i jedną regułą: dawny warunek → funkcja. — D-1142
- Settlements to record, row 5 — „Rozwiń na reguły” zamienia jedno użycie w zwykłe reguły, każda z warunkiem dawnej reguły połączonym „i” z własnym. — D-1143
- Settlements to record, row 6 — Funkcji, której używa zapisany program albo trwające przejście, nie da się usunąć. — D-1144
- Settlements to record, row 7 — Zmiana funkcji zrobiona w trakcie przejścia działa tylko w tym przejściu, dopóki gracz nie zapisze programu; przy zapisie stoi, które inne programy też się zmienią. — D-164
- Settlements to record, row 8 — „Zapisz jako nowy program” i zachowanie programu „(z wyprawy)” tworzą nowe funkcje ze zmienionych, a stare funkcje i programy zostają nietknięte. — D-1145
- Settlements to record, row 9 — Zmiana reguł funkcji w przejściu zeruje postęp jak zmiana reguły, a zmiana zapisana poza przejściem go nie zeruje. — D-131
- Settlements to record, row 10 — Zapisana zmiana reguł funkcji kasuje zapamiętane oceny wszystkich programów, które jej używają; zmiana nazwy nie. — D-440
- Settlements to record, row 11 — Funkcja ma rodzaj, „na mapę” albo „obóz”, i używają jej tylko programy tego rodzaju. — D-1146
- Settlements to record, row 19 — Funkcja to grupa reguł zapisana raz pod nazwą i używana w programach jak czynność. — glossary function
- Settlements to record, row 20 — Poprawka funkcji, której program po zmianach już nie używa, przepada przy zapisie, a zdanie przy przycisku o tym mówi. — D-164
- Settlements to record, row 23 — Funkcja zmieniona tylko na ekranie Programy pozostaje wspólna także przy „Zapisz jako nowy program”. — D-171
- Settlements to record, row 24 — „Programy” w oknie „Zacznij od nowa” usuwa też funkcje, a przejście i pętle grają dalej na swoich kopiach. — D-1150

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-1140, what a function is: a named, ordered list of plain program rules, shared by all characters, with no condition of its own, no rule groups and no use of another function; it may be empty — D-1140
- Foundation entries, row 2 — D-1141, what a use of a function in a rule does: as if its rules stood in that place of the program, and it remembers nothing between choices, in a turn of a fight neither — D-1141
- Foundation entries, row 3 — D-1142, „Zrób z tego funkcję”: the rules of the group become the function under the group's name or the first free „(n)”, the group stays with „Zawsze” and one rule, the old condition of the group → the function; when it stands off — D-1142
- Foundation entries, row 4 — D-1143, „Rozwiń na reguły”: one use becomes plain rules, each with the condition of the old rule joined by „i” with its own, „którykolwiek” in a bracket, „Zawsze” gone only where it is the whole condition; when it stands off, a condition too deep included — D-1143
- Foundation entries, row 5 — D-1144, a function that a saved program or the map run uses is not deleted: „Usuń” stands off with „Nie usuniesz: używają jej 2 programy.”, an ended map run says its own sentence, an earning loop does not count — D-1144
- Foundation entries, row 6 — D-1145, „Zapisz jako nowy program” and the keeping of a program „(z wyprawy)” make new functions of the changed ones, and the old functions and programs stay as they were — D-1145
- Foundation entries, row 7 — D-1146, a function has a kind, „na mapę” or „obóz”, taken from the program whose group it was made of, never changed, and only programs of that kind use it; the closed lists of a camp program hold for a camp function — D-1146
- Foundation entries, row 12 — glossary „function”: a rule group written once under a name and used in programs as an action — glossary function
- Foundation entries, row 13 — D-164, a change of a function made in a map run acts in that map run alone until the program is saved, the save says which other programs change too; a fix of a function the program no longer uses is lost at the save, and a sentence says so — D-164
- Foundation entries, row 14 — D-131, a change of a function's rules in the map run zeroes progress as a change of a rule does, one saved outside the map run does not — D-131
- Foundation entries, row 15 — D-440, D-439 and D-442, a saved change of a function's rules erases the judgings of every program that uses it and raises their content revisions, a change of its name does not; a judging plays a program with its functions — D-440
- Foundation entries, row 20 — D-171, a change of a function is an unsaved change; a function changed only on Programy stays shared after „Zapisz jako nowy program” — D-171
- Foundation entries, row 21 — D-402, „Programy” of „Zacznij od nowa” removes the functions too, and the map run and the loops go on with their copies — D-402
- Foundation entries, row 25 — D-165, D-166, D-169 and D-281, the number of a function, the list „Funkcje” and the function on the right, its name against the names of functions, its address `#/programy/funkcja/{n}` — D-165

