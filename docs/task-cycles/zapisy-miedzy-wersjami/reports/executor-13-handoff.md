# Handoff — executor of slice 13

You are the executor of one slice of a planned change. The person who requested this cycle has delegated intermediate choices to the orchestrator; send questions to the orchestrator, never to the human.

- Worktree (work from its root): `the worktree of the task`, branch `task/zapisy-miedzy-wersjami`.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant is "a slice, or the retry of a slice".
- Frozen task: `.runs/task-cycles/zapisy-miedzy-wersjami/task.md` (the passages your slice needs are copied below; you do not open the plan).
- Report path: `.runs/task-cycles/zapisy-miedzy-wersjami/reports/executor-13-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-13/`
- Commit by path on the branch, messages in English in the manner of `git log`. Do not push.
- Node tests run one run at a time: never start two test commands at once, and run your focused checks only, never the whole gate (`npm test` with no file) and no full `progression` measurement.
- Before you commit, run `npx prettier --check` and `npx eslint` on the files you changed; the whole gate fails on either.
- Trust boundary: yes for the load of a saved game state, the reader and `src/server/**`. No operation that cannot be undone.
- The other files of the record directory are not yours to read.
- Earlier slices changed these files, so the line ranges the copied section gives are stale: `src/browser/sim/game.ts:460-600`. Find the passages by their headings and by search.

## Your slice, copied from the plan

### Slice 13 — the closing of outings

- **Goal:** `src/browser/sim/closed-outings.ts` ends a manual run and the loops of a team and gives the team and
  what did not fit in the chest. A run going on gives its gear and wear back as the end of a run does
  and its backpack to the chest whatever the bring list and the exit cap, and its practice is lost. A
  run that ended gives nothing back; an unsettled first completion and an unsettled death are settled
  at the given moment. A loop pays the practice waiting in it and that of the run going on, as
  „Zatrzymaj” does, gives its gear back, and its backpack goes to the chest. Room in the chest goes
  first to the gear given in from outside and to gear returned to a slot changed meanwhile, then to
  the backpack of the manual run, then to those of the loops in the order of the characters; what does
  not fit comes back named with its count, and a chest over its capacity takes nothing and loses
  nothing. Sums stop at the largest safe integer through `src/browser/sim/carried-numbers.ts` of Slice
  12. The unit works on a game's own types, for the reader of Slice 18 and for the reset of Slice 23,
  and reads no document. The first case: a run going on with three sticks in the backpack and room for
  two puts two in the chest and names one. The test carries a `decision:` line of Foundation entries,
  row 31.
- **Change:** `src/browser/sim/closed-outings.ts` · `tests/sim/closed-outings.test.mjs` · `stryker.config.json`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/sim/types.ts` · `src/browser/sim/gear.ts` · `src/browser/sim/loop.ts` · `src/browser/sim/skills.ts` · `src/browser/sim/resurrection.ts` · `src/browser/sim/pieces.ts` · `src/browser/sim/trip.ts` · `src/browser/sim/game.ts:460-600` the end of a run and its settlements · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:169-172` Numbers · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:176-184` The closing of outings · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:35-35` To do, item 4 · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:172-191` Fakty i ustawienia domyślne · `foundations/decisions.md:4386-4405` D-386 · `foundations/decisions.md:10784-10803` D-490 · Foundation entries, row 31
- **Model:** same — it joins the ends of runs and loops from six files, where a slip loses or doubles a player's things
- **Risk:** none
- **Checks:** `npm test -- tests/sim/closed-outings.test.mjs` · `npm test -- tests/quality/test_mutation_test_selection.py` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slice 12 · Foundation entries, row 31

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 4 — Wyprawa i pętle trwające w chwili przeniesienia kończą się: wyposażenie wraca do postaci, plecak idzie do skrzynki, a wprawa czekająca w pętli jest wypłacona. — entry: D-546

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 31 — Outings — a carried run and loops end; what returns, what is paid, the order of room in the chest, an unsettled end, the program kept from the copy — entry: D-546

## Current ranges of the foundation entries

These hold where they differ from the ranges in the copied section. Read each whole.

- `foundations/decisions.md:4356-4376` D-386
- `foundations/decisions.md:10805-10825` D-490
- `foundations/decisions.md:4470-4488` D-546

## Passages the slice's Read names

### From `spec.md`, lines 169-172

- **Numbers.** A value may pass its own check and still not bear being added to, so these rules hold everywhere the reader reckons, and the first one also in the closing of outings and the kept copy when a reset uses them:
  - *A sum* — practice paid from a loop or a run, counts of an item or of a trip position put together, pieces put into the chest — that would pass the largest safe integer stops at it. Nothing is named as lost: no player reaches such a number by playing.
  - *A number that hands out the next one* — of a character, of a program, and the two counters — is readable only up to 2^52. A greater one counts as unreadable: the thing gets the next free number, and the counter is reckoned from the numbers in use. The document's size bounds how many numbers the reader can give, so the next one is always safe.
  - A moment of the resurrection's clock from which the next one cannot be reckoned as a safe integer counts as unreadable.

### From `spec.md`, lines 176-184

#### The closing of outings

- **A manual run** counts as ended when its death or its completion is held and is not null.
  - *Going on:* gear and wear return as the end of a run returns them, slots the player changed meanwhile included; the backpack goes to the chest whatever the bring list and the exit cap, which the task's „ile się zmieści” does not name; its practice is lost.
  - *Ended:* nothing is given back, since the end already gave it. A first completion not settled is settled at the given moment. A death not settled is settled the same way, so that carrying never spares the penalty of a death; the task names only the completion, and this is the reading taken for the other case.
- **A loop** pays the practice of its finished runs and of the run going on, as „Zatrzymaj” does, gives the gear back, and its backpack goes to the chest too.
- **Room in the chest.** First the pile and all gear returned to a slot changed meanwhile, then the backpack of the manual run, then those of the loops in the order of the characters. What does not fit is named with its count. A chest over its capacity takes nothing and loses nothing (D-386).
- **An outing whose own data are unreadable** gives what can be read of it and ends. An outing of a character that was lost gives its gear and backpack to the chest and pays no practice.
- The lists of stopped loops, the report on absence, the map of the run and its discoveries are not carried.

### From `task.md`, lines 35-35

4. Trwająca wyprawa się kończy: postać odzyskuje założone wyposażenie, a zawartość plecaka idzie do skrzynki, ile się zmieści. Pętle się zatrzymują tak samo, z plecakiem do skrzynki, a czekająca w nich wprawa jest wypłacona. Wyprawa, która już skończyła się przejściem mapy albo śmiercią, zamyka się jak „Zakończ”: niczego nie oddaje drugi raz, a nierozliczone pierwsze przejście mapy najpierw się rozlicza. Przepada wprawa z trwającej wyprawy ręcznej i czas pętli od ostatniego zapisu (Q4).

### From `task.md`, lines 172-191

### Fakty i ustawienia domyślne

- Opis prośby o scalenie pokazuje zrzut okna „Zacznij od nowa” i komunikatu po przeniesieniu, na komputerze i na telefonie, i prosi Mariusza, żeby na własnej grze z wersji 24 sprawdził, co przeszło; to jego pierwsze wejście na serwer po przerwie (doradca dnia, 2026-12-22).
- Kolejność: zadanie rusza po scaleniu spotkania rzemieślnika (gałąź `task/spotkanie-rzemieslnika`, wersja zapisu 25), a przed wytwarzaniem (Mariusz, „1a”). Wytwarzanie i czary podnoszą wersję po nim, więc skorzystają z przenoszenia pierwsze.
- Zadanie samo podnosi wersję o jeden, bo program zaczyna trzymać oznaczone elementy; pierwszy przeniesiony zapis to więc zapis sprzed tego zadania.
- Serwer trzyma jeden poprzedni zapis (D-399). Gra zapisana w wersji 25 wypchnie na to miejsce grę 24, a przeniesienie do następnej wersji wypchnie ją stamtąd.
- Serwer przenosi obecny zapis na miejsce poprzedniego przy zapisie wyższej wersji i przy zapisie ze znacznikiem `afterRefusedLoad` (`src/server/database.ts`). Przywracanie i reset wybranego zakresu mogą użyć tego znacznika, więc nowa trasa serwera nie jest potrzebna; czy pełny reset zostaje przy trasie `POST /api/saved-game-reset`, wybiera cykl.
- Mapy i postacie są powiązane w zapisie: mapa przebyta przez postać musi być otwarta dla gry, a pętla idzie tylko po mapie, którą postać przeszła (`game` i `earningLoop` w `src/browser/sim/saved-game.ts`, D-490). Dlatego „Mapy” czyści listę przebytych map postaci i kończy pętle.
- Po „Odkrycia” bez „Skrzynka” w skrzynce leżą rzeczy, których Zrozumienie nie zna; zapis to przyjmuje, a programy mówią o nich „jeszcze nieodkryte”.
- Punkty umiejętności liczą się z wprawy i kupionych stopni (`skillProgress` w `src/browser/sim/skills.ts`), więc opróżnienie drzewa samo je oddaje.
- Dzisiejszy czytnik programów poprzedniego zapisu, `src/browser/sim/previous-programs.ts`, czyta wersje od 1 i ma tabelę przemianowanych czynności; nowy czytnik zajmuje jego miejsce, a wiersze sprzed pierwszej przenoszonej wersji odpadają.
- Ustawienie domyślne: zapamiętane w przeglądarce oceny programów (D-441) nie przechodzą, bo nowa wersja mogła zmienić ich wynik; gracz ocenia program od nowa; przeniesiona gra dostaje w tym celu nowy moment powstania. Reset wybranego zakresu ich nie kasuje, bo ocena i tak znika, gdy zmieni się jej postać albo program; kasuje je dopiero „Wszystko”.
- Ustawienie domyślne: przywrócona gra bieżącej wersji wczytuje się jak każdy zapis — wyprawa ręczna wraca zatrzymana, a pętle nadrabiają nieobecność.
- Ustawienie domyślne: gdy poprzedni zapis jest starszy niż pierwsza przenoszona wersja, przycisk przywracania nie zmienia nic i mówi, że ta wersja gry nie umie go wczytać.
- Ustawienie domyślne: „nie działa w tej wersji” stoi przed każdym innym powodem reguły z D-310.
- Ustawienie domyślne: wyposażenie, które po zmianie danych nie pasuje do swojego miejsca, idzie do skrzynki.
- Ustawienie domyślne: przy pełnej skrzynce pierwszeństwo ma zdjęte wyposażenie, potem plecak; skrzynka ponad pojemność zostaje, jaka jest (D-386).
- Ustawienie domyślne: „wynika wprost z już odkrytego” znaczy tyle, ile dane gry wiążą z samym odkryciem; zdarzeń, które gracz pewnie przeżył, gra się nie domyśla.
- Ustawienie domyślne: „Przepadło” wymienia też postacie, mapy i odkrycia, których gra już nie ma.
- Ustawienie domyślne: po resecie „Programy” żadna postać nie ma wybranego programu, więc bierze pierwszy z listy, jak nowa.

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
