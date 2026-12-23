# Handoff — executor of slice 14

You are the executor of one slice of a planned change. The person who requested this cycle has delegated intermediate choices to the orchestrator; send questions to the orchestrator, never to the human.

- Worktree (work from its root): `the worktree of the task`, branch `task/zapisy-miedzy-wersjami`.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant is "a slice, or the retry of a slice".
- Frozen task: `.runs/task-cycles/zapisy-miedzy-wersjami/task.md` (the passages your slice needs are copied below; you do not open the plan).
- Report path: `.runs/task-cycles/zapisy-miedzy-wersjami/reports/executor-14-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-14/`
- Commit by path on the branch, messages in English in the manner of `git log`. Do not push.
- Node tests run one run at a time: never start two test commands at once, and run your focused checks only, never the whole gate (`npm test` with no file) and no full `progression` measurement.
- Before you commit, run `npx prettier --check` and `npx eslint` on the files you changed; the whole gate fails on either.
- Trust boundary: yes for the load of a saved game state, the reader and `src/server/**`. No operation that cannot be undone.
- The other files of the record directory are not yours to read.

## Your slice, copied from the plan

### Slice 14 — the unsaved changes of a copy kept as a program

- **Goal:** `src/browser/sim/kept-copy.ts` takes the list of programs, the next number and the copy of a run and
  gives the list with or without one new program, and the name it got. It adds one exactly where the
  game's own measure, `copyHasUnsavedChanges`, says that the copy has unsaved changes: the measure is
  split so that it can be asked of a list and a copy with no run around them, with no change for its
  callers. The new program stands last, under the next number, at content revision 0, with the content
  of the copy; its source stays untouched and no character's choice moves. Its name is „{name} (z
  wyprawy)”, where {name} is the name of the copy's program, or the name it had when it was deleted,
  or, with none readable, the name of a new program; a taken name is numbered as D-169 gives, through
  `appendPrograms`, whose comment stops naming a previous save. The unit serves the reader of Slice 18
  and the reset of Slice 23. The first case: a copy that differs from its base adds „Las (z wyprawy)”,
  and one equal to its program adds nothing. The test carries `decision:` lines of Foundation entries,
  rows 6, 7 and 31. The five cases of `appendPrograms` in `tests/sim/program-list.test.mjs` stop citing D-401 and the removed clause of D-169, and cite what their entries say now. The two comments of programs.ts that speak of „a pulled or a copied program” stop naming the pull, which is gone. The comments of appendPrograms (programs.ts, about lines 231 and 256) no longer speak of the programs of a previous save or a pulled program; they say who calls it now.
- **Change:** `src/browser/sim/kept-copy.ts` · `src/browser/sim/programs.ts` · `tests/sim/kept-copy.test.mjs` · `stryker.config.json` · `tests/sim/program-list.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/sim/types.ts` · `tests/sim/program-list.test.mjs` · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:169-172` Numbers · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:186-199` The unsaved changes of the copy · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:145-150` Q15 · `foundations/decisions.md:9741-9760` D-169 · `foundations/decisions.md:9833-9865` D-173 · `foundations/invariants.md:867-875` copy-save · Foundation entries, rows 6, 7 and 31
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/kept-copy.test.mjs` · `npm test -- tests/sim/program-list.test.mjs` · `npm test -- tests/sim/copy.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slices 6 and 13 · Foundation entries, rows 6, 7 and 31

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 4 — Wyprawa i pętle trwające w chwili przeniesienia kończą się: wyposażenie wraca do postaci, plecak idzie do skrzynki, a wprawa czekająca w pętli jest wypłacona. — entry: D-546

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 6 — D-169 — the name „{name} (z wyprawy)” and the numbering of a carried program — D-169
- Foundation entries, row 7 — D-173 — an outing closed by carrying or a reset asks nothing — D-173
- Foundation entries, row 31 — Outings — a carried run and loops end; what returns, what is paid, the order of room in the chest, an unsettled end, the program kept from the copy — entry: D-546

## Current ranges of the foundation entries

These hold where they differ from the ranges in the copied section. Read each whole.

- `foundations/decisions.md:9759-9781` D-169
- `foundations/decisions.md:9853-9888` D-173
- `foundations/invariants.md:867-876` copy-save
- `foundations/decisions.md:4470-4488` D-546

## Passages the slice's Read names

### From `spec.md`, lines 169-172

- **Numbers.** A value may pass its own check and still not bear being added to, so these rules hold everywhere the reader reckons, and the first one also in the closing of outings and the kept copy when a reset uses them:
  - *A sum* — practice paid from a loop or a run, counts of an item or of a trip position put together, pieces put into the chest — that would pass the largest safe integer stops at it. Nothing is named as lost: no player reaches such a number by playing.
  - *A number that hands out the next one* — of a character, of a program, and the two counters — is readable only up to 2^52. A greater one counts as unreadable: the thing gets the next free number, and the counter is reckoned from the numbers in use. The document's size bounds how many numbers the reader can give, so the next one is always safe.
  - A moment of the resurrection's clock from which the next one cannot be reckoned as a safe integer counts as unreadable.

### From `spec.md`, lines 186-199

#### The unsaved changes of the copy

The task's Q15 settles it: they are kept as a new program „{name} (z wyprawy)”.

- **When.** A manual run is closed by carrying, or by a reset with „Mapy” or „Postacie” and without „Programy”, whether it was going on or had ended, since the copy can be edited after a death too. With „Programy” ticked as well, the copy goes with the programs. „Programy” alone leaves the run and its copy.
- **What counts as unsaved.** The game's own measure (`copyHasUnsavedChanges`): the copy differs from the content it was last taken from or saved into, or its program is no longer on the list. A copy that equals what its program holds at the closing adds nothing. In carrying, the copy, its base and the program are compared after the reader has read all three, so a gone or renamed element alone is no change. A program lost by the reader is no longer on the list, so a readable copy of it is kept.
- **The new program** stands at the end of the list under the next number, at content revision 0, with the content of the copy; gone parts stand in it as in any program. Its source program stays untouched, and no character's choice moves to it.
- **Its name** is the name of the copy's program, or the name that program had when it was deleted, with „ (z wyprawy)”; where that is taken, it is numbered as D-169 gives. With no readable name the name of a new program stands in for {name}.
- **Limits.** The game limits neither the length of a program's name (D-169) nor the number of programs, and the numbers cannot run out: carrying follows the rule of *Numbers*, and in a reset only a save the player crafted could hold a counter at the bound, which then fails as every new program of that game does today. The save's size does not stop it either: the document already held the copy and its base beside the run, and all but the copy goes. So no case is left today in which the program cannot be added, and no sentence is built for one. A change that brings such a limit adds the sentence that Q15 asks for: the notice says so plainly and the source program stays untouched.
- **An unreadable copy** is lost and named in „Przepadło” under the name it would have had. An unreadable base counts as a difference.
- **What the player reads.** The notice after carrying, and the sentence after the reset, name the new program. Before a reset with „Mapy” or „Postacie” and without „Programy”, the window says that the unsaved changes from the run will be kept as a separate program — only when there are some; with „Programy” it says that they are lost with the programs.
- **A loop** has no such changes: the player cannot edit the program it goes on.

This is one unit, used by carrying and by the reset: it takes the list of programs, the next number and the copy, and gives the list with or without the new program and the name it gave.

### From `task.md`, lines 145-150

- Q15. Co z niezapisanymi zmianami w kopii programu trwającej wyprawy ręcznej, gdy wyprawa kończy się przez nową wersję albo przez reset „Mapy” lub „Postacie”?
  - Answer: a — gra zapisuje je jako nowy program „{nazwa} (z wyprawy)”, a komunikat o nim mówi. Doradca dodał: tylko gdy kopia różni się od programu źródłowego; gdy gracz resetuje też programy, kopia znika razem z nimi; elementy, których nowa wersja nie zna, są oznaczone jak w każdym programie; przy zajętej nazwie, limicie długości nazwy albo liczby programów działa reguła, którą gra już ma, a gdy limit nie pozwala dodać programu, komunikat mówi to wprost i program źródłowy zostaje nietknięty; przed resetem okno mówi, że niezapisane zmiany z wyprawy zostaną zachowane jako osobny program.
  - Not chosen:
    - b) przepadają, a komunikat to mówi — praca włożona w program ginie.
    - c) nadpisują program źródłowy — gracz traci starą wersję, choć mógł chcieć zmiany odrzucić.
  - Source: human — rozstrzygnięcie doradcy dnia w imieniu Mariusza w trakcie cyklu, 2026-12-22

## Working copies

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
