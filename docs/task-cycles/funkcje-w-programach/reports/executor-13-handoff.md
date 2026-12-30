# Handoff: executor of Slice 13

Method: read .the-way/task-cycle/change/SKILL.md whole and follow it. Your variant: "a slice, or the retry of a slice".
- Report path: .runs/task-cycles/funkcje-w-programach/reports/executor-13-report.md (write the file: the cycle's scripts read it; if the write is refused, return the report whole). Your directory for working copies: .runs/executor-13/
- Base of your slice: 151967872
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
- `foundations/decisions.md:10653-10667` D-1146
- `foundations/decisions.md:4122-4171` D-206
- `foundations/decisions.md:4506-4528` D-386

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

## The human's sign and the merge
The day's advisor, deciding for the author, gave the sign for Slices 13 and 14: the cook's branch is merged into the task branch (53a70903f, 151967872) and the saved game goes to version 44 now; main follows later, after it takes the cook's work. The merge's report: `.runs/task-cycles/funkcje-w-programach/reports/merge-report.md`. Do not fetch or push.

## The walk
Run it as `.the-way/task-cycle/change/walkthrough.md` gives and `.claude/skills/loop2-play/SKILL.md` says for this product: one browser at a time, headless, only with at least 6 GB of memory free. This is the first slice whose walk may reload the page with a function. End every server you start.

## Your slice (word for word from the plan)

### Slice 13 — the saved game holds functions, version 44

- **Goal:** The saved game keeps the player's functions, so a reload no longer loses them. This slice starts after the human's sign. main's merge is made (the cook's first map, version 43): the new actions, the counter of those fed and the running row are already reconciled for functions. First, before the version rises, the full document of version 43 is written out as `tests/sim/carried-document-43.mjs`, as `tests/sim/carried-document-42.mjs` was, from `DOCUMENT` of the merged fixture. Then `SAVED_GAME_VERSION` is 44 and the reader of the current version takes the merged document, `fed`, `fedStreak` and `longestFedStreak` among it, and beside it the optional `functions` and `nextFunctionId` of the game and `functions` and `baseFunctions` of the copy of a map run, absent in a game that never had a function, so such a document is equal to one of version 43 but for its number. The reader takes `functions: []` beside a `nextFunctionId`: a deletion of the last function, a reset of „Programy” and a function made in a map run leave it (report of Slice 5). It takes a use only of a function that is there and of the program's kind, the rules of a function through `checkStoredFunctionContent` of `src/browser/sim/program-check.ts`, numbers of functions below their counter and names unique among functions. The reader refuses two functions with one number, and `checkFunctionContent` and its stored twin refuse a rule number too large to compose, that is one not below `COMPOSED_NUMBER_BOUND` of `src/browser/sim/program-functions.ts` (review of Slice 3). It takes the composed negative number of a rule inside a use only where the copy holds that use and that rule, in the counters, the kept marks, the starts of rules, the action under way and the turn of a fight. The bound of the depth of a condition stays the player's; nothing expanded with a deeper condition stands in a document except the program of a loop, whose reading takes a condition one joining deeper. The fixture of the current version holds functions, two uses of one among them, as it holds every optional branch. `guidelines/coding-saved-game.md` lists what the reader checks: functions and the composed numbers are added. The cook's tests may hold the version number: of `tests/sim/saved-game-fed.test.mjs`, `tests/sim/saved-game-pieces.test.mjs` and `tests/sim/saved-game-spells.test.mjs` the first holds none, and the other two, with `tests/sim/saved-game-dish.test.mjs`, hold 43; this slice changes the last one, and Slice 14 the two larger ones. So this slice leaves failing `tests/sim/saved-game-pieces.test.mjs` and `tests/sim/saved-game-spells.test.mjs`, and where they need the carrying from version 43 or of functions `tests/sim/carried-fields.test.mjs`, `tests/sim/carried-fields-versions.test.mjs`, `tests/sim/carried-versions.test.mjs`, `tests/sim/carried-save.test.mjs` and `tests/sim/carried-sweep-1.test.mjs` to `tests/sim/carried-sweep-4.test.mjs`; Slice 14 makes each of them pass. `tests/browser/screen-layout.test.mjs` fails since Slice 10 and stays so until Slice 15. The walk reloads the page in a map run with a function changed and unsaved.
- **Change:** `src/browser/sim/saved-game.ts` · `src/browser/sim/program-check.ts` · `tests/sim/saved-game.test.mjs` · `tests/sim/saved-game-fixture.mjs` · `tests/sim/carried-document-43.mjs` · `tests/sim/saved-game-functions.test.mjs` · `tests/sim/saved-game-dish.test.mjs` · `guidelines/coding-saved-game.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `guidelines/coding-saved-game.md` · `src/browser/sim/types.ts:187-297` the program's types · `src/browser/sim/types.ts:946-1030` GameState · `src/browser/sim/program-functions.ts:1-60` the composed numbers · `tests/sim/carried-document-42.mjs:1-12` its head · `tests/sim/saved-game.test.mjs:1-130` head · `tests/sim/saved-game.test.mjs:315-345` the current version and those refused · `tests/sim/saved-game.test.mjs:829-857` another version · `.runs/task-cycles/funkcje-w-programach/task.md:43-43` To do, item 14 · `.runs/task-cycles/funkcje-w-programach/task.md:45-47` To do, items 16 to 18 · Foundation entries, row 7 · `foundations/decisions.md:4122-4170` D-206 · `foundations/decisions.md:4506-4527` D-386 · `foundations/invariants.md:1087-1095` save-version · `foundations/invariants.md:1437-1445` saved-game-reader
- **Model:** strongest — the reader is the boundary for every player's saved game, and what it refuses or lets through costs the player's game
- **Risk:** trust boundary — the reader of the saved game and the program check
- **Checks:** written first, failing: `tests/sim/saved-game-functions.test.mjs`; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/sim/saved-game-functions.test.mjs tests/sim/saved-game.test.mjs tests/sim/saved-game-admitted.test.mjs tests/sim/saved-game-camp.test.mjs tests/sim/saved-game-waiting.test.mjs tests/sim/saved-game-extracted-here.test.mjs tests/sim/saved-game-made-here.test.mjs tests/sim/saved-game-dish.test.mjs tests/sim/saved-game-fed.test.mjs`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/sim/program-functions.test.mjs tests/sim/program-functions-reading.test.mjs tests/sim/function-acts.test.mjs tests/sim/function-copy.test.mjs tests/sim/function-fed.test.mjs tests/sim/program-closed-lists.test.mjs tests/sim/program.test.mjs tests/sim/import-cycles.test.mjs tests/view/state-store.test.mjs`; `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`; `python -B .the-way/elements/common/foundation_check.py`; the walk with a reload in the game
- **Depends on:** Slice 11 · Slice 12 · Foundation entries, row 7

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 11 — Funkcja ma rodzaj, „na mapę” albo „obóz”, i używają jej tylko programy tego rodzaju. — D-1146

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 7 — D-1146, a function has a kind, „na mapę” or „obóz”, taken from the program whose group it was made of, never changed, and only programs of that kind use it; the closed lists of a camp program hold for a camp function — D-1146

