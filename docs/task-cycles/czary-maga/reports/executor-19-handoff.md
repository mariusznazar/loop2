# Handoff — the executor of slice 19 of the task `czary-maga`

## The delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator. Answers the orchestrator gives are never the human's approval. Ask the human nothing; questions go to the orchestrator in your report (`questions`, `blocked`, `returned`).

## What you make and where
- You make **slice 19** of the plan, a slice of a planned change: variant of `make-change` "a slice, or the retry of a slice". Method: `.the-way/task-cycle/change/SKILL.md` (read it whole) and, for a slice, `.the-way/task-cycle/change/slice.md` (whole). Read `.the-way/task-cycle/change/ui_check.md` before you finish a change that alters what a screen shows, and `.the-way/task-cycle/change/walkthrough.md` before you finish a change that alters behaviour a user sees in the running product (SKILL.md section 3 says when).
- The worktree: `the task's worktree` (branch `task/czary-maga`); work from its root. **The base of this slice: `d8ebcb724677ddf580204d7dbaafc41130b4cbf8`** (the head of the branch now; your commits stand on it). Pinned the-way: the worktree's `.the-way` (`45802dc2`).
- Commit by path (`git add <path> ...`, never `git add -A`, `.` or `commit -a`), English messages in the form of the repository's own (`feat: :sparkles: ...`, `test: :white_check_mark: ...`, `docs: :memo: ...`). Commit before you return; return no uncommitted work. Do the work yourself; dispatch no subagent.
- Your report: `.runs/task-cycles/czary-maga/reports/executor-19-report.md` (its name begins with the role so that the harness does not refuse the write; the file is the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it; if the harness refuses all the same, return the report whole as your answer). Return to the orchestrator the status, the commits, a one-line check result naming what failed or did not run, and the report's path.
- Your directory for working copies: `.runs/executor-19/` of the worktree.
- `cycle.md` and the other files of the record directory (other agents' handoffs, reports, findings) are not yours to read unless this handoff names them.
- **Never run the product's full gate**: not `npm test`, not `npm test -- ...` on many files, not `python -B scripts/test.py` with no file. Your checks are the focused ones of your slice's *Checks* (they run one test file: `npm run build`, then `node scripts/test-node-file.mjs <file>`, or `python -B scripts/test.py <file>`). The worktree has no `node_modules` of its own: link or install as the product's rules give (`AGENTS.md`, `guidelines/coding.md`), in your own directory or in the worktree where a check needs it and git ignores it.
- A command that may run longer than four minutes runs in the background; one not ended 30 minutes after it started is stopped and reported as unfinished.

## The answers of step 4 of the cycle
- Trust boundary: **yes** (`src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`, `assets/icons/**`). Slices that touch those files are reviewed by an agent of their own; check crafted input at the boundary where your slice touches it.
- Irreversible operation: no.
- A reviewed spec exists: `.runs/task-cycles/czary-maga/spec.md`; the foundation entries of the plan are written (commits `58718f34`, `50511556`, `b00bdf42`, before slice 1); the decisions you read are the ones now in the log.
- The tests of earlier slices the plan says it leaves failing stand in the *Goal* of the slice that makes them pass; you decide by a measure on your slice's base (`slice.md`) whether a failing test is your slice's fault.

## Working copies (word for word from the process)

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

## Your section of the plan (word for word from `.runs/task-cycles/czary-maga/plan.md`)

### Slice 19 — two reference programs cast the spells

- **Goal:** At the end of the list of `tests/sim/reference-programs.mjs` stand two programs, written once with reasonable thresholds and none chosen for a result (*To do* 13, Q6; D-427, D-428): one that keeps a well-tended camp of an existing program and casts „Otul” when cold, and one that fights with „Iskra” while its energy lasts, its other rules those of an existing fighting program; both pass the program check. `tests/balance/agreement.test.mjs` gains a map run of each, on a map where it casts, ending alike in the game and in the balance instrument (invariant `instrument-game-agreement`). Where the instrument does not agree, the slice stops and reports the difference: a change of `balance/` is no part of it.
- **Change:** `tests/sim/reference-programs.mjs` · `tests/balance/agreement.test.mjs`
- **Read:** `.runs/task-cycles/czary-maga/task.md:40-40` To do · `.runs/task-cycles/czary-maga/task.md:102-106` Questions to settle · `.runs/task-cycles/czary-maga/task.md:153-153` Context · `foundations/decisions.md:12776-12807` D-427 · D-428 · `foundations/invariants.md:1438-1447` instrument-game-agreement · `foundations/part_map.md:128-139` balance-tools · `guidelines/coding.md` · `guidelines/testing.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run build`, then `node scripts/test-node-file.mjs tests/balance/agreement.test.mjs` · `node scripts/test-node-file.mjs tests/balance/progression.test.mjs` · `node scripts/test-node-file.mjs tests/balance/cli.test.mjs` · `node scripts/test-node-file.mjs tests/sim/acceptance.test.mjs` · `npm run --silent balance -- programs`
- **Depends on:** Slice 18

Rows of the task's *Settlements to record* that the section above names:


## The passages of the task, the spec and the plan your *Read* names (word for word; the file and its lines are the address)

### `.runs/task-cycles/czary-maga/task.md:40-40` To do

```text
13. Na koniec listy programów wzorcowych w `tests/sim/reference-programs.mjs` dochodzą dwa programy, które rzucają czary tego zadania tam, gdzie mogą zmienić wynik mapy — jeden grzeje się Otulem przy zimnie, drugi walczy Iskrą, póki ma energię — pisane raz, z rozsądnymi progami, bez dobierania progów pod wynik (pytanie Q6; D-427, D-428). Program z Otulem bierze stąd zadanie 13.
```

### `.runs/task-cycles/czary-maga/task.md:102-106` Questions to settle

```text
- Q6. Jakimi programami wzorcowymi pomiar gra nowe czary na mapach, które już są w grze? (Pytanie kanoniczne rundy; czyta je zadanie 13.)
  - Answer: a — zadanie 12 dopisuje na koniec listy programy wzorcowe, które rzucają jego czary tam, gdzie mogą zmienić wynik mapy — jeden grzeje się Otulem przy zimnie, drugi walczy Iskrą, póki ma energię — pisane raz, z rozsądnymi progami, bez dobierania progów pod wynik; zadanie 13 bierze program z Otulem stąd, zamiast pisać własny. Koszt podany przy drodze: dwa programy więcej na liście, więc każdy późniejszy pełny pomiar gra i je, i trwa dłużej; cofnięcie tanie. Słaby punkt podany przy drodze: pomiar widzi czary tylko tak, jak rzucają je te dwa programy, z progami, które cykl ustala sam; mapę, którą czary ułatwiają przy innym sposobie rzucania (na przykład Otul zamiast ogniska od początku przejścia albo Iskra tylko na watahę), pomiar przeoczy. Część z dokumentów: kolejność trudności i rozwiązywalność wiążą każdą mapę w grze — D-449: „A number of a map is a requirement of the game only where a decision or an invariant of the foundation names it, for that map or for every map, the order of maps that the decision on how a map may differ from the map that opens it gives and the solving that D-438 gives included.”; D-448, drugi akapit: „A map is harder than the map that opens it: measured with one character on both maps — the one the balance instrument's mode `progression` builds for the map that opens it, from what the maps before that one gave — the best reference program solves a smaller share of its map runs than of those of the map that opens it.”; D-438: „[…] each next map can be solved with what the maps before it gave — practice, items, a better program — with no wait for an earning loop to gather more.” Fakt z kodu (jak produkt jest dziś): pomiar gra programami wzorcowymi z `tests/sim/reference-programs.mjs` (D-427), a żaden z nich nie rzuca dziś czaru poza Płomykiem (`lightFire`, `lightItem`, linie 39–40).
  - Not chosen:
    - c) bez nowych programów: pomiar gra programy, które są dziś, a czary wchodzą do pomiaru dopiero z programem zadania 13 (Otul); Iskry nie mierzy wtedy żadne zadanie projektu — czego brakuje celowi: sprawdzenie, którego wymagają D-448 i D-438, po tym zadaniu nie widzi jego zmiany, więc mapa, którą nowy czar ułatwił bardziej niż mapę, która ją otwiera, wchodzi do gry niezauważona.
  - Source: human — Mariusz, przez doradcę dnia w jego imieniu, 2026-11-29, pakiet rundy, część 3, pozycja 25 = pytanie Q6 rozmowy `.runs/project-refinement/czary-maga.md` repozytorium loop2 (tura 18): „25 a”; brzmienie pokazane: `.runs/project-refinement/kamien-i-tluk.md`, tura 16, pozycja 25; `foundations/decisions.md` przy 71cb1f1c: D-449 pierwszy akapit, D-448 drugi akapit, D-438 pierwszy akapit, D-427 pierwszy akapit; `tests/sim/reference-programs.mjs:39-40` przy 71cb1f1c.
```

### `.runs/task-cycles/czary-maga/task.md:153-153` Context

```text
- Programy wzorcowe, którymi przyrząd balansu mierzy mapy, stoją w `tests/sim/reference-programs.mjs` (D-427); tryb `progression` mierzy każdą mapę gry każdym z nich (`.claude/skills/loop2-balance/SKILL.md`, „Measuring whether each map can be solved with what the maps before it gave”), a etykieta programu w tabeli to jego miejsce na liście (D-428), więc nowe programy stają na jej końcu. Zadanie 13 mierzy Pustkowie programem z Otulem z tego zadania (Mariusz, 2026-11-29, „33 bez weta” na pytanie Q5 rozmowy `mapy-maga.md`, czytane z odpowiedzią „25 a” na pytanie Q6 tutaj).
```

## The foundation entries your *Read* names — each whole, from its heading to the next heading, at the ranges as they stand now

Decisions (`foundations/decisions.md`):

- D-427 — `foundations/decisions.md:12899-12913`
- D-428 — `foundations/decisions.md:12914-12930`

Invariants (`foundations/invariants.md`):

- `instrument-game-agreement` — `foundations/invariants.md:1438-1447`

Other ranges:

- `foundations/part_map.md:128-139` balance-tools

## The guideline files — each whole

- `guidelines/coding.md`
- `guidelines/testing.md`

## Files and ranges of code or tests your *Read* names



## Every file you change — read it whole before you change it

- `tests/sim/reference-programs.mjs`
- `tests/balance/agreement.test.mjs`

## From the orchestrator

- The worktree's root holds `node_modules`, a directory junction to the main checkout's `node_modules` (git ignores it); never remove it recursively (`rmdir node_modules` removes the junction alone).
- Slices 1 and 2 are made (data of the six spells, icons and credits); read the current files, not the plan's older picture of them. Where your slice's section names something an earlier slice already made, adapt to the code and report it in one line (`slice.md`).
- Slice 1 (commits `ca409430`..`32ea4a97`) put the bases of the spells in the data (D-18): fields `spell` on the actions of `src/browser/sim/data/actions.ts` and `lastingWrap.blows` on a branch effect in `src/browser/sim/data/skills.ts` — read them there, never write the number again in code. It also added the six kinds to the union `Action` in `types.ts` and one case of `worldRefusal` in `program.ts` (a reach the build forced; slice 7 adds what remains). Read these files as they stand.
- The two programs are written once, with reasonable thresholds, and none chosen for a result (*To do* 13, Q6; D-427, D-428): do not look at the measurement of the maps to choose them; the measurement is slice 20's. Read how an existing program of the list is written (the camp-keeping one and a fighting one) in `tests/sim/reference-programs.mjs` and make yours from those, adding only the spell rules; both must pass the program check. The label of a program in a table is its place in the list (D-428): yours stand at the end.
- Every new action of a program you use („Otul”, „Iskra”) exists since slices 1 and 7; a rule needs the character to know the action in the program's game (see how the existing programs and `tests/balance/agreement.test.mjs` give the programs a character that knows the actions: the agreement test names what the instrument must give each program).
- `npm run --silent balance -- programs` is the instrument's mode that lists the programs; it is a focused check, not the gate.


## What you return

The report as `.the-way/task-cycle/change/SKILL.md` section 6 gives: status, files changed with line counts, each check as its command and exit code (the failing run of each test written first included, and for each test that fails the result on the slice's base), the own-work check (the requirement of your slice you judge weakest read against the passages above, the check you made, what it showed), the walk of `walkthrough.md` or the sentence that your slice alters no behaviour a user sees, each reach beyond this handoff, each working copy and its removal, **Unread material:** (each file, entry or passage this handoff names that you did not read whole or read in part, with what you read, or `none`), **Searches not found or unclear:** (each, or `none`), every choice with the way rejected and its cost if wrong, problems as observed.
