# Handoff: executor of Slice 3

Method: read .the-way/task-cycle/change/SKILL.md whole and follow it. Your variant: "a slice, or the retry of a slice".
- Report path: .runs/task-cycles/funkcje-w-programach/reports/executor-3-report.md (write the file: the cycle's scripts read it; if the write is refused, return the report whole). Your directory for working copies: .runs/executor-3/
- Base of your slice: 2e799e9fc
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
- `foundations/decisions.md:10513-10527` D-1143
- `foundations/decisions.md:10558-10572` D-1146
- `foundations/invariants.md:263-272` program-functions-as-rules
- `foundations/glossary.md:71-76` glossary: function
- `foundations/decisions.md:9719-9761` D-23
- `foundations/decisions.md:9833-9852` D-90
- `foundations/decisions.md:9940-9968` D-126
- `foundations/decisions.md:10427-10444` D-990
- `foundations/decisions.md:10445-10463` D-991
- `foundations/decisions.md:10131-10154` D-992
- `foundations/decisions.md:9699-9718` D-20
- `foundations/decisions.md:10159-10177` D-164
- `foundations/decisions.md:10082-10109` D-491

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

## Note from Slice 2
Widening `ProgramRule.action` to `RuleAction` on your base gives compile errors only in the simulation: camp-pick.ts, camp-programs.ts, program-check.ts, understanding.ts, waited-things.ts; code that narrows with a cast or `"kind" in` shows none. `ProgramFunction.rules` allows a use by type, so the program check refuses one inside a function. `src/browser/sim/program-functions.ts` holds the guard `isFunctionUse`.

## Your slice (word for word from the plan)

### Slice 3 — the game plays a program with functions

- **Goal:** The action of a rule may be a use of a function, and a map run and the camp play such a program exactly as the same program with the function's rules in that place. `src/browser/sim/program-functions.ts` gives the expanded program: each rule of the function stands where the using rule stood, its condition the using rule's one joined by „i” with its own, „którykolwiek” entering in a bracket and „Zawsze” gone only where it is the whole condition; a program with no use comes back as the very same object, so that nothing changes for it. A rule inside a use has a number of its own, a negative one composed of the number of the using rule and of the rule in the function and read back only in this file, so it never meets a plain number and two uses never share one; the same file gives from it the using rule and the inner one. The program check refuses a use of a function that is not there or of another kind, a use inside a function, an action or a condition in a camp function that a camp program may not hold (D-992), and numbers too large to compose; the depth a player may write stays as today. A map run takes into its copy the functions its program uses and keeps them as the base; „Restart” takes them again. The copy's program is judged expanded in `src/browser/sim/game.ts`, and the camp expands the saved program with the functions of the list at every choice, so a saved change acts there at once. A rule of a function whose thing lies outside the repertoire, or that the map lacks, is passed over as a plain one. The rules inside a function count for the understanding of things as plain ones do. Counters stand by the number of the inner rule, apart for each use. The test written first plays pairs, a program with functions and its hand-written unfolded twin, on a map, in a fight and at the camp at the same seeds and compares the course; another case shows that a program without functions comes back as the same object. The player cannot make a function before Slice 9.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/program-functions.ts` · `src/browser/sim/game.ts` · `src/browser/sim/program-check.ts` · `src/browser/sim/understanding.ts` · `src/browser/sim/camp-pick.ts` · `src/browser/sim/camp-programs.ts` · `src/browser/sim/waited-things.ts` · `tests/sim/program-functions.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/sim/types.ts:165-265` the program's types · `src/browser/sim/types.ts:899-980` GameState · `src/browser/sim/program.ts:640-759` judgeProgram and the choice · `src/browser/sim/program-lookup.ts` · `.runs/task-cycles/funkcje-w-programach/task.md:30-33` To do, items 1 to 4 · `.runs/task-cycles/funkcje-w-programach/task.md:43-43` To do, item 14 · `.runs/task-cycles/funkcje-w-programach/task.md:46-46` To do, item 17 · `.runs/task-cycles/funkcje-w-programach/task.md:57-59` Acceptance criteria · Foundation entries, rows 1-2, Foundation entries, row 4, Foundation entries, row 7, Foundation entries, rows 11-12 and Foundation entries, rows 24 and 29 · `foundations/decisions.md:9699-9717` D-20 · `foundations/decisions.md:9719-9767` D-23 · `foundations/decisions.md:9951-9977` D-126 · `foundations/decisions.md:10165-10176` D-164 · `foundations/decisions.md:10092-10118` D-491 · `foundations/decisions.md:10417-10428` D-990 · `foundations/decisions.md:10141-10158` D-992 · `foundations/invariants.md:165-174` map-run-repeatability · `foundations/invariants.md:247-261` program-rule-pick · `foundations/invariants.md:363-372` program-closed-lists · `tests/sim/program-fixture.mjs` · `tests/sim/camp-fixture.mjs`
- **Model:** strongest — the composed numbers and the joined conditions carry every later slice, and a slip here changes how a program plays
- **Risk:** trust boundary — the program check, which takes in programs of the saved game
- **Checks:** written first, failing: `tests/sim/program-functions.test.mjs`; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/sim/program-functions.test.mjs tests/sim/program.test.mjs tests/sim/program-rule-pick.test.mjs tests/sim/program-closed-lists.test.mjs tests/sim/program-world-reference.test.mjs tests/sim/program-counts.test.mjs`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/sim/camp-pick.test.mjs tests/sim/camp-programs.test.mjs tests/sim/waiting-loop.test.mjs tests/sim/waited-things.test.mjs tests/sim/map-run-repeatability.test.mjs tests/sim/completed-understanding.test.mjs tests/sim/joined-program.test.mjs tests/sim/import-cycles.test.mjs`; `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 2 · Foundation entries, rows 1-2, Foundation entries, row 4, Foundation entries, row 7, Foundation entries, rows 11-12 and Foundation entries, rows 24 and 29

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Funkcja to nazwana, uporządkowana lista zwykłych reguł, wspólna dla wszystkich postaci; nie ma własnego warunku, nie zawiera grup i nie używa innej funkcji. — D-1140
- Settlements to record, row 2 — Użycie funkcji w regule działa tak, jakby reguły funkcji stały w tym miejscu programu, a funkcja niczego nie pamięta między wyborami. — D-1141
- Settlements to record, row 3 — Program zapisany z funkcjami i ten sam program rozwinięty na zwykłe reguły dają przy tym samym ziarnie identyczny przebieg. — program-functions-as-rules
- Settlements to record, row 5 — „Rozwiń na reguły” zamienia jedno użycie w zwykłe reguły, każda z warunkiem dawnej reguły połączonym „i” z własnym. — D-1143
- Settlements to record, row 11 — Funkcja ma rodzaj, „na mapę” albo „obóz”, i używają jej tylko programy tego rodzaju. — D-1146
- Settlements to record, row 19 — Funkcja to grupa reguł zapisana raz pod nazwą i używana w programach jak czynność. — glossary function

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-1140, what a function is: a named, ordered list of plain program rules, shared by all characters, with no condition of its own, no rule groups and no use of another function; it may be empty — D-1140
- Foundation entries, row 2 — D-1141, what a use of a function in a rule does: as if its rules stood in that place of the program, and it remembers nothing between choices, in a turn of a fight neither — D-1141
- Foundation entries, row 4 — D-1143, „Rozwiń na reguły”: one use becomes plain rules, each with the condition of the old rule joined by „i” with its own, „którykolwiek” in a bracket, „Zawsze” gone only where it is the whole condition; when it stands off, a condition too deep included — D-1143
- Foundation entries, row 7 — D-1146, a function has a kind, „na mapę” or „obóz”, taken from the program whose group it was made of, never changed, and only programs of that kind use it; the closed lists of a camp program hold for a camp function — D-1146
- Foundation entries, row 11 — `program-functions-as-rules`: a program written with functions and the same program unfolded into plain rules give at the same seed the same course and result, on a map, in a fight and at the camp; a program with no function is played as written. Check: `tests/sim/program-functions.test.mjs` — program-functions-as-rules
- Foundation entries, row 12 — glossary „function”: a rule group written once under a name and used in programs as an action — glossary function
- Foundation entries, row 24 — D-23, D-90 and D-126, the action of a rule may be a use of a function, rules stand in functions too, and the repertoire passes over a rule inside a function as over a plain one — D-23
- Foundation entries, row 29 — D-990, D-991 and D-992, a function with a thing the map lacks may be used and its rule is passed over; the kind of a function and the closed lists of the camp — D-990

