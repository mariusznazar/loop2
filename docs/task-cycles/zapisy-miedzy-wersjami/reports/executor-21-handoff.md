# Handoff — executor of slice 21

You are the executor of one slice of a planned change. The person who requested this cycle has delegated intermediate choices to the orchestrator; send questions to the orchestrator, never to the human.

- Worktree (work from its root): `the worktree of the task`, branch `task/zapisy-miedzy-wersjami`.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant is "a slice, or the retry of a slice".
- Frozen task: `.runs/task-cycles/zapisy-miedzy-wersjami/task.md` (the passages your slice needs are copied below; you do not open the plan).
- Report path: `.runs/task-cycles/zapisy-miedzy-wersjami/reports/executor-21-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-21/`
- Commit by path on the branch, messages in English in the manner of `git log`. Do not push.
- Node tests run one run at a time: never start two test commands at once, and run your focused checks only, never the whole gate (`npm test` with no file) and no full `progression` measurement.
- Before you commit, run `npx prettier --check` and `npx eslint` on the files you changed; the whole gate fails on either.
- Trust boundary: yes for the load of a saved game state, the reader and `src/server/**`. No operation that cannot be undone.
- The other files of the record directory are not yours to read.

## Your slice, copied from the plan

### Slice 21 — the words of the notice after carrying

- **Goal:** `src/browser/view/carried-notice.ts` makes, from the report of a carrying, the sentences of the
  notice, and only the true ones, in this order and these words: „Gra ma nową wersję. Twoje postacie,
  skrzynka i programy zostały.”, or after the rescue of a current-version save „Zapis był uszkodzony.
  Gra wczytała z niego to, co się dało.”; „Trwające wyprawy i pętle zostały zakończone.”; „Drzewa z
  oddanymi punktami: Zbieranie małych przedmiotów (Mag Jan).”; „Przepadło: tłuk × 2, umiejętność
  Wytwarzanie prostych narzędzi (Mag Jan).”; „Programy z elementami, które nie działają w tej wersji:
  Las nocą.”; and the sentence that names the program kept from the copy of a run, for which the task
  gives no words. A lost character, map, discovery, program or unreadable part is named under
  „Przepadło” too, the part by the name of its place on the screen. The report is the plain data
  Slice 18 gives from `src/browser/sim/carried-save.ts`; read its type there. Names are plain text of
  the document. The page shows the notice from Slice 22 on, whose walk covers the task's passages
  `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:43-48`. The first case: a report with nothing lost gives the first sentence alone. The test
  carries a `decision:` line of Foundation entries, row 3. tests/sim/carried-versions.test.mjs (Slice 20) was never seen failing: break the product once where its invariant sits (the reader), show the case failing, restore, and report it.
- **Change:** `src/browser/view/carried-notice.ts` · `tests/view/carried-notice.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/view/previous-save-lines.ts` · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:214-216` The carrying report and the notice · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:196-196` What the player reads · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:347-357` Left to the maker · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:43-48` To do, item 8 · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:145-150` Q15 · `foundations/decisions.md:3144-3159` D-96 · Foundation entries, row 3
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/carried-notice.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slice 18 · Foundation entries, row 3

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 10 — Po przeniesieniu nad grą stoi raz komunikat z tym, co zostało, co się skończyło i co przepadło. — entry: D-96

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 3 — D-96 — the notice above a carried or rescued game — D-96

## Current ranges of the foundation entries

These hold where they differ from the ranges in the copied section. Read each whole.

- `foundations/decisions.md:3136-3154` D-96

## Passages the slice's Read names

### From `spec.md`, lines 214-216

#### The carrying report and the notice

The report is plain data: carried or rescued; whether an outing ended; the emptied trees; the losses in the order archetypes and characters, skills, items with counts, maps, discoveries, programs, unreadable parts; the names of the programs that hold a gone part; the name of the program made from the copy. The view makes the sentences of point 8 and the one of Q15 from it and shows only those with something to say. Equal losses are added up („tłuk × 2”). A gone part a program already held in the current version is listed again after a rescue, since the sentence is true.

### From `spec.md`, lines 196-196

- **What the player reads.** The notice after carrying, and the sentence after the reset, name the new program. Before a reset with „Mapy” or „Postacie” and without „Programy”, the window says that the unsaved changes from the run will be kept as a separate program — only when there are some; with „Programy” it says that they are lost with the programs.

### From `spec.md`, lines 347-357

## Left to the maker

- The names of types, functions and files other than `former-names.ts`, and how the reader's units are divided among files.
- Whether the window „Zacznij od nowa” and the confirmation of the restore are one component; the layout, within the styleguide.
- The sentences the task does not give: what each field of the window says will vanish, that the game can be restored, the sentence after a reset, the sentences of Q15 about the program kept from the copy, and the failures of a restore. They follow the wording of D-402 and D-401 today.
- The wording of the console line, in the manner of the load-failure line of the page.
- The look of a gone part in a row, a field and the trip plan, within the styleguide's role for a reason that a rule does not run.
- Whether the reason beside an amber rule repeats the words that already stand in the element's place or only marks the rule.
- How the steps of a reset share code with the save before a logout.
- The fallback words for an unreadable part in „Przepadło”.
- Which of the old tests of the previous-programs reader have a counterpart and move.

### From `task.md`, lines 43-48

8. Po przeniesieniu nad grą stoi raz komunikat „Gra ma nową wersję. Twoje postacie, skrzynka i programy zostały.”, a za nim tylko te zdania, które są prawdziwe (Q10):
   - „Trwające wyprawy i pętle zostały zakończone.”
   - „Drzewa z oddanymi punktami: Zbieranie małych przedmiotów (Mag Jan).”
   - „Przepadło: tłuk × 2, umiejętność Wytwarzanie prostych narzędzi (Mag Jan).” — także rzeczy, które nie zmieściły się w skrzynce.
   - „Programy z elementami, które nie działają w tej wersji: Las nocą.” — także program, w którym nie działa tylko rzecz z planu wyprawy (Q13).
   - Po uratowaniu zapisu bieżącej wersji (punkt 7) zamiast „Gra ma nową wersję. […]” stoi „Zapis był uszkodzony. Gra wczytała z niego to, co się dało.” (Q12).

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
