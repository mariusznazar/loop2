# Handoff — executor of slice 28

You are the executor of one slice of a planned change. The person who requested this cycle has delegated intermediate choices to the orchestrator; send questions to the orchestrator, never to the human.

- Worktree (work from its root): `the worktree of the task`, branch `task/zapisy-miedzy-wersjami`.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant is "a slice, or the retry of a slice".
- Frozen task: `.runs/task-cycles/zapisy-miedzy-wersjami/task.md` (the passages your slice needs are copied below; you do not open the plan).
- Report path: `.runs/task-cycles/zapisy-miedzy-wersjami/reports/executor-28-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-28/`
- Commit by path on the branch, messages in English in the manner of `git log`. Do not push.
- Node tests run one run at a time: never start two test commands at once, and run your focused checks only, never the whole gate (`npm test` with no file) and no full `progression` measurement.
- Before you commit, run `npx prettier --check` and `npx eslint` on the files you changed; the whole gate fails on either.
- Trust boundary: yes for the load of a saved game state, the reader and `src/server/**`. No operation that cannot be undone.
- The other files of the record directory are not yours to read.

## Your slice, copied from the plan

### Slice 28 — the window „Zacznij od nowa” and its words

- **Goal:** The window with the fields exists as a component, `src/browser/view/start-anew-window.tsx`, with its
  words in `start-anew-lines.ts`: „Postacie”, „Skrzynka”, „Mapy”, „Odkrycia”, „Programy” and
  „Wszystko”, each a shared checkbox of Slice 27, `src/browser/view/controls/react-checkbox.tsx`, with what vanishes.
  „Odkrycia” ticks and locks „Postacie” and says „Postacie znają umiejętności, które trzeba będzie
  odkryć od nowa.”; „Wszystko” ticks every field, and all five ticked by hand are „Wszystko”. The scope
  and what the whole is come from `src/browser/sim/reset-scope.ts` (Slice 23). Before the confirmation
  the window says what will vanish, that the present game goes to the place of the previous save and
  can be restored from it, and that a previous save there is replaced; with „Mapy” and „Skrzynka”, that
  the backpacks are lost; with „Mapy” alone, that what does not fit in the chest is lost; with „Mapy”
  or „Postacie”, only when the run's copy has unsaved changes, that they are kept as a separate
  program, or with „Programy” that they are lost with the programs. With nothing ticked it cannot be
  confirmed. It is a dialog of the page: named by its title, taking the focus when it opens, closed by
  Escape and by „Wróć”, confirmed by a destructive button, drawn in both layouts with nothing scrolling
  to the side. The component gives the scope to its caller and sends nothing. The first case: ticking
  „Odkrycia” gives a scope with both fields and a locked „Postacie”. The game does not show the window
  before Slice 29, whose walk takes over `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:49-56`. The test carries a `decision:` line of
  Foundation entries, row 19.
- **Change:** `src/browser/view/start-anew-window.tsx` · `src/browser/view/start-anew-lines.ts` · `src/browser/programs-screen.css` · `tests/view/start-anew-window.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/view/end-question.tsx` · `src/browser/run-screen.css:525-575` the frame of the end window · `src/browser/view/end-window.tsx:71-140` a dialog of the page · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:190-199` When the unsaved changes are kept, to a loop · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:267-278` The whole and the reset by scope · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:49-56` To do, item 9 · `foundations/decisions.md:4460-4475` D-402 · `foundations/decisions.md:5919-5934` D-507 · Foundation entries, rows 19 and 26
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/start-anew-window.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slices 23 and 27 · Foundation entries, rows 19 and 26

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 8 — „Zacznij od nowa” kasuje wybrany zakres: Postacie, Skrzynka, Mapy, Odkrycia, Programy albo wszystko; „Odkrycia” wymuszają „Postacie”, a okno to pokazuje. — entry: D-402

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 19 — D-402 — „Zacznij od nowa” with its scope, the save before every reset, the marked save of a partial one — D-402
- Foundation entries, row 26 — D-507 — the names of the destructive buttons — D-507

## Current ranges of the foundation entries

These hold where they differ from the ranges in the copied section. Read each whole.

- `foundations/decisions.md:4413-4435` D-402
- `foundations/decisions.md:5920-5936` D-507

## Passages the slice's Read names

### From `spec.md`, lines 190-199

- **When.** A manual run is closed by carrying, or by a reset with „Mapy” or „Postacie” and without „Programy”, whether it was going on or had ended, since the copy can be edited after a death too. With „Programy” ticked as well, the copy goes with the programs. „Programy” alone leaves the run and its copy.
- **What counts as unsaved.** The game's own measure (`copyHasUnsavedChanges`): the copy differs from the content it was last taken from or saved into, or its program is no longer on the list. A copy that equals what its program holds at the closing adds nothing. In carrying, the copy, its base and the program are compared after the reader has read all three, so a gone or renamed element alone is no change. A program lost by the reader is no longer on the list, so a readable copy of it is kept.
- **The new program** stands at the end of the list under the next number, at content revision 0, with the content of the copy; gone parts stand in it as in any program. Its source program stays untouched, and no character's choice moves to it.
- **Its name** is the name of the copy's program, or the name that program had when it was deleted, with „ (z wyprawy)”; where that is taken, it is numbered as D-169 gives. With no readable name the name of a new program stands in for {name}.
- **Limits.** The game limits neither the length of a program's name (D-169) nor the number of programs, and the numbers cannot run out: carrying follows the rule of *Numbers*, and in a reset only a save the player crafted could hold a counter at the bound, which then fails as every new program of that game does today. The save's size does not stop it either: the document already held the copy and its base beside the run, and all but the copy goes. So no case is left today in which the program cannot be added, and no sentence is built for one. A change that brings such a limit adds the sentence that Q15 asks for: the notice says so plainly and the source program stays untouched.
- **An unreadable copy** is lost and named in „Przepadło” under the name it would have had. An unreadable base counts as a difference.
- **What the player reads.** The notice after carrying, and the sentence after the reset, name the new program. Before a reset with „Mapy” or „Postacie” and without „Programy”, the window says that the unsaved changes from the run will be kept as a separate program — only when there are some; with „Programy” it says that they are lost with the programs.
- **A loop** has no such changes: the player cannot edit the program it goes on.

This is one unit, used by carrying and by the reset: it takes the list of programs, the next number and the copy, and gives the list with or without the new program and the name it gave.

### From `spec.md`, lines 267-278

All five fields ticked by hand are „Wszystko”; one function of the simulation answers whether a scope is the whole, so the window and the page cannot differ.

**The reset by scope**

- Order: „Odkrycia” adds „Postacie”; then, for „Mapy”, the closing of outings, unless „Postacie” is ticked, which drops the outings with their backpacks; then, without „Programy”, the unsaved changes of the copy kept as a program; then the fields.
- *Postacie:* no character, no loop, no run, no list of stopped loops, no report on absence, no program choices; the resurrections full. The number for the next character goes on.
- *Skrzynka:* the chest and its pieces empty; going outings untouched. With „Mapy” the emptying comes after the closing. The window then says that the backpacks are lost. With „Mapy” alone, what does not fit in the chest is lost, and the window says that too.
- *Mapy:* the opened maps of a new game, no completed map of any character, no list of stopped loops, no report on absence.
- *Odkrycia:* the Understanding and the counts seen on Wiedza of a new game.
- *Programy:* one empty program under the next number; the choices, the last entered program and the counts by rule go as after the deletion of every other program, and a run going on keeps its copy, which then belongs to no program.
- *Everything:* a new game made at the given moment. In every other scope the moment of making, the hints, the pace and the counters stay.
- A scope with nothing ticked is a programming error; the window cannot confirm it.

### From `task.md`, lines 49-56

9. Miejsce „Zacznij od zera” na ekranie Programy zajmuje „Zacznij od nowa”, które otwiera okno z polami wyboru (Q7). Okno mówi przed potwierdzeniem, co zniknie i że grę da się potem przywrócić z poprzedniego zapisu, a bez zaznaczonego pola potwierdzić się go nie da. Pola:
   - **Postacie** — znikają postacie z imieniem, wprawą, drzewami i założonym wyposażeniem, ich pętle z czekającą wprawą i trwająca wyprawa z zawartością plecaka; wskrzeszenia wracają do pełnej liczby.
   - **Skrzynka** — znika jej zawartość. Wyposażenie założone na postaciach zostaje.
   - **Mapy** — zostają otwarte tylko mapy początku gry, a postacie zapominają, które mapy przeszły, więc pierwsze przejście znów daje wprawę. Trwająca wyprawa i pętle kończą się jak w punkcie 4.
   - **Odkrycia** — Zrozumienie wraca do stanu nowej gry. To pole zaznacza i blokuje pole „Postacie”, a okno mówi dlaczego: „Postacie znają umiejętności, które trzeba będzie odkryć od nowa.”
   - **Programy** — zostaje jeden pusty program na start. Trwająca wyprawa i pętle idą dalej ze swoją kopią programu.
   - **Wszystko** — skrót, który zaznacza wszystkie pola; wynik jest taki jak nowa gra, z podpowiedziami samouczka od początku.
   Przy „Mapy” razem ze „Skrzynka” najpierw kończy się wyprawa, a potem znika skrzynka, więc plecak przepada i okno to mówi. Sama „Skrzynka” nie przerywa wyprawy ani pętli.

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
