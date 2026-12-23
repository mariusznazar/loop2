# Handoff — executor of slice 22

You are the executor of one slice of a planned change. The person who requested this cycle has delegated intermediate choices to the orchestrator; send questions to the orchestrator, never to the human.

- Worktree (work from its root): `the worktree of the task`, branch `task/zapisy-miedzy-wersjami`.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant is "a slice, or the retry of a slice".
- Frozen task: `.runs/task-cycles/zapisy-miedzy-wersjami/task.md` (the passages your slice needs are copied below; you do not open the plan).
- Report path: `.runs/task-cycles/zapisy-miedzy-wersjami/reports/executor-22-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-22/`
- Commit by path on the branch, messages in English in the manner of `git log`. Do not push.
- Node tests run one run at a time: never start two test commands at once, and run your focused checks only, never the whole gate (`npm test` with no file) and no full `progression` measurement.
- Before you commit, run `npx prettier --check` and `npx eslint` on the files you changed; the whole gate fails on either.
- Trust boundary: yes for the load of a saved game state, the reader and `src/server/**`. No operation that cannot be undone.
- The other files of the record directory are not yours to read.
- Your walk through the change runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.
- The plan's measure fits this slice by ranges of `tests/view/page-saved-game.test.mjs`: do not read that file whole; read it by the ranges named and by search.
- Earlier slices changed these files, so the line ranges the copied section gives are stale: `tests/view/page-saved-game.test.mjs:1-60`, `tests/view/page-saved-game.test.mjs:977-1036`, `tests/view/page-saved-game.test.mjs:1095-1130`. Find the passages by their headings and by search.

## From the orchestrator

## From the orchestrator

- The reader is `carriedSave(saved, nowMs)` in `src/browser/sim/carried-save.ts` (answers `tooOld`, `notReadable` or `carried` with `state` and `report`); the sentences of the notice are in `src/browser/view/carried-notice.ts` (Slice 21). `carried-save.ts` is at the size limit of 800 lines.
- Your walk runs the product: follow .claude/skills/loop2-play/SKILL.md, and keep screenshots of the notice on a computer and a phone layout under .runs/task-cycles/zapisy-miedzy-wersjami/screenshots/, since the request shows them. Stop every process you start.
- The goal holds a ruling of the day advisor on how long the notice stands; D-286 and D-96 already say it.

## Your slice, copied from the plan

### Slice 22 — the page opens a save through the reader and shows what stayed

- **Goal:** A stored game of version 24 or 25 opens in the new version for every player, and a save of the
  current version that the strict load refuses is rescued. `src/browser/view/opened-save.ts` takes a
  document and the moment and gives one of: the game of the strict load with no notice; the carried
  game of `src/browser/sim/carried-save.ts` (Slice 18) with the sentences of
  `src/browser/view/carried-notice.ts` (Slice 21), to be saved at once with the mark
  `afterRefusedLoad`; today's refusal, a new game with the sentence of D-96, for a version below 24,
  above the current one or not readable; or the error of the code, as an outcome, so that Slice 30 can
  use the same function and keep its game. For a rescue the page writes one console line with the
  fact, the version and the kind of the refusal and nothing of the document. `startFrom` of `app.ts`
  goes through it, so the load from the server and the state kept over an expired session take one
  path; an error keeps today's sentence, line and untouched save. The notice stands once above the
  first screen, in the place of the page's sentences. The cases of a refused save of the current
  version in `tests/view/page-saved-game.test.mjs` change to a rescue, the new cases stand in
  `tests/view/page-carried-save.test.mjs`. The first case: a document of version 24 answered by the
  server gives its game with the notice above it, and one save with the mark. The slice walks the
  change in a real browser: stored games of versions 24 and 25 composed for it, an outing going on
  among them, one with elements the game does not know, and a damaged one of version 26. Its walk
  covers besides what Slices 6 to 10 and 21 left to it, the requirements `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:37-41` — the marked
  element in a rule, in a group's condition and in the trip plan, sending, looping, copying, editing
  beside it, fixing and deleting it — and `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:43-48`. It keeps screenshots of the notice on a
  computer and on a phone for the request (`.runs/task-cycles/zapisy-miedzy-wersjami/task.md:174`). The tests carry `decision:` lines of
  Foundation entries, rows 3, 10, 11, 12 and 14. After this slice the case of `tests/view/page-screens-by-address.test.mjs` that loads a save of the version before the current one fails, since such a save is now carried; Slice 23 makes it pass. By the day advisor's ruling of 2026-12-22 (A2): the notice of carrying, and the sentence of a discarded saved game state (D-96), stand until the player closes them with a button of their own, through changes of screen; the page's other sentences leave at the first change of screen as before. A closed sentence does not come back after a reload; one not closed may be gone after a reload, and no new field of the save keeps it. The changed D-286 and D-96 say this. The close button reads „Zamknij”, as the catch-up report's does; the sentence also leaves with its game, at „Wyloguj”, a reset or a restore (D-286). The comment of page-places.ts that says the sentences leave at the first change of screen says what D-286 says now.
- **Change:** `src/browser/view/opened-save.ts` · `src/browser/view/app.ts` · `src/browser/view/page-game-acts.ts` · `src/browser/view/page-sentences.tsx` · `tests/view/page-carried-save.test.mjs` · `tests/view/page-saved-game.test.mjs` · `src/browser/view/page-places.ts`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `tests/view/page-saved-game.test.mjs:1-60` imports and helpers · `tests/view/page-saved-game.test.mjs:977-1036` a refused save · `tests/view/page-saved-game.test.mjs:1095-1130` a refused save after a conflict · `.claude/skills/loop2-play/SKILL.md:1-103` Start the game, Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:403-474` Compose a game state · `.claude/skills/loop2-play/SKILL.md:599-625` End the check · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:150-156` The opening of a save · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:37-48` To do, items 6 to 8 · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:174-174` Fakty i ustawienia domyślne, the screenshots · `foundations/decisions.md:4282-4322` D-211 · Foundation entries, rows 1, 3, 10, 11, 12, 13, 14 and 35
- **Model:** same — it changes the one road by which every player's game comes back, on the page and after an expired session
- **Risk:** trust boundary — the page opens a crafted stored document through `src/browser/sim/saved-game.ts` and the reader
- **Checks:** `npm test -- tests/view/page-carried-save.test.mjs` · `npm test -- tests/view/page-saved-game.test.mjs` · `npm test -- tests/view/refused-load-mark.test.mjs` · `npm test -- tests/view/uncaught-failure.test.mjs` · `npm test -- tests/view/judging-cache-page.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand · the walk and its screenshots
- **Depends on:** Slices 6, 7, 8, 9, 10, 11, 18 and 21 · Foundation entries, rows 1, 3, 10, 11, 12, 13, 14 and 35

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Zapis starszej wersji, od 24 wzwyż, przechodzi do gry częściami: osobny czytnik bierze to, co rozumie, a resztę pomija i wymienia graczowi. — entry: D-206
- Settlements to record, row 2 — Zapis bieżącej wersji, którego ścisłe wczytanie nie przyjmuje, przechodzi przez ten sam czytnik, a konsola dostaje jedną linię bez treści zapisu. — entry: D-213
- Settlements to record, row 10 — Po przeniesieniu nad grą stoi raz komunikat z tym, co zostało, co się skończyło i co przepadło. — entry: D-96

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-04 — the moment of making of a carried and of a restored game — D-04
- Foundation entries, row 3 — D-96 — the notice above a carried or rescued game — D-96
- Foundation entries, row 10 — D-204 — the saves that carry `afterRefusedLoad` — D-204
- Foundation entries, row 11 — D-206 — a save from version 24 up is carried in parts — D-206
- Foundation entries, row 12 — D-207 — the save at once after a carrying, a restore and a partial reset; no moment of saving while the game stands still — D-207
- Foundation entries, row 13 — D-208 — a save at once after a carrying, a restore and a partial reset, in place of the pull — D-208
- Foundation entries, row 14 — D-213 — a refused document of the current version goes to the reader, with one console line; the strict load is the last gate — D-213
- Foundation entries, row 35 — save-version — nothing of a save of another version enters the game except through the reader, from version 24 on; check: `tests/sim/saved-game.test.mjs` and the tests of Slice 18

## Current ranges of the foundation entries

These hold where they differ from the ranges in the copied section. Read each whole.

- `foundations/decisions.md:4252-4293` D-211
- `foundations/decisions.md:3136-3154` D-96
- `foundations/decisions.md:3920-3961` D-204
- `foundations/decisions.md:3991-4052` D-206
- `foundations/decisions.md:4053-4138` D-207
- `foundations/decisions.md:682-765` D-213
- `foundations/decisions.md:59-199` D-04
- `foundations/decisions.md:4139-4169` D-208
- `foundations/invariants.md:1047-1056` save-version

## Passages the slice's Read names

### From `spec.md`, lines 150-156

#### The opening of a save

1. The strict load accepts: the game goes on as today, with no notice.
2. The strict load refuses, and the version is a whole number from 24 up to the current one: carrying. For the current version the notice begins with the sentence of the damaged save, and the page writes one console line with the fact, the version and the kind of the refusal, and nothing of the document.
3. Otherwise — older than 24, above the current one, no readable version, or no plain object as the game — today's refusal: a new game with the sentence of D-96.

A carried or rescued game is saved at once with the mark. After a raise the server moves the old save by its version anyway; after a rescue the mark is what moves it. Once that save stands, the next load is strict, so the notice stands once. If the save fails and the player reloads, the same old document is carried again and the notice stands again, which is true. The kept state of D-211 takes the same path.

### From `task.md`, lines 37-48

6. Program przechodzi w całości. Element, którego gra nie ma, stoi na swoim miejscu ze starą nazwą i powodem „nie działa w tej wersji: {nazwa}”, np. „nie działa w tej wersji: Wytwórz — tłuk” (Q5):
   - reguła z takim elementem w czynności albo w dowolnej części warunku jest pomijana, a grupa z takim elementem w swoim warunku jest pomijana cała;
   - rzecz z planu wyprawy stoi oznaczona i nie jest brana ani wynoszona;
   - reszta programu działa, program da się wysłać, puścić w pętlę, skopiować i edytować, a edycja innego miejsca nie rusza oznaczonego elementu;
   - gracz element poprawia albo usuwa; nowego takiego elementu nie da się dodać.
7. Zapis bieżącej wersji, którego ścisłe wczytanie nie przyjmuje, przechodzi przez ten sam czytnik zamiast przepadać w całości, a konsola przeglądarki dostaje o tym jedną linię bez treści zapisu (Q11).
8. Po przeniesieniu nad grą stoi raz komunikat „Gra ma nową wersję. Twoje postacie, skrzynka i programy zostały.”, a za nim tylko te zdania, które są prawdziwe (Q10):
   - „Trwające wyprawy i pętle zostały zakończone.”
   - „Drzewa z oddanymi punktami: Zbieranie małych przedmiotów (Mag Jan).”
   - „Przepadło: tłuk × 2, umiejętność Wytwarzanie prostych narzędzi (Mag Jan).” — także rzeczy, które nie zmieściły się w skrzynce.
   - „Programy z elementami, które nie działają w tej wersji: Las nocą.” — także program, w którym nie działa tylko rzecz z planu wyprawy (Q13).
   - Po uratowaniu zapisu bieżącej wersji (punkt 7) zamiast „Gra ma nową wersję. […]” stoi „Zapis był uszkodzony. Gra wczytała z niego to, co się dało.” (Q12).

### From `task.md`, lines 174-174

- Opis prośby o scalenie pokazuje zrzut okna „Zacznij od nowa” i komunikatu po przeniesieniu, na komputerze i na telefonie, i prosi Mariusza, żeby na własnej grze z wersji 24 sprawdził, co przeszło; to jego pierwsze wejście na serwer po przerwie (doradca dnia, 2026-12-22).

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
