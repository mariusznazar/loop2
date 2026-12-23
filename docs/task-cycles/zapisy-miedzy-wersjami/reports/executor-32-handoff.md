# Handoff — executor of slice 32

You are the executor of one slice of a planned change. The person who requested this cycle has delegated intermediate choices to the orchestrator; send questions to the orchestrator, never to the human.

- Worktree (work from its root): `the worktree of the task`, branch `task/zapisy-miedzy-wersjami`.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant is "a slice, or the retry of a slice".
- Frozen task: `.runs/task-cycles/zapisy-miedzy-wersjami/task.md` (the passages your slice needs are copied below; you do not open the plan).
- Report path: `.runs/task-cycles/zapisy-miedzy-wersjami/reports/executor-32-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-32/`
- Commit by path on the branch, messages in English in the manner of `git log`. Do not push.
- Node tests run one run at a time: never start two test commands at once, and run your focused checks only, never the whole gate (`npm test` with no file) and no full `progression` measurement.
- Before you commit, run `npx prettier --check` and `npx eslint` on the files you changed; the whole gate fails on either.
- Trust boundary: yes for the load of a saved game state, the reader and `src/server/**`. No operation that cannot be undone.
- The other files of the record directory are not yours to read.

## Your slice, copied from the plan

### Slice 32 — the coding and testing guidelines say what an author does now

- **Goal:** The guidelines tell the author of the next change of the save what to do and name the files as they
  stand. `coding-saved-game.md`, under „Wersja podnoszona razem z kształtem”, gives the rule of the
  task's *Context*, all five points of `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:152-162`, with the line in the register of
  `tests/sim/former-names.test.mjs` for a new identifier added, and names the tests that hold it:
  `tests/sim/carried-fields.test.mjs`, `tests/sim/carried-versions.test.mjs` and that register; the
  sentence on a document of every previous version says that versions from 24 on are carried and older
  ones refused; its table of files gains the reader. `coding.md` names the new reader where it named
  the reader of previous programs, and *Logging scope* says that `saved-game-reset` is the reset of the
  whole game, not of a part and not a restore. `coding-simulation-module.md` gains the new files of
  the simulation in its table. `testing.md` changes near line 174 (each earlier version is refused by
  the strict load, those from 24 on are carried), in the paragraph on what happens to a refused save,
  in the table of boundaries, where the reader's files and the checks they share stand with the
  invariant of Foundation entries, row 37, in the lines of access to the previous save and the reset,
  and it names the test of the fields and the register. These files are written by the pinned
  the-way's method for guidelines, in Polish as they stand, stating what is, with no story of the
  change. The table „Files of this kind” of coding-simulation-module.md gains a row for each new module the change added in src/browser/sim/, among them gone-parts.ts, element-words.ts and former-names-lookup.ts. Lines 72 and 98 of coding-saved-game.md name D-403, which is withdrawn; they name D-213. The table of trust boundaries of testing.md loses the row of previous-programs.ts and gains carried-numbers.ts and carried-programs.ts (and the later files of the reader); the rule on checking a document in coding.md (about lines 362 and 373) no longer speaks of previous-programs.ts; „Files of this kind” lists carried-numbers.ts and carried-programs.ts too. „Files of this kind” lists closed-outings.ts too. Line 195 of testing.md's table also gains carried-team.ts; lines about 372-374 of coding-saved-game.md no longer name previous-programs.ts. coding-saved-game.md's table of files gains the reader's files (carried-*.ts, closed-outings.ts, kept-copy.ts, completed-understanding.ts); testing.md's list of rules names saved-game-reader where previous-save-programs-reader stands. From slice 22: coding-saved-game.md (about lines 160-168) says a current-version document naming a gone identifier is rejected, it is now rescued; coding-browser-module.md (about lines 374-379 and 409-411) says what a refused save makes and what PageSentence draws; testing.md (about line 179) says the game starts anew after a refusal. From slice 24: the list under *Logging scope* in coding.md is brought to the spec's word on it. From slice 25: coding-browser-module.md (about lines 414-420) lists the saving methods of createGameView without saveAndStandStill and goOn. From slice 26: coding-browser-module.md (about lines 399-403) says page-game-acts.ts holds the reset; it names the module that holds it now.
- **Change:** `guidelines/coding-saved-game.md` · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md`
- **Read:** `guidelines/coding-content-data.md` · `.the-way/product-guidelines/coding/SKILL.md` · `.the-way/product-guidelines/testing/SKILL.md` · `.the-way/product-guidelines/template.md` · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:222-234` The test of the fields · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:280-280` Who may do it · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:338-345` Foundation entries, guidelines · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:59-59` To do, item 12 · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:152-162` Co robi autor zmiany kształtu zapisu · Foundation entries, rows 11, 14, 19, 29, 34, 35, 36, 37, 38 and 43
- **Model:** cheaper
- **Risk:** none
- **Checks:** `git ls-files -z -- guidelines | xargs -0 rg -U 'previous-programs|previous-save-programs-reader|Wciągnij\s+programy'` prints nothing · `git ls-files -z -- guidelines | xargs -0 rg -U 'stare\s+→\s+nowe|former-names'` prints the rule · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slices 3, 4, 18, 19, 20, 24 and 31 · Foundation entries, rows 11, 14, 19, 29, 34, 35, 36, 37, 38 and 43

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Zapis starszej wersji, od 24 wzwyż, przechodzi do gry częściami: osobny czytnik bierze to, co rozumie, a resztę pomija i wymienia graczowi. — entry: D-206
- Settlements to record, row 2 — Zapis bieżącej wersji, którego ścisłe wczytanie nie przyjmuje, przechodzi przez ten sam czytnik, a konsola dostaje jedną linię bez treści zapisu. — entry: D-213
- Settlements to record, row 7 — „Przywróć poprzedni zapis” zamienia obecną grę z poprzednią miejscami, a każdy reset odkłada najpierw obecną grę. — entry: D-544
- Settlements to record, row 8 — „Zacznij od nowa” kasuje wybrany zakres: Postacie, Skrzynka, Mapy, Odkrycia, Programy albo wszystko; „Odkrycia” wymuszają „Postacie”, a okno to pokazuje. — entry: D-402
- Settlements to record, row 11 — Autor zmiany kształtu zapisu mówi o każdym nowym polu, czy czytnik je przenosi, a przy usunięciu albo przemianowaniu elementu danych dopisuje jeden wiersz. — entry: no entry

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 11 — D-206 — a save from version 24 up is carried in parts — D-206
- Foundation entries, row 14 — D-213 — a refused document of the current version goes to the reader, with one console line; the strict load is the last gate — D-213
- Foundation entries, row 19 — D-402 — „Zacznij od nowa” with its scope, the save before every reset, the marked save of a partial one — D-402
- Foundation entries, row 29 — „Przywróć poprzedni zapis” swaps the present game and the previous save, and every reset first puts the present game away; D-401 withdrawn — entry: D-544
- Foundation entries, row 34 — Former names — where they stand, what an entry of them says, the register that demands them — entry: D-549
- Foundation entries, row 35 — save-version — nothing of a save of another version enters the game except through the reader, from version 24 on; check: `tests/sim/saved-game.test.mjs` and the tests of Slice 18
- Foundation entries, row 36 — previous-save-slot — the marked save named by its wider meaning, the moves the same three; check: `tests/account-storage.test.mjs`, `tests/http.test.mjs`, `tests/transport.test.mjs`
- Foundation entries, row 37 — The reader — it throws for no document value, and every game it gives is accepted by the strict load; in place of previous-save-programs-reader; check: `tests/sim/document-checks.test.mjs` from Slice 3, `tests/sim/carried-save.test.mjs` from Slice 18 — entry: saved-game-reader
- Foundation entries, row 38 — Former identifiers — every identifier that ever stood in a catalogue since version 24 is in the data or has an entry of its former name; check: `tests/sim/former-names.test.mjs` of Slice 4 — entry: former-identifiers
- Foundation entries, row 43 — `guidelines/coding-saved-game.md`, „Wersja podnoszona razem z kształtem” — the author's rule, with the register line for a new identifier; written by Slice 32, no entry of the foundation

## Current ranges of the foundation entries

These hold where they differ from the ranges in the copied section. Read each whole.

- `foundations/invariants.md:1387-1396` saved-game-reader
- `foundations/decisions.md:3991-4052` D-206
- `foundations/decisions.md:682-765` D-213
- `foundations/decisions.md:4413-4435` D-402
- `foundations/decisions.md:4436-4454` D-544
- `foundations/decisions.md:4506-4522` D-549
- `foundations/invariants.md:1047-1056` save-version
- `foundations/invariants.md:1377-1386` previous-save-slot
- `foundations/invariants.md:1397-1406` former-identifiers

## Passages the slice's Read names

### From `spec.md`, lines 222-234

#### The test of the fields

The tests hold the full current documents, of three kinds: a manual run going on, with unsaved changes of its copy, and a loop; a run that ended, whose copy's program was deleted; and headquarters with no outing. One test over them:

1. Every field of the document — each key at each depth, elements of lists and entries of tables each counted as one place — holds in at least one document a value that is not empty and, unless it is on the list of skipped fields, not what the reader puts in for a missing one.
2. For each such place, the place is taken out of the document in turn and the document is carried. If the place is on the test's list of skipped fields, the outcome — state and report — must be the same in every document; if it is not, the outcome must differ in at least one.
3. A row of the list that names no field of any document fails.

A new field with neither handling nor a row changes nothing in the outcome and fails point 2 with its name. The list of skipped fields stands in the test, each row with its reason; the product would have no use for it. A row names one field. A row for a whole branch of the document is allowed only for the report on absence, the lists of stopped loops, the map of a run, its running activity, its encounter and its counters, of which the reader opens nothing.

Beside it, the numbers at their edge, which the strict load of the document's own version admits: a loop's waiting practice of 9007199254740991 beside practice 1 in the same skill; a character, a program and each counter at 9007199254740991; two trip positions of one gone name and two items merged by a made-up *became* row with counts at that bound; a resurrection moment at both ends of the safe integers. Each is carried with no exception and passes the last gate.

Beside that: one full document of each carried version (24, 25, and each version that stops being current), with what stayed and what was named as lost written out. The document of version 24 is taken from the test's own full document as it stood before commit `0b7b33d4`.

### From `spec.md`, lines 280-280

**Who may do it.** In the browser one function of the account answers whether resets and the restore are offered, and both controls ask it. On the server one function answers it from the account's flag, asked by the route of the previous save and by the reset inside its transaction. The business event `saved-game-reset` covers the whole reset alone. A partial reset and a restore write none, as a save after a refused load writes none: the server sees only a marked save and cannot tell them apart, and a further value in the body would be the browser's word, not a fact the server knows. The list in `guidelines/coding.md`, *Logging scope*, says so after the change. Opening them to everyone is then one line on each side. A partial reset cannot be refused by the server, since any account may send a marked save of its own game and the server does not judge games (D-07); it touches only that account's own two saves, as today.

### From `spec.md`, lines 338-345

Guidelines:

- `coding-saved-game.md` — under „Wersja podnoszona razem z kształtem” the author's rule of the task's *Context* (settlement 11), with the register line for a new identifier added; the sentence about a document of every previous version.
- `coding.md`, *Logging scope* — the line of `saved-game-reset` says that it is the reset of the whole game, not of a part and not a restore.
- `coding.md`, `coding-simulation-module.md`, `coding-content-data.md` — the examples and lists that name the reader of previous programs; the rows of old names among the data.
- `testing.md` — the two-button sentences, the sentence near line 174, the row of the previous save and of the reset in the trust table, the field test and the register.
- `styleguide-browser-view.md` — the two-button sentences and the window with fields.
- `.claude/skills/loop2-deploy/SKILL.md` — the description of the privilege.

### From `task.md`, lines 59-59

12. Reguła „Co robi autor zmiany kształtu zapisu” z *Context* wchodzi do `guidelines/coding-saved-game.md` (nagłówek „Wersja podnoszona razem z kształtem”), a pilnują jej testy z *Acceptance criteria*. Opis uprawnienia w `.claude/skills/loop2-deploy/SKILL.md` i zdania o dwóch przyciskach w `guidelines/styleguide-browser-view.md` i `guidelines/testing.md` mówią to, co gra robi po zmianie. Zmienia się też zdanie `guidelines/testing.md` (ok. wiersza 174) o tym, że dokument każdej poprzedniej wersji jest odrzucany: wersje od pierwszej przenoszonej są teraz przenoszone.

### From `task.md`, lines 152-162

## Context

### Co robi autor zmiany kształtu zapisu

Reguła zakłada, że to zadanie jest już scalone; dotyczy każdego następnego, które zmienia kształt zapisu.

1. Podnosi wersję zapisu o jeden, jak dziś, i dopisuje nowe pole do pełnego zapisu bieżącej wersji w teście.
2. Mówi, co czytnik robi z nowym polem: przenosi je (i jaką wartość dostaje zapis, który go nie ma) albo wymienia je jako pomijane. Bez tego test nie przechodzi.
3. Gdy usuwa z danych gry czynność, warunek, przedmiot, umiejętność, gałąź, mapę, stworzenie albo archetyp, dopisuje jeden wiersz z jej starą nazwą. Gdy ją przemianowuje, dopisuje jeden wiersz „stare → nowe”.
4. Zapis wersji, która przestaje być bieżąca, zostawia w teście w całości, z tym, co ma z niego zostać.
5. Samych zmian liczb i nowych gałęzi drzew nie opisuje nigdzie: czytnik sprawdza przy najbliższej zmianie wersji, czy kupione stopnie da się dalej mieć. Do tego czasu drzewo zostaje takie, jakie jest, jak dziś.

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
