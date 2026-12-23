# Handoff — executor of slice 17

You are the executor of one slice of a planned change. The person who requested this cycle has delegated intermediate choices to the orchestrator; send questions to the orchestrator, never to the human.

- Worktree (work from its root): `the worktree of the task`, branch `task/zapisy-miedzy-wersjami`.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant is "a slice, or the retry of a slice".
- Frozen task: `.runs/task-cycles/zapisy-miedzy-wersjami/task.md` (the passages your slice needs are copied below; you do not open the plan).
- Report path: `.runs/task-cycles/zapisy-miedzy-wersjami/reports/executor-17-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-17/`
- Commit by path on the branch, messages in English in the manner of `git log`. Do not push.
- Node tests run one run at a time: never start two test commands at once, and run your focused checks only, never the whole gate (`npm test` with no file) and no full `progression` measurement.
- Before you commit, run `npx prettier --check` and `npx eslint` on the files you changed; the whole gate fails on either.
- Trust boundary: yes for the load of a saved game state, the reader and `src/server/**`. No operation that cannot be undone.
- The other files of the record directory are not yours to read.

## From the orchestrator

## From the orchestrator

The reviews of the two earlier readers each found one hole: a bound on nested values that no test held, and values of the document under keys the data no longer has (gear of a gone slot) that the reader never looked at and so dropped silently. In your reader look at what the document holds, not only at what today's data list, and give every bound a case that fails without it. The reader of the team is carried-team.ts; reuse carried-numbers.ts and the exports of saved-game.ts and document-checks.ts. Write the part map changes following .the-way/elements/part-map/skill/SKILL.md.

## Your slice, copied from the plan

### Slice 17 — the reader of the outings of an old document

- **Goal:** `src/browser/sim/carried-outings.ts` reads from an old document what the closing of outings needs of
  the manual run and of each loop: whose it is, its map, the gear and wear on its character, the
  backpack with its pieces, whether it ended and how and whether that end is settled, the practice
  waiting in a loop and of its run going on, and the copy of the program with its base and its name.
  An outing whose own data are unreadable gives what can be read of it. An outing of a character that
  was lost gives its gear and backpack and no practice. An unreadable copy is named under the name it
  would have had, and an unreadable base counts as a difference. What it gives fits
  `src/browser/sim/closed-outings.ts` of Slice 13 and `src/browser/sim/kept-copy.ts` of Slice 14; the
  programs of the copy and its base are read by `src/browser/sim/carried-programs.ts` of Slice 12, and
  gear by `src/browser/sim/carried-team.ts` of Slice 16. The lists of stopped loops, the report on
  absence, the map of the run and its discoveries are not read. It throws for no value. The part map
  names the file under *Trust boundary*. The first case: a run whose map is unknown still gives its
  backpack. The test carries a `decision:` line of Foundation entries, row 31 and the `invariant:` line
  of Foundation entries, row 37.
- **Change:** `src/browser/sim/carried-outings.ts` · `tests/sim/carried-outings.test.mjs` · `stryker.config.json` · `foundations/part_map.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md` · `src/browser/sim/saved-game.ts` · `src/browser/sim/types.ts` · `src/browser/sim/document-checks.ts` · `foundations/part_map.md:30-48` simulation · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:176-199` The closing of outings · The unsaved changes of the copy · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:35-35` To do, item 4 · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:145-150` Q15 · `foundations/decisions.md:684-769` D-213 · Foundation entries, rows 31, 37 and 42
- **Model:** cheaper
- **Risk:** trust boundary — the reader of a stored document's outings
- **Checks:** `npm test -- tests/sim/carried-outings.test.mjs` · `npm test -- tests/quality/test_mutation_test_selection.py` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slices 12, 13, 14 and 16 · Foundation entries, rows 31, 37 and 42

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 4 — Wyprawa i pętle trwające w chwili przeniesienia kończą się: wyposażenie wraca do postaci, plecak idzie do skrzynki, a wprawa czekająca w pętli jest wypłacona. — entry: D-546

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 31 — Outings — a carried run and loops end; what returns, what is paid, the order of room in the chest, an unsettled end, the program kept from the copy — entry: D-546
- Foundation entries, row 37 — The reader — it throws for no document value, and every game it gives is accepted by the strict load; in place of previous-save-programs-reader; check: `tests/sim/document-checks.test.mjs` from Slice 3, `tests/sim/carried-save.test.mjs` from Slice 18 — entry: saved-game-reader
- Foundation entries, row 42 — Part map, *simulation*, *Trust boundary* — `previous-programs.ts` out, the reader's files in; each change written by the slice that removes or adds the file — entry: no entry

## Current ranges of the foundation entries

These hold where they differ from the ranges in the copied section. Read each whole.

- simulation: not found in the worktree (withdrawn or written by a slice)
- `foundations/decisions.md:682-765` D-213
- `foundations/decisions.md:4470-4488` D-546
- `foundations/invariants.md:1387-1396` saved-game-reader

## Passages the slice's Read names

### From `spec.md`, lines 176-199

#### The closing of outings

- **A manual run** counts as ended when its death or its completion is held and is not null.
  - *Going on:* gear and wear return as the end of a run returns them, slots the player changed meanwhile included; the backpack goes to the chest whatever the bring list and the exit cap, which the task's „ile się zmieści” does not name; its practice is lost.
  - *Ended:* nothing is given back, since the end already gave it. A first completion not settled is settled at the given moment. A death not settled is settled the same way, so that carrying never spares the penalty of a death; the task names only the completion, and this is the reading taken for the other case.
- **A loop** pays the practice of its finished runs and of the run going on, as „Zatrzymaj” does, gives the gear back, and its backpack goes to the chest too.
- **Room in the chest.** First the pile and all gear returned to a slot changed meanwhile, then the backpack of the manual run, then those of the loops in the order of the characters. What does not fit is named with its count. A chest over its capacity takes nothing and loses nothing (D-386).
- **An outing whose own data are unreadable** gives what can be read of it and ends. An outing of a character that was lost gives its gear and backpack to the chest and pays no practice.
- The lists of stopped loops, the report on absence, the map of the run and its discoveries are not carried.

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

### From `task.md`, lines 35-35

4. Trwająca wyprawa się kończy: postać odzyskuje założone wyposażenie, a zawartość plecaka idzie do skrzynki, ile się zmieści. Pętle się zatrzymują tak samo, z plecakiem do skrzynki, a czekająca w nich wprawa jest wypłacona. Wyprawa, która już skończyła się przejściem mapy albo śmiercią, zamyka się jak „Zakończ”: niczego nie oddaje drugi raz, a nierozliczone pierwsze przejście mapy najpierw się rozlicza. Przepada wprawa z trwającej wyprawy ręcznej i czas pętli od ostatniego zapisu (Q4).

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
