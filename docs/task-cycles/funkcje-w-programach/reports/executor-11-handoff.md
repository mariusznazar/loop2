# Handoff: executor of Slice 11

Method: read .the-way/task-cycle/change/SKILL.md whole and follow it. Your variant: "a slice, or the retry of a slice".
- Report path: .runs/task-cycles/funkcje-w-programach/reports/executor-11-report.md (write the file: the cycle's scripts read it; if the write is refused, return the report whole). Your directory for working copies: .runs/executor-11/
- Base of your slice: da505253e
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
- `foundations/decisions.md:10543-10557` D-1145
- `foundations/decisions.md:10159-10177` D-164
- `foundations/decisions.md:10286-10311` D-171
- `foundations/decisions.md:10622-10637` D-1150
- `foundations/decisions.md:10312-10329` D-172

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

## Notes from earlier slices
Slice 5: `function-copy.ts` `saveOutcome(copy, programs, functions)` gives `changes` (other programs a save changes), `lost` (fixes lost) and `outside` (functions changed outside the map run, `replaced` where the save replaces that change). Slices 9 and 10: `function-picks.ts`, `function-list.tsx`, `program-head.tsx` (`NameField`). `ProgramPanelView` and `RulePanelView` stand near the 200-line limit of a function.

## The walk
Run it as `.the-way/task-cycle/change/walkthrough.md` gives and `.claude/skills/loop2-play/SKILL.md` says for this product: one browser at a time, headless, only with at least 6 GB of memory free. Never reload the page once a function exists. Slices 9 and 10 made their games by PUT of a saved state through `/api/saved-game` before any function existed. End every server you start. Screenshots shown to the human go where `.the-way/task-cycle/change/ui_check.md` says.

## Your slice (word for word from the plan)

### Slice 11 — the sentences at the save, at „od nowa” and on the send card

- **Goal:** What a save does to functions is said where the player saves. Beside „Zapisz w programie” in a map run, and in the question of „Zakończ”, stands which other programs change too, and nothing where there are none; that a fix of a function the program no longer uses will be lost; and, as D-172 says of a program, that a function named there was changed outside the map run, with the words that the save replaces those changes only where the function was changed in the map run too. The facts come from `src/browser/sim/function-copy.ts`; the new `src/browser/view/function-save-lines.tsx` words them. The window „Zacznij od nowa” says that „Programy” removes the functions with the programs, and that the map run and the loops go on with their copies. The send card and the bar of the map page on a phone find the rules the character will not carry out on the expanded program, so a rule inside a function is named with its own number. Where the last rule of a group is an unfolded function, the line of the drag „tu wyląduje” at the end of the group stands after the inner rows, not between the use and them (`src/browser/view/rule-drag.ts`). The rule of `guidelines/styleguide-browser-view.md` that the mark is the only button of a rule's row holds for a plain rule; the row of a function has its unfold button: say so. The walk saves a changed function in a program with another user, saves as a new program, discards, ends a map run with unsaved changes and opens the send card with a program whose function holds a rule outside the repertoire.
- **Change:** `src/browser/view/send-card.tsx` · `src/browser/view/function-save-lines.tsx` · `src/browser/view/program-head.tsx` · `src/browser/view/end-question.tsx` · `src/browser/view/start-anew-lines.ts` · `src/browser/view/maps-phone-bar.tsx` · `src/browser/view/rule-drag.ts` · `guidelines/styleguide-browser-view.md` · `src/browser/program-functions.css` · `tests/view/function-save-lines.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `.claude/skills/loop2-play/SKILL.md:1-115` Start the game, Operate the game with Playwright CLI · `src/browser/view/send-card.tsx:195-290` UnusableRulesPart, PickedLines · `src/browser/sim/unusable-rules.ts` · `.runs/task-cycles/funkcje-w-programach/task.md:42-42` To do, item 13 · `.runs/task-cycles/funkcje-w-programach/task.md:48-49` To do, items 19 to 20 · `.runs/task-cycles/funkcje-w-programach/task.md:52-52` To do, item 23 · Foundation entries, row 6, Foundation entries, row 13, Foundation entries, rows 20-21 and Foundation entries, row 26 · `foundations/decisions.md:10300-10320` D-172
- **Model:** same — the class below the orchestrator's holds too little for a slice that reads about 140 000 tokens and then has to make its change (orchestrator, plan review)
- **Risk:** none
- **Checks:** written first, failing: `tests/view/function-save-lines.test.mjs`; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/view/function-save-lines.test.mjs tests/view/end-question.test.mjs tests/view/start-anew-window.test.mjs tests/view/program-copy.test.mjs tests/view/unusable-rules-card.test.mjs tests/view/send-card.test.mjs tests/view/page-reset-scope.test.mjs`; `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`; the walk of the Goal in the game, in the computer layout and in the phone layout at a width of 360 px, on a game made in the walk and never reloaded, since a saved game holds functions only from Slice 13
- **Depends on:** Slice 10 · Foundation entries, row 6, Foundation entries, row 13, Foundation entries, rows 20-21 and Foundation entries, row 26

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 7 — Zmiana funkcji zrobiona w trakcie przejścia działa tylko w tym przejściu, dopóki gracz nie zapisze programu; przy zapisie stoi, które inne programy też się zmienią. — D-164
- Settlements to record, row 8 — „Zapisz jako nowy program” i zachowanie programu „(z wyprawy)” tworzą nowe funkcje ze zmienionych, a stare funkcje i programy zostają nietknięte. — D-1145
- Settlements to record, row 20 — Poprawka funkcji, której program po zmianach już nie używa, przepada przy zapisie, a zdanie przy przycisku o tym mówi. — D-164
- Settlements to record, row 23 — Funkcja zmieniona tylko na ekranie Programy pozostaje wspólna także przy „Zapisz jako nowy program”. — D-171
- Settlements to record, row 24 — „Programy” w oknie „Zacznij od nowa” usuwa też funkcje, a przejście i pętle grają dalej na swoich kopiach. — D-1150

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 6 — D-1145, „Zapisz jako nowy program” and the keeping of a program „(z wyprawy)” make new functions of the changed ones, and the old functions and programs stay as they were — D-1145
- Foundation entries, row 13 — D-164, a change of a function made in a map run acts in that map run alone until the program is saved, the save says which other programs change too; a fix of a function the program no longer uses is lost at the save, and a sentence says so — D-164
- Foundation entries, row 20 — D-171, a change of a function is an unsaved change; a function changed only on Programy stays shared after „Zapisz jako nowy program” — D-171
- Foundation entries, row 21 — D-402, „Programy” of „Zacznij od nowa” removes the functions too, and the map run and the loops go on with their copies — D-402
- Foundation entries, row 26 — D-172, the sentence on a function changed outside the map run — D-172

