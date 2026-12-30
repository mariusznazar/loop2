# Handoff: executor of Slice 14

Method: read .the-way/task-cycle/change/SKILL.md whole and follow it. Your variant: "a slice, or the retry of a slice".
- Report path: .runs/task-cycles/funkcje-w-programach/reports/executor-14-report.md (write the file: the cycle's scripts read it; if the write is refused, return the report whole). Your directory for working copies: .runs/executor-14/
- Base of your slice: d412e4412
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
- `foundations/decisions.md:10638-10652` D-1145
- `foundations/decisions.md:4122-4171` D-206
- `foundations/decisions.md:4506-4528` D-386
- `foundations/decisions.md:4630-4650` D-546
- `foundations/decisions.md:10190-10210` D-547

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

## The merge and notes from Slice 13
The cook's branch is merged into the task branch and the saved game is version 44; main follows later. Do not fetch or push. Slice 13 (report `.runs/task-cycles/funkcje-w-programach/reports/executor-13-report.md`, its Choices): a composed number outside the counters is checked by its form only; names of functions are unique on the list, not in a copy; `functions` goes with `nextFunctionId`, and in a copy with `baseFunctions`; a loop's program is read by `checkStoredLoopProgram`. The „completed” document of `tests/sim/saved-game-documents.mjs` keeps a changed function in its copy. `tests/sim/saved-game.test.mjs`, table `DOCUMENT_OF_VERSION`, ends at version 40.

## The walk
Run it as `.the-way/task-cycle/change/walkthrough.md` gives and `.claude/skills/loop2-play/SKILL.md` says for this product: one browser at a time, headless, only with at least 6 GB of memory free. End every server you start.

## Your slice (word for word from the plan)

### Slice 14 — older saved games enter without a loss, and a lost function says its name

- **Goal:** Slice 13 raised the version to 44, with the optional `functions` and `nextFunctionId` in the game and `functions` and `baseFunctions` in the copy of a map run, and with the full document of version 43 in `tests/sim/carried-document-43.mjs`. This slice carries every older version in: a document without functions gets none and loses nothing. A function that cannot be read leaves in each rule that used it the gone part „nie działa w tej wersji: {nazwa}”, in saved programs, in the copy and in its base, and the function goes from the list; a gone element inside a function that can be read stays there as in a program. The program „(z wyprawy)” kept from a closed map run takes the changed functions as new ones with the first free „(n)”, or every used one the list lacks, and the old ones stay: `withCopyKept` of `src/browser/sim/carried-save.ts` calls `keepCopy` without the player's functions: pass them, and keep the list it gives back. The entries D-206, D-546 and D-547 say it: Foundation entries, rows 22-23; D-386 gains a sentence on functions where it lists what the load admits. A former name of an action or a thing reaches the rules of functions too and is changed before they are read; the merge brought no new name for „Kopnij w łapę”. The merge left the pick's groups, the icons and `#1f5f66` free for „Funkcje”; what concerns fights in the task's list belongs to the task of the fight. Of the tests that Slice 13 left failing `tests/sim/saved-game-pieces.test.mjs` and `tests/sim/saved-game-spells.test.mjs` take the number 44, 43 joining the versions they refuse, and `tests/sim/carried-fields.test.mjs`, `tests/sim/carried-fields-versions.test.mjs`, `tests/sim/carried-versions.test.mjs`, `tests/sim/carried-save.test.mjs` and `tests/sim/carried-sweep-1.test.mjs` to `tests/sim/carried-sweep-4.test.mjs` pass through the carrying. The walk loads a game saved on main and finds its programs whole.
- **Change:** `src/browser/sim/carried-programs.ts` · `src/browser/sim/carried-save.ts` · `src/browser/sim/carried-outings.ts` · `tests/sim/carried-fields-fixture.mjs` · `tests/sim/carried-fields-43.test.mjs` · `tests/sim/carried-versions.test.mjs` · `tests/sim/carried-functions.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` · `tests/sim/saved-game-spells.test.mjs` · `foundations/decisions.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `guidelines/coding-saved-game.md` · `src/browser/sim/kept-copy.ts` · `src/browser/sim/function-copy.ts` · `src/browser/sim/carried-closing.ts:183-272` the programs of outings · `tests/sim/carried-fields-42.test.mjs` · `tests/sim/carried-fields-versions.test.mjs` · `tests/sim/saved-game-pieces.test.mjs:276-312` a document of version 13 · `.runs/task-cycles/funkcje-w-programach/task.md:45-45` To do, item 16 · `.runs/task-cycles/funkcje-w-programach/task.md:48-48` To do, item 19 · `.the-way/guidelines/prose.md` · `.the-way/elements/decisions/skill/SKILL.md` · Foundation entries, row 6 and Foundation entries, rows 22-23 · `foundations/decisions.md:4122-4170` D-206 · `foundations/decisions.md:4506-4527` D-386 · `foundations/decisions.md:4630-4649` D-546 · `foundations/decisions.md:10190-10208` D-547 · `foundations/invariants.md:1087-1095` save-version · `foundations/invariants.md:1437-1445` saved-game-reader
- **Model:** strongest — every older game of the player passes here once, and a loss is not seen until it is saved over
- **Risk:** trust boundary — the reader of older saved games
- **Checks:** written first, failing: `tests/sim/carried-functions.test.mjs` and `tests/sim/carried-fields-43.test.mjs`; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/sim/carried-functions.test.mjs tests/sim/carried-fields-43.test.mjs tests/sim/carried-fields-versions.test.mjs tests/sim/carried-fields.test.mjs tests/sim/carried-versions.test.mjs tests/sim/carried-programs.test.mjs tests/sim/carried-outings.test.mjs tests/sim/carried-save.test.mjs`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/sim/carried-sweep-1.test.mjs tests/sim/carried-sweep-2.test.mjs tests/sim/carried-sweep-3.test.mjs tests/sim/carried-sweep-4.test.mjs tests/sim/saved-game-pieces.test.mjs tests/sim/saved-game-spells.test.mjs tests/sim/kept-copy.test.mjs tests/sim/closed-outings.test.mjs tests/sim/gone-parts.test.mjs tests/sim/former-names.test.mjs tests/view/page-carried-save.test.mjs`; `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`; `python -B .the-way/elements/common/foundation_check.py`; the walk with a game of main
- **Depends on:** Slice 13 · Foundation entries, row 6 and Foundation entries, rows 22-23

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 8 — „Zapisz jako nowy program” i zachowanie programu „(z wyprawy)” tworzą nowe funkcje ze zmienionych, a stare funkcje i programy zostają nietknięte. — D-1145
- Settlements to record, row 18 — Funkcja, której nie da się odczytać ze starszego zapisu, zostawia w regule element „nie działa w tej wersji: {nazwa}”. — no entry

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 6 — D-1145, „Zapisz jako nowy program” and the keeping of a program „(z wyprawy)” make new functions of the changed ones, and the old functions and programs stay as they were — D-1145
- Foundation entries, row 22 — D-547, a function that cannot be read from an older saved game leaves in the rule „nie działa w tej wersji: {nazwa}” — D-547
- Foundation entries, row 23 — D-206 and D-546, functions are carried from an older version, and the changed ones stay with the program „(z wyprawy)” as new functions — D-206

